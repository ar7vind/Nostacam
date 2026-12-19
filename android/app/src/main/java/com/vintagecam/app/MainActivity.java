package com.vintagecam.app;

import android.graphics.Bitmap;
import android.os.Bundle;
import android.webkit.WebView;
import androidx.activity.EdgeToEdge;
import com.getcapacitor.Bridge;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.BridgeWebChromeClient;

public class MainActivity extends BridgeActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        registerPlugin(MicPermissionPlugin.class);
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
        removeDefaultVideoPoster();
    }

    // The WebView draws a gray play-button image inside every video tag until
    // the first frame arrives. The camera preview uses video tags, so that
    // image looked like a startup logo. Give WebView a clear 1x1 poster.
    private void removeDefaultVideoPoster() {
        Bridge bridge = getBridge();
        WebView webView = bridge != null ? bridge.getWebView() : null;
        if (webView == null) return;
        webView.setWebChromeClient(new BridgeWebChromeClient(bridge) {
            @Override
            public Bitmap getDefaultVideoPoster() {
                return Bitmap.createBitmap(1, 1, Bitmap.Config.ARGB_8888);
            }
        });
    }

    // The back button goes one step back inside the app: it closes the open
    // gallery, filter or settings and keeps the app running.
    @SuppressWarnings("deprecation")
    @Override
    public void onBackPressed() {
        WebView webView = getBridge() != null ? getBridge().getWebView() : null;
        if (webView == null) {
            MainActivity.super.onBackPressed();
            return;
        }
        webView.evaluateJavascript(
                "(window.vcHandleBack ? window.vcHandleBack() : 'exit')",
                value -> {
                    if (value == null || value.contains("exit")) {
                        finish();
                    }
                });
    }
}
