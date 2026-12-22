import sys; sys.path.insert(0,'tests')
from shot import *
with sync_playwright() as p:
    b,pg=page(p); s=lambda n: pg.screenshot(path=f'/tmp/s/{n}.jpg',type='jpeg',quality=88); pg.goto(URL); time.sleep(5); s('a0'); print(pg.errs[:4]); pg.click('#mine'); time.sleep(1.5); s('a1'); pg.evaluate("MB.view.lock=1;MB.home();MB.start(MB.trackOf('l0r0'),{league:0})"); pg.wait_for_function("MB.G.mode=='map'"); time.sleep(3.2); s('a2'); pg.wait_for_function("MB.G.mode=='ready'"); time.sleep(.5); s('a3'); print(pg.errs[:4]); b.close()
