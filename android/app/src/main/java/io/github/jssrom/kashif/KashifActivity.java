package io.github.jssrom.kashif;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.Collections;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;

/**
 * Shows the Kashif checker from files inside the app.
 *
 * Privacy: the app has no internet permission, so nothing can leave the phone. The message is handed to
 * the page directly, never through an address, so it is not kept in any browser history.
 * Links to other sites open outside the app, only when tapped.
 */
abstract class KashifActivity extends Activity {
    /** An address reserved by Google for files inside an app; it never reaches the internet. */
    static final String HOST = "appassets.androidplatform.net";
    static final String HOME = "https://" + HOST + "/index.html";
    private static final int PICK_IMAGE = 1;

    private static final Map<String, String> TYPES = new HashMap<>();
    static {
        TYPES.put("html", "text/html");
        TYPES.put("js", "text/javascript");
        TYPES.put("css", "text/css");
        TYPES.put("json", "application/json");
        TYPES.put("webmanifest", "application/manifest+json");
        TYPES.put("svg", "image/svg+xml");
        TYPES.put("png", "image/png");
        TYPES.put("woff2", "font/woff2");
        TYPES.put("wasm", "application/wasm");
    }

    private WebView web;
    private ValueCallback<Uri[]> picked;
    private String message = "";
    private Uri image;

    /** The message to check when the page opens; empty when the app was opened from its icon. */
    protected abstract String messageToCheck();

    /** The shared picture to read when the page opens, or null. */
    protected Uri imageToCheck() {
        return null;
    }

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        message = messageToCheck();
        image = imageToCheck();
        try {
            web = new WebView(this);
        } catch (RuntimeException e) {          // the phone's WebView is missing or being updated
            Toast.makeText(this, R.string.no_browser, Toast.LENGTH_LONG).show();
            finish();
            return;
        }
        web.getSettings().setJavaScriptEnabled(true);
        web.getSettings().setDomStorageEnabled(true);     // remembers the chosen language only
        web.getSettings().setAllowFileAccess(false);
        web.addJavascriptInterface(new Bridge(), "KashifApp");
        web.setWebViewClient(new LocalPages());
        web.setWebChromeClient(new ImagePicker());
        setContentView(web);
        web.loadUrl(HOME);
    }

    @Override
    public void onBackPressed() {
        if (web != null && web.canGoBack()) web.goBack();
        else super.onBackPressed();
    }

    @Override
    protected void onDestroy() {
        if (web != null) web.destroy();
        super.onDestroy();
    }

    /** What the page may ask the app for. Only pages inside the app are ever loaded, so only they can call it. */
    private final class Bridge {
        /** The shared message, once. */
        @JavascriptInterface
        public String message() {
            synchronized (KashifActivity.this) {
                String m = message;
                message = "";
                return m;
            }
        }

        /** True when a picture was shared: the page then asks for /shared-image, which is given once. */
        @JavascriptInterface
        public boolean hasImage() {
            synchronized (KashifActivity.this) {
                return image != null;
            }
        }

        /** The copied text, when the person taps "Paste". */
        @JavascriptInterface
        public String clipboard() {
            ClipboardManager board = (ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE);
            ClipData data = board == null ? null : board.getPrimaryClip();
            if (data == null || data.getItemCount() == 0) return "";
            CharSequence text = data.getItemAt(0).coerceToText(KashifActivity.this);
            return text == null ? "" : text.toString();
        }
    }

    private final class LocalPages extends WebViewClient {
        @Override
        public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
            Uri url = request.getUrl();
            if (!"https".equals(url.getScheme()) || !HOST.equals(url.getHost())) return notFound();
            String path = url.getPath() == null ? "/" : url.getPath();
            if (path.endsWith("/")) path += "index.html";
            if (path.contains("..")) return notFound();
            if (path.equals("/shared-image")) return sharedImage();
            InputStream file = open("web" + path);
            // The Android build tools unpack .gz files and drop that ending; the text reader accepts both forms
            if (file == null && path.endsWith(".gz")) file = open("web" + path.substring(0, path.length() - 3));
            if (file == null) return notFound();
            String ending = path.substring(path.lastIndexOf('.') + 1).toLowerCase(Locale.ROOT);
            String type = TYPES.get(ending);
            boolean text = type != null && (type.startsWith("text/") || type.contains("json"));
            return new WebResourceResponse(type == null ? "application/octet-stream" : type, text ? "utf-8" : null, file);
        }

        /** The shared picture, once. It is read here and given to the page; it is not stored. */
        private WebResourceResponse sharedImage() {
            Uri picture;
            synchronized (KashifActivity.this) {
                picture = image;
                image = null;
            }
            try {
                InputStream data = picture == null ? null : getContentResolver().openInputStream(picture);
                if (data == null) return notFound();
                String type = getContentResolver().getType(picture);
                return new WebResourceResponse(type != null && type.startsWith("image/") ? type : "image/*", null, data);
            } catch (IOException | SecurityException e) {
                return notFound();
            }
        }

        private InputStream open(String name) {
            try {
                return getAssets().open(name);
            } catch (IOException e) {
                return null;
            }
        }

        private WebResourceResponse notFound() {
            return new WebResourceResponse("text/plain", "utf-8", 404, "Not found",
                    Collections.<String, String>emptyMap(), new ByteArrayInputStream(new byte[0]));
        }

        @Override
        public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
            Uri url = request.getUrl();
            if (HOST.equals(url.getHost())) return false;
            String scheme = url.getScheme() == null ? "" : url.getScheme();
            if (request.hasGesture() && (scheme.equals("https") || scheme.equals("mailto") || scheme.equals("tel") || scheme.equals("sms"))) {
                try {
                    startActivity(new Intent(scheme.equals("tel") ? Intent.ACTION_DIAL : scheme.equals("sms") ? Intent.ACTION_SENDTO : Intent.ACTION_VIEW, url));
                } catch (ActivityNotFoundException e) {
                    Toast.makeText(KashifActivity.this, R.string.no_browser, Toast.LENGTH_LONG).show();
                }
            }
            return true;
        }
    }

    /** "Screenshot" and "QR code": the phone's own picture chooser, which needs no permission. */
    private final class ImagePicker extends WebChromeClient {
        @Override
        public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback, FileChooserParams params) {
            if (picked != null) picked.onReceiveValue(null);
            picked = callback;
            Intent pick = new Intent(Intent.ACTION_GET_CONTENT).addCategory(Intent.CATEGORY_OPENABLE).setType("image/*");
            try {
                startActivityForResult(pick, PICK_IMAGE);
            } catch (ActivityNotFoundException e) {
                picked = null;
                return false;
            }
            return true;
        }
    }

    @Override
    protected void onActivityResult(int request, int result, Intent data) {
        super.onActivityResult(request, result, data);
        if (request != PICK_IMAGE || picked == null) return;
        Uri image = result == RESULT_OK && data != null ? data.getData() : null;
        picked.onReceiveValue(image == null ? null : new Uri[] { image });
        picked = null;
    }
}
