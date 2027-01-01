"""Many races one after another: does memory keep growing?"""
import sys; sys.path.insert(0,'tests')
from shot import *
with sync_playwright() as p:
    b,pg=page(p,s=.4); pg.goto(URL); E=pg.evaluate; pg.wait_for_function("window.MB&&MB.G.mode=='home'"); E("()=>{MB.view.lock=1;MB.G.set.mode='touch';MB.Ctl.mode='touch';MB.G.lg.open=4}"); c=pg.context.new_cdp_session(pg); out=[]
    E("()=>{window.LIVE=0;const g=MB.view.r.getContext(),a=g.createBuffer.bind(g),d=g.deleteBuffer.bind(g);g.createBuffer=()=>{LIVE++;return a()};g.deleteBuffer=x=>{LIVE--;d(x)}}")
    for i in range(24):
        E("i=>MB.start(MB.trackOf('l'+i%5+'r'+i%4),{quick:1})",i); pg.wait_for_function("MB.G.mode=='ready'"); time.sleep(.25); E("()=>{MB.home();MB.bagPage();MB.workshop();MB.home()}")
        if i%6==5: E("MB.start(MB.trackOf('l2r1'),{quick:1})"); pg.wait_for_function("MB.G.mode=='ready'"); time.sleep(.4); c.send('HeapProfiler.collectGarbage'); q=E("[MB.view.r.info.memory.geometries,MB.view.r.info.memory.textures,MB.view.r.info.programs.length,LIVE,document.querySelectorAll('*').length]"); out.append(q+[round(c.send('Runtime.getHeapUsage')['usedSize']/1e6,1)]); print(out[-1])
    print('ok  ' if out[-1][5]-out[1][5]<4 and out[-1][3]<=out[0][3]+4 else 'BAD ','memory steady','ERR',pg.errs[:3]); b.close()
