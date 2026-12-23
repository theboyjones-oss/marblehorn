import sys; sys.path.insert(0,'tests')
from shot import *; import base64
JS='''async id=>{MB.G.seen=1;MB.G.set.mode='touch';MB.G.lg.open=4;MB.start(MB.trackOf(id),{quick:1});await new Promise(r=>{const f=()=>MB.G.mode==='ready'?r():setTimeout(f,40);f()});MB.G.hold=true;const v=MB.view,R=MB.G.race,M=MB.G.M,me=R.me,out={};v.lock=1;const rd=v.r.render,{drive,line}=await import('./js/run.js');const shot=(k,i)=>{v.r.render=rd;v.frame(R,.001,i*16.7,'ride',1);out[k]=v.c.toDataURL('image/jpeg',.9);v.r.render=()=>{}};v.r.render=()=>{};
for(let i=0;i<60*140&&!me.done;i++){me.steer=drive(me,1.0,line(M,me.s+me.v*.35));R.step(1/120);R.step(1/120);v.frame(R,1/60,i*16.7,'ride',1);if(!out.fast&&me.v>38)shot('fast',i);if(!out.bend&&me.t>8&&Math.abs(M.kap(me.s))>.02)shot('bend',i);if(!out.pack&&me.t>10&&R.all.filter(q=>q.s>me.s+2&&q.s<me.s+26).length>1)shot('pack',i);if(!out.loop&&me.t>9&&M.loopAt(me.s)&&me.s-M.loopAt(me.s).s>8)shot('loop',i)}
v.r.render=rd;MB.G.hold=false;MB.finish();return [out,me.pos,me.top]}'''
with sync_playwright() as p:
    b,pg=page(p); pg.goto(URL); pg.wait_for_function("window.MB&&MB.G.mode=='home'"); time.sleep(.8); pg.screenshot(path='/tmp/s/v_home.jpg',type='jpeg',quality=88)
    o,pos,top=pg.evaluate(JS,sys.argv[1] if len(sys.argv)>1 else 'l2r1'); print(list(o),pos,top*2.1*1.25)
    for k,u in o.items(): open(f'/tmp/s/v_{k}.jpg','wb').write(base64.b64decode(u.split(',')[1]))
    time.sleep(1); pg.screenshot(path='/tmp/s/v_res.jpg',type='jpeg',quality=88); print(pg.inner_text('.card')); print('ERR',pg.errs[:5]); b.close()
