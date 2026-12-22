import sys; sys.path.insert(0,'tests')
from shot import *
FAKE='''window.LOG=[];const mode=%r;window.claude={use:n=>new Promise(r=>setTimeout(()=>r(mode==='none'?null:{request:async a=>{LOG.push(a.join());if(mode==='yes')setInterval(()=>{const e=new Event('devicemotion');e.accelerationIncludingGravity={x:0,y:6.9,z:6.9};dispatchEvent(e)},16);return mode}}),4000))};if(!window.DeviceMotionEvent)window.DeviceMotionEvent=function(){};'''
with sync_playwright() as p:
    for m in ('yes','no','none'):
        b,pg=page(p,has_touch=True,is_mobile=True); pg.add_init_script(FAKE%m); pg.goto(URL); pg.wait_for_function("window.MB&&MB.G.mode=='home'"); pg.click('#lgo'); pg.wait_for_selector('#ask h2',timeout=20000); print(m,'->',pg.inner_text('#ask h2'),'| asked for',pg.evaluate('LOG'),'| tilt on',pg.evaluate('MB.Ctl.useTilt()'),pg.errs[:2]); b.close()
