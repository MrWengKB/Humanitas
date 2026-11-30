package com.mrwengkb.humanitas;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.text.Html;
import android.text.SpannableStringBuilder;
import android.text.TextUtils;
import android.view.WindowInsets;
import android.window.OnBackInvokedDispatcher;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.Toast;

import androidx.webkit.WebViewAssetLoader;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * 离线版：网页文件打包在 assets/www 里，通过 WebViewAssetLoader 以 https 虚拟域名加载，
 * 存档保存在 WebView 的 localStorage 里，覆盖安装新版本时会保留。
 *
 * 检查更新（只有 direct 版本）：启动时如果有网络，会查询 GitHub Releases 的 apk-latest，
 * 发现更新的构建编号就显示发布说明里的更新内容（打包时从 version-history.md 第一段写入），再问是否下载；
 * 没网或出错时静默跳过，不影响游戏。
 * Google Play 版（play 版本）不做这项检查，由 Play 商店负责更新。
 */
public class MainActivity extends Activity {

    private static final String LOCAL_HOST = WebViewAssetLoader.DEFAULT_DOMAIN; // appassets.androidplatform.net
    private static final String START_URL = "https://" + LOCAL_HOST + "/assets/www/index.html";

    private static final String RELEASE_API =
            "https://api.github.com/repos/MrWengKB/Humanitas/releases/tags/apk-latest";
    private static final String RELEASE_PAGE =
            "https://github.com/MrWengKB/Humanitas/releases/tag/apk-latest";
    // 版本号，例如 v0.9.0 → 0.9.0
    private static final Pattern VERSION_NO = Pattern.compile("[vV]\\s*(\\d+(?:\\.\\d+)*)");
    // 发布说明里的「第 N 次构建」，N 与 App 的 versionCode 相同
    private static final Pattern BUILD_NO = Pattern.compile("第\\s*(\\d+)\\s*次构建");
    // Markdown：# 标题、- 列表
    private static final Pattern MD_HEADING = Pattern.compile("^#{1,6}\\s*(.*)$");
    private static final Pattern MD_LIST_ITEM = Pattern.compile("^[-*+]\\s+(.*)$");

    // 返回键：先关弹窗/抽屉，再返回上一页，游戏中打开菜单；都没有就退出
    private static final String BACK_JS =
            "(function(){try{return !!(window.H&&H.ui&&H.ui.androidBack&&H.ui.androidBack());}catch(e){return false;}})()";

    private static final int REQ_FILE_CHOOSER = 1;
    private static final int REQ_EXPORT = 2;

    private WebView webView;
    private ValueCallback<Uri[]> filePathCallback;
    private String pendingExport;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        final WebViewAssetLoader assetLoader = new WebViewAssetLoader.Builder()
                .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this))
                .build();

        webView = new WebView(this);
        webView.setBackgroundColor(0xFF0F1626);

        // Android 15 起 App 一律“边到边”显示：给状态栏、导航栏和刘海留出空间，网页不会被挡住
        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(0xFF0F1626);
        root.addView(webView, new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT));
        root.setOnApplyWindowInsetsListener((v, insets) -> {
            int l, t, r, b;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                Insets in = insets.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
                l = in.left; t = in.top; r = in.right; b = in.bottom;
            } else {
                l = insets.getSystemWindowInsetLeft(); t = insets.getSystemWindowInsetTop();
                r = insets.getSystemWindowInsetRight(); b = insets.getSystemWindowInsetBottom();
            }
            v.setPadding(l, t, r, b);
            return insets;
        });
        setContentView(root);

        WebSettings s = webView.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        // 背景音乐在第一次点击后才开始，和网页版一致
        s.setMediaPlaybackRequiresUserGesture(true);

        // 导出存档：网页里的下载链接在 WebView 里无效，改为让玩家选择保存位置
        webView.addJavascriptInterface(new Bridge(), "HumanitasAndroid");

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                return assetLoader.shouldInterceptRequest(request.getUrl());
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                if (LOCAL_HOST.equals(uri.getHost())) {
                    return false; // 本地页面，留在 App 内
                }
                openExternal(uri); // 外部链接（如功能建议）交给浏览器打开
                return true;
            }
        });

        // 导入存档：网页里的 <input type="file">
        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback, FileChooserParams params) {
                if (filePathCallback != null) filePathCallback.onReceiveValue(null);
                filePathCallback = callback;
                Intent intent = new Intent(Intent.ACTION_GET_CONTENT);
                intent.addCategory(Intent.CATEGORY_OPENABLE);
                intent.setType("*/*");
                try {
                    startActivityForResult(intent, REQ_FILE_CHOOSER);
                } catch (ActivityNotFoundException e) {
                    filePathCallback = null;
                    return false;
                }
                return true;
            }
        });

        // Android 13 起用新的返回手势接口（目标 SDK 36 时不再调用 onBackPressed）
        if (Build.VERSION.SDK_INT >= 33) {
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(
                    OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::handleBack);
        }

        if (savedInstanceState != null) {
            webView.restoreState(savedInstanceState);
        } else {
            webView.loadUrl(START_URL);
        }

        if (savedInstanceState == null && BuildConfig.UPDATE_CHECK) {
            checkForUpdate();
        }
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        super.onSaveInstanceState(outState);
        webView.saveState(outState);
    }

    // ---------- 网页调用的接口 ----------

    private class Bridge {
        /** 把存档文字保存成文件，由玩家选择位置 */
        @JavascriptInterface
        public void saveFile(String name, String text) {
            runOnUiThread(() -> {
                pendingExport = text;
                Intent intent = new Intent(Intent.ACTION_CREATE_DOCUMENT);
                intent.addCategory(Intent.CATEGORY_OPENABLE);
                intent.setType("application/json");
                intent.putExtra(Intent.EXTRA_TITLE, name);
                try {
                    startActivityForResult(intent, REQ_EXPORT);
                } catch (ActivityNotFoundException e) {
                    pendingExport = null;
                    Toast.makeText(MainActivity.this, R.string.export_fail, Toast.LENGTH_SHORT).show();
                }
            });
        }
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (requestCode == REQ_FILE_CHOOSER) {
            if (filePathCallback == null) return;
            Uri[] result = null;
            if (resultCode == RESULT_OK && data != null && data.getData() != null) {
                result = new Uri[]{data.getData()};
            }
            filePathCallback.onReceiveValue(result);
            filePathCallback = null;
        } else if (requestCode == REQ_EXPORT) {
            String text = pendingExport;
            pendingExport = null;
            if (resultCode != RESULT_OK || data == null || data.getData() == null || text == null) return;
            try (OutputStream out = getContentResolver().openOutputStream(data.getData())) {
                if (out == null) throw new Exception("no stream");
                out.write(text.getBytes(StandardCharsets.UTF_8));
                Toast.makeText(this, R.string.export_done, Toast.LENGTH_SHORT).show();
            } catch (Exception e) {
                Toast.makeText(this, R.string.export_fail, Toast.LENGTH_SHORT).show();
            }
        }
    }

    // ---------- 检查更新 ----------

    private void checkForUpdate() {
        new Thread(() -> {
            try {
                String json = httpGet(RELEASE_API, "application/vnd.github+json");
                if (json == null) return;

                JSONObject release = new JSONObject(json);
                Matcher m = BUILD_NO.matcher(release.optString("body", ""));
                if (!m.find()) return;

                long latest = Long.parseLong(m.group(1));
                if (latest <= currentVersionCode()) return;

                // 优先直接下载 APK，找不到就打开发布页面
                String url = release.optString("html_url", RELEASE_PAGE);
                JSONArray assets = release.optJSONArray("assets");
                if (assets != null) {
                    for (int i = 0; i < assets.length(); i++) {
                        JSONObject a = assets.getJSONObject(i);
                        if (a.optString("name", "").endsWith(".apk")) {
                            url = a.optString("browser_download_url", url);
                            break;
                        }
                    }
                }

                // 更新内容就在发布说明里（打包时写入，和这个 APK 一定对得上）
                CharSequence notes = null;
                String body = release.optString("body", "");
                if (hasHeading(body)) {
                    notes = markdownToStyled(firstSection(body));
                }

                // 最新版本号：取自发布标题，例如「Humanitas v0.9.0」
                Matcher vm = VERSION_NO.matcher(release.optString("name", ""));
                final String latestVersion = vm.find() ? vm.group(1) : null;

                final String downloadUrl = url;
                final CharSequence updateNotes = notes;
                runOnUiThread(() -> showUpdateDialog(downloadUrl, updateNotes, latestVersion));
            } catch (Exception ignored) {
                // 没网、超时、GitHub 暂时不可用：都静默跳过
            }
        }).start();
    }

    private void showUpdateDialog(String downloadUrl, CharSequence notes, String latestVersion) {
        if (isFinishing() || isDestroyed()) return;

        SpannableStringBuilder msg = new SpannableStringBuilder(getString(R.string.update_body));
        String current = currentVersionName();
        if (current != null) {
            msg.append("\n").append(getString(R.string.update_current, current));
        }
        if (latestVersion != null) {
            msg.append("\n").append(getString(R.string.update_latest, latestVersion));
        }
        if (notes != null && notes.length() > 0) {
            msg.append("\n\n").append(notes);
        }
        msg.append("\n\n").append(getString(R.string.update_ask));

        new AlertDialog.Builder(this)
                .setTitle(R.string.update_title)
                .setMessage(msg) // 内容太长时弹窗会自动出现滚动条
                .setPositiveButton(R.string.update_yes, (dialog, which) -> openExternal(Uri.parse(downloadUrl)))
                .setNegativeButton(R.string.update_no, null)
                .show();
    }

    /** 是否含有 # 标题 */
    private static boolean hasHeading(String md) {
        for (String line : md.split("\n")) {
            if (line.trim().startsWith("#")) return true;
        }
        return false;
    }

    /** 取出第一个 # 标题及其下面的内容，到下一个 # 标题为止（即最新一个版本） */
    private static String firstSection(String md) {
        StringBuilder out = new StringBuilder();
        boolean started = false;
        for (String line : md.replace("\r\n", "\n").split("\n", -1)) {
            boolean isHeading = line.trim().startsWith("#");
            if (isHeading && started) break;
            if (isHeading) started = true;
            if (started) out.append(line).append('\n');
        }
        return started ? out.toString() : md;
    }

    /** 把 Markdown 转成带格式的文字：# 标题加粗放大，- 列表变成「•」，**粗体** 加粗 */
    private static CharSequence markdownToStyled(String md) {
        return Html.fromHtml(markdownToHtml(md), Html.FROM_HTML_MODE_LEGACY);
    }

    private static String markdownToHtml(String md) {
        StringBuilder html = new StringBuilder();
        for (String raw : md.replace("\r\n", "\n").split("\n", -1)) {
            String line = raw.trim();
            Matcher h = MD_HEADING.matcher(line);
            Matcher li = MD_LIST_ITEM.matcher(line);
            if (line.isEmpty()) {
                html.append("<br>");
            } else if (h.matches()) {
                html.append("<b><big>").append(inlineHtml(h.group(1))).append("</big></b><br>");
            } else if (li.matches()) {
                html.append("&#8226;&nbsp;").append(inlineHtml(li.group(1))).append("<br>");
            } else {
                html.append(inlineHtml(line)).append("<br>");
            }
        }
        return html.toString()
                .replaceAll("(<br>){3,}", "<br><br>")
                .replaceAll("(<br>)+$", "");
    }

    /** 行内格式：先转义 HTML 特殊字符，再处理 **粗体**、[文字](链接)、`代码` */
    private static String inlineHtml(String text) {
        return TextUtils.htmlEncode(text)
                .replaceAll("\\[([^\\]]*)\\]\\([^)]*\\)", "$1")
                .replaceAll("\\*\\*(.+?)\\*\\*", "<b>$1</b>")
                .replace("`", "");
    }

    /** GET 请求，成功返回内容（UTF-8），否则返回 null */
    private static String httpGet(String url, String accept) throws Exception {
        HttpURLConnection conn = (HttpURLConnection) new URL(url).openConnection();
        try {
            conn.setConnectTimeout(5000);
            conn.setReadTimeout(5000);
            conn.setUseCaches(false);
            conn.setRequestProperty("Accept", accept);
            conn.setRequestProperty("User-Agent", "Humanitas-Android");
            if (conn.getResponseCode() != 200) return null;
            return readAll(conn.getInputStream());
        } finally {
            conn.disconnect();
        }
    }

    /** 当前安装的版本名称（取自 version-history.md，例如 0.9.0）；读不到时返回 null */
    private String currentVersionName() {
        try {
            String name = getPackageManager().getPackageInfo(getPackageName(), 0).versionName;
            if (name == null || name.isEmpty() || name.equals("0.0") || name.equals("0.0.0")) return null;
            return name.replaceFirst("^[vV]", "");
        } catch (PackageManager.NameNotFoundException e) {
            return null;
        }
    }

    @SuppressWarnings("deprecation")
    private long currentVersionCode() {
        try {
            PackageInfo pi = getPackageManager().getPackageInfo(getPackageName(), 0);
            return Build.VERSION.SDK_INT >= Build.VERSION_CODES.P ? pi.getLongVersionCode() : pi.versionCode;
        } catch (PackageManager.NameNotFoundException e) {
            return Long.MAX_VALUE; // 读不到版本号就不提示
        }
    }

    private static String readAll(InputStream in) throws Exception {
        try (InputStream is = in) {
            ByteArrayOutputStream out = new ByteArrayOutputStream();
            byte[] buf = new byte[8192];
            int n;
            while ((n = is.read(buf)) != -1) {
                out.write(buf, 0, n);
            }
            return new String(out.toByteArray(), StandardCharsets.UTF_8);
        }
    }

    // ---------- 通用 ----------

    private void openExternal(Uri uri) {
        try {
            startActivity(new Intent(Intent.ACTION_VIEW, uri));
        } catch (ActivityNotFoundException ignored) {
        }
    }

    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        handleBack();
    }

    private void handleBack() {
        webView.evaluateJavascript(BACK_JS, value -> {
            if (!"true".equals(value)) finish();
        });
    }

    @Override
    protected void onPause() {
        super.onPause();
        if (webView != null) webView.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (webView != null) webView.onResume();
    }

    @Override
    protected void onDestroy() {
        if (webView != null) {
            webView.destroy();
        }
        super.onDestroy();
    }
}
