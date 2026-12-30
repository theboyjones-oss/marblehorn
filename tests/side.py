import sys; sys.path.insert(0,'tests')
from shot import *; import base64
JS='''async()=>{MB.G.seen=1;MB.G.set.mode='touch';MB.G.lg.open=4;MB.start(MB.trackOf('l2r1'),{quick:1});await new Promise(r=>{const f=()=>MB.G.mode==='ready'?r():setTimeout(f,40);f()});MB.G.hold=true;const v=MB.view,R=MB.G.race,M=MB.G.M,me=R.me,out={},info=[];v.lock=1;const rd=v.r.render,{drive,line}=await import('./js/run.js');const shot=(k,i)=>{v.r.render=rd;v.frame(R,.001,i*16.7,'ride',1);out[k]=v.c.toDataURL('image/jpeg',.9);v.r.render=()=>{}};v.r.render=()=>{};let f0=-1,b0=-1,hv=0;
for(let i=0;i<60*140&&!me.done;i++){me.steer=drive(me,1.0,line(M,me.s+me.v*.35));if(me.t>9&&f0<0&&!M.loopAt(me.s)&&!M.jumps.some(j=>Math.abs(j.s-me.s)<60)){me.steer=1;me.gas=1}for(const k of [0,1])for(const [r,e] of R.step(1/120))if(r===me){if(e[0]==='fall'&&f0<0){f0=i;hv=me.v}if(e[0]==='back'&&b0<0){b0=i;info.push((i-f0)/60)}if(e[0]==='land'&&b0>0&&info.length===1)info.push((i-f0)/60,hv*2.6,me.v*2.6)}v.frame(R,1/60,i*16.7,'ride',1);if(!out.open&&me.t>5)shot('open',i);if(f0>0&&i===f0)shot('edge',i);if(f0>0&&i===f0+14)shot('over',i);if(b0>0&&i===b0+6)shot('drop',i);if(b0>0&&i===b0+34)shot('on',i);if(!out.loop&&me.t>9&&M.loopAt(me.s)&&me.s-M.loopAt(me.s).s>8)shot('loop',i);if(out.on&&out.loop)break}
v.r.render=rd;MB.G.hold=false;return [out,info]}'''
with sync_playwright() as p:
    b,pg=page(p); pg.goto(URL); pg.wait_for_function("window.MB&&MB.G.mode=='home'"); o,inf=pg.evaluate(JS); print('seconds to reappear, seconds to land, km/h before, km/h after:',[round(x,2) for x in inf]); print(list(o),'ERR',pg.errs[:4])
    for k,u in o.items(): open(f'/tmp/s/s_{k}.jpg','wb').write(base64.b64decode(u.split(',')[1]))
    b.close()
