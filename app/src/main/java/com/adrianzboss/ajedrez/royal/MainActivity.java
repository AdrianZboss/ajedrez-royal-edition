package com.adrianzboss.ajedrez.royal;
import android.app.Activity;
import android.app.DownloadManager;
import android.database.Cursor;
import android.os.Handler;
import android.os.Looper;
import android.os.Environment;
import android.provider.Settings;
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
    private final Handler handler = new Handler(Looper.getMainLooper());
    private DownloadManager downloads;
    private long downloadId = -1;
    private String availableVersion = "";
    private final Runnable poll = new Runnable(){ @Override public void run(){pollDownload();} };
    private void downloadStatus(int pct,String message,boolean ready){
        if(!isFinishing() && web!=null) web.evaluateJavascript("window.downloadProgress("+pct+","+JSONObject.quote(message)+","+ready+")",null);
    }
    private void pollDownload(){
        if(downloadId<0||downloads==null||isFinishing()) return;
        try(Cursor c=downloads.query(new DownloadManager.Query().setFilterById(downloadId))){
            if(c==null||!c.moveToFirst()){downloadId=-1;downloadStatus(0,"No se encontró la descarga. Puedes reintentar.",false);return;}
            int status=c.getInt(c.getColumnIndexOrThrow(DownloadManager.COLUMN_STATUS));
            long total=c.getLong(c.getColumnIndexOrThrow(DownloadManager.COLUMN_TOTAL_SIZE_BYTES));
            long received=c.getLong(c.getColumnIndexOrThrow(DownloadManager.COLUMN_BYTES_DOWNLOADED_SO_FAR));
            if(status==DownloadManager.STATUS_SUCCESSFUL){downloadStatus(100,"APK descargado. Android comprobará la firma al instalar.",true);return;}
            if(status==DownloadManager.STATUS_FAILED){downloadId=-1;downloadStatus(0,"La descarga falló. Reintenta o usa el navegador.",false);return;}
            int progress=total>0?(int)Math.min(99,received*100/total):1;
            downloadStatus(Math.max(1,progress),status==DownloadManager.STATUS_PAUSED?"Descarga pausada por Android.":"Descargando APK oficial · "+Math.max(1,progress)+"%",false);
            handler.postDelayed(poll,500);
        }catch(Exception e){downloadStatus(0,"No se pudo consultar la descarga. Usa el navegador.",false);}
    }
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
    private String version(){try{return getPackageManager().getPackageInfo(getPackageName(),0).versionName;}catch(Exception e){return "0.4.1";}}
    private void report(String message){runOnUiThread(()->{if(!isFinishing())web.evaluateJavascript("window.updateResult("+JSONObject.quote(message)+")",null);});}
    private int compare(String a,String b){String[] x=a.split("\\."),y=b.split("\\.");for(int i=0;i<3;i++){int n=i<x.length?Integer.parseInt(x[i]):0,m=i<y.length?Integer.parseInt(y[i]):0;if(n!=m)return Integer.compare(n,m);}return 0;}
    public class RoyalBridge {
        @JavascriptInterface public void downloadUpdate(){runOnUiThread(()->{
            if(availableVersion.isEmpty()){report("Primero comprueba si hay una actualización.");return;}
            if(downloadId>=0){handler.removeCallbacks(poll);pollDownload();return;}
            try{
                downloads=(DownloadManager)getSystemService(DOWNLOAD_SERVICE);
                Uri url=Uri.parse("https://github.com/AdrianZboss/ajedrez-royal-edition/releases/download/v"+availableVersion+"/Ajedrez_Royal_Edition.apk");
                DownloadManager.Request request=new DownloadManager.Request(url);
                request.setTitle("Ajedrez Royal Edition "+availableVersion);
                request.setDescription("APK oficial firmado");
                request.setMimeType("application/vnd.android.package-archive");
                request.setNotificationVisibility(DownloadManager.Request.VISIBILITY_VISIBLE_NOTIFY_COMPLETED);
                request.setDestinationInExternalFilesDir(MainActivity.this,Environment.DIRECTORY_DOWNLOADS,"Royal-"+availableVersion+"-"+System.currentTimeMillis()+".apk");
                downloadId=downloads.enqueue(request);downloadStatus(1,"Iniciando descarga…",false);handler.postDelayed(poll,500);
            }catch(Exception e){downloadId=-1;downloadStatus(0,"No se pudo iniciar la descarga. Usa el navegador.",false);}
        });}
        @JavascriptInterface public void installUpdate(){runOnUiThread(()->{
            try{
                if(downloads==null||downloadId<0)return;
                Uri uri=downloads.getUriForDownloadedFile(downloadId);if(uri==null){pollDownload();return;}
                if(!getPackageManager().canRequestPackageInstalls()){
                    startActivity(new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,Uri.parse("package:"+getPackageName())));
                    downloadStatus(100,"Autoriza instalar desde esta app y vuelve a pulsar Instalar.",true);return;
                }
                Intent intent=new Intent(Intent.ACTION_VIEW);intent.setDataAndType(uri,"application/vnd.android.package-archive");intent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);startActivity(intent);
            }catch(Exception e){downloadStatus(100,"No se pudo abrir el instalador. Usa el navegador.",true);}
        });}
        @JavascriptInterface public void openReleases(){runOnUiThread(()->{try{startActivity(new Intent(Intent.ACTION_VIEW,Uri.parse(PAGE)));}catch(Exception e){report("No hay navegador disponible.");}});}
        @JavascriptInterface public void checkUpdate(){new Thread(()->{HttpURLConnection c=null;try{
            c=(HttpURLConnection)new URL("https://api.github.com/repos/AdrianZboss/ajedrez-royal-edition/releases/latest").openConnection();c.setConnectTimeout(8000);c.setReadTimeout(8000);c.setRequestProperty("Accept","application/vnd.github+json");c.setRequestProperty("User-Agent","AjedrezRoyal-Android");
            if(c.getResponseCode()!=200){report("Versión instalada: "+version()+". Todavía no hay una publicación pública accesible.");return;}
            ByteArrayOutputStream bytes=new ByteArrayOutputStream();try(InputStream stream=c.getInputStream()){byte[] buf=new byte[4096];int n;while((n=stream.read(buf))!=-1){bytes.write(buf,0,n);if(bytes.size()>1000000)throw new IllegalStateException();}}
            String tag=new JSONObject(new String(bytes.toByteArray(),StandardCharsets.UTF_8)).getString("tag_name");java.util.regex.Matcher m=java.util.regex.Pattern.compile("^v(\\d+\\.\\d+\\.\\d+)$").matcher(tag);if(!m.matches()){report("Versión disponible no reconocida: "+tag);return;}String latest=m.group(1);availableVersion=compare(latest,version())>0?latest:"";report(!availableVersion.isEmpty()?"Nueva versión "+latest+" disponible. Descarga el APK oficial y confirma la instalación en Android.":"Tu versión "+version()+" está al día.");
        }catch(Exception e){report("No se pudo comprobar la actualización. Revisa tu conexión o abre GitHub.");}finally{if(c!=null)c.disconnect();}}).start();}
    }
    @Override protected void onDestroy(){handler.removeCallbacks(poll);web.removeJavascriptInterface("AndroidRoyal");web.destroy();super.onDestroy();}
}
