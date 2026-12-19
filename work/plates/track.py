import cv2,numpy as np,json,sys
# per-frame white-plate detection inside ROI, normalized boxes; gaps interpolated
def detect(f,roi,minA):
    H,W=f.shape[:2]; x0,y0,x1,y1=[int(v) for v in (roi[0]*W,roi[1]*H,roi[2]*W,roi[3]*H)]
    sub=f[y0:y1,x0:x1]; hsv=cv2.cvtColor(sub,cv2.COLOR_BGR2HSV)
    m=((hsv[...,2]>140)&(hsv[...,1]<70)).astype(np.uint8)*255
    m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((15,15),np.uint8))
    cs,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_SIMPLE)
    best=None
    for c in cs:
        x,y,w,h=cv2.boundingRect(c); a=w*h
        if a<minA*W*H: continue
        fill=cv2.contourArea(c)/a
        if fill<0.55: continue
        if best is None or a>best[4]: best=(x,y,w,h,a)
    if not best: return None
    x,y,w,h,_=best
    return [(x+x0)/W,(y+y0)/H,w/W,h/H]
clip,roi,f0,f1,minA=sys.argv[1],json.loads(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]),float(sys.argv[5])
c=cv2.VideoCapture(f'public/media/yukon/{clip}.mp4'); n=int(c.get(7))
res={}
for i in range(n):
    ok,f=c.read()
    if not ok: break
    if f0<=i<=f1: res[i]=detect(f,roi,minA)
print(json.dumps({k:[round(x,4) for x in v] if v else None for k,v in res.items()}))
