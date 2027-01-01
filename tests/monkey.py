"""Random tapping. monkey.py <seed> <seconds> [app]"""
import sys,random,re,math; sys.path.insert(0,'tests')
from shot import *
seed=int(sys.argv[1]); secs=float(sys.argv[2]); app='app' in sys.argv; R=random.Random(seed); log=[]; seen={}
MOCK=re.search(r"MOCK='''(.*?)'''",open('/home/claude/doodlehorn/tests/race.py').read(),re.S).group(1)
with sync_playwright() as p:
    b,pg=page(p,s=.4); pg.set_default_timeout(20000)
    if app: pg.add_init_script(MOCK+"window.INC='';Native.shared=()=>{const t=INC;INC='';return t};Native.paste=()=>'words';Native.shareText=()=>{}")
    pg.goto(URL); E=pg.evaluate; pg.wait_for_function("window.MB&&MB.G.mode=='home'"); E("()=>{MB.view.lock=1;MB.G.lg.open=4;MB.G.set.tuned=%d;%s}"%(seed%2,"" if app else "MB.G.set.mode='touch';MB.Ctl.mode='touch'"))
    t0=time.time(); n=0; down=False
    while time.time()-t0<secs:
        n+=1; a=R.random(); x,y=R.randint(4,386),R.randint(4,776)
        try:
            if 'race' in sys.argv and E("MB.G.mode=='home'||MB.G.mode=='page'") and R.random()<.5:
                o=R.choice(["{}","{league:%d}","{keep:{name:'Pip',id:'gold',need:1,skill:.7,l:0,r:0,stake:MB.G.bag.m[0]}}"]); l=R.randrange(5); o=o.replace('%d',str(l)); o=o.replace('{','{quick:1,',1); E("([i,o,l])=>{const d=document.querySelector('#ask');if(d.open)return;if(o.includes('league'))i='l'+l+'r'+Math.min(3,(MB.G.lg.s[l]||{}).round||0);if(o.includes('league')&&(MB.G.lg.s[l]||{}).round>=4)return;MB.start(MB.trackOf(i),eval('('+o+')'))}",[f'l{l}r{R.randrange(4)}',o,l]); log.append('start '+o)
            elif 'race' in sys.argv and E("MB.G.mode=='ready'") and R.random()<.7: E("()=>{const b=document.querySelector('#rg');if(!document.querySelector('#ask').open&&!b.disabled)b.click()}"); log.append('go')
            elif a<.55:
                w=E("()=>{const d=document.querySelector('#ask'),r=d.open?d:document,q=[...r.querySelectorAll('button,input,textarea')].filter(e=>e.offsetParent&&!e.disabled);return q.length}")
                if w: i=R.randrange(w); d=E("i=>{const d=document.querySelector('#ask'),r=d.open?d:document,q=[...r.querySelectorAll('button,input,textarea')].filter(e=>e.offsetParent&&!e.disabled)[i];if(!q)return '';const t=(q.id||q.className||'')+' '+(q.textContent||'').slice(0,18);if(q.matches('input[type=range]')){q.value=Math.random()*100;q.dispatchEvent(new Event('input',{bubbles:true}))}else if(q.matches('input,textarea'))q.value='x'+Math.random();else q.click();return t}",i); log.append('tap '+d)
            elif a<.68: pg.mouse.click(x,y); log.append(f'click {x},{y}')
            elif a<.78:
                pg.mouse.move(x,y); pg.mouse.down()
                for _ in range(R.randint(2,14)): pg.mouse.move(R.randint(0,390),R.randint(0,780))
                pg.mouse.up(); log.append('drag')
            elif a<.80: pg.mouse.move(195,92); pg.mouse.down(); [pg.mouse.move(195+120*math.sin(i/6+seed),92+i*17) for i in range(1,42)]; pg.mouse.up(); log.append('draw')
            elif a<.87: log.append('back '+str(E("HH.back()")))
            elif a<.91: E("()=>{HH.onPause();setTimeout(()=>HH.onResume(),Math.random()*300)}"); log.append('pause/resume')
            elif a<.93: E("t=>HH.shared(t)",R.choice(['hello','MH6.abcdefghijklmnopqrstuvwxyz','MH3.abcdefghijklmnopqrstuvwxyz',''])); log.append('share')
            elif a<.97: pg.keyboard.press(R.choice(['Escape','p','ArrowLeft','ArrowUp','Enter','Tab',' '])); log.append('key')
            elif app: E("v=>{TL=v}",[R.uniform(-9,9),R.uniform(-9,9),R.uniform(-9,9)]); log.append('tilt')
            else: E("()=>{const G=MB.G;if(G.mode=='ride'&&!G.r.done){G.r.s=Math.max(G.r.s,G.M.finish-40);G.r.v=20}}"); log.append('near finish')
            if R.random()<.12: E("()=>{const G=MB.G;if(G.mode=='map')document.querySelector('#gl').dispatchEvent(new PointerEvent('pointerdown',{pointerId:77}));if(G.mode=='ride'&&!G.r.done){G.r.s=Math.max(G.r.s,G.M.finish-40);G.r.v=20}}")
        except Exception as e: pg.errs.append('driver: '+str(e).split('\n')[0][:200])
        m=E("()=>{const G=MB.G,v=[...document.querySelectorAll('main,#hud')].filter(e=>getComputedStyle(e).display!='none'&&e.offsetHeight>20).length;return [G.mode,v,!G.r||[G.r.s,G.r.d,G.r.v].every(Number.isFinite),G.bag.m.length>0]}"); seen[m[0]]=seen.get(m[0],0)+1
        if not m[1] or not m[2] or not m[3]: pg.errs.append(f'odd state {m}')
        if pg.errs: print('BAD ',seed,pg.errs[:3],'after',log[-8:]); pg.errs.clear(); break
        if R.random()<.3: time.sleep(R.random()*.25)
    # whatever happened, a race can still be started
    E("()=>{const d=document.querySelector('#ask');if(d.open)d.close();HH.onResume();MB.G.set.tuned=1;MB.home();MB.start(MB.trackOf('l0r0'),{quick:1})}")
    try: pg.wait_for_function("MB.G.mode=='ready'",timeout=15000); print('ok   seed',seed,n,'taps',seen)
    except Exception: print('BAD  seed',seed,'race would not start',E("MB.G.mode"),pg.errs[:2])
    b.close()
