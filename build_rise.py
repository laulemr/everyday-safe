"""Package Everyday Safe for a Rise 360 code block (Code > Upload project).
Run `python3 build.py` first, then `python3 build_rise.py`. Writes dist/everyday-safe-rise.zip.
index.html is a fixed-height frame, because Rise sizes code blocks to their content and the app fills its window.
app.html is the whole app. Pictures and fonts are in the ZIP (fonts inside app.html), so nothing loads from GitHub.
Rise reports to the LMS itself, so the app's own SCORM connection is switched off here. The block is marked
complete when the learner passes the final challenge."""
import base64,os,re,zipfile
R=os.path.dirname(os.path.abspath(__file__))+'/'
s=open(R+'standalone.html',encoding='utf-8').read()
def once(a,b):
    global s
    assert s.count(a)==1,(a[:60],s.count(a)); s=s.replace(a,b)
once('function lmsFind(){','function lmsFind(){return null; ')
once('function syncSoon(){',"function riseDone(){if(S.done.final) try{window.parent.postMessage({type:'complete'},'*');}catch(e){}}\nfunction syncSoon(){riseDone(); ")
once('lmsInit(); render();','riseDone(); render();')
once(' Your completion and final-challenge score are recorded in the learning system. ${APP_URL}`','`')
F=[('Roboto','roboto',w) for w in (400,500,700)]+[('Roboto Slab','roboto-slab',w) for w in (500,600,700)]
css='<style>'+''.join("@font-face{font-family:'%s';font-weight:%d;font-display:swap;src:url(data:font/woff2;base64,%s) format('woff2')}"%(n,w,base64.b64encode(open(R+'rise/fonts/%s-latin-%d-normal.woff2'%(f,w),'rb').read()).decode()) for n,f,w in F)+'</style>'
s,n=re.subn(r'<link[^>]*fonts\.(?:googleapis|gstatic)\.com[^>]*>\s*','',s); assert n
s=s.replace('<head>','<head>\n'+css,1); assert 'fonts.g' not in s
index='''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Everyday Safe</title>
<style>
html,body{margin:0}
iframe{display:block;width:100%;height:800px;border:1px solid #c9d3cc;border-radius:12px;box-sizing:border-box}
@media (max-width:500px){iframe{height:680px}}
</style>
</head>
<body>
<iframe id="app" src="app.html" title="Everyday Safe, workplace safety app" allow="clipboard-write"></iframe>
<script>
// Rise listens for this message to mark the block complete. The app sends it when the final challenge is passed.
addEventListener('message',function(e){
  if(e.source===document.getElementById('app').contentWindow&&e.data&&e.data.type==='complete')
    window.parent.postMessage({ type: 'complete' }, '*');
});
</script>
</body>
</html>
'''
os.makedirs(R+'dist',exist_ok=True); out=R+'dist/everyday-safe-rise.zip'
with zipfile.ZipFile(out,'w',zipfile.ZIP_DEFLATED) as z:
    z.writestr('index.html',index); z.writestr('app.html',s)
    for d,src in (('img/','img/'),):
        for f in sorted(os.listdir(R+src)):
            if not f.startswith('.'): z.write(R+src+f,d+f,compress_type=zipfile.ZIP_STORED)
print(out,os.path.getsize(out)//1024,'KB')
