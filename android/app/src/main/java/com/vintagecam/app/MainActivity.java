package com.vintagecam.app;

import android.os.Bundle;
import android.webkit.WebView;
import androidx.activity.EdgeToEdge;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        registerPlugin(MicPermissionPlugin.class);
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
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
