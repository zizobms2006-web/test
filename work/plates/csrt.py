import cv2,json,sys
clip,fi,box,f0,f1=sys.argv[1],int(sys.argv[2]),json.loads(sys.argv[3]),int(sys.argv[4]),int(sys.argv[5])
c=cv2.VideoCapture(f'public/media/yukon/{clip}.mp4'); frames=[]
while True:
    ok,f=c.read()
    if not ok: break
    frames.append(f)
H,W=frames[0].shape[:2]; s=0.5
sm=[cv2.resize(f,(int(W*s),int(H*s))) for f in frames]
out={fi:box}
for rng in (range(fi+1,min(f1,len(frames)-1)+1), range(fi-1,f0-1,-1)):
    t=cv2.TrackerCSRT_create(); t.init(sm[fi],tuple(int(v*s) for v in box))
    for i in rng:
        ok,b=t.update(sm[i])
        if not ok: break
        out[i]=[v/s for v in b]
res={i:[round(out[i][0]/W,4),round(out[i][1]/H,4),round(out[i][2]/W,4),round(out[i][3]/H,4)] for i in sorted(out)}
json.dump(res,open(f'work/plates/{clip}.json','w'))
# overlay check sheet
from PIL import Image,ImageDraw
ks=sorted(res); pick=ks[::max(1,len(ks)//8)][:8]; tiles=[]
for i in pick:
    im=Image.fromarray(cv2.cvtColor(frames[i],cv2.COLOR_BGR2RGB)).resize((270,480)); d=ImageDraw.Draw(im)
    x,y,w,h=res[i]; d.rectangle([x*270,y*480,(x+w)*270,(y+h)*480],outline='lime',width=2); d.text((3,3),f'f{i}',fill='yellow'); tiles.append(im)
o=Image.new('RGB',(270*len(tiles),480))
for k,t in enumerate(tiles): o.paste(t,(k*270,0))
o.save(f'work/plates/{clip}_track.jpg',quality=85); print(len(res),min(ks),max(ks))
