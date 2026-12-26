package io.github.jssrom.kashif;

import android.content.Intent;
import android.net.Uri;
import android.os.Build;

/**
 * Receives the text the user selected ("Check with Kashif" in the selection menu)
 * or shared, and checks it. A shared picture (a screenshot of a message) is read on the phone by the page. The whole text is passed on; if it is very long, the page
 * itself says which part was checked.
 */
public class CheckActivity extends KashifActivity {
    @Override
    protected String messageToCheck() {
        Intent in = getIntent();
        if (in == null) return "";
        CharSequence text = Intent.ACTION_PROCESS_TEXT.equals(in.getAction())
                ? in.getCharSequenceExtra(Intent.EXTRA_PROCESS_TEXT)
                : in.getCharSequenceExtra(Intent.EXTRA_TEXT);
        return text == null ? "" : text.toString().trim();
    }

    @Override
    @SuppressWarnings("deprecation")       // the typed getter exists only from Android 13
    protected Uri imageToCheck() {
        Intent in = getIntent();
        if (in == null || !Intent.ACTION_SEND.equals(in.getAction()) || in.getType() == null || !in.getType().startsWith("image/")) return null;
        Uri image = Build.VERSION.SDK_INT >= 33 ? in.getParcelableExtra(Intent.EXTRA_STREAM, Uri.class) : (Uri) in.getParcelableExtra(Intent.EXTRA_STREAM);
        // Only pictures another app hands over itself; never a path, which could point at this app's own files
        return image != null && "content".equals(image.getScheme()) ? image : null;
    }
}
