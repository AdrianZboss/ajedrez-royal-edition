package com.adrianzboss.ajedrez.royal;
import android.app.Activity;
import android.os.Bundle;
import android.content.Intent;
import android.net.Uri;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import org.json.JSONObject;
import java.net.HttpURLConnection;
import java.net.URL;
import java.io.InputStream;
import java.io.ByteArrayOutputStream;
import java.nio.charset.StandardCharsets;

public class MainActivity extends Activity {
    private WebView web;
    private static final String PAGE="https://github.com/AdrianZboss/ajedrez-royal-edition/releases/latest";
    @Override public void onCreate(Bundle state){
        super.onCreate(state);
        web=new WebView(this); web.setBackgroundColor(0xff101217); setContentView(web);
        WebSettings settings=web.getSettings();settings.setJavaScriptEnabled(true);settings.setDomStorageEnabled(true);settings.setAllowFileAccess(false);settings.setAllowContentAccess(false);settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        web.setWebViewClient(new WebViewClient(){
            @Override public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest request){return true;}
            @Override public boolean shouldOverrideUrlLoading(WebView v,String url){return true;}
        });
        web.addJavascriptInterface(new RoyalBridge(),"AndroidRoyal");web.loadUrl("file:///android_asset/index.html");
    }
    private String version(){try{return getPackageManager().getPackageInfo(getPackageName(),0).versionName;}catch(Exception e){return "0.1.0";}}
    private void report(String message){runOnUiThread(()->{if(!isFinishing())web.evaluateJavascript("window.updateResult("+JSONObject.quote(message)+")",null);});}
    private int compare(String a,String b){String[] x=a.split("\\."),y=b.split("\\.");for(int i=0;i<3;i++){int n=i<x.length?Integer.parseInt(x[i]):0,m=i<y.length?Integer.parseInt(y[i]):0;if(n!=m)return Integer.compare(n,m);}return 0;}
    public class RoyalBridge {
        @JavascriptInterface public void openReleases(){runOnUiThread(()->{try{startActivity(new Intent(Intent.ACTION_VIEW,Uri.parse(PAGE)));}catch(Exception e){report("No hay navegador disponible.");}});}
        @JavascriptInterface public void checkUpdate(){new Thread(()->{HttpURLConnection c=null;try{
            c=(HttpURLConnection)new URL("https://api.github.com/repos/AdrianZboss/ajedrez-royal-edition/releases/latest").openConnection();c.setConnectTimeout(8000);c.setReadTimeout(8000);c.setRequestProperty("Accept","application/vnd.github+json");c.setRequestProperty("User-Agent","AjedrezRoyal-Android");
            if(c.getResponseCode()!=200){report("Versión instalada: "+version()+". Todavía no hay una publicación pública accesible.");return;}
            ByteArrayOutputStream bytes=new ByteArrayOutputStream();try(InputStream stream=c.getInputStream()){byte[] buf=new byte[4096];int n;while((n=stream.read(buf))!=-1){bytes.write(buf,0,n);if(bytes.size()>1000000)throw new IllegalStateException();}}
            String tag=new JSONObject(new String(bytes.toByteArray(),StandardCharsets.UTF_8)).getString("tag_name");java.util.regex.Matcher m=java.util.regex.Pattern.compile("^v(\\d+\\.\\d+\\.\\d+)$").matcher(tag);if(!m.matches()){report("Versión disponible no reconocida: "+tag);return;}String latest=m.group(1);report(compare(latest,version())>0?"Nueva versión "+latest+" disponible. Descarga el APK oficial y confirma la instalación en Android.":"Tu versión "+version()+" está al día.");
        }catch(Exception e){report("No se pudo comprobar la actualización. Revisa tu conexión o abre GitHub.");}finally{if(c!=null)c.disconnect();}}).start();}
    }
    @Override protected void onDestroy(){web.removeJavascriptInterface("AndroidRoyal");web.destroy();super.onDestroy();}
}
