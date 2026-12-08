package mg.appforge.ateliercouturepremium;

import android.app.Activity;
import android.content.Context;
import android.print.PrintManager;
import android.print.PrintDocumentAdapter;
import android.print.PrintAttributes;
import android.webkit.JavascriptInterface;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.net.Uri;
import android.util.Base64;
import java.io.OutputStream;
import java.io.IOException;
import android.os.Bundle;
import android.os.Message;
import android.webkit.ValueCallback;
import android.webkit.WebView;
import android.webkit.WebSettings;
import android.webkit.WebViewClient;
import android.webkit.WebChromeClient;
import android.view.WindowManager;

public class MainActivity extends Activity {
    private static final int FILE_CHOOSER_REQUEST_CODE = 4102;
    private static final int BACKUP_CREATE_REQUEST_CODE = 4103;
    private static final int MAX_BACKUP_BYTES = 25 * 1024 * 1024;
    private WebView webView;
    private ValueCallback<Uri[]> filePathCallback;
    private byte[] pendingBackupBytes;
    private String pendingBackupName;

    private void printWebView(WebView target) {
        runOnUiThread(() -> {
            PrintManager manager = (PrintManager) getSystemService(Context.PRINT_SERVICE);
            if (manager == null || target == null) return;
            PrintDocumentAdapter adapter = target.createPrintDocumentAdapter("Atelier Mada Premium");
            PrintAttributes attributes = new PrintAttributes.Builder()
                .setMediaSize(PrintAttributes.MediaSize.ISO_A4)
                .setResolution(new PrintAttributes.Resolution("atelier", "Atelier", 300, 300))
                .setMinMargins(PrintAttributes.Margins.NO_MARGINS)
                .build();
            manager.print("Atelier Mada Premium", adapter, attributes);
        });
    }

    private void openExternal(Uri uri) {
        try {
            Intent intent = new Intent(Intent.ACTION_VIEW, uri);
            startActivity(intent);
        } catch (ActivityNotFoundException ex) {
            if (webView != null) webView.evaluateJavascript(
                "document.dispatchEvent(new CustomEvent('atelier-external-error',{detail:'Aucune application compatible trouvée'}))",
                null
            );
        }
    }

    private boolean isExternalAction(Uri uri) {
        String scheme = uri.getScheme() == null ? "" : uri.getScheme().toLowerCase();
        String host = uri.getHost() == null ? "" : uri.getHost().toLowerCase();
        return scheme.equals("sms") || scheme.equals("tel") || scheme.equals("mailto")
            || (scheme.equals("https") && (host.equals("wa.me") || host.endsWith(".whatsapp.com")));
    }

    private void notifyBackupResult(String event, String detail) {
        if (webView == null) return;
        String safe = detail == null ? "" : detail.replace("\\", "\\\\").replace("'", "\\'");
        webView.evaluateJavascript("document.dispatchEvent(new CustomEvent('" + event + "',{detail:'" + safe + "'}))", null);
    }

    private final class BackupBridge {
        @JavascriptInterface public void saveBase64(String encoded, String fileName) {
            if (encoded == null || encoded.isEmpty()) {
                runOnUiThread(() -> notifyBackupResult("atelier-backup-error", "Sauvegarde vide."));
                return;
            }
            runOnUiThread(() -> {
                try {
                    byte[] bytes = Base64.decode(encoded, Base64.DEFAULT);
                    if (bytes.length == 0 || bytes.length > MAX_BACKUP_BYTES) {
                        notifyBackupResult("atelier-backup-error", "La sauvegarde dépasse la limite Android de 25 Mo.");
                        return;
                    }
                    pendingBackupBytes = bytes;
                    String cleanName = fileName == null ? "atelier-mada-backup.json" : fileName.replaceAll("[^A-Za-z0-9._-]", "_");
                    pendingBackupName = cleanName.endsWith(".json") ? cleanName : cleanName + ".json";
                    Intent intent = new Intent(Intent.ACTION_CREATE_DOCUMENT);
                    intent.addCategory(Intent.CATEGORY_OPENABLE);
                    intent.setType("application/json");
                    intent.putExtra(Intent.EXTRA_TITLE, pendingBackupName);
                    startActivityForResult(intent, BACKUP_CREATE_REQUEST_CODE);
                } catch (Exception ex) {
                    pendingBackupBytes = null;
                    pendingBackupName = null;
                    notifyBackupResult("atelier-backup-error", "Impossible de préparer la sauvegarde : " + ex.getMessage());
                }
            });
        }
    }

    @Override protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().setSoftInputMode(WindowManager.LayoutParams.SOFT_INPUT_ADJUST_RESIZE);
        webView = new WebView(this);
        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(true);
        settings.setAllowContentAccess(true);
        settings.setUseWideViewPort(true);
        settings.setLoadWithOverviewMode(false);
        settings.setTextZoom(100);
        settings.setBuiltInZoomControls(false);
        settings.setSupportZoom(false);
        settings.setJavaScriptCanOpenWindowsAutomatically(true);
        settings.setSupportMultipleWindows(true);
        webView.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView view, android.webkit.WebResourceRequest request) {
                Uri uri = request.getUrl();
                String scheme = uri.getScheme() == null ? "" : uri.getScheme().toLowerCase();
                if (scheme.equals("file") && uri.toString().startsWith("file:///android_asset/")) return false;
                if (scheme.equals("https") || scheme.equals("http") || isExternalAction(uri)) {
                    openExternal(uri);
                    return true;
                }
                return true;
            }
        });
        webView.setWebChromeClient(new WebChromeClient() {
            @Override public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback, FileChooserParams params) {
                if (filePathCallback != null) filePathCallback.onReceiveValue(null);
                filePathCallback = callback;
                try {
                    Intent intent = params.createIntent();
                    startActivityForResult(Intent.createChooser(intent, "Choisir une photo"), FILE_CHOOSER_REQUEST_CODE);
                } catch (ActivityNotFoundException ex) {
                    filePathCallback = null;
                    callback.onReceiveValue(null);
                    return false;
                }
                return true;
            }

            @Override public boolean onCreateWindow(WebView view, boolean isDialog, boolean isUserGesture, Message resultMsg) {
                WebView popup = new WebView(MainActivity.this);
                popup.addJavascriptInterface(new Object() {
                    @JavascriptInterface public void print() { printWebView(popup); }
                }, "AtelierPrint");
                WebSettings popupSettings = popup.getSettings();
                popupSettings.setJavaScriptEnabled(true);
                popupSettings.setDomStorageEnabled(true);
                popup.evaluateJavascript("window.print=function(){AtelierPrint.print();}", null);
                popup.setWebViewClient(new WebViewClient() {
                    @Override public boolean shouldOverrideUrlLoading(WebView popupView, android.webkit.WebResourceRequest request) {
                        Uri uri = request.getUrl();
                        if (isExternalAction(uri)) {
                            openExternal(uri);
                            popupView.destroy();
                            return true;
                        }
                        return false;
                    }
                });
                WebView.WebViewTransport transport = (WebView.WebViewTransport) resultMsg.obj;
                transport.setWebView(popup);
                resultMsg.sendToTarget();
                return true;
            }
        });
        webView.addJavascriptInterface(new BackupBridge(), "AtelierBackup");
        setContentView(webView);
        webView.loadUrl("file:///android_asset/index.html");
    }

    @Override protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (requestCode == BACKUP_CREATE_REQUEST_CODE) {
            if (resultCode == RESULT_OK && data != null && data.getData() != null && pendingBackupBytes != null) {
                try (OutputStream output = getContentResolver().openOutputStream(data.getData(), "w")) {
                    if (output == null) throw new IOException("Impossible d’ouvrir la destination sélectionnée.");
                    output.write(pendingBackupBytes);
                    notifyBackupResult("atelier-backup-saved", pendingBackupName);
                } catch (Exception ex) {
                    notifyBackupResult("atelier-backup-error", "Écriture de la sauvegarde impossible : " + ex.getMessage());
                }
            } else {
                notifyBackupResult("atelier-backup-cancelled", "Enregistrement annulé.");
            }
            pendingBackupBytes = null;
            pendingBackupName = null;
            return;
        }
        if (requestCode == FILE_CHOOSER_REQUEST_CODE && filePathCallback != null) {
            Uri[] results = resultCode == RESULT_OK ? WebChromeClient.FileChooserParams.parseResult(resultCode, data) : null;
            filePathCallback.onReceiveValue(results);
            filePathCallback = null;
        }
    }

    @Override public void onBackPressed() {
        if (webView != null && webView.canGoBack()) webView.goBack(); else super.onBackPressed();
    }

    @Override protected void onDestroy() {
        if (filePathCallback != null) {
            filePathCallback.onReceiveValue(null);
            filePathCallback = null;
        }
        if (webView != null) { webView.destroy(); webView = null; }
        super.onDestroy();
    }
}
