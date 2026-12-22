import sys,math; sys.path.insert(0,'tests')
from shot import *
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (390,780)
with sync_playwright() as p:
    b,pg=page(p,W,H,1.1,has_touch=True); s=lambda n: pg.screenshot(path=f'/tmp/s/{n}.jpg',type='jpeg',quality=88); pg.goto(URL); pg.wait_for_function("window.MB&&MB.G.mode=='home'"); pg.evaluate("MB.G.set.mode='touch'"); pg.click('#draw'); time.sleep(1.2); s('d0')
    T=lambda q: pg.inner_text(q).replace('\n',' '); D=lambda e: pg.evaluate("async()=>{const {D,lay,spots}=await import('./js/designer.js');return "+e+"}"); box=lambda q: pg.locator(q).bounding_box(); f=lambda u:.5+.36*math.sin(u*9)
    def ok(n,c,x=''): print('ok  ' if c else 'BAD ',n,x)
    def line(k=0,a=0,z=1):
        c=box('#live'); X=lambda v:26+v*(c['width']-52); Y=lambda u:90+u*(c['height']-120); pg.mouse.move(X(f(k+a)),Y(a)); pg.mouse.down()
        for i in range(1,41): u=a+(z-a)*i/40; pg.mouse.move(X(f(k+u)),Y(u))
        pg.mouse.up(); time.sleep(.2)
    def drag(x0,y0,x1,y1,hold=None,up=True):
        pg.mouse.move(x0,y0); pg.mouse.down()
        for i in range(1,9): pg.mouse.move(x0+(x1-x0)*i/8,y0+(y1-y0)*i/8)
        time.sleep(.1); hold and s(hold); up and pg.mouse.up(); time.sleep(.15)
    def tok(k): q=box(f'[data-t="{k}"]'); return q['x']+q['width']/2,q['y']+q['height']/2
    def where(k,frac): return D(f"(()=>{{const o=spots({k}),q=lay()(o[Math.floor(o.length*{frac})]);return q}})()")
    pcs=lambda: D("D.j.map(q=>q[1])")
    ok('later steps wait for the line',pg.is_disabled('#st [data-i="1"]') and pg.is_disabled('#up')); line(0,0,.4); s('d1'); ok('half a line says keep going',pg.is_disabled('#up'),T('#rt')); line(0,.4,1); ok('finished in two goes',pg.is_enabled('#up'),T('#rt')); s('d2')
    pg.click('#up'); time.sleep(.2); s('d3'); a=T('#rt'); pg.evaluate("()=>{const e=document.querySelector('#tw');e.value=85;e.dispatchEvent(new Event('input',{bubbles:true}))}"); time.sleep(.4); ok('bends change',a!=T('#rt'),a+' -> '+T('#rt')+' '+T('#tn')); s('d4'); pg.evaluate("()=>{const e=document.querySelector('#tw');e.value=50;e.dispatchEvent(new Event('input',{bubbles:true}))}"); time.sleep(.4)
    pg.click('#up'); time.sleep(.2); ok('nothing added for you',pcs()==[],T('#rt')); s('d5')
    for k,fr in ((1,.1),(3,.5),(2,.9)):
        q=where(k,fr); x,y=tok(k); drag(x,y,q[0]+12,q[1]+40+8,hold=f'd6{k}'); ok('dragged on',pcs()[-1:]==[k],T('#rt'))
    ok('all fit',D("D.fit.length")==3); s('d7')
    x,y=tok(1); drag(x,y,x,y-60 if False else y-4); ok('a tiny move is a tap, not a drag',len(pcs())==3); c=box('#live'); drag(x,y,x+30,y+20); n=len(pcs()); ok('dropped off the track',n==3,T('#rt'))
    pg.mouse.click(*tok(1)); time.sleep(.1); ok('tap to pick',pg.get_attribute('[data-t="1"]','aria-pressed')=='true',T('#rt')); q=where(1,.5); pg.mouse.click(*q); time.sleep(.1); ok('tap to place',len(pcs())==4,T('#rt'))
    q=D("lay()(D.fit[1][0])"); pg.mouse.click(*q); time.sleep(.15); s('d8'); ok('tap a piece',pg.locator('#rm').count()==1,T('#rt')); pg.click('#rm'); ok('removed',len(pcs())==3,T('#rt'))
    q=D("lay()(D.fit[0][0])"); a=D("JSON.stringify(D.j)"); k=D("D.fit[0][1]"); drag(*q,q[0],c['height']+90,hold='d9'); ok('dragged to the bin',len(pcs())==2,T('#rt'))
    q=D("lay()(D.fit[0][0])"); drag(*q,W-20 if q[0]<W/2 else 20,min(q[1]+190,c['height']-10)); ok('moved or put back, never lost',len(pcs())==2,T('#rt'))
    pg.click('#cl'); ok('clear all',pcs()==[]); pg.click('#cl'); ok('fill it for me',len(pcs())>0 and D("D.fit.length==D.j.length"),str(pcs())); 
    pg.evaluate("HH.back()"); ok('phone back goes one step',pg.get_attribute('#st [data-i="1"]','aria-pressed')=='true'); pg.click('#rb'); ok('Back again',T('#dh')=='Draw your track'); pg.click('#lp'); time.sleep(.2); s('da'); ok('longer asks for part 2',T('#dh')=='Draw part 2',T('#rt')); line(1); pg.click('#st [data-i="2"]'); pg.click('#ps2 [data-k="1"]'); time.sleep(.2); q=where(3,.4); drag(*tok(3),q[0],q[1]+40); s('db'); ok('a loop on part 2',D("D.j.some(q=>q[0]>1&&q[1]===3)"),T('#rt'))
    n=D("D.fit.length"); pg.click('#up'); ok('then the tune',T('#dh')=='Tap out a tune'); s('dc'); pg.click('#up'); pg.wait_for_function("MB.G.mode=='map'"); ok('race has just my pieces',pg.evaluate("MB.G.M.loops.length+MB.G.M.jumps.length")==n,str(n)); print('ERR',pg.errs[:4])
    pg.evaluate("MB.home()"); pg.click('#draw'); time.sleep(.3); line(0); pg.click('#up'); pg.click('#up'); pg.click('#up'); pg.click('#up'); pg.wait_for_function("MB.G.mode=='map'"); ok('a plain track stays plain',pg.evaluate("MB.G.M.loops.length+MB.G.M.jumps.length")==0); print('ERR',pg.errs[:4]); b.close()
