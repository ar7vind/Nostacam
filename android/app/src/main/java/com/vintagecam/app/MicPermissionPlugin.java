package com.vintagecam.app;

import android.Manifest;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.provider.Settings;
import androidx.activity.result.ActivityResultLauncher;
import androidx.activity.result.contract.ActivityResultContracts;
import androidx.core.content.ContextCompat;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;

// Gives the web page one clear place to ask for the microphone, so videos
// record with sound. requestMic shows the system prompt through the activity
// result launcher, so the answer always comes back to the page.
@CapacitorPlugin(
    name = "MicPermission",
    permissions = { @Permission(alias = "microphone", strings = { Manifest.permission.RECORD_AUDIO }) }
)
public class MicPermissionPlugin extends Plugin {

    private static final String PREFS = "nostacam";
    private static final String ASKED = "mic_asked";

    private ActivityResultLauncher<String[]> micLauncher;
    private PluginCall pending;

    @Override
    public void load() {
        try {
            micLauncher = getActivity().registerForActivityResult(
                new ActivityResultContracts.RequestMultiplePermissions(),
                result -> {
                    boolean granted = Boolean.TRUE.equals(result.get(Manifest.permission.RECORD_AUDIO));
                    PluginCall call = pending;
                    pending = null;
                    if (call != null) call.resolve(stateResult(granted ? "granted" : "denied"));
                }
            );
        } catch (Exception e) {
            micLauncher = null;
        }
    }

    private boolean hasMic() {
        return ContextCompat.checkSelfPermission(getContext(), Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED;
    }

    private SharedPreferences prefs() {
        return getContext().getSharedPreferences(PREFS, 0);
    }

    private JSObject stateResult(String state) {
        JSObject out = new JSObject();
        out.put("microphone", state);
        return out;
    }

    // Asks the phone for the microphone. The system prompt appears here.
    @PluginMethod
    public void requestMic(PluginCall call) {
        if (hasMic()) {
            call.resolve(stateResult("granted"));
            return;
        }
        if (micLauncher == null) {
            call.reject("Microphone launcher is not ready");
            return;
        }
        if (pending != null) {
            // Only one prompt can be open. Close the older ask.
            pending.resolve(stateResult("denied"));
            pending = null;
        }
        prefs().edit().putBoolean(ASKED, true).apply();
        pending = call;
        try {
            micLauncher.launch(new String[] { Manifest.permission.RECORD_AUDIO });
        } catch (Exception e) {
            pending = null;
            call.reject("Cannot ask for the microphone");
        }
    }

    // Reports the microphone state for the settings row.
    @PluginMethod
    public void micState(PluginCall call) {
        if (hasMic()) {
            call.resolve(stateResult("granted"));
            return;
        }
        boolean asked = prefs().getBoolean(ASKED, false);
        boolean canAskAgain = false;
        try {
            canAskAgain = getActivity().shouldShowRequestPermissionRationale(Manifest.permission.RECORD_AUDIO);
        } catch (Exception e) {
            canAskAgain = false;
        }
        call.resolve(stateResult(asked && !canAskAgain ? "denied" : "prompt"));
    }

    // Opens this app's page in the phone Settings. A "do not ask again" choice
    // hides the mic prompt, so the user turns the microphone on there.
    @PluginMethod
    public void openSettings(PluginCall call) {
        try {
            Intent intent = new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS);
            intent.setData(Uri.fromParts("package", getContext().getPackageName(), null));
            intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            getContext().startActivity(intent);
            call.resolve();
        } catch (Exception e) {
            call.reject("Cannot open settings");
        }
    }
}
