import sys,time,threading,http.server,functools,json
from playwright.sync_api import sync_playwright
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory='/home/claude/marbled/www')); threading.Thread(target=srv.serve_forever,daemon=True).start(); URL=f'http://127.0.0.1:{srv.server_port}/index.html'
def page(p,w=390,h=780,s=1.2,**k):
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); c=b.new_context(viewport={'width':w,'height':h},device_scale_factor=s,**k); pg=c.new_page(); pg.set_default_timeout(60000); pg.errs=[]; pg.on('pageerror',lambda e: pg.errs.append(str(e)+(e.stack or '')[:300])); pg.on('console',lambda m: pg.errs.append(m.text[:900]) if m.type in('error','warning') and 'GPU stall' not in m.text else 0); return b,pg
