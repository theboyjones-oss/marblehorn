import sys; sys.path.insert(0,'tests')
from shot import *; import base64
JS='''async([id,list])=>{MB.G.seen=2;MB.G.set.mode='touch';MB.G.lg.open=4;MB.start(MB.trackOf(id),{quick:1});await new Promise(r=>{const f=()=>MB.G.mode==='ready'?r():setTimeout(f,40);f()});MB.G.hold=true;const v=MB.view,R=MB.G.race,M=MB.G.M,me=R.me;v.lock=1;const rd=v.r.render,out={};const {lane,drive}=await import('./js/run.js');let want=0;const shot=(k,i)=>{v.r.render=rd;v.frame(R,.001,i*16.7,'ride',1);out[k]=v.c.toDataURL('image/jpeg',.9);v.r.render=()=>{}};v.r.render=()=>{};let fired=-99,t0=performance.now(),n=0;
for(let i=0;i<60*140&&!me.done;i++){if(i%16===0)want=lane(me,want*.7);me.steer=drive(me,1.12,want);const ev=[];if(me.tank>=1&&M.vAt(me.s+20)>me.v&&!M.loopAt(me.s+14)){if(R.fire(ev)&&fired<0)fired=i}for(const e of R.step(1/120))if(e[0]===me&&e[1][0]==='drop')v.take(e[1][1],true);R.step(1/120);v.frame(R,1/60,i*16.7,'ride',1);n++;if(!out.drops&&me.di<M.drops.length&&M.drops[me.di].s-me.s<16&&me.t>4)shot('drops',i);if(i===fired+16)shot('squirt',i);if(i===fired+75)shot('after',i);if(!out.pack&&me.t>14&&R.all.filter(q=>q.s>me.s&&q.s<me.s+30).length>1)shot('pack',i);if(!out.loop&&me.t>9&&M.loopAt(me.s)&&me.s-M.loopAt(me.s).s>8)shot('loop',i)}
const ms=(performance.now()-t0)/n;v.r.render=rd;MB.G.hold=false;MB.finish();return [out,ms,me.shots,me.pos]}'''
with sync_playwright() as p:
    b,pg=page(p); pg.goto(URL); pg.wait_for_function("window.MB&&MB.G.mode=='home'"); time.sleep(1.5); pg.screenshot(path='/tmp/s/i_home.jpg',type='jpeg',quality=88); print(pg.errs[:4])
    for id in ('l0r0','l2r1'):
        o,ms,sh,pos=pg.evaluate(JS,[id,0]); print(id,list(o),round(ms,2),'ms a frame without drawing; shots',sh,'place',pos)
        for k,u in o.items(): open(f'/tmp/s/i_{k}.jpg','wb').write(base64.b64decode(u.split(',')[1]))
        time.sleep(1.2); pg.screenshot(path='/tmp/s/i_res.jpg',type='jpeg',quality=88); pg.click('#pr'); time.sleep(1); pg.screenshot(path='/tmp/s/i_print.jpg',type='jpeg',quality=88); pg.click('#kp'); pg.click('#no'); print(pg.errs[:4])
    pg.click('#hm'); time.sleep(1); pg.screenshot(path='/tmp/s/i_home2.jpg',type='jpeg',quality=88); print(pg.errs[:4]); b.close()
