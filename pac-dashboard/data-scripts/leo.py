import math,random
random.seed(5); W,H=480,360
def smooth(P):
    n=len(P); m=lambda a,b:((a[0]+b[0])/2,(a[1]+b[1])/2); s=m(P[-1],P[0]); d=f'M{s[0]:.0f} {s[1]:.0f}'
    for k in range(n): e=m(P[k],P[(k+1)%n]); d+=f'Q{P[k][0]:.0f} {P[k][1]:.0f} {e[0]:.0f} {e[1]:.0f}'
    return d+'Z'
def lobe(x,y,r,sq,rot,a0,a1):
    n=4; o=[];i=[]
    for k in range(n+1):
        a=a0+(a1-a0)*k/n; t=math.sin(math.pi*(k+.6)/(n+1.2))
        ro=r*(.80+.36*t+random.uniform(-.07,.07)); ri=r*(.78-.30*t+random.uniform(-.06,.06))
        o.append((a,ro)); i.append((a,ri))
    P=[]
    for a,q in o+i[::-1]:
        u,v=q*math.cos(a)*sq,q*math.sin(a); P.append((x+u*math.cos(rot)-v*math.sin(rot),y+u*math.sin(rot)+v*math.cos(rot)))
    return smooth(P)
def dot(x,y,r):
    j=[random.uniform(.75,1.25) for _ in range(7)]; rot=random.uniform(0,6)
    return smooth([(x+r*1.4*q*math.cos(2*math.pi*k/7+rot),y+r*q*math.sin(2*math.pi*k/7+rot)) for k,q in enumerate(j)])
D=lambda x,y,a,b:math.hypot(min(abs(x-a),W-abs(x-a)),min(abs(y-b),H-abs(y-b)))
pts=[];sm=[]
for _ in range(30000):
    x,y,r=random.uniform(0,W),random.uniform(0,H),random.uniform(20,30)
    if all(D(x,y,a,b)>(r+c)*1.09 for a,b,c in pts): pts.append((x,y,r))
for _ in range(6000):
    x,y,r=random.uniform(0,W),random.uniform(0,H),random.uniform(4.5,8)
    if all(D(x,y,a,b)>r+c*1.22+3 for a,b,c in pts) and all(D(x,y,a,b)>r+c+9 for a,b,c in sm): sm.append((x,y,r))
ins=out=''
for x,y,r in pts:
    sq=random.uniform(.95,1.2); rot=random.uniform(0,6.28); n=random.choice([2,3,3,4]); st=random.getstate()
    for dx in(-W,0,W):
        for dy in(-H,0,H):
            if -45<x+dx<W+45 and -45<y+dy<H+45:
                random.setstate(st); X,Y=x+dx,y+dy
                ins+=smooth([(X+r*.72*random.uniform(.85,1.1)*math.cos(a),Y+r*.72*random.uniform(.85,1.1)*math.sin(a)) for a in [2*math.pi*k/8 for k in range(8)]])
                a=0
                for k in range(n):
                    s=2*math.pi/n; g=random.uniform(.18,.42); out+=lobe(X,Y,r,sq,rot,a+g/2,a+s-g/2); a+=s
for x,y,r in sm:
    st=random.getstate()
    for dx in(-W,0,W):
        for dy in(-H,0,H):
            if -14<x+dx<W+14 and -14<y+dy<H+14: random.setstate(st); out+=dot(x+dx,y+dy,r)
open('leopard.svg','w').write(f"<svg xmlns='http://www.w3.org/2000/svg' width='{W}' height='{H}' viewBox='0 0 {W} {H}'><rect width='{W}' height='{H}' fill='#c20a72'/><path fill='#7a0449' d='{ins}'/><path fill='#08060a' d='{out}'/></svg>")
