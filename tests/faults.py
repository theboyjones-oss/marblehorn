"""Awkward situations: each one was, or could be, a real fault. Run from the marbled folder."""
import sys,math,re,json; sys.path.insert(0,'tests')
from shot import *
MOCK=re.search(r"MOCK='''(.*?)'''",open('/home/claude/doodlehorn/tests/race.py').read(),re.S).group(1)
def g(p,l=0): p,l=map(math.radians,(p,l)); return [-9.81*math.sin(p)*math.sin(l),9.81*math.cos(p),9.81*math.sin(p)*math.cos(l)]
bad=0
def ok(n,c,x=''):
    global bad; bad+=not c; print('ok  ' if c else 'BAD ',n,x)
LOW="()=>{MB.view.lock=1;MB.view.pr=.35;MB.view.r.setPixelRatio(.35);MB.view.w=0}"
with sync_playwright() as p:
    HOME="window.MB&&MB.G.mode=='home'"
    # ---- the app, with tilt ----
    b,pg=page(p,s=1.0); pg.add_init_script(MOCK+"window.INC='';Native.shared=()=>{const t=INC;INC='';return t};Native.paste=()=>''"); E=pg.evaluate; pg.goto(URL); pg.wait_for_function(HOME); E(LOW); E("v=>{TL=v}",g(45))
    E("()=>{MB.G.set.tuned=0;MB.G.set.mode='tilt';MB.Ctl.mode='tilt';MB.start(MB.trackOf('l0r0'))}"); time.sleep(.3); ok('tilt set-up opens',pg.locator('#th').count()==1)
    E("HH.back()"); time.sleep(.5); ok('Back closes tilt set-up and stays closed',not E("document.querySelector('#ask').open"),E("MB.G.mode")); E("()=>{const d=document.querySelector('#ask');MB.G.set.tuned=1;if(d.open)d.close();MB.home()}"); time.sleep(.6); E("MB.home()")
    def ride(id='l0r0',o='{quick:1}'):
        E("([i,o])=>MB.start(MB.trackOf(i),eval('('+o+')'))",[id,o]); pg.wait_for_function("MB.G.mode=='ready'"); pg.click('#rg'); pg.wait_for_function("MB.G.mode=='ride'",timeout=60000)
    ride(o="{quick:1,keep:{name:'Pip',id:'ox',need:1,skill:.7,l:0,r:0,stake:'pepper'}}"); E("()=>{INC='just some words';HH.onPause();HH.shared(Native.shared());HH.onResume()}"); time.sleep(.3); ok('ordinary text shared mid-race leaves the race alone',E("MB.G.mode")=='pause',E("MB.G.mode")); 
    E("()=>{const d=document.querySelector('#ask');if(d.open)d.close();MB.home()}")
    E("()=>{MB.G.set.tuned=0;MB.start(MB.trackOf('l0r0'))}"); time.sleep(.2); E("()=>{INC='words';HH.shared(Native.shared())}"); time.sleep(.6); ok('sharing during tilt set-up does not start a race',E("MB.G.mode")=='page' and not E("document.querySelector('#ask').open"),E("MB.G.mode")); E("()=>{MB.G.set.tuned=1;const d=document.querySelector('#ask');if(d.open)d.close()}"); time.sleep(.3); E("MB.home()")
    E("()=>{MB.start(MB.trackOf('l0r0'),{quick:1});MB.home();MB.start(MB.trackOf('l0r3'),{quick:1})}"); time.sleep(.6); ok('the track you asked for is the one you get',E("MB.G.Mid==MB.G.p.id"),E("[MB.G.Mid,MB.G.p.id].join()")); print('ERR',pg.errs[:6]); ok('no errors in the app',not pg.errs); b.close()
    # ---- designer with two fingers ----
    b,pg=page(p,s=1.0); E=pg.evaluate; pg.goto(URL); pg.wait_for_function(HOME); E("()=>{MB.G.set.mode='touch';MB.G.seen=1}"); E(LOW); pg.click('#draw'); time.sleep(.3); bx=pg.locator('#live').bounding_box()
    def draw(up=True):
        pg.mouse.move(195,90); pg.mouse.down()
        for i in range(1,41): pg.mouse.move(26+(.5+.3*math.sin(i/40*8))*(bx['width']-52),90+i/40*(bx['height']-120))
        if up: pg.mouse.up()
    draw(); time.sleep(.2); draw(False); E("()=>document.querySelector('#up').click()"); time.sleep(.2); pg.mouse.up(); time.sleep(.2); ok('Next while still drawing',not pg.errs,pg.errs[:2]); pg.errs.clear()
    E("()=>document.querySelectorAll('#st button')[0].click()"); draw(False); E("()=>MB.home()"); pg.mouse.up(); time.sleep(.2); ok('leaving while still drawing',not pg.errs,pg.errs[:2]); pg.errs.clear()
    # ---- mouse let go outside the track ----
    E("()=>{MB.start(MB.trackOf('l0r0'),{quick:1})}"); pg.wait_for_function("MB.G.mode=='ready'"); pg.click('#rg'); pg.wait_for_function("MB.G.mode=='ride'",timeout=60000); q=pg.locator('#quit').bounding_box(); pg.mouse.move(195,400); pg.mouse.down(); pg.mouse.move(260,400); x,y=q['x']+q['width']/2,q['y']+q['height']/2; pg.mouse.move(x,y); pg.mouse.up(); time.sleep(.1); pg.mouse.move(80,500); time.sleep(.1); ok('letting go over a button stops steering',E("MB.Ctl.touch.steer")==0,E("MB.Ctl.touch.steer"))
    # ---- graphics card taken away and given back, as phones do in the background ----
    E("()=>{const d=document.querySelector('#ask');if(d.open)d.close();if(MB.G.mode=='ride')MB.pause()}"); px="()=>{const c=document.querySelector('#gl'),g=MB.view.r.getContext();MB.G.hold=true;MB.view.frame(MB.G.race,0,1000,'ride',1);const w=c.width,h=c.height,a=new Uint8Array(w*h*4);g.readPixels(0,0,w,h,g.RGBA,g.UNSIGNED_BYTE,a);let s=0;for(let i=0;i<a.length;i+=4)s+=a[i]+a[i+1]+a[i+2];MB.G.hold=false;return [Math.round(s/(w*h*3)),g.getError()]}"
    v0=E(px); E("()=>{window.LC=MB.view.r.getContext().getExtension('WEBGL_lose_context');LC.loseContext()}"); time.sleep(.8); E("LC.restoreContext()"); time.sleep(1.2); v1=E(px); ok('picture comes back after losing the graphics',abs(v0[0]-v1[0])<12 and v0[0]>5,f'{v0} {v1}'); E("()=>{MB.G.hold=false;MB.home()}"); time.sleep(.5); print('ERR',pg.errs[:4]); b.close()
    # ---- damaged saves ----
    for name,st in [('nulls',{k:'null' for k in ['times','own','league','set','look','bag','challenges','ghosts','use','fastest','seen','pace','mute']}),('wrong kinds',{**{k:'[1,2]' for k in ['times','league','set','look','bag','ghosts','use']},'own':'{"a":1}','challenges':'"x"','pace':'6'}),('cut short',{k:'{"m":[' for k in ['times','own','league','set','look','bag','challenges','ghosts']}),('odd contents',{'pace':'6','league':'{"open":9,"s":{"0":{"round":2},"1":null}}','bag':'{"m":["gone","clay",null],"of":[{"id":"gone"}]}','own':'[null,{"id":"d1"},{"id":"d2","name":"Good","pal":1,"t":0.5,"prof":'+json.dumps([.5]*160)+'},{"id":"d3","name":"Odd","pal":99,"prof":[null,5]}]','challenges':'[null,{"id":"c1"}]','look':'{"kind":50,"a":"x","b":-1,"c":99}','set':'{"sens":9,"mode":"zz"}','times':'{"l0r0":null,"l0r1":{"p":9}}','use':'"gone"','ghosts':'{"l0r0":{"t":20,"run":"!!"}}'})]:
        b,pg=page(p,s=1.0); pg.add_init_script("if(!sessionStorage.k){sessionStorage.k=1;const s="+json.dumps(st)+";for(const k in s)localStorage.setItem('marblehorn_'+k,s[k])}"); E=pg.evaluate; pg.goto(URL)
        try: pg.wait_for_function(HOME,timeout=9000); up=True
        except Exception: up=False
        ok(f'opens with damaged saves ({name})',up and not pg.errs,pg.errs[:2])
        if up:
            E(LOW)
            for f in ["MB.bagPage()","MB.keepPage()","MB.challPage()","MB.workshop()","MB.leaguePage(0)","MB.leaguePage(1)","MB.trackPage(MB.trackOf('l0r0'))","MB.trackPage(MB.trackOf('l0r1'))","MB.G.own.forEach(o=>MB.trackPage(o))","MB.home()"]:
                try: E("()=>{"+f+"}")
                except Exception as e: ok(f'{name}: {f}',False,str(e).split('\n')[0][:140])
            pg.errs.clear(); E("()=>{MB.G.set.mode='touch';MB.Ctl.mode='touch';MB.start(MB.trackOf('l0r0'),{quick:1})}")
            try: pg.wait_for_function("MB.G.mode=='ready'",timeout=9000); r=True
            except Exception: r=False
            ok(f'races with damaged saves ({name})',r and not pg.errs,pg.errs[:2])
        b.close()
print('faults:',bad)
