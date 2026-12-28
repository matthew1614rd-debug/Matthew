import sys,json,base64,subprocess,threading,functools,http.server,os,time
import numpy as np, soundfile as sf
from playwright.sync_api import sync_playwright
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Q); threading.Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox'])
    g=b.new_page(); g.on('console',lambda m:print('C',m.text[:300]) if m.type=='error' else None); g.on('pageerror',lambda e:print('E',e))
    g.goto(f'http://127.0.0.1:{srv.server_port}/index.html')
    g.wait_for_function('window.ready',timeout=60000)
    J=lambda t:base64.b64decode(g.evaluate(f'shot({t})').split(',')[1])
    if sys.argv[1]=='sheet':
        import cv2; im=[]; t0=time.time(); ts=[float(x) for x in sys.argv[3:]]
        for t in ts: im.append(cv2.resize(cv2.imdecode(np.frombuffer(J(t),np.uint8),1),(360,640),interpolation=cv2.INTER_AREA))
        print('s/frame',(time.time()-t0)/len(ts))
        while len(im)%6: im.append(im[0]*0)
        cv2.imwrite(sys.argv[2],np.vstack([np.hstack(im[i:i+6]) for i in range(0,len(im),6)]))
    else:
        a,c,o=int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
        f=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-vf','scale=in_range=pc:out_range=tv:out_color_matrix=bt709','-c:v','libx264','-crf','19','-preset','veryfast','-threads','1','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-video_track_timescale','15360','t_'+o],stdin=subprocess.PIPE)
        for i in range(a,c): f.stdin.write(J(i/30))
        f.stdin.close(); assert f.wait()==0; os.rename('t_'+o,o)
    b.close()
