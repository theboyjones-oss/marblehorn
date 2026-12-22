import sys,base64,os; sys.path.insert(0,'tests')
from shot import *; from PIL import Image
with sync_playwright() as p:
    b,pg=page(p,800,800,1); pg.goto(URL); pg.wait_for_function("window.MB&&MB.G.mode=='home'")
    u=pg.evaluate("async()=>{MB.G.mode='x';const L=await import('./js/looks.js');const v=MB.view;let u='';for(let i=0;i<150;i++){v.desk({kind:0,a:0,b:2,c:6},.02,5200,L.PALS[0],{},1,2.35);if(i===149)u=v.c.toDataURL('image/png')}return u}"); open('/tmp/mi.png','wb').write(base64.b64decode(u.split(',')[1])); print(pg.errs[:3]); b.close()
f=Image.open('/tmp/mi.png').convert('RGB'); R='/home/claude/marblehorn-app/app/src/main/res/'
for d,s in dict(mdpi=108,hdpi=162,xhdpi=216,xxhdpi=324,xxxhdpi=432).items(): f.resize((s,s),Image.LANCZOS).save(f'{R}mipmap-{d}/ic_fore.png')
w=f.width; f.crop((w//6,w//6,w*5//6,w*5//6)).resize((512,512),Image.LANCZOS).save('/tmp/s/icon.png')
