import cv2,numpy as np,sys,json
from PIL import Image,ImageDraw
# propose white plate-like rectangles per sampled frame
def cands(fr):
    h,w=fr.shape[:2]; s=900/h; sm=cv2.resize(fr,(int(w*s),900))
    hsv=cv2.cvtColor(sm,cv2.COLOR_BGR2HSV)
    m=((hsv[...,2]>150)&(hsv[...,1]<60)).astype(np.uint8)*255
    m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((5,5),np.uint8))
    cs,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_SIMPLE)
    out=[]
    for c in cs:
        x,y,ww,hh=cv2.boundingRect(c); a=ww*hh
        if a<150 or a>40000: continue
        ar=ww/max(hh,1)
        if not (1.2<ar<3.2): continue
        fill=cv2.contourArea(c)/a
        if fill<0.6: continue
        if y<0.35*900: continue
        out.append([x/sm.shape[1],y/900,ww/sm.shape[1],hh/900])
    return out
if __name__=='__main__':
    tiles=[]
    for c in sys.argv[1:]:
        p=c if '/' in c else f'public/media/yukon/{c}.mp4'
        cap=cv2.VideoCapture(p); n=int(cap.get(7))
        for fi in np.linspace(0,n-1,4).astype(int):
            cap.set(1,fi); ok,fr=cap.read()
            cc=cands(fr)
            im=Image.fromarray(cv2.cvtColor(fr,cv2.COLOR_BGR2RGB)).resize((270,480)); d=ImageDraw.Draw(im)
            for i,(x,y,w,h) in enumerate(cc):
                d.rectangle([x*270,y*480,(x+w)*270,(y+h)*480],outline='lime'); d.text((x*270,y*480-10),str(i),fill='lime')
            d.text((3,3),f'{c.split("/")[-1][:12]} f{fi}',fill='cyan'); tiles.append(im)
            print(c,fi,[[round(v,3) for v in b] for b in cc])
    W=Image.new('RGB',(270*8,480*((len(tiles)+7)//8)))
    for i,t in enumerate(tiles): W.paste(t,((i%8)*270,(i//8)*480))
    W.save('work/plates/cands.jpg',quality=85)
