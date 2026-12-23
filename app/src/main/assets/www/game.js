(()=>{var Se=(e,t,i)=>e<t?t:e>i?i:e,Oe=(e,t,i)=>e+(t-e)*i,Pt=(e,t,i)=>(i=Se((i-e)/(t-e),0,1),i*i*(3-2*i));function pr(e){return e=e>>>0||1,()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var wt=3,sp=5.6,B1=sp+6.6;var op=17,je=160,fr=1250,Ir=5;function qs(e,t,i){for(let r=0;r<60;r++){let a=pr(e*97+r*7919),n=[],o=(_,p)=>{for(let f=0;f<_;f++)n.push(p(f/_))},s=0,l=a()<.5?1:-1,h=0;for(o(26,()=>0);n.length*wt<i-150;){let _=a(),p=_<.3+t*.22?"slow":_<.66?"mid":"fast",f=p==="slow"?Oe(24,13.5,t)+a()*5:p==="mid"?Oe(52,32,t)+a()*14:85+a()*50,E=p==="slow"?Oe(70,135,t):p==="mid"?70:42,D=p==="slow"?55:24;l=s*l>.5||a()<.82?-l:l;let R=(D+a()*(E-D))*Math.PI/180,T=1.75;if(Math.abs(s+l*R)>T&&(Math.sign(s)===l&&(l=-l),R=Math.min(R,Math.abs(l*T-s))),R<.2)continue;let b=Math.max(4,Math.round(R*f*1.35/wt)),m=N=>Pt(0,.3,N)*(1-Pt(.7,1,N)),y=0;for(let N=0;N<b;N++)y+=m(N/b);let I=l*R/(y*wt);o(b,N=>I*m(N)),s+=l*R,p==="slow"&&h++,o(Math.round((p==="fast"?14:Oe(46,22,t))/wt+a()*(a()<.3?40:12)),()=>0)}o(24,_=>-s/(24*wt)),o(26,()=>0);let c=[[0,0]],d=0;for(let _ of n){d+=_*wt;let p=c[c.length-1];c.push([p[0]+Math.sin(d)*wt,p[1]+Math.cos(d)*wt])}let u=c.map(_=>_[0]);if(Math.max(...u)-Math.min(...u)>330||h<1+t*3||c[c.length-1][1]<i*.3)continue;let v=!0;for(let _=0;_<c.length&&v;_+=3)for(let p=_+24;p<c.length;p+=3)if(Math.hypot(c[_][0]-c[p][0],c[_][1]-c[p][1])<36){v=!1;break}if(v)return c}return qs(e+1e3,Math.max(0,t-.15),i)}var lp=e=>e<.5?{A:Oe(190,270,e*2),R:80*Math.pow(17/80,e*2)}:{A:Oe(270,390,e*2-1),R:Oe(17,13.5,e*2-1)};function yn(e,t){let i=t==null?.5:Se(t,0,1),r=t==null?0:55;if(i>.5){let s=hp(e,.09),l=Math.pow(i*2-1,.75);e=Array.from(e,(h,c)=>Oe(h,s[c],l))}let{A:a,R:n}=lp(i),o=Sh(e,a,n,i,r);if(i<=.5)return o;for(let s=0;s<9&&(o.length*wt>4300*e.length/je||cp(o));s++)a*=.9,n=Math.min(20,n*1.05),o=Sh(e,a,n,i,r);return o}function hp(e,t){let i=e.length,r=new Array(i),a=(n,o)=>{let s=0,l=-1;for(let h=n+1;h<o;h++){let c=Math.abs(e[h]-Oe(e[n],e[o],(h-n)/(o-n)));c>s&&(s=c,l=h)}if(s>t)a(n,l),a(l,o);else for(let h=n;h<=o;h++)r[h]=Oe(e[n],e[o],(h-n)/(o-n))};return a(0,i-1),r}function cp(e){for(let t=0;t<e.length;t+=3)for(let i=t+22;i<e.length;i+=3)if(Math.hypot(e[t][0]-e[i][0],e[t][1]-e[i][1])<27)return!0;return!1}function Sh(e,t,i,r,a){let n=e.length,o=r<.5?Math.round(Oe(240,14,Math.sqrt(r*2))):14,s=[];for(let h=-8;h<n+8;h++)s.push([(.5-e[Se(h,0,n-1)])*t,h*fr/je]);let l=h=>{let c=[h[0]],d=0;for(let u=1;u<h.length;u++){let g=Math.hypot(h[u][0]-h[u-1][0],h[u][1]-h[u-1][1]),v=wt-d;for(;v<=g;)c.push([Oe(h[u-1][0],h[u][0],v/g),Oe(h[u-1][1],h[u][1],v/g)]),v+=wt;d=g-(v-wt)}return c};s=l(s);for(let h=0;h<900;h++){let c=0,d=s.length,u=new Array(d);u[0]=s[0],u[d-1]=s[d-1];for(let g=1;g<d-1;g++){let v=Math.abs(up(s,g)),_=a&&(g<42||g>d-42)?Math.max(i,a):i;c=Math.max(c,v*_/i);let p=h<o||v>1/_?.5:v>1/(_*22/17)?.25:0;u[g]=p?[Oe(s[g][0],(s[g-1][0]+s[g+1][0])/2,p),Oe(s[g][1],(s[g-1][1]+s[g+1][1])/2,p)]:s[g]}if(s=u,h%25===24&&(s=l(s)),h>o&&c<17/(15*i))break}return l(s)}function up(e,t){let i=e[t-1],r=e[t],a=e[t+1],n=r[0]-i[0],o=r[1]-i[1],s=a[0]-r[0],l=a[1]-r[1],h=Math.hypot(n,o)||1;return Math.asin(Se((s*o-l*n)/(h*(Math.hypot(s,l)||1)),-1,1))/h}function mr(e){let t={},i=t.n=e.length,r=t.len=(i-1)*wt,a=t.px=new Float64Array(i),n=t.pz=new Float64Array(i),o=t.th=new Float64Array(i),s=t.k=new Float64Array(i),l=1e9,h=-1e9,c=1e9,d=-1e9;e.forEach(([g,v],_)=>{a[_]=g,n[_]=v,l=Math.min(l,g),h=Math.max(h,g),c=Math.min(c,v),d=Math.max(d,v)});for(let g=0;g<i;g++){let v=Math.max(0,g-1),_=Math.min(i-1,g+1);o[g]=Math.atan2(a[_]-a[v],n[_]-n[v])}for(let g=1;g<i;g++){for(;o[g]-o[g-1]>Math.PI;)o[g]-=2*Math.PI;for(;o[g]-o[g-1]<-Math.PI;)o[g]+=2*Math.PI}let u=new Float64Array(i);for(let g=1;g<i-1;g++)u[g]=(o[g+1]-o[g-1])/(2*wt);for(let g=0;g<i;g++){let v=0,_=0;for(let p=-2;p<=2;p++){let f=Se(g+p,0,i-1),E=3-Math.abs(p);v+=u[f]*E,_+=E}s[g]=v/_}t.corners=[];for(let g=0;g<i;g++)if(Math.abs(s[g])>1/150){let v=Math.sign(s[g]),_=g,p=0,f=g,E=0;for(;g<i&&s[g]*v>1/170;)Math.abs(s[g])>p&&(p=Math.abs(s[g]),f=g),E+=Math.abs(s[g])*wt,g++;if(E>.22){let D=dp(p);t.corners.push({a:_*wt,b:g*wt,apex:f*wt,dir:v,k:p,angle:E,v:D,level:D>34?0:D>23?1:2})}}return Object.assign(t,{x0:l,x1:h,z0:c,z1:d}),t}function yh(e,t,i,r){for(let a=Math.max(0,t/wt|0);a<=Math.min(e.n-1,i/wt);a++)if(Math.abs(e.k[a])>1/r)return!1;return!0}var gr=(e,t)=>{let i=t*fr,r=0,a=e.n-1;for(;r<a;){let n=r+a>>1;e.pz[n]<i?r=n+1:a=n}return r*wt};var dp=e=>Math.min(46,Math.sqrt(op*1.12/Math.max(e,1e-4)));var ai=.62,Ft=6.4,Fa=Ft-.34,gt=1.5,$s=16,pp=.15,Js=7.6,fp=1.1,Ys={a:.42,b:.78,t:1.4},Zi=1.25,Eh=[3,3,3,3],mp=2*Math.PI*Js,Ks=Ft*2+2.6,Ba=e=>1.9*Math.pow(Math.min(1.15,Math.abs(e)/Ft),3),bh=e=>Math.sign(e)*1.9*3/Ft*Math.pow(Math.min(1,Math.abs(e)/Ft),2),gp=[0,7,13],vp=[0,1.75,2.7];function En(e,t,i){return t<80?"start":t>e.len-(i===3?110:140)?"finish":yh(e,t-(i===3?14:20),t+(i===3?16:i===2?70:48),i===3?90:75)?"":"bend"}function vr(e,t){let i=[];for(let[r,a]of t.slice().sort((n,o)=>n[0]-o[0])){let n=gr(e,r);!En(e,n,a)&&(!i.length||n-i[i.length-1][0]>(i[i.length-1][1]===2?80:60))&&i.push([n,a])}return i}function Qs(e,t,i){let r=[],a=0;for(let n=95;n<e.len-150;n+=8){if(n-a<Oe(165,105,i))continue;let o=t(),s=o<.36?3:o<.36+.34*i?2:1;!En(e,n,s)&&t()<.8&&(r.push([n,s]),a=n)}return r}function wh(e,t,i){i=i||{};let r=mr(e),a=pr(t),n=i.diff==null?.4:i.diff,o=i.items?vr(r,i.items):Qs(r,a,n),s={seed:t,diff:n,plan:r,jumps:[],loops:[],pegs:[],open:[]},l=[],h=[],c=[],d=[],u=[],g=A=>{let F=Se(A/3,0,r.n-1.001),z=F|0;return[Oe(r.px[z],r.px[z+1],F-z),Oe(r.pz[z],r.pz[z+1],F-z),Oe(r.th[z],r.th[z+1],F-z),Oe(r.k[z],r.k[z+1],F-z)]},v=0,_=0,p=0,f=a()*6,E=A=>-pp*A-3.4*Math.sin(A*.021+f)-1.6*Math.sin(A*.047+f*2);for(let A=0;A<=r.len;A+=gt){for(;p<o.length&&A>=o[p][0];){let[,X]=o[p++],G=l.length*gt;if(X<3){s.jumps.push({s:G,kind:X,gap:gp[X]});continue}let[Y,oe,ce]=g(A),Z=bn([-Math.sin(ce),E(A+1)-E(A),Math.cos(ce)]),ee=[-Math.cos(ce),0,-Math.sin(ce)],ue=ka(ee,Z),Ee=[-(Y+v),E(A),oe+_],Te=a()<.5?1:-1,ne=Math.round(mp/gt);s.loops.push({s:G,len:ne*gt});for(let Ne=0;Ne<ne;Ne++){let $e=Ne/ne*Math.PI*2,Ce=Te*Ks*Pt(.12,.88,Ne/ne);l.push([0,1,2].map(st=>Ee[st]+Z[st]*Math.sin($e)*Js+ue[st]*(1-Math.cos($e))*Js+ee[st]*Ce)),h.push([0,1,2].map(st=>ue[st]*Math.cos($e)-Z[st]*Math.sin($e))),c.push(0),d.push(0)}v+=Math.cos(ce)*Te*Ks,_-=Math.sin(ce)*Te*Ks}let[F,z,,L]=g(A);u.push([A,l.length*gt]),l.push([-(F+v),E(A),z+_]),h.push(null),c.push(L),d.push(Se(L*8,-.62,.62))}let D=s.n=l.length;s.len=(D-1)*gt;for(let A of s.jumps)for(let F=0;F<D;F++){let z=F*gt-A.s;z>-15&&z<=0&&(l[F][1]+=vp[A.kind]*Math.pow((z+15)/15,1.8))}let R=[],T=[];for(let A=0;A<D;A++){let F=s.jumps.some(oe=>A*gt<=oe.s&&(A+1)*gt>oe.s),z=l[Math.max(0,A-1)],L=l[Math.min(D-1,F?A:A+1)],X=bn([L[0]-z[0],L[1]-z[1],L[2]-z[2]]),G=h[A];if(!G){let oe=bn(ka(X,[0,1,0])),ce=ka(oe,X),Z=Math.cos(d[A]),ee=Math.sin(d[A]);G=[0,1,2].map(ue=>ce[ue]*Z+oe[ue]*ee)}let Y=bn(ka(X,G));R.push(X),T.push(Y),h[A]=ka(Y,X)}Object.assign(s,{P:l,F:R,R:T,U:h,K:c,B:d}),s.toRun=A=>{let F=0,z=u.length-1;for(;F<z;){let L=F+z>>1;u[L][0]<A?F=L+1:z=L}return u[F][1]};let b=(A,F)=>{let z=Se(F/gt,0,D-1.001),L=z|0;return Oe(A[L],A[L+1],z-L)},m=(A,F)=>{let z=Se(F/gt,0,D-1.001),L=z|0,X=z-L,G=A[L],Y=A[L+1];return[Oe(G[0],Y[0],X),Oe(G[1],Y[1],X),Oe(G[2],Y[2],X)]};s.kap=A=>b(c,A),s.bank=A=>b(d,A),s.pos=A=>m(l,A),s.fwd=A=>m(R,A),s.right=A=>m(T,A),s.up=A=>m(h,A),s.loopAt=A=>s.loops.find(F=>A>=F.s-1&&A<=F.s+F.len+1),s.gapAt=A=>s.jumps.find(F=>A>F.s&&A<F.s+F.gap),s.openAt=A=>s.open.some(F=>A>F[0]&&A<F[1]),s.high=E,s.flat=A=>{let F=0;for(let[z,L]of s.open)F=Math.max(F,Pt(z-4,z,A)*(1-Pt(L,L+4,A)));return F},s.at=(A,F,z)=>{let L=s.pos(A),X=s.right(A),G=s.up(A),Y=Ba(F)*(1-s.flat(A))+(z||0);return[L[0]+X[0]*F+G[0]*Y,L[1]+X[1]*F+G[1]*Y,L[2]+X[2]*F+G[2]*Y]},s.corners=r.corners.map(A=>({...A,a:s.toRun(A.a),b:s.toRun(A.b),apex:s.toRun(A.apex)}));let y=new Float64Array(D);for(let A=0;A<D;A++){let F=0;for(let z=-4;z<=4;z++)F=Math.max(F,Math.abs(c[Se(A+z,0,D-1)]));y[A]=Math.min(46,Math.sqrt(18.5/Math.max(F,1e-4)))}s.vAt=A=>b(y,A);let I=(A,F)=>s.jumps.some(z=>A<z.s+z.gap+32&&F>z.s-24)||s.loops.some(z=>A<z.s+z.len+12&&F>z.s-34),N=(A,F)=>{for(let z=A;z<F;z+=3)if(Math.abs(s.kap(z))>1/170)return!1;return!I(A,F)},w=60;for(let A=90;A<s.len-120;A+=7){if(A-w<70)continue;let F=a();if(F<.14+.12*n&&N(A-6,A+48))s.open.push([A,A+26+16*n]),w=A+40;else if(F<.42&&n>.12&&N(A-4,A+52)){let z=2+Math.round(n*2),L=a()<.5?1:-1;for(let X=0;X<z;X++)s.pegs.push({s:A+4+X*13,d:L*(X&1?-1:1)*(1+a()*2.2)});w=A+z*13}}let U=l[0][2],O=l[D-1][2];s.gs=(l[D-1][1]-l[0][1])/Math.max(200,O-U),s.gb=1e9;for(let A of l)s.gb=Math.min(s.gb,A[1]-s.gs*(A[2]-U));if(s.gb-=34,s.sea=A=>s.gb+s.gs*(A-U),s.x0=Math.min(...l.map(A=>A[0])),s.x1=Math.max(...l.map(A=>A[0])),s.z0=Math.min(...l.map(A=>A[2])),s.z1=Math.max(...l.map(A=>A[2])),s.start=22,s.finish=s.len-60,s.chimes=[],i.tune&&i.tune.length){let F=i.tune[i.tune.length-1][0]+10;for(let z=0;z<60;z++){let L=!1;for(let[X,G]of i.tune){let Y=60+(X+z*F)*1.3;if(Y>s.finish-6)break;L=!0,!s.gapAt(Y)&&!s.gapAt(Y+.8)&&s.chimes.push({s:Y,n:G})}if(!L)break}}return s}var ka=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]];var bn=e=>{let t=Math.hypot(...e)||1;return[e[0]/t,e[1]/t,e[2]/t]},Zs=class{constructor(t,i){this.T=t,Object.assign(this,{s:t.start,d:0,v:0,w:0,steer:0,gas:0,help:.5,f:1,y:0,vy:0,air:!1,airT:0,hop:0,hv:0,hit:0,daze:0,fell:0,ghost:0,t:0,draft:0,falls:0,top:0,done:"",st:Eh},i||{}),this.ci=0,this.place()}place(){this.fell>0||(this.p=this.T.at(this.s,this.d,ai+this.hop),this.air&&(this.p[1]=this.y))}step(t){let i=this.T,r=[];if(this.t+=t,this.ghost=Math.max(0,this.ghost-t),this.hit=Math.max(0,this.hit-t),this.daze=Math.max(0,this.daze-t),this.fell>0){this.fell-=t;let u=this.p,g=this.fv;g[1]-=22*t;for(let v=0;v<3;v++)u[v]+=g[v]*t;return!this.wet&&u[1]<i.sea(u[2])&&(this.wet=!0,r.push(["splash",u.slice()])),this.fell<=0&&(this.s=this.back,this.d=this.w=0,this.v=13,this.air=!1,this.hop=this.hv=0,this.ghost=1.3,this.place(),r.push(["back"])),r}let a=this.done?-.9:Se(this.gas,-1,this.daze>0?-.1:1),n=this.done?0:Se(this.steer,-1,1),o=i.fwd(this.s)[1],s=i.loopAt(this.s),l=i.openAt(this.s),h=this.v,c=this.w;if(!this.air){let[u,g,v,_]=this.st,p=1+.02*(u-3)+.013*(v-3),f=.0038/(this.f*this.f*p*p),E=-$s*.72*o+(a>0?5.6*(1-.02*(v-3)):9.5*(1+.06*(_-3)))*a-n*n*fp*h/25-f*h*h-.25+this.draft*3-Math.abs(bh(this.d))*(l?0:.5);h<13&&a>-.3&&(E+=(13-h)*.5),h+=E*t;let D=this.done?0:s?11:6*Math.min(1,this.t);h=Math.max(D,h);let R=i.kap(this.s),T=n*(this.hop>0?7:13)*(1+.05*(g-3))-R*h*h*(1-.03*(g-3))+$s*Math.sin(i.bank(this.s))*.9-(l?0:$s*bh(this.d));T-=this.help*(this.d*.3+c*1)*(1-.6*Math.abs(n)),s&&(T-=this.d*6+c*3),c=(c+T*t)*Math.exp(-t*.55),this.done&&(c*=Math.exp(-t*2))}this.v=h,this.w=c,this.top=Math.max(this.top,h);let d=this.s;if(this.s+=h*t/Se(1-i.kap(this.s)*this.d,.6,1.5),this.d+=c*t,this.s>i.len-4&&(this.s=i.len-4,this.v=0),(this.hop>0||this.hv>0)&&(this.hv-=24*t,this.hop+=this.hv*t,this.hop<=0)){let u=-this.hv;this.hop=0,this.hv=u>3.4?u*.36:0,u>1.5&&r.push(["touch",u])}if(Math.abs(this.d)>Fa){let u=Math.sign(this.d),g=this.w*u;if(this.d=u*Fa,g>0){let v=Se(g/9,0,1);this.hit<=0&&g>.8?(this.hit=.3,this.v=Math.min(this.v,Math.max(6,this.v*(1-Oe(Ys.a,Ys.b,v)*(1-.09*(this.st[2]-3))))),this.daze=Ys.t*(.5+.5*v),this.w=-u*Oe(2.4,4.6,v),!s&&!this.air&&(this.hv=Oe(3.6,6.4,v)),r.push(["barrier",Oe(.35,1,v)])):(this.w=-u*g*.2,this.v=Math.min(this.v,Math.max(6,this.v-5*t)))}}if(!this.air)for(let u of i.jumps)d<=u.s&&this.s>u.s&&(this.air=!0,this.airT=0,this.y=i.at(u.s,this.d,ai+this.hop)[1],this.vy=i.fwd(u.s-.4)[1]*h+Math.max(0,this.hv)*.5,this.hop=this.hv=0,r.push(["jump",u]));if(this.air){this.airT+=t,this.vy-=20*t,this.y+=this.vy*t;let u=i.at(this.s,this.d,ai)[1],g=i.gapAt(this.s);this.y<u-(g?1.4:0)&&(g||this.y<u-1.25?this.fall(r,"gap"):(this.air=!1,r.push(["land",this.airT])))}else{for(;this.ci<i.chimes.length&&i.chimes[this.ci].s<=this.s;this.ci++)i.chimes[this.ci].s>d-.01&&r.push(["chime",i.chimes[this.ci]]);for(let u of i.pegs){let g=this.s-u.s,v=this.d-u.d,_=Math.hypot(g,v),p=ai+.36;if(_<p&&_>0&&this.hop<1.1){let f=g/_,E=v/_,D=this.v*f+this.w*E;this.s+=f*(p-_),this.d+=E*(p-_),D<0&&(this.v=Math.max(3,this.v-1.55*D*f),this.w-=1.55*D*E,r.push(["peg",Math.min(1,-D/14)]))}}}return!this.done&&this.fell<=0&&this.s>=i.finish&&(this.done="finish",this.time=(this.t-(this.s-i.finish)/Math.max(1,this.v))/Zi,r.push(["finish"])),this.place(),r}fall(t,i){let r=this.T,a=r.fwd(this.s),n=r.right(this.s),o=r.gapAt(this.s)||r.jumps.find(s=>this.s>s.s&&this.s<s.s+s.gap+6);this.place(),this.fv=[0,1,2].map(s=>a[s]*this.v*.8+n[s]*this.w*1.2),this.air&&(this.fv[1]=Math.min(this.vy,0)),this.fell=1.55,this.wet=!1,this.falls++,this.air=!1,this.hop=this.hv=0,this.back=o?o.s+o.gap+4:Math.max(r.start,this.s-6),t.push(["fall",i])}};function eo(e,t,i){let r=e.T,a=e.v,n=99;for(let l=0;l<80;l+=5){let h=r.vAt(e.s+l)*Math.sqrt(e.f)/t,c=Math.sqrt(h*h+2*7.2*Math.max(0,l-4));c<n&&(n=c)}e.gas=Se((n-a)*.5,-1,1);let o=i||0;for(let l of r.pegs)l.s>e.s&&l.s-e.s<20&&Math.abs(o-l.d)<1.35&&(o=l.d+(o>=l.d?1.5:-1.5));(r.openAt(e.s+10)||r.openAt(e.s))&&(o=Se(o,-3.2,3.2));for(let l of r.jumps)l.s>e.s-1&&l.s-e.s<40&&(o=Se(o,-3.4,3.4),l.s-e.s<32&&(e.gas=Math.max(e.gas,a<(l.kind>1?27:20)?1:-1)));let s=r.kap(e.s+a*.12);return Se(((o-e.d)*2.6-e.w*1.7+s*a*a*.35)/9,-1,1)}function Th(e,t){let i=0,r=0;for(let a of e.corners){if(a.a>t+60)break;if(a.b<t-40)continue;let n=a.apex,o=Math.max(16,(a.b-a.a)/2),s=(t-n)/o,l=a.level?4.1:3,h=Math.exp(-Math.abs(s)*.7),c=a.dir*l*(Math.abs(s)<.55?1:Math.abs(s)<1.7?Oe(1,-.85,Pt(.55,1.5,Math.abs(s))):-.85*Math.max(0,1-(Math.abs(s)-1.7)/1.2));i+=c*h,r+=h}return r>0?Se(i/r,-4.4,4.4):0}var Tn=class{constructor(t,i,r,a,n){this.T=t,this.trk=[],this.rnd=pr(r||3),this.t=0;let o=[0,-3,3,-1.5,1.5,0],s=[0,3,3,6,6,9];i.length===1&&(o.length=2,o[0]=-1.8,o[1]=1.8,s[1]=0),this.all=o.map((l,h)=>new Zs(t,{s:t.start+s[h],d:l,id:h,ai:!!h,name:h?i[h-1].name:"You",skill:h?i[h-1].skill:1,lane:l,next:.5+h*.3,care:1,off:0,want:null,look:h*.03,keen:0,help:h?.5:a??.5,st:(h?i[h-1].st:n)||Eh,gst:h&&i[h-1].gst||null})),this.me=this.all[0],this.order()}order(){let t=this.all.slice().sort((i,r)=>i.done&&r.done?i.time-r.time:i.done?-1:r.done?1:r.s-i.s);return t.forEach((i,r)=>{i.pos=r+1}),t}step(t){let i=t*Zi;this.t+=t;let r=[],a=this.all,n=this.me,o=this.T;!n.done&&this.t-t>=this.trk.length/5-1e-9&&this.trk.push([n.s,n.d,n.fell>0?0:n.air?Math.max(0,n.p[1]-this.T.at(n.s,n.d,ai)[1]):n.hop]);for(let s of a){let l=0;if(!s.gst){for(let c of a)if(c!==s&&!c.gst&&!c.done&&c.fell<=0){let d=c.s-s.s;d>1.4&&d<20&&Math.abs(c.d-s.d)<1.7&&!s.air&&s.v>12&&(l=Math.max(l,1.15-Math.abs(d-4)/17))}}let h=Se(l,0,1);s.draft=Oe(s.draft,h,Math.min(1,i*(h>s.draft?3.5:.9)))}for(let s of a){if(s.gst){this.haunt(s,r);continue}if(s.ai){if(s.f=s.skill,(s.next-=i)<0&&(s.next=.8+this.rnd()*1.8,s.off=(this.rnd()-.5)*6*(1.25-s.skill),s.care=.92+(1-s.skill)*.75+(this.rnd()<.05?-.2:(this.rnd()-.5)*.07)),(s.look-=i)<0){s.look=.18;let h=null;for(let c of a)if(c!==s&&!c.gst&&!c.done&&c.fell<=0){let d=c.s-s.s;d>.4&&d<3+s.v*.32&&Math.abs(c.d-s.d)<1.45&&(!h||d<h.s-s.s)&&(h=c)}if(h&&(s.f>h.f||s.v>h.v)){let c=g=>Math.abs(g)<Fa-.9&&!a.some(v=>v!==s&&v!==h&&!v.gst&&v.fell<=0&&Math.abs(v.s-h.s)<5&&Math.abs(v.d-g)<1.35),d=Th(o,s.s+12),u=[h.d-1.9,h.d+1.9].filter(c).sort((g,v)=>Math.abs(g-s.d)+Math.abs(g-d)*.5-Math.abs(v-s.d)-Math.abs(v-d)*.5);u.length&&(s.want=u[0],s.keen=.7)}else(s.keen-=.18)<0&&(s.want=null)}s.lane=Oe(s.lane,s.want==null?Th(o,s.s+s.v*.35)*Se(s.skill*2.4-1.35,.2,1)+s.off:s.want,Math.min(1,i*(s.want==null?2.6:5)));let l=s.lane;for(let h of a)if(h!==s&&!h.gst&&!h.done&&h.fell<=0&&Math.abs(h.s-s.s)<2.6){let c=s.d-h.d,d=c<0?-1:1;Math.abs(c)<2.6&&(l-h.d)*d<1.65&&(l=Se(h.d+d*1.65,.9-Fa,Fa-.9))}s.steer=eo(s,s.care,l)}for(let l of s.step(i))r.push([s,l])}for(let s=0;s<a.length;s++)for(let l=s+1;l<a.length;l++){let h=a[s],c=a[l];if(h.gst||c.gst||h.fell>0||c.fell>0||h.ghost>0||c.ghost>0)continue;let d=h.s-c.s,u=h.d-c.d,g=Math.hypot(d,u);if(g>ai*2||Math.abs(h.p[1]-c.p[1])>1.6+Math.abs(d))continue;let v=g?d/g:1,_=g?u/g:0,p=(ai*2-g)/2;h.s+=v*p,c.s-=v*p,h.d+=_*p,c.d-=_*p;let f=(h.v-c.v)*v+(h.w-c.w)*_;if(f<0){let E=-f*Oe(.62,.9,v*v),D=1+.17*(h.st[2]-3),R=1+.17*(c.st[2]-3),T=2*R/(D+R),b=2*D/(D+R);h.v=Math.max(2,h.v+E*v*T),c.v=Math.max(2,c.v-E*v*b),h.w+=E*_*T,c.w-=E*_*b,f<-.5&&r.push([h,["clack",Math.min(1,-f/9),c]])}}return this.order(),r}haunt(t,i){let r=t.gst,a=this.t;if(t.done)return;if(a>=r.time){t.done="finish",t.time=r.time,t.v=0,t.s=this.T.finish,i.push([t,["finish"]]),t.p=this.T.at(t.s,t.d,ai);return}let[n,o,s,l]=r.at(a);t.w=0,t.s=n,t.d=o,t.v=l/Zi,t.air=s>.3,t.p=this.T.at(n,o,ai),t.p[1]+=s}};function Ah(e,t){for(let i of e.corners){if(i.b<t.s+4)continue;let r=i.a-t.s;return r>20+t.v*3.6?null:{c:i,dist:Math.max(0,r)}}return null}var to=[10,8,6,4,2,1],wn=3,Lt=(e,t,i,r,a)=>({name:e,seed:t,diff:i,len:r,pal:a}),ni=[{name:"Pocket League",blurb:"Gentle chutes and friendly marbles",skill:.72,rivals:["Pip","Bubbles","Dottie","Plonk","Old Agate"],rounds:[Lt("Windowsill",211,0,1100,0),Lt("Teapot Drop",223,.08,1200,5),Lt("Banister Run",205,.14,1250,2),Lt("Biscuit Tin",231,.2,1300,7)]},{name:"Playground Cup",blurb:"Tighter bends and the first big gaps",skill:.775,rivals:["Alley","Taw","Cleo","Bosco","Mibs"],rounds:[Lt("Chalk Circle",241,.28,1400,3),Lt("Slide and Seek",252,.32,1450,1),Lt("Conker Lane",267,.36,1500,6),Lt("Dusty Knees",273,.42,1550,4)]},{name:"Glassworks Trophy",blurb:"Hot, fast and full of late braking",skill:.835,rivals:["Ember","Cobalt","Flint","Rosetta","Quench"],rounds:[Lt("Furnace Mouth",283,.48,1650,8),Lt("Blowpipe",297,.52,1700,2),Lt("Molten Mile",301,.56,1700,5),Lt("The Annealer",313,.62,1750,9)]},{name:"Masters League",blurb:"Long, fast runs with no room for error",skill:.905,rivals:["Ebru","Suma","Vellum","Indigo","Combs"],rounds:[Lt("Peacock Tail",327,.68,1850,1),Lt("Nonpareil",331,.72,1900,6),Lt("Stone and Vein",349,.76,1950,0),Lt("Oxgall Falls",357,.8,2e3,3)]},{name:"World of Marbles",blurb:"The finest glass on the hardest runs",skill:.96,rivals:["Galaxia","Onyx","Kintsugi","Mirage","The Shooter"],rounds:[Lt("Gravity Well",363,.86,2050,9),Lt("Loop the Moon",379,.9,2100,8),Lt("Shatterpoint",391,.95,2150,4),Lt("The Big Marble",399,1,2300,7)]}],_r=(e,t)=>`l${e}r${t}`,wi=e=>{let t=/^l(\d)r(\d)$/.exec(e);return t?{id:e,l:+t[1],r:+t[2],...ni[+t[1]].rounds[+t[2]]}:null},Rh=(e,t)=>ni[e].rivals.map((i,r)=>({name:i,skill:ni[e].skill+(t||0)+[.018,.004,-.014,-.034,-.058][r]}));var ki=(e,t,i,r,a,n,o)=>({name:e,inks:t,sky:i,wood:r,rail:a,ink:n,style:o}),Vt=[ki("Harbour",["#12385e","#f3e7cc","#2f7f9e","#e4a93c","#c9513f"],["#2b6f93","#cfe6e2"],["#edc793","#a86f3f"],"#c9513f","#0e2742",0),ki("Peacock",["#0a4650","#17a08f","#f1ead2","#f08a35","#1d2050"],["#0f6d73","#bfe8d4"],["#f0cf9f","#93613b"],"#f08a35","#0b2d3a",1),ki("Rhubarb",["#8c1f45","#ef7d95","#fbe6da","#f3b25f","#46306b"],["#d65f80","#fbdcd0"],["#f3d3a8","#9a5d43"],"#46306b","#3a1636",0),ki("Meadow",["#1c5a43","#a9cf5c","#f6f0d6","#e86a3a","#3f9c79"],["#58a98a","#e6f0c4"],["#eccb95","#8f6238"],"#e86a3a","#143a30",2),ki("Clay",["#7b2d1f","#e2855a","#f7e3c8","#2c6a73","#d9a23f"],["#cf7549","#f8dfba"],["#f1d2a6","#7c4a30"],"#2c6a73","#3b1b18",1),ki("Sherbet",["#2f63c8","#ffd45c","#fff6e6","#ff7f6b","#62c3cf"],["#5ea5ee","#ffeec0"],["#f6d7a6","#a56a42"],"#ff7f6b","#1b2f66",2),ki("Orchid",["#3b2a78","#b98bdc","#f8ebf4","#f2a03d","#d4588f"],["#8569c9","#f3d3e6"],["#efd0a8","#85563f"],"#f2a03d","#271a52",0),ki("Mustard",["#5b3b12","#efb52e","#fdf2cf","#1f7a78","#d3602b"],["#e2a83a","#fdf0c0"],["#efca92","#855631"],"#1f7a78","#3a2510",1),ki("Midnight",["#0c1440","#3656c4","#e9ecff","#f7c74b","#8b3fae"],["#10184a","#3f59a8"],["#c9a47c","#5e4032"],"#f7c74b","#070c2b",0),ki("Ember",["#2a0f1c","#d8402b","#ffd98a","#f58a2c","#7a1f3a"],["#4a1528","#d9623a"],["#dba671","#5a3122"],"#ffd98a","#1f0a14",2)],ti=["#e23d32","#ff8a34","#ffcf3d","#a6d14a","#27a567","#17b8b0","#3591ea","#2a43ad","#7d4cd6","#e64f9b","#fbf3e2","#a7b0b9","#4a5060","#16171d"],Ch=["Red","Orange","Yellow","Lime","Green","Teal","Blue","Navy","Purple","Pink","Cream","Silver","Slate","Black"],za=["Cat\u2019s eye","Swirl","Galaxy","Inked","Steel","Ember","Bubbles","Beach ball"],Ph={kind:0,a:0,b:2,c:6},ro=e=>{let t=a=>Math.floor(e()*a),i=t(14),r=(i+2+t(10))%14;return{kind:t(za.length),a:i,b:r,c:(r+3+t(8))%14}},_p=e=>[...e].reduce((t,i)=>t*33+i.charCodeAt(0)>>>0,5381),io=e=>[1,3,5].map(t=>parseInt(e.substr(t,2),16)),Mp=(e,t)=>Math.hypot(...io(e).map((i,r)=>i-io(t)[r]));function Lh(e,t){let i=[ti[t.a]];return e.map(r=>{let a=_p(r),n=ro(()=>(a=Math.imul(a,1664525)+1013904223>>>0,a/4294967296));for(let o=0;o<14&&i.some(s=>Mp(s,ti[n.a])<95);o++)n.a=(n.a+5)%13;return n.b===n.a&&(n.b=(n.b+4)%14),i.push(ti[n.a]),n})}var Dh=e=>{let t=io(e);return(t[0]*.3+t[1]*.59+t[2]*.11)/255};var xp=0,Nh=1,Sp=2,rs=1,yp=2,$a=3,Gr=0,Zt=1,pi=2,_a=0,Ka=1,Uh=2,Ih=3,Oh=4,bp=5,fa=100,Tp=101,Ep=102,wp=103,Ap=104,Rp=200,Cp=201,Pp=202,Lp=203,Wc=204,Xc=205,Dp=206,Np=207,Up=208,Ip=209,Op=210,kp=211,Fp=212,Bp=213,zp=214,Uo=0,Io=1,Oo=2,Ja=3,ko=4,Fo=5,Bo=6,zo=7,jc=0,Gp=1,Hp=2,or=0,qc=1,$c=2,Yc=3,Kc=4,Jc=5,Zc=6,Qc=7,eu=300,Er=301,Hr=302,as=303,ns=304,Go=1e3,nr=1001,Ho=1002,St=1003,ao=1004,kh=1005,si=1006,Vp=1007,xa=1008,_i=1009,tu=1010,iu=1011,Za=1012,Tl=1013,Wi=1014,Mi=1015,Xi=1016,El=1017,wl=1018,Sa=1020,ru=35902,au=35899,nu=1021,su=1022,Hi=1023,hr=1026,ar=1027,Al=1028,Rl=1029,Vr=1030,Cl=1031,Pl=1033,ss=33776,os=33777,ls=33778,hs=33779,Vo=35840,Wo=35841,Xo=35842,jo=35843,qo=36196,$o=37492,Yo=37496,Ko=37488,Jo=37489,ds=37490,Zo=37491,Qo=37808,el=37809,tl=37810,il=37811,rl=37812,al=37813,nl=37814,sl=37815,ol=37816,ll=37817,hl=37818,cl=37819,ul=37820,dl=37821,pl=36492,fl=36494,ml=36495,gl=36283,vl=36284,ps=36285,_l=36286,fs=2300,Ml=2301,no=2302,Fh=2303,Bh=2400,zh=2401,Gh=2402,Wp=3200,Hh=0,Xp=1,Tr="",vi="srgb",ya="srgb-linear",ms="linear",ot="srgb",so=7680,jp=519,qp=512,$p=513,Yp=514,ou=515,Kp=516,Jp=517,lu=518,hu=519,Zp=35044;var Vh="300 es",Li=2e3,gs=2001;function Qp(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var ef={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ef.Float16Array=Float16Array);function tf(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function vs(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function rf(){let e=vs("canvas");return e.style.display="block",e}var Wh={},ba=null;function Xh(...e){let t="THREE."+e.shift();ba?ba("log",t,...e):console.log(t,...e)}function cu(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let i=e[1];i&&i.isStackTrace?e[0]+=" "+i.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function ze(...e){e=cu(e);let t="THREE."+e.shift();if(ba)ba("warn",t,...e);else{let i=e[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...e)}}function Be(...e){e=cu(e);let t="THREE."+e.shift();if(ba)ba("error",t,...e);else{let i=e[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...e)}}function sr(...e){let t=e.join(" ");t in Wh||(Wh[t]=!0,ze(...e))}function af(e,t,i){return new Promise(function(r,a){function n(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(n,i);break;default:r()}}setTimeout(n,i)})}var nf={[Uo]:Uo,[Oo]:Bo,[ko]:ko,[Ja]:Fo,[Io]:Io,[Bo]:Oo,[zo]:zo,[Fo]:Ja},Wr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,n=r.length;a<n;a++)r[a].call(this,e);e.target=null}}},Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],oo=Math.PI/180,xl=180/Math.PI;function en(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Kt[e&255]+Kt[e>>8&255]+Kt[e>>16&255]+Kt[e>>24&255]+"-"+Kt[t&255]+Kt[t>>8&255]+"-"+Kt[t>>16&15|64]+Kt[t>>24&255]+"-"+Kt[i&63|128]+Kt[i>>8&255]+"-"+Kt[i>>16&255]+Kt[i>>24&255]+Kt[r&255]+Kt[r>>8&255]+Kt[r>>16&255]+Kt[r>>24&255]).toLowerCase()}function Ke(e,t,i){return Math.max(t,Math.min(i,e))}function sf(e,t){return(e%t+t)%t}function lo(e,t,i){return(1-i)*e+i*t}function Sl(e){return Math.pow(2,Math.floor(Math.log2(e)))}function Ll(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function of(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let i=Ll(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/i,-1)}function lf(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let i=Ll(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*i)}var uu=class{constructor(t=0,i=0){this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let i=this.x,r=this.y,a=t.elements;return this.x=a[0]*i+a[3]*r+a[6],this.y=a[1]*i+a[4]*r+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Ke(this.x,t.x,i.x),this.y=Ke(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=Ke(this.x,t,i),this.y=Ke(this.y,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Ke(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(Ke(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){let r=Math.cos(i),a=Math.sin(i),n=this.x-t.x,o=this.y-t.y;return this.x=n*r-o*a+t.x,this.y=n*a+o*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};uu.prototype.isVector2=!0;var Qe=uu,oi=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,n,o){let s=i[r+0],l=i[r+1],h=i[r+2],c=i[r+3],d=a[n+0],u=a[n+1],g=a[n+2],v=a[n+3];if(c!==v||s!==d||l!==u||h!==g){let _=s*d+l*u+h*g+c*v;_<0&&(d=-d,u=-u,g=-g,v=-v,_=-_);let p=1-o;if(_<.9995){let f=Math.acos(_),E=Math.sin(f);p=Math.sin(p*f)/E,o=Math.sin(o*f)/E,s=s*p+d*o,l=l*p+u*o,h=h*p+g*o,c=c*p+v*o}else{s=s*p+d*o,l=l*p+u*o,h=h*p+g*o,c=c*p+v*o;let f=1/Math.sqrt(s*s+l*l+h*h+c*c);s*=f,l*=f,h*=f,c*=f}}e[t]=s,e[t+1]=l,e[t+2]=h,e[t+3]=c}static multiplyQuaternionsFlat(e,t,i,r,a,n){let o=i[r],s=i[r+1],l=i[r+2],h=i[r+3],c=a[n],d=a[n+1],u=a[n+2],g=a[n+3];return e[t]=o*g+h*c+s*u-l*d,e[t+1]=s*g+h*d+l*c-o*u,e[t+2]=l*g+h*u+o*d-s*c,e[t+3]=h*g-o*c-s*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,n=e._order,o=Math.cos,s=Math.sin,l=o(i/2),h=o(r/2),c=o(a/2),d=s(i/2),u=s(r/2),g=s(a/2);switch(n){case"XYZ":this._x=d*h*c+l*u*g,this._y=l*u*c-d*h*g,this._z=l*h*g+d*u*c,this._w=l*h*c-d*u*g;break;case"YXZ":this._x=d*h*c+l*u*g,this._y=l*u*c-d*h*g,this._z=l*h*g-d*u*c,this._w=l*h*c+d*u*g;break;case"ZXY":this._x=d*h*c-l*u*g,this._y=l*u*c+d*h*g,this._z=l*h*g+d*u*c,this._w=l*h*c-d*u*g;break;case"ZYX":this._x=d*h*c-l*u*g,this._y=l*u*c+d*h*g,this._z=l*h*g-d*u*c,this._w=l*h*c+d*u*g;break;case"YZX":this._x=d*h*c+l*u*g,this._y=l*u*c+d*h*g,this._z=l*h*g-d*u*c,this._w=l*h*c-d*u*g;break;case"XZY":this._x=d*h*c-l*u*g,this._y=l*u*c-d*h*g,this._z=l*h*g+d*u*c,this._w=l*h*c+d*u*g;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],n=t[1],o=t[5],s=t[9],l=t[2],h=t[6],c=t[10],d=i+o+c;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-s)*u,this._y=(a-l)*u,this._z=(n-r)*u}else if(i>o&&i>c){let u=2*Math.sqrt(1+i-o-c);this._w=(h-s)/u,this._x=.25*u,this._y=(r+n)/u,this._z=(a+l)/u}else if(o>c){let u=2*Math.sqrt(1+o-i-c);this._w=(a-l)/u,this._x=(r+n)/u,this._y=.25*u,this._z=(s+h)/u}else{let u=2*Math.sqrt(1+c-i-o);this._w=(n-r)/u,this._x=(a+l)/u,this._y=(s+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,o=t._x,s=t._y,l=t._z,h=t._w;return this._x=i*h+n*o+r*l-a*s,this._y=r*h+n*s+a*o-i*l,this._z=a*h+n*l+i*s-r*o,this._w=n*h-i*o-r*s-a*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,a=-a,n=-n,o=-o);let s=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);s=Math.sin(s*l)/h,t=Math.sin(t*l)/h,this._x=this._x*s+i*t,this._y=this._y*s+r*t,this._z=this._z*s+a*t,this._w=this._w*s+n*t,this._onChangeCallback()}else this._x=this._x*s+i*t,this._y=this._y*s+r*t,this._z=this._z*s+a*t,this._w=this._w*s+n*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},du=class{constructor(t=0,i=0,r=0){this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(jh.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(jh.setFromAxisAngle(t,i))}applyMatrix3(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[3]*r+n[6]*a,this.y=n[1]*i+n[4]*r+n[7]*a,this.z=n[2]*i+n[5]*r+n[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=t.elements,o=1/(n[3]*i+n[7]*r+n[11]*a+n[15]);return this.x=(n[0]*i+n[4]*r+n[8]*a+n[12])*o,this.y=(n[1]*i+n[5]*r+n[9]*a+n[13])*o,this.z=(n[2]*i+n[6]*r+n[10]*a+n[14])*o,this}applyQuaternion(t){let i=this.x,r=this.y,a=this.z,n=t.x,o=t.y,s=t.z,l=t.w,h=2*(o*a-s*r),c=2*(s*i-n*a),d=2*(n*r-o*i);return this.x=i+l*h+o*d-s*c,this.y=r+l*c+s*h-n*d,this.z=a+l*d+n*c-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[4]*r+n[8]*a,this.y=n[1]*i+n[5]*r+n[9]*a,this.z=n[2]*i+n[6]*r+n[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Ke(this.x,t.x,i.x),this.y=Ke(this.y,t.y,i.y),this.z=Ke(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=Ke(this.x,t,i),this.y=Ke(this.y,t,i),this.z=Ke(this.z,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Ke(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){let r=t.x,a=t.y,n=t.z,o=i.x,s=i.y,l=i.z;return this.x=a*l-n*s,this.y=n*o-r*l,this.z=r*s-a*o,this}projectOnVector(t){let i=t.lengthSq();if(i===0)return this.set(0,0,0);let r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return ho.copy(this).projectOnVector(t),this.sub(ho)}reflect(t){return this.sub(ho.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(Ke(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y,a=this.z-t.z;return i*i+r*r+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){let a=Math.sin(i)*t;return this.x=a*Math.sin(r),this.y=Math.cos(i)*t,this.z=a*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){let i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=a,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(t),this.y=i,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};du.prototype.isVector3=!0;var K=du,ho=new K,jh=new oi,pu=class{constructor(t,i,r,a,n,o,s,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,o,s,l,h)}set(t,i,r,a,n,o,s,l,h){let c=this.elements;return c[0]=t,c[1]=a,c[2]=s,c[3]=i,c[4]=n,c[5]=l,c[6]=r,c[7]=o,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,o=r[0],s=r[3],l=r[6],h=r[1],c=r[4],d=r[7],u=r[2],g=r[5],v=r[8],_=a[0],p=a[3],f=a[6],E=a[1],D=a[4],R=a[7],T=a[2],b=a[5],m=a[8];return n[0]=o*_+s*E+l*T,n[3]=o*p+s*D+l*b,n[6]=o*f+s*R+l*m,n[1]=h*_+c*E+d*T,n[4]=h*p+c*D+d*b,n[7]=h*f+c*R+d*m,n[2]=u*_+g*E+v*T,n[5]=u*p+g*D+v*b,n[8]=u*f+g*R+v*m,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],o=t[4],s=t[5],l=t[6],h=t[7],c=t[8];return i*o*c-i*s*h-r*n*c+r*s*l+a*n*h-a*o*l}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],o=t[4],s=t[5],l=t[6],h=t[7],c=t[8],d=c*o-s*h,u=s*l-c*n,g=h*n-o*l,v=i*d+r*u+a*g;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/v;return t[0]=d*_,t[1]=(a*h-c*r)*_,t[2]=(s*r-a*o)*_,t[3]=u*_,t[4]=(c*i-a*l)*_,t[5]=(a*n-s*i)*_,t[6]=g*_,t[7]=(r*l-h*i)*_,t[8]=(o*i-r*n)*_,this}transpose(){let t,i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,a,n,o,s){let l=Math.cos(n),h=Math.sin(n);return this.set(r*l,r*h,-r*(l*o+h*s)+o+t,-a*h,a*l,-a*(-h*o+l*s)+s+i,0,0,1),this}scale(t,i){return sr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(co.makeScale(t,i)),this}rotate(t){return sr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(co.makeRotation(-t)),this}translate(t,i){return sr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(co.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<9;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}};pu.prototype.isMatrix3=!0;var Ge=pu,co=new Ge,qh=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$h=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hf(){let e={enabled:!0,workingColorSpace:ya,spaces:{},convert:function(a,n,o){return this.enabled===!1||n===o||!n||!o||(this.spaces[n].transfer===ot&&(a.r=lr(a.r),a.g=lr(a.g),a.b=lr(a.b)),this.spaces[n].primaries!==this.spaces[o].primaries&&(a.applyMatrix3(this.spaces[n].toXYZ),a.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ot&&(a.r=Ma(a.r),a.g=Ma(a.g),a.b=Ma(a.b))),a},workingToColorSpace:function(a,n){return this.convert(a,this.workingColorSpace,n)},colorSpaceToWorking:function(a,n){return this.convert(a,n,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Tr?ms:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,n=this.workingColorSpace){return a.fromArray(this.spaces[n].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,n,o){return a.copy(this.spaces[o].fromXYZ).multiply(this.spaces[n].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ya]:{primaries:t,whitePoint:r,transfer:ms,toXYZ:qh,fromXYZ:$h,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:vi},outputColorSpaceConfig:{drawingBufferColorSpace:vi}},[vi]:{primaries:t,whitePoint:r,transfer:ot,toXYZ:qh,fromXYZ:$h,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:vi}}}),e}var Ze=hf();function lr(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Ma(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var ea,cf=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ea===void 0&&(ea=vs("canvas")),ea.width=e.width,ea.height=e.height;let r=ea.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ea}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=vs("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let n=0;n<a.length;n++)a[n]=lr(a[n]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(lr(t[i]/255)*255):t[i]=lr(t[i]);return{data:t,width:e.width,height:e.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},uf=0,Dl=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=en(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let n=0,o=r.length;n<o;n++)r[n].isDataTexture?a.push(uo(r[n].image)):a.push(uo(r[n]))}else a=uo(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function uo(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?cf.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}var df=0,po=new K,Di=class cs extends Wr{constructor(t=cs.DEFAULT_IMAGE,i=cs.DEFAULT_MAPPING,r=nr,a=nr,n=si,o=xa,s=Hi,l=_i,h=cs.DEFAULT_ANISOTROPY,c=Tr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=en(),this.name="",this.source=new Dl(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=n,this.minFilter=o,this.anisotropy=h,this.format=s,this.internalFormat=null,this.type=l,this.offset=new Qe(0,0),this.repeat=new Qe(1,1),this.center=new Qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(po).x}get height(){return this.source.getSize(po).y}get depth(){return this.source.getSize(po).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let r=t[i];if(r===void 0){ze(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let a=this[i];if(a===void 0){ze(`Texture.setValues(): property '${i}' does not exist.`);continue}a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[i]=r}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==eu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Go:t.x=t.x-Math.floor(t.x);break;case nr:t.x=t.x<0?0:1;break;case Ho:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Go:t.y=t.y-Math.floor(t.y);break;case nr:t.y=t.y<0?0:1;break;case Ho:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Di.DEFAULT_IMAGE=null;Di.DEFAULT_MAPPING=eu;Di.DEFAULT_ANISOTROPY=1;var fu=class{constructor(t=0,i=0,r=0,a=1){this.x=t,this.y=i,this.z=r,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,a){return this.x=t,this.y=i,this.z=r,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=this.w,o=t.elements;return this.x=o[0]*i+o[4]*r+o[8]*a+o[12]*n,this.y=o[1]*i+o[5]*r+o[9]*a+o[13]*n,this.z=o[2]*i+o[6]*r+o[10]*a+o[14]*n,this.w=o[3]*i+o[7]*r+o[11]*a+o[15]*n,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let i=Ke(t.w,-1,1);this.w=2*Math.acos(i);let r=Math.sqrt(1-i*i);return r<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/r,this.y=t.y/r,this.z=t.z/r),this}setAxisAngleFromRotationMatrix(t){let i,r,a,n,o=t.elements,s=o[0],l=o[4],h=o[8],c=o[1],d=o[5],u=o[9],g=o[2],v=o[6],_=o[10];if(Math.abs(l-c)<.01&&Math.abs(h-g)<.01&&Math.abs(u-v)<.01){if(Math.abs(l+c)<.1&&Math.abs(h+g)<.1&&Math.abs(u+v)<.1&&Math.abs(s+d+_-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;let f=(s+1)/2,E=(d+1)/2,D=(_+1)/2,R=(l+c)/4,T=(h+g)/4,b=(u+v)/4;return f>E&&f>D?f<.01?(r=0,a=.707106781,n=.707106781):(r=Math.sqrt(f),a=R/r,n=T/r):E>D?E<.01?(r=.707106781,a=0,n=.707106781):(a=Math.sqrt(E),r=R/a,n=b/a):D<.01?(r=.707106781,a=.707106781,n=0):(n=Math.sqrt(D),r=T/n,a=b/n),this.set(r,a,n,i),this}let p=Math.sqrt((v-u)*(v-u)+(h-g)*(h-g)+(c-l)*(c-l));return Math.abs(p)<.001&&(p=1),this.x=(v-u)/p,this.y=(h-g)/p,this.z=(c-l)/p,this.w=Math.acos((s+d+_-1)/2),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Ke(this.x,t.x,i.x),this.y=Ke(this.y,t.y,i.y),this.z=Ke(this.z,t.z,i.z),this.w=Ke(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=Ke(this.x,t,i),this.y=Ke(this.y,t,i),this.z=Ke(this.z,t,i),this.w=Ke(this.w,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Ke(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};fu.prototype.isVector4=!0;var yt=fu,pf=class extends Wr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:si,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t),this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=new Di({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:si,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,n=this.textures.length;a<n;a++){let o=this.textures[a],s=o.images?o.images[0]:o.image;s.width=e,s.height=t,s.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=s.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Dl(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vi=class extends pf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},mu=class extends Di{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=St,this.minFilter=St,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ff=class extends Di{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=St,this.minFilter=St,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},gu=class vu{constructor(t,i,r,a,n,o,s,l,h,c,d,u,g,v,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,o,s,l,h,c,d,u,g,v,_,p)}set(t,i,r,a,n,o,s,l,h,c,d,u,g,v,_,p){let f=this.elements;return f[0]=t,f[4]=i,f[8]=r,f[12]=a,f[1]=n,f[5]=o,f[9]=s,f[13]=l,f[2]=h,f[6]=c,f[10]=d,f[14]=u,f[3]=g,f[7]=v,f[11]=_,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vu().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let i=this.elements,r=t.elements,a=1/ta.setFromMatrixColumn(t,0).length(),n=1/ta.setFromMatrixColumn(t,1).length(),o=1/ta.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*n,i[5]=r[5]*n,i[6]=r[6]*n,i[7]=0,i[8]=r[8]*o,i[9]=r[9]*o,i[10]=r[10]*o,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,a=t.y,n=t.z,o=Math.cos(r),s=Math.sin(r),l=Math.cos(a),h=Math.sin(a),c=Math.cos(n),d=Math.sin(n);if(t.order==="XYZ"){let u=o*c,g=o*d,v=s*c,_=s*d;i[0]=l*c,i[4]=-l*d,i[8]=h,i[1]=g+v*h,i[5]=u-_*h,i[9]=-s*l,i[2]=_-u*h,i[6]=v+g*h,i[10]=o*l}else if(t.order==="YXZ"){let u=l*c,g=l*d,v=h*c,_=h*d;i[0]=u+_*s,i[4]=v*s-g,i[8]=o*h,i[1]=o*d,i[5]=o*c,i[9]=-s,i[2]=g*s-v,i[6]=_+u*s,i[10]=o*l}else if(t.order==="ZXY"){let u=l*c,g=l*d,v=h*c,_=h*d;i[0]=u-_*s,i[4]=-o*d,i[8]=v+g*s,i[1]=g+v*s,i[5]=o*c,i[9]=_-u*s,i[2]=-o*h,i[6]=s,i[10]=o*l}else if(t.order==="ZYX"){let u=o*c,g=o*d,v=s*c,_=s*d;i[0]=l*c,i[4]=v*h-g,i[8]=u*h+_,i[1]=l*d,i[5]=_*h+u,i[9]=g*h-v,i[2]=-h,i[6]=s*l,i[10]=o*l}else if(t.order==="YZX"){let u=o*l,g=o*h,v=s*l,_=s*h;i[0]=l*c,i[4]=_-u*d,i[8]=v*d+g,i[1]=d,i[5]=o*c,i[9]=-s*c,i[2]=-h*c,i[6]=g*d+v,i[10]=u-_*d}else if(t.order==="XZY"){let u=o*l,g=o*h,v=s*l,_=s*h;i[0]=l*c,i[4]=-d,i[8]=h*c,i[1]=u*d+_,i[5]=o*c,i[9]=g*d-v,i[2]=v*d-g,i[6]=s*c,i[10]=_*d+u}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(mf,t,gf)}lookAt(t,i,r){let a=this.elements;return ci.subVectors(t,i),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),Mr.crossVectors(r,ci),Mr.lengthSq()===0&&(Math.abs(r.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),Mr.crossVectors(r,ci)),Mr.normalize(),An.crossVectors(ci,Mr),a[0]=Mr.x,a[4]=An.x,a[8]=ci.x,a[1]=Mr.y,a[5]=An.y,a[9]=ci.y,a[2]=Mr.z,a[6]=An.z,a[10]=ci.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,o=r[0],s=r[4],l=r[8],h=r[12],c=r[1],d=r[5],u=r[9],g=r[13],v=r[2],_=r[6],p=r[10],f=r[14],E=r[3],D=r[7],R=r[11],T=r[15],b=a[0],m=a[4],y=a[8],I=a[12],N=a[1],w=a[5],U=a[9],O=a[13],A=a[2],F=a[6],z=a[10],L=a[14],X=a[3],G=a[7],Y=a[11],oe=a[15];return n[0]=o*b+s*N+l*A+h*X,n[4]=o*m+s*w+l*F+h*G,n[8]=o*y+s*U+l*z+h*Y,n[12]=o*I+s*O+l*L+h*oe,n[1]=c*b+d*N+u*A+g*X,n[5]=c*m+d*w+u*F+g*G,n[9]=c*y+d*U+u*z+g*Y,n[13]=c*I+d*O+u*L+g*oe,n[2]=v*b+_*N+p*A+f*X,n[6]=v*m+_*w+p*F+f*G,n[10]=v*y+_*U+p*z+f*Y,n[14]=v*I+_*O+p*L+f*oe,n[3]=E*b+D*N+R*A+T*X,n[7]=E*m+D*w+R*F+T*G,n[11]=E*y+D*U+R*z+T*Y,n[15]=E*I+D*O+R*L+T*oe,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[12],o=t[1],s=t[5],l=t[9],h=t[13],c=t[2],d=t[6],u=t[10],g=t[14],v=t[3],_=t[7],p=t[11],f=t[15],E=l*g-h*u,D=s*g-h*d,R=s*u-l*d,T=o*g-h*c,b=o*u-l*c,m=o*d-s*c;return i*(_*E-p*D+f*R)-r*(v*E-p*T+f*b)+a*(v*D-_*T+f*m)-n*(v*R-_*b+p*m)}determinantAffine(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[1],o=t[5],s=t[9],l=t[2],h=t[6],c=t[10];return i*(o*c-s*h)-r*(n*c-s*l)+a*(n*h-o*l)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],o=t[4],s=t[5],l=t[6],h=t[7],c=t[8],d=t[9],u=t[10],g=t[11],v=t[12],_=t[13],p=t[14],f=t[15],E=i*s-r*o,D=i*l-a*o,R=i*h-n*o,T=r*l-a*s,b=r*h-n*s,m=a*h-n*l,y=c*_-d*v,I=c*p-u*v,N=c*f-g*v,w=d*p-u*_,U=d*f-g*_,O=u*f-g*p,A=E*O-D*U+R*w+T*N-b*I+m*y;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/A;return t[0]=(s*O-l*U+h*w)*F,t[1]=(a*U-r*O-n*w)*F,t[2]=(_*m-p*b+f*T)*F,t[3]=(u*b-d*m-g*T)*F,t[4]=(l*N-o*O-h*I)*F,t[5]=(i*O-a*N+n*I)*F,t[6]=(p*R-v*m-f*D)*F,t[7]=(c*m-u*R+g*D)*F,t[8]=(o*U-s*N+h*y)*F,t[9]=(r*N-i*U-n*y)*F,t[10]=(v*b-_*R+f*E)*F,t[11]=(d*R-c*b-g*E)*F,t[12]=(s*I-o*w-l*y)*F,t[13]=(i*w-r*I+a*y)*F,t[14]=(_*D-v*T-p*E)*F,t[15]=(c*T-d*D+u*E)*F,this}scale(t){let i=this.elements,r=t.x,a=t.y,n=t.z;return i[0]*=r,i[4]*=a,i[8]*=n,i[1]*=r,i[5]*=a,i[9]*=n,i[2]*=r,i[6]*=a,i[10]*=n,i[3]*=r,i[7]*=a,i[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),a=Math.sin(i),n=1-r,o=t.x,s=t.y,l=t.z,h=n*o,c=n*s;return this.set(h*o+r,h*s-a*l,h*l+a*s,0,h*s+a*l,c*s+r,c*l-a*o,0,h*l-a*s,c*l+a*o,n*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,n,o){return this.set(1,r,n,0,t,1,o,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){let a=this.elements,n=i._x,o=i._y,s=i._z,l=i._w,h=n+n,c=o+o,d=s+s,u=n*h,g=n*c,v=n*d,_=o*c,p=o*d,f=s*d,E=l*h,D=l*c,R=l*d,T=r.x,b=r.y,m=r.z;return a[0]=(1-(_+f))*T,a[1]=(g+R)*T,a[2]=(v-D)*T,a[3]=0,a[4]=(g-R)*b,a[5]=(1-(u+f))*b,a[6]=(p+E)*b,a[7]=0,a[8]=(v+D)*m,a[9]=(p-E)*m,a[10]=(1-(u+_))*m,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){let a=this.elements;t.x=a[12],t.y=a[13],t.z=a[14];let n=this.determinantAffine();if(n===0)return r.set(1,1,1),i.identity(),this;let o=ta.set(a[0],a[1],a[2]).length(),s=ta.set(a[4],a[5],a[6]).length(),l=ta.set(a[8],a[9],a[10]).length();n<0&&(o=-o),Ai.copy(this);let h=1/o,c=1/s,d=1/l;return Ai.elements[0]*=h,Ai.elements[1]*=h,Ai.elements[2]*=h,Ai.elements[4]*=c,Ai.elements[5]*=c,Ai.elements[6]*=c,Ai.elements[8]*=d,Ai.elements[9]*=d,Ai.elements[10]*=d,i.setFromRotationMatrix(Ai),r.x=o,r.y=s,r.z=l,this}makePerspective(t,i,r,a,n,o,s=Li,l=!1){let h=this.elements,c=2*n/(i-t),d=2*n/(r-a),u=(i+t)/(i-t),g=(r+a)/(r-a),v,_;if(l)v=n/(o-n),_=o*n/(o-n);else if(s===Li)v=-(o+n)/(o-n),_=-2*o*n/(o-n);else if(s===gs)v=-o/(o-n),_=-o*n/(o-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+s);return h[0]=c,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=d,h[9]=g,h[13]=0,h[2]=0,h[6]=0,h[10]=v,h[14]=_,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,i,r,a,n,o,s=Li,l=!1){let h=this.elements,c=2/(i-t),d=2/(r-a),u=-(i+t)/(i-t),g=-(r+a)/(r-a),v,_;if(l)v=1/(o-n),_=o/(o-n);else if(s===Li)v=-2/(o-n),_=-(o+n)/(o-n);else if(s===gs)v=-1/(o-n),_=-n/(o-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+s);return h[0]=c,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=d,h[9]=0,h[13]=g,h[2]=0,h[6]=0,h[10]=v,h[14]=_,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}};gu.prototype.isMatrix4=!0;var dt=gu,ta=new K,Ai=new dt,mf=new K(0,0,0),gf=new K(1,1,1),Mr=new K,An=new K,ci=new K,Yh=new dt,Kh=new oi,Qa=class _u{constructor(t=0,i=0,r=0,a=_u.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let a=t.elements,n=a[0],o=a[4],s=a[8],l=a[1],h=a[5],c=a[9],d=a[2],u=a[6],g=a[10];switch(i){case"XYZ":this._y=Math.asin(Ke(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-c,g),this._z=Math.atan2(-o,n)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(s,g),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,n),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,g),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-Ke(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-d,n)):(this._x=0,this._y=Math.atan2(s,g));break;case"XZY":this._z=Math.asin(-Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(s,n)):(this._x=Math.atan2(-c,g),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return Yh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yh,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Kh.setFromEuler(this),this.setFromQuaternion(Kh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qa.DEFAULT_ORDER="XYZ";var Mu=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},vf=0,Jh=new K,ia=new oi,Qi=new dt,Rn=new K,Ga=new K,_f=new K,Mf=new oi,Zh=new K(1,0,0),Qh=new K(0,1,0),ec=new K(0,0,1),tc={type:"added"},xf={type:"removed"},ra={type:"childadded",child:null},fo={type:"childremoved",child:null},mo=!0,go=!0,ji=class xu extends Wr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vf++}),this.uuid=en(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xu.DEFAULT_UP.clone();let t=new K,i=new Qa,r=new oi,a=new K(1,1,1);function n(){r.setFromEuler(i,!1)}function o(){i.setFromQuaternion(r,void 0,!1)}i._onChange(n),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new dt},normalMatrix:{value:new Ge}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=mo,this.matrixWorldAutoUpdate=go,this.matrixWorldNeedsUpdate=!1,this.layers=new Mu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return ia.setFromAxisAngle(t,i),this.quaternion.multiply(ia),this}rotateOnWorldAxis(t,i){return ia.setFromAxisAngle(t,i),this.quaternion.premultiply(ia),this}rotateX(t){return this.rotateOnAxis(Zh,t)}rotateY(t){return this.rotateOnAxis(Qh,t)}rotateZ(t){return this.rotateOnAxis(ec,t)}translateOnAxis(t,i){return Jh.copy(t).applyQuaternion(this.quaternion),this.position.add(Jh.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Zh,t)}translateY(t){return this.translateOnAxis(Qh,t)}translateZ(t){return this.translateOnAxis(ec,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?Rn.copy(t):Rn.set(t,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),Ga.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(Ga,Rn,this.up):Qi.lookAt(Rn,Ga,this.up),this.quaternion.setFromRotationMatrix(Qi),a&&(Qi.extractRotation(a.matrixWorld),ia.setFromRotationMatrix(Qi),this.quaternion.premultiply(ia.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(Be("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(tc),ra.child=t,this.dispatchEvent(ra),ra.child=null):Be("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(xf),fo.child=t,this.dispatchEvent(fo),fo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(tc),ra.child=t,this.dispatchEvent(ra),ra.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let n=this.children[r].getObjectByProperty(t,i);if(n!==void 0)return n}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let a=this.children;for(let n=0,o=a.length;n<o;n++)a[n].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ga,t,_f),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ga,Mf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let i=t.x,r=t.y,a=t.z,n=this.matrix.elements;n[12]+=i-n[0]*i-n[4]*r-n[8]*a,n[13]+=r-n[1]*i-n[5]*r-n[9]*a,n[14]+=a-n[2]*i-n[6]*r-n[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i,r=!1){let a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1)===!0&&(r=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){let n=this.children;for(let o=0,s=n.length;o<s;o++)n[o].updateWorldMatrix(!1,!0,r)}return r}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,a.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(a.count=this.count),this.isInstancedMesh&&(a.type="InstancedMesh",a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(a.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(s=>({...s,boundingBox:s.boundingBox?s.boundingBox.toJSON():void 0,boundingSphere:s.boundingSphere?s.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(s=>({...s})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function n(s,l){return s[l.uuid]===void 0&&(s[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);let s=this.geometry.parameters;if(s!==void 0&&s.shapes!==void 0){let l=s.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let d=l[h];n(t.shapes,d)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let s=[];for(let l=0,h=this.material.length;l<h;l++)s.push(n(t.materials,this.material[l]));a.material=s}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let s=0;s<this.children.length;s++)a.children.push(this.children[s].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let s=0;s<this.animations.length;s++){let l=this.animations[s];a.animations.push(n(t.animations,l))}}if(i){let s=o(t.geometries),l=o(t.materials),h=o(t.textures),c=o(t.images),d=o(t.shapes),u=o(t.skeletons),g=o(t.animations),v=o(t.nodes);s.length>0&&(r.geometries=s),l.length>0&&(r.materials=l),h.length>0&&(r.textures=h),c.length>0&&(r.images=c),d.length>0&&(r.shapes=d),u.length>0&&(r.skeletons=u),g.length>0&&(r.animations=g),v.length>0&&(r.nodes=v)}return r.object=a,r;function o(s){let l=[];for(let h in s){let c=s[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return sr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mo}static set DEFAULT_MATRIX_AUTO_UPDATE(t){sr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mo=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return sr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),go}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){sr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),go=t}};ji.DEFAULT_UP=new K(0,1,0);var va=class extends ji{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sf={type:"move"},vo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new va,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new va,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new va,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,n=null,o=this._targetRay,s=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){n=!0;for(let v of e.hand.values()){let _=t.getJointPose(v,i),p=this._getHandJoint(l,v);_!==null&&(p.matrix.fromArray(_.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=_.radius),p.visible=_!==null}let h=l.joints["index-finger-tip"],c=l.joints["thumb-tip"],d=h.position.distanceTo(c.position),u=.02,g=.005;l.inputState.pinching&&d>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(s.matrix.fromArray(a.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,a.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(a.linearVelocity)):s.hasLinearVelocity=!1,a.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(a.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Sf)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=a!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new va;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Su={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},Or={h:0,s:0,l:0};function _o(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}var Ue=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ze.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Ze.workingColorSpace){if(e=sf(e,1),t=Ke(t,0,1),i=Ke(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,n=2*i-a;this.r=_o(n,a,e+1/3),this.g=_o(n,a,e),this.b=_o(n,a,e-1/3)}return Ze.colorSpaceToWorking(this,r),this}setStyle(e,t=vi){function i(a){a!==void 0&&parseFloat(a)<1&&ze("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=r[1],o=r[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:ze("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vi){let i=Su[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=lr(e.r),this.g=lr(e.g),this.b=lr(e.b),this}copyLinearToSRGB(e){return this.r=Ma(e.r),this.g=Ma(e.g),this.b=Ma(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vi){return Ze.workingToColorSpace(Jt.copy(this),e),Math.round(Ke(Jt.r*255,0,255))*65536+Math.round(Ke(Jt.g*255,0,255))*256+Math.round(Ke(Jt.b*255,0,255))}getHexString(e=vi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(Jt.copy(this),t);let i=Jt.r,r=Jt.g,a=Jt.b,n=Math.max(i,r,a),o=Math.min(i,r,a),s,l,h=(o+n)/2;if(o===n)s=0,l=0;else{let c=n-o;switch(l=h<=.5?c/(n+o):c/(2-n-o),n){case i:s=(r-a)/c+(r<a?6:0);break;case r:s=(a-i)/c+2;break;case a:s=(i-r)/c+4;break}s/=6}return e.h=s,e.s=l,e.l=h,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(Jt.copy(this),t),e.r=Jt.r,e.g=Jt.g,e.b=Jt.b,e}getStyle(e=vi){Ze.workingToColorSpace(Jt.copy(this),e);let t=Jt.r,i=Jt.g,r=Jt.b;return e!==vi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Ri),this.setHSL(Ri.h+e,Ri.s+t,Ri.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ri),e.getHSL(Or),Ri.s===0&&(Ri.h=Or.h),Or.s===0&&(Or.h=Ri.h);let i=lo(Ri.h,Or.h,t),r=lo(Ri.s,Or.s,t),a=lo(Ri.l,Or.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jt=new Ue;Ue.NAMES=Su;var Nl=class extends ji{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qa,this.environmentIntensity=1,this.environmentRotation=new Qa,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ci=new K,er=new K,Mo=new K,tr=new K,aa=new K,na=new K,ic=new K,xo=new K,So=new K,yo=new K,bo=new yt,To=new yt,Eo=new yt,rc=class ma{constructor(t=new K,i=new K,r=new K){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),Ci.subVectors(t,i),a.cross(Ci);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,i,r,a,n){Ci.subVectors(a,i),er.subVectors(r,i),Mo.subVectors(t,i);let o=Ci.dot(Ci),s=Ci.dot(er),l=Ci.dot(Mo),h=er.dot(er),c=er.dot(Mo),d=o*h-s*s;if(d===0)return n.set(0,0,0),null;let u=1/d,g=(h*l-s*c)*u,v=(o*c-s*l)*u;return n.set(1-g-v,v,g)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,tr)===null?!1:tr.x>=0&&tr.y>=0&&tr.x+tr.y<=1}static getInterpolation(t,i,r,a,n,o,s,l){return this.getBarycoord(t,i,r,a,tr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,tr.x),l.addScaledVector(o,tr.y),l.addScaledVector(s,tr.z),l)}static getInterpolatedAttribute(t,i,r,a,n,o){return bo.setScalar(0),To.setScalar(0),Eo.setScalar(0),bo.fromBufferAttribute(t,i),To.fromBufferAttribute(t,r),Eo.fromBufferAttribute(t,a),o.setScalar(0),o.addScaledVector(bo,n.x),o.addScaledVector(To,n.y),o.addScaledVector(Eo,n.z),o}static isFrontFacing(t,i,r,a){return Ci.subVectors(r,i),er.subVectors(t,i),Ci.cross(er).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ci.subVectors(this.c,this.b),er.subVectors(this.a,this.b),Ci.cross(er).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ma.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return ma.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,a,n){return ma.getInterpolation(t,this.a,this.b,this.c,i,r,a,n)}containsPoint(t){return ma.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ma.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,a=this.b,n=this.c,o,s;aa.subVectors(a,r),na.subVectors(n,r),xo.subVectors(t,r);let l=aa.dot(xo),h=na.dot(xo);if(l<=0&&h<=0)return i.copy(r);So.subVectors(t,a);let c=aa.dot(So),d=na.dot(So);if(c>=0&&d<=c)return i.copy(a);let u=l*d-c*h;if(u<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),i.copy(r).addScaledVector(aa,o);yo.subVectors(t,n);let g=aa.dot(yo),v=na.dot(yo);if(v>=0&&g<=v)return i.copy(n);let _=g*h-l*v;if(_<=0&&h>=0&&v<=0)return s=h/(h-v),i.copy(r).addScaledVector(na,s);let p=c*v-g*d;if(p<=0&&d-c>=0&&g-v>=0)return ic.subVectors(n,a),s=(d-c)/(d-c+(g-v)),i.copy(a).addScaledVector(ic,s);let f=1/(p+_+u);return o=_*f,s=u*f,i.copy(r).addScaledVector(aa,o).addScaledVector(na,s)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Xr=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let n=0,o=a.count;n<o;n++)e.isMesh===!0?e.getVertexPosition(n,Pi):Pi.fromBufferAttribute(a,n),Pi.applyMatrix4(e.matrixWorld),this.expandByPoint(Pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Cn.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Cn.copy(i.boundingBox)),Cn.applyMatrix4(e.matrixWorld),this.union(Cn)}let r=e.children;for(let a=0,n=r.length;a<n;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Pi),Pi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ha),Pn.subVectors(this.max,Ha),sa.subVectors(e.a,Ha),oa.subVectors(e.b,Ha),la.subVectors(e.c,Ha),!wo(yf,sa,oa,la,Pn)))return!1;xr.subVectors(oa,sa),Sr.subVectors(la,oa),kr.subVectors(sa,la);let t=[0,-xr.z,xr.y,0,-Sr.z,Sr.y,0,-kr.z,kr.y,xr.z,0,-xr.x,Sr.z,0,-Sr.x,kr.z,0,-kr.x,-xr.y,xr.x,0,-Sr.y,Sr.x,0,-kr.y,kr.x,0];return wo(t,sa,oa,la,Pn)?(Ln.crossVectors(xr,Sr),t=[Ln.x,Ln.y,Ln.z],wo(t,sa,oa,la,Pn)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ir[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ir[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ir[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ir[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ir[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ir[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ir[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ir[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ir),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ir=[new K,new K,new K,new K,new K,new K,new K,new K],Pi=new K,Cn=new Xr,sa=new K,oa=new K,la=new K,xr=new K,Sr=new K,kr=new K,Ha=new K,Pn=new K,Ln=new K,Fr=new K,yf=[1,0,0,0,1,0,0,0,1];function wo(e,t,i,r,a){for(let n=0,o=e.length-3;n<=o;n+=3){Fr.fromArray(e,n);let s=a.x*Math.abs(Fr.x)+a.y*Math.abs(Fr.y)+a.z*Math.abs(Fr.z),l=t.dot(Fr),h=i.dot(Fr),c=r.dot(Fr);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>s)return!1}return!0}var Dt=new K,Dn=new Qe,bf=0,xi=class extends Wr{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Zp,this.updateRanges=[],this.gpuType=Mi,this.version=0,this._normalizationScale=e!==void 0?Ll(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Dn.fromBufferAttribute(this,t),Dn.applyMatrix3(e),this.setXY(t,Dn.x,Dn.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):of(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):lf(e,this.array)}},yu=class extends xi{constructor(e,t,i){super(new Uint16Array(e),t,i)}},bu=class extends xi{constructor(e,t,i){super(new Uint32Array(e),t,i)}},bt=class extends xi{constructor(e,t,i){super(new Float32Array(e),t,i)}},Tf=new Xr,Va=new K,Ao=new K,wa=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Tf.setFromPoints(e).getCenter(i);let r=0;for(let a=0,n=e.length;a<n;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Va.subVectors(e,this.center);let t=Va.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Va,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ao.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Va.copy(e.center).add(Ao)),this.expandByPoint(Va.copy(e.center).sub(Ao))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ef=0,gi=new dt,Ro=new ji,ha=new K,ui=new Xr,Wa=new Xr,Fi=new K,Nn=new K,Un=new K,Si=class Tu extends Wr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=en(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qp(t)?bu:yu)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let n=new Ge().getNormalMatrix(t);r.applyNormalMatrix(n),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return gi.makeRotationFromQuaternion(t),this.applyMatrix4(gi),this}rotateX(t){return gi.makeRotationX(t),this.applyMatrix4(gi),this}rotateY(t){return gi.makeRotationY(t),this.applyMatrix4(gi),this}rotateZ(t){return gi.makeRotationZ(t),this.applyMatrix4(gi),this}translate(t,i,r){return gi.makeTranslation(t,i,r),this.applyMatrix4(gi),this}scale(t,i,r){return gi.makeScale(t,i,r),this.applyMatrix4(gi),this}lookAt(t){return Ro.lookAt(t),Ro.updateMatrix(),this.applyMatrix4(Ro.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ha).negate(),this.translate(ha.x,ha.y,ha.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,n=t.length;a<n;a++){let o=t[a];r.push(o.x,o.y,o.z||0)}this.setAttribute("position",new bt(r,3))}else{let r=Math.min(t.length,i.count);for(let a=0;a<r;a++){let n=t[a];i.setXYZ(a,n.x,n.y,n.z||0)}t.length>i.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xr);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let n=i[r];ui.setFromBufferAttribute(n),this.morphTargetsRelative?(Nn.addVectors(this.boundingBox.min,ui.min),Un.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(Nn),this.boundingBox.expandByPoint(Un)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wa);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(t){let r=this.boundingSphere.center;if(ui.setFromBufferAttribute(t),i)for(let n=0,o=i.length;n<o;n++){let s=i[n];Wa.setFromBufferAttribute(s),this.morphTargetsRelative?(Nn.addVectors(ui.min,Wa.min),Un.addVectors(ui.max,Wa.max),ui.expandByPoint(Nn),ui.expandByPoint(Un)):(ui.expandByPoint(Wa.min),ui.expandByPoint(Wa.max))}ui.getCenter(r);let a=0;for(let n=0,o=t.count;n<o;n++)Fi.fromBufferAttribute(t,n),a=Math.max(a,r.distanceToSquared(Fi));if(i)for(let n=0,o=i.length;n<o;n++){let s=i[n],l=this.morphTargetsRelative;for(let h=0,c=s.count;h<c;h++)Fi.fromBufferAttribute(s,h),l&&(ha.fromBufferAttribute(t,h),Fi.add(ha)),a=Math.max(a,r.distanceToSquared(Fi))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&Be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,n=i.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==r.count)&&(o=new xi(new Float32Array(4*r.count),4),this.setAttribute("tangent",o));let s=[],l=[],h=new Uint8Array(r.count);for(let I=0;I<r.count;I++)s[I]=new K,l[I]=new K;let c=new K,d=new K,u=new K,g=new Qe,v=new Qe,_=new Qe,p=new K,f=new K;function E(I,N,w){h[I]=h[N]=h[w]=1,c.fromBufferAttribute(r,I),d.fromBufferAttribute(r,N),u.fromBufferAttribute(r,w),g.fromBufferAttribute(n,I),v.fromBufferAttribute(n,N),_.fromBufferAttribute(n,w),d.sub(c),u.sub(c),v.sub(g),_.sub(g);let U=1/(v.x*_.y-_.x*v.y);isFinite(U)&&(p.copy(d).multiplyScalar(_.y).addScaledVector(u,-v.y).multiplyScalar(U),f.copy(u).multiplyScalar(v.x).addScaledVector(d,-_.x).multiplyScalar(U),s[I].add(p),s[N].add(p),s[w].add(p),l[I].add(f),l[N].add(f),l[w].add(f))}let D=this.groups;D.length===0&&(D=[{start:0,count:t.count}]);for(let I=0,N=D.length;I<N;++I){let w=D[I],U=w.start,O=w.count;for(let A=U,F=Math.min(t.count,U+O);A<F;A+=3)E(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let R=new K,T=new K,b=new K,m=new K;function y(I){b.fromBufferAttribute(a,I),m.copy(b);let N=s[I];R.copy(N),R.sub(b.multiplyScalar(b.dot(N))).normalize(),R.lengthSq()===0&&(Math.abs(m.x)<.9?R.set(1,0,0):R.set(0,1,0),R.crossVectors(m,R).normalize()),T.crossVectors(m,N);let w=T.dot(l[I])<0?-1:1;o.setXYZW(I,R.x,R.y,R.z,w)}for(let I=0,N=r.count;I<N;++I)h[I]&&y(I);this._transformed=!0}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new xi(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let u=0,g=r.count;u<g;u++)r.setXYZ(u,0,0,0);let a=new K,n=new K,o=new K,s=new K,l=new K,h=new K,c=new K,d=new K;if(t)for(let u=0,g=t.count;u<g;u+=3){let v=t.getX(u+0),_=t.getX(u+1),p=t.getX(u+2);a.fromBufferAttribute(i,v),n.fromBufferAttribute(i,_),o.fromBufferAttribute(i,p),c.subVectors(o,n),d.subVectors(a,n),c.cross(d),s.fromBufferAttribute(r,v),l.fromBufferAttribute(r,_),h.fromBufferAttribute(r,p),s.add(c),l.add(c),h.add(c),r.setXYZ(v,s.x,s.y,s.z),r.setXYZ(_,l.x,l.y,l.z),r.setXYZ(p,h.x,h.y,h.z)}else for(let u=0,g=i.count;u<g;u+=3)a.fromBufferAttribute(i,u+0),n.fromBufferAttribute(i,u+1),o.fromBufferAttribute(i,u+2),c.subVectors(o,n),d.subVectors(a,n),c.cross(d),r.setXYZ(u+0,c.x,c.y,c.z),r.setXYZ(u+1,c.x,c.y,c.z),r.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)Fi.fromBufferAttribute(t,i),Fi.normalize(),t.setXYZ(i,Fi.x,Fi.y,Fi.z)}toNonIndexed(){function t(s,l){let h=s.array,c=s.itemSize,d=s.normalized,u=new h.constructor(l.length*c),g=0,v=0;for(let _=0,p=l.length;_<p;_++){s.isInterleavedBufferAttribute?g=l[_]*s.data.stride+s.offset:g=l[_]*c;for(let f=0;f<c;f++)u[v++]=h[g++]}return new xi(u,c,d)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new Tu,r=this.index.array,a=this.attributes;for(let s in a){let l=a[s],h=t(l,r);i.setAttribute(s,h)}let n=this.morphAttributes;for(let s in n){let l=[],h=n[s];for(let c=0,d=h.length;c<d;c++){let u=h[c],g=t(u,r);l.push(g)}i.morphAttributes[s]=l}i.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let s=0,l=o.length;s<l;s++){let h=o[s];i.addGroup(h.start,h.count,h.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let h=r[l];t.data.attributes[l]=h.toJSON(t.data)}let a={},n=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let d=0,u=h.length;d<u;d++){let g=h[d];c.push(g.toJSON(t.data))}c.length>0&&(a[l]=c,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let s=this.boundingSphere;return s!==null&&(t.data.boundingSphere=s.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let a=t.attributes;for(let h in a){let c=a[h];this.setAttribute(h,c.clone(i))}let n=t.morphAttributes;for(let h in n){let c=[],d=n[h];for(let u=0,g=d.length;u<g;u++)c.push(d[u].clone(i));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,c=o.length;h<c;h++){let d=o[h];this.addGroup(d.start,d.count,d.materialIndex)}let s=t.boundingBox;s!==null&&(this.boundingBox=s.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Co=new K,wf=new K,Af=new Ge,br=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Co.subVectors(i,t).cross(wf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(Co),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let n=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(n<0||n>1)?null:t.copy(e.start).addScaledVector(r,n)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Af.getNormalMatrix(e),r=this.coplanarPoint(Co).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Rf=0,tn=class extends Wr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=en(),this.name="",this.type="Material",this.blending=Ka,this.side=Gr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wc,this.blendDst=Xc,this.blendEquation=fa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=Ja,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=so,this.stencilZFail=so,this.stencilZPass=so,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){ze(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let n=[];for(let o in a){let s=a[o];delete s.metadata,n.push(s)}return n}if(t){let a=r(e.textures),n=r(e.images);a.length>0&&(i.textures=a),n.length>0&&(i.images=n)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ue().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new br().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Qe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Qe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},rr=new K,Po=new K,In=new K,On=new K,Eu=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=rr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rr.copy(this.origin).addScaledVector(this.direction,t),rr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Po.copy(e).add(t).multiplyScalar(.5),In.copy(t).sub(e).normalize(),On.copy(this.origin).sub(Po);let a=e.distanceTo(t)*.5,n=-this.direction.dot(In),o=On.dot(this.direction),s=-On.dot(In),l=On.lengthSq(),h=Math.abs(1-n*n),c,d,u,g;if(h>0)if(c=n*s-o,d=n*o-s,g=a*h,c>=0)if(d>=-g)if(d<=g){let v=1/h;c*=v,d*=v,u=c*(c+n*d+2*o)+d*(n*c+d+2*s)+l}else d=a,c=Math.max(0,-(n*d+o)),u=-c*c+d*(d+2*s)+l;else d=-a,c=Math.max(0,-(n*d+o)),u=-c*c+d*(d+2*s)+l;else d<=-g?(c=Math.max(0,-(-n*a+o)),d=c>0?-a:Math.min(Math.max(-a,-s),a),u=-c*c+d*(d+2*s)+l):d<=g?(c=0,d=Math.min(Math.max(-a,-s),a),u=d*(d+2*s)+l):(c=Math.max(0,-(n*a+o)),d=c>0?a:Math.min(Math.max(-a,-s),a),u=-c*c+d*(d+2*s)+l);else d=n>0?-a:a,c=Math.max(0,-(n*d+o)),u=-c*c+d*(d+2*s)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy(Po).addScaledVector(In,d),u}intersectSphere(e,t){if(e.radius<0)return null;rr.subVectors(e.center,this.origin);let i=rr.dot(this.direction),r=rr.dot(rr)-i*i,a=e.radius*e.radius;if(r>a)return null;let n=Math.sqrt(a-r),o=i-n,s=i+n;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,n,o,s,l=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),h>=0?(a=(e.min.y-d.y)*h,n=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,n=(e.min.y-d.y)*h),i>n||a>r||((a>i||isNaN(i))&&(i=a),(n<r||isNaN(r))&&(r=n),c>=0?(o=(e.min.z-d.z)*c,s=(e.max.z-d.z)*c):(o=(e.max.z-d.z)*c,s=(e.min.z-d.z)*c),i>s||o>r)||((o>i||i!==i)&&(i=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,rr)!==null}intersectTriangle(e,t,i,r,a){let n=this.origin,o=this.direction,s=o.x,l=o.y,h=o.z,c=e.x-n.x,d=e.y-n.y,u=e.z-n.z,g=t.x-n.x,v=t.y-n.y,_=t.z-n.z,p=i.x-n.x,f=i.y-n.y,E=i.z-n.z,D=Math.abs(s),R=Math.abs(l),T=Math.abs(h),b,m,y,I,N,w,U,O,A,F,z,L;if(D>=R&&D>=T?(y=s,w=c,A=g,L=p,s>=0?(b=l,m=h,I=d,N=u,U=v,O=_,F=f,z=E):(b=h,m=l,I=u,N=d,U=_,O=v,F=E,z=f)):R>=T?(y=l,w=d,A=v,L=f,l>=0?(b=h,m=s,I=u,N=c,U=_,O=g,F=E,z=p):(b=s,m=h,I=c,N=u,U=g,O=_,F=p,z=E)):(y=h,w=u,A=_,L=E,h>=0?(b=s,m=l,I=c,N=d,U=g,O=v,F=p,z=f):(b=l,m=s,I=d,N=c,U=v,O=g,F=f,z=p)),y===0)return null;let X=b/y,G=m/y,Y=1/y,oe=I-X*w,ce=N-G*w,Z=U-X*A,ee=O-G*A,ue=F-X*L,Ee=z-G*L,Te=ue*ee-Ee*Z,ne=oe*Ee-ce*ue,Ne=Z*ce-ee*oe;if(r){if(Te<0||ne<0||Ne<0)return null}else if((Te<0||ne<0||Ne<0)&&(Te>0||ne>0||Ne>0))return null;let $e=Te+ne+Ne;if($e===0)return null;let Ce=Y*(Te*w+ne*A+Ne*L);return($e>0?Ce<0:Ce>0)?null:this.at(Ce/$e,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Cf=class extends tn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qa,this.combine=jc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ac=new dt,Br=new Eu,kn=new wa,nc=new K,Fn=new K,Bn=new K,zn=new K,sc=new K,oc=new K,lc=new K,Gn=new Qe,Hn=new Qe,Vn=new Qe,Lo=new yt,Wn=new yt,hc=new K,Xn=new K,Wt=class extends ji{constructor(e=new Si,t=new Cf){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,a=r.attributes[e],n=r.morphAttributes[e],o=r.morphTargetsRelative;i.fromBufferAttribute(a,t);let s=this.morphTargetInfluences;if(n&&s){Wn.setScalar(0);for(let l=0,h=n.length;l<h;l++){let c=s[l];c!==0&&(Lo.fromBufferAttribute(n[l],t),o?Wn.addScaledVector(Lo,c):Wn.addScaledVector(Lo.sub(i),c))}i.add(Wn)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),kn.copy(i.boundingSphere),kn.applyMatrix4(a),Br.copy(e.ray).recast(e.near),!(kn.containsPoint(Br.origin)===!1&&(Br.intersectSphere(kn,nc)===null||Br.origin.distanceToSquared(nc)>(e.far-e.near)**2))&&(ac.copy(a).invert(),Br.copy(e.ray).applyMatrix4(ac),!(i.boundingBox!==null&&Br.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Br)))}_computeIntersections(e,t,i){let r,a=this.geometry,n=this.material,o=a.index,s=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,c=a.attributes.normal,d=a.groups,u=a.drawRange;if(o!==null)if(Array.isArray(n))for(let g=0,v=d.length;g<v;g++){let _=d[g],p=n[_.materialIndex],f=Math.max(_.start,u.start),E=Math.min(o.count,Math.min(_.start+_.count,u.start+u.count));for(let D=f,R=E;D<R;D+=3){let T=o.getX(D),b=o.getX(D+1),m=o.getX(D+2);r=jn(this,p,e,i,l,h,c,T,b,m),r&&(r.faceIndex=Math.floor(D/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{let g=Math.max(0,u.start),v=Math.min(o.count,u.start+u.count);for(let _=g,p=v;_<p;_+=3){let f=o.getX(_),E=o.getX(_+1),D=o.getX(_+2);r=jn(this,n,e,i,l,h,c,f,E,D),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}else if(s!==void 0)if(Array.isArray(n))for(let g=0,v=d.length;g<v;g++){let _=d[g],p=n[_.materialIndex],f=Math.max(_.start,u.start),E=Math.min(s.count,Math.min(_.start+_.count,u.start+u.count));for(let D=f,R=E;D<R;D+=3){let T=D,b=D+1,m=D+2;r=jn(this,p,e,i,l,h,c,T,b,m),r&&(r.faceIndex=Math.floor(D/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{let g=Math.max(0,u.start),v=Math.min(s.count,u.start+u.count);for(let _=g,p=v;_<p;_+=3){let f=_,E=_+1,D=_+2;r=jn(this,n,e,i,l,h,c,f,E,D),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}}};function Pf(e,t,i,r,a,n,o,s){let l;if(t.side===Zt?l=r.intersectTriangle(o,n,a,!0,s):l=r.intersectTriangle(a,n,o,t.side===Gr,s),l===null)return null;Xn.copy(s),Xn.applyMatrix4(e.matrixWorld);let h=i.ray.origin.distanceTo(Xn);return h<i.near||h>i.far?null:{distance:h,point:Xn.clone(),object:e}}function jn(e,t,i,r,a,n,o,s,l,h){e.getVertexAttribute("position",s,Fn),e.getVertexAttribute("position",l,Bn),e.getVertexAttribute("position",h,zn);let c=Pf(e,t,i,r,Fn,Bn,zn,hc);if(c){let d=new K;rc.getBarycoord(hc,Fn,Bn,zn,d),a&&(e.getVertexAttribute("uv",s,Gn),e.getVertexAttribute("uv",l,Hn),e.getVertexAttribute("uv",h,Vn),c.uv=new Qe().addScaledVector(Gn,d.x).addScaledVector(Hn,d.y).addScaledVector(Vn,d.z)),n&&(e.getVertexAttribute("uv1",s,Gn),e.getVertexAttribute("uv1",l,Hn),e.getVertexAttribute("uv1",h,Vn),c.uv1=new Qe().addScaledVector(Gn,d.x).addScaledVector(Hn,d.y).addScaledVector(Vn,d.z)),o&&(e.getVertexAttribute("normal",s,sc),e.getVertexAttribute("normal",l,oc),e.getVertexAttribute("normal",h,lc),c.normal=new K().addScaledVector(sc,d.x).addScaledVector(oc,d.y).addScaledVector(lc,d.z),c.normal.dot(r.direction)>0&&c.normal.multiplyScalar(-1));let u={a:s,b:l,c:h,normal:new K,materialIndex:0};rc.getNormal(Fn,Bn,zn,u.normal),c.face=u,c.barycoord=d}return c}var wu=class extends Di{constructor(e=null,t=1,i=1,r,a,n,o,s,l=St,h=St,c,d){super(null,n,o,s,l,h,r,a,c,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},cc=class extends xi{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ca=new dt,uc=new dt,qn=[],dc=new Xr,Lf=new dt,Xa=new Wt,ja=new wa,Ul=class extends Wt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new cc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Lf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Xr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ca),dc.copy(e.boundingBox).applyMatrix4(ca),this.boundingBox.union(dc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wa),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ca),ja.copy(e.boundingSphere).applyMatrix4(ca),this.boundingSphere.union(ja)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,n=e*a+1;for(let o=0;o<i.length;o++)i[o]=r[n+o]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Xa.geometry=this.geometry,Xa.material=this.material,Xa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ja.copy(this.boundingSphere),ja.applyMatrix4(i),e.ray.intersectsSphere(ja)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,ca),uc.multiplyMatrices(i,ca),Xa.matrixWorld=uc,Xa.raycast(e,qn);for(let n=0,o=qn.length;n<o;n++){let s=qn[n];s.instanceId=a,s.object=this,t.push(s)}qn.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new cc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new wu(new Float32Array(r*this.count),r,this.count,Al,Mi));let a=this.morphTexture.source.data.data,n=0;for(let l=0;l<i.length;l++)n+=i[l];let o=this.geometry.morphTargetsRelative?1:1-n,s=r*e;return a[s]=o,a.set(i,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},zr=new wa,Df=new Qe(.5,.5),$n=new K,_s=class{constructor(e=new br,t=new br,i=new br,r=new br,a=new br,n=new br){this.planes=[e,t,i,r,a,n]}set(e,t,i,r,a,n){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(n),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Li,i=!1){let r=this.planes,a=e.elements,n=a[0],o=a[1],s=a[2],l=a[3],h=a[4],c=a[5],d=a[6],u=a[7],g=a[8],v=a[9],_=a[10],p=a[11],f=a[12],E=a[13],D=a[14],R=a[15];if(r[0].setComponents(l-n,u-h,p-g,R-f).normalize(),r[1].setComponents(l+n,u+h,p+g,R+f).normalize(),r[2].setComponents(l+o,u+c,p+v,R+E).normalize(),r[3].setComponents(l-o,u-c,p-v,R-E).normalize(),i)r[4].setComponents(s,d,_,D).normalize(),r[5].setComponents(l-s,u-d,p-_,R-D).normalize();else if(r[4].setComponents(l-s,u-d,p-_,R-D).normalize(),t===Li)r[5].setComponents(l+s,u+d,p+_,R+D).normalize();else if(t===gs)r[5].setComponents(s,d,_,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zr)}intersectsSprite(e){zr.center.set(0,0,0);let t=Df.distanceTo(e.center);return zr.radius=.7071067811865476+t,zr.applyMatrix4(e.matrixWorld),this.intersectsSphere(zr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if($n.x=r.normal.x>0?e.max.x:e.min.x,$n.y=r.normal.y>0?e.max.y:e.min.y,$n.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint($n)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},pc=new dt,Nf=class Au{constructor(){this.coordinateSystem=Li,this._frustums=[],this._count=0}setFromArrayCamera(t){let i=t.cameras,r=this._frustums;for(let a=0;a<i.length;a++){let n=i[a];pc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),r[a]===void 0&&(r[a]=new _s),r[a].setFromProjectionMatrix(pc,n.coordinateSystem,n.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsObject(t))return!0;return!1}intersectsSprite(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSphere(t))return!0;return!1}intersectsBox(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsBox(t))return!0;return!1}containsPoint(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let i=this._frustums,r=t._frustums;for(let a=0;a<t._count;a++)i[a]===void 0&&(i[a]=new _s),i[a].copy(r[a]);return this._count=t._count,this}clone(){return new Au().copy(this)}},Uf=class extends tn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fc=new dt,yl=new Eu,Yn=new wa,Kn=new K,Ru=class extends ji{constructor(e=new Si,t=new Uf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Yn.copy(i.boundingSphere),Yn.applyMatrix4(r),Yn.radius+=a,e.ray.intersectsSphere(Yn)===!1)return;fc.copy(r).invert(),yl.copy(e.ray).applyMatrix4(fc);let o=a/r.getMaxScaleOnAxis(),s=o*o,l=i.index,h=i.attributes.position;if(l!==null){let c=Math.max(0,n.start),d=Math.min(l.count,n.start+n.count);for(let u=c,g=d;u<g;u++){let v=l.getX(u);Kn.fromBufferAttribute(h,v),mc(Kn,v,s,r,e,t,this)}}else{let c=Math.max(0,n.start),d=Math.min(h.count,n.start+n.count);for(let u=c,g=d;u<g;u++)Kn.fromBufferAttribute(h,u),mc(Kn,u,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}};function mc(e,t,i,r,a,n,o){let s=yl.distanceSqToPoint(e);if(s<i){let l=new K;yl.closestPointToPoint(e,l),l.applyMatrix4(r);let h=a.ray.origin.distanceTo(l);if(h<a.near||h>a.far)return;n.push({distance:h,distanceToRay:Math.sqrt(s),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Cu=class extends Di{constructor(e=[],t=Er,i,r,a,n,o,s,l,h){super(e,t,i,r,a,n,o,s,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ta=class extends Di{constructor(e,t,i=Wi,r,a,n,o=St,s=St,l,h=hr,c=1){if(h!==hr&&h!==ar)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:c};super(d,r,a,n,o,s,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Dl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Pu=class extends Ta{constructor(e,t=Wi,i=Er,r,a,n=St,o=St,s,l=hr){let h={width:e,height:e,depth:1},c=[h,h,h,h,h,h];super(e,e,t,i,r,a,n,o,s,l),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Lu=class extends Di{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Il=class Du extends Si{constructor(t=1,i=1,r=1,a=1,n=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:n,depthSegments:o};let s=this;a=Math.floor(a),n=Math.floor(n),o=Math.floor(o);let l=[],h=[],c=[],d=[],u=0,g=0;v("z","y","x",-1,-1,r,i,t,o,n,0),v("z","y","x",1,-1,r,i,-t,o,n,1),v("x","z","y",1,1,t,r,i,a,o,2),v("x","z","y",1,-1,t,r,-i,a,o,3),v("x","y","z",1,-1,t,i,r,a,n,4),v("x","y","z",-1,-1,t,i,-r,a,n,5),this.setIndex(l),this.setAttribute("position",new bt(h,3)),this.setAttribute("normal",new bt(c,3)),this.setAttribute("uv",new bt(d,2));function v(_,p,f,E,D,R,T,b,m,y,I){let N=R/m,w=T/y,U=R/2,O=T/2,A=b/2,F=m+1,z=y+1,L=0,X=0,G=new K;for(let Y=0;Y<z;Y++){let oe=Y*w-O;for(let ce=0;ce<F;ce++){let Z=ce*N-U;G[_]=Z*E,G[p]=oe*D,G[f]=A,h.push(G.x,G.y,G.z),G[_]=0,G[p]=0,G[f]=b>0?1:-1,c.push(G.x,G.y,G.z),d.push(ce/m),d.push(1-Y/y),L+=1}}for(let Y=0;Y<y;Y++)for(let oe=0;oe<m;oe++){let ce=u+oe+F*Y,Z=u+oe+F*(Y+1),ee=u+(oe+1)+F*(Y+1),ue=u+(oe+1)+F*Y;l.push(ce,Z,ue),l.push(Z,ee,ue),X+=6}s.addGroup(g,X,I),g+=X,u+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Du(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},xs=class Nu extends Si{constructor(t=1,i=1,r=1,a=32,n=1,o=!1,s=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:a,heightSegments:n,openEnded:o,thetaStart:s,thetaLength:l};let h=this;a=Math.floor(a),n=Math.floor(n);let c=[],d=[],u=[],g=[],v=0,_=[],p=r/2,f=0;E(),o===!1&&(t>0&&D(!0),i>0&&D(!1)),this.setIndex(c),this.setAttribute("position",new bt(d,3)),this.setAttribute("normal",new bt(u,3)),this.setAttribute("uv",new bt(g,2));function E(){let R=new K,T=new K,b=0,m=(i-t)/r;for(let y=0;y<=n;y++){let I=[],N=y/n,w=N*(i-t)+t;for(let U=0;U<=a;U++){let O=U/a,A=O*l+s,F=Math.sin(A),z=Math.cos(A);T.x=w*F,T.y=-N*r+p,T.z=w*z,d.push(T.x,T.y,T.z),R.set(F,m,z).normalize(),u.push(R.x,R.y,R.z),g.push(O,1-N),I.push(v++)}_.push(I)}for(let y=0;y<a;y++)for(let I=0;I<n;I++){let N=_[I][y],w=_[I+1][y],U=_[I+1][y+1],O=_[I][y+1];(t>0||I!==0)&&(c.push(N,w,O),b+=3),(i>0||I!==n-1)&&(c.push(w,U,O),b+=3)}h.addGroup(f,b,0),f+=b}function D(R){let T=v,b=new Qe,m=new K,y=0,I=R===!0?t:i,N=R===!0?1:-1;for(let U=1;U<=a;U++)d.push(0,p*N,0),u.push(0,N,0),g.push(.5,.5),v++;let w=v;for(let U=0;U<=a;U++){let O=U/a*l+s,A=Math.cos(O),F=Math.sin(O);m.x=I*F,m.y=p*N,m.z=I*A,d.push(m.x,m.y,m.z),u.push(0,N,0),b.x=A*.5+.5,b.y=F*.5*N+.5,g.push(b.x,b.y),v++}for(let U=0;U<a;U++){let O=T+U,A=w+U;R===!0?c.push(A,A+1,O):c.push(A+1,A,O),y+=3}h.addGroup(f,y,R===!0?1:2),f+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nu(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Aa=class Uu extends Si{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};let n=t/2,o=i/2,s=Math.floor(r),l=Math.floor(a),h=s+1,c=l+1,d=t/s,u=i/l,g=[],v=[],_=[],p=[];for(let f=0;f<c;f++){let E=f*u-o;for(let D=0;D<h;D++){let R=D*d-n;v.push(R,-E,0),_.push(0,0,1),p.push(D/s),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let E=0;E<s;E++){let D=E+h*f,R=E+h*(f+1),T=E+1+h*(f+1),b=E+1+h*f;g.push(D,R,b),g.push(R,T,b)}this.setIndex(g),this.setAttribute("position",new bt(v,3)),this.setAttribute("normal",new bt(_,3)),this.setAttribute("uv",new bt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Uu(t.width,t.height,t.widthSegments,t.heightSegments)}},Ss=class Iu extends Si{constructor(t=1,i=32,r=16,a=0,n=Math.PI*2,o=0,s=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:a,phiLength:n,thetaStart:o,thetaLength:s},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let l=Math.min(o+s,Math.PI),h=0,c=[],d=new K,u=new K,g=[],v=[],_=[],p=[];for(let f=0;f<=r;f++){let E=[],D=f/r,R=o+D*s,T=t*Math.cos(R),b=Math.sqrt(t*t-T*T),m=0;f===0&&o===0?m=.5/i:f===r&&l===Math.PI&&(m=-.5/i);for(let y=0;y<=i;y++){let I=y/i,N=a+I*n;d.x=-b*Math.cos(N),d.y=T,d.z=b*Math.sin(N),v.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),p.push(I+m,1-D),E.push(h++)}c.push(E)}for(let f=0;f<r;f++)for(let E=0;E<i;E++){let D=c[f][E+1],R=c[f][E],T=c[f+1][E],b=c[f+1][E+1];(f!==0||o>0)&&g.push(D,R,b),(f!==r-1||l<Math.PI)&&g.push(R,T,b)}this.setIndex(g),this.setAttribute("position",new bt(v,3)),this.setAttribute("normal",new bt(_,3)),this.setAttribute("uv",new bt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Iu(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Ea(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let a=e[i][r];if(gc(a))a.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone();else if(Array.isArray(a))if(gc(a[0])){let n=[];for(let o=0,s=a.length;o<s;o++)n[o]=a[o].clone();t[i][r]=n}else t[i][r]=a.slice();else t[i][r]=a}}return t}function ii(e){let t={};for(let i=0;i<e.length;i++){let r=Ea(e[i]);for(let a in r)t[a]=r[a]}return t}function gc(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function If(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function Ou(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ze.workingColorSpace}var Of={clone:Ea,merge:ii},kf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ff=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bt=class extends tn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kf,this.fragmentShader=Ff,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ea(e.uniforms),this.uniformsGroups=If(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ue().setHex(r.value);break;case"v2":this.uniforms[i].value=new Qe().fromArray(r.value);break;case"v3":this.uniforms[i].value=new K().fromArray(r.value);break;case"v4":this.uniforms[i].value=new yt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Ge().fromArray(r.value);break;case"m4":this.uniforms[i].value=new dt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Bf=class extends Bt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},zf=class extends tn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Gf=class extends tn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ua(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Jn(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var rn=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];i:{e:{let n;t:{r:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=t[++i],e<r)break e}n=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(i=2,a=o);for(let s=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===s)break;if(r=a,a=t[--i-1],e>=a)break e}n=i,i=0;break t}break i}for(;i<n;){let o=i+n>>>1;e<t[o]?n=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let n=0;n!==r;++n)t[n]=i[a+n];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Hf=class extends rn{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bh,endingEnd:Bh}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,n=e+1,o=r[a],s=r[n];if(o===void 0)switch(this.getSettings_().endingStart){case zh:a=e,o=2*t-i;break;case Gh:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(s===void 0)switch(this.getSettings_().endingEnd){case zh:n=e,s=2*i-t;break;case Gh:n=1,s=i+r[1]-r[0];break;default:n=e-1,s=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(s-i),this._offsetPrev=a*h,this._offsetNext=n*h}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,o=this.valueSize,s=e*o,l=s-o,h=this._offsetPrev,c=this._offsetNext,d=this._weightPrev,u=this._weightNext,g=(i-t)/(r-t),v=g*g,_=v*g,p=-d*_+2*d*v-d*g,f=(1+d)*_+(-1.5-2*d)*v+(-.5+d)*g+1,E=(-1-u)*_+(1.5+u)*v+.5*g,D=u*_-u*v;for(let R=0;R!==o;++R)a[R]=p*n[h+R]+f*n[l+R]+E*n[s+R]+D*n[c+R];return a}},Vf=class extends rn{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,o=this.valueSize,s=e*o,l=s-o,h=(i-t)/(r-t),c=1-h;for(let d=0;d!==o;++d)a[d]=n[l+d]*c+n[s+d]*h;return a}},Wf=class extends rn{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Xf=class extends rn{interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,o=this.valueSize,s=e*o,l=s-o,h=this.inTangents,c=this.outTangents;if(!h||!c){let g=(i-t)/(r-t),v=1-g;for(let _=0;_!==o;++_)a[_]=n[l+_]*v+n[s+_]*g;return a}let d=o*2,u=e-1;for(let g=0;g!==o;++g){let v=n[l+g],_=n[s+g],p=u*d+g*2,f=c[p],E=c[p+1],D=e*d+g*2,R=h[D],T=h[D+1],b=qf(i,t,f,R,r);a[g]=ku(b,v,E,T,_)}return a}};function ku(e,t,i,r,a){let n=1-e;return n*n*n*t+3*n*n*e*i+3*n*e*e*r+e*e*e*a}function jf(e,t,i,r,a){let n=1-e;return 3*n*n*(i-t)+6*n*e*(r-i)+3*e*e*(a-r)}function qf(e,t,i,r,a){let n=(e-t)/(a-t);for(let o=0;o<8;o++){let s=ku(n,t,i,r,a)-e;if(Math.abs(s)<1e-10)break;let l=jf(n,t,i,r,a);if(Math.abs(l)<1e-10)break;n=Math.max(0,Math.min(1,n-s/l))}return n}var qi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ua(t,this.TimeBufferType),this.values=ua(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ua(e.times,Array),values:ua(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Jn(e.settings)&&(i.settings={inTangents:ua(e.settings.inTangents,Array),outTangents:ua(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Wf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Vf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Hf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Xf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case fs:t=this.InterpolantFactoryMethodDiscrete;break;case Ml:t=this.InterpolantFactoryMethodLinear;break;case no:t=this.InterpolantFactoryMethodSmooth;break;case Fh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ze("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fs;case this.InterpolantFactoryMethodLinear:return Ml;case this.InterpolantFactoryMethodSmooth:return no;case this.InterpolantFactoryMethodBezier:return Fh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Jn(this.settings)&&(vc(this.settings.inTangents,e),vc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Jn(this.settings)&&(_c(this.settings.inTangents,e),_c(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,a=0,n=r-1;for(;a!==r&&i[a]<e;)++a;for(;n!==-1&&i[n]>t;)--n;if(++n,a!==0||n!==r){a>=n&&(n=Math.max(n,1),a=n-1);let o=this.getValueSize();this.times=i.slice(a,n),this.values=this.values.slice(a*o,n*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Be("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(Be("KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let o=0;o!==a;o++){let s=i[o];if(typeof s=="number"&&isNaN(s)){Be("KeyframeTrack: Time is not a valid number.",this,o,s),e=!1;break}if(n!==null&&n>s){Be("KeyframeTrack: Out of order keys.",this,o,s,n),e=!1;break}n=s}if(r!==void 0&&tf(r))for(let o=0,s=r.length;o!==s;++o){let l=r[o];if(isNaN(l)){Be("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===no,a=e.length-1,n=1;for(let o=1;o<a;++o){let s=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(r)s=!0;else{let c=o*i,d=c-i,u=c+i;for(let g=0;g!==i;++g){let v=t[c+g];if(v!==t[d+g]||v!==t[u+g]){s=!0;break}}}if(s){if(o!==n){e[n]=e[o];let c=o*i,d=n*i;for(let u=0;u!==i;++u)t[d+u]=t[c+u]}++n}}if(a>0){e[n]=e[a];for(let o=a*i,s=n*i,l=0;l!==i;++l)t[s+l]=t[o+l];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,Jn(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function vc(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]+=t}function _c(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]*=t}qi.prototype.ValueTypeName="";qi.prototype.TimeBufferType=Float32Array;qi.prototype.ValueBufferType=Float32Array;qi.prototype.DefaultInterpolation=Ml;var an=class extends qi{constructor(e,t,i){super(e,t,i)}};an.prototype.ValueTypeName="bool";an.prototype.ValueBufferType=Array;an.prototype.DefaultInterpolation=fs;an.prototype.InterpolantFactoryMethodLinear=void 0;an.prototype.InterpolantFactoryMethodSmooth=void 0;var $f=class extends qi{constructor(e,t,i,r){super(e,t,i,r)}};$f.prototype.ValueTypeName="color";var Yf=class extends qi{constructor(e,t,i,r){super(e,t,i,r)}};Yf.prototype.ValueTypeName="number";var Kf=class extends rn{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,o=this.valueSize,s=(i-t)/(r-t),l=e*o;for(let h=l+o;l!==h;l+=4)oi.slerpFlat(a,0,n,l-o,n,l,s);return a}},Fu=class extends qi{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Kf(this.times,this.values,this.getValueSize(),e)}};Fu.prototype.ValueTypeName="quaternion";Fu.prototype.InterpolantFactoryMethodSmooth=void 0;var nn=class extends qi{constructor(e,t,i){super(e,t,i)}};nn.prototype.ValueTypeName="string";nn.prototype.ValueBufferType=Array;nn.prototype.DefaultInterpolation=fs;nn.prototype.InterpolantFactoryMethodLinear=void 0;nn.prototype.InterpolantFactoryMethodSmooth=void 0;var Jf=class extends qi{constructor(e,t,i,r){super(e,t,i,r)}};Jf.prototype.ValueTypeName="vector";var Zf=class{constructor(e,t,i){let r=this,a=!1,n=0,o=0,s,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,a===!1&&r.onStart!==void 0&&r.onStart(h,n,o),a=!0},this.itemEnd=function(h){n++,r.onProgress!==void 0&&r.onProgress(h,n,o),n===o&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,c){return l.push(h,c),this},this.removeHandler=function(h){let c=l.indexOf(h);return c!==-1&&l.splice(c,2),this},this.getHandler=function(h){for(let c=0,d=l.length;c<d;c+=2){let u=l[c],g=l[c+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Qf=new Zf,em=class{constructor(e){this.manager=e!==void 0?e:Qf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};em.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zn=new K,Qn=new oi,Bi=new K,Bu=class extends ji{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=Li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Zn,Qn,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zn,Qn,Bi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Zn,Qn,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zn,Qn,Bi.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},yr=new K,Mc=new Qe,xc=new Qe,di=class extends Bu{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(oo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xl*2*Math.atan(Math.tan(oo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){yr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yr.x,yr.y).multiplyScalar(-e/yr.z),yr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(yr.x,yr.y).multiplyScalar(-e/yr.z)}getViewSize(e,t){return this.getViewBounds(e,Mc,xc),t.subVectors(xc,Mc)}setViewOffset(e,t,i,r,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(oo*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,n=this.view;if(this.view!==null&&this.view.enabled){let s=n.fullWidth,l=n.fullHeight;a+=n.offsetX*r/s,t-=n.offsetY*i/l,r*=n.width/s,i*=n.height/l}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},tm=class extends Bu{constructor(e=-1,t=1,i=1,r=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,n=i+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,o-=h*this.view.offsetY,s=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,n,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},da=-90,pa=1,Ol=class extends ji{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new di(da,pa,e,t);r.layers=this.layers,this.add(r);let a=new di(da,pa,e,t);a.layers=this.layers,this.add(a);let n=new di(da,pa,e,t);n.layers=this.layers,this.add(n);let o=new di(da,pa,e,t);o.layers=this.layers,this.add(o);let s=new di(da,pa,e,t);s.layers=this.layers,this.add(s);let l=new di(da,pa,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,n,o,s]=t;for(let l of t)this.remove(l);if(e===Li)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===gs)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,o,s,l,h]=this.children,c=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(i,2,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,4,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(c,d,u),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},im=class extends di{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},kl="\\[\\]\\.:\\/",rm=new RegExp("["+kl+"]","g"),Fl="[^"+kl+"]",am="[^"+kl.replace("\\.","")+"]",nm=/((?:WC+[\/:])*)/.source.replace("WC",Fl),sm=/(WCOD+)?/.source.replace("WCOD",am),om=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fl),lm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fl),hm=new RegExp("^"+nm+sm+om+lm+"$"),cm=["material","materials","bones","map"],es=["__proto__","constructor","prototype"],um=class{constructor(e,t,i){let r=i||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},xt=class ga{constructor(t,i,r){this.path=i,this.parsedPath=r||ga.parseTrackName(i),this.node=ga.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new ga.Composite(t,i,r):new ga(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(rm,"")}static parseTrackName(t){let i=hm.exec(t);if(i===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=r.nodeName.substring(a+1);cm.indexOf(n)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=n)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(n){for(let o=0;o<n.length;o++){let s=n[o];if(s.name===i||s.uuid===i)return s;let l=r(s.children);if(l)return l}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)t[i++]=r[a]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,n=i.propertyIndex;if(t||(t=ga.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(es.includes(r)||es.includes(i.objectIndex)||es.includes(a)||es.includes(n)){Be("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(r){let h=i.objectIndex;switch(r){case"materials":if(!t.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Be("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Be("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Be("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){Be("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(h!==void 0){if(t[h]===void 0){Be("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[a];if(o===void 0){let h=i.nodeName;Be("PropertyBinding: Trying to update property for track: "+h+"."+a+" but it wasn't found.",t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}if(o[n]===void 0){Be("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=n}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=um;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var K1=new Float32Array(1),dm=class{constructor(t,i,r,a){this.elements=[1,0,0,1],t!==void 0&&this.set(t,i,r,a)}identity(){return this.set(1,0,0,1),this}fromArray(t,i=0){for(let r=0;r<4;r++)this.elements[r]=t[r+i];return this}set(t,i,r,a){let n=this.elements;return n[0]=t,n[2]=i,n[1]=r,n[3]=a,this}};dm.prototype.isMatrix2=!0;function Sc(e,t,i,r){let a=pm(r);switch(i){case nu:return e*t;case Al:return e*t/a.components*a.byteLength;case Rl:return e*t/a.components*a.byteLength;case Vr:return e*t*2/a.components*a.byteLength;case Cl:return e*t*2/a.components*a.byteLength;case su:return e*t*3/a.components*a.byteLength;case Hi:return e*t*4/a.components*a.byteLength;case Pl:return e*t*4/a.components*a.byteLength;case ss:case os:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ls:case hs:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Wo:case jo:return Math.max(e,16)*Math.max(t,8)/4;case Vo:case Xo:return Math.max(e,8)*Math.max(t,8)/2;case qo:case $o:case Ko:case Jo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Yo:case ds:case Zo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Qo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case el:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case tl:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case il:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case rl:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case al:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case nl:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case sl:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ol:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ll:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case hl:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case cl:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ul:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case dl:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case pl:case fl:case ml:return Math.ceil(e/4)*Math.ceil(t/4)*16;case gl:case vl:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ps:case _l:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function pm(e){switch(e){case _i:case tu:return{byteLength:1,components:1};case Za:case iu:case Xi:return{byteLength:2,components:1};case El:case wl:return{byteLength:2,components:4};case Wi:case Tl:case Mi:return{byteLength:4,components:1};case ru:case au:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function zu(){let e=null,t=!1,i=null,r=null;function a(n,o){r=e.requestAnimationFrame(a),i(n,o)}return{start:function(){t!==!0&&i!==null&&e!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(n){i=n},setContext:function(n){e=n}}}function fm(e){let t=new WeakMap;function i(l,h){let c=l.array,d=l.usage,u=c.byteLength,g=e.createBuffer();e.bindBuffer(h,g),e.bufferData(h,c,d),l.onUploadCallback();let v;if(c instanceof Float32Array)v=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)v=e.HALF_FLOAT;else if(c instanceof Uint16Array)v=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)v=e.SHORT;else if(c instanceof Uint32Array)v=e.UNSIGNED_INT;else if(c instanceof Int32Array)v=e.INT;else if(c instanceof Int8Array)v=e.BYTE;else if(c instanceof Uint8Array)v=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)v=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:g,type:v,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:u}}function r(l,h,c){let d=h.array,u=h.updateRanges;if(e.bindBuffer(c,l),u.length===0)e.bufferSubData(c,0,d);else{u.sort(a);let g=0;for(let v=1;v<u.length;v++){let _=u[g],p=u[v];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++g,u[g]=p)}u.length=g+1;for(let v=0,_=u.length;v<_;v++){let p=u[v];e.bufferSubData(c,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}h.clearUpdateRanges()}h.onUploadCallback()}function a(l,h){return l.start-h.start}function n(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(e.deleteBuffer(h.buffer),t.delete(l))}function s(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,i(l,h));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(c.buffer,l,h),c.version=l.version}}return{get:n,remove:o,update:s}}var mm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,vm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_m=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,ym=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Tm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Em=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Am=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Rm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Cm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Fm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Bm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,zm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,qm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$m=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ym=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Km=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Jm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,eg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ig=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ag=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ng=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,sg=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,og=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ug=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,dg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,pg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,fg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,mg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,vg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_g=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Tg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Eg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ag=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Lg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ng=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Og=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,kg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Fg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Wg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$g=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Jg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Zg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Qg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,e0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,t0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,i0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,a0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,n0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,s0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,o0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,l0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,h0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,c0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,u0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,d0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,p0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,f0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,m0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,S0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,y0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,b0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,E0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,A0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,R0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,C0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,P0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,L0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,D0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,N0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,U0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,I0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,O0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,k0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,F0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,B0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,z0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,G0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,H0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,V0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,W0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,X0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,j0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,q0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,qe={alphahash_fragment:mm,alphahash_pars_fragment:gm,alphamap_fragment:vm,alphamap_pars_fragment:_m,alphatest_fragment:Mm,alphatest_pars_fragment:xm,aomap_fragment:Sm,aomap_pars_fragment:ym,batching_pars_vertex:bm,batching_vertex:Tm,begin_vertex:Em,beginnormal_vertex:wm,bsdfs:Am,iridescence_fragment:Rm,bumpmap_pars_fragment:Cm,clipping_planes_fragment:Pm,clipping_planes_pars_fragment:Lm,clipping_planes_pars_vertex:Dm,clipping_planes_vertex:Nm,color_fragment:Um,color_pars_fragment:Im,color_pars_vertex:Om,color_vertex:km,common:Fm,defaultnormal_vertex:Bm,displacementmap_pars_vertex:zm,displacementmap_vertex:Gm,emissivemap_fragment:Hm,emissivemap_pars_fragment:Vm,colorspace_fragment:Wm,colorspace_pars_fragment:Xm,envmap_fragment:jm,envmap_common_pars_fragment:qm,envmap_pars_fragment:$m,envmap_pars_vertex:Ym,envmap_physical_pars_fragment:sg,envmap_vertex:Km,fog_vertex:Jm,fog_pars_vertex:Zm,fog_fragment:Qm,fog_pars_fragment:eg,gradientmap_pars_fragment:tg,lightmap_pars_fragment:ig,lights_lambert_fragment:rg,lights_lambert_pars_fragment:ag,lights_pars_begin:ng,lights_toon_fragment:og,lights_toon_pars_fragment:lg,lights_phong_fragment:hg,lights_phong_pars_fragment:cg,lights_physical_fragment:ug,lights_physical_pars_fragment:dg,lights_fragment_begin:pg,lights_fragment_maps:fg,lights_fragment_end:mg,lightprobes_pars_fragment:gg,logdepthbuf_fragment:vg,logdepthbuf_pars_fragment:_g,logdepthbuf_pars_vertex:Mg,logdepthbuf_vertex:xg,map_fragment:Sg,map_pars_fragment:yg,map_particle_fragment:bg,map_particle_pars_fragment:Tg,metalnessmap_fragment:Eg,metalnessmap_pars_fragment:wg,morphinstance_vertex:Ag,morphcolor_vertex:Rg,morphnormal_vertex:Cg,morphtarget_pars_vertex:Pg,morphtarget_vertex:Lg,normal_fragment_begin:Dg,normal_fragment_maps:Ng,normal_pars_fragment:Ug,normal_pars_vertex:Ig,normal_vertex:Og,normalmap_pars_fragment:kg,clearcoat_normal_fragment_begin:Fg,clearcoat_normal_fragment_maps:Bg,clearcoat_pars_fragment:zg,iridescence_pars_fragment:Gg,opaque_fragment:Hg,packing:Vg,premultiplied_alpha_fragment:Wg,project_vertex:Xg,dithering_fragment:jg,dithering_pars_fragment:qg,roughnessmap_fragment:$g,roughnessmap_pars_fragment:Yg,shadowmap_pars_fragment:Kg,shadowmap_pars_vertex:Jg,shadowmap_vertex:Zg,shadowmask_pars_fragment:Qg,skinbase_vertex:e0,skinning_pars_vertex:t0,skinning_vertex:i0,skinnormal_vertex:r0,specularmap_fragment:a0,specularmap_pars_fragment:n0,tonemapping_fragment:s0,tonemapping_pars_fragment:o0,transmission_fragment:l0,transmission_pars_fragment:h0,uv_pars_fragment:c0,uv_pars_vertex:u0,uv_vertex:d0,worldpos_vertex:p0,background_vert:f0,background_frag:m0,backgroundCube_vert:g0,backgroundCube_frag:v0,cube_vert:_0,cube_frag:M0,depth_vert:x0,depth_frag:S0,distance_vert:y0,distance_frag:b0,equirect_vert:T0,equirect_frag:E0,linedashed_vert:w0,linedashed_frag:A0,meshbasic_vert:R0,meshbasic_frag:C0,meshlambert_vert:P0,meshlambert_frag:L0,meshmatcap_vert:D0,meshmatcap_frag:N0,meshnormal_vert:U0,meshnormal_frag:I0,meshphong_vert:O0,meshphong_frag:k0,meshphysical_vert:F0,meshphysical_frag:B0,meshtoon_vert:z0,meshtoon_frag:G0,points_vert:H0,points_frag:V0,shadow_vert:W0,shadow_frag:X0,sprite_vert:j0,sprite_frag:q0},Bl=class extends Vi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Cu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Il(5,5,5),a=new Bt({name:"CubemapFromEquirect",uniforms:Ea(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Zt,blending:_a});a.uniforms.tEquirect.value=t;let n=new Wt(r,a),o=t.minFilter;return t.minFilter===xa&&(t.minFilter=si),new Ol(1,10,this).update(e,n),t.minFilter=o,n.geometry.dispose(),n.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,i,r);e.setRenderTarget(a)}},Gu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ol(1,10,null),this._boxMesh=new Wt(new Il(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Er||e.mapping===Hr?(this._cubemapMaterial===null&&(this._cubemapMaterial=bc(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yc(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,a=this._cubeCamera;r.material=i,a.renderTarget=e,a.activeMipmapLevel=t;let n=e.width>>t;e.viewport.set(0,0,n,n),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ms(e,t,i){return new Bl(e,{minFilter:xa,generateMipmaps:t,type:Xi,colorSpace:ya,depthBuffer:i})}function Ra(e,t,i){return new Bt({name:e,uniforms:t,vertexShader:qe.cube_vert,fragmentShader:i,side:Zt,blending:_a,depthTest:!1,depthWrite:!1})}function yc(e){return Ra(e+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function bc(e){return Ra(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var $0=256,Tc=256,Y0=512,K0=class{constructor(e){this._cubeMapGenerator=new Gu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,a=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,n=Math.min(Math.max(Sl(6/a),16),$0),o=Math.min(2*n,Tc),s=2/o,l=2/n,h=Math.max(Math.sqrt(Math.max(a*a-l*l/3-s*s/6,0)),.25*l);i!==null&&i.width!==n&&(i.dispose(),i=null),i===null&&(i=Ms(n,!1,!1),i.texture.minFilter=si);let c=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=J0());let d=this._blurMaterial.uniforms;return d.envMap.value=c.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(c.width/o),d.sourceSize.value=o,d.radius.value=n>16?Math.ceil(4*h/s):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Er||e.mapping===Hr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Sl(i),Tc),Y0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ms(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function J0(){return Ra("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var ve={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new Qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new Qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},Gi={basic:{uniforms:ii([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:ii([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Ue(0)},envMapIntensity:{value:1}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:ii([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:ii([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:ii([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Ue(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:ii([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:ii([ve.points,ve.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:ii([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:ii([ve.common,ve.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:ii([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:ii([ve.sprite,ve.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distance:{uniforms:ii([ve.common,ve.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distance_vert,fragmentShader:qe.distance_frag},shadow:{uniforms:ii([ve.lights,ve.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};Gi.physical={uniforms:ii([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new Qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new Qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new Qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var ts={r:0,b:0,g:0},Z0=new dt,Hu=new Ge;Hu.set(-1,0,0,0,1,0,0,0,1);function Q0(e,t,i,r,a,n){let o=new Ue(0),s=a===!0?0:1,l,h,c=null,d=0,u=null,g=new WeakMap,v=null;function _(T){let b=T.isScene===!0?T.background:null;if(b&&b.isTexture){let m=b.mapping;(m===Er||m===Hr||m===as||m===ns)&&T.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(T):b=t.get(b)}return b}function p(T){let b=T.background,m=g.get(T);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},g.set(T,m));let y=T.backgroundBlurriness;if(m.texture!==b||m.version!==b.pmremVersion||m.blurriness!==y){let I=b.image;if(!(I&&(b.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;v===null&&(v=new K0(e)),m.renderTarget=v.fromTexture(b,y,m.renderTarget),m.texture!==b&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),b.addEventListener("dispose",m.onTextureDispose),m.texture=b),m.version=b.pmremVersion,m.blurriness=y}return m.renderTarget.texture}function f(T){let b=!1,m=_(T);m===null?D(o,s):m&&m.isColor&&(D(m,1),b=!0);let y=e.xr.getEnvironmentBlendMode();y==="additive"?i.buffers.color.setClear(0,0,0,1,n):y==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,n),(e.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function E(T,b){let m=_(b);m&&m.isCubeTexture?(h===void 0&&(h=new Wt(new Il(1,1,1),new Bt({name:"BackgroundCubeMaterial",uniforms:Ea(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(y,I,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),h.material.uniforms.envMap.value=m,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Z0.makeRotationFromEuler(b.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Hu),h.material.toneMapped=Ze.getTransfer(m.colorSpace)!==ot,(c!==m||d!==m.version||u!==e.toneMapping)&&(h.material.needsUpdate=!0,c=m,d=m.version,u=e.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new Wt(new Aa(2,2),new Bt({name:"BackgroundMaterial",uniforms:Ea(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:Gr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Ze.getTransfer(m.colorSpace)!==ot,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(c!==m||d!==m.version||u!==e.toneMapping)&&(l.material.needsUpdate=!0,c=m,d=m.version,u=e.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function D(T,b){T.getRGB(ts,Ou(e)),i.buffers.color.setClear(ts.r,ts.g,ts.b,b,n)}function R(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return o},setClearColor:function(T,b=1){o.set(T),s=b,D(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(T){s=T,D(o,s)},render:f,addToRenderList:E,dispose:R}}function ev(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},a=u(null),n=a,o=!1;function s(w,U,O,A,F){let z=!1,L=d(w,A,O,U);n!==L&&(n=L,h(n.object)),z=g(w,A,O,F),z&&v(w,A,O,F),F!==null&&t.update(F,e.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,R(w,U,O,A),F!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return e.createVertexArray()}function h(w){return e.bindVertexArray(w)}function c(w){return e.deleteVertexArray(w)}function d(w,U,O,A){let F=A.wireframe===!0,z=r[U.id];z===void 0&&(z={},r[U.id]=z);let L=w.isInstancedMesh===!0?w.id:0,X=z[L];X===void 0&&(X={},z[L]=X);let G=X[O.id];G===void 0&&(G={},X[O.id]=G);let Y=G[F];return Y===void 0&&(Y=u(l()),G[F]=Y),Y}function u(w){let U=[],O=[],A=[];for(let F=0;F<i;F++)U[F]=0,O[F]=0,A[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:O,attributeDivisors:A,object:w,attributes:{},index:null}}function g(w,U,O,A){let F=n.attributes,z=U.attributes,L=0,X=O.getAttributes();for(let G in X)if(X[G].location>=0){let Y=F[G],oe=z[G];if(oe===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(oe=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(oe=w.instanceColor)),Y===void 0||Y.attribute!==oe||oe&&Y.data!==oe.data)return!0;L++}return n.attributesNum!==L||n.index!==A}function v(w,U,O,A){let F={},z=U.attributes,L=0,X=O.getAttributes();for(let G in X)if(X[G].location>=0){let Y=z[G];Y===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(Y=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(Y=w.instanceColor));let oe={};oe.attribute=Y,Y&&Y.data&&(oe.data=Y.data),F[G]=oe,L++}n.attributes=F,n.attributesNum=L,n.index=A}function _(){let w=n.newAttributes;for(let U=0,O=w.length;U<O;U++)w[U]=0}function p(w){f(w,0)}function f(w,U){let O=n.newAttributes,A=n.enabledAttributes,F=n.attributeDivisors;O[w]=1,A[w]===0&&(e.enableVertexAttribArray(w),A[w]=1),F[w]!==U&&(e.vertexAttribDivisor(w,U),F[w]=U)}function E(){let w=n.newAttributes,U=n.enabledAttributes;for(let O=0,A=U.length;O<A;O++)U[O]!==w[O]&&(e.disableVertexAttribArray(O),U[O]=0)}function D(w,U,O,A,F,z,L){L===!0?e.vertexAttribIPointer(w,U,O,F,z):e.vertexAttribPointer(w,U,O,A,F,z)}function R(w,U,O,A){_();let F=A.attributes,z=O.getAttributes(),L=U.defaultAttributeValues;for(let X in z){let G=z[X];if(G.location>=0){let Y=F[X];if(Y===void 0&&(X==="instanceMatrix"&&w.instanceMatrix&&(Y=w.instanceMatrix),X==="instanceColor"&&w.instanceColor&&(Y=w.instanceColor)),Y!==void 0){let oe=Y.normalized,ce=Y.itemSize,Z=t.get(Y);if(Z===void 0)continue;let ee=Z.buffer,ue=Z.type,Ee=Z.bytesPerElement,Te=ue===e.INT||ue===e.UNSIGNED_INT||Y.gpuType===Tl;if(Y.isInterleavedBufferAttribute){let ne=Y.data,Ne=ne.isInterleavedBuffer===!0?ne.stride:ne.itemSize,$e=Y.offset;if(ne.isInstancedInterleavedBuffer||ne.isInstancedBufferAttribute){for(let Ce=0;Ce<G.locationSize;Ce++)f(G.location+Ce,ne.meshPerAttribute);w.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Ce=0;Ce<G.locationSize;Ce++)p(G.location+Ce);e.bindBuffer(e.ARRAY_BUFFER,ee);for(let Ce=0;Ce<G.locationSize;Ce++)D(G.location+Ce,ce/G.locationSize,ue,oe,Ne*Ee,($e+ce/G.locationSize*Ce)*Ee,Te)}else{if(Y.isInstancedBufferAttribute){for(let ne=0;ne<G.locationSize;ne++)f(G.location+ne,Y.meshPerAttribute);w.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ne=0;ne<G.locationSize;ne++)p(G.location+ne);e.bindBuffer(e.ARRAY_BUFFER,ee);for(let ne=0;ne<G.locationSize;ne++)D(G.location+ne,ce/G.locationSize,ue,oe,ce*Ee,ce/G.locationSize*ne*Ee,Te)}}else if(L!==void 0){let oe=L[X];if(oe!==void 0)switch(oe.length){case 2:e.vertexAttrib2fv(G.location,oe);break;case 3:e.vertexAttrib3fv(G.location,oe);break;case 4:e.vertexAttrib4fv(G.location,oe);break;default:e.vertexAttrib1fv(G.location,oe)}}}}E()}function T(){I();for(let w in r){let U=r[w];for(let O in U){let A=U[O];for(let F in A){let z=A[F];for(let L in z)c(z[L].object),delete z[L];delete A[F]}}delete r[w]}}function b(w){if(r[w.id]===void 0)return;let U=r[w.id];for(let O in U){let A=U[O];for(let F in A){let z=A[F];for(let L in z)c(z[L].object),delete z[L];delete A[F]}}delete r[w.id]}function m(w){for(let U in r){let O=r[U];for(let A in O){let F=O[A];if(F[w.id]===void 0)continue;let z=F[w.id];for(let L in z)c(z[L].object),delete z[L];delete F[w.id]}}}function y(w){for(let U in r){let O=r[U],A=w.isInstancedMesh===!0?w.id:0,F=O[A];if(F!==void 0){for(let z in F){let L=F[z];for(let X in L)c(L[X].object),delete L[X];delete F[z]}delete O[A],Object.keys(O).length===0&&delete r[U]}}}function I(){N(),o=!0,n!==a&&(n=a,h(n.object))}function N(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:s,reset:I,resetDefaultState:N,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfObject:y,releaseStatesOfProgram:m,initAttributes:_,enableAttribute:p,disableUnusedAttributes:E}}function tv(e,t,i){let r;function a(l){r=l}function n(l,h){e.drawArrays(r,l,h),i.update(h,r,1)}function o(l,h,c){c!==0&&(e.drawArraysInstanced(r,l,h,c),i.update(h,r,c))}function s(l,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,l,0,h,0,c);let d=0;for(let u=0;u<c;u++)d+=h[u];i.update(d,r,1)}this.setMode=a,this.render=n,this.renderInstances=o,this.renderMultiDraw=s}function iv(e,t,i,r){let a;function n(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function o(m){return!(m!==Hi&&r.convert(m)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(m){let y=m===Xi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==_i&&m!==Mi&&!y&&r.convert(m)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=i.precision!==void 0?i.precision:"highp",c=l(h);c!==h&&(ze("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let d=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.logarithmicDepthBuffer===!0&&d===!1;i.reversedDepthBuffer===!0&&d===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&d===!0&&ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),E=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),D=e.getParameter(e.MAX_VARYING_VECTORS),R=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),T=e.getParameter(e.MAX_SAMPLES),b=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:s,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:g,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:E,maxVaryings:D,maxFragmentUniforms:R,maxSamples:T,samples:b}}function rv(e){let t=this,i=null,r=0,a=!1,n=!1,o=new br,s=new Ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let g=d.length!==0||u||r!==0||a;return a=u,r=d.length,g},this.beginShadows=function(){n=!0,c(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(d,u){i=c(d,u,0)},this.setState=function(d,u,g){let v=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,f=e.get(d);if(!a||v===null||v.length===0||n&&!p)n?c(null):h();else{let E=n?0:r,D=E*4,R=f.clippingState||null;l.value=R,R=c(v,u,D,g);for(let T=0;T!==D;++T)R[T]=i[T];f.clippingState=R,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function h(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function c(d,u,g,v){let _=d!==null?d.length:0,p=null;if(_!==0){if(p=l.value,v!==!0||p===null){let f=g+_*4,E=u.matrixWorldInverse;s.getNormalMatrix(E),(p===null||p.length<f)&&(p=new Float32Array(f));for(let D=0,R=g;D!==_;++D,R+=4)o.copy(d[D]).applyMatrix4(E,s),o.normal.toArray(p,R),p[R+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var Ec=256,av=3,nv=20,Vu=256,Wu=16,sv=3,ov=new K,lv=new Ue,wc=class Xu{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Gu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,r=.1,a=100,n={}){let{size:o=256,position:s=ov}=n,l=this._renderer;this._setSize(o);let h=this._allocateTarget(),c=this._getSourceTarget(!0);i>0&&(c.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,g=l.autoClearDepth,v=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(lv));let p=new Ol(r,a,c);return p.position.copy(s),p.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=g,l.autoClearStencil=v,t.background=_,i>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,i)),this._applyPMREM(h),h}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(Ec,Sl(t))}_fromTexture(t,i){t.mapping===Er||t.mapping===Hr?this._setSize(t.image.length===0?Ec:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let r=i||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(r),r}_allocateTarget(){let t=this._cubeSize,i=Ms(t,!1,!1),r=Math.log2(t)-av;for(let a=0;a<=r;a++)i.texture.mipmaps.push({width:t>>a,height:t>>a});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){let i=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==i||t&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=Ms(i,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=hv(),this._integrationMaterial=cv());let i=this._cubeSize,r=t.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let n=this._integrationMaterial.uniforms;n.envMap.value=this._sourceTarget.texture,n.sourceLod.value=Math.log2(i/Wu);for(let o=0;o<=r;o++){let s=Xu.lodToRoughness(o,r);if(o>r-sv)n.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=s>0?Math.log2(i)+.5*Math.log2(6/(Vu*Math.pow(s,4)))+.5:0;a.roughness.value=s,a.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=uv());let r=this._blurMaterial,a=r.uniforms,n=this._sourceTarget;a.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,a.envMap.value=n.texture,this._cubeMapGenerator.render(t,0,r),a.envMap.value=t.texture,this._cubeMapGenerator.render(n,0,r)}};function hv(){return Ra("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vu}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function cv(){return Ra("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function uv(){return Ra("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${nv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function dv(e){let t=new WeakMap,i=new WeakMap,r=null;function a(u,g=!1){return u==null?null:g?o(u):n(u)}function n(u){if(u&&u.isTexture){let g=u.mapping;if(g===as||g===ns)if(t.has(u)){let v=t.get(u).texture;return s(v,u.mapping)}else{let v=u.image;if(v&&v.height>0){let _=new Bl(v.height);return _.fromEquirectangularTexture(e,u),t.set(u,_),u.addEventListener("dispose",h),s(_.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let g=u.mapping,v=g===as||g===ns,_=g===Er||g===Hr;if(v||_){let p=i.get(u),f=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return r===null&&(r=new wc(e)),p=v?r.fromEquirectangular(u,p):r.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,i.set(u,p),p.texture;if(p!==void 0)return p.texture;{let E=u.image;return v&&E&&E.height>0||_&&E&&l(E)?(r===null&&(r=new wc(e)),p=v?r.fromEquirectangular(u):r.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,i.set(u,p),u.addEventListener("dispose",c),p.texture):null}}}return u}function s(u,g){return g===as?u.mapping=Er:g===ns&&(u.mapping=Hr),u}function l(u){let g=0,v=6;for(let _=0;_<v;_++)u[_]!==void 0&&g++;return g===v}function h(u){let g=u.target;g.removeEventListener("dispose",h);let v=t.get(g);v!==void 0&&(t.delete(g),v.dispose())}function c(u){let g=u.target;g.removeEventListener("dispose",c);let v=i.get(g);v!==void 0&&(i.delete(g),v.dispose())}function d(){t=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:a,dispose:d}}function pv(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let a=e.getExtension(r);return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&sr("WebGLRenderer: "+r+" extension not supported."),a}}}function fv(e,t,i,r){let a={},n=new WeakMap,o=new FinalizationRegistry(v=>delete a[v]);function s(v){l(v.target)}function l(v){v.index!==null&&t.remove(v.index);for(let p in v.attributes)t.remove(v.attributes[p]);v.removeEventListener("dispose",s),delete a[v.id],o.unregister(v);let _=n.get(v);_&&(t.remove(_),n.delete(v)),r.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,i.memory.geometries--}function h(v,_){return a[_.id]!==void 0||(_.addEventListener("dispose",s),a[_.id]=new WeakRef(_),o.register(_,_.id,_),i.memory.geometries++),_}function c(v){let _=v.attributes;for(let p in _)t.update(_[p],e.ARRAY_BUFFER)}function d(v){let _=v.index,p=v.attributes.position,f=0;if(p===void 0)return;let E=_!==null?_.count:p.count-1,D=p.count>=65535?bu:yu,R=new D(Math.ceil(E/3)*6,1),T=R.array;if(_!==null){let m=_.array;f=_.version;for(let y=0,I=0;y<E;y+=3){let N=m[y+0],w=m[y+1],U=m[y+2];T[I++]=N,T[I++]=w,T[I++]=w,T[I++]=U,T[I++]=U,T[I++]=N}}else{f=p.version;for(let m=0,y=0;m<E;m+=3){let I=m+0,N=m+1,w=m+2;T[y++]=I,T[y++]=N,T[y++]=N,T[y++]=w,T[y++]=w,T[y++]=I}}R.version=f;let b=n.get(v);b&&t.remove(b),n.set(v,R)}function u(v){let _=n.get(v);if(_){let p=v.index;p!==null&&_.version<p.version&&d(v)}else d(v);return n.get(v)}function g(){for(let v in a){let _=a[v].deref();_!==void 0&&l(_)}}return{get:h,update:c,getWireframeAttribute:u,dispose:g}}function mv(e,t,i){let r;function a(d){r=d}let n,o;function s(d){n=d.type,o=d.bytesPerElement}function l(d,u){e.drawElements(r,u,n,d*o),i.update(u,r,1)}function h(d,u,g){g!==0&&(e.drawElementsInstanced(r,u,n,d*o,g),i.update(u,r,g))}function c(d,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,u,0,n,d,0,g);let v=0;for(let _=0;_<g;_++)v+=u[_];i.update(v,r,1)}this.setMode=a,this.setIndex=s,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function gv(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(n,o,s){switch(i.calls++,o){case e.TRIANGLES:i.triangles+=s*(n/3);break;case e.LINES:i.lines+=s*(n/2);break;case e.LINE_STRIP:i.lines+=s*(n-1);break;case e.LINE_LOOP:i.lines+=s*n;break;case e.POINTS:i.points+=s*n;break;default:Be("WebGLInfo: Unknown draw mode:",o);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:a,update:r}}function vv(e,t,i){let r=new WeakMap,a=new yt;function n(o,s,l){let h=o.morphTargetInfluences,c=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,d=c!==void 0?c.length:0,u=r.get(s);if(u===void 0||u.count!==d){let g=function(){y.dispose(),r.delete(s),s.removeEventListener("dispose",g)};u!==void 0&&u.texture.dispose();let v=s.morphAttributes.position!==void 0,_=s.morphAttributes.normal!==void 0,p=s.morphAttributes.color!==void 0,f=s.morphAttributes.position||[],E=s.morphAttributes.normal||[],D=s.morphAttributes.color||[],R=0;v===!0&&(R=1),_===!0&&(R=2),p===!0&&(R=3);let T=s.attributes.position.count*R,b=1;T>t.maxTextureSize&&(b=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let m=new Float32Array(T*b*4*d),y=new mu(m,T,b,d);y.type=Mi,y.needsUpdate=!0;let I=R*4;for(let N=0;N<d;N++){let w=f[N],U=E[N],O=D[N],A=T*b*4*N;for(let F=0;F<w.count;F++){let z=F*I;v===!0&&(a.fromBufferAttribute(w,F),m[A+z+0]=a.x,m[A+z+1]=a.y,m[A+z+2]=a.z,m[A+z+3]=0),_===!0&&(a.fromBufferAttribute(U,F),m[A+z+4]=a.x,m[A+z+5]=a.y,m[A+z+6]=a.z,m[A+z+7]=0),p===!0&&(a.fromBufferAttribute(O,F),m[A+z+8]=a.x,m[A+z+9]=a.y,m[A+z+10]=a.z,m[A+z+11]=O.itemSize===4?a.w:1)}}u={count:d,texture:y,size:new Qe(T,b)},r.set(s,u),s.addEventListener("dispose",g)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",o.morphTexture,i);else{let g=0;for(let _=0;_<h.length;_++)g+=h[_];let v=s.morphTargetsRelative?1:1-g;l.getUniforms().setValue(e,"morphTargetBaseInfluence",v),l.getUniforms().setValue(e,"morphTargetInfluences",h)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,i),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:n}}function _v(e,t,i,r,a){let n=new WeakMap;function o(h){let c=a.render.frame,d=h.geometry,u=t.get(h,d);if(n.get(u)!==c&&(t.update(u),n.set(u,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),n.get(h)!==c&&(i.update(h.instanceMatrix,e.ARRAY_BUFFER),h.instanceColor!==null&&i.update(h.instanceColor,e.ARRAY_BUFFER),n.set(h,c))),h.isSkinnedMesh){let g=h.skeleton;n.get(g)!==c&&(g.update(),n.set(g,c))}return u}function s(){n=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),r.releaseStatesOfObject(c),i.remove(c.instanceMatrix),c.instanceColor!==null&&i.remove(c.instanceColor)}return{update:o,dispose:s}}var Mv={[qc]:"LINEAR_TONE_MAPPING",[$c]:"REINHARD_TONE_MAPPING",[Yc]:"CINEON_TONE_MAPPING",[Kc]:"ACES_FILMIC_TONE_MAPPING",[Zc]:"AGX_TONE_MAPPING",[Qc]:"NEUTRAL_TONE_MAPPING",[Jc]:"CUSTOM_TONE_MAPPING"};function xv(e,t,i,r,a,n){let o=new Vi(t,i,{type:e,depthBuffer:a,stencilBuffer:n,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,l=null,h=null,c=new Si;c.setAttribute("position",new bt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new bt([0,2,0,0,2,0],2));let d=new Bf({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Wt(c,d),g=new tm(-1,1,1,-1,0,1),v=null,_=null,p=!1,f,E=null,D=[],R=!1,T=performance.now();this.setSize=function(b,m){o.setSize(b,m),s!==null&&s.setSize(b,m),l!==null&&l.setSize(b,m);for(let y=0;y<D.length;y++){let I=D[y];I.setSize&&I.setSize(b,m)}},this.setEffects=function(b){D=b,R=D.length>0&&D[0].isRenderPass===!0;let m=o.width,y=o.height;D.length>0&&s===null&&(s=new Vi(m,y,{type:Xi,depthBuffer:!1,stencilBuffer:!1}),l=new Vi(m,y,{type:Xi,depthBuffer:!1,stencilBuffer:!1}));let I=a===!0&&D.some(N=>N.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&h===null&&(h=new Ta(m,y),n===!0&&(h.format=ar,h.type=Sa)),o.dispose(),o.depthTexture=I?h:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let N=0;N<D.length;N++){let w=D[N];w.setSize&&w.setSize(m,y),I&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(h)}},this.begin=function(b,m){if(p||b.toneMapping===or&&D.length===0)return!1;if(E=m,m!==null){let y=m.width,I=m.height;(o.width!==y||o.height!==I)&&this.setSize(y,I)}return R===!1&&b.setRenderTarget(o),f=b.toneMapping,b.toneMapping=or,!0},this.hasRenderPass=function(){return R},this.end=function(b){b.toneMapping=f,p=!0;let m=performance.now(),y=(m-T)/1e3;T=m;let I=o,N=s;for(let w=0;w<D.length;w++){let U=D[w];U.enabled!==!1&&(U.render(b,N,I,y),U.needsSwap!==!1&&(I=N,N=N===s?l:s))}if(v!==b.outputColorSpace||_!==b.toneMapping){v=b.outputColorSpace,_=b.toneMapping,d.defines={},Ze.getTransfer(v)===ot&&(d.defines.SRGB_TRANSFER="");let w=Mv[_];w&&(d.defines[w]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,b.setRenderTarget(E),b.render(u,g),E=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),c.dispose(),d.dispose()}}var ju=new Di,qu=new Ta(1,1),$u=new Pu(1),Yu=new mu,Ku=new ff,Ju=new Cu,Ac=[],Rc=[],Cc=new Float32Array(16),Pc=new Float32Array(9),Lc=new Float32Array(4);function Ca(e,t,i){let r=e[0];if(r<=0||r>0)return e;let a=t*i,n=Ac[a];if(n===void 0&&(n=new Float32Array(a),Ac[a]=n),t!==0){r.toArray(n,0);for(let o=1,s=0;o!==t;++o)s+=i,e[o].toArray(n,s)}return n}function Nt(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function Ut(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function ys(e,t){let i=Rc[t];i===void 0&&(i=new Int32Array(t),Rc[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function Sv(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function yv(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Nt(i,t))return;e.uniform2fv(this.addr,t),Ut(i,t)}}function bv(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(Nt(i,t))return;e.uniform3fv(this.addr,t),Ut(i,t)}}function Tv(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Nt(i,t))return;e.uniform4fv(this.addr,t),Ut(i,t)}}function Ev(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Nt(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ut(i,t)}else{if(Nt(i,r))return;Lc.set(r),e.uniformMatrix2fv(this.addr,!1,Lc),Ut(i,r)}}function wv(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Nt(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ut(i,t)}else{if(Nt(i,r))return;Pc.set(r),e.uniformMatrix3fv(this.addr,!1,Pc),Ut(i,r)}}function Av(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Nt(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ut(i,t)}else{if(Nt(i,r))return;Cc.set(r),e.uniformMatrix4fv(this.addr,!1,Cc),Ut(i,r)}}function Rv(e,t){let i=this.cache;t=Number(t),i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function Cv(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Nt(i,t))return;e.uniform2iv(this.addr,t),Ut(i,t)}}function Pv(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Nt(i,t))return;e.uniform3iv(this.addr,t),Ut(i,t)}}function Lv(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Nt(i,t))return;e.uniform4iv(this.addr,t),Ut(i,t)}}function Dv(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function Nv(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Nt(i,t))return;e.uniform2uiv(this.addr,t),Ut(i,t)}}function Uv(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Nt(i,t))return;e.uniform3uiv(this.addr,t),Ut(i,t)}}function Iv(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Nt(i,t))return;e.uniform4uiv(this.addr,t),Ut(i,t)}}function bs(e){return e.version===0&&(e.compareFunction=hu,e.needsUpdate=!0),e}function Ov(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_2D_SHADOW?n=bs(qu):n=ju,i.setTexture2D(t||n,a)}function kv(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||Ku,a)}function Fv(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_CUBE_SHADOW?n=bs($u):n=Ju,i.setTextureCube(t||n,a)}function Bv(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||Yu,a)}function zv(e){switch(e){case 5126:return Sv;case 35664:return yv;case 35665:return bv;case 35666:return Tv;case 35674:return Ev;case 35675:return wv;case 35676:return Av;case 5124:case 35670:return Rv;case 35667:case 35671:return Cv;case 35668:case 35672:return Pv;case 35669:case 35673:return Lv;case 5125:return Dv;case 36294:return Nv;case 36295:return Uv;case 36296:return Iv;case 35678:case 36198:case 36298:case 36306:case 35682:return Ov;case 35679:case 36299:case 36307:return kv;case 35680:case 36300:case 36308:case 36293:return Fv;case 36289:case 36303:case 36311:case 36292:return Bv}}function Gv(e,t){e.uniform1fv(this.addr,t)}function Hv(e,t){let i=Ca(t,this.size,2);e.uniform2fv(this.addr,i)}function Vv(e,t){let i=Ca(t,this.size,3);e.uniform3fv(this.addr,i)}function Wv(e,t){let i=Ca(t,this.size,4);e.uniform4fv(this.addr,i)}function Xv(e,t){let i=Ca(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function jv(e,t){let i=Ca(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function qv(e,t){let i=Ca(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function $v(e,t){e.uniform1iv(this.addr,t)}function Yv(e,t){e.uniform2iv(this.addr,t)}function Kv(e,t){e.uniform3iv(this.addr,t)}function Jv(e,t){e.uniform4iv(this.addr,t)}function Zv(e,t){e.uniform1uiv(this.addr,t)}function Qv(e,t){e.uniform2uiv(this.addr,t)}function e_(e,t){e.uniform3uiv(this.addr,t)}function t_(e,t){e.uniform4uiv(this.addr,t)}function i_(e,t,i){let r=this.cache,a=t.length,n=ys(i,a);Nt(r,n)||(e.uniform1iv(this.addr,n),Ut(r,n));let o;this.type===e.SAMPLER_2D_SHADOW?o=bs(qu):o=ju;for(let s=0;s!==a;++s)i.setTexture2D(t[s]||o,n[s])}function r_(e,t,i){let r=this.cache,a=t.length,n=ys(i,a);Nt(r,n)||(e.uniform1iv(this.addr,n),Ut(r,n));for(let o=0;o!==a;++o)i.setTexture3D(t[o]||Ku,n[o])}function a_(e,t,i){let r=this.cache,a=t.length,n=ys(i,a);Nt(r,n)||(e.uniform1iv(this.addr,n),Ut(r,n));let o;this.type===e.SAMPLER_CUBE_SHADOW?o=bs($u):o=Ju;for(let s=0;s!==a;++s)i.setTextureCube(t[s]||o,n[s])}function n_(e,t,i){let r=this.cache,a=t.length,n=ys(i,a);Nt(r,n)||(e.uniform1iv(this.addr,n),Ut(r,n));for(let o=0;o!==a;++o)i.setTexture2DArray(t[o]||Yu,n[o])}function s_(e){switch(e){case 5126:return Gv;case 35664:return Hv;case 35665:return Vv;case 35666:return Wv;case 35674:return Xv;case 35675:return jv;case 35676:return qv;case 5124:case 35670:return $v;case 35667:case 35671:return Yv;case 35668:case 35672:return Kv;case 35669:case 35673:return Jv;case 5125:return Zv;case 36294:return Qv;case 36295:return e_;case 36296:return t_;case 35678:case 36198:case 36298:case 36306:case 35682:return i_;case 35679:case 36299:case 36307:return r_;case 35680:case 36300:case 36308:case 36293:return a_;case 36289:case 36303:case 36311:case 36292:return n_}}var o_=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=zv(t.type)}},l_=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=s_(t.type)}},h_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,n=r.length;a!==n;++a){let o=r[a];o.setValue(e,t[o.id],i)}}},Do=/(\w+)(\])?(\[|\.)?/g;function Dc(e,t){e.seq.push(t),e.map[t.id]=t}function c_(e,t,i){let r=e.name,a=r.length;for(Do.lastIndex=0;;){let n=Do.exec(r),o=Do.lastIndex,s=n[1],l=n[2]==="]",h=n[3];if(l&&(s=s|0),h===void 0||h==="["&&o+2===a){Dc(i,h===void 0?new o_(s,e,t):new l_(s,e,t));break}else{let c=i.map[s];c===void 0&&(c=new h_(s),Dc(i,c)),i=c}}}var us=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let o=e.getActiveUniform(t,n),s=e.getUniformLocation(t,o.name);c_(o,s,this)}let r=[],a=[];for(let n of this.seq)n.type===e.SAMPLER_2D_SHADOW||n.type===e.SAMPLER_CUBE_SHADOW||n.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(n):a.push(n);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,n=t.length;a!==n;++a){let o=t[a],s=i[o.id];s.needsUpdate!==!1&&o.setValue(e,s.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let n=e[r];n.id in t&&i.push(n)}return i}};function Nc(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}var u_=37297,d_=0;function p_(e,t){let i=e.split(`
`),r=[],a=Math.max(t-6,0),n=Math.min(t+6,i.length);for(let o=a;o<n;o++){let s=o+1;r.push(`${s===t?">":" "} ${s}: ${i[o]}`)}return r.join(`
`)}var Uc=new Ge;function f_(e){Ze._getMatrix(Uc,Ze.workingColorSpace,e);let t=`mat3( ${Uc.elements.map(i=>i.toFixed(4))} )`;switch(Ze.getTransfer(e)){case ms:return[t,"LinearTransferOETF"];case ot:return[t,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Ic(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(r&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let o=parseInt(n[1]);return i.toUpperCase()+`

`+a+`

`+p_(e.getShaderSource(t),o)}else return a}function m_(e,t){let i=f_(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var g_={[qc]:"Linear",[$c]:"Reinhard",[Yc]:"Cineon",[Kc]:"ACESFilmic",[Zc]:"AgX",[Qc]:"Neutral",[Jc]:"Custom"};function v_(e,t){let i=g_[t];return i===void 0?(ze("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var is=new K;function __(){Ze.getLuminanceCoefficients(is);let e=is.x.toFixed(4),t=is.y.toFixed(4),i=is.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function M_(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ya).join(`
`)}function x_(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function S_(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let n=e.getActiveAttrib(t,a),o=n.name,s=1;n.type===e.FLOAT_MAT2&&(s=2),n.type===e.FLOAT_MAT3&&(s=3),n.type===e.FLOAT_MAT4&&(s=4),i[o]={type:n.type,location:e.getAttribLocation(t,o),locationSize:s}}return i}function Ya(e){return e!==""}function Oc(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function kc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var y_=/^[ \t]*#include +<([\w\d./]+)>/gm;function bl(e){return e.replace(y_,b_)}function b_(e,t){let i=qe[t];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return bl(i)}var T_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fc(e){return e.replace(T_,E_)}function E_(e,t,i,r){let a="";for(let n=parseInt(t);n<parseInt(i);n++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function Bc(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var w_={[rs]:"SHADOWMAP_TYPE_PCF",[$a]:"SHADOWMAP_TYPE_VSM"};function A_(e){return w_[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var R_={[Hr]:"ENVMAP_MODE_REFRACTION"};function C_(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":R_[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var P_={[jc]:"ENVMAP_BLENDING_MULTIPLY",[Gp]:"ENVMAP_BLENDING_MIX",[Hp]:"ENVMAP_BLENDING_ADD"};function L_(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":P_[e.combine]||"ENVMAP_BLENDING_NONE"}function D_(e,t,i,r){let a=e.getContext(),n=i.defines,o=i.vertexShader,s=i.fragmentShader,l=A_(i),h=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=C_(i),d=L_(i),u=M_(i),g=x_(n),v=a.createProgram(),_,p,f=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(_=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g].filter(Ya).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g].filter(Ya).join(`
`),p.length>0&&(p+=`
`)):(_=[Bc(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ya).join(`
`),p=[Bc(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.envMap?"#define "+c:"",i.envMap?"#define "+d:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==or?"#define TONE_MAPPING":"",i.toneMapping!==or?qe.tonemapping_pars_fragment:"",i.toneMapping!==or?v_("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,m_("linearToOutputTexel",i.outputColorSpace),__(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Ya).join(`
`)),o=bl(o),o=Oc(o,i),o=kc(o,i),s=bl(s),s=Oc(s,i),s=kc(s,i),o=Fc(o),s=Fc(s),i.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",i.glslVersion===Vh?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Vh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let E=f+_+o,D=f+p+s,R=Nc(a,a.VERTEX_SHADER,E),T=Nc(a,a.FRAGMENT_SHADER,D);a.attachShader(v,R),a.attachShader(v,T),i.index0AttributeName!==void 0?a.bindAttribLocation(v,0,i.index0AttributeName):i.hasPositionAttribute===!0&&a.bindAttribLocation(v,0,"position"),a.linkProgram(v);function b(N){if(e.debug.checkShaderErrors){let w=a.getProgramInfoLog(v)||"",U=a.getShaderInfoLog(R)||"",O=a.getShaderInfoLog(T)||"",A=w.trim(),F=U.trim(),z=O.trim(),L=!0,X=!0;if(a.getProgramParameter(v,a.LINK_STATUS)===!1)if(L=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,v,R,T);else{let G=Ic(a,R,"vertex"),Y=Ic(a,T,"fragment");Be("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(v,a.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+A+`
`+G+`
`+Y)}else A!==""?ze("WebGLProgram: Program Info Log:",A):(F===""||z==="")&&(X=!1);X&&(N.diagnostics={runnable:L,programLog:A,vertexShader:{log:F,prefix:_},fragmentShader:{log:z,prefix:p}})}a.deleteShader(R),a.deleteShader(T),m=new us(a,v),y=S_(a,v)}let m;this.getUniforms=function(){return m===void 0&&b(this),m};let y;this.getAttributes=function(){return y===void 0&&b(this),y};let I=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=a.getProgramParameter(v,u_)),I},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(v),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=d_++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=T,this}var N_=0,U_=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new I_(e),t.set(e,i)),i}},I_=class{constructor(e){this.id=N_++,this.code=e,this.usedTimes=0}};function O_(e){return e===Vr||e===ds||e===ps}function k_(e,t,i,r,a,n){let o=new Mu,s=new U_,l=new Set,h=[],c=new Map,d=r.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){return l.add(m),m===0?"uv":`uv${m}`}function v(m,y,I,N,w,U){let O=N.fog,A=w.geometry,F=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?N.environment:null,z=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,L=t.get(m.envMap||F,z),X=u[m.type],G=r.precision;m.precision!==null&&(G=r.getMaxPrecision(m.precision),G!==m.precision&&ze("WebGLProgram.getParameters:",m.precision,"not supported, using",G,"instead."));let Y=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,oe=Y!==void 0?Y.length:0,ce=0;A.morphAttributes.position!==void 0&&(ce=1),A.morphAttributes.normal!==void 0&&(ce=2),A.morphAttributes.color!==void 0&&(ce=3);let Z,ee,ue,Ee;if(X){let xe=Gi[X];Z=xe.vertexShader,ee=xe.fragmentShader}else{Z=m.vertexShader,ee=m.fragmentShader;let xe=s.getVertexShaderStage(m),et=s.getFragmentShaderStage(m);s.update(m,xe,et),ue=xe.id,Ee=et.id}let Te=e.getRenderTarget(),ne=e.state.buffers.depth.getReversed(),Ne=w.isInstancedMesh===!0,$e=w.isBatchedMesh===!0,Ce=!!m.map,st=!!m.matcap,jt=!!L,Rt=jt&&L.isPMREMTexture===!0,Ct=!!m.aoMap,Gt=!!m.lightMap,yi=!!m.bumpMap&&m.wireframe===!1,Et=!!m.normalMap,Ht=!!m.displacementMap,hi=!!m.emissiveMap,Qt=!!m.metalnessMap,bi=!!m.roughnessMap,W=m.anisotropy>0,Ti=m.clearcoat>0,lt=m.diffuseRoughness>0,Ot=m.dispersion>0,de=m.retroreflectivity>0,pt=m.iridescence>0,ke=m.sheen>0,He=m.transmission>0,qt=W&&!!m.anisotropyMap,P=Ti&&!!m.clearcoatMap,M=Ti&&!!m.clearcoatNormalMap,q=Ti&&!!m.clearcoatRoughnessMap,re=lt&&!!m.diffuseRoughnessMap,Q=pt&&!!m.iridescenceMap,fe=pt&&!!m.iridescenceThicknessMap,pe=ke&&!!m.sheenColorMap,H=ke&&!!m.sheenRoughnessMap,ae=!!m.specularMap,Me=!!m.specularColorMap,Pe=!!m.specularIntensityMap,k=He&&!!m.transmissionMap,se=He&&!!m.thicknessMap,te=!!m.gradientMap,he=!!m.alphaMap,ye=m.alphaTest>0,_e=!!m.alphaHash,ie=!!m.extensions,Le=or;m.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(Le=e.toneMapping);let Ye=Rt?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,De={shaderID:X,shaderType:m.type,shaderName:m.name,vertexShader:Z,fragmentShader:ee,defines:m.defines,customVertexShaderID:ue,customFragmentShaderID:Ee,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:G,batching:$e,batchingColor:$e&&w._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&w.instanceColor!==null,instancingMorph:Ne&&w.morphTexture!==null,outputColorSpace:Te===null?e.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:Ze.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Ce,matcap:st,envMap:jt,envMapMode:jt&&L.mapping,envMapPMREM:Rt,envMapMaxLod:Rt?Ye.length-1:null,envMapSize:Rt?Ye[0].width:null,aoMap:Ct,lightMap:Gt,bumpMap:yi,normalMap:Et,displacementMap:Ht,emissiveMap:hi,normalMapObjectSpace:Et&&m.normalMapType===Xp,normalMapTangentSpace:Et&&m.normalMapType===Hh,packedNormalMap:Et&&m.normalMapType===Hh&&O_(m.normalMap.format),metalnessMap:Qt,roughnessMap:bi,anisotropy:W,anisotropyMap:qt,clearcoat:Ti,clearcoatMap:P,clearcoatNormalMap:M,clearcoatRoughnessMap:q,diffuseRoughness:lt,diffuseRoughnessMap:re,dispersion:Ot,retroreflection:de,iridescence:pt,iridescenceMap:Q,iridescenceThicknessMap:fe,sheen:ke,sheenColorMap:pe,sheenRoughnessMap:H,specularMap:ae,specularColorMap:Me,specularIntensityMap:Pe,transmission:He,transmissionMap:k,thicknessMap:se,gradientMap:te,opaque:m.transparent===!1&&m.blending===Ka&&m.alphaToCoverage===!1,alphaMap:he,alphaTest:ye,alphaHash:_e,combine:m.combine,mapUv:Ce&&g(m.map.channel),aoMapUv:Ct&&g(m.aoMap.channel),lightMapUv:Gt&&g(m.lightMap.channel),bumpMapUv:yi&&g(m.bumpMap.channel),normalMapUv:Et&&g(m.normalMap.channel),displacementMapUv:Ht&&g(m.displacementMap.channel),emissiveMapUv:hi&&g(m.emissiveMap.channel),metalnessMapUv:Qt&&g(m.metalnessMap.channel),roughnessMapUv:bi&&g(m.roughnessMap.channel),anisotropyMapUv:qt&&g(m.anisotropyMap.channel),clearcoatMapUv:P&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:M&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&g(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&g(m.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:H&&g(m.sheenRoughnessMap.channel),specularMapUv:ae&&g(m.specularMap.channel),specularColorMapUv:Me&&g(m.specularColorMap.channel),specularIntensityMapUv:Pe&&g(m.specularIntensityMap.channel),transmissionMapUv:k&&g(m.transmissionMap.channel),thicknessMapUv:se&&g(m.thicknessMap.channel),alphaMapUv:he&&g(m.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(Et||W),vertexNormals:!!A.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!A.attributes.uv&&(Ce||he),fog:!!O,useFog:m.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||A.attributes.normal===void 0&&Et===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:w.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:ce,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(xe=>xe.texture!==null).length,numClippingPlanes:n.numPlanes,numClipIntersection:n.numIntersection,dithering:m.dithering,shadowMapEnabled:e.shadowMap.enabled&&I.length>0,shadowMapType:e.shadowMap.type,toneMapping:Le,decodeVideoTexture:Ce&&m.map.isVideoTexture===!0&&Ze.getTransfer(m.map.colorSpace)===ot,decodeVideoTextureEmissive:hi&&m.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(m.emissiveMap.colorSpace)===ot,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===pi,flipSided:m.side===Zt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:ie&&m.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&m.extensions.multiDraw===!0||$e)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return De.vertexUv1s=l.has(1),De.vertexUv2s=l.has(2),De.vertexUv3s=l.has(3),l.clear(),De}function _(m){let y=[];if(m.shaderID?y.push(m.shaderID):(y.push(m.customVertexShaderID),y.push(m.customFragmentShaderID)),m.defines!==void 0)for(let I in m.defines)y.push(I),y.push(m.defines[I]);return m.isRawShaderMaterial===!1&&(p(y,m),f(y,m)),y.push(m.customProgramCacheKey),y.join()}function p(m,y){m.push(y.precision),m.push(y.outputColorSpace),m.push(y.envMapMode),m.push(y.envMapPMREM),m.push(y.envMapMaxLod),m.push(y.envMapSize),m.push(y.mapUv),m.push(y.alphaMapUv),m.push(y.lightMapUv),m.push(y.aoMapUv),m.push(y.bumpMapUv),m.push(y.normalMapUv),m.push(y.displacementMapUv),m.push(y.emissiveMapUv),m.push(y.metalnessMapUv),m.push(y.roughnessMapUv),m.push(y.anisotropyMapUv),m.push(y.clearcoatMapUv),m.push(y.clearcoatNormalMapUv),m.push(y.clearcoatRoughnessMapUv),m.push(y.diffuseRoughnessMapUv),m.push(y.iridescenceMapUv),m.push(y.iridescenceThicknessMapUv),m.push(y.sheenColorMapUv),m.push(y.sheenRoughnessMapUv),m.push(y.specularMapUv),m.push(y.specularColorMapUv),m.push(y.specularIntensityMapUv),m.push(y.transmissionMapUv),m.push(y.thicknessMapUv),m.push(y.combine),m.push(y.fogExp2),m.push(y.sizeAttenuation),m.push(y.morphTargetsCount),m.push(y.numSunLights),m.push(y.numDirLights),m.push(y.numPointLights),m.push(y.numSpotLights),m.push(y.numSpotLightMaps),m.push(y.numHemiLights),m.push(y.numRectAreaLights),m.push(y.numSunLightShadows),m.push(y.numDirLightShadows),m.push(y.numPointLightShadows),m.push(y.numSpotLightShadows),m.push(y.numSpotLightShadowsWithMaps),m.push(y.numLightProbeGrids),m.push(y.shadowMapType),m.push(y.toneMapping),m.push(y.numClippingPlanes),m.push(y.numClipIntersection),m.push(y.depthPacking)}function f(m,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function E(m){let y=u[m.type],I;if(y){let N=Gi[y];I=Of.clone(N.uniforms)}else I=m.uniforms;return I}function D(m,y){let I=c.get(y);return I!==void 0?++I.usedTimes:(I=new D_(e,y,m,a),h.push(I),c.set(y,I)),I}function R(m){if(--m.usedTimes===0){let y=h.indexOf(m);h[y]=h[h.length-1],h.pop(),c.delete(m.cacheKey),m.destroy()}}function T(m){s.remove(m)}function b(){s.dispose()}return{getParameters:v,getProgramCacheKey:_,getUniforms:E,acquireProgram:D,releaseProgram:R,releaseShaderCache:T,programs:h,dispose:b}}function F_(){let e=new WeakMap;function t(o){return e.has(o)}function i(o){let s=e.get(o);return s===void 0&&(s={},e.set(o,s)),s}function r(o){e.delete(o)}function a(o,s,l){e.get(o)[s]=l}function n(){e=new WeakMap}return{has:t,get:i,remove:r,update:a,dispose:n}}function B_(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function zc(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Gc(){let e=[],t=0,i=[],r=[],a=[];function n(){t=0,i.length=0,r.length=0,a.length=0}function o(u){let g=0;return u.isInstancedMesh&&(g+=2),u.isSkinnedMesh&&(g+=1),g}function s(u,g,v,_,p,f){let E=e[t];return E===void 0?(E={id:u.id,object:u,geometry:g,material:v,materialVariant:o(u),groupOrder:_,renderOrder:u.renderOrder,z:p,group:f},e[t]=E):(E.id=u.id,E.object=u,E.geometry=g,E.material=v,E.materialVariant=o(u),E.groupOrder=_,E.renderOrder=u.renderOrder,E.z=p,E.group=f),t++,E}function l(u,g,v,_,p,f,E){E.reversedDepth===!0&&(p=-p);let D=s(u,g,v,_,p,f);v.transmission>0?r.push(D):v.transparent===!0?a.push(D):i.push(D)}function h(u,g,v,_,p,f){let E=s(u,g,v,_,p,f);v.transmission>0?r.unshift(E):v.transparent===!0?a.unshift(E):i.unshift(E)}function c(u,g){i.length>1&&i.sort(u||B_),r.length>1&&r.sort(g||zc),a.length>1&&a.sort(g||zc)}function d(){for(let u=t,g=e.length;u<g;u++){let v=e[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:i,transmissive:r,transparent:a,init:n,push:l,unshift:h,finish:d,sort:c}}function z_(){let e=new WeakMap;function t(r,a){let n=e.get(r),o;return n===void 0?(o=new Gc,e.set(r,[o])):a>=n.length?(o=new Gc,n.push(o)):o=n[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}function G_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new K,color:new Ue};break;case"SpotLight":i={position:new K,direction:new K,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new K,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":i={direction:new K,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":i={color:new Ue,position:new K,halfWidth:new K,halfHeight:new K};break}return e[t.id]=i,i}}}function H_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}var V_=0;function W_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function X_(e){let t=new G_,i=H_(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},a=new K,n=new dt,o=new dt;function s(h){let c=0,d=0,u=0,g=0,v=0,_=0,p=0,f=0,E=0,D=0,R=0,T=0,b=0,m=0,y=0,I=0;h.sort(W_);for(let w=0,U=h.length;w<U;w++){let O=h[w],A=O.color,F=O.intensity,z=O.distance,L=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Vr?L=O.shadow.map.texture:L=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)c+=A.r*F,d+=A.g*F,u+=A.b*F;else if(O.isSunLight){let X=t.get(O);if(X.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let G=O.shadow,Y=i.get(O);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),r.sunShadow[v]=Y,r.sunShadowMap[v]=L;let oe=G.getViewportCount();for(let ce=0;ce<oe;ce++)r.sunShadowMatrix[_+ce]=G.getMatrix(ce),r.sunShadowCascade[_+ce]=G._cascadeData[ce];_+=oe,v++}r.sun[g]=X,g++}else if(O.isDirectionalLight){let X=t.get(O);if(X.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let G=O.shadow,Y=i.get(O);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,r.directionalShadow[p]=Y,r.directionalShadowMap[p]=L,r.directionalShadowMatrix[p]=O.shadow.matrix,T++}r.directional[p]=X,p++}else if(O.isSpotLight){let X=t.get(O);X.position.setFromMatrixPosition(O.matrixWorld),X.color.copy(A).multiplyScalar(F),X.distance=z,X.coneCos=Math.cos(O.angle),X.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),X.decay=O.decay,r.spot[E]=X;let G=O.shadow;if(O.map&&(r.spotLightMap[y]=O.map,y++,G.updateMatrices(O),O.castShadow&&I++),r.spotLightMatrix[E]=G.matrix,O.castShadow){let Y=i.get(O);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,r.spotShadow[E]=Y,r.spotShadowMap[E]=L,m++}E++}else if(O.isRectAreaLight){let X=t.get(O);X.color.copy(A).multiplyScalar(F),X.halfWidth.set(O.width*.5,0,0),X.halfHeight.set(0,O.height*.5,0),r.rectArea[D]=X,D++}else if(O.isPointLight){let X=t.get(O);if(X.color.copy(O.color).multiplyScalar(O.intensity),X.distance=O.distance,X.decay=O.decay,O.castShadow){let G=O.shadow,Y=i.get(O);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,Y.shadowCameraNear=G.camera.near,Y.shadowCameraFar=G.camera.far,r.pointShadow[f]=Y,r.pointShadowMap[f]=L,r.pointShadowMatrix[f]=O.shadow.matrix,b++}r.point[f]=X,f++}else if(O.isHemisphereLight){let X=t.get(O);X.skyColor.copy(O.color).multiplyScalar(F),X.groundColor.copy(O.groundColor).multiplyScalar(F),r.hemi[R]=X,R++}}D>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ve.LTC_FLOAT_1,r.rectAreaLTC2=ve.LTC_FLOAT_2):(r.rectAreaLTC1=ve.LTC_HALF_1,r.rectAreaLTC2=ve.LTC_HALF_2)),r.ambient[0]=c,r.ambient[1]=d,r.ambient[2]=u;let N=r.hash;(N.sunLength!==g||N.directionalLength!==p||N.pointLength!==f||N.spotLength!==E||N.rectAreaLength!==D||N.hemiLength!==R||N.numSunShadows!==v||N.numDirectionalShadows!==T||N.numPointShadows!==b||N.numSpotShadows!==m||N.numSpotMaps!==y)&&(r.sun.length=g,r.directional.length=p,r.spot.length=E,r.rectArea.length=D,r.point.length=f,r.hemi.length=R,r.sunShadow.length=v,r.sunShadowMap.length=v,r.sunShadowMatrix.length=_,r.sunShadowCascade.length=_,r.directionalShadow.length=T,r.directionalShadowMap.length=T,r.directionalShadowMatrix.length=T,r.pointShadow.length=b,r.pointShadowMap.length=b,r.pointShadowMatrix.length=b,r.spotShadow.length=m,r.spotShadowMap.length=m,r.spotLightMatrix.length=m+y-I,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=I,N.sunLength=g,N.directionalLength=p,N.pointLength=f,N.spotLength=E,N.rectAreaLength=D,N.hemiLength=R,N.numSunShadows=v,N.numDirectionalShadows=T,N.numPointShadows=b,N.numSpotShadows=m,N.numSpotMaps=y,r.version=V_++)}function l(h,c){let d=0,u=0,g=0,v=0,_=0,p=0,f=c.matrixWorldInverse;for(let E=0,D=h.length;E<D;E++){let R=h[E];if(R.isSunLight){let T=r.sun[d];T.direction.setFromMatrixPosition(R.matrixWorld),T.direction.transformDirection(f),d++}else if(R.isDirectionalLight){let T=r.directional[u];T.direction.setFromMatrixPosition(R.matrixWorld),a.setFromMatrixPosition(R.target.matrixWorld),T.direction.sub(a),T.direction.transformDirection(f),u++}else if(R.isSpotLight){let T=r.spot[v];T.position.setFromMatrixPosition(R.matrixWorld),T.position.applyMatrix4(f),T.direction.setFromMatrixPosition(R.matrixWorld),a.setFromMatrixPosition(R.target.matrixWorld),T.direction.sub(a),T.direction.transformDirection(f),v++}else if(R.isRectAreaLight){let T=r.rectArea[_];T.position.setFromMatrixPosition(R.matrixWorld),T.position.applyMatrix4(f),o.identity(),n.copy(R.matrixWorld),n.premultiply(f),o.extractRotation(n),T.halfWidth.set(R.width*.5,0,0),T.halfHeight.set(0,R.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),_++}else if(R.isPointLight){let T=r.point[g];T.position.setFromMatrixPosition(R.matrixWorld),T.position.applyMatrix4(f),g++}else if(R.isHemisphereLight){let T=r.hemi[p];T.direction.setFromMatrixPosition(R.matrixWorld),T.direction.transformDirection(f),p++}}}return{setup:s,setupView:l,state:r}}function Hc(e){let t=new X_(e),i=[],r=[],a=[];function n(d){c.camera=d,i.length=0,r.length=0,a.length=0}function o(d){d.isLightProbeGrid?a.push(d):i.push(d)}function s(d){r.push(d)}function l(){t.setup(i),a.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function h(d){t.setupView(i,d)}let c={lightsArray:i,shadowsArray:r,lightProbeGridArray:a,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:n,state:c,setupLights:l,setupLightsView:h,pushLight:o,pushShadow:s}}function j_(e){let t=new WeakMap;function i(a,n=0){let o=t.get(a),s;return o===void 0?(s=new Hc(e),t.set(a,[s])):n>=o.length?(s=new Hc(e),o.push(s)):s=o[n],s}function r(){t=new WeakMap}return{get:i,dispose:r}}var q_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Y_=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],K_=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],Vc=new dt,qa=new K,No=new K;function J_(e,t,i){let r=new _s,a=new Qe,n=new Qe,o=new yt,s=new zf,l=new Gf,h={},c=i.maxTextureSize,d={[Gr]:Zt,[Zt]:Gr,[pi]:pi},u=new Bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qe},radius:{value:4}},vertexShader:q_,fragmentShader:$_}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let v=new Si;v.setAttribute("position",new xi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Wt(v,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rs;let f=this.type;this.render=function(b,m,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===yp&&(ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=rs);let I=e.getRenderTarget(),N=e.getActiveCubeFace(),w=e.getActiveMipmapLevel(),U=e.state;U.setBlending(_a),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let O=f!==this.type;O&&m.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(F=>F.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,F=b.length;A<F;A++){let z=b[A],L=z.shadow;if(L===void 0){ze("WebGLShadowMap:",z,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;a.copy(L.mapSize);let X=L.getFrameExtents();a.multiply(X),n.copy(L.mapSize),(a.x>c||a.y>c)&&(a.x>c&&(n.x=Math.floor(c/X.x),a.x=n.x*X.x,L.mapSize.x=n.x),a.y>c&&(n.y=Math.floor(c/X.y),a.y=n.y*X.y,L.mapSize.y=n.y));let G=e.state.buffers.depth.getReversed();if(L.camera._reversedDepth=G,L.map===null||O===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===$a){if(z.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new Vi(a.x,a.y,{format:Vr,type:Xi,minFilter:si,magFilter:si,generateMipmaps:!1}),L.map.texture.name=z.name+".shadowMap",L.map.depthTexture=new Ta(a.x,a.y,Mi),L.map.depthTexture.name=z.name+".shadowMapDepth",L.map.depthTexture.format=hr,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=St,L.map.depthTexture.magFilter=St}else z.isPointLight?(L.map=new Bl(a.x),L.map.depthTexture=new Pu(a.x,Wi)):(L.map=new Vi(a.x,a.y),L.map.depthTexture=new Ta(a.x,a.y,Wi)),L.map.depthTexture.name=z.name+".shadowMap",L.map.depthTexture.format=hr,this.type===rs?(L.map.depthTexture.compareFunction=G?lu:ou,L.map.depthTexture.minFilter=si,L.map.depthTexture.magFilter=si):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=St,L.map.depthTexture.magFilter=St);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==a.x||L.map.height!==a.y)&&L.map.setSize(a.x,a.y);let Y=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();z.isPointLight!==!0&&L.updateMatrices(z,y);let oe=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:y.layers;for(let ce=0;ce<Y;ce++){let Z=L.getCamera(ce);if(z.isPointLight){let ee=L.camera,ue=L.matrix,Ee=z.distance||ee.far;Ee!==ee.far&&(ee.far=Ee,ee.updateProjectionMatrix()),qa.setFromMatrixPosition(z.matrixWorld),ee.position.copy(qa),No.copy(ee.position),No.add(Y_[ce]),ee.up.copy(K_[ce]),ee.lookAt(No),ee.updateMatrixWorld(),ue.makeTranslation(-qa.x,-qa.y,-qa.z),Vc.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),L._frustum.setFromProjectionMatrix(Vc,ee.coordinateSystem,ee.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)e.setRenderTarget(L.map,ce),e.clear();else{ce===0&&(e.setRenderTarget(L.map),e.clear());let ee=L.getViewport(ce);o.set(n.x*ee.x,n.y*ee.y,n.x*ee.z,n.y*ee.w),U.viewport(o)}r=L.getFrustum(ce),R(m,y,Z,z,oe,this.type)}L.isPointLightShadow!==!0&&this.type===$a&&E(L,y),L.needsUpdate=!1}f=this.type,p.needsUpdate=!1,e.setRenderTarget(I,N,w)};function E(b,m){let y=t.update(_);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,g.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),b.mapPass===null?b.mapPass=new Vi(a.x,a.y,{format:Vr,type:Xi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,e.setRenderTarget(b.mapPass),e.clear(),e.renderBufferDirect(m,null,y,u,_,null),g.uniforms.shadow_pass.value=b.mapPass.texture,g.uniforms.resolution.value.set(b.map.width,b.map.height),g.uniforms.radius.value=b.radius,e.setRenderTarget(b.map),e.clear(),e.renderBufferDirect(m,null,y,g,_,null)}function D(b,m,y,I){let N=null,w=y.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(w!==void 0)N=w;else if(N=y.isPointLight===!0?l:s,e.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let U=N.uuid,O=m.uuid,A=h[U];A===void 0&&(A={},h[U]=A);let F=A[O];F===void 0&&(F=N.clone(),A[O]=F,m.addEventListener("dispose",T)),N=F}if(N.visible=m.visible,N.wireframe=m.wireframe,I===$a?N.side=m.shadowSide!==null?m.shadowSide:m.side:N.side=m.shadowSide!==null?m.shadowSide:d[m.side],N.alphaMap=m.alphaMap,N.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,N.map=m.map,N.clipShadows=m.clipShadows,N.clippingPlanes=m.clippingPlanes,N.clipIntersection=m.clipIntersection,N.displacementMap=m.displacementMap,N.displacementScale=m.displacementScale,N.displacementBias=m.displacementBias,N.wireframeLinewidth=m.wireframeLinewidth,N.linewidth=m.linewidth,y.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let U=e.properties.get(N);U.light=y}return N}function R(b,m,y,I,N,w){if(b.visible===!1)return;if(b.layers.test(N)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&w===$a)&&(!b.frustumCulled||b.intersectsFrustum(r))){b.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,b.matrixWorld);let O=t.update(b),A=b.material;if(Array.isArray(A)){let F=O.groups;for(let z=0,L=F.length;z<L;z++){let X=F[z],G=A[X.materialIndex];if(G&&G.visible){let Y=D(b,G,I,w);b.onBeforeShadow(e,b,m,y,O,Y,X),e.renderBufferDirect(y,null,O,Y,b,X),b.onAfterShadow(e,b,m,y,O,Y,X)}}}else if(A.visible){let F=D(b,A,I,w);b.onBeforeShadow(e,b,m,y,O,F,null),e.renderBufferDirect(y,null,O,F,b,null),b.onAfterShadow(e,b,m,y,O,F,null)}}let U=b.children;for(let O=0,A=U.length;O<A;O++)R(U[O],m,y,I,N,w)}function T(b){b.target.removeEventListener("dispose",T);for(let m in h){let y=h[m],I=b.target.uuid;I in y&&(y[I].dispose(),delete y[I])}}}function Z_(e,t){function i(){let k=!1,se=new yt,te=null,he=new yt(0,0,0,0);return{setMask:function(ye){te!==ye&&!k&&(e.colorMask(ye,ye,ye,ye),te=ye)},setLocked:function(ye){k=ye},setClear:function(ye,_e,ie,Le,Ye){Ye===!0&&(ye*=Le,_e*=Le,ie*=Le),se.set(ye,_e,ie,Le),he.equals(se)===!1&&(e.clearColor(ye,_e,ie,Le),he.copy(se))},reset:function(){k=!1,te=null,he.set(-1,0,0,0)}}}function r(){let k=!1,se=!1,te=null,he=null,ye=null;return{setReversed:function(_e){if(se!==_e){let ie=t.get("EXT_clip_control");_e?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT),se=_e;let Le=ye;ye=null,this.setClear(Le)}},getReversed:function(){return se},setTest:function(_e){_e?ne(e.DEPTH_TEST):Ne(e.DEPTH_TEST)},setMask:function(_e){te!==_e&&!k&&(e.depthMask(_e),te=_e)},setFunc:function(_e){if(se&&(_e=nf[_e]),he!==_e){switch(_e){case Uo:e.depthFunc(e.NEVER);break;case Io:e.depthFunc(e.ALWAYS);break;case Oo:e.depthFunc(e.LESS);break;case Ja:e.depthFunc(e.LEQUAL);break;case ko:e.depthFunc(e.EQUAL);break;case Fo:e.depthFunc(e.GEQUAL);break;case Bo:e.depthFunc(e.GREATER);break;case zo:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}he=_e}},setLocked:function(_e){k=_e},setClear:function(_e){ye!==_e&&(ye=_e,se&&(_e=1-_e),e.clearDepth(_e))},reset:function(){k=!1,te=null,he=null,ye=null,se=!1}}}function a(){let k=!1,se=null,te=null,he=null,ye=null,_e=null,ie=null,Le=null,Ye=null;return{setTest:function(De){k||(De?ne(e.STENCIL_TEST):Ne(e.STENCIL_TEST))},setMask:function(De){se!==De&&!k&&(e.stencilMask(De),se=De)},setFunc:function(De,xe,et){(te!==De||he!==xe||ye!==et)&&(e.stencilFunc(De,xe,et),te=De,he=xe,ye=et)},setOp:function(De,xe,et){(_e!==De||ie!==xe||Le!==et)&&(e.stencilOp(De,xe,et),_e=De,ie=xe,Le=et)},setLocked:function(De){k=De},setClear:function(De){Ye!==De&&(e.clearStencil(De),Ye=De)},reset:function(){k=!1,se=null,te=null,he=null,ye=null,_e=null,ie=null,Le=null,Ye=null}}}let n=new i,o=new r,s=new a,l={},h=new WeakMap,c={},d={},u={},g=new WeakMap,v=[],_=null,p=!1,f=null,E=null,D=null,R=null,T=null,b=null,m=null,y=new Ue(0,0,0),I=0,N=!1,w=null,U=null,O=null,A=null,F=null,z=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,X=0,G=e.getParameter(e.VERSION);G.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(G)[1]),L=X>=1):G.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),L=X>=2);let Y=null,oe={},ce=e.getParameter(e.SCISSOR_BOX),Z=e.getParameter(e.VIEWPORT),ee=new yt().fromArray(ce),ue=new yt().fromArray(Z);function Ee(k,se,te,he){let ye=new Uint8Array(4),_e=e.createTexture();e.bindTexture(k,_e),e.texParameteri(k,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(k,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let ie=0;ie<te;ie++)k===e.TEXTURE_3D||k===e.TEXTURE_2D_ARRAY?e.texImage3D(se,0,e.RGBA,1,1,he,0,e.RGBA,e.UNSIGNED_BYTE,ye):e.texImage2D(se+ie,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ye);return _e}let Te={};Te[e.TEXTURE_2D]=Ee(e.TEXTURE_2D,e.TEXTURE_2D,1),Te[e.TEXTURE_CUBE_MAP]=Ee(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[e.TEXTURE_2D_ARRAY]=Ee(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Te[e.TEXTURE_3D]=Ee(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ne(e.DEPTH_TEST),o.setFunc(Ja),Et(!1),Ht(Nh),ne(e.CULL_FACE),Gt(_a);function ne(k){c[k]!==!0&&(e.enable(k),c[k]=!0)}function Ne(k){c[k]!==!1&&(e.disable(k),c[k]=!1)}function $e(k,se){return k===e.FRAMEBUFFER?u[e.DRAW_FRAMEBUFFER]===se&&u[e.READ_FRAMEBUFFER]===se?!1:(e.bindFramebuffer(e.FRAMEBUFFER,se),u[e.DRAW_FRAMEBUFFER]=se,u[e.READ_FRAMEBUFFER]=se,!0):u[k]===se?!1:(e.bindFramebuffer(k,se),u[k]=se,!0)}function Ce(k){return k===e.FRAMEBUFFER&&(k=e.DRAW_FRAMEBUFFER),u[k]||null}function st(k,se){let te=v,he=!1;if(k){te=g.get(se),te===void 0&&(te=[],g.set(se,te));let ye=k.textures;if(te.length!==ye.length||te[0]!==e.COLOR_ATTACHMENT0){for(let _e=0,ie=ye.length;_e<ie;_e++)te[_e]=e.COLOR_ATTACHMENT0+_e;te.length=ye.length,he=!0}}else te[0]!==e.BACK&&(te[0]=e.BACK,he=!0);he&&e.drawBuffers(te)}function jt(k){return _!==k?(e.useProgram(k),_=k,!0):!1}let Rt={[fa]:e.FUNC_ADD,[Tp]:e.FUNC_SUBTRACT,[Ep]:e.FUNC_REVERSE_SUBTRACT};Rt[wp]=e.MIN,Rt[Ap]=e.MAX;let Ct={[Rp]:e.ZERO,[Cp]:e.ONE,[Pp]:e.SRC_COLOR,[Wc]:e.SRC_ALPHA,[Op]:e.SRC_ALPHA_SATURATE,[Up]:e.DST_COLOR,[Dp]:e.DST_ALPHA,[Lp]:e.ONE_MINUS_SRC_COLOR,[Xc]:e.ONE_MINUS_SRC_ALPHA,[Ip]:e.ONE_MINUS_DST_COLOR,[Np]:e.ONE_MINUS_DST_ALPHA,[kp]:e.CONSTANT_COLOR,[Fp]:e.ONE_MINUS_CONSTANT_COLOR,[Bp]:e.CONSTANT_ALPHA,[zp]:e.ONE_MINUS_CONSTANT_ALPHA};function Gt(k,se,te,he,ye,_e,ie,Le,Ye,De){if(k===_a){p===!0&&(Ne(e.BLEND),p=!1);return}if(p===!1&&(ne(e.BLEND),p=!0),k!==bp){if(k!==f||De!==N){if((E!==fa||T!==fa)&&(e.blendEquation(e.FUNC_ADD),E=fa,T=fa),De)switch(k){case Ka:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Uh:e.blendFunc(e.ONE,e.ONE);break;case Ih:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Oh:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Be("WebGLState: Invalid blending: ",k);break}else switch(k){case Ka:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Uh:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Ih:Be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Oh:Be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Be("WebGLState: Invalid blending: ",k);break}D=null,R=null,b=null,m=null,y.set(0,0,0),I=0,f=k,N=De}return}ye=ye||se,_e=_e||te,ie=ie||he,(se!==E||ye!==T)&&(e.blendEquationSeparate(Rt[se],Rt[ye]),E=se,T=ye),(te!==D||he!==R||_e!==b||ie!==m)&&(e.blendFuncSeparate(Ct[te],Ct[he],Ct[_e],Ct[ie]),D=te,R=he,b=_e,m=ie),(Le.equals(y)===!1||Ye!==I)&&(e.blendColor(Le.r,Le.g,Le.b,Ye),y.copy(Le),I=Ye),f=k,N=!1}function yi(k,se){k.side===pi?Ne(e.CULL_FACE):ne(e.CULL_FACE);let te=k.side===Zt;se&&(te=!te),Et(te),k.blending===Ka&&k.transparent===!1?Gt(_a):Gt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),n.setMask(k.colorWrite);let he=k.stencilWrite;s.setTest(he),he&&(s.setMask(k.stencilWriteMask),s.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),s.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Qt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ne(e.SAMPLE_ALPHA_TO_COVERAGE):Ne(e.SAMPLE_ALPHA_TO_COVERAGE)}function Et(k){w!==k&&(k?e.frontFace(e.CW):e.frontFace(e.CCW),w=k)}function Ht(k){k!==xp?(ne(e.CULL_FACE),k!==U&&(k===Nh?e.cullFace(e.BACK):k===Sp?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Ne(e.CULL_FACE),U=k}function hi(k){k!==O&&(L&&e.lineWidth(k),O=k)}function Qt(k,se,te){k?(ne(e.POLYGON_OFFSET_FILL),(A!==se||F!==te)&&(A=se,F=te,o.getReversed()&&(se=-se,te=-te),e.polygonOffset(se,te))):Ne(e.POLYGON_OFFSET_FILL)}function bi(k){k?ne(e.SCISSOR_TEST):Ne(e.SCISSOR_TEST)}function W(k){k===void 0&&(k=e.TEXTURE0+z-1),Y!==k&&(e.activeTexture(k),Y=k)}function Ti(k,se,te){te===void 0&&(Y===null?te=e.TEXTURE0+z-1:te=Y);let he=oe[te];he===void 0&&(he={type:void 0,texture:void 0},oe[te]=he),(he.type!==k||he.texture!==se)&&(Y!==te&&(e.activeTexture(te),Y=te),e.bindTexture(k,se||Te[k]),he.type=k,he.texture=se)}function lt(){let k=oe[Y];k!==void 0&&k.type!==void 0&&(e.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Ot(){try{e.compressedTexImage2D(...arguments)}catch(k){Be("WebGLState:",k)}}function de(){try{e.compressedTexImage3D(...arguments)}catch(k){Be("WebGLState:",k)}}function pt(){try{e.texSubImage2D(...arguments)}catch(k){Be("WebGLState:",k)}}function ke(){try{e.texSubImage3D(...arguments)}catch(k){Be("WebGLState:",k)}}function He(){try{e.compressedTexSubImage2D(...arguments)}catch(k){Be("WebGLState:",k)}}function qt(){try{e.compressedTexSubImage3D(...arguments)}catch(k){Be("WebGLState:",k)}}function P(){try{e.texStorage2D(...arguments)}catch(k){Be("WebGLState:",k)}}function M(){try{e.texStorage3D(...arguments)}catch(k){Be("WebGLState:",k)}}function q(){try{e.texImage2D(...arguments)}catch(k){Be("WebGLState:",k)}}function re(){try{e.texImage3D(...arguments)}catch(k){Be("WebGLState:",k)}}function Q(k){return d[k]!==void 0?d[k]:e.getParameter(k)}function fe(k,se){d[k]!==se&&(e.pixelStorei(k,se),d[k]=se)}function pe(k){ee.equals(k)===!1&&(e.scissor(k.x,k.y,k.z,k.w),ee.copy(k))}function H(k){ue.equals(k)===!1&&(e.viewport(k.x,k.y,k.z,k.w),ue.copy(k))}function ae(k,se){let te=h.get(se);te===void 0&&(te=new WeakMap,h.set(se,te));let he=te.get(k);he===void 0&&(he=e.getUniformBlockIndex(se,k.name),e.uniformBlockBinding(se,he,he),te.set(k,he))}function Me(k,se,te){let he=h.get(se).get(k);l[he]!==te&&(e.bindBufferBase(e.UNIFORM_BUFFER,he,te),l[he]=te)}function Pe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),c={},d={},Y=null,oe={},u={},l={},g=new WeakMap,v=[],_=null,p=!1,f=null,E=null,D=null,R=null,T=null,b=null,m=null,y=new Ue(0,0,0),I=0,N=!1,w=null,U=null,O=null,A=null,F=null,ee.set(0,0,e.canvas.width,e.canvas.height),ue.set(0,0,e.canvas.width,e.canvas.height),n.reset(),o.reset(),s.reset()}return{buffers:{color:n,depth:o,stencil:s},enable:ne,disable:Ne,bindFramebuffer:$e,getBoundFramebuffer:Ce,drawBuffers:st,useProgram:jt,setBlending:Gt,setMaterial:yi,setFlipSided:Et,setCullFace:Ht,setLineWidth:hi,setPolygonOffset:Qt,setScissorTest:bi,activeTexture:W,bindTexture:Ti,unbindTexture:lt,compressedTexImage2D:Ot,compressedTexImage3D:de,texImage2D:q,texImage3D:re,pixelStorei:fe,getParameter:Q,updateUBOMapping:ae,uniformBlockBinding:Me,texStorage2D:P,texStorage3D:M,texSubImage2D:pt,texSubImage3D:ke,compressedTexSubImage2D:He,compressedTexSubImage3D:qt,scissor:pe,viewport:H,reset:Pe}}function Q_(e,t,i,r,a,n,o){let s=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Qe,c=new WeakMap,d=new Set,u,g=new WeakMap,v=new Set,_=new FinalizationRegistry(P=>v.delete(P)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(P,M){return p?new OffscreenCanvas(P,M):vs("canvas")}function E(P,M,q){let re=1,Q=qt(P);if((Q.width>q||Q.height>q)&&(re=q/Math.max(Q.width,Q.height)),re<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let fe=Math.floor(re*Q.width),pe=Math.floor(re*Q.height);u===void 0&&(u=f(fe,pe));let H=M?f(fe,pe):u;return H.width=fe,H.height=pe,H.getContext("2d").drawImage(P,0,0,fe,pe),ze("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+fe+"x"+pe+")."),H}else return"data"in P&&ze("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),P;return P}function D(P){return P.type===Mi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function R(P){e.generateMipmap(P)}function T(P){return P.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?e.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function b(P,M,q,re,Q,fe=!1){if(P!==null){if(e[P]!==void 0)return e[P];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let pe;re&&(pe=t.get("EXT_texture_norm16"),pe||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let H=M;if(M===e.RED&&(q===e.FLOAT&&(H=e.R32F),q===e.HALF_FLOAT&&(H=e.R16F),q===e.UNSIGNED_BYTE&&(H=e.R8),q===e.UNSIGNED_SHORT&&pe&&(H=pe.R16_EXT),q===e.SHORT&&pe&&(H=pe.R16_SNORM_EXT)),M===e.RED_INTEGER&&(q===e.UNSIGNED_BYTE&&(H=e.R8UI),q===e.UNSIGNED_SHORT&&(H=e.R16UI),q===e.UNSIGNED_INT&&(H=e.R32UI),q===e.BYTE&&(H=e.R8I),q===e.SHORT&&(H=e.R16I),q===e.INT&&(H=e.R32I)),M===e.RG&&(q===e.FLOAT&&(H=e.RG32F),q===e.HALF_FLOAT&&(H=e.RG16F),q===e.UNSIGNED_BYTE&&(H=e.RG8),q===e.UNSIGNED_SHORT&&pe&&(H=pe.RG16_EXT),q===e.SHORT&&pe&&(H=pe.RG16_SNORM_EXT)),M===e.RG_INTEGER&&(q===e.UNSIGNED_BYTE&&(H=e.RG8UI),q===e.UNSIGNED_SHORT&&(H=e.RG16UI),q===e.UNSIGNED_INT&&(H=e.RG32UI),q===e.BYTE&&(H=e.RG8I),q===e.SHORT&&(H=e.RG16I),q===e.INT&&(H=e.RG32I)),M===e.RGB_INTEGER&&(q===e.UNSIGNED_BYTE&&(H=e.RGB8UI),q===e.UNSIGNED_SHORT&&(H=e.RGB16UI),q===e.UNSIGNED_INT&&(H=e.RGB32UI),q===e.BYTE&&(H=e.RGB8I),q===e.SHORT&&(H=e.RGB16I),q===e.INT&&(H=e.RGB32I)),M===e.RGBA_INTEGER&&(q===e.UNSIGNED_BYTE&&(H=e.RGBA8UI),q===e.UNSIGNED_SHORT&&(H=e.RGBA16UI),q===e.UNSIGNED_INT&&(H=e.RGBA32UI),q===e.BYTE&&(H=e.RGBA8I),q===e.SHORT&&(H=e.RGBA16I),q===e.INT&&(H=e.RGBA32I)),M===e.RGB&&(q===e.UNSIGNED_SHORT&&pe&&(H=pe.RGB16_EXT),q===e.SHORT&&pe&&(H=pe.RGB16_SNORM_EXT),q===e.UNSIGNED_INT_5_9_9_9_REV&&(H=e.RGB9_E5),q===e.UNSIGNED_INT_10F_11F_11F_REV&&(H=e.R11F_G11F_B10F)),M===e.RGBA){let ae=fe?ms:Ze.getTransfer(Q);q===e.FLOAT&&(H=e.RGBA32F),q===e.HALF_FLOAT&&(H=e.RGBA16F),q===e.UNSIGNED_BYTE&&(H=ae===ot?e.SRGB8_ALPHA8:e.RGBA8),q===e.UNSIGNED_SHORT&&pe&&(H=pe.RGBA16_EXT),q===e.SHORT&&pe&&(H=pe.RGBA16_SNORM_EXT),q===e.UNSIGNED_SHORT_4_4_4_4&&(H=e.RGBA4),q===e.UNSIGNED_SHORT_5_5_5_1&&(H=e.RGB5_A1)}return(H===e.R16F||H===e.R32F||H===e.RG16F||H===e.RG32F||H===e.RGBA16F||H===e.RGBA32F)&&t.get("EXT_color_buffer_float"),H}function m(P,M){let q;return P?M===null||M===Wi||M===Sa?q=e.DEPTH24_STENCIL8:M===Mi?q=e.DEPTH32F_STENCIL8:M===Za&&(q=e.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Wi||M===Sa?q=e.DEPTH_COMPONENT24:M===Mi?q=e.DEPTH_COMPONENT32F:M===Za&&(q=e.DEPTH_COMPONENT16),q}function y(P,M){return D(P)===!0||P.isFramebufferTexture&&P.minFilter!==St&&P.minFilter!==si?Math.log2(Math.max(M.width,M.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?M.mipmaps.length:1}function I(P){let M=new WeakRef(P);r.get(P).__ref=M,v.add(M),_.register(P,M,M)}function N(P){let M=r.get(P).__ref;M!==void 0&&(v.delete(M),_.unregister(M))}function w(P){O(P.target)}function U(P){A(P.target)}function O(P){P.removeEventListener("dispose",w),N(P),z(P),P.isVideoTexture&&c.delete(P),P.isHTMLTexture&&d.delete(P)}function A(P){P.removeEventListener("dispose",U),N(P),X(P)}function F(){for(let P of v){let M=P.deref();M!==void 0&&(M.isRenderTarget===!0?A(M):O(M))}v.clear(),d.clear()}function z(P){let M=r.get(P);if(M.__webglInit===void 0)return;let q=P.source,re=g.get(q);if(re){let Q=re[M.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&L(P),Object.keys(re).length===0&&g.delete(q)}r.remove(P)}function L(P){let M=r.get(P);e.deleteTexture(M.__webglTexture);let q=P.source,re=g.get(q);delete re[M.__cacheKey],o.memory.textures--}function X(P){let M=r.get(P);M.__depthDisposeCallback&&M.__depthDisposeCallback();let q=P.depthTexture;if(q&&q.renderTarget===P&&O(q),P.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(M.__webglFramebuffer[Q]))for(let fe=0;fe<M.__webglFramebuffer[Q].length;fe++)e.deleteFramebuffer(M.__webglFramebuffer[Q][fe]);else e.deleteFramebuffer(M.__webglFramebuffer[Q]);M.__webglDepthbuffer&&e.deleteRenderbuffer(M.__webglDepthbuffer[Q])}else{if(Array.isArray(M.__webglFramebuffer))for(let Q=0;Q<M.__webglFramebuffer.length;Q++)e.deleteFramebuffer(M.__webglFramebuffer[Q]);else e.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&e.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&e.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Q=0;Q<M.__webglColorRenderbuffer.length;Q++)M.__webglColorRenderbuffer[Q]&&e.deleteRenderbuffer(M.__webglColorRenderbuffer[Q]);M.__webglDepthRenderbuffer&&e.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let re=P.textures;for(let Q=0,fe=re.length;Q<fe;Q++){let pe=r.get(re[Q]);pe.__webglTexture&&(e.deleteTexture(pe.__webglTexture),o.memory.textures--),r.remove(re[Q])}r.remove(P)}let G=0;function Y(){G=0}function oe(){return G}function ce(P){G=P}function Z(){let P=G;return P>=a.maxTextures&&ze("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+a.maxTextures),G+=1,P}function ee(P){let M=[];return M.push(P.wrapS),M.push(P.wrapT),M.push(P.wrapR||0),M.push(P.magFilter),M.push(P.minFilter),M.push(P.anisotropy),M.push(P.internalFormat),M.push(P.format),M.push(P.type),M.push(P.generateMipmaps),M.push(P.mipmapsAutoUpdate),M.push(P.premultiplyAlpha),M.push(P.flipY),M.push(P.unpackAlignment),M.push(P.colorSpace),M.join()}function ue(P,M){let q=r.get(P);if(P.isVideoTexture&&ke(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&q.__version!==P.version){let re=P.image;if(re===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{Gt(q,P,M);return}}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,q.__webglTexture,e.TEXTURE0+M)}function Ee(P,M){let q=r.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){Gt(q,P,M);return}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(e.TEXTURE_2D_ARRAY,q.__webglTexture,e.TEXTURE0+M)}function Te(P,M){let q=r.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){Gt(q,P,M);return}i.bindTexture(e.TEXTURE_3D,q.__webglTexture,e.TEXTURE0+M)}function ne(P,M){let q=r.get(P);if(P.version>0&&q.__version!==P.version){yi(q,P,M);return}i.bindTexture(e.TEXTURE_CUBE_MAP,q.__webglTexture,e.TEXTURE0+M)}let Ne={[Go]:e.REPEAT,[nr]:e.CLAMP_TO_EDGE,[Ho]:e.MIRRORED_REPEAT},$e={[St]:e.NEAREST,[ao]:e.NEAREST_MIPMAP_NEAREST,[kh]:e.NEAREST_MIPMAP_LINEAR,[si]:e.LINEAR,[Vp]:e.LINEAR_MIPMAP_NEAREST,[xa]:e.LINEAR_MIPMAP_LINEAR},Ce={[qp]:e.NEVER,[hu]:e.ALWAYS,[$p]:e.LESS,[ou]:e.LEQUAL,[Yp]:e.EQUAL,[lu]:e.GEQUAL,[Kp]:e.GREATER,[Jp]:e.NOTEQUAL};function st(P,M){let q=M.magFilter,re=M.minFilter;if(M.type===Mi&&M.format!==hr&&M.format!==ar&&t.has("OES_texture_float_linear")===!1&&((q!==St||re!==St&&re!==ao)&&sr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=St,re=re!==St&&re!==si&&M.mipmaps.length>0?ao:St),e.texParameteri(P,e.TEXTURE_WRAP_S,Ne[M.wrapS]),e.texParameteri(P,e.TEXTURE_WRAP_T,Ne[M.wrapT]),(P===e.TEXTURE_3D||P===e.TEXTURE_2D_ARRAY)&&e.texParameteri(P,e.TEXTURE_WRAP_R,Ne[M.wrapR]),e.texParameteri(P,e.TEXTURE_MAG_FILTER,$e[q]),e.texParameteri(P,e.TEXTURE_MIN_FILTER,$e[re]),M.compareFunction&&(e.texParameteri(P,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(P,e.TEXTURE_COMPARE_FUNC,Ce[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===St||M.minFilter!==kh&&M.minFilter!==xa||M.type===Mi&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||r.get(M).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");e.texParameterf(P,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,a.getMaxAnisotropy())),r.get(M).__currentAnisotropy=M.anisotropy}}}function jt(P,M){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,M.addEventListener("dispose",w),I(M));let re=M.source,Q=g.get(re);Q===void 0&&(Q={},g.set(re,Q));let fe=ee(M);if(fe!==P.__cacheKey){Q[fe]===void 0&&(Q[fe]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,q=!0),Q[fe].usedTimes++;let pe=Q[P.__cacheKey];pe!==void 0&&(Q[P.__cacheKey].usedTimes--,pe.usedTimes===0&&L(M)),P.__cacheKey=fe,P.__webglTexture=Q[fe].texture}return q}function Rt(P,M,q){return Math.floor(Math.floor(P/q)/M)}function Ct(P,M,q,re){let Q=P.updateRanges;if(Q.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,M.width,M.height,q,re,M.data);else{Q.sort((Me,Pe)=>Me.start-Pe.start);let fe=0;for(let Me=1;Me<Q.length;Me++){let Pe=Q[fe],k=Q[Me],se=Pe.start+Pe.count,te=Rt(k.start,M.width,4),he=Rt(Pe.start,M.width,4);k.start<=se+1&&te===he&&Rt(k.start+k.count-1,M.width,4)===te?Pe.count=Math.max(Pe.count,k.start+k.count-Pe.start):(++fe,Q[fe]=k)}Q.length=fe+1;let pe=i.getParameter(e.UNPACK_ROW_LENGTH),H=i.getParameter(e.UNPACK_SKIP_PIXELS),ae=i.getParameter(e.UNPACK_SKIP_ROWS);i.pixelStorei(e.UNPACK_ROW_LENGTH,M.width);for(let Me=0,Pe=Q.length;Me<Pe;Me++){let k=Q[Me],se=Math.floor(k.start/4),te=Math.ceil(k.count/4),he=se%M.width,ye=Math.floor(se/M.width),_e=te;i.pixelStorei(e.UNPACK_SKIP_PIXELS,he),i.pixelStorei(e.UNPACK_SKIP_ROWS,ye),i.texSubImage2D(e.TEXTURE_2D,0,he,ye,_e,1,q,re,M.data)}P.clearUpdateRanges(),i.pixelStorei(e.UNPACK_ROW_LENGTH,pe),i.pixelStorei(e.UNPACK_SKIP_PIXELS,H),i.pixelStorei(e.UNPACK_SKIP_ROWS,ae)}}function Gt(P,M,q){let re=e.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(re=e.TEXTURE_2D_ARRAY),M.isData3DTexture&&(re=e.TEXTURE_3D);let Q=jt(P,M),fe=M.source;i.bindTexture(re,P.__webglTexture,e.TEXTURE0+q);let pe=r.get(fe);if(fe.version!==pe.__version||Q===!0){if(i.activeTexture(e.TEXTURE0+q),!(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)){let ie=Ze.getPrimaries(Ze.workingColorSpace),Le=M.colorSpace===Tr?null:Ze.getPrimaries(M.colorSpace),Ye=M.colorSpace===Tr||ie===Le?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye)}i.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment);let H=E(M.image,!1,a.maxTextureSize);H=He(M,H);let ae=n.convert(M.format,M.colorSpace),Me=n.convert(M.type),Pe=b(M.internalFormat,ae,Me,M.normalized,M.colorSpace,M.isVideoTexture);st(re,M);let k,se=M.mipmaps,te=M.isVideoTexture!==!0,he=pe.__version===void 0||Q===!0,ye=fe.dataReady,_e=y(M,H);if(M.isDepthTexture)Pe=m(M.format===ar,M.type),he&&(te?i.texStorage2D(e.TEXTURE_2D,1,Pe,H.width,H.height):i.texImage2D(e.TEXTURE_2D,0,Pe,H.width,H.height,0,ae,Me,null));else if(M.isDataTexture)if(se.length>0){te&&he&&i.texStorage2D(e.TEXTURE_2D,_e,Pe,se[0].width,se[0].height);for(let ie=0,Le=se.length;ie<Le;ie++)k=se[ie],te?ye&&i.texSubImage2D(e.TEXTURE_2D,ie,0,0,k.width,k.height,ae,Me,k.data):i.texImage2D(e.TEXTURE_2D,ie,Pe,k.width,k.height,0,ae,Me,k.data);M.generateMipmaps=!1}else te?(he&&i.texStorage2D(e.TEXTURE_2D,_e,Pe,H.width,H.height),ye&&Ct(M,H,ae,Me)):i.texImage2D(e.TEXTURE_2D,0,Pe,H.width,H.height,0,ae,Me,H.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){te&&he&&i.texStorage3D(e.TEXTURE_2D_ARRAY,_e,Pe,se[0].width,se[0].height,H.depth);for(let ie=0,Le=se.length;ie<Le;ie++)if(k=se[ie],M.format!==Hi)if(ae!==null)if(te){if(ye)if(M.layerUpdates.size>0){let Ye=Sc(k.width,k.height,M.format,M.type);for(let De of M.layerUpdates){let xe=k.data.subarray(De*Ye/k.data.BYTES_PER_ELEMENT,(De+1)*Ye/k.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ie,0,0,De,k.width,k.height,1,ae,xe)}}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ie,0,0,0,k.width,k.height,H.depth,ae,k.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ie,Pe,k.width,k.height,H.depth,0,k.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else te?ye&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,ie,0,0,0,k.width,k.height,H.depth,ae,Me,k.data):i.texImage3D(e.TEXTURE_2D_ARRAY,ie,Pe,k.width,k.height,H.depth,0,ae,Me,k.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{te&&he&&i.texStorage2D(e.TEXTURE_2D,_e,Pe,se[0].width,se[0].height);for(let ie=0,Le=se.length;ie<Le;ie++)k=se[ie],M.format!==Hi?ae!==null?te?ye&&i.compressedTexSubImage2D(e.TEXTURE_2D,ie,0,0,k.width,k.height,ae,k.data):i.compressedTexImage2D(e.TEXTURE_2D,ie,Pe,k.width,k.height,0,k.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):te?ye&&i.texSubImage2D(e.TEXTURE_2D,ie,0,0,k.width,k.height,ae,Me,k.data):i.texImage2D(e.TEXTURE_2D,ie,Pe,k.width,k.height,0,ae,Me,k.data)}else if(M.isDataArrayTexture)if(te){if(he&&i.texStorage3D(e.TEXTURE_2D_ARRAY,_e,Pe,H.width,H.height,H.depth),ye)if(M.layerUpdates.size>0){let ie=Sc(H.width,H.height,M.format,M.type);for(let Le of M.layerUpdates){let Ye=H.data.subarray(Le*ie/H.data.BYTES_PER_ELEMENT,(Le+1)*ie/H.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Le,H.width,H.height,1,ae,Me,Ye)}M.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,H.width,H.height,H.depth,ae,Me,H.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,Pe,H.width,H.height,H.depth,0,ae,Me,H.data);else if(M.isData3DTexture)te?(he&&i.texStorage3D(e.TEXTURE_3D,_e,Pe,H.width,H.height,H.depth),ye&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,H.width,H.height,H.depth,ae,Me,H.data)):i.texImage3D(e.TEXTURE_3D,0,Pe,H.width,H.height,H.depth,0,ae,Me,H.data);else if(M.isFramebufferTexture){if(he)if(te)i.texStorage2D(e.TEXTURE_2D,_e,Pe,H.width,H.height);else{let ie=H.width,Le=H.height;for(let Ye=0;Ye<_e;Ye++)i.texImage2D(e.TEXTURE_2D,Ye,Pe,ie,Le,0,ae,Me,null),ie>>=1,Le>>=1}}else if(M.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){let ie=e.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),H.hasAttribute("drawable")||H.setAttribute("drawable",""),H.parentNode!==ie){ie.appendChild(H),d.add(M),ie.onpaint=xe=>{let et=xe.changedElements;for(let ht of d)et.includes(ht.image)&&(ht.needsUpdate=!0)},ie.requestPaint();return}let Le;try{Le=ie.getElementImageDefaultSize(H)}catch(xe){if(xe.name!=="InvalidStateError")throw xe;ie.requestPaint();return}let Ye=Math.ceil(Le.width),De=Math.ceil(Le.height);if(Ye===0||De===0)return;(he||P.__width!==Ye||P.__height!==De)&&(i.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Ye,De,0,e.RGBA,e.UNSIGNED_BYTE,null),P.__width=Ye,P.__height=De),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,H,{width:Ye,height:De}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(se.length>0){if(te&&he){let ie=qt(se[0]);i.texStorage2D(e.TEXTURE_2D,_e,Pe,ie.width,ie.height)}for(let ie=0,Le=se.length;ie<Le;ie++)k=se[ie],te?ye&&i.texSubImage2D(e.TEXTURE_2D,ie,0,0,ae,Me,k):i.texImage2D(e.TEXTURE_2D,ie,Pe,ae,Me,k);M.generateMipmaps=!1}else if(te){if(he){let ie=qt(H);i.texStorage2D(e.TEXTURE_2D,_e,Pe,ie.width,ie.height)}ye&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,ae,Me,H)}else i.texImage2D(e.TEXTURE_2D,0,Pe,ae,Me,H);D(M)&&M.mipmapsAutoUpdate===!0&&R(re),pe.__version=fe.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function yi(P,M,q){if(M.image.length!==6)return;let re=jt(P,M),Q=M.source;i.bindTexture(e.TEXTURE_CUBE_MAP,P.__webglTexture,e.TEXTURE0+q);let fe=r.get(Q);if(Q.version!==fe.__version||re===!0){i.activeTexture(e.TEXTURE0+q);let pe=Ze.getPrimaries(Ze.workingColorSpace),H=M.colorSpace===Tr?null:Ze.getPrimaries(M.colorSpace),ae=M.colorSpace===Tr||pe===H?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let Me=M.isCompressedTexture||M.image[0].isCompressedTexture,Pe=M.image[0]&&M.image[0].isDataTexture,k=[];for(let xe=0;xe<6;xe++)!Me&&!Pe?k[xe]=E(M.image[xe],!0,a.maxCubemapSize):k[xe]=Pe?M.image[xe].image:M.image[xe],k[xe]=He(M,k[xe]);let se=k[0],te=n.convert(M.format,M.colorSpace),he=n.convert(M.type),ye=b(M.internalFormat,te,he,M.normalized,M.colorSpace),_e=M.isVideoTexture!==!0,ie=fe.__version===void 0||re===!0,Le=Q.dataReady,Ye=y(M,se);st(e.TEXTURE_CUBE_MAP,M);let De;if(M.isDepthTexture){if(ye=m(M.format===ar,M.type),ie)if(_e)i.texStorage2D(e.TEXTURE_CUBE_MAP,1,ye,se.width,se.height);else for(let xe=0;xe<6;xe++)i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ye,se.width,se.height,0,te,he,null)}else if(Me){_e&&ie&&i.texStorage2D(e.TEXTURE_CUBE_MAP,Ye,ye,se.width,se.height);for(let xe=0;xe<6;xe++){De=k[xe].mipmaps;for(let et=0;et<De.length;et++){let ht=De[et];M.format!==Hi?te!==null?_e?Le&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,et,0,0,ht.width,ht.height,te,ht.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,et,ye,ht.width,ht.height,0,ht.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_e?Le&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,et,0,0,ht.width,ht.height,te,he,ht.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,et,ye,ht.width,ht.height,0,te,he,ht.data)}}}else{if(De=M.mipmaps,_e&&ie){De.length>0&&Ye++;let xe=qt(k[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,Ye,ye,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(Pe){_e?Le&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,k[xe].width,k[xe].height,te,he,k[xe].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ye,k[xe].width,k[xe].height,0,te,he,k[xe].data);for(let et=0;et<De.length;et++){let ht=De[et].image[xe].image;_e?Le&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,et+1,0,0,ht.width,ht.height,te,he,ht.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,et+1,ye,ht.width,ht.height,0,te,he,ht.data)}}else{_e?Le&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,te,he,k[xe]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ye,te,he,k[xe]);for(let et=0;et<De.length;et++){let ht=De[et];_e?Le&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,et+1,0,0,te,he,ht.image[xe]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,et+1,ye,te,he,ht.image[xe])}}}D(M)&&M.mipmapsAutoUpdate===!0&&R(e.TEXTURE_CUBE_MAP),fe.__version=Q.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function Et(P,M,q,re,Q,fe){let pe=n.convert(q.format,q.colorSpace),H=n.convert(q.type),ae=b(q.internalFormat,pe,H,q.normalized,q.colorSpace),Me=r.get(M),Pe=r.get(q);if(Pe.__renderTarget=M,!Me.__hasExternalTextures){let k=Math.max(1,M.width>>fe),se=Math.max(1,M.height>>fe);Q===e.TEXTURE_3D||Q===e.TEXTURE_2D_ARRAY?i.texImage3D(Q,fe,ae,k,se,M.depth,0,pe,H,null):i.texImage2D(Q,fe,ae,k,se,0,pe,H,null)}i.bindFramebuffer(e.FRAMEBUFFER,P),pt(M)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,re,Q,Pe.__webglTexture,0,de(M)):(Q===e.TEXTURE_2D||Q>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,re,Q,Pe.__webglTexture,fe),i.bindFramebuffer(e.FRAMEBUFFER,null)}function Ht(P,M,q){if(e.bindRenderbuffer(e.RENDERBUFFER,P),M.depthBuffer){let re=M.depthTexture,Q=re&&re.isDepthTexture?re.type:null,fe=m(M.stencilBuffer,Q),pe=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;pt(M)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,de(M),fe,M.width,M.height):q?e.renderbufferStorageMultisample(e.RENDERBUFFER,de(M),fe,M.width,M.height):e.renderbufferStorage(e.RENDERBUFFER,fe,M.width,M.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,pe,e.RENDERBUFFER,P)}else{let re=M.textures;for(let Q=0;Q<re.length;Q++){let fe=re[Q],pe=n.convert(fe.format,fe.colorSpace),H=n.convert(fe.type),ae=b(fe.internalFormat,pe,H,fe.normalized,fe.colorSpace);pt(M)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,de(M),ae,M.width,M.height):q?e.renderbufferStorageMultisample(e.RENDERBUFFER,de(M),ae,M.width,M.height):e.renderbufferStorage(e.RENDERBUFFER,ae,M.width,M.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function hi(P,M,q){let re=M.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(e.FRAMEBUFFER,P),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=r.get(M.depthTexture);Q.__renderTarget=M;let fe=re?M.depthTexture.image[0]:M.depthTexture.image;(!Q.__webglTexture||fe.width!==M.width||fe.height!==M.height)&&(fe.width=M.width,fe.height=M.height,M.depthTexture.needsUpdate=!0),re?ne(M.depthTexture,0):ue(M.depthTexture,0);let pe=Q.__webglTexture,H=de(M),ae=re?e.TEXTURE_CUBE_MAP_POSITIVE_X+q:e.TEXTURE_2D,Me=M.depthTexture.format===ar?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(M.depthTexture.format===hr)pt(M)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Me,ae,pe,0,H):e.framebufferTexture2D(e.FRAMEBUFFER,Me,ae,pe,0);else if(M.depthTexture.format===ar)pt(M)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Me,ae,pe,0,H):e.framebufferTexture2D(e.FRAMEBUFFER,Me,ae,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qt(P){let M=r.get(P),q=P.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==P.depthTexture){let re=P.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),re){let Q=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,re.removeEventListener("dispose",Q)};re.addEventListener("dispose",Q),M.__depthDisposeCallback=Q}M.__boundDepthTexture=re}if(P.depthTexture&&!M.__autoAllocateDepthBuffer)if(q)for(let re=0;re<6;re++)hi(M.__webglFramebuffer[re],P,re);else P.texture.mipmaps.length>0?hi(M.__webglFramebuffer[0],P,0):hi(M.__webglFramebuffer,P,0);else if(q){M.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(i.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[re]),M.__webglDepthbuffer[re]===void 0)M.__webglDepthbuffer[re]=e.createRenderbuffer(),Ht(M.__webglDepthbuffer[re],P,!1);else{let Q=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,fe=M.__webglDepthbuffer[re];e.bindRenderbuffer(e.RENDERBUFFER,fe),e.framebufferRenderbuffer(e.FRAMEBUFFER,Q,e.RENDERBUFFER,fe)}}else if(P.texture.mipmaps.length>0?i.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=e.createRenderbuffer(),Ht(M.__webglDepthbuffer,P,!1);else{let re=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Q=M.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Q),e.framebufferRenderbuffer(e.FRAMEBUFFER,re,e.RENDERBUFFER,Q)}i.bindFramebuffer(e.FRAMEBUFFER,null)}function bi(P,M,q){let re=r.get(P);M!==void 0&&Et(re.__webglFramebuffer,P,P.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),q!==void 0&&Qt(P)}function W(P){let M=P.texture,q=r.get(P),re=r.get(M);P.addEventListener("dispose",U),I(P);let Q=P.textures,fe=P.isWebGLCubeRenderTarget===!0,pe=Q.length>1;if(pe||(re.__webglTexture===void 0&&(re.__webglTexture=e.createTexture()),re.__version=M.version,o.memory.textures++),fe){q.__webglFramebuffer=[];for(let H=0;H<6;H++)if(M.mipmaps.length>0){q.__webglFramebuffer[H]=[];for(let ae=0;ae<M.mipmaps.length;ae++)q.__webglFramebuffer[H][ae]=e.createFramebuffer()}else q.__webglFramebuffer[H]=e.createFramebuffer()}else{if(M.mipmaps.length>0){q.__webglFramebuffer=[];for(let H=0;H<M.mipmaps.length;H++)q.__webglFramebuffer[H]=e.createFramebuffer()}else q.__webglFramebuffer=e.createFramebuffer();if(pe)for(let H=0,ae=Q.length;H<ae;H++){let Me=r.get(Q[H]);Me.__webglTexture===void 0&&(Me.__webglTexture=e.createTexture(),o.memory.textures++)}if(P.samples>0&&pt(P)===!1){q.__webglMultisampledFramebuffer=e.createFramebuffer(),q.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let H=0;H<Q.length;H++){let ae=Q[H];q.__webglColorRenderbuffer[H]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,q.__webglColorRenderbuffer[H]);let Me=n.convert(ae.format,ae.colorSpace),Pe=n.convert(ae.type),k=b(ae.internalFormat,Me,Pe,ae.normalized,ae.colorSpace,P.isXRRenderTarget===!0),se=de(P);e.renderbufferStorageMultisample(e.RENDERBUFFER,se,k,P.width,P.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+H,e.RENDERBUFFER,q.__webglColorRenderbuffer[H])}e.bindRenderbuffer(e.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=e.createRenderbuffer(),Ht(q.__webglDepthRenderbuffer,P,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(fe){i.bindTexture(e.TEXTURE_CUBE_MAP,re.__webglTexture),st(e.TEXTURE_CUBE_MAP,M);for(let H=0;H<6;H++)if(M.mipmaps.length>0)for(let ae=0;ae<M.mipmaps.length;ae++)Et(q.__webglFramebuffer[H][ae],P,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+H,ae);else Et(q.__webglFramebuffer[H],P,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+H,0);D(M)?R(e.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),i.unbindTexture()}else if(pe){for(let H=0,ae=Q.length;H<ae;H++){let Me=Q[H],Pe=r.get(Me),k=e.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(k=P.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(k,Pe.__webglTexture),st(k,Me),Et(q.__webglFramebuffer,P,Me,e.COLOR_ATTACHMENT0+H,k,0),D(Me)&&R(k)}i.unbindTexture()}else{let H=e.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(H=P.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(H,re.__webglTexture),st(H,M),M.mipmaps.length>0)for(let ae=0;ae<M.mipmaps.length;ae++)Et(q.__webglFramebuffer[ae],P,M,e.COLOR_ATTACHMENT0,H,ae);else Et(q.__webglFramebuffer,P,M,e.COLOR_ATTACHMENT0,H,0);D(M)?R(H):M.mipmaps.length>0&&e.texParameteri(H,e.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),i.unbindTexture()}P.depthBuffer&&Qt(P)}function Ti(P){let M=P.textures;for(let q=0,re=M.length;q<re;q++){let Q=M[q];if(D(Q)&&Q.mipmapsAutoUpdate===!0){let fe=T(P),pe=r.get(Q).__webglTexture;i.bindTexture(fe,pe),R(fe),i.unbindTexture()}}}let lt=[];function Ot(P){if(P.samples>0){if(pt(P)===!1){let M=P.textures,q=P.width,re=P.height,Q=e.COLOR_BUFFER_BIT,fe=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,pe=r.get(P),H=M.length>1;if(H)for(let ae=0;ae<M.length;ae++)i.bindFramebuffer(e.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ae,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,pe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ae,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let ae=0;ae<M.length;ae++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Q|=e.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Q|=e.STENCIL_BUFFER_BIT)),H){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,pe.__webglColorRenderbuffer[ae]);let Me=r.get(M[ae]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Me,0)}e.blitFramebuffer(0,0,q,re,0,0,q,re,Q,e.NEAREST),l===!0&&(lt.length=0,lt.push(e.COLOR_ATTACHMENT0+ae),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&lt.push(fe),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,lt))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),H)for(let ae=0;ae<M.length;ae++){i.bindFramebuffer(e.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ae,e.RENDERBUFFER,pe.__webglColorRenderbuffer[ae]);let Me=r.get(M[ae]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,pe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ae,e.TEXTURE_2D,Me,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let M=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[M])}}}function de(P){return Math.min(a.maxSamples,P.samples)}function pt(P){let M=r.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ke(P){let M=o.render.frame;c.get(P)!==M&&(c.set(P,M),P.update())}function He(P,M){let q=P.colorSpace,re=P.format,Q=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==ya&&q!==Tr&&(Ze.getTransfer(q)===ot?(re!==Hi||Q!==_i)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Be("WebGLTextures: Unsupported texture color space:",q)),M}function qt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(h.width=P.naturalWidth||P.width,h.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(h.width=P.displayWidth,h.height=P.displayHeight):(h.width=P.width,h.height=P.height),h}this.allocateTextureUnit=Z,this.resetTextureUnits=Y,this.getTextureUnits=oe,this.setTextureUnits=ce,this.setTexture2D=ue,this.setTexture2DArray=Ee,this.setTexture3D=Te,this.setTextureCube=ne,this.rebindTextures=bi,this.setupRenderTarget=W,this.updateRenderTargetMipmap=Ti,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=pt,this.dispose=F}function e1(e,t){function i(r,a=Tr){let n,o=Ze.getTransfer(a);if(r===_i)return e.UNSIGNED_BYTE;if(r===El)return e.UNSIGNED_SHORT_4_4_4_4;if(r===wl)return e.UNSIGNED_SHORT_5_5_5_1;if(r===ru)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===au)return e.UNSIGNED_INT_10F_11F_11F_REV;if(r===tu)return e.BYTE;if(r===iu)return e.SHORT;if(r===Za)return e.UNSIGNED_SHORT;if(r===Tl)return e.INT;if(r===Wi)return e.UNSIGNED_INT;if(r===Mi)return e.FLOAT;if(r===Xi)return e.HALF_FLOAT;if(r===nu)return e.ALPHA;if(r===su)return e.RGB;if(r===Hi)return e.RGBA;if(r===hr)return e.DEPTH_COMPONENT;if(r===ar)return e.DEPTH_STENCIL;if(r===Al)return e.RED;if(r===Rl)return e.RED_INTEGER;if(r===Vr)return e.RG;if(r===Cl)return e.RG_INTEGER;if(r===Pl)return e.RGBA_INTEGER;if(r===ss||r===os||r===ls||r===hs)if(o===ot)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(r===ss)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===os)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===ls)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===hs)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(r===ss)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===os)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===ls)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===hs)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Vo||r===Wo||r===Xo||r===jo)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(r===Vo)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Wo)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Xo)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===jo)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===qo||r===$o||r===Yo||r===Ko||r===Jo||r===ds||r===Zo)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(r===qo||r===$o)return o===ot?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(r===Yo)return o===ot?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC;if(r===Ko)return n.COMPRESSED_R11_EAC;if(r===Jo)return n.COMPRESSED_SIGNED_R11_EAC;if(r===ds)return n.COMPRESSED_RG11_EAC;if(r===Zo)return n.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===Qo||r===el||r===tl||r===il||r===rl||r===al||r===nl||r===sl||r===ol||r===ll||r===hl||r===cl||r===ul||r===dl)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(r===Qo)return o===ot?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===el)return o===ot?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===tl)return o===ot?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===il)return o===ot?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===rl)return o===ot?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===al)return o===ot?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===nl)return o===ot?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===sl)return o===ot?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===ol)return o===ot?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===ll)return o===ot?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===hl)return o===ot?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===cl)return o===ot?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===ul)return o===ot?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===dl)return o===ot?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===pl||r===fl||r===ml)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(r===pl)return o===ot?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===fl)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===ml)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===gl||r===vl||r===ps||r===_l)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(r===gl)return n.COMPRESSED_RED_RGTC1_EXT;if(r===vl)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===ps)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===_l)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Sa?e.UNSIGNED_INT_24_8:e[r]!==void 0?e[r]:null}return{convert:i}}var t1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,i1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,r1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Lu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Bt({vertexShader:t1,fragmentShader:i1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Wt(new Aa(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},a1=class extends Wr{constructor(e,t){super();let i=this,r=null,a=1,n=null,o="local-floor",s=1,l=null,h=null,c=null,d=null,u=null,g=null,v=typeof XRWebGLBinding<"u",_=new r1,p={},f=t.getContextAttributes(),E=null,D=null,R=[],T=[],b=new Qe,m=null,y=null,I=new di;I.viewport=new yt;let N=new di;N.viewport=new yt;let w=[I,N],U=new im,O=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ee=R[Z];return ee===void 0&&(ee=new vo,R[Z]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(Z){let ee=R[Z];return ee===void 0&&(ee=new vo,R[Z]=ee),ee.getGripSpace()},this.getHand=function(Z){let ee=R[Z];return ee===void 0&&(ee=new vo,R[Z]=ee),ee.getHandSpace()};function F(Z){let ee=T.indexOf(Z.inputSource);if(ee===-1)return;let ue=R[ee];ue!==void 0&&(ue.update(Z.inputSource,Z.frame,l||n),ue.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",L);for(let Z=0;Z<R.length;Z++){let ee=T[Z];ee!==null&&(T[Z]=null,R[Z].disconnect(ee))}O=null,A=null,_.reset();for(let Z in p)delete p[Z];if(e.setRenderTarget(E),u=null,d=null,c=null,r=null,D=null,ce.stop(),i.isPresenting=!1,e.setPixelRatio(m),e.setSize(b.width,b.height,!1),y!==null){let Z=y.camera;Z.fov=y.fov,Z.zoom=y.zoom,Z.updateProjectionMatrix(),y=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){a=Z,i.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return c===null&&v&&(c=new XRWebGLBinding(r,t)),c},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(E=e.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",z),r.addEventListener("inputsourceschange",L),f.xrCompatible!==!0&&await t.makeXRCompatible(),m=e.getPixelRatio(),e.getSize(b),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,ue=null,Ee=null;f.depth&&(Ee=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=f.stencil?ar:hr,ue=f.stencil?Sa:Wi);let Te={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:a};c=this.getBinding(),d=c.createProjectionLayer(Te),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),D=new Vi(d.textureWidth,d.textureHeight,{format:Hi,type:_i,depthTexture:new Ta(d.textureWidth,d.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ee={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:a};u=new XRWebGLLayer(r,t,ee),r.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),D=new Vi(u.framebufferWidth,u.framebufferHeight,{format:Hi,type:_i,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(s),l=null,n=await r.requestReferenceSpace(o),ce.setContext(r),ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function L(Z){for(let ee=0;ee<Z.removed.length;ee++){let ue=Z.removed[ee],Ee=T.indexOf(ue);Ee>=0&&(T[Ee]=null,R[Ee].disconnect(ue))}for(let ee=0;ee<Z.added.length;ee++){let ue=Z.added[ee],Ee=T.indexOf(ue);if(Ee===-1){for(let ne=0;ne<R.length;ne++)if(ne>=T.length){T.push(ue),Ee=ne;break}else if(T[ne]===null){T[ne]=ue,Ee=ne;break}if(Ee===-1)break}let Te=R[Ee];Te&&Te.connect(ue)}}function X(Z,ee){ee===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ee.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let ee=Z.near,ue=Z.far;_.texture!==null&&(_.depthNear>0&&(ee=_.depthNear),_.depthFar>0&&(ue=_.depthFar)),U.near=N.near=I.near=ee,U.far=N.far=I.far=ue,(O!==U.near||A!==U.far)&&(r.updateRenderState({depthNear:U.near,depthFar:U.far}),O=U.near,A=U.far),U.layers.mask=Z.layers.mask|6,I.layers.mask=U.layers.mask&-5,N.layers.mask=U.layers.mask&-3;let Ee=Z.parent,Te=U.cameras;X(U,Ee);for(let ne=0;ne<Te.length;ne++)X(Te[ne],Ee);U.projectionMatrix.copy(I.projectionMatrix),U.projectionMatrixInverse.copy(I.projectionMatrixInverse),y===null&&Z.isPerspectiveCamera&&(y={camera:Z,fov:Z.fov,zoom:Z.zoom}),G(Z,U,Ee)};function G(Z,ee,ue){ue===null?Z.matrix.copy(ee.matrixWorld):(Z.matrix.copy(ue.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ee.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ee.projectionMatrix),Z.projectionMatrixInverse.copy(ee.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=xl*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&u===null))return s},this.setFoveation=function(Z){s=Z,d!==null&&(d.fixedFoveation=Z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(U)},this.getCameraTexture=function(Z){return p[Z]};let Y=null;function oe(Z,ee){if(h=ee.getViewerPose(l||n),g=ee,h!==null){let ue=h.views;u!==null&&(e.setRenderTargetFramebuffer(D,u.framebuffer),e.setRenderTarget(D));let Ee=!1;ue.length!==U.cameras.length&&(U.cameras.length=0,Ee=!0);for(let ne=0;ne<ue.length;ne++){let Ne=ue[ne],$e=null;if(u!==null)$e=u.getViewport(Ne);else{let st=c.getViewSubImage(d,Ne);$e=st.viewport,ne===0&&(e.setRenderTargetTextures(D,st.colorTexture,st.depthStencilTexture),e.setRenderTarget(D))}let Ce=w[ne];Ce===void 0&&(Ce=new di,Ce.layers.enable(ne),Ce.viewport=new yt,w[ne]=Ce),Ce.matrix.fromArray(Ne.transform.matrix),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.projectionMatrix.fromArray(Ne.projectionMatrix),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert(),Ce.viewport.set($e.x,$e.y,$e.width,$e.height),ne===0&&(U.matrix.copy(Ce.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ee===!0&&U.cameras.push(Ce)}let Te=r.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){c=i.getBinding();let ne=c.getDepthInformation(ue[0]);ne&&ne.isValid&&ne.texture&&_.init(ne,r.renderState)}if(Te&&Te.includes("camera-access")&&v){e.state.unbindTexture(),c=i.getBinding();for(let ne=0;ne<ue.length;ne++){let Ne=ue[ne].camera;if(Ne){let $e=p[Ne];$e||($e=new Lu,p[Ne]=$e);let Ce=c.getCameraImage(Ne);$e.sourceTexture=Ce}}}}for(let ue=0;ue<R.length;ue++){let Ee=T[ue],Te=R[ue];Ee!==null&&Te!==void 0&&Te.update(Ee,ee,l||n)}Y&&Y(Z,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),g=null}let ce=new zu;ce.setAnimationLoop(oe),this.setAnimationLoop=function(Z){Y=Z},this.dispose=function(){}}},n1=new dt,Zu=new Ge;Zu.set(-1,0,0,0,1,0,0,0,1);function s1(e,t){function i(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function r(p,f){f.color.getRGB(p.fogColor.value,Ou(e)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function a(p,f,E,D,R){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?n(p,f):f.isMeshLambertMaterial?(n(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(n(p,f),d(p,f)):f.isMeshPhongMaterial?(n(p,f),c(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(n(p,f),u(p,f),f.isMeshPhysicalMaterial&&g(p,f,R)):f.isMeshMatcapMaterial?(n(p,f),v(p,f)):f.isMeshDepthMaterial?n(p,f):f.isMeshDistanceMaterial?(n(p,f),_(p,f)):f.isMeshNormalMaterial?n(p,f):f.isLineBasicMaterial?(o(p,f),f.isLineDashedMaterial&&s(p,f)):f.isPointsMaterial?l(p,f,E,D):f.isSpriteMaterial?h(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function n(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,i(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,i(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,i(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===Zt&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,i(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===Zt&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,i(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,i(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,i(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let E=t.get(f),D=E.envMap,R=E.envMapRotation;D&&(p.envMap.value=D,p.envMapRotation.value.setFromMatrix4(n1.makeRotationFromEuler(R)).transpose(),D.isCubeTexture&&D.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Zu),p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,i(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,i(f.aoMap,p.aoMapTransform))}function o(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,i(f.map,p.mapTransform))}function s(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,E,D){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*E,p.scale.value=D*.5,f.map&&(p.map.value=f.map,i(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,i(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,i(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,i(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function d(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function u(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,i(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,i(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function g(p,f,E){p.ior.value=f.ior,f.diffuseRoughness>0&&(p.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=f.diffuseRoughnessMap,i(f.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,i(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,i(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,i(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,i(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,i(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Zt&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.retroreflectivity>0&&(p.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,i(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,i(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=E.texture,p.transmissionSamplerSize.value.set(E.width,E.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,i(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,i(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,i(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,i(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,i(f.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,f){f.matcap&&(p.matcap.value=f.matcap)}function _(p,f){let E=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(E.matrixWorld),p.nearDistance.value=E.shadow.camera.near,p.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function o1(e,t,i,r){let a={},n={};function o(E,D){let R=D.program;r.uniformBlockBinding(E,R,a[E.id])}function s(E,D){let R=a[E.id];R===void 0&&(v(E),R=l(E),a[E.id]=R,E.addEventListener("dispose",p));let T=D.program;r.updateUBOMapping(E,T);let b=t.render.frame;n[E.id]!==b&&(h(E),n[E.id]=b)}function l(E){let D=e.createBuffer(),R=E.__size,T=E.usage;return e.bindBuffer(e.UNIFORM_BUFFER,D),e.bufferData(e.UNIFORM_BUFFER,R,T),e.bindBuffer(e.UNIFORM_BUFFER,null),D}function h(E){let D=a[E.id],R=E.uniforms,T=E.__cache;e.bindBuffer(e.UNIFORM_BUFFER,D);for(let b=0,m=R.length;b<m;b++){let y=R[b];if(Array.isArray(y))for(let I=0,N=y.length;I<N;I++)c(y[I],b,I,T);else c(y,b,0,T)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function c(E,D,R,T){if(u(E,D,R,T)===!0){let b=E.__offset,m=E.value;if(Array.isArray(m)){let y=0;for(let I=0;I<m.length;I++){let N=m[I],w=_(N,!0);d(N,E.__data,y),y+=w.storage/Float32Array.BYTES_PER_ELEMENT}}else d(m,E.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,b,E.__data)}}function d(E,D,R){typeof E=="number"||typeof E=="boolean"?D[R]=E:E.isMatrix3?(D[R]=E.elements[0],D[R+1]=E.elements[1],D[R+2]=E.elements[2],D[R+3]=0,D[R+4]=E.elements[3],D[R+5]=E.elements[4],D[R+6]=E.elements[5],D[R+7]=0,D[R+8]=E.elements[6],D[R+9]=E.elements[7],D[R+10]=E.elements[8],D[R+11]=0):ArrayBuffer.isView(E)?D.set(E.subarray(0,D.length-R),R):E.toArray(D,R)}function u(E,D,R,T){let b=E.value,m=D+"_"+R;if(Array.isArray(b)){T[m]===void 0&&(T[m]=[]);let y=T[m],I=!1;for(let N=0;N<b.length;N++)g(b[N],y,N)===!0&&(I=!0);return I}return g(b,T,m)}function g(E,D,R){if(D[R]===void 0)return typeof E=="number"||typeof E=="boolean"?D[R]=E:ArrayBuffer.isView(E)?D[R]=E.slice():D[R]=E.clone(),!0;{let T=D[R];if(typeof E=="number"||typeof E=="boolean"){if(T!==E)return D[R]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(T.equals(E)===!1)return T.copy(E),!0}}return!1}function v(E){let D=E.uniforms,R=0,T=16;for(let m=0,y=D.length;m<y;m++){let I=Array.isArray(D[m])?D[m]:[D[m]];for(let N=0,w=I.length;N<w;N++){let U=I[N],O=Array.isArray(U.value)?U.value:[U.value],A=Array.isArray(D[m])||Array.isArray(U.value),F=R;for(let L=0,X=O.length;L<X;L++){let G=O[L],Y=_(G,A),oe=R%T,ce=oe%Y.boundary,Z=oe+ce;R+=ce,Z!==0&&T-Z<Y.storage&&(R+=T-Z),L===0&&(F=R),R+=Y.storage}let z=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new z((R-F)/Float32Array.BYTES_PER_ELEMENT),U.__offset=F}}let b=R%T;return b>0&&(R+=T-b),E.__size=R,E.__cache={},this}function _(E,D){let R={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(R.boundary=4,R.storage=4):E.isVector2?(R.boundary=8,R.storage=8):E.isVector3||E.isColor?(R.boundary=16,R.storage=12):E.isVector4?(R.boundary=16,R.storage=16):E.isMatrix3?(R.boundary=16,R.storage=48):E.isMatrix4?(R.boundary=16,R.storage=64):E.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(R.boundary=16,R.storage=E.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",E),D===!0&&(R.boundary=16,R.storage=Math.ceil(R.storage/16)*16),R}function p(E){let D=E.target;D.removeEventListener("dispose",p),e.deleteBuffer(a[D.id]),delete a[D.id],delete n[D.id]}function f(){for(let E in a)e.deleteBuffer(a[E]);a={},n={}}return{bind:o,update:s,dispose:f}}var l1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zi=null;function h1(){return zi===null&&(zi=new wu(l1,16,16,Vr,Xi),zi.name="DFG_LUT",zi.minFilter=si,zi.magFilter=si,zi.wrapS=nr,zi.wrapT=nr,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}var Qu=class{constructor(e={}){let{canvas:t=rf(),context:i=null,depth:r=!0,stencil:a=!1,alpha:n=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:d=!1,outputBufferType:u=_i}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=n;let v=u,_=new Set([Pl,Cl,Rl]),p=new Set([_i,Wi,Za,Sa,El,wl]),f=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,T=null,b=[],m=[],y=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=or,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,N=!1,w=null,U=null,O=null,A=null;this._outputColorSpace=vi;let F=0,z=0,L=null,X=-1,G=null,Y=new yt,oe=new yt,ce=null,Z=new Ue(0),ee=0,ue=t.width,Ee=t.height,Te=1,ne=null,Ne=null,$e=new yt(0,0,ue,Ee),Ce=new yt(0,0,ue,Ee),st=!1,jt=new _s,Rt=new Nf,Ct=!1,Gt=!1,yi=new dt,Et=new K,Ht=new yt,hi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qt=!1;function bi(){return L===null?Te:1}let W=i;function Ti(x,B){return t.getContext(x,B)}let lt,Ot,de,pt,ke,He,qt,P,M,q,re,Q,fe,pe,H,ae,Me,Pe,k,se,te,he,ye;try{let x={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r188"),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",De,!1),W===null){let B="webgl2";if(W=Ti(B,x),W===null)throw Ti(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}_e()}catch(x){throw t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",De,!1),Be("WebGLRenderer: "+x.message),x}function _e(){lt=new pv(W),lt.init(),te=new e1(W,lt),Ot=new iv(W,lt,e,te),de=new Z_(W,lt),Ot.reversedDepthBuffer&&d&&de.buffers.depth.setReversed(!0),U=W.createFramebuffer(),O=W.createFramebuffer(),A=W.createFramebuffer(),pt=new gv(W),ke=new F_,He=new Q_(W,lt,de,ke,Ot,te,pt),qt=new dv(I),P=new fm(W),he=new ev(W,P),M=new fv(W,P,pt,he),q=new _v(W,M,P,he,pt),Pe=new vv(W,Ot,He),H=new rv(ke),re=new k_(I,qt,lt,Ot,he,H),Q=new s1(I,ke),fe=new z_,pe=new j_(lt),Me=new Q0(I,qt,de,q,g,s),ae=new J_(I,q,Ot),ye=new o1(W,pt,Ot,de),k=new tv(W,lt,pt),se=new mv(W,lt,pt),pt.programs=re.programs,I.capabilities=Ot,I.extensions=lt,I.properties=ke,I.renderLists=fe,I.shadowMap=ae,I.state=de,I.info=pt}v!==_i&&(y=new xv(v,t.width,t.height,o,r,a));let ie=new a1(I,W);this.xr=ie,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let x=lt.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=lt.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return Te},this.setPixelRatio=function(x){x===void 0||x===Te||(Te=x,this.setSize(ue,Ee,!1))},this.getSize=function(x){return x.set(ue,Ee)},this.setSize=function(x,B,J=!0){if(ie.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}ue=x,Ee=B,t.width=Math.floor(x*Te),t.height=Math.floor(B*Te),J===!0&&(t.style.width=x+"px",t.style.height=B+"px"),y!==null&&y.setSize(t.width,t.height),this.setViewport(0,0,x,B)},this.getDrawingBufferSize=function(x){return x.set(ue*Te,Ee*Te).floor()},this.setDrawingBufferSize=function(x,B,J){ue=x,Ee=B,Te=J,t.width=Math.floor(x*J),t.height=Math.floor(B*J),y!==null&&y.setSize(t.width,t.height),this.setViewport(0,0,x,B)},this.setEffects=function(x){if(v===_i){Be("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let B=0;B<x.length;B++)if(x[B].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(Y)},this.getViewport=function(x){return x.copy($e)},this.setViewport=function(x,B,J,$){x.isVector4?$e.set(x.x,x.y,x.z,x.w):$e.set(x,B,J,$),de.viewport(Y.copy($e).multiplyScalar(bi()).round())},this.getScissor=function(x){return x.copy(Ce)},this.setScissor=function(x,B,J,$){x.isVector4?Ce.set(x.x,x.y,x.z,x.w):Ce.set(x,B,J,$),de.scissor(oe.copy(Ce).multiplyScalar(bi()).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(x){de.setScissorTest(st=x)},this.setOpaqueSort=function(x){ne=x},this.setTransparentSort=function(x){Ne=x},this.getClearColor=function(x){return x.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor(...arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha(...arguments)},this.clear=function(x=!0,B=!0,J=!0){let $=0;if(x){let j=!1;if(L!==null){let le=L.texture.format;j=_.has(le)}if(j){let le=L.texture.type,ge=p.has(le),me=Me.getClearColor(),be=Me.getClearAlpha(),Fe=me.r,Ve=me.g,tt=me.b;ge?(f[0]=Fe,f[1]=Ve,f[2]=tt,f[3]=be,W.clearBufferuiv(W.COLOR,0,f)):(E[0]=Fe,E[1]=Ve,E[2]=tt,E[3]=be,W.clearBufferiv(W.COLOR,0,E))}else $|=W.COLOR_BUFFER_BIT}B&&($|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&($|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&W.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),w=x},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",De,!1),y!==null&&y.dispose(),Me.dispose(),fe.dispose(),pe.dispose(),He.dispose(),ke.dispose(),qt.dispose(),q.dispose(),M.dispose(),he.dispose(),ye.dispose(),re.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",uh),ie.removeEventListener("sessionend",dh),Lr.stop()};function Le(x){x.preventDefault(),Xh("WebGLRenderer: Context Lost."),N=!0}function Ye(){Xh("WebGLRenderer: Context Restored."),N=!1;let x=pt.autoReset,B=ae.enabled,J=ae.autoUpdate,$=ae.needsUpdate,j=ae.type;_e(),pt.autoReset=x,ae.enabled=B,ae.autoUpdate=J,ae.needsUpdate=$,ae.type=j}function De(x){Be("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function xe(x){let B=x.target;B.removeEventListener("dispose",xe),et(B)}function et(x){ht(x),ke.remove(x)}function ht(x){let B=ke.get(x).programs;B!==void 0&&(B.forEach(function(J){re.releaseProgram(J)}),(x.isShaderMaterial||x.isNodeMaterial)&&re.releaseShaderCache(x))}this.renderBufferDirect=function(x,B,J,$,j,le){B===null&&(B=hi);let ge=j.isMesh&&j.matrixWorld.determinantAffine()<0,me=rp(x,B,J,$,j);de.setMaterial($,ge);let be=J.index,Fe=1;if($.wireframe===!0){if(be=M.getWireframeAttribute(J),be===void 0)return;Fe=2}let Ve=J.drawRange,tt=J.attributes.position,we=Ve.start*Fe,rt=(Ve.start+Ve.count)*Fe;le!==null&&(we=Math.max(we,le.start*Fe),rt=Math.min(rt,(le.start+le.count)*Fe)),be!==null?(we=Math.max(we,0),rt=Math.min(rt,be.count)):tt!=null&&(we=Math.max(we,0),rt=Math.min(rt,tt.count));let _t=rt-we;if(_t<0||_t===1/0)return;he.setup(j,$,me,J,be);let ct,ft=k;if(be!==null&&(ct=P.get(be),ft=se,ft.setIndex(ct)),j.isMesh)$.wireframe===!0?(de.setLineWidth($.wireframeLinewidth*bi()),ft.setMode(W.LINES)):ft.setMode(W.TRIANGLES);else if(j.isLine){let Mt=$.linewidth;Mt===void 0&&(Mt=1),de.setLineWidth(Mt*bi()),j.isLineSegments?ft.setMode(W.LINES):j.isLineLoop?ft.setMode(W.LINE_LOOP):ft.setMode(W.LINE_STRIP)}else j.isPoints?ft.setMode(W.POINTS):j.isSprite&&ft.setMode(W.TRIANGLES);if(j.isBatchedMesh)if(lt.get("WEBGL_multi_draw"))ft.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Mt=j._multiDrawStarts,Re=j._multiDrawCounts,ei=j._multiDrawCount,Dr=be?P.get(be).bytesPerElement:1,Nr=ke.get($).currentProgram.getUniforms();for(let $t=0;$t<ei;$t++)Nr.setValue(W,"_gl_DrawID",$t),ft.render(Mt[$t]/Dr,Re[$t])}else if(j.isInstancedMesh)ft.renderInstances(we,_t,j.count);else if(J.isInstancedBufferGeometry){let Mt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Re=Math.min(J.instanceCount,Mt);ft.renderInstances(we,_t,Re)}else ft.render(we,_t)};function ch(x,B,J,$){w!==null&&x.isNodeMaterial&&w.setObject($,x),Ct===!0&&H.setState(x,J,!1),x.transparent===!0&&x.side===pi&&x.forceSinglePass===!1?(x.side=Zt,x.needsUpdate=!0,Oa(x,B,$),x.side=Gr,x.needsUpdate=!0,Oa(x,B,$),x.side=pi):Oa(x,B,$)}this.compile=function(x,B,J=null){J===null&&(J=x),w!==null&&w.renderStart(x,B,J),T=pe.get(J),T.init(B),m.push(T),J.traverseVisible(function(j){j.isLight&&j.layers.test(B.layers)&&(T.pushLight(j),j.castShadow&&T.pushShadow(j))}),x!==J&&x.traverseVisible(function(j){j.isLight&&j.layers.test(B.layers)&&(T.pushLight(j),j.castShadow&&T.pushShadow(j))}),T.setupLights(),w!==null&&w.updateLights(T.state.lightsArray),Gt=this.localClippingEnabled,Ct=H.init(this.clippingPlanes,Gt),Ct===!0&&H.setGlobalState(this.clippingPlanes,B),w!==null&&ae.render(T.state.shadowsArray,J,B);let $=new Set;return x.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let le=j.material;if(le)if(Array.isArray(le))for(let ge=0;ge<le.length;ge++){let me=le[ge];ch(me,J,B,j),$.add(me)}else ch(le,J,B,j),$.add(le)}),T=m.pop(),w!==null&&w.renderEnd(),$},this.compileAsync=function(x,B,J=null){let $=this.compile(x,B,J);return new Promise(j=>{function le(){if($.forEach(function(ge){let me=ke.get(ge).currentProgram;(me===void 0||me.isReady())&&$.delete(ge)}),$.size===0){j(x);return}setTimeout(le,10)}lt.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let Xs=null;function tp(x){Xs&&Xs(x)}function uh(){Lr.stop()}function dh(){Lr.start()}let Lr=new zu;Lr.setAnimationLoop(tp),typeof self<"u"&&Lr.setContext(self),this.setAnimationLoop=function(x){Xs=x,ie.setAnimationLoop(x),x===null?Lr.stop():Lr.start()},ie.addEventListener("sessionstart",uh),ie.addEventListener("sessionend",dh),this.render=function(x,B){if(B!==void 0&&B.isCamera!==!0){Be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;w!==null&&w.renderStart(x,B);let J=ie.enabled===!0&&ie.isPresenting===!0,$=y!==null&&(L===null||J)&&y.begin(I,L);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(y===null||y.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(B),B=ie.getCamera()),x.isScene===!0&&x.onBeforeRender(I,x,B,L),T=pe.get(x,m.length),T.init(B),T.state.textureUnits=He.getTextureUnits(),m.push(T),yi.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?Rt.setFromArrayCamera(B):jt.setFromProjectionMatrix(yi,Li,B.reversedDepth),Gt=this.localClippingEnabled,Ct=H.init(this.clippingPlanes,Gt),R=fe.get(x,b.length),R.init(),b.push(R),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let le=I.xr.getDepthSensingMesh();le!==null&&js(le,B,-1/0,I.sortObjects)}js(x,B,0,I.sortObjects),R.finish(),w!==null&&w.updateLights(T.state.lightsArray),I.sortObjects===!0&&R.sort(ne,Ne),Qt=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,Qt&&Me.addToRenderList(R,x),this.info.autoReset===!0&&this.info.reset(),Ct===!0&&H.beginShadows();let j=T.state.shadowsArray;if(ae.render(j,x,B),Ct===!0&&H.endShadows(),($&&y.hasRenderPass())===!1){let le=R.opaque,ge=R.transmissive;if(T.setupLights(),B.isArrayCamera){let me=B.cameras;if(ge.length>0)for(let be=0,Fe=me.length;be<Fe;be++){let Ve=me[be];fh(le,ge,x,Ve)}Qt&&Me.render(x);for(let be=0,Fe=me.length;be<Fe;be++){let Ve=me[be];ph(R,x,Ve,Ve.viewport)}}else ge.length>0&&fh(le,ge,x,B),Qt&&Me.render(x),ph(R,x,B)}L!==null&&z===0&&(He.updateMultisampleRenderTarget(L),He.updateRenderTargetMipmap(L)),$&&y.end(I),x.isScene===!0&&x.onAfterRender(I,x,B),he.resetDefaultState(),X=-1,G=null,m.pop(),m.length>0?(T=m[m.length-1],He.setTextureUnits(T.state.textureUnits),Ct===!0&&H.setGlobalState(I.clippingPlanes,T.state.camera)):T=null,b.pop(),b.length>0?R=b[b.length-1]:R=null,w!==null&&w.renderEnd()};function js(x,B,J,$){if(x.visible===!1)return;if(x.layers.test(B.layers)){if(x.isGroup)J=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(B);else if(x.isLight)T.pushLight(x),x.castShadow&&T.pushShadow(x);else if(x.isSprite){let le=B.isArrayCamera?Rt:jt;if(!x.frustumCulled||x.intersectsFrustum(le)){$&&Ht.setFromMatrixPosition(x.matrixWorld).applyMatrix4(yi);let ge=q.update(x),me=x.material;me.visible&&R.push(x,ge,me,J,Ht.z,null,B)}}else if(x.isMesh||x.isLine||x.isPoints){let le=B.isArrayCamera?Rt:jt;if(!x.frustumCulled||x.intersectsFrustum(le)){let ge=q.update(x),me=x.material;if($&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Ht.copy(x.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Ht.copy(ge.boundingSphere.center)),Ht.applyMatrix4(x.matrixWorld).applyMatrix4(yi)),Array.isArray(me)){let be=ge.groups;for(let Fe=0,Ve=be.length;Fe<Ve;Fe++){let tt=be[Fe],we=me[tt.materialIndex];we&&we.visible&&R.push(x,ge,we,J,Ht.z,tt,B)}}else me.visible&&R.push(x,ge,me,J,Ht.z,null,B)}}}let j=x.children;for(let le=0,ge=j.length;le<ge;le++)js(j[le],B,J,$)}function ph(x,B,J,$){let{opaque:j,transmissive:le,transparent:ge}=x;T.setupLightsView(J),Ct===!0&&H.setGlobalState(I.clippingPlanes,J),$&&de.viewport(Y.copy($)),j.length>0&&xn(j,B,J),le.length>0&&xn(le,B,J),ge.length>0&&xn(ge,B,J),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function fh(x,B,J,$){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[$.id]===void 0){let tt=lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[$.id]=new Vi(1,1,{generateMipmaps:!0,type:tt?Xi:_i,minFilter:xa,samples:Math.max(4,Ot.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ze.workingColorSpace})}let j=T.state.transmissionRenderTarget[$.id],le=$.viewport||Y;j.setSize(le.z*I.transmissionResolutionScale,le.w*I.transmissionResolutionScale);let ge=I.getRenderTarget(),me=I.getActiveCubeFace(),be=I.getActiveMipmapLevel();I.setRenderTarget(j),I.getClearColor(Z),ee=I.getClearAlpha(),ee<1&&I.setClearColor(16777215,.5),I.clear(),Qt&&Me.render(J);let Fe=I.toneMapping;I.toneMapping=or;let Ve=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),T.setupLightsView($),Ct===!0&&H.setGlobalState(I.clippingPlanes,$),xn(x,J,$),He.updateMultisampleRenderTarget(j),He.updateRenderTargetMipmap(j),lt.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let we=0,rt=B.length;we<rt;we++){let _t=B[we],{object:ct,geometry:ft,material:Mt,group:Re}=_t;if(Mt.side===pi&&ct.layers.test($.layers)){let ei=Mt.side;Mt.side=Zt,Mt.needsUpdate=!0,mh(ct,J,$,ft,Mt,Re),Mt.side=ei,Mt.needsUpdate=!0,tt=!0}}tt===!0&&(He.updateMultisampleRenderTarget(j),He.updateRenderTargetMipmap(j))}I.setRenderTarget(ge,me,be),I.setClearColor(Z,ee),Ve!==void 0&&($.viewport=Ve),I.toneMapping=Fe}function xn(x,B,J){let $=B.isScene===!0?B.overrideMaterial:null;for(let j=0,le=x.length;j<le;j++){let ge=x[j],{object:me,geometry:be,group:Fe}=ge,Ve=ge.material;Ve.allowOverride===!0&&$!==null&&(Ve=$),me.layers.test(J.layers)&&mh(me,B,J,be,Ve,Fe)}}function mh(x,B,J,$,j,le){w!==null&&j.isNodeMaterial&&w.setObject(x,j),x.onBeforeRender(I,B,J,$,j,le),x.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),j.onBeforeRender(I,B,J,$,x,le),j.transparent===!0&&j.side===pi&&j.forceSinglePass===!1?(j.side=Zt,j.needsUpdate=!0,I.renderBufferDirect(J,B,$,j,x,le),j.side=Gr,j.needsUpdate=!0,I.renderBufferDirect(J,B,$,j,x,le),j.side=pi):I.renderBufferDirect(J,B,$,j,x,le),x.onAfterRender(I,B,J,$,j,le)}function gh(x){let B=0;for(let J of x)J.texture!==null&&B++;return B}function Oa(x,B,J){B.isScene!==!0&&(B=hi);let $=ke.get(x),j=T.state.lights,le=T.state.shadowsArray,ge=j.state.version,me=re.getParameters(x,j.state,le,B,J,T.state.lightProbeGridArray),be=re.getProgramCacheKey(me),Fe=$.programs;$.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?B.environment:null,$.fog=B.fog;let Ve=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;$.envMap=qt.get(x.envMap||$.environment,Ve),$.envMapRotation=$.environment!==null&&x.envMap===null?B.environmentRotation:x.envMapRotation,Fe===void 0&&(x.addEventListener("dispose",xe),Fe=new Map,$.programs=Fe,$.programVariants=new Map);let tt=Fe.get(be);if(tt!==void 0){if($.currentProgram===tt&&$.lightsStateVersion===ge)return _h(x,me),tt}else me.uniforms=re.getUniforms(x),w!==null&&x.isNodeMaterial&&w.build(x,J,me),x.onBeforeCompile(me,I),tt=re.acquireProgram(me,be),Fe.set(be,tt),$.uniforms=me.uniforms;let we=$.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(we.clippingPlanes=H.uniform),_h(x,me),$.needsLights=np(x),$.lightsStateVersion=ge,$.needsLights&&(we.ambientLightColor.value=j.state.ambient,we.sunLights.value=j.state.sun,we.sunLightShadows.value=j.state.sunShadow,we.directionalLights.value=j.state.directional,we.directionalLightShadows.value=j.state.directionalShadow,we.spotLights.value=j.state.spot,we.spotLightShadows.value=j.state.spotShadow,we.rectAreaLights.value=j.state.rectArea,we.ltc_1.value=j.state.rectAreaLTC1,we.ltc_2.value=j.state.rectAreaLTC2,we.pointLights.value=j.state.point,we.pointLightShadows.value=j.state.pointShadow,we.hemisphereLights.value=j.state.hemi,we.sunShadowMatrix.value=j.state.sunShadowMatrix,we.sunShadowCascade.value=j.state.sunShadowCascade,we.directionalShadowMatrix.value=j.state.directionalShadowMatrix,we.spotLightMatrix.value=j.state.spotLightMatrix,we.spotLightMap.value=j.state.spotLightMap,we.pointShadowMatrix.value=j.state.pointShadowMatrix),$.numLightProbeGrids=gh(T.state.lightProbeGridArray),$.currentProgram=tt,$.uniformsList=null,tt}function ip(x,B,J,$,j){let le=ke.get(x),ge=le.currentProgram.id+","+$+","+j,me=le.programVariants.get(ge);return me===void 0?(me=Oa(x,B,J),le.programVariants.set(ge,me)):(le.currentProgram=me,le.uniformsList=null,le.outputColorSpace=$,le.toneMapping=j),me}function vh(x){if(x.uniformsList===null){let B=x.currentProgram.getUniforms();x.uniformsList=us.seqWithValue(B.seq,x.uniforms)}return x.uniformsList}function _h(x,B){let J=ke.get(x);J.outputColorSpace=B.outputColorSpace,J.batching=B.batching,J.batchingColor=B.batchingColor,J.instancing=B.instancing,J.instancingColor=B.instancingColor,J.instancingMorph=B.instancingMorph,J.skinning=B.skinning,J.morphTargets=B.morphTargets,J.morphNormals=B.morphNormals,J.morphColors=B.morphColors,J.morphTargetsCount=B.morphTargetsCount,J.numClippingPlanes=B.numClippingPlanes,J.numIntersection=B.numClipIntersection,J.vertexAlphas=B.vertexAlphas,J.vertexTangents=B.vertexTangents,J.toneMapping=B.toneMapping}function rp(x,B,J,$,j){B.isScene!==!0&&(B=hi),He.resetTextureUnits();let le=B.fog,ge=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?B.environment:null,me=L===null?I.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Ze.workingColorSpace,be=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Fe=qt.get($.envMap||ge,be),Ve=$.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,tt=!!J.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),we=!!J.morphAttributes.position,rt=!!J.morphAttributes.normal,_t=!!J.morphAttributes.color,ct=or;$.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(ct=I.toneMapping);let ft=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Mt=ft!==void 0?ft.length:0,Re=ke.get($),ei=T.state.lights;if(Ct===!0&&(Gt===!0||x!==G)){let ut=x===G&&$.id===X;H.setState($,x,ut)}let Dr=!1,Nr=!1;$.version===Re.__version?Re.needsLights&&Re.lightsStateVersion!==ei.state.version||j.isBatchedMesh&&Re.batching===!1||!j.isBatchedMesh&&Re.batching===!0||j.isBatchedMesh&&Re.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Re.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Re.instancing===!1||!j.isInstancedMesh&&Re.instancing===!0||j.isSkinnedMesh&&Re.skinning===!1||!j.isSkinnedMesh&&Re.skinning===!0||j.isInstancedMesh&&Re.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Re.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Re.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Re.instancingMorph===!1&&j.morphTexture!==null||Re.envMap!==Fe||$.fog===!0&&Re.fog!==le||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==H.numPlanes||Re.numIntersection!==H.numIntersection)||Re.vertexAlphas!==Ve||Re.vertexTangents!==tt||Re.morphTargets!==we||Re.morphNormals!==rt||Re.morphColors!==_t||Re.morphTargetsCount!==Mt||Re.numLightProbeGrids!==gh(T.state.lightProbeGridArray)?Dr=!0:(Re.outputColorSpace!==me||Re.toneMapping!==ct)&&(Nr=!0):(Dr=!0,Re.__version=$.version);let $t=Re.currentProgram;(Dr===!0||Nr===!0)&&($t=Nr===!0?ip($,B,j,me,ct):Oa($,B,j),w&&$.isNodeMaterial&&w.onUpdateProgram($,$t,Re));let Sn=!1,dr=!1,Ur=!1,it=$t.getUniforms(),kt=Re.uniforms;if(de.useProgram($t.program)&&(Sn=!0,dr=!0,Ur=!0),$.id!==X&&(X=$.id,dr=!0),Sn||G!==x){de.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),it.setValue(W,"projectionMatrix",x.projectionMatrix),it.setValue(W,"viewMatrix",x.matrixWorldInverse);let ut=it.map.cameraPosition;ut!==void 0&&ut.setValue(W,Et.setFromMatrixPosition(x.matrixWorld)),Ot.logarithmicDepthBuffer&&it.setValue(W,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&it.setValue(W,"isOrthographic",x.isOrthographicCamera===!0),G!==x&&(G=x,dr=!0,Ur=!0)}if(Re.needsLights&&(ei.state.sunShadowMap.length>0&&it.setValue(W,"sunShadowMap",ei.state.sunShadowMap,He),ei.state.directionalShadowMap.length>0&&it.setValue(W,"directionalShadowMap",ei.state.directionalShadowMap,He),ei.state.spotShadowMap.length>0&&it.setValue(W,"spotShadowMap",ei.state.spotShadowMap,He),ei.state.pointShadowMap.length>0&&it.setValue(W,"pointShadowMap",ei.state.pointShadowMap,He)),j.isSkinnedMesh){it.setOptional(W,j,"bindMatrix"),it.setOptional(W,j,"bindMatrixInverse");let ut=j.skeleton;ut&&(ut.boneTexture===null&&ut.computeBoneTexture(),it.setValue(W,"boneTexture",ut.boneTexture,He))}j.isBatchedMesh&&(it.setOptional(W,j,"batchingTexture"),it.setValue(W,"batchingTexture",j._matricesTexture,He),it.setOptional(W,j,"batchingIdTexture"),it.setValue(W,"batchingIdTexture",j._indirectTexture,He),it.setOptional(W,j,"batchingColorTexture"),j._colorsTexture!==null&&it.setValue(W,"batchingColorTexture",j._colorsTexture,He));let Ei=J.morphAttributes;if((Ei.position!==void 0||Ei.normal!==void 0||Ei.color!==void 0)&&Pe.update(j,J,$t),(dr||Re.receiveShadow!==j.receiveShadow)&&(Re.receiveShadow=j.receiveShadow,it.setValue(W,"receiveShadow",j.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&B.environment!==null&&(kt.envMapIntensity.value=B.environmentIntensity),kt.dfgLUT!==void 0&&(kt.dfgLUT.value=h1()),dr){if(it.setValue(W,"toneMappingExposure",I.toneMappingExposure),Re.needsLights&&ap(kt,Ur),le&&$.fog===!0&&Q.refreshFogUniforms(kt,le),Q.refreshMaterialUniforms(kt,$,Te,Ee,T.state.transmissionRenderTarget[x.id]),Re.needsLights&&Re.numLightProbeGrids>0){let ut=D,Yt=0;for(let Oi of T.state.lightProbeGridArray)Oi.texture!==null&&(ut.textures[Yt]=Oi.texture,ut.min[Yt]=Oi.boundingBox.min,ut.max[Yt]=Oi.boundingBox.max,ut.resolution[Yt]=Oi.resolution,ut.intensity[Yt]=Oi.intensity,Yt++);for(let Oi in ut)ut[Oi].length=Yt;kt.probesSH.value=ut.textures,kt.probesMin.value=ut.min,kt.probesMax.value=ut.max,kt.probesResolution.value=ut.resolution,kt.probesIntensity.value=ut.intensity}us.upload(W,vh(Re),kt,He)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(us.upload(W,vh(Re),kt,He),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&it.setValue(W,"center",j.center),it.setValue(W,"modelViewMatrix",j.modelViewMatrix),it.setValue(W,"normalMatrix",j.normalMatrix),it.setValue(W,"modelMatrix",j.matrixWorld),$.uniformsGroups!==void 0){let ut=$.uniformsGroups;for(let Yt=0,Oi=ut.length;Yt<Oi;Yt++){let xh=ut[Yt];ye.update(xh,$t),ye.bind(xh,$t)}}return $t}function ap(x,B){x.ambientLightColor.needsUpdate=B,x.sunLights.needsUpdate=B,x.sunLightShadows.needsUpdate=B,x.directionalLights.needsUpdate=B,x.directionalLightShadows.needsUpdate=B,x.pointLights.needsUpdate=B,x.pointLightShadows.needsUpdate=B,x.spotLights.needsUpdate=B,x.spotLightShadows.needsUpdate=B,x.rectAreaLights.needsUpdate=B,x.hemisphereLights.needsUpdate=B}function np(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(x,B,J){let $=ke.get(x);$.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),ke.get(x.texture).__webglTexture=B,ke.get(x.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:J,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,B){let J=ke.get(x);J.__webglFramebuffer=B,J.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(x,B=0,J=0){L=x,F=B,z=J;let $=null,j=!1,le=!1;if(x){let ge=ke.get(x);if(ge.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(W.FRAMEBUFFER,ge.__webglFramebuffer),Y.copy(x.viewport),oe.copy(x.scissor),ce=x.scissorTest,de.viewport(Y),de.scissor(oe),de.setScissorTest(ce),X=-1;return}else if(ge.__webglFramebuffer===void 0)He.setupRenderTarget(x);else if(ge.__hasExternalTextures)He.rebindTextures(x,ke.get(x.texture).__webglTexture,ke.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let Fe=x.depthTexture;if(ge.__boundDepthTexture!==Fe){if(Fe!==null&&ke.has(Fe)&&(x.width!==Fe.image.width||x.height!==Fe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(x)}}let me=x.texture;(me.isData3DTexture||me.isDataArrayTexture||me.isCompressedArrayTexture)&&(le=!0);let be=ke.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(be[B])?$=be[B][J]:$=be[B],j=!0):x.samples>0&&He.useMultisampledRTT(x)===!1?$=ke.get(x).__webglMultisampledFramebuffer:Array.isArray(be)?$=be[J]:$=be,Y.copy(x.viewport),oe.copy(x.scissor),ce=x.scissorTest}else Y.copy($e).multiplyScalar(Te).round(),oe.copy(Ce).multiplyScalar(Te).round(),ce=st;if(J!==0&&($=U),de.bindFramebuffer(W.FRAMEBUFFER,$)&&de.drawBuffers(x,$),de.viewport(Y),de.scissor(oe),de.setScissorTest(ce),j){let ge=ke.get(x.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+B,ge.__webglTexture,J)}else if(le){let ge=B;for(let me=0;me<x.textures.length;me++){let be=ke.get(x.textures[me]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+me,be.__webglTexture,J,ge)}}else if(x!==null&&J!==0){let ge=ke.get(x.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,ge.__webglTexture,J)}X=-1};function Mh(x){let B=ke.get(x);return(B.__readFormat!==x.format||B.__readType!==x.type)&&(B.__readFormat=x.format,B.__readType=x.type,B.__formatReadable=Ot.textureFormatReadable(x.format),B.__typeReadable=Ot.textureTypeReadable(x.type)),B}this.readRenderTargetPixels=function(x,B,J,$,j,le,ge,me=0){if(!(x&&x.isWebGLRenderTarget)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=ke.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ge!==void 0&&(be=be[ge]),Array.isArray(be)&&(be=be[0]),be){let Fe=de.getBoundFramebuffer(W.READ_FRAMEBUFFER);de.bindFramebuffer(W.READ_FRAMEBUFFER,be);try{let Ve=x.textures[me],tt=Ve.format,we=Ve.type;x.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+me);let rt=Mh(Ve);if(rt.__formatReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(rt.__typeReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=x.width-$&&J>=0&&J<=x.height-j&&W.readPixels(B,J,$,j,te.convert(tt),te.convert(we),le)}finally{de.bindFramebuffer(W.READ_FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(x,B,J,$,j,le,ge,me=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=ke.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ge!==void 0&&(be=be[ge]),Array.isArray(be)&&(be=be[0]),be)if(B>=0&&B<=x.width-$&&J>=0&&J<=x.height-j){let Fe=de.getBoundFramebuffer(W.READ_FRAMEBUFFER);de.bindFramebuffer(W.READ_FRAMEBUFFER,be);let Ve=x.textures[me],tt=Ve.format,we=Ve.type;x.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+me);let rt=Mh(Ve);if(rt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(rt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _t=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,_t),W.bufferData(W.PIXEL_PACK_BUFFER,le.byteLength,W.STREAM_READ),W.readPixels(B,J,$,j,te.convert(tt),te.convert(we),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),de.bindFramebuffer(W.READ_FRAMEBUFFER,Fe);let ct=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await af(W,ct,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,_t),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,le),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(_t),W.deleteSync(ct),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,B=null,J=0){let $=Math.pow(2,-J),j=Math.floor(x.image.width*$),le=Math.floor(x.image.height*$),ge=B!==null?B.x:0,me=B!==null?B.y:0;He.setTexture2D(x,0),de.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,J,0,0,ge,me,j,le),de.unbindTexture()},this.copyTextureToTexture=function(x,B,J=null,$=null,j=0,le=0){let ge,me,be,Fe,Ve,tt,we,rt,_t,ct=x.isCompressedTexture?x.mipmaps[le]:x.image;if(J!==null)ge=J.max.x-J.min.x,me=J.max.y-J.min.y,be=J.isBox3?J.max.z-J.min.z:1,Fe=J.min.x,Ve=J.min.y,tt=J.isBox3?J.min.z:0;else{let it=Math.pow(2,-j);ge=Math.floor(x.width*it),me=Math.floor(x.height*it),x.isDataArrayTexture?be=ct.depth:x.isData3DTexture?be=Math.floor(ct.depth*it):be=1,Fe=0,Ve=0,tt=0}$!==null?(we=$.x,rt=$.y,_t=$.z):(we=0,rt=0,_t=0);let ft=te.convert(B.format),Mt=te.convert(B.type),Re;B.isData3DTexture?(He.setTexture3D(B,0),Re=W.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(He.setTexture2DArray(B,0),Re=W.TEXTURE_2D_ARRAY):(He.setTexture2D(B,0),Re=W.TEXTURE_2D),de.activeTexture(W.TEXTURE0),de.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,B.flipY),de.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),de.pixelStorei(W.UNPACK_ALIGNMENT,B.unpackAlignment);let ei=de.getParameter(W.UNPACK_ROW_LENGTH),Dr=de.getParameter(W.UNPACK_IMAGE_HEIGHT),Nr=de.getParameter(W.UNPACK_SKIP_PIXELS),$t=de.getParameter(W.UNPACK_SKIP_ROWS),Sn=de.getParameter(W.UNPACK_SKIP_IMAGES);de.pixelStorei(W.UNPACK_ROW_LENGTH,ct.width),de.pixelStorei(W.UNPACK_IMAGE_HEIGHT,ct.height),de.pixelStorei(W.UNPACK_SKIP_PIXELS,Fe),de.pixelStorei(W.UNPACK_SKIP_ROWS,Ve),de.pixelStorei(W.UNPACK_SKIP_IMAGES,tt);let dr=x.isDataArrayTexture||x.isData3DTexture,Ur=B.isDataArrayTexture||B.isData3DTexture;if(x.isDepthTexture){let it=ke.get(x),kt=ke.get(B),Ei=ke.get(it.__renderTarget),ut=ke.get(kt.__renderTarget);de.bindFramebuffer(W.READ_FRAMEBUFFER,Ei.__webglFramebuffer),de.bindFramebuffer(W.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let Yt=0;Yt<be;Yt++)dr&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ke.get(x).__webglTexture,j,tt+Yt),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ke.get(B).__webglTexture,le,_t+Yt)),W.blitFramebuffer(Fe,Ve,Fe+ge,Ve+me,we,rt,we+ge,rt+me,W.DEPTH_BUFFER_BIT,W.NEAREST);de.bindFramebuffer(W.READ_FRAMEBUFFER,null),de.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(j!==0||x.isRenderTargetTexture||ke.has(x)){let it=ke.get(x),kt=ke.get(B);de.bindFramebuffer(W.READ_FRAMEBUFFER,O),de.bindFramebuffer(W.DRAW_FRAMEBUFFER,A);for(let Ei=0;Ei<be;Ei++)dr?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,it.__webglTexture,j,tt+Ei):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,it.__webglTexture,j),Ur?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,kt.__webglTexture,le,_t+Ei):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,kt.__webglTexture,le),j!==0?W.blitFramebuffer(Fe,Ve,Fe+ge,Ve+me,we,rt,we+ge,rt+me,W.COLOR_BUFFER_BIT,W.NEAREST):Ur?W.copyTexSubImage3D(Re,le,we,rt,_t+Ei,Fe,Ve,ge,me):W.copyTexSubImage2D(Re,le,we,rt,Fe,Ve,ge,me);de.bindFramebuffer(W.READ_FRAMEBUFFER,null),de.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Ur?x.isDataTexture||x.isData3DTexture?W.texSubImage3D(Re,le,we,rt,_t,ge,me,be,ft,Mt,ct.data):B.isCompressedArrayTexture?W.compressedTexSubImage3D(Re,le,we,rt,_t,ct.width,ct.height,be,ft,ct.data):W.texSubImage3D(Re,le,we,rt,_t,ge,me,be,ft,Mt,ct):x.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,le,we,rt,ge,me,ft,Mt,ct.data):x.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,le,we,rt,ct.width,ct.height,ft,ct.data):W.texSubImage2D(W.TEXTURE_2D,le,we,rt,ge,me,ft,Mt,ct);de.pixelStorei(W.UNPACK_ROW_LENGTH,ei),de.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Dr),de.pixelStorei(W.UNPACK_SKIP_PIXELS,Nr),de.pixelStorei(W.UNPACK_SKIP_ROWS,$t),de.pixelStorei(W.UNPACK_SKIP_IMAGES,Sn),le===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&W.generateMipmap(Re),de.unbindTexture()},this.initRenderTarget=function(x){ke.get(x).__webglFramebuffer===void 0&&He.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?He.setTextureCube(x,0):x.isData3DTexture?He.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?He.setTexture2DArray(x,0):He.setTexture2D(x,0),de.unbindTexture()},this.resetState=function(){F=0,z=0,L=null,de.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}};var At=(e,t,i)=>new K(e,t,i),Ni=e=>new Ue(e).convertLinearToSRGB(),ed=At(-.5,.72,.48).normalize(),It=e=>At(e[0],e[1],e[2]),u1=[0,1,2,3,5,6,8,9],zl=`uniform vec3 inks[5]; uniform float style; uniform float tm;
vec2 stir(vec2 p){ for(int i=0;i<4;i++){ float f=float(i); p+=vec2(sin(p.y*(1.25+f*.42)+tm*.10+f*2.1),cos(p.x*(1.1+f*.38)-tm*.08+f*1.3))*(.52/(1.+f*.42)); } return p; }
vec3 paper(vec2 p){ vec2 q=stir(p); if(style>.5&&style<1.5){ q.x+=.55*abs(fract(q.y*.62)*2.-1.); q.y+=.20*sin(q.x*3.2); } float v=q.x*1.15+.55*sin(q.y*1.3); if(style>1.5) v=length(fract(q*.62)-.5)*2.9+floor(q.x*.62)*1.7+floor(q.y*.62)*2.3+.12*q.x;
  float b=v*1.9, w=fwidth(b), f=fract(b); int i=int(mod(floor(b),5.)), j=int(mod(floor(b)+4.,5.)); float th=.5; vec3 c=mix(inks[j],inks[i],smoothstep(0.,clamp(w*1.3,.015,1.),f)); float vein=smoothstep(.055+w,.055-w*.3,abs(f-.32)); c=mix(c,inks[2],vein*.75); vec3 avg=(inks[0]+inks[1]+inks[2]+inks[3]+inks[4])*.2; return mix(c,avg,smoothstep(.35,1.3,w)); }`,Ts="uniform vec3 sky1,sky2,sun; vec3 env(vec3 d){ vec3 c=mix(sky2,sky1,smoothstep(-.05,.85,d.y)); c=mix(c,sky2*.62,smoothstep(.0,-.7,d.y)); float s=max(dot(d,sun),0.); c+=vec3(1.,.96,.86)*(smoothstep(.93,.97,s)*1.15+pow(s,6.)*.22); vec2 w=d.xz/max(.12,d.y+.35); float win=smoothstep(.62,.56,abs(w.x-.75))*smoothstep(.62,.56,abs(w.y+.35))*step(0.,d.y); c+=win*vec3(.5,.52,.55); return c; }",d1="float h2(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); } float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }",p1=`precision highp float; varying vec3 wp; uniform vec3 ctr,a,b,c; uniform float al; uniform mat3 inv; uniform int kind; uniform float tm; ${Ts}
float h3(vec3 p){ return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453); }
float n3(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }
vec4 inside(vec3 p){ float r=length(p.xy), g=atan(p.y,p.x);
  if(kind==0){ float q=g+p.z*1.9, m=abs(sin(q*1.5)); float d=smoothstep(.34,.10,m*(.35+r*1.2))*smoothstep(.80,.62,r)*smoothstep(.86,.6,abs(p.z)); float k=floor(mod(q*1.5/3.14159+.5,3.)); vec3 col=k<.5?a:k<1.5?b:mix(a,vec3(1.),.35); return vec4(mix(col,c,smoothstep(.22,.05,r)),d*.75); }
  if(kind==1){ float q=g*3.+p.z*6.5; float d1=smoothstep(.25,.8,sin(q))*smoothstep(.13,.04,abs(r-.70)), d2=smoothstep(.2,.7,sin(g*2.-p.z*5.))*smoothstep(.12,.03,abs(r-.42)), d3=smoothstep(.22,.12,r); float d=max(d1,max(d2,d3)); vec3 col=d1>d2&&d1>d3?mix(a,vec3(1.),.18*sin(q*2.)):d2>d3?b:c; return vec4(col,d*.85); }
  if(kind==2){ float n=n3(p*3.2+2.)*.6+n3(p*7.)*.4, d=smoothstep(.42,.75,n)*smoothstep(1.,.5,length(p)); vec3 col=mix(a,b,smoothstep(.45,.75,n3(p*2.4+9.))); vec3 s=p*13.; float st=h3(floor(s)), l=length(fract(s)-.5); if(st>.90) return vec4(vec3(1.,.97,.85)*(1.2+.5*sin(tm*3.+st*90.)),smoothstep(.32,.05,l)); return vec4(col*1.15,d*.42+.05); }
  if(kind==5){ float n=n3(p*3.+vec3(0,0,tm*.35))*.65+n3(p*7.-tm*.3)*.35, L=length(p); float d=smoothstep(.34,.62,n+.35*(1.-L)); return vec4(mix(a,b,smoothstep(.45,.8,n))*1.45+c*smoothstep(.75,.95,n+.3*(1.-L)),d*.6); }
  if(kind==6){ vec3 s=p*3.1+.3, i=floor(s); float h=h3(i), l=length(fract(s)-.5-.18*(vec3(h3(i+3.),h3(i+5.),h3(i+7.))-.5)), R=.16+.24*h; float d=smoothstep(R,R-.05,l)*step(.35,h); return vec4(mix(h>.7?a:b,vec3(1.),smoothstep(R*.55,R*.1,l)*.7),d*.6); }
  return vec4(0.); }
vec3 ink(vec3 p){ for(int i=0;i<4;i++){ float f=float(i); p+=vec3(sin(p.y*(2.6+f)+f),cos(p.z*(2.3+f)+f*2.),sin(p.x*(2.4+f)-f))*(.30/(1.+f*.5)); } float v=p.x*2.4+p.y*1.1, f=fract(v), w=fwidth(v)*1.2; int i=int(mod(floor(v),3.)); vec3 q=i==0?a:i==1?b:c, l=i==0?c:i==1?a:b; q=mix(l,q,smoothstep(0.,max(w,.02),f)); return mix(q,vec3(1.,.98,.93),smoothstep(.07,.03,abs(f-.35))*.8); }
void main(){ vec3 N=normalize(wp-ctr), I=normalize(wp-cameraPosition), Rf=reflect(I,N); float fr=.045+.955*pow(1.-max(dot(-I,N),0.),4.2); vec3 res;
  vec3 o=inv*N; float dif=max(dot(N,sun),0.), hal=.5+.5*N.y;
  if(kind==3||kind==7){ vec3 q; if(kind==3) q=ink(o); else { float g=atan(o.y,o.x)*.9549297; int i=int(mod(floor(g+3.),6.)); q=(i&1)==1?vec3(.98,.96,.9):i==0?a:i==2?b:c; float e=abs(fract(g)-.5); q=mix(q,vec3(.98,.96,.9),smoothstep(.94,.95,abs(o.z))); } res=q*(.42+.42*hal+.42*dif)+env(Rf)*fr*.75; }
  else if(kind==4){ vec3 e=env(Rf); float br=.5+.5*sin(o.z*90.); res=mix(e*mix(vec3(.72),a,.42),vec3(.05),.10*br)*(.62+.5*hal); float band=smoothstep(.16,.14,abs(o.z)); res=mix(res,b*(.35+.6*dif+.35*hal),band*.9)+pow(max(dot(Rf,sun),0.),60.)*1.2; }
  else { vec3 d=inv*refract(I,N,.68); float L=-2.*dot(o,d); vec4 acc=vec4(0.); for(int i=0;i<STEPS;i++){ vec3 p=o+d*L*(float(i)+.5)/float(STEPS); vec4 s=inside(p); s.a=1.-pow(1.-min(s.a*min(1.,L*.75),.98),16./float(STEPS)); float lit=kind==5?1.:.72+.5*max(0.,dot(normalize(p+1e-3),inv*sun)); acc.rgb+=(1.-acc.a)*s.a*s.rgb*lit; acc.a+=(1.-acc.a)*s.a; if(acc.a>.97) break; }
    vec3 tint=kind==2?mix(vec3(.10,.10,.24),c*.35,.4):kind==5?mix(vec3(.16,.05,.05),a*.4,.4):mix(vec3(1.),c,kind==6?.34:.16); vec3 back=env(normalize(refract(I,N,.68)+vec3(0,-.25,0)))*tint; back*=.72+.5*pow(max(0.,dot(N,-sun)),1.5); res=acc.rgb+back*(1.-acc.a)*.92; res+=env(Rf)*fr; }
  float sp=max(dot(Rf,sun),0.); res+=vec3(1.,.98,.92)*(smoothstep(.985,.993,sp)*.95+pow(sp,30.)*.25); gl_FragColor=vec4(al<1.?mix(res,vec3(1.),.12+.4*fr):res,min(1.,al+fr*.6)); }`,f1="varying vec3 wp; void main(){ vec4 p=modelMatrix*vec4(position,1.); wp=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",Es=class{constructor(t){this.c=t;let i=this.r=new Qu({canvas:t,antialias:!0,powerPreference:"high-performance"});i.outputColorSpace=ya,this.pr=Math.min(devicePixelRatio||1,1.75),i.setPixelRatio(this.pr),this.s=new Nl,this.cam=new di(62,1,.2,4e3),this.cp=At(0,0,0),this.ct=At(0,0,0),this.cu=At(0,1,0),this.shake=0,this.slow=0;let r=this.u={inks:{value:Array.from({length:5},()=>new Ue)},style:{value:0},tm:{value:0},sky1:{value:new Ue},sky2:{value:new Ue},sun:{value:ed},w0:{value:new Ue},w1:{value:new Ue},rail:{value:new Ue},dark:{value:new Ue},front:{value:1e6},map:{value:0},fin:{value:0},sta:{value:0},fog:{value:new Qe(150,620)},rip:{value:Array.from({length:6},()=>At(0,0,99))},ps:{value:-99}},a=(l,h,c)=>{let d=new Wt(l,h);return d.frustumCulled=!1,d.renderOrder=c||0,this.s.add(d),d};this.sky=a(new Ss(900,24,16),new Bt({uniforms:r,side:Zt,depthWrite:!1,vertexShader:"varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position.z=gl_Position.w*.99999; }",fragmentShader:`precision highp float; varying vec3 d; ${zl} ${Ts} void main(){ vec3 n=normalize(d); vec3 c=mix(sky2,sky1,smoothstep(.0,.62,n.y)); vec2 p=n.xz/(n.y+.42)*2.1+7.; vec2 q=stir(p); float v=q.x*1.3+.6*sin(q.y*1.2), f=fract(v), w=fwidth(v); float band=smoothstep(0.,w+.02,f)*smoothstep(.55+w,.55,f); c=mix(c,mix(sky1,vec3(1.),.30),band*.34*smoothstep(.02,.22,n.y)); float s=max(dot(n,sun),0.); c=mix(c,vec3(1.,.98,.9),smoothstep(.9915,.993,s)*.95); c+=vec3(1.,.9,.7)*pow(s,9.)*.16; gl_FragColor=vec4(c,1.); }`}),-5),this.sheet=a(new Aa(2,2,1,1),new Bt({uniforms:r,vertexShader:"varying vec3 w; void main(){ vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:`precision highp float; varying vec3 w; ${zl} uniform vec3 sky1,sky2,sun; uniform float map; uniform vec2 fog; uniform vec3 rip[6]; void main(){ vec2 p=w.xz*.021; float gl=0.; for(int i=0;i<6;i++){ float t=rip[i].z; if(t<3.){ vec2 e=w.xz-rip[i].xy; float l=length(e), k=sin((l-t*13.)*.9)*exp(-abs(l-t*13.)*.16)*(1.-t/3.); p+=normalize(e+.001)*k*.10; gl+=k; } } vec3 c=paper(p); float dist=length(cameraPosition-w); vec3 V=normalize(cameraPosition-w); c+=max(0.,gl)*.12; c=mix(c,sky1,.18*pow(1.-max(V.y,0.),3.)); c=mix(c,inks[1],map*.72); c=mix(c,sky2,smoothstep(fog.x,fog.y,dist)*.92*(1.-map)); gl_FragColor=vec4(c,1.); }`}),-4),this.wood=new Bt({uniforms:r,side:pi,vertexShader:"attribute vec4 q; varying vec3 n,w; varying vec4 v; void main(){ n=normal; w=position; v=q; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`precision highp float; varying vec3 n,w; varying vec4 v; uniform vec3 w0,w1,rail,dark; uniform float front,map,fin,sta,tm; uniform vec2 fog; ${d1} ${Ts}
      void main(){ if(v.x>front) discard; vec3 N=normalize(n), I=normalize(w-cameraPosition); if(dot(N,I)>0.) N=-N; float dist=length(w-cameraPosition), near=smoothstep(110.,12.,dist); vec3 c; float gloss=.25;
        if(v.z<.5){ float g=vn(vec2(v.y*3.2+sin(v.x*.05)*1.5,v.x*.10)), g2=vn(vec2(v.y*15.,v.x*.35)); c=mix(w0,w1,.10+.26*smoothstep(.45,.8,g)*near+.16*(g2-.5)*near); float pl=fract(v.x/12.); c=mix(c,w1*.55,smoothstep(.012,.006,abs(pl-.5))*near*.8); float side=abs(v.y); c*=1.-.16*smoothstep(2.6,6.4,side);
          if(abs(v.x-fin-1.8)<1.8) c=mix(dark,vec3(1.,.98,.92),step(.5,fract(floor((v.x-fin)/.9)*.5+floor(v.y/.9)*.5))); if(abs(v.x-sta)<.3) c=vec3(1.,.98,.92);
          }
        else if(v.z<1.5){ float lv=v.w; c=mix(rail,vec3(1.,.98,.92),.72*step(.86,fract(v.x/9.))); gloss=.5; if(lv>.5){ vec3 k=lv<1.5?vec3(1.,.76,.2):vec3(.93,.2,.16); c=mix(k,vec3(1.,.98,.92),step(.5,fract(v.x*.28))); } }
        else { c=w1*mix(.62,.8,vn(vec2(v.y*4.,v.x*.12))); gloss=.08; }
        float d=dot(N,sun); c*=.72+.13*N.y+.33*smoothstep(-.1,.75,d); vec3 R=reflect(I,N); float fr=.03+.6*pow(1.-max(dot(-I,N),0.),5.); c+=env(R)*fr*gloss*1.6; c+=vec3(1.,.96,.86)*pow(max(dot(R,sun),0.),38.)*gloss*1.1;
        if(map>0.&&v.z<1.5){ vec3 m=v.w<.5?vec3(1.,.98,.92):v.w<1.5?vec3(1.,.76,.2):vec3(.93,.2,.16); c=mix(c,v.z>.5?dark:m,map); } c=mix(c,sky2,smoothstep(fog.x,fog.y,dist)*.92*(1.-map)); gl_FragColor=vec4(c,1.); }`}),this.brass=new Bt({uniforms:Object.assign({tint:{value:Ni("#e0a83e")}},r),vertexShader:`varying vec3 n,w; void main(){ mat4 m=modelMatrix;
#ifdef USE_INSTANCING
m=m*instanceMatrix;
#endif
vec4 p=m*vec4(position,1.); w=p.xyz; n=normalize(mat3(m)*normal); gl_Position=projectionMatrix*viewMatrix*p; }`,fragmentShader:`precision highp float; varying vec3 n,w; uniform vec3 tint; uniform vec2 fog; ${Ts} void main(){ vec3 N=normalize(n), I=normalize(w-cameraPosition), R=reflect(I,N); vec3 c=tint*(.38+.3*N.y+.4*max(dot(N,sun),0.))+env(R)*tint*.55; c+=pow(max(dot(R,sun),0.),40.); c=mix(c,sky2,smoothstep(fog.x,fog.y,length(w-cameraPosition))*.92); gl_FragColor=vec4(c,1.); }`}),this.ball=new Ss(1,44,30),this.mb=Array.from({length:6},()=>this.marble(this.s,r)),this.orbM=this.marbleMat(r),this.orbs=Array.from({length:9},()=>{let l=this.orbM.clone();l.uniforms=Object.assign({},this.orbM.uniforms,{ctr:{value:At(0,0,0)},inv:{value:new Ge},a:{value:new Ue},b:{value:new Ue},c:{value:new Ue},kind:{value:0}});let h=new Wt(this.ball,l);return this.s.add(h),h}),this.barM=new Bt({uniforms:r,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:pi,vertexShader:"attribute vec3 bar; attribute vec3 co; varying vec3 b,c; void main(){ b=bar; c=co; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:"precision highp float; varying vec3 b,c; uniform float ps; void main(){ float g=ps-b.z, lit=step(0.,g)*exp(-max(g,0.)*.22); float e=max(smoothstep(.72,.95,abs(b.x)),smoothstep(.62,.95,abs(b.y))); vec3 q=mix(c,vec3(1.,.99,.94),lit*.75); q=mix(q,c*.62,e*(1.-lit)); q+=.16*smoothstep(.5,.1,abs(b.y+.25)); if(length(vec2((abs(b.x)-.88)*9.,b.y*1.1))<.5) q=vec3(1.,.96,.86); gl_FragColor=vec4(q+lit*.12,1.); }"}),this.airM=new Bt({transparent:!0,depthWrite:!1,uniforms:{k:{value:0}},vertexShader:"varying float e; void main(){ e=position.z+.5; gl_Position=projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(position,1.); }",fragmentShader:"precision highp float; varying float e; uniform float k; void main(){ gl_FragColor=vec4(1.,1.,1.,k*smoothstep(0.,.5,e)*smoothstep(1.,.5,e)); }"}),this.air=new Ul(new xs(.035,.035,1,5,6,!0).rotateX(Math.PI/2),this.airM,34),this.air.frustumCulled=!1,this.s.add(this.air),this.gust=Array.from({length:34},()=>[-99,0,0]),this.sh=this.mb.map(()=>{let l=new Wt(new Aa(2,2),new Bt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,side:pi,uniforms:{c:{value:new Ue},k:{value:1},g:{value:1}},vertexShader:"varying vec2 u; void main(){ u=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 u; uniform vec3 c; uniform float k,g; void main(){ float r=length(u), s=smoothstep(1.,.35,r), l=smoothstep(.42,.0,length(u-vec2(.16,.12)))*g; gl_FragColor=vec4(mix(vec3(.05,.03,.06),mix(c,vec3(1.),.45),l),(s*.5+l*.35)*k); }"}));return l.frustumCulled=!1,this.s.add(l),l});let n=420,o=this.fx={n,i:0,p:new Float32Array(n*3),v:new Float32Array(n*3),l:new Float32Array(n),L:new Float32Array(n).fill(1),z:new Float32Array(n),b:new Float32Array(n),c:new Float32Array(n*3),g:new Float32Array(n)},s=new Si;s.setAttribute("position",new xi(o.p,3)),s.setAttribute("sz",new xi(o.z,1)),s.setAttribute("co",new xi(o.c,3)),o.m=new Bt({uniforms:{k:{value:1}},vertexShader:"attribute float sz; attribute vec3 co; varying vec3 c; uniform float k; void main(){ c=co; vec4 p=viewMatrix*vec4(position,1.); gl_PointSize=min(k*.06,sz*k/max(.6,-p.z)); gl_Position=projectionMatrix*p; }",fragmentShader:"varying vec3 c; void main(){ vec2 u=gl_PointCoord-.5; if(length(u)>.5) discard; gl_FragColor=vec4(c+smoothstep(.2,.05,length(u+vec2(.15,.15)))*.5,1.); }"}),this.pt=new Ru(s,o.m),this.pt.frustumCulled=!1,this.s.add(this.pt)}marbleMat(t,i){return new Bt({defines:{STEPS:i?44:16},uniforms:{sky1:t.sky1,sky2:t.sky2,sun:t.sun,tm:t.tm,al:{value:1},ctr:{value:At(0,0,0)},inv:{value:new Ge},a:{value:new Ue},b:{value:new Ue},c:{value:new Ue},kind:{value:0}},vertexShader:f1,fragmentShader:p1})}marble(t,i,r){let a=new Wt(this.ball,this.marbleMat(i,r));return a.frustumCulled=!1,a.scale.setScalar(ai),t.add(a),{m:a,u:a.material.uniforms,q:new oi().setFromAxisAngle(At(.4,.8,.45).normalize(),Math.random()*6)}}dress(t,i){t.u.kind.value=i.kind;for(let r of"abc")t.u[r].value.copy(Ni(ti[i[r]]))}turn(t){t.m.quaternion.copy(t.q),t.u.ctr.value.copy(t.m.position),t.u.inv.value.setFromMatrix4(new dt().makeRotationFromQuaternion(t.q)).transpose()}size(){let t=this.c.clientWidth,i=this.c.clientHeight;t&&(t!==this.w||i!==this.h)&&(this.w=t,this.h=i,this.r.setSize(t,i,!1))}paint(t,i){let r=i||this.u;t.inks.forEach((a,n)=>r.inks.value[n].copy(Ni(a))),r.style.value=t.style,r.sky1.value.copy(Ni(t.sky[0])),r.sky2.value.copy(Ni(t.sky[1])),r.w0&&(r.w0.value.copy(Ni(t.wood[0])),r.w1.value.copy(Ni(t.wood[1])),r.rail.value.copy(Ni(t.rail)),r.dark.value.copy(Ni(t.ink)))}pics(t,i,r){let a=this.w,n=this.h,o=this.r,s=[];this.w=this.h=r,o.setPixelRatio(1),o.setSize(r,r,!1);let l=this.size;this.size=()=>{};let h=document.createElement("canvas");h.width=h.height=r;let c=h.getContext("2d");return t.forEach((d,u)=>{this.db&&this.db.q.set(.31,.45,.12,.83).normalize(),this.dl=null,this.desk(d,0,4e3+u*7e3,i,{},1,1.32),c.drawImage(this.c,0,0),s.push(h.toDataURL("image/jpeg",.86))}),this.size=l,o.setPixelRatio(this.pr),this.w=0,this.h=0,this.dl=null,this.size(),s}load(t,i,r){this.M=t,this.pal=i,this.paint(i),this.looks=r,this.tint=r.map(w=>ti[w.a]);let a=this.u,n=this.s;a.fin.value=t.finish,a.sta.value=t.start+16,this.g&&(n.remove(this.g),this.g.traverse(w=>{w.geometry&&w.geometry!==this.ball&&w.geometry.dispose()}));let o=this.g=new va;n.add(o),n.background=a.sky2.value,r.forEach((w,U)=>{this.dress(this.mb[U],w);let O=Ni(ti[w.a]);this.sh[U].material.uniforms.c.value.copy(O),this.sh[U].material.uniforms.g.value=[3,4,7].includes(w.kind)?0:1}),a.rip.value.forEach(w=>{w.z=99}),a.ps.value=-99;let s=w=>{let U=[],O=1-w;for(let z=0;z<=18;z++){let L=Oe(-Ft,Ft,z/18);U.push([L,Ba(L)*O,0])}let A=Ba(Ft)*O,F=z=>[[0,.03],[-.04,.72],[.12,.98],[.36,.98],[.5,.05]].map(([L,X])=>[z*(Ft+L),A+X,1]);U.push(...F(1));for(let z=0;z<=8;z++){let L=Oe(Ft+.5,-Ft-.5,z/8);U.push([L,Ba(L*.93)*O-.55+.35*Math.pow(Math.abs(L)/(Ft+.5),6),2])}return U.push(...F(-1).reverse()),U},l=s(0),h=l.length,c=w=>w.map((U,O)=>{let A=w[(O+h-1)%h],F=w[(O+1)%h];A[2]!==U[2]&&(A=U),F[2]!==U[2]&&(F=U);let z=F[0]-A[0],L=F[1]-A[1],X=Math.hypot(z,L)||1;return[-L/X,z/X]}),d=c(l),u=w=>{for(let U of t.corners)if(w>=U.a-14&&w<=U.b)return U.level;return 0},g=[],v=[],_=[],p=[],f=0,E=()=>{if(f>1){let w=new Si;w.setAttribute("position",new bt(g,3)),w.setAttribute("normal",new bt(v,3)),w.setAttribute("q",new bt(_,4)),w.setIndex(p),o.add(new Wt(w,this.wood))}g=[],v=[],_=[],p=[],f=0},D=w=>{let U=t.flat(w),O=U>0?s(U):l,A=U>0?c(O):d,F=t.pos(w),z=t.right(w),L=t.up(w),X=u(w);if(O.forEach(([G,Y,oe],ce)=>{g.push(F[0]+z[0]*G+L[0]*Y,F[1]+z[1]*G+L[1]*Y,F[2]+z[2]*G+L[2]*Y);let[Z,ee]=A[ce];v.push(z[0]*Z+L[0]*ee,z[1]*Z+L[1]*ee,z[2]*Z+L[2]*ee),_.push(w,G,oe,X)}),f)for(let G=0;G<h;G++){let Y=(f-1)*h+G,oe=(f-1)*h+(G+1)%h;p.push(Y,Y+h,oe,oe,Y+h,oe+h)}f++},R=()=>{let w=(f-1)*h,U=O=>w+32-Math.round(O*8/18);for(let O=0;O<18;O++)p.push(w+O,w+O+1,U(O),w+O+1,U(O+1),U(O))};for(let w=0;w<=t.len+.01;w+=gt){if(t.jumps.find(O=>w>O.s+.01&&w<O.s+O.gap-.01)){f&&(R(),E());continue}D(Math.min(w,t.len-.01)),f===1&&R(),f>34&&(E(),D(w))}R(),E();let T=new ji,b=(w,U,O)=>{if(!U.length)return;let A=new Ul(w,this.brass,U.length);return A.frustumCulled=!1,U.forEach((F,z)=>{O(F),T.updateMatrix(),A.setMatrixAt(z,T.matrix)}),o.add(A),A},m=w=>{T.position.copy(It(t.at(w.s,w.d,.55))),T.quaternion.setFromUnitVectors(At(0,1,0),It(t.up(w.s))),T.scale.setScalar(1)};if(b(new xs(.36,.42,1.3,14),t.pegs,m),b(new Ss(.5,14,10),t.pegs,w=>{m(w),T.position.addScaledVector(It(t.up(w.s)),.75)}),t.chimes.length){let w=new Si,U=[],O=[],A=[],F=[],z=new Map;for(let X of t.chimes){let G=Math.round(X.s*20);z.set(G,[...z.get(G)||[],X.n])}for(let[X,G]of z){let Y=X/20;G.sort((oe,ce)=>oe-ce),G.forEach((oe,ce)=>{let Z=Oe(-5.75,5.75,ce/G.length),ee=Oe(-5.75,5.75,(ce+1)/G.length)-(ce<G.length-1?.15:0),ue=Ni(ti[u1[oe]]),Ee=Math.max(4,Math.round(14/G.length)),Te=U.length/3;for(let ne=0;ne<=Ee;ne++)for(let Ne=0;Ne<2;Ne++)U.push(...t.at(Y-.62+Ne*1.24,Oe(Z,ee,ne/Ee),.05)),O.push(ne/Ee*2-1,Ne*2-1,Y),A.push(ue.r,ue.g,ue.b);for(let ne=0;ne<Ee;ne++)F.push(Te+ne*2,Te+ne*2+1,Te+ne*2+2,Te+ne*2+1,Te+ne*2+3,Te+ne*2+2)})}w.setAttribute("position",new bt(U,3)),w.setAttribute("bar",new bt(O,3)),w.setAttribute("co",new bt(A,3)),w.setIndex(F);let L=new Wt(w,this.barM);L.frustumCulled=!1,o.add(L)}let y=[];for(let w=8;w<t.len;w+=27)!t.gapAt(w)&&!t.loopAt(w)&&y.push(w);let I=w=>{let U=t.pos(w);for(let O=0;O<t.n;O+=3){let A=t.P[O];if(Math.abs(O*gt-w)>24&&A[1]<U[1]-3&&Math.hypot(U[0]-A[0],U[2]-A[2])<8.8)return!1}return!0};b(new xs(.28,.4,1,9),y.filter(I),w=>{let U=t.at(w,0,-.6),O=t.sea(U[2]);T.position.set(U[0],(U[1]+O)/2,U[2]),T.quaternion.identity(),T.scale.set(1,U[1]-O,1)});let N=pr(t.seed+5);this.orbs.forEach((w,U)=>{let O=(U+.3+N()*.5)/9*t.len,A=U&1?1:-1,F=t.pos(O),z=t.right(O),L=4+N()*9,X=A*(34+N()*60);w.position.set(F[0]+z[0]*X,F[1]+(N()-.35)*26,F[2]+z[2]*X),w.scale.setScalar(L),w.userData={y:w.position.y,p:N()*6,q:new oi().setFromAxisAngle(At(N()-.5,1,N()-.5).normalize(),N()*6)};let G=w.material.uniforms;G.kind.value=[0,1,6,2,0,1,6,0,1][U],G.a.value.copy(a.inks.value[1]),G.b.value.copy(a.inks.value[3]),G.c.value.copy(a.inks.value[4])}),this.first=!0,this.fx.l.fill(0),this.fx.z.fill(0)}plan(t,i,r){let a=this.w,n=this.h,o=Math.min(devicePixelRatio||1,2),s=this.M;t.width!==Math.round(a*o)&&(t.width=Math.round(a*o),t.height=Math.round(n*o));let l=t.getContext("2d");if(l.setTransform(o,0,0,o,0,0),l.clearRect(0,0,a,n),r<=0)return;l.globalAlpha=r,this.cam.updateMatrixWorld();let h=At(0,0,0),c=g=>(h.set(...s.P[g]).project(this.cam),[(h.x+1)/2*a,(1-h.y)/2*n]),d=Se(Math.floor(i/gt),2,s.n-1),u=(g,v,_,p)=>{l.beginPath();for(let f=g;f<=v;f+=2){let E=c(f);f===g?l.moveTo(...E):l.lineTo(...E)}l.lineWidth=_,l.strokeStyle=p,l.stroke()};l.lineJoin=l.lineCap="round",u(0,d,13,this.pal.ink),u(0,d,8,"#fff8ea"),l.lineCap="butt";for(let g of s.corners)g.level&&g.a/gt<d&&u(Math.floor(g.a/gt),Math.min(d,Math.ceil(g.b/gt)),8,g.level===2?"#ff5a48":"#ffc23c");for(let g of s.loops)if(g.s/gt<d){let v=c(Math.round((g.s+g.len/2)/gt));l.beginPath(),l.arc(v[0],v[1],7.5,0,7),l.fillStyle=this.pal.rail,l.fill(),l.lineWidth=3,l.strokeStyle=this.pal.ink,l.stroke()}l.globalAlpha=1}puff(t,i,r,a,n,o){let s=this.fx,l=s.i=(s.i+1)%s.n;s.p.set(t,l*3),s.v.set(i,l*3),s.l[l]=s.L[l]=a,s.b[l]=s.z[l]=r,s.g[l]=o??18,s.c.set([n.r,n.g,n.b],l*3)}splash(t,i){this.u.rip.value.reduce((n,o)=>n.z>o.z?n:o).set(t[0],t[2],0);for(let n=0;n<46;n++){let o=Math.random()*6.28,s=3+Math.random()*7;this.puff([t[0],t[1]+.3,t[2]],[Math.cos(o)*s,8+Math.random()*13,Math.sin(o)*s],.3+Math.random()*.7,.9+Math.random()*.7,n%3?this.u.inks.value[n%5]:i)}}glint(t,i,r){let a=new Ue(1,1,.95);for(let n=0;n<i;n++)this.puff([t[0],t[1]+.3,t[2]],[(Math.random()-.5)*12*r,2+Math.random()*6*r,(Math.random()-.5)*12*r],.07+Math.random()*.12,.25+Math.random()*.3,n&1?a:this.u.rail.value)}frame(t,i,r,a,n){this.size();let o=this.M;if(!o||!this.w)return;let s=t.me,l=this.u,h=this.w<this.h,c=a==="map"?1:a==="dive"?1-Pt(0,.5,n):0;l.tm.value=r*.001,l.map.value=c,l.fog.value.set(150+c*4e3,620+c*9e3),l.rip.value.forEach(L=>{L.z+=i}),l.ps.value=s.s;for(let L=t.all.length;L<6;L++)this.mb[L].m.visible=this.sh[L].visible=!1;t.all.forEach((L,X)=>{let G=this.mb[X],Y=It(L.p),oe=It(o.up(L.s)),ce=It(o.fwd(L.s)),Z=It(o.right(L.s)),ee=L.fell>0?It(L.fv||[0,0,0]):ce.clone().multiplyScalar(L.v).addScaledVector(Z,L.w),ue=oe.clone().cross(ee),Ee=ue.length();Ee>.01&&i&&G.q.premultiply(new oi().setFromAxisAngle(ue.divideScalar(Ee),Ee*i*Zi/ai*.8)).normalize(),G.m.position.copy(Y),this.turn(G);let Te=c<.7&&Math.abs(L.s-s.s)<420&&!(L.fell>0&&L.wet)&&!(L.ghost>0&&Math.floor(L.ghost*9)&1);G.m.visible=Te,G.gh!==!!L.gst&&(G.gh=!!L.gst,G.m.material.transparent=G.gh,G.u.al.value=G.gh?.42:1,G.m.renderOrder=G.gh?3:0,G.m.material.needsUpdate=!0);let ne=this.sh[X],Ne=o.at(L.s,L.d,.04),$e=o.gapAt(L.s);if(ne.visible=Te&&L.fell<=0&&!$e,ne.visible){let Ce=Math.max(0,L.p[1]-Ne[1]-ai),st=Se(L.d/Ft,-1,1),jt=oe.clone().addScaledVector(Z,-st*st*Math.sign(st)*.88*(1-o.flat(L.s))).normalize();ne.position.set(...Ne);let Rt=ce.clone().cross(jt).normalize();ne.quaternion.setFromRotationMatrix(new dt().makeBasis(Rt,jt.clone().cross(Rt),jt)),ne.scale.setScalar(1.05+Ce*.12),ne.material.uniforms.k.value=1/(1+Ce*.35)}});let d=c||a==="end"||s.fell>0?0:Pt(26,42,s.v);if(this.air.visible=d>.01,this.airM.uniforms.k.value=d*.55,this.air.visible){let L=new dt;this.gust.forEach((X,G)=>{(X[0]<s.s-9||X[0]>s.s+95)&&(X[0]=s.s+18+Math.random()*70,X[1]=(Math.random()<.5?-1:1)*(4+Math.random()*6.5),X[2]=1.6+Math.random()*6.5);let Y=Se(X[0],1,o.len-2),oe=It(o.fwd(Y)),ce=It(o.right(Y)),Z=It(o.up(Y)),ee=It(o.pos(Y)).addScaledVector(ce,X[1]).addScaledVector(Z,X[2]);L.makeBasis(ce,Z,oe.multiplyScalar(2+s.v*.11)).setPosition(ee),this.air.setMatrixAt(G,L)}),this.air.instanceMatrix.needsUpdate=!0}this.orbs.forEach(L=>{let X=L.userData;L.visible=c<.4,L.position.y=X.y+Math.sin(r*5e-4+X.p)*2;let G={m:L,u:L.material.uniforms,q:X.q};X.q.premultiply(new oi().setFromAxisAngle(At(.2,1,.1).normalize(),i*.12)),this.turn(G)});let u=this.fx;for(let L=0;L<u.n;L++)if(u.l[L]>0){u.l[L]-=i,u.v[L*3+1]-=u.g[L]*i;for(let X=0;X<3;X++)u.p[L*3+X]+=u.v[L*3+X]*i;u.z[L]=u.l[L]<=0?0:u.b[L]*Math.min(1,u.l[L]/u.L[L]*1.8)}let g=this.pt.geometry.attributes;g.position.needsUpdate=g.sz.needsUpdate=g.co.needsUpdate=!0,u.m.uniforms.k.value=this.h*this.pr*.6;let v=At(0,0,0),_=At(0,0,0),p=At(0,1,0),f=62,E=()=>{let L=o.loopAt(s.s)||o.loopAt(s.s+7)||o.loopAt(s.s-6),X=(h?8:7.2)+s.v*.02+s.draft*.3,G=Math.max(1,s.s-X),Y=It(o.up(G)),oe=L?2.9:3.8;if(s.fell>0){v.copy(this.cp),_.set(...s.p),p.copy(this.cu),f=66;return}v.copy(It(o.at(G,s.d*.55,0))).addScaledVector(Y,oe);let ce=s.s+7+s.v*.12,Z=It(o.at(Math.min(o.len-2,ce),s.d*.35,.9));if(_.copy(Z).lerp(It(s.p),L?.62:.35),s.air){let ee=o.at(s.s,s.d,ai)[1],ue=Se(s.p[1]-ee,-2,6);v.y+=ue*.7,_.y+=ue*.5}p.copy(It(o.up(s.s))).lerp(At(0,1,0),L?0:.35).normalize(),f=(h?66:54)+Pt(10,42,s.v)*24,s.fell<=0&&!s.air&&(this.shake=Math.max(this.shake,Pt(30,43,s.v)*.17))},D=(o.x0+o.x1)/2,R=(o.z0+o.z1)/2,T=o.pos(o.len/2)[1],b=Math.tan(30*Math.PI/180),m=o.z1-o.z0+60,y=o.x1-o.x0+60,I=this.w/this.h,N=h?Math.max(m/2/b/.7,y/2/b/I):Math.max(m/2/b/I,y/2/b),w=L=>{v.set(D,T+N*L,R+(h?N*.115:0)),_.set(D,T,R+(h?N*.115:0)),p.set(h?0:1,0,h?-1:0)};this.cam.far=Math.max(2600,N*1.6);let U=1;if(a==="map")w(Oe(1,.94,n)),f=60;else if(a==="dive"){E();let L=v.clone(),X=_.clone(),G=p.clone(),Y=f;w(.94);let oe=Pt(0,1,n);_.lerp(X,Pt(0,.6,n)),p.lerp(G,Pt(.1,.7,n)).normalize(),v.lerp(L,Math.pow(oe,.85)),f=Oe(60,Y,oe)}else if(a==="end"){let L=It(o.up(s.s)),X=r*3e-4;_.set(...s.p),v.copy(It(o.at(Se(s.s+Math.cos(X)*5,1,o.len-1),Se(s.d+Math.sin(X)*4.4,-4.6,4.6),2.9))),_.addScaledVector(L,.1),p.copy(L),f=44,s.pos<4&&Math.random()<i*24&&this.puff([_.x+(Math.random()-.5)*6,_.y+5,_.z+(Math.random()-.5)*6],[(Math.random()-.5)*2,-.5,(Math.random()-.5)*2],.1+Math.random()*.14,3,l.inks.value[Math.floor(Math.random()*5)],1.6)}else E(),U=0;this.first||U?(this.cp.copy(v),this.ct.copy(_),this.cu.copy(p)):(this.cp.lerp(v,1-Math.exp(-i*15)),this.ct.lerp(_,1-Math.exp(-i*13)),this.cu.lerp(p,1-Math.exp(-i*9)).normalize(),s.fell<=0&&this.cp.distanceTo(v)>5&&this.cp.lerp(v,.35)),this.shake=Math.max(0,this.shake-i*2.8);let O=this.shake*this.shake*.4;this.cam.position.copy(this.cp).add(At((Math.random()-.5)*O,(Math.random()-.5)*O,0)),this.cam.up.copy(this.cu),this.cam.lookAt(this.ct),this.fov=U||this.first?f:Oe(this.fov||f,f,Math.min(1,i*5)),this.cam.fov=this.fov,this.first=!1,a==="end"?this.cam.setViewOffset(this.w,this.h*n,0,0,this.w,this.h):(this.cam.clearViewOffset(),this.cam.aspect=I),this.cam.updateProjectionMatrix();let A=1500+c*N*3,F=c>.5?D:this.cp.x,z=c>.5?R:this.cp.z+300;this.sheet.position.set(F,o.sea(z),z),this.sheet.rotation.set(-Math.PI/2-Math.atan(o.gs),0,0),this.sheet.scale.set(A,A,1),this.sky.position.copy(this.cam.position),this.r.render(this.s,this.cam),i>.024&&i<.2?this.slow++:this.slow=Math.max(0,this.slow-.5),this.slow>40&&this.pr>.8&&!this.lock&&(this.pr=Math.max(.8,this.pr-.2),this.r.setPixelRatio(this.pr),this.w=0,this.slow=0)}desk(t,i,r,a,n,o,s){if(this.size(),!this.w)return;if(!this.ds){let _=this.ds=new Nl,p=this.du={inks:{value:Array.from({length:5},()=>new Ue)},style:{value:0},tm:{value:0},sky1:{value:new Ue},sky2:{value:new Ue},sun:{value:ed},asp:{value:1},sh:{value:At(0,0,0)}};this.db=this.marble(_,p,!0),this.db.m.scale.setScalar(1),this.db.m.renderOrder=2;let f=new Wt(new Aa(2,2),new Bt({uniforms:p,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u; void main(){ u=position.xy; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`precision highp float; varying vec2 u; uniform float asp; uniform vec3 sh; ${zl} void main(){ vec2 p=u*vec2(asp,1.); vec3 c=paper(p*1.5+3.); vec2 e=p-sh.xy; float r=sh.z; if(r>0.){ vec2 s=e-vec2(.20,-.30)*r; c*=1.-.52*smoothstep(1.35,.55,length(s*vec2(1.,1.08))/r); } gl_FragColor=vec4(c,1.); }`}));f.frustumCulled=!1,f.renderOrder=-1,_.add(f),this.dc=new di(26,1,.1,60)}this.dp!==a&&(this.dp=a,this.paint(a,this.du));let l=this.db;this.dl!==t&&(this.dl=t,t&&this.dress(l,t)),l.m.visible=!!t;let h=this.du,c=this.dc;h.tm.value=r*.001,h.asp.value=this.w/this.h,l.q.premultiply(new oi().setFromAxisAngle(At(.25,.9,.3).normalize(),i*.7+(n.d||0))),n.e&&l.q.premultiply(new oi().setFromAxisAngle(At(1,0,0),n.e)),n.d=n.e=0,l.m.position.set(0,0,0),this.turn(l);let d=this.h*o,u=this.w/d,g=Math.max(1/Math.tan(.2269),1/Math.tan(.2269)/u)*(s||1.45);c.position.set(0,.35*g*.2,g),c.lookAt(0,0,0),c.setViewOffset(this.w,d,0,0,this.w,this.h),c.updateProjectionMatrix();let v=1/(g*Math.tan(.2269))*o;h.sh.value.set(0,1-o,t?v:0),this.r.render(this.ds,c)}swatch(t,i,r,a){this.desk(null,0,i*9100,t,{},1);let n=document.createElement("canvas"),o=this.c.width;n.width=r,n.height=a;let s=Math.min(o,this.c.height*r/a),l=s*a/r;return n.getContext("2d").drawImage(this.c,0,i*137%Math.max(1,this.c.height-l),s,l,0,0,r,a),n.toDataURL("image/jpeg",.82)}};var ws={load(e,t,i){let r=(o,s)=>{let l=new Path2D;for(let h=Math.round(o/gt),c=0;h<=Math.min(e.n-1,s/gt);h+=2,c++)c?l.lineTo(e.P[h][0],e.P[h][2]):l.moveTo(e.P[h][0],e.P[h][2]);return l};this.M=e,this.tint=i,this.col={land:t.inks[1],ink:t.ink,way:"#fff8ea"},this.all=r(2,e.len-2),this.cor=e.corners.filter(o=>o.level).map(o=>[r(o.a,o.b),o.level]);let a=e.at(e.finish,-Ft-2),n=e.at(e.finish,Ft+2);this.fin=new Path2D,this.fin.moveTo(a[0],a[2]),this.fin.lineTo(n[0],n[2]),this.R=30,this.t=0,this.f=null},draw(e,t,i){let r=t.me,a=t.all.slice(1).map(w=>Math.abs(w.s-r.s)).sort((w,U)=>w-U),n=a[Math.min(2,a.length-1)];if(this.R=Oe(this.R,Se(11+n*1.25,16,105),Math.min(1,i*1.1)),this.t+=i,this.t<.03&&this.done===t)return;this.t=0,this.done=t;let o=e.clientWidth,s=e.clientHeight;if(!o)return;let l=Math.min(devicePixelRatio||1,2);e.width!==Math.round(o*l)&&(e.width=Math.round(o*l),e.height=Math.round(s*l));let h=this.M.right(r.s),c=Math.hypot(h[0],h[2])||1,d=h[2]/c,u=-h[0]/c;this.f=this.f?[Oe(this.f[0],d,.25),Oe(this.f[1],u,.25)]:[d,u];let g=Math.hypot(...this.f)||1,v=this.f[0]/g,_=this.f[1]/g,p=e.getContext("2d"),f=this.col,E=s*.6/this.R,D=o/2,R=s*.64,T=r.p[0],b=r.p[2],m=w=>{let U=w[0]-T,O=w[2]-b;return[D+E*(-U*_+O*v),R-E*(U*v+O*_)]};p.setTransform(l,0,0,l,0,0),p.fillStyle=f.land,p.fillRect(0,0,o,s),p.lineJoin=p.lineCap="round",p.setTransform(-l*E*_,-l*E*v,l*E*v,-l*E*_,l*(D-E*(-T*_+b*v)),l*(R+E*(T*v+b*_)));let y=Math.max(Ft*2,12/E),I=(w,U,O)=>{p.strokeStyle=U,p.lineWidth=O,p.stroke(w)};I(this.all,f.ink,y+5/E),I(this.all,f.way,y),p.lineCap="butt";for(let[w,U]of this.cor)I(w,U===2?"#ff6a58":"#ffcf5c",y);I(this.fin,f.ink,4.5),p.setLineDash([2.4,2.4]),I(this.fin,"#fff",4.5),p.setLineDash([]),p.setTransform(l,0,0,l,0,0);let N=(w,U,O,A,F)=>{p.beginPath(),p.arc(w,U,O,0,7),p.fillStyle=A,p.fill(),p.lineWidth=F,p.strokeStyle=f.ink,p.stroke()};for(let w of t.all.slice(1)){let[U,O]=m(w.p),A=Se(U,8,o-8),F=Se(O,8,s-8),z=Math.abs(A-U)+Math.abs(F-O)>2;N(A,F,z?4:5.2,this.tint[w.id],z?1.5:2)}N(D,R,8.5,f.ink,1),p.beginPath(),p.arc(D,R,6.2,0,7),p.fillStyle=this.tint[0],p.fill(),p.lineWidth=2,p.strokeStyle="#fff",p.stroke()}};var m1=[0,2,4,7,9],td=e=>{let t=Math.round(Se(e,0,1)*13);return 196*Math.pow(2,(m1[t%5]+12*Math.floor(t/5))/12)},Ie={c:null,on:!0,init(){if(this.c){this.c.state==="suspended"&&this.c.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.c=new e;this.out=t.createGain(),this.out.gain.value=this.on?.9:0;let i=t.createDynamicsCompressor();this.out.connect(i),i.connect(t.destination);let r=t.sampleRate*1.8,a=t.createBuffer(2,r,t.sampleRate);for(let h=0;h<2;h++){let c=a.getChannelData(h);for(let d=0;d<r;d++)c[d]=(Math.random()*2-1)*Math.pow(1-d/r,2.6)}this.rv=t.createConvolver(),this.rv.buffer=a;let n=t.createGain();n.gain.value=.3,this.rv.connect(n),n.connect(this.out);let o=t.createBuffer(1,t.sampleRate*2,t.sampleRate),s=o.getChannelData(0);for(let h=0;h<s.length;h++)s[h]=Math.random()*2-1;this.nb=o;let l=(h,c,d)=>{let u=t.createBufferSource();u.buffer=o,u.loop=!0;let g=t.createBiquadFilter();g.type=h,g.frequency.value=c,g.Q.value=d;let v=t.createGain();return v.gain.value=0,u.connect(g),g.connect(v),v.connect(this.out),u.start(),{fl:g,g:v}};this.wind=l("bandpass",500,.8),this.roll=l("bandpass",260,1.3),this.hum=l("lowpass",150,1.1),this.jet=l("bandpass",900,1.6)},mute(e){this.on=!e,this.c&&this.out.gain.setTargetAtTime(e?0:.9,this.c.currentTime,.05)},hush(){for(let e of["wind","roll","hum","jet"])this[e]&&this[e].g.gain.setTargetAtTime(0,this.c.currentTime,.12);this.band=!1},ride(e,t){let i=this.c;if(!i)return;let r=i.currentTime,a=Se(t.v/44,0,1),n=!t.air&&t.fell<=0,o=(l,h,c)=>this[l].g.gain.setTargetAtTime(h,r,c||.06),s=e.loopAt(t.s)?1.5:1;o("wind",a*a*(t.air||t.fell>0?.36:.21)),this.wind.fl.frequency.setTargetAtTime(320+1100*a,r,.1),o("roll",n?(.1+.5*a)*s:0,.03),this.roll.fl.frequency.setTargetAtTime((190+620*a)*(1+Math.abs(t.d)*.09),r,.06),o("hum",n?.75*a*s:0,.04),this.hum.fl.frequency.setTargetAtTime(90+190*a,r,.1),o("jet",t.draft*.16,.09),this.jet.fl.frequency.setTargetAtTime(700+500*t.draft,r,.25),this.music(r)},tone(e,t,i,r,a,n){let o=this.c;if(!o)return;let s=o.createOscillator(),l=o.createGain();return s.type=a||"sine",s.frequency.value=e,l.gain.setValueAtTime(0,t),l.gain.linearRampToValueAtTime(r,t+.006),l.gain.exponentialRampToValueAtTime(8e-4,t+i),s.connect(l),l.connect(this.out),n&&l.connect(this.rv),s.start(t),s.stop(t+i+.02),s},hit(e,t,i,r){let a=this.c;if(!a)return;let n=a.createBufferSource(),o=a.createGain(),s=a.createBiquadFilter();n.buffer=this.nb,s.type="highpass",s.frequency.value=r,o.gain.setValueAtTime(i,e),o.gain.exponentialRampToValueAtTime(8e-4,e+t),n.connect(s),s.connect(o),o.connect(this.out),n.start(e,Math.random()),n.stop(e+t)},startBand(){this.band=!0,this.beat=0,this.bt=this.c?this.c.currentTime+.05:0},bell(e,t,i,r){this.tone(e,t,r||.5,i,"sine",1),this.tone(e*3.98,t,.09,i*.35,"sine")},music(e){if(!this.band)return;let t=60/138/4;for(;this.bt<e+.12;){let i=this.beat%256,r=i%16,a=(i>>4)%8,n=this.bt+(r&1?t*.14:0),o=[98,98,130.8,110,98,98,146.8,130.8][a];if(r===0||r===6||r===10){let c=this.tone(128,n,.2,r?.24:.42);c&&c.frequency.exponentialRampToValueAtTime(46,n+.1)}(r===4||r===12)&&(this.hit(n,.09,.13,1900),this.tone(620,n,.05,.07,"triangle")),r%2===0&&this.hit(n,.022,r%4===2?.055:.02,8200),[0,3,6,8,11,14].includes(r)&&this.tone(o,n,.17,.16,"triangle");let s=[0,-1,7,4,-1,9,7,-1,12,-1,9,7,4,-1,7,2],l=[7,4,-1,12,9,-1,7,14,-1,12,9,7,-1,4,2,-1],h=i>>6&1?l[r]:s[(r+(a&1)*5)%16];h>=0&&this.bell(o*4*Math.pow(2,h/12),n,.045+(r%4===0?.02:0)),this.beat++,this.bt+=t}},clack(e){if(!this.c)return;let t=this.c.currentTime,i=2300+Math.random()*700;this.tone(i,t,.07,.2*e),this.tone(i*1.71,t,.045,.14*e),this.tone(i*2.63,t,.03,.08*e),this.hit(t,.012,.3*e,4200)},ping(e){if(!this.c)return;let t=this.c.currentTime;[1318,2637,3520].forEach((i,r)=>this.tone(i,t,.5-r*.12,.12*e/(r+1),"sine",1)),this.hit(t,.02,.2*e,3e3)},bounce(e){if(!this.c)return;let t=this.c.currentTime,i=this.tone(150,t,.26,.42*e,"triangle");i&&(i.frequency.setValueAtTime(110,t),i.frequency.exponentialRampToValueAtTime(330,t+.14)),this.clack(.5*e),this.hit(t,.06,.25*e,700)},thud(e){if(!this.c)return;let t=this.c.currentTime,i=this.tone(170,t,.16,e);i&&i.frequency.exponentialRampToValueAtTime(70,t+.12),this.hit(t,.07,e*.4,1200)},splash(e){if(!this.c)return;let t=this.c.currentTime;this.hit(t,.5,.3*e,700),this.hit(t+.04,.35,.2*e,2400);for(let i=0;i<5;i++){let r=this.tone(420+Math.random()*500,t+.12+i*.07,.1,.09*e);r&&r.frequency.exponentialRampToValueAtTime(1100+Math.random()*600,t+.2+i*.07)}},drop(){if(!this.c)return;let e=this.tone(900,this.c.currentTime,.9,.09,"sine",1);e&&e.frequency.exponentialRampToValueAtTime(190,this.c.currentTime+.85)},end(e){this.c&&(e?[523,659,784,1047,1319]:[392,349,311,196]).forEach((t,i)=>this.tone(t,this.c.currentTime+i*.11,.8,.13,"triangle",1))},chime(e,t){if(!this.c)return;let i=523.25*Math.pow(2,[0,2,4,5,7,9,11,12][e]/12),r=t||this.c.currentTime;this.tone(i,r,1.1,.26,"sine",1),this.tone(i*2.76,r,.32,.07,"sine",1),this.tone(i*5.4,r,.1,.035,"sine")},tick(e){this.c&&this.tone(e?880:440,this.c.currentTime,.25,.2,"triangle",1)}};var on=window.Native||null,Gl=/iP(hone|ad|od)/.test(navigator.userAgent)?-1:1,$i=null,id=e=>{let t=e.accelerationIncludingGravity;if(!t||t.x==null)return;let i=$i?.28:1,r=[t.x*Gl,t.y*Gl,t.z*Gl];$i=$i?$i.map((a,n)=>a+(r[n]-a)*i):r},rd=!on&&window.claude&&window.claude.use?window.claude.use("permissions").catch(()=>null):null,ln={on:!1,start(){!on&&!this.on&&window.DeviceMotionEvent&&(this.on=!0,addEventListener("devicemotion",id))},stop(){removeEventListener("devicemotion",id),this.on=!1,$i=null},async ask(){if(on)return on.hasTilt();if(!("ontouchstart"in window)||!window.DeviceMotionEvent)return!1;try{let e=rd?await Promise.race([rd,new Promise(t=>setTimeout(t,9e3))]):null;e&&e.request&&await e.request(["motion"])}catch{}try{window.DeviceMotionEvent&&DeviceMotionEvent.requestPermission&&await DeviceMotionEvent.requestPermission()}catch{}this.start();for(let e=0;e<12&&!$i;e++)await new Promise(t=>setTimeout(t,120));return!!$i}},sn=on||{hasTilt:()=>!!$i,tiltOn(e){e&&ln.start()},tilt:()=>$i?$i.join(","):""},wr=180/Math.PI,Hl=e=>(e%360+540)%360-180,Ae={mode:"tilt",sens:1,flip:!1,steer:0,gas:0,fwd:0,n:0,live:!1,raw:0,p0:null,r0:0,w0:0,side:!1,over:!1,lf:1,rawL:0,q0:null,touch:{steer:0,gas:.35},keys:{},has:()=>!!(sn&&sn.hasTilt&&sn.hasTilt()),on(e){this.has()&&sn.tiltOn(!!e),this.live=!1,this.v=null},useTilt(){return this.mode==="tilt"&&this.has()},clear(){this.p0=null,this.n=0},level(e,t,i){let[r,a,n]=e,o=Math.hypot(r,a,n)||1,s=Math.asin(Se(-r/o,-1,1))*wr;this.side=Math.abs(s)>(t?28:46),this.over=!this.side&&n/o<-.3,this.p0=Math.atan2(n,a)*wr,this.w0=Math.atan2(-r,a)*wr,this.r0=i||Math.abs(s)>12?s:0,this.q0=t||null},blind(){return this.side&&!this.q0},read(e){if(!this.useTilt()){let p=this.touch,f=this.keys,E=Math.min(1,e*14),D=f.l||f.r||f.u||f.d;this.steer=Oe(this.steer,D?(f.r?1:0)-(f.l?1:0):p.steer,D?E*.6:E),this.gas=Oe(this.gas,f.d?-1:f.u?1:p.gas,E);return}let t=sn.tilt();if(!t)return;let i=t.split(",").map(Number),r=i.slice(0,3),a=i.length>6&&i.slice(3,7).every(Number.isFinite)&&Math.hypot(...i.slice(3,7))>.5?i.slice(3,7):null,[n,o,s]=r,l=Math.hypot(n,o,s);if(!(l>4))return;this.v=r.map(p=>p/l),this.q=a,this.live=!0,this.p0==null&&this.level(r,a);let h,c;if(this.side){if(h=Hl(Math.atan2(-n,o)*wr-this.w0),c=0,a&&this.q0){let[p,f,E,D]=this.q0,[R,T,b,m]=a,y=D*R-p*m-f*b+E*T,I=D*m+p*R+f*T+E*b;c=-Hl(2*Math.atan2(y,I)*wr)}}else h=this.rawL=Math.asin(Se(-n/l,-1,1))*wr-this.r0,this.over&&(h*=this.lf),c=Hl(Math.atan2(s,o)*wr-this.p0);this.raw=c;let d=[32,24,17][this.sens],u=(p,f)=>Math.sign(p)*Math.max(0,Math.abs(p)-f),g=Se(u(h,1.5)/d,-1,1),v=u(c*(this.flip?-1:1),2),_=this.fwd||[14,11,8][this.sens];this.steer=Math.sign(g)*Math.pow(Math.abs(g),1.18),this.gas=Se(v/(v>0?_:[15,12,9][this.sens]),-1,1)},settle(e,t){if(e&&(this.n=0),!this.useTilt()||!this.live||!this.v)return;if(this.n||(this.sv=[0,0,0],this.sq=this.q?[0,0,0,0]:null),this.n++,this.v.forEach((r,a)=>{this.sv[a]+=r}),this.sq&&this.q){let r=this.sq.reduce((a,n,o)=>a+n*this.q[o],0)<0?-1:1;this.q.forEach((a,n)=>{this.sq[n]+=a*r})}let i=this.sq?Math.hypot(...this.sq):0;this.level(this.sv,i>0?this.sq.map(r=>r/i):null,t)},centre(){if(!(!this.useTilt()||!this.v))if(this.side){let e=this.w0;this.level(this.v,this.q,!0),this.w0=e,this.side=!0}else this.p0=Math.atan2(this.v[2],this.v[1])*wr}};var V=e=>document.querySelector(e),Xe=e=>String(e).replace(/[&<>"']/g,t=>"&#"+t.charCodeAt(0)+";"),Ui=["","1st","2nd","3rd","4th","5th","6th"],fi=e=>e>=60?Math.floor(e/60)+":"+(e%60).toFixed(1).padStart(4,"0"):e.toFixed(1)+" s",Ar=window.Native||null,li=(e,t)=>{try{let i=Ar?Ar.load(e):localStorage.getItem("marblehorn_"+e);return i?JSON.parse(i):t}catch{return t}},Je=(e,t)=>{try{Ar?Ar.save(e,JSON.stringify(t)):localStorage.setItem("marblehorn_"+e,JSON.stringify(t))}catch{}},C={best:li("times",{}),own:li("own",[]),mute:li("mute",!1),lg:Object.assign({open:0,s:{}},li("league",{})),set:Object.assign({mode:"tilt",sens:1,flip:!1,help:!0,fwd:0,tuned:0,over:1},li("set",{})),look:Object.assign({},Ph,li("look",{})),seen:li("seen",0),use:li("use",""),bag:Object.assign({m:["clay","pepper","puddle"],wins:0,n:0,of:null},li("bag",{})),fast:li("fastest",0),ch:li("challenges",[]),mode:"",M:null,r:null};if(li("pace",0)<4){for(let e in C.best)C.best[e]={p:C.best[e].p};Je("times",C.best),Je("ghosts",{}),C.ch=[],Je("challenges",[]),C.seen>1&&(C.seen=1,Je("seen",1)),Je("pace",4)}var Rr=()=>{Ae.mode=C.set.mode,Ae.sens=C.set.sens,Ae.flip=C.set.flip,Ae.fwd=C.set.fwd,Ae.lf=C.set.over};Rr();var Vl=new Map,As=e=>(Vl.has(e.id)||Vl.set(e.id,e.prof?yn(e.prof,e.t):qs(e.seed,e.diff,e.len)),Vl.get(e.id)),ad=e=>wi(e)||C.own.find(t=>t.id===e),Rs=e=>e.seed||Math.abs([...e.id].reduce((t,i)=>t*31+i.charCodeAt(0)|0,7))%9973+1,Yi=e=>{document.body.className=e},at=e=>{try{if(Ar)return Ar.haptic(e);navigator.vibrate&&navigator.vibrate(e>=3?[45,60,45]:[8,18,35][e])}catch{}};function mi(e){let t=Vt[e%Vt.length],i=document.documentElement.style,r=(a,n)=>"#"+[1,3,5].map(o=>Math.round(parseInt(a.substr(o,2),16)*(1-n)+255*n).toString(16).padStart(2,"0")).join("");i.setProperty("--ink",t.ink),i.setProperty("--mid",r(t.ink,.17)),i.setProperty("--hot",t.rail),i.setProperty("--on",Dh(t.rail)>.52?"#1a1410":"#fff"),i.setProperty("--pale",t.inks[2]),C.pal=t}var Pa=null;async function Cs(e){try{if(Ar)return Ar.keepOn(e);e&&!Pa&&navigator.wakeLock?Pa=await navigator.wakeLock.request("screen"):!e&&Pa&&(Pa.release(),Pa=null)}catch{Pa=null}}var hn=(e,t)=>`<p class="cor"><span><i></i>${e[0]} flat out</span><span><i class="a"></i>${e[1]} ease off</span><span><i class="r"></i>${e[2]} brake</span>${t||""}</p>`,Wl=e=>e.corners.reduce((t,i)=>(t[i.level]++,t),[0,0,0]);var ld,hd,ri,nd=["The Wobbler","Swirl Drop","Pocketful","Rattle and Roll","Glass Half Full","Lost My Marbles","The Clacker","Round the Twist","Speed Merchant","Taw and Order"],cd=(e,t)=>e.pz[Se(Math.round(t/3),0,e.n-1)]/fr,S={prof:null,t:.5},La=e=>.5+.34*Math.sin(e*9.2+.4)*Pt(0,.16,e)*(1-Pt(.86,1,e)),ud=["Sweeping","Gentle","Natural","Tight","Hairpins"],Xl=()=>{let e=V("#live"),t=e.clientWidth,i=e.clientHeight,r=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--top"))||0,a=26,n=r+90,o=i-30;return{w:t,h:i,m:a,y0:n,y1:o,X:s=>a+s*(t-2*a),Y:s=>n+s*(o-n)}},Da=e=>{let t=0;for(let i=0;i<je;i++)t+=S.prof[e*je+i]>=0;return t>je*.6},sd=e=>(e/1e3).toFixed(1)+" km",dd=()=>[...Array(S.n).keys()].find(e=>!Da(e)),jr=["","jump","big jump","loop"],Ns=e=>e[0].toUpperCase()+e.slice(1),pd=e=>`<svg viewBox="-20 -20 40 40" aria-hidden="true"><circle r="17" fill="#fff" stroke="var(--ink)" stroke-width="3"/>${e===3?'<circle cy="-1" r="7" fill="none" stroke="var(--hot)" stroke-width="4.4"/><path d="M-10 6.5H10" stroke="var(--hot)" stroke-width="4"/>':`<path transform="scale(${e===2?1.12:.72})" d="M-10 6.5H9V-8.5Z" fill="var(--hot)" stroke="var(--ink)" stroke-width="1.6"/>`}</svg>`,fd=[0,1,2,3,5,6,8,9].map(e=>ti[e]),Ds=20,g1=64;function md(e){({home:ld,start:hd,Snd:ri}=e),clearTimeout(S.late),S.late=0,C.mode="draw",Yi("rec"),C.after=!1,S.prof=new Float32Array(je*Ir).fill(-1),S.n=1,S.k=0,S.step=0,S.id="d"+Date.now().toString(36),S.j=[],S.fit=[],S.m=0,S.tn=[],S.say="",S.any=!1,S.dirty=!0,S.sh=null,S.drag=null,S.pick=0,S.sel=null,S.t=.5,S.t0=performance.now(),S.pal=S.pal==null?Math.floor(Math.random()*Vt.length):(S.pal+1)%Vt.length,mi(S.pal),V("#rec").innerHTML=`<canvas id="live"></canvas><button class="pill tl" id="rb">Back</button><div class="seg steps" id="st">${["Draw","Bends","Jumps","Tune"].map((s,l)=>`<button data-i="${l}">${l+1} ${s}</button>`).join("")}</div><div class="deck"><div class="parts" id="ps2"></div><h2 id="dh"></h2><div id="rt" aria-live="polite"></div><div id="ct"></div><div class="two"><button class="btn alt" id="cl"></button><button class="btn" id="up"></button></div></div><div id="gst"></div>`,Ls(0),V("#rb").onclick=ql,V("#st").onclick=s=>{let l=s.target.closest("button");l&&!l.disabled&&Ls(+l.dataset.i)},V("#ps2").onclick=s=>{let l=s.target.closest("button");l&&Ps(+l.dataset.k)},V("#cl").onclick=()=>{S.step===0?(S.prof.fill(-1,S.k*je,(S.k+1)*je),S.t0=performance.now(),S.prof.every(s=>s<0)&&(S.j=[]),cn()):S.step===1?(S.pal=(S.pal+1)%Vt.length,mi(S.pal),S.dirty=!0):S.step===3?(S.tn=[],S.say="",qr(),S.dirty=!0):(Ki(),S.j.length?(S.j=[],S.say="All cleared."):(S.j=Qs(S.sh,pr(Math.random()*1e9),.4).map(([s,l])=>[jl(s),l]),S.say=S.j.length?"Done. Drag any of them to move it.":"There\u2019s no straight bit long enough. Try gentler bends.",at(1)),S.fit=vr(S.sh,S.j),S.dirty=!0),zt()},V("#up").onclick=()=>{let s=dd();if(s!=null)return Ps(s);S.step<3?Ls(S.step+1):T1()},V("#ct").onclick=s=>{let l=s.target.closest("button");if(l){if(l.id==="lp"&&S.n<Ir){let h=Da(S.n-1);S.n++,cn(),Ps(h?S.n-1:S.k)}if(l.id==="lm"&&S.n>1&&(S.n--,S.prof.fill(-1,S.n*je,(S.n+1)*je),S.j=S.j.filter(h=>h[0]<S.n),cn(),Ps(Math.min(S.k,S.n-1))),l.id==="rm"&&(S.j=S.j.filter(h=>h!==S.sel),S.say=`${Ns(jr[S.sel[1]])} removed.`,Ki(),S.fit=vr(S.sh,S.j),at(0),zt()),l.id==="kp"&&(Ki(),S.say="",zt()),l.dataset.t&&!S.was){let h=+l.dataset.t,c=S.pick===h;Ki(),S.say="",c||(S.pick=h,S.ok=gd(h),S.say=S.ok.length?"":vd(h),S.ok.length||(S.pick=0)),zt()}S.was=0}},V("#rt").onclick=s=>{s.target.closest("#hear")&&_1()},V("#ct").onpointerdown=s=>{let l=s.target.closest("[data-n]");if(l)return s.preventDefault(),v1(+l.dataset.n);let h=s.target.closest("[data-t]");S.was=0,h&&(ri.init(),h.setPointerCapture(s.pointerId),Md(+h.dataset.t,null,s))},V("#ct").oninput=s=>{S.t=s.target.value/100,S.say="",V("#tn").textContent=ud[Math.min(4,Math.floor(S.t*5))],S.late||(S.late=setTimeout(()=>{S.late=0,C.mode==="draw"&&S.any&&(cn(),zt())},80))},V("#rec").onpointermove=s=>{S.drag&&s.pointerId===S.drag.id&&x1(s)},V("#rec").onpointerup=s=>{S.drag&&s.pointerId===S.drag.id&&od()},V("#rec").onpointercancel=s=>{S.drag&&s.pointerId===S.drag.id&&(S.drag.s=-1,S.drag.bin=!1,S.drag.far=99,od())};let t=V("#live"),i=null,r=-1,a=s=>{let l=t.getBoundingClientRect(),h=Xl();return[S.k*je+Se((s.clientY-l.top-h.y0)/(h.y1-h.y0),0,1)*(je-1),Se((s.clientX-l.left-h.m)/(h.w-2*h.m),0,1)]},n=(s,l)=>{let h=Math.max(1,Math.ceil(Math.abs(l[0]-s[0])));for(let c=0;c<=h;c++)S.prof[Se(Math.round(s[0]+(l[0]-s[0])*c/h),S.k*je,(S.k+1)*je-1)]=s[1]+(l[1]-s[1])*c/h},o=s=>{let l=td(s[1]),h=performance.now();l===r&&h-S.st<260||h-(S.st||0)<55||(r=l,S.st=h,ri.c&&(ri.tone(l,ri.c.currentTime,.5,.16,"sine",1),ri.tone(l*2,ri.c.currentTime,.2,.05,"triangle")),at(0))};t.onpointerdown=s=>{if(ri.init(),!(S.step===1||S.step===3)){if(S.step===2)return S1(s);if(!i){try{t.setPointerCapture(s.pointerId)}catch{}i=a(s),i.id=s.pointerId,Da(S.k)&&i[0]-S.k*je<je*.12&&S.prof.fill(-1,S.k*je,(S.k+1)*je),S.any=!0,S.sh=null,S.say="",n(i,i),S.dirty=!0,o(i)}}},t.onpointermove=s=>{if(!i||s.pointerId!==i.id)return;let l=s.getCoalescedEvents?s.getCoalescedEvents():[];for(let h of l.length?l:[s]){let c=a(h);c.id=i.id,n(i,c),i=c}S.dirty=!0,o(i)},t.onpointerup=t.onpointercancel=s=>{!i||s.pointerId!==i.id||(i=null,r=-1,cn(),zt())}}function v1(e){ri.init(),qr(),ri.chime(e),at(0);let t=V(`[data-n="${e}"]`);if(t.classList.remove("hit"),t.offsetWidth,t.classList.add("hit"),S.tn.length>=g1)return S.say="That\u2019s as long as a tune can be.",zt();let i=performance.now(),r=S.tn[S.tn.length-1],a=r?Math.min(1.2,(i-S.tt)/1e3):0,n=r&&a<.05?0:Math.max(r?2:0,Math.round(a*Ds));S.tt=i;let o=r?r[0]+n:0;S.tn.some(s=>s[0]===o&&s[1]===e)||S.tn.push([o,e]),S.say="",S.dirty=!0,zt()}function qr(){(S.play||[]).forEach(clearTimeout),S.play=null,S.ph=-1,S.dirty=!0}function _1(){ri.init();let e=S.play;if(qr(),e)return zt();let t=S.tn[S.tn.length-1][0];S.play=S.tn.map(([i,r],a)=>setTimeout(()=>{if(C.mode!=="draw"||S.step!==3)return qr();ri.chime(r),S.ph=a,S.dirty=!0;let n=V(`[data-n="${r}"]`);n&&(n.classList.remove("hit"),n.offsetWidth,n.classList.add("hit"))},i*1e3/Ds+60)),S.play.push(setTimeout(()=>{qr(),zt()},t*1e3/Ds+700)),zt()}var Ki=()=>{S.pick=0,S.sel=null,S.ok=null,S.dirty=!0},jl=e=>+cd(S.sh,e).toFixed(5),Ls=e=>{qr(),S.step=e,S.say="",Ki(),e&&S.k&&(S.k=0),zt()},Ps=e=>{S.k=Se(e,0,S.n-1),S.say="",Ki(),S.t0=performance.now(),zt()};function ql(){S.step?Ls(S.step-1):ld()}function cn(){S.dirty=!0,S.sh=null,S.any=S.prof.some(i=>i>=0);let e=0;for(;e<S.n&&Da(e);)e++;if(S.m=e,S.fit=[],!e)return;let t=yd(S.prof.subarray(0,e*je));S.prof.set(t),S.pts=yn(t,S.t),S.sh=mr(S.pts),S.fit=vr(S.sh,S.j)}function $l(){let e=S.sh,t=Xl(),i=.01;for(let a=0;a<e.n;a+=2)i=Math.max(i,Math.abs(e.px[a])/270);let r=Math.min(1,.5/i)/270;return a=>{let n=Se(Math.round(a/3),0,e.n-1);return[t.X(.5-e.px[n]*r),t.Y(e.pz[n]/fr-S.k)]}}function gd(e){let t=S.sh,i=[],r=S.j.map(n=>[gr(t,n[0]),n[1]]),a=-1;for(let n=0;n<t.n;n++){let o=t.pz[n]/fr-S.k;if(o<0||o>=1)continue;let s=gr(t,jl(n*3));s===a||En(t,s,e)||r.some(([l,h])=>l<s?s-l<=(h===2?80:60):l-s<=(e===2?80:60))||(a=s,i.push(s))}return i}var vd=e=>`No room here for another ${jr[e]}. ${S.j.length?"Move something, or try gentler bends.":"It needs a straight bit, so try gentler bends."}`,_d=(e,t,i)=>{let r=$l(),a=-1,n=i;for(let o of S.ok||[]){let s=r(o),l=Math.hypot(s[0]-e,s[1]-t);l<n&&(n=l,a=o)}return a},M1=40;function Md(e,t,i){S.sel=null,S.pick=0,S.drag={kind:e,from:t,id:i.pointerId,x0:i.clientX,y0:i.clientY,far:0,s:-1},t&&(S.j=S.j.filter(r=>r!==t)),S.ok=gd(e),S.dirty=!0}function x1(e){let t=S.drag,i=V("#gst"),r=V("#live").getBoundingClientRect(),a=t.s;if(t.far=Math.max(t.far,Math.hypot(e.clientX-t.x0,e.clientY-t.y0)),t.far<9)return;t.on||(t.on=1,i.innerHTML=pd(t.kind),at(0),S.say="",zt());let n=e.clientX-r.left,o=e.clientY-r.top-M1;t.bin=!!t.from&&e.clientY>r.bottom+6,t.s=e.clientY>r.bottom+34||t.bin?-1:_d(n,o,95);let s=V("#ct .bin");s&&s.classList.toggle("on",t.bin),t.s>=0&&t.s!==a&&a<0&&(at(0),ri.clack(.2)),i.style.transform=`translate(${n}px,${o}px)`,i.className=t.s<0?"on":"",S.dirty=!0}function od(){let e=S.drag;if(S.drag=null,V("#gst").className="",e.far<9){Ki(),e.from&&(S.j.push(e.from),S.sel=e.from,S.fit=vr(S.sh,S.j),S.say="",zt());return}S.was=1,setTimeout(()=>{S.was=0},60),e.s>=0?xd(e.kind,e.s,e.from):e.bin?(S.say=`${Ns(jr[e.kind])} removed.`,at(1)):(e.from&&S.j.push(e.from),S.say=S.ok.length?e.from?"Put back where it was.":"Let go over the green bits of the track.":vd(e.kind)),Ki(),S.fit=vr(S.sh,S.j),zt()}function xd(e,t,i){S.j.push([jl(t),e]),S.say=i?"Moved.":`${Ns(jr[e])} added.`,at(2),ri.c&&ri.bounce(.45)}function S1(e){let t=V("#live").getBoundingClientRect(),i=e.clientX-t.left,r=e.clientY-t.top,a=$l();if(S.drag)return;if(S.pick){let s=_d(i,r,60),l=S.pick;return s>=0?(xd(l,s),Ki(),S.fit=vr(S.sh,S.j)):S.say="Tap one of the green bits of the track.",zt()}let n=null,o=34;for(let s of S.j){if(s[0]<S.k-.03||s[0]>S.k+1.03)continue;let l=a(gr(S.sh,s[0])),h=Math.hypot(l[0]-i,l[1]-r);h<o&&(o=h,n=s)}if(n){try{V("#live").setPointerCapture(e.pointerId)}catch{}Md(n[1],n,e)}else Ki(),S.say="",zt()}function zt(){let e=S.sh&&S.m===S.n,t=S.step,i=dd(),r=Da(S.k),a=S.drag,n=S.sh?S.j.length-S.fit.length:0,o=(c,d)=>{c._h!==d&&(c._h=d,c.innerHTML=d)};V("#rec").classList.toggle("multi",S.n>1),V("#live").style.cursor=t?"default":"crosshair",document.querySelectorAll("#st button").forEach((c,d)=>{c.setAttribute("aria-pressed",d===t),c.disabled=d>0&&!e}),o(V("#ps2"),S.n>1?Array.from({length:S.n},(c,d)=>`<button data-k="${d}" aria-pressed="${d===S.k}" class="${Da(d)?"ok":""}">Part ${d+1}</button>`).join(""):""),V("#dh").textContent=t===0?S.n>1?`Draw part ${S.k+1}`:"Draw your track":t===1?"Choose your bends":t===2?"Add jumps and loops":"Tap out a tune";let s;S.say?s=Xe(S.say):t===0?s=r?"Looks good. To change it, start again from the top.":S.prof.subarray(S.k*je,(S.k+1)*je).some(c=>c>=0)?"Keep going, right down to the bottom.":S.k?"Carry on from the top, down to the bottom.":"Put your finger on Start and draw down to Finish.":t===3?s=S.tn.length?`<span>${S.tn.length} note${S.tn.length>1?"s":""}, repeated to the finish. <button id="hear">${S.play?"Stop":"Hear it"}</button></span>`:"It plays as you roll over the chimes. Skip this if you like.":t===1?s=hn(S.sh.corners.reduce((c,d)=>(c[d.level]++,c),[0,0,0])):s=a?a.from?"Drop it on a green bit, or in the bin.":"Let go over the green bits of the track.":S.pick?`Now tap where you want the ${jr[S.pick]}.`:S.sel?`Drag this ${jr[S.sel[1]]} to move it.`:n>0?`${n} ${n>1?"pieces don\u2019t":"piece doesn\u2019t"} fit any more. Drag ${n>1?"them":"it"} somewhere straighter.`:S.j.length?"Drag on more, or carry on.":"Drag these onto the track, or leave it plain.",o(V("#rt"),s),o(V("#ct"),t===0?`<div class="bend len"><button id="lm"${S.n<2?" disabled":""}>Shorter</button><b>${e?sd(S.sh.len):"about "+sd(S.n*1400)}</b><button id="lp"${S.n>=Ir?" disabled":""}>Longer</button></div>`:t===3?`<div class="keys">${fd.map((c,d)=>`<button data-n="${d}" style="--k:${c}" aria-label="${["C","D","E","F","G","A","B","High C"][d]}"></button>`).join("")}</div>`:t===1?'<label class="bend"><input type="range" id="tw" aria-label="How tight the bends are" min="0" max="100" step="5"><b id="tn"></b></label>':a&&a.from?'<div class="tray"><div class="bin">Drop here to remove it</div></div>':S.sel?'<div class="tray"><button class="ask" id="rm">Remove it</button><button class="ask" id="kp">Leave it</button></div>':`<div class="tray">${[1,2,3].map(c=>`<button data-t="${c}" aria-pressed="${S.pick===c}">${pd(c)}<span>${Ns(jr[c])}</span></button>`).join("")}</div>`),t===1&&(V("#tw").value=S.t*100,V("#tn").textContent=ud[Math.min(4,Math.floor(S.t*5))]);let l=V("#cl"),h=V("#up");l.textContent=t===0?"Rub out":t===1?"Change colours":t===3?"Clear":S.j.length?"Clear all":"Fill it for me",l.disabled=t===3&&!S.tn.length||t===0&&!S.prof.subarray(S.k*je,(S.k+1)*je).some(c=>c>=0),h.textContent=i!=null&&r?`Draw part ${i+1}`:t===3?"Race it":"Next",h.disabled=i!=null&&!r,S.dirty=!0}var y1=["#35d07f","#ffc23c","#ff4b3a"];function Sd(e){let t=V("#live"),i=Xl(),{w:r,h:a,X:n,Y:o}=i,s=Math.min(devicePixelRatio||1,2);if(!r||!S.dirty&&(S.any||S.k))return;(t.width!==Math.round(r*s)||t.height!==Math.round(a*s))&&(t.width=Math.round(r*s),t.height=Math.round(a*s)),S.dirty=!1;let l=t.getContext("2d"),h=Vt[S.pal];l.setTransform(s,0,0,s,0,0),l.lineCap=l.lineJoin="round";let c=S.pal+":"+S.k+":"+t.width+"x"+t.height;if(S.key!==c){S.key=c;let T=S.bg=document.createElement("canvas");T.width=Math.ceil(r),T.height=Math.ceil(a);let b=T.getContext("2d");b.fillStyle=h.inks[1],b.fillRect(0,0,r,a);for(let m=0;m<15;m++){b.fillStyle=h.inks[[0,1,4,1,3][m%5]],b.globalAlpha=m%5===4?.75:.9,b.beginPath();let y=a*(m+.2)/14,I=(N,w)=>y+w+Math.sin(N*.013+m*1.7+S.k)*20+Math.sin(N*.034+m*.8)*9+Math.abs((N*.02+m*.3)%1*2-1)*(h.style===1?26:0);for(let N=0;N<=r+6;N+=6)N?b.lineTo(N,I(N,0)):b.moveTo(N,I(N,0));for(let N=r+6;N>=0;N-=6)b.lineTo(N,I(N,a/27+Math.sin(N*.021+m)*10));b.fill(),b.globalAlpha=.8,b.strokeStyle=h.inks[2],b.lineWidth=1.6,b.beginPath();for(let N=0;N<=r+6;N+=6)N?b.lineTo(N,I(N,-3)):b.moveTo(N,I(N,-3));b.stroke()}}l.drawImage(S.bg,0,0,r,a);let d=T=>{let b=S.prof[S.k*je+Se(Math.round(T*(je-1)),0,je-1)];return b<0?null:b},u=S.k===0,g=S.k===S.n-1,v=null,_=null,p=!1;for(let T=0;T<je&&!p;T++)p=S.prof[S.k*je+T]>=0;if(S.sh&&S.k<S.m){let T=S.sh,b=$l();_=w=>b(w*3);let m=0,y=T.n-1,I=u?0:S.k-.12,N=g?S.n-.001:Math.min(S.m,S.k+1.12);for(;m<T.n-2&&T.pz[m]/fr<I;)m++;for(;y>m+1&&T.pz[y]/fr>N;)y--;v=[m,y]}let f=(T,b,m,y,I)=>{l.strokeStyle=I,l.lineWidth=y,l.beginPath();let N=!1;for(let w=0;w<=160;w++){let U=b1(b,m,w/160),O=T(U);if(O==null){N=!1;continue}N?l.lineTo(n(O),o(U)):l.moveTo(n(O),o(U)),N=!0}l.stroke()},E=(T,b,m)=>{l.fillStyle=h.ink,l.fillRect(T-24,b-5,48,10);for(let y=0;y<12;y++)for(let I=0;I<2;I++)y+I&1&&(l.fillStyle="#fff",l.fillRect(T-22+y*3.7,b-3.6+I*3.6,3.7,3.6));m&&(l.font="17px Shrikhand,serif",l.textAlign="center",l.lineWidth=4,l.strokeStyle=h.inks[2],l.strokeText(m,T,b+(m==="Start"?-11:21)),l.fillStyle=h.ink,l.fillText(m,T,b+(m==="Start"?-11:21)))},D=(T,b,m)=>{l.fillStyle=h.rail,l.strokeStyle=h.ink,l.lineWidth=3,l.beginPath(),l.arc(T,b,13,0,7),l.fill(),l.stroke(),l.font="18px Shrikhand,serif",l.textAlign="center",l.lineWidth=4,l.strokeStyle=h.inks[2],l.strokeText(m,Se(T,90,r-90),b+36),l.fillStyle=h.ink,l.fillText(m,Se(T,90,r-90),b+36)},R=(T,b,m,y)=>{let I=m===2?17:m===3?15:12.5;if(l.globalAlpha=y?1:.45,l.fillStyle=y?"#fff":"#b9bec9",l.strokeStyle=h.ink,l.lineWidth=3,l.beginPath(),l.arc(T,b,I,0,7),l.fill(),l.stroke(),m===3){l.strokeStyle=h.rail,l.lineWidth=4,l.beginPath(),l.arc(T,b-1,6.5,0,7),l.stroke(),l.beginPath(),l.moveTo(T-9,b+6),l.lineTo(T+9,b+6),l.stroke(),l.globalAlpha=1;return}l.fillStyle=h.rail,l.beginPath(),l.moveTo(T-I*.58,b+I*.38),l.lineTo(T+I*.5,b+I*.38),l.lineTo(T+I*.5,b-I*.5),l.closePath(),l.fill(),l.lineWidth=1.8,l.stroke(),l.globalAlpha=1};if(_){let T=(N,w,U,O)=>{l.strokeStyle=O,l.lineWidth=U,l.beginPath();for(let A=N;A<=w;A++){let F=_(A);A===N?l.moveTo(...F):l.lineTo(...F)}l.stroke()},[b,m]=v;if(T(b,m,17,h.ink),T(b,m,12,h.wood[0]),l.lineCap="butt",S.step===1)for(let N of S.sh.corners){if(N.b/3<b||N.a/3>m)continue;let w=Se(Math.round(N.a/3),b,m),U=Se(Math.round(N.b/3),b,m);U>w&&T(w,U,12,y1[N.level])}if(l.lineCap="round",u&&E(..._(b),"Start"),g&&E(..._(m),"Finish"),S.ok){let N=[];for(let w of S.ok){let U=Math.round(w/3),O=N[N.length-1];O&&U-O[1]<=2?O[1]=U:N.push([U,U])}l.lineCap="round";for(let[w,U]of[[23,"#fff"],[15,"#1fb866"]])for(let[O,A]of N)T(O,Math.max(A,O+1),w,U)}let y=new Set(S.fit.map(N=>Math.round(N[0]))),I=S.step===2?S.j:S.step===3?S.j.filter(N=>y.has(Math.round(gr(S.sh,N[0])))):[];if(S.step===3&&S.tn.length){let N=S.tn[S.tn.length-1][0]+Ds/2;for(let w=0,U=1;U&&w<60;w++)U=0,S.tn.forEach(([O,A],F)=>{let z=60+(O+w*N)*1.3;if(z>S.sh.len-60)return;U=1;let L=cd(S.sh,z)-S.k;if(L<0||L>1)return;let X=_(Math.round(z/3)),G=!w&&S.ph===F;l.beginPath(),l.arc(X[0],X[1],G?12:w?4:6.5,0,7),l.fillStyle=fd[A],l.fill(),l.lineWidth=G?3:w?1:2,l.strokeStyle=G?"#fff":h.ink,l.stroke()})}for(let[N,w]of I){if(N<S.k-.05||N>S.k+1.05||N>S.m)continue;let U=gr(S.sh,N),O=Math.round(U/3),A=_(O);S.sel&&S.sel[0]===N&&(l.fillStyle="#ffd45c",l.beginPath(),l.arc(A[0],A[1],25,0,7),l.fill()),R(A[0],A[1],w,!!S.drag||y.has(Math.round(U)))}if(S.drag&&S.drag.s>=0){let N=_(Math.round(S.drag.s/3));l.fillStyle="#ffd45c",l.strokeStyle=h.ink,l.lineWidth=3,l.beginPath(),l.arc(N[0],N[1],27,0,7),l.fill(),l.stroke(),R(N[0],N[1],S.drag.kind,!0)}}else if(p){f(d,0,1,17,h.ink),f(d,0,1,12,h.wood[0]),u&&E(n(d(0)==null?.5:d(0)),o(0),"Start");let T=je-1;for(;T&&S.prof[S.k*je+T]<0;)T--;T<je*.97&&D(n(S.prof[S.k*je+T]),o(T/(je-1)),"Keep going"),g&&E(r/2,o(1),"Finish")}else if(S.k){let T=S.prof[S.k*je-1];D(n(T<0?.5:T),o(0),"Carry on from here"),g&&E(r/2,o(1),"Finish")}else{let T=Math.min(1,(e-S.t0)/2600%1.35),b=.02+.96*T;l.setLineDash([1,13]),f(La,.02,.98,5,h.ink),l.setLineDash([]),f(La,.02,b,11,h.ink),f(La,.02,b,7,h.wood[0]),E(n(La(0)),o(0),"Start"),E(n(La(1)),o(1),"Finish"),l.fillStyle=h.rail,l.strokeStyle=h.ink,l.lineWidth=3,l.beginPath(),l.arc(n(La(b)),o(b),13,0,7),l.fill(),l.stroke()}}var b1=(e,t,i)=>e+(t-e)*i;function yd(e){let t=e.length,i=Float32Array.from(e),r=-1;for(let a=0;a<t;a++)if(e[a]>=0){if(r<0)i.fill(e[a],0,a);else for(let n=r+1;n<a;n++)i[n]=e[r]+(e[a]-e[r])*(n-r)/(a-r);r=a}return r>=0&&i.fill(e[r],r),Array.from(i,(a,n)=>+((i[Math.max(0,n-1)]+2*a+i[Math.min(t-1,n+1)])/4).toFixed(3))}function T1(){let e={id:S.id,name:"",pal:S.pal,prof:yd(S.prof.subarray(0,S.n*je)),t:S.t};qr(),e.j=S.j.filter(t=>t[0]<S.n),S.tn.length&&(e.m=S.tn.map(t=>t.slice()));for(let t=0;t<20&&(!e.name||C.own.some(i=>i.name===e.name));t++)e.name=nd[Math.floor(Math.random()*nd.length)];at(2),C.own.unshift(e),C.own.length>60&&(C.own.length=60),Je("own",C.own),hd(e,{})}var mt=(e,t,i,r,a,n,o,s,l)=>({id:e,name:t,look:{kind:i,a:r,b:a,c:n},st:o.split("").map(Number),tier:s,say:l}),un=["","Common","Uncommon","Rare","Legend"],bd=["Speed","Grip","Weight","Brakes"],Na=[mt("clay","Old Clay",3,1,11,10,"2343",1,"Dug up in somebody\u2019s garden."),mt("pepper","Peppermint",7,0,10,0,"3333",1,"Smells faintly of sweets."),mt("bee","Bumblebee",1,2,13,2,"3423",1,"Buzzes on fast straights."),mt("puddle","Puddle",6,6,5,10,"3324",1,"Leaves everything a bit damp."),mt("lime","Limeade",0,3,10,4,"4323",1,"Fizzy, and a bit light."),mt("brick","Brick End",3,0,1,12,"2352",1,"You don\u2019t bump it. It bumps you."),mt("ink","Inkling",3,7,6,10,"3225",1,"Not the quickest, but it brakes later than anyone."),mt("cats","Alley Cat",0,4,2,11,"3432",1,"Always lands on its feet."),mt("ox","Oxblood",1,0,13,10,"4342",2,"Deep red and in no hurry to share."),mt("sea","Sea Glass",6,5,4,10,"3514",2,"Smoothed by a thousand tides."),mt("plum","Sugar Plum",2,8,9,10,"4333",2,"Sparkly, and knows it."),mt("ball","Ball Bearing",4,11,6,11,"4153",2,"Escaped from a digger."),mt("jelly","Jellyfish",5,9,8,6,"3424",2,"Glows when it\u2019s cross."),mt("humbug","Humbug",7,13,10,13,"4432",2,"Bah."),mt("lagoon","Lagoon",1,5,6,2,"3335",3,"You can hear the sea in it."),mt("lava","Lava Lamp",5,1,0,2,"5324",3,"Mesmerising. Watch the road."),mt("cannon","Cannonball",4,13,1,12,"4253",3,"Clears its own path."),mt("tiger","Tiger Eye",0,1,13,2,"4523",3,"Corners like it\u2019s hunting."),mt("frost","Frostbite",6,10,6,5,"5432",3,"Cold, quick and quiet."),mt("squid","Giant Squid",3,13,9,7,"3425",3,"Ten arms, and every one of them is a brake."),mt("milky","Milky Way",2,7,8,10,"5424",4,"There\u2019s a whole sky in there."),mt("gold","King\u2019s Gold",4,2,0,1,"4353",4,"Heavier than it looks. Worth it."),mt("phoenix","Phoenix",5,0,2,1,"5334",4,"Lose it and it always comes back. For someone else."),mt("doodle","The Marblehorn",3,9,5,2,"4434",4,"The one the whole playground talks about.")],Tt=e=>Na.find(t=>t.id===e)||null;var E1=["Pip","Bosco","Cleo","Taw","Mibs","Dottie","Flint","Rosetta","Ember","Suma","Indigo","Onyx","Mirage","Kintsugi"];function Td(e,t,i){let r=Math.max(1,...e.map(h=>Tt(h).tier)),a=E1.slice(),n=Na.filter(h=>!e.includes(h.id)),o=[],s=h=>h.splice(Math.floor(i()*h.length),1)[0],l=Math.min(4,r+1);for(let h of[Math.max(1,l-1),l,1+Math.floor(i()*l)]){let c=n.filter(u=>u.tier===h);for(let u=l;!c.length&&u>0;u--)c=n.filter(g=>g.tier===u);if(c.length||(c=n.slice()),!c.length)break;let d=c[Math.floor(i()*c.length)];n.splice(n.indexOf(d),1),o.push({name:s(a),id:d.id,need:Math.max(1,d.tier-1),skill:[0,.7,.755,.845,.925][d.tier]+Math.min(.02,t*.0015)+(i()-.5)*.02,l:Math.min(4,Math.floor(i()*2)+d.tier-1),r:Math.floor(i()*4)})}return o}var dn="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",Us=5,Kl=e=>{let t="";for(let i=0;i<e.length;i+=3){let r=e[i]<<16|(e[i+1]||0)<<8|(e[i+2]||0);t+=dn[r>>18]+dn[r>>12&63]+(i+1<e.length?dn[r>>6&63]:"")+(i+2<e.length?dn[r&63]:"")}return t},Jl=e=>{let t=[],i=0,r=0;for(let a of e){let n=dn.indexOf(a);if(n<0)throw 0;i=i<<6|n,r+=6,r>=8&&(r-=8,t.push(i>>r&255),i&=(1<<r)-1)}return t},Is=class{constructor(){this.b=[]}u8(t){this.b.push(Se(Math.round(t),0,255))}n(t){for(t=Math.max(0,Math.round(t));t>127;)this.b.push(t&127|128),t=Math.floor(t/128);this.b.push(t)}z(t){t=Math.round(t),this.n(t<0?-t*2-1:t*2)}s(t){let i=[...new TextEncoder().encode(t)].slice(0,90);this.n(i.length),this.b.push(...i)}},Os=class{constructor(t){this.b=t,this.i=0}u8(){if(this.i>=this.b.length)throw 0;return this.b[this.i++]}n(t){let i=0,r=1,a;do a=this.u8(),i+=(a&127)*r,r*=128;while(a>127&&r<1e12);if(i>t)throw 0;return i}z(t){let i=this.n(t*2+1);return i&1?-(i+1)/2:i/2}s(){let t=this.n(90),i=[];for(let r=0;r<t;r++)i.push(this.u8());return new TextDecoder().decode(new Uint8Array(i)).replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\ufffd]/g,"").trim()}},Yl=e=>e.reduce((t,i,r)=>t+i*(r%7+1)&65535,42);function Ed(e){let t=new Is;t.n(e.length);let i=0;for(let[n,o]of e){let s=Se(Math.round((n-i)*10),0,255);t.u8(s),i+=s/10,t.u8((o+6.4)*19.8)}let r=e.map((n,o)=>[o,n[2]]).filter(n=>n[1]>.15);t.n(r.length);let a=0;for(let[n,o]of r)t.n(n-a),t.u8(o*10),a=n;return Kl(t.b)}function Zl(e,t,i,r){let a=new Os(Jl(e)),n=a.n(3e3),o=[],s=[],l=new Array(n).fill(0),h=0;for(let _=0;_<n;_++)h+=a.u8()/10,o.push(h),s.push(a.u8()/19.8-6.4);let c=0;for(let _=a.n(3e3);_>0;_--)c+=a.n(3e3),l[c]=a.u8()/10;if(n<2)throw 0;let d=_=>_<n&&_/Us<t?[_/Us,o[_],s[_],l[_]]:[t,r,s[n-1],0],u=Math.ceil(t*Us-1e-6),g=_=>d(Se(_,0,u)),v=_=>{let p=g(_-1),f=g(_+1);return f[0]>p[0]?[(f[1]-p[1])/(f[0]-p[0]),(f[2]-p[2])/(f[0]-p[0])]:[0,0]};return{time:t,at(_){let p=Se(Math.floor(_*Us),0,u-1),f=g(p),E=g(p+1),D=Math.max(.001,E[0]-f[0]),R=Se((_-f[0])/D,0,1),T=v(p),b=v(p+1),m=(y,I,N,w)=>{let U=R*R,O=U*R;return(2*O-3*U+1)*y+(O-2*U+R)*N*D+(3*U-2*O)*I+(O-U)*w*D};return[Se(m(f[1],E[1],T[0],b[0]),0,r),Se(m(f[2],E[2],T[1],b[1]),-6.2,6.2),Math.max(0,f[3]+(E[3]-f[3])*R),T[0]+(b[0]-T[0])*R]}}}function wd(e){let t=new Is,i=e.track;t.u8(4),t.s(e.from);for(let n of["kind","a","b","c"])t.u8(e.look[n]);if(t.n(e.time*1e3),i.prof){t.u8(Math.round(i.prof.length/je)),t.s(i.name),t.u8(i.pal),t.n(i.sd),t.n((i.t==null?.5:i.t)*100);let n=0;for(let l of i.prof){let h=Math.round(l*1e3);t.z(h-n),n=h}if(t.u8(i.j?1:0),i.j){t.n(i.j.length);for(let[l,h]of i.j)t.n(l*1e5),t.u8(h)}let o=i.m||[];t.n(o.length);let s=0;for(let[l,h]of o)t.n(l-s),t.u8(h),s=l}else t.u8(0),t.u8(i.l),t.u8(i.r);let r=Jl(e.run);t.n(r.length),t.b.push(...r);let a=Yl(t.b);return t.b.push(a>>8,a&255),"MH4."+Kl(t.b)}function Ql(e){let t=/MH4\.([A-Za-z0-9_-]{20,60000})/.exec(String(e||""));if(!t)return/MH[23]\.[A-Za-z0-9_-]{20}/.test(String(e||""))?"old":null;try{let i=Jl(t[1]),r=i.splice(-2);if(Yl(i)!==(r[0]<<8|r[1]))return"cut";let a=new Os(i);if(a.u8()!==4)return"cut";let n={from:a.s().slice(0,16)||"A friend",look:{}};for(let h of["kind","a","b","c"])n.look[h]=a.u8()%(h==="kind"?za.length:ti.length);if(n.time=a.n(36e5)/1e3,n.time<5)return"cut";let o=a.u8();if(o>Ir)return"cut";let s;if(o){s={name:a.s().slice(0,22)||"A track",pal:a.u8()%Vt.length,seed:a.n(99999)+0||1,t:a.n(100)/100,prof:[]};let h=0;for(let u=0;u<o*je;u++){if(h+=a.z(1e3),h<0||h>1e3)return"cut";s.prof.push(h/1e3)}if(a.u8()){s.j=[];for(let u=a.n(400);u>0;u--){let g=a.n(Ir*1e5)/1e5,v=a.u8();if(v<1||v>3)return"cut";s.j.push([g,v])}}let c=a.n(200),d=0;c&&(s.m=[]);for(let u=0;u<c;u++){d+=a.n(2e3);let g=a.u8();if(g>7)return"cut";s.m.push([d,g])}}else{let h=a.u8(),c=a.u8();if(h>4||c>3)return"cut";s={l:h,r:c}}let l=[];for(let h=a.n(2e4);h>0;h--)l.push(a.u8());return n.run=Kl(l),Zl(n.run,n.time,0,1e5).at(1),n.track=s,n.id="c"+Yl(i).toString(36)+i.length.toString(36)+Math.round(n.time*1e3).toString(36),o&&(s.id=n.id),n}catch{return"cut"}}var Ua=window.Native||null,w1="https://github.com/theboyjones-oss/marblehorn/releases/latest/download/Marblehorn.apk",vt={},Ld=e=>{vt=e},eh={};function th(e){let t=e.filter(i=>!eh[i]);return t.length&&vt.view.pics(t.map(i=>Tt(i).look),Vt[8],132).forEach((i,r)=>{eh[t[r]]=i}),e.map(i=>eh[i])}var Ad=null,Rd="",A1=()=>{let e=JSON.stringify(C.look);return e!==Rd&&(Rd=e,Ad=vt.view.pics([C.look],Vt[8],132)[0]),Ad},ks=()=>C.use&&C.bag.m.includes(C.use)?Tt(C.use):null,pn=()=>{let e=ks();return e?{look:e.look,st:e.st,name:e.name}:{look:C.look,st:[3,3,3,3],name:"Your own"}},Dd=()=>Je("bag",C.bag),Nd=e=>`<div class="st">${bd.map((t,i)=>`<span>${t}</span><i class="v${e[i]}" role="img" aria-label="${e[i]} out of 5">${"<u></u>".repeat(5)}</i>`).join("")}</div>`,fn=(e,t)=>{C.after=!1,C.mode="page",C.show=t||null,Yi("page"),V("#page").innerHTML=`<div class="card">${e}</div>`,V("#page").scrollTop=0},$r=e=>{e.open&&e.close()};function Yr(e){vt.leave(),mi(8),e===void 0&&(e=C.use&&ks()?C.use:"");let t=e?Tt(e):null,i=t&&C.bag.m.includes(e),r=(ks()||{id:""}).id===e,a=th(C.bag.m),n=Na.filter(s=>!C.bag.m.includes(s.id)),o=V("#page").scrollTop;fn(`<h1>${t?Xe(t.name):"Your own marble"}</h1><p class="sub">${t?`${un[t.tier]}. ${Xe(t.say)}`:"Yours for good. You can\u2019t lose it at keepsies."}</p>${Nd(t?t.st:[3,3,3,3])}
  ${r?'<p class="on">You\u2019re racing with this one</p>':i||!t?'<button class="btn" id="us">Race with this one</button>':""}${t?"":'<button class="btn alt" id="ed">Change how it looks</button>'}
  <h2>Your bag</h2><div class="mbs"><button data-m="" aria-pressed="${!e}"><img alt="" src="${A1()}"><span>Your own</span></button>${C.bag.m.map((s,l)=>`<button data-m="${s}" aria-pressed="${s===e}"><img alt="" src="${a[l]}"><span>${Xe(Tt(s).name)}</span></button>`).join("")}</div>
  <p class="sub">${n.length?`${C.bag.m.length} of ${Na.length} collected. Win the rest at keepsies.`:"You have every marble there is."}</p><button class="btn alt" id="kp">Play keepsies</button><div class="links"><button id="hm">Home</button></div>`,t?t.look:C.look),e!==void 0&&C.bagAt&&(V("#page").scrollTop=o),C.bagAt=1,V("#page").querySelector(".mbs").onclick=s=>{let l=s.target.closest("button");l&&(vt.Snd.init(),vt.Snd.clack(.35),at(0),Yr(l.dataset.m))},V("#us")&&(V("#us").onclick=()=>{C.use=e,Je("use",e),at(1),Yr(e)}),V("#ed")&&(V("#ed").onclick=vt.workshop),V("#kp").onclick=()=>Cr(),V("#hm").onclick=vt.home}var Cd=()=>{C.bag.of=Td(C.bag.m,C.bag.wins,Math.random),Dd()};function Cr(){vt.leave(),mi(6),(!C.bag.of||C.bag.of.some(i=>C.bag.m.includes(i.id)||!Tt(i.id))||!C.bag.of.length&&C.bag.m.length<Na.length)&&Cd();let e=C.bag.of,t=th(e.map(i=>i.id));fn(`<h1>Keepsies</h1><p class="sub">You each put in a marble. Win the race and you keep both.</p>${e.length?`<div class="list">${e.map((i,r)=>{let a=Tt(i.id);return`<button class="row lite" data-o="${r}"><img alt="" src="${t[r]}"><span><b>${Xe(a.name)}</b>${Xe(i.name)} is playing for this. ${un[a.tier]}</span></button>`}).join("")}</div><button class="btn alt" id="ot">Find other players</button>`:'<p class="news good">You\u2019ve won every marble in the playground. Nobody will play you now.</p>'}<div class="links"><button id="bg">Your bag</button><button id="hm">Home</button></div>`,e.length?Tt(e[0].id).look:C.look),V("#page").onclick=i=>{let r=i.target.closest("[data-o]");r&&C.mode==="page"&&(vt.Snd.init(),vt.Snd.clack(.35),Ud(+r.dataset.o))},V("#ot")&&(V("#ot").onclick=()=>{vt.Snd.init(),vt.Snd.clack(.2),Cd(),Cr()}),V("#bg").onclick=()=>Yr(),V("#hm").onclick=vt.home}function Ud(e,t){let i=C.bag.of[e],r=Tt(i.id),a=C.bag.m.filter(l=>Tt(l).tier>=i.need),n=th(a);a.includes(t)||(t=a.slice().sort((l,h)=>Tt(l).tier-Tt(h).tier)[0]);let o=V("#page").scrollTop,s=C.stk===i.id;C.stk=i.id,fn(`<h1>${Xe(r.name)}</h1><p class="sub">${un[r.tier]}. ${Xe(r.say)}</p>${Nd(r.st)}${a.length?`<h2>What will you put in?</h2><div class="mbs">${a.map((l,h)=>`<button data-m="${l}" aria-pressed="${l===t}"><img alt="" src="${n[h]}"><span>${Xe(Tt(l).name)}</span></button>`).join("")}</div><p class="sub">You\u2019ll race with it. If you lose, ${Xe(i.name)} keeps ${Xe(Tt(t).name)}.</p><button class="btn" id="go">Play ${Xe(i.name)}</button>`:`<p class="news">${Xe(i.name)} wants something ${un[i.need].toLowerCase()} or better. Win one of those first.</p>`}<div class="links"><button id="bk">Back</button></div>`,r.look),s&&(V("#page").scrollTop=o),a.length&&(V("#page").querySelector(".mbs").onclick=l=>{let h=l.target.closest("button");h&&(l.stopPropagation(),vt.Snd.clack(.3),Ud(e,h.dataset.m))},V("#go").onclick=()=>vt.start(wi(_r(i.l,i.r)),{keep:{...i,stake:t}})),V("#bk").onclick=l=>{l.stopPropagation(),Cr()}}function ih(e,t){let i=C.bag;i.n++,i.of=null,t?(i.wins++,i.m.includes(e.id)||i.m.push(e.id)):(i.m=i.m.filter(a=>a!==e.stake),i.m.length||(i.m.push("clay"),i.gift=1)),ks()||(C.use="",Je("use","")),Dd();let r=i.gift;return delete i.gift,r}var Id=(e,t,i)=>t?`<p class="news good">${Xe(Tt(e.id).name)} is yours, and you keep ${Xe(Tt(e.stake).name)}.</p>`:`<p class="news">${Xe(e.name)} keeps your ${Xe(Tt(e.stake).name)}.${i?" You find an Old Clay down the back of the sofa, so you\u2019re not out yet.":""}</p>`;function Od(e,t,i,r){t.innerHTML=`<h2>Give up?</h2><p>If you leave now, ${Xe(e.name)} keeps your ${Xe(Tt(e.stake).name)}.</p><button class="btn" id="ok">Keep racing</button><button class="btn alt" id="no">Give it up</button>`,t.showModal(),V("#ok").onclick=()=>{$r(t),r&&r()},V("#no").onclick=()=>{$r(t),ih(e,!1),i()}}var Ia=li("ghosts",{}),rh=e=>Ia[e],kd=(e,t,i)=>{let r=Ia[e];r&&r.t<=t||(Ia[e]={t,run:i},Je("ghosts",Ia))},Fd=e=>{delete Ia[e],Je("ghosts",Ia)},Fs="That challenge is from an older Marblehorn, before the tracks got wider. Ask your friend to update and send a new one.",R1=e=>e.track.prof?e.track.name:wi(_r(e.track.l,e.track.r)).name,C1=e=>e.track.prof?e.track:wi(_r(e.track.l,e.track.r));function P1(e,t){if(C.set.name)return t();e.innerHTML='<form method="dialog"><h2>Who\u2019s the challenge from?</h2><p>Your friend will see this name on your ghost.</p><input id="nm" maxlength="16" aria-label="Your name" autocomplete="off"><button class="btn" id="ok">Next</button><button class="btn alt" id="no" type="button">Cancel</button></form>',e.showModal(),V("#nm").focus(),V("#ok").onclick=i=>{i.preventDefault();let r=V("#nm").value.trim();r&&(C.set.name=r,Je("set",C.set),$r(e),t())},V("#no").onclick=()=>$r(e)}function Bs(e,t,i){P1(i,async()=>{let r=wd({from:C.set.name,look:pn().look,time:t.t,run:t.run,track:e.prof?{...e,sd:Rs(e)}:e}),a=`I rolled ${e.name} in ${fi(t.t)} on Marblehorn. Can you beat my ghost?

Copy this whole message, open Marblehorn, tap Challenges, then Paste a challenge.

Get the game: ${w1}

${r}`;if(Ua&&Ua.shareText)return Ua.shareText(a);if(navigator.share)try{return await navigator.share({text:a})}catch(o){if(o&&o.name==="AbortError")return}let n=!1;try{await navigator.clipboard.writeText(a),n=!0}catch{}i.innerHTML=`<h2>${n?"Copied":"Copy this message"}</h2><p>${n?"Paste it into a message to your friend.":"Press and hold the box, choose Select all, then Copy, and send it to your friend."}</p>${n?"":'<textarea id="tx" readonly rows="6"></textarea>'}<button class="btn" id="ok">Done</button>`,n||(V("#tx").value=a,V("#tx").onfocus=()=>V("#tx").select()),i.showModal(),V("#ok").onclick=()=>$r(i)})}function mn(e){let t=Ql(e);if(!t||!t.id)return t;let i=C.ch.findIndex(r=>r.id===t.id);return i>=0?C.ch[i]:(C.ch.unshift(t),C.ch.length>20&&(C.ch.length=20),Je("challenges",C.ch),t)}function Jr(e){vt.leave(),mi(1),fn(`<h1>Challenges</h1><p class="sub">Race a friend\u2019s ghost, on their track or one of the game\u2019s.</p>${e?`<p class="news">${Xe(e)}</p>`:""}<button class="btn" id="pt">Paste a challenge</button>${C.ch.length?`<h2>Waiting for you</h2><div class="list">${C.ch.map(t=>`<button class="row lite plain" data-c="${Xe(t.id)}"><span><b>${Xe(t.from)}</b>${Xe(R1(t))}, ${fi(t.time)}${t.mt?t.mt<t.time?`. Beaten: ${fi(t.mt)}`:`. Your best: ${fi(t.mt)}`:""}</span></button>`).join("")}</div>`:""}<h2>Send one</h2><p>Race any track, then tap Challenge a friend on its page. Your best run goes with it as a ghost.</p><div class="links"><button id="hm">Home</button></div>`,C.look),V("#page").onclick=t=>{let i=t.target.closest("[data-c]");i&&Kr(C.ch.find(r=>r.id===i.dataset.c))},V("#hm").onclick=vt.home,V("#pt").onclick=async()=>{let t="";Ua&&Ua.paste&&(t=Ua.paste()||"");let i=Ql(t);if(i&&i.id)return Kr(mn(t));L1(i)}}var Pd="Part of that message is missing. Copy the whole thing and try again.";function L1(e){let t=vt.dlg;t.innerHTML=`<h2>Paste a challenge</h2><p id="bx">${e==="cut"?Pd:e==="old"?Fs:"Copy the whole message from your friend, then press and hold in the box and choose Paste."}</p><textarea id="tx" rows="5" aria-label="Challenge message"></textarea><button class="btn" id="ok">Open it</button><button class="btn alt" id="no">Cancel</button>`,t.showModal(),V("#no").onclick=()=>$r(t),V("#ok").onclick=()=>{let i=mn(V("#tx").value);if(i&&i.id)return $r(t),Kr(i);V("#bx").textContent=i==="cut"?Pd:i==="old"?Fs:"There\u2019s no challenge in that. It should have a long line starting MH4.",at(1)}}function Kr(e){vt.leave();let t=C1(e);mi(t.pal),fn(`<h1>${Xe(e.from)}\u2019s challenge</h1><p class="sub">Roll ${Xe(t.name)} in under ${fi(e.time)}.</p>${e.mt?`<p class="news ${e.mt<e.time?"good":""}">${e.mt<e.time?`You did it in ${fi(e.mt)}.`:`Your best so far is ${fi(e.mt)}.`}</p>`:""}<button class="btn" id="go">Race the ghost</button>${e.mr?'<button class="btn alt" id="sb">Send your ghost back</button>':""}<div class="links">${t.prof?'<button id="kt">Keep this track</button>':""}<button id="dl">Delete</button><button id="hm">Home</button></div>`,e.look),V("#go").onclick=()=>vt.start(t,{ch:e}),V("#sb")&&(V("#sb").onclick=()=>Bs(t,{t:e.mt,run:e.mr},vt.dlg)),V("#kt")&&(C.own.some(r=>r.id==="k"+e.id)?V("#kt").hidden=!0:V("#kt").onclick=()=>{C.own.unshift({...t,id:"k"+e.id}),C.own.length>60&&(C.own.length=60),Je("own",C.own),at(1),V("#kt").textContent="Kept in your tracks",V("#kt").disabled=!0}),V("#dl").onclick=()=>{C.ch=C.ch.filter(i=>i!==e),Je("challenges",C.ch),Jr()},V("#hm").onclick=vt.home}var We=new Es(V("#gl")),nt=V("#ask"),vn={},Xt={t:0,n:0},Gs=0,gn=0,Qr=e=>C.lg.s[e]||(C.lg.s[e]={round:0,pts:{},res:[],best:0}),Wd=()=>Je("league",C.lg);function Xd(e){let t=Qr(e);return["You",...ni[e].rivals].map((r,a)=>({name:r,me:!a,p:t.pts[r]||0,w:(t.wins||{})[r]||0,i:a})).sort((r,a)=>a.p-r.p||a.w-r.w||a.me-r.me||r.i-a.i)}var jd=(e,t)=>`<ol class="table">${e.map(i=>`<li class="${i.me?"me":""}">${i.c?`<i style="background:${i.c}"></i>`:""}<b>${Xe(i.name)}</b><span>${t(i)}</span></li>`).join("")}</ol>`,Bd={},D1=e=>Bd[e]||(Bd[e]=We.swatch(Vt[e],e+1,150,130)),Mn=()=>{C.after=!1,C.show=null,V("#page").onclick=null,clearTimeout(C.late),Cs(!1),Ie.hush(),Ae.on(!1)};function ur(e){let t=e===!0?V("#home").scrollTop:0;Mn(),C.mode="home";let i=Math.min(C.lg.open,4),r=Qr(i),a=ni[i],n=r.round>=4;mi(a.rounds[Math.min(3,r.round)].pal),Yi("home");let o=s=>{let l=C.best[s.id];return`<button class="row" data-p="${s.id}"><img alt="" src="${D1(s.pal)}"><span><b>${Xe(s.name)}</b>${l?`${Ui[l.p]}${l.t?`, best ${fi(l.t)}`:""}`:"Not raced yet"}</span></button>`};V("#home").innerHTML=`<h1 class="logo">Marblehorn</h1><div class="sheet"><button class="pill gear" id="gear">Settings</button>
  <button class="big" id="lgo"><b>${a.name}</b>${n?"Season finished. See the table":`Race round ${r.round+1} of 4: ${Xe(a.rounds[r.round].name)}`}</button>
  <div class="two"><button class="tile" id="mine"><b>Your marbles</b>Racing: ${Xe(pn().name)}</button><button class="tile" id="draw"><b>Draw a track</b>With jumps, loops and a tune</button></div>
  <div class="two"><button class="tile" id="keep"><b>Keepsies</b>Win your rivals\u2019 marbles</button><button class="tile" id="chal"><b>Challenges</b>${C.ch.some(s=>!s.mt)?`${Xe(C.ch.find(s=>!s.mt).from)} is waiting`:"Race a friend\u2019s ghost"}</button></div>
  ${C.own.length?`<h2>Your tracks</h2><div class="list">${C.own.map(o).join("")}</div>`:""}
  <h2>Leagues</h2><div class="list">${ni.map((s,l)=>{let h=Qr(l),c=l>C.lg.open;return`<button class="row plain" data-l="${l}" ${c?'data-locked="1"':""}><span><b>${s.name}</b>${c?`Finish in the top 3 of the ${ni[l-1].name}`:h.best?`Best season: ${Ui[h.best]}`:s.blurb}</span></button>`}).join("")}</div>
  <h2>Single race</h2><div class="list">${ni.map((s,l)=>l<=C.lg.open?s.rounds.map((h,c)=>o(wi(_r(l,c)))).join(""):"").join("")}</div></div>`,V("#home").scrollTop=t}function Pr(e,t,i){i||Mn(),C.after=!!i,C.mode="league";let r=ni[e],a=Qr(e),n=a.round>=4;i||mi(r.rounds[Math.min(3,a.round)].pal),Yi("page"),V("#page").innerHTML=`<div class="card">${t||""}<h1>${r.name}</h1><p class="sub">${n?"Season finished":a.round?`After ${a.round} of 4 rounds`:`Four rounds. Finish in the top 3 to ${e<4?"move up":"take a medal"}.`}</p>${jd(Xd(e),o=>o.p+" pts")}
  ${n?`${e<4&&C.lg.open>e?`<button class="btn" id="up">Go to the ${ni[e+1].name}</button>`:""}<button class="btn ${e<4&&C.lg.open>e?"alt":""}" id="re">Start a new season</button>`:`<button class="btn" id="go">Race round ${a.round+1}</button>`}<div class="links"><button id="hm">Home</button></div>
  <ul class="rounds">${r.rounds.map((o,s)=>`<li class="${s===a.round?"now":""}"><span>${Xe(o.name)}</span><span>${a.res[s]?Ui[a.res[s]]:s===a.round?"Next":""}</span></li>`).join("")}</ul></div>`,V("#page").scrollTop=0,V("#go")&&(V("#go").onclick=()=>Ji(wi(_r(e,a.round)),{league:e})),V("#re")&&(V("#re").onclick=()=>{C.lg.s[e]={round:0,pts:{},res:[],best:a.best},Wd(),Pr(e,"",i)}),V("#up")&&(V("#up").onclick=()=>Pr(e+1,"",i)),V("#hm").onclick=ur}function Hs(e,t){if(!t&&String(e.id)[0]==="c"&&!e.own){let n=C.ch.find(o=>o.id===e.id);if(n)return Kr(n)}t||(Mn(),mi(e.pal)),C.after=!!t,C.mode="page",Yi("page");let i=C.best[e.id],r=!!e.prof,a=mr(As(e));V("#page").innerHTML=`<div class="card">${t&&t.head?`<h1>${t.head}</h1>`:`<h1>${t?t.pos===1?"You won!":Ui[t.pos]+" place":Xe(e.name)}</h1>`}<p class="sub">${t?fi(t.time)+(t.record?", your fastest yet":"")+`. Top speed ${t.top} km/h${t.fast?", a new record":""}`:i?`Best: ${Ui[i.p]}${i.t?` in ${fi(i.t)}`:""}`:`${(a.len/1e3).toFixed(1)} km`}</p>${t&&t.extra?t.extra:""}${t?jd(t.table,n=>n.t):`<div style="margin-top:12px">${hn(Wl(a))}</div>`}
  ${t&&t.league!=null?'<button class="btn" id="tb">See the league table</button>':`<button class="btn" id="go">${t&&t.go?t.go:t?"Race again":"Race it"}</button>`}${(t?t.dare:rh(e.id))?`<button class="btn alt" id="df">${t&&t.ch?"Send your ghost back":"Challenge a friend"}</button>`:""}<div class="links">${r&&!t?'<button id="rn">Rename</button><button id="dl">Delete</button>':""}<button id="hm">Home</button></div></div>`,V("#page").scrollTop=0,V("#tb")&&(V("#tb").onclick=()=>Pr(t.league,t.news,!0)),V("#go")&&(V("#go").onclick=()=>t&&t.next?t.next():Ji(e,{quick:!!t,ch:t&&t.ch})),V("#hm").onclick=ur,V("#df")&&(V("#df").onclick=()=>t&&t.ch?Bs(e,{t:t.ch.mt,run:t.ch.mr},nt):Bs(e,rh(e.id),nt)),r&&!t&&(V("#rn").onclick=()=>zd("Name your track",e.name,n=>{e.name=n,Je("own",C.own),Hs(e)}),V("#dl").onclick=()=>zd(`Delete ${e.name}?`,null,()=>{C.own=C.own.filter(n=>n!==e),Je("own",C.own),delete C.best[e.id],Je("times",C.best),Fd(e.id),ur()}))}function zd(e,t,i){nt.innerHTML=`<form method="dialog"><h2>${Xe(e)}</h2>${t!=null?`<input id="nm" maxlength="22" value="${Xe(t)}" aria-label="Name" autocomplete="off">`:"<p>The track and its times will be gone for good.</p>"}<button class="btn" id="ok">${t!=null?"Save name":"Delete"}</button><button class="btn alt" id="no" type="button">Cancel</button></form>`,nt.showModal(),t!=null&&V("#nm").select(),V("#ok").onclick=r=>{r.preventDefault();let a=t!=null?V("#nm").value.trim():1;nt.close(),a&&i(a)},V("#no").onclick=()=>nt.close()}function cr(e){let t=C.set,i=(r,a)=>`<div class="seg">${a.map(([n,o])=>`<button type="button" data-k="${r}" data-v='${JSON.stringify(n)}' aria-pressed="${t[r]===n}">${o}</button>`).join("")}</div>`;nt.innerHTML=`<h2>Settings</h2><p class="lb">Controls</p>${i("mode",[["tilt","Tilt"],["touch","Touch"]])}<p class="nt">${e||"Tilt the phone, drag anywhere, or use the arrow keys on a computer."}</p>${t.mode==="tilt"?`<p class="lb">Tilt sensitivity</p>${i("sens",[[0,"Low"],[1,"Medium"],[2,"High"]])}<button class="btn alt" id="tn">Set up tilt again</button>`:""}<p class="lb">Steering help</p>${i("help",[[!0,"On"],[!1,"Off"]])}<p class="lb">Sound</p><div class="seg"><button data-m="0" aria-pressed="${!C.mute}">On</button><button data-m="1" aria-pressed="${C.mute}">Off</button></div><button class="btn" id="ok">Done</button>`,nt.open||nt.showModal(),V("#ok").onclick=()=>nt.close(),V("#tn")&&(V("#tn").onclick=()=>ah(()=>cr())),nt.querySelectorAll(".seg button").forEach(r=>r.onclick=async()=>{if(r.dataset.m)return C.mute=r.dataset.m==="1",Ie.mute(C.mute),Je("mute",C.mute),cr();let a=r.dataset.k,n=JSON.parse(r.dataset.v);if(a==="mode"&&n==="tilt"){if(t.mode="tilt",Je("set",t),Rr(),cr("Asking your phone\u2026"),await ln.ask())return t.tuned?cr():ah(()=>cr());t.mode="touch",Je("set",t),Rr(),nt.open&&cr(qd);return}t[a]=n,a==="sens"&&(t.fwd=0),Je("set",t),Rr(),cr()})}var qd="To steer by tilting, use the Marblehorn app, or open this game in your phone\u2019s own browser. The Claude app doesn\u2019t let pages feel the phone move.";function $d(){Mn(),C.show=null,C.mode="gar",Yi("gar");let e=i=>{C.look=i,Je("look",i),t()},t=()=>{let i=C.look,r=V(".bench")?V(".bench").scrollTop:0,a=(s,l)=>`<p class="lb">${s}</p><div class="sw">${ti.map((h,c)=>`<button data-k="${l}" data-i="${c}" aria-pressed="${i[l]===c}" aria-label="${Ch[c]}"><i style="background:${h}"></i></button>`).join("")}</div>`;V("#gar").innerHTML=`<div id="turn"></div><button class="pill tl" id="gb">Done</button><button class="pill tr" id="gr">Surprise me</button><div class="bench"><p class="lb">Glass</p><div class="chips">${za.map((s,l)=>`<button data-k="kind" data-i="${l}" aria-pressed="${i.kind===l}">${s}</button>`).join("")}</div>${a("Main colour","a")}${a("Second colour","b")}${a("Tint and third colour","c")}</div>`,V(".bench").scrollTop=r,V("#gb").onclick=()=>{C.use="",Je("use",""),Yr("")},V("#gr").onclick=()=>{Ie.init(),Ie.ping(.5),e(ro(Math.random))},V(".bench").onclick=s=>{let l=s.target.closest("[data-k]");l&&(Ie.init(),Ie.clack(.35),at(0),e(Object.assign({},C.look,{[l.dataset.k]:+l.dataset.i})))};let n=null,o=V("#turn");o.onpointerdown=s=>{n=[s.clientX,s.clientY];try{o.setPointerCapture(s.pointerId)}catch{}},o.onpointermove=s=>{n&&(vn.d=(vn.d||0)+(s.clientX-n[0])*.014,vn.e=(vn.e||0)+(s.clientY-n[1])*.014,n=[s.clientX,s.clientY])},o.onpointerup=o.onpointercancel=()=>{n=null}};t()}var Yd="On your side, the phone can\u2019t feel you tip it forward. Roll back a little, or switch to touch in Settings.";function ah(e){let t=0,i=0,r=0,a=1,n=0,o=0,s=!1;Ae.clear(),Ae.on(!0),nt.innerHTML='<h2 id="th"></h2><p id="tp"></p><div class="gauge"><i></i></div><button class="btn" id="ok"></button><button class="btn alt" id="no">Skip</button>',nt.open||nt.showModal();let l=nt.querySelector(".gauge i"),h=V("#ok"),c=(v,_,p)=>{V("#th").textContent=v,V("#tp").textContent=_,h.textContent=p||"",h.hidden=!p},d=()=>{s||(s=!0,cancelAnimationFrame(n),nt.removeEventListener("close",d),nt.open&&nt.close(),e&&e())},u=()=>{t=0,c("Set up tilt","Hold the phone the way you want to play, then press the button.","This is comfortable")};u();let g=v=>{n=requestAnimationFrame(g);let _=Math.min(.05,(v-o)/1e3||0);if(o=v,Ae.read(_),t!==1)return;let p=Ae.raw;l.style.width=Math.min(100,Math.abs(p)/12*100)+"%",Math.abs(p)>7?(Math.sign(p)!==a&&(a=Math.sign(p),i=r=0),i+=_,r=Math.max(r,Math.abs(p)),i>.6&&(t=2,C.set.flip=a<0,C.set.fwd=Se(r*.8,7,16),C.set.tuned=1,Je("set",C.set),Rr(),at(2),Ie.tick(1),c("Got it","That now makes you go faster. Tip the other way to slow down, and lean left or right to steer.","Ready to roll"),V("#no").textContent="Do it again")):i=0};n=requestAnimationFrame(g),h.onclick=()=>{if(t)return d();if(!Ae.live){V("#tp").textContent="No tilt reading yet. Give the phone a little move and try again.";return}if(Ae.level(Ae.v,null,!0),Ae.blind()){V("#tp").textContent=Yd;return}t=1,i=r=0,c("Now tip it forward","Tip the phone the way you want to go faster, and hold it there.")},V("#no").onclick=()=>{t===2?(V("#no").textContent="Skip",l.style.width="0",u()):(C.set.tuned=1,Je("set",C.set),d())},nt.addEventListener("close",d)}var N1=["M50 92V58Q50 34 78 20","M34 92V50Q34 30 56 30H80","M28 92V44Q28 16 52 16T76 44V60"],U1=["M60 16L82 17L74 38","M64 12L84 30L64 48","M58 46L76 66L94 46"];function Ji(e,t){if(t=t||{},Ie.init(),!C.asking){if(C.set.mode==="tilt"&&!Ae.has()){C.asking=!0,ln.ask().then(i=>{if(C.asking=!1,i||(C.set.mode="touch",Je("set",C.set),Rr(),!("ontouchstart"in window)))return Ji(e,t);nt.innerHTML=`<h2>Tilt isn\u2019t available here</h2><p>${qd}</p><button class="btn" id="ok">Play with touch</button>`,nt.showModal(),V("#ok").onclick=()=>{nt.close(),Ji(e,t)}});return}if(Ae.useTilt()&&!C.set.tuned)return ah(()=>Ji(e,t));clearTimeout(C.late),C.after=!1,C.mode="load",C.p=e,C.o=t,mi(e.pal),Yi("run"),V("#hud").className="",V("#hud").innerHTML=`<div class="top"><div><b id="ps">6th</b><b id="sp"><span>0</span><small>km/h</small></b><b id="gp"></b></div><button class="pill" id="quit">Leave</button><span></span></div><canvas id="mini" role="img" aria-label="Map of the marbles around you"></canvas><div id="bar">${[5,4,3,2,1,0].map(i=>`<i data-i="${i}"></i>`).join("")}</div><div id="note"><svg viewBox="0 0 100 100"><path id="na"/><path id="nh"/></svg><b></b></div><div id="msg" aria-live="polite"></div><canvas id="plan"></canvas><div id="intro"><h1>${Xe(e.name)}</h1>${t.league!=null?`<p>${ni[t.league].name}, round ${Qr(t.league).round+1}</p>`:""}${hn(Wl(mr(As(e))))}</div><div id="tip"></div><div id="ball"><i></i></div><button class="pill" id="cen">Reset tilt</button><div id="rdy" hidden></div>`,C.began=!1,V("#quit").onclick=()=>{_n()||sh()},V("#cen").onclick=()=>{Ae.centre(),at(1),Zr("Tilt reset")},setTimeout(()=>{if(C.mode!=="load")return;(!C.M||C.Mid!==e.id)&&(C.M=wh(As(e),Rs(e),{diff:e.diff,items:e.j,tune:e.m}),C.Mid=e.id);let i=e.l==null?C.lg.open:e.l,r=t.keep,a=r?Tt(r.stake):pn(),n,o;if(r){let s=Tt(r.id);n=[{name:r.name,skill:r.skill,st:s.st}],o=[s.look]}else t.ch?(n=[{name:t.ch.from,skill:1,gst:Zl(t.ch.run,t.ch.time,C.M.start,C.M.finish)}],o=[t.ch.look]):(n=Rh(i,e.l==null?-.01:0),o=Lh(n.map(s=>s.name),a.look));if(We.load(C.M,Vt[e.pal],[a.look,...o]),We.tint[1]===We.tint[0]){let s=ti[o[0].b];We.tint[1]=s===We.tint[0]?"#fbf3e2":s}C.race=new Tn(C.M,n,Date.now()%9999,C.set.help?.5:.12,a.st),C.r=C.race.me,C.over=0,C.lastPos=C.race.all.length,V("#ps").textContent=Ui[C.lastPos],C.cal=!1,Cs(!0),Ae.on(!0),Ae.clear(),Ae.touch.steer=0,Ae.touch.gas=.35,ws.load(C.M,Vt[e.pal],We.tint),document.querySelectorAll("#bar i").forEach(s=>{if(!C.race.all[s.dataset.i])return s.remove();s.style.background=We.tint[s.dataset.i]}),t.quick?(V("#intro").hidden=!0,We.u.front.value=1e6,oh()):(C.mode="map",Xt.t=0,Ie.drop())},40)}}var Gd=()=>{Ie.c&&Ie.c.resume(),C.o.league!=null?Pr(C.o.league):C.o.keep?Cr():C.o.ch?Kr(C.o.ch):ur()},sh=()=>{if(C.o.keep&&C.began&&!C.r.done)return Od(C.o.keep,nt,Gd);Gd()};function _n(){return C.mode==="ride"?(nh(),!0):C.mode==="count"?(C.mode="ride",nh(),!0):C.mode==="grid"?(oh(),!0):!1}function oh(){C.mode="ready",lh(!1)}function nh(){C.mode!=="ride"||C.r.done||(C.mode="pause",C.pn=performance.now(),Ie.c&&Ie.c.suspend(),lh(!0))}function lh(e){let t=V("#rdy"),i=Ae.useTilt();C.cs=0,V("#hud").classList.remove("go"),V("#quit").hidden=e,V("#quit").textContent="Leave",V("#cen").hidden=V("#ball").hidden=!0,V("#tip").textContent="",V("#msg").className="",V("#msg").textContent="",V("#note").className="",t.innerHTML=`<div class="rw">${i?'<div id="lvl"><i></i></div>':""}<div><h2>${e?"Paused":"Ready?"}</h2><p id="rm">${i?"Stand, sit or lie back. If you\u2019ve moved, hold the phone how you like it and calibrate.":e?"Take your time.":"Drag to steer. Drag up to roll faster, down to slow. Arrow keys work too."}</p></div></div><button class="btn" id="rg">${e?"Carry on":"Start race"}</button>${i?'<button class="btn alt" id="rc">Calibrate</button>':""}<div class="links">${e?'<button id="rl">Leave race</button>':""}</div>`,t.hidden=!1,V("#rg").onclick=()=>{C.cs||(t.hidden=!0,V("#quit").hidden=!1,V("#quit").textContent="Pause",V("#cen").hidden=V("#ball").hidden=!Ae.useTilt(),V("#hud").classList.add("go"),Ie.c&&Ie.c.resume(),C.mode=e?"count":"grid",Xt.t=0,Xt.n=4)},V("#rg").focus({preventScroll:!0}),i&&(V("#rc").onclick=()=>{if(!Ae.live){V("#rm").textContent="No tilt reading yet. Give the phone a little move and try again.";return}C.cs||(C.cs=1,C.ct=0,V("#rm").textContent="Hold still\u2026",V("#rc").disabled=V("#rg").disabled=!0)}),e&&(V("#rl").onclick=sh)}function Hd(e){if(!Ae.useTilt()||nt.open)return;Ae.read(e),V("#lvl i").style.transform=`translate(${Ae.steer*27}px,${-Ae.gas*27}px)`,V("#lvl").className=Ae.gas>.12?"go":Ae.gas<-.12?"br":"";let t=i=>{C.cs=0,at(2),V("#rm").textContent=i,V("#rc").disabled=V("#rg").disabled=!1};if(C.cs===2){let i=Ae.rawL,r=Math.sign(i);Math.abs(i)<8||r!==C.csn?(C.ct=0,C.csn=r):(C.ct+=e)>.45&&(C.set.over=r,Je("set",C.set),Rr(),C.cal=!0,t("Done. That now steers right. Bring it back to level to start."));return}if(C.cs&&(Ae.settle(C.ct===0,!0),C.ct+=e,C.ct>.8)){if(Ae.over){C.cs=2,C.ct=0,at(1),V("#rm").textContent="You\u2019re on your back. Now lean the phone to the right and hold it.";return}C.cal=!Ae.blind(),t(C.cal?"Done. This is now level. Tip and lean to try it.":Yd)}}function Zr(e){let t=V("#msg");t&&(t.textContent=e,t.className="",t.offsetWidth,t.className="pop"+(/^(\d|Go!)$/.test(e)?" cnt":""))}var zs=(e,t)=>{let i=performance.now();return i-(C[e]||0)<t?!1:(C[e]=i,!0)};function I1(e){let t=C.r;for(let[i,r]of e){let a=i===t||r[0]==="clack"&&r[2]===t,n=Math.abs(i.s-t.s);if(!a){n<50&&(r[0]==="clack"&&zs("ck",70)&&Ie.clack(r[1]*.35*(1-n/50)),r[0]==="splash"&&(We.splash(r[1],We.mb[i.id].u.a.value),Ie.splash(.35)),r[0]==="peg"&&Ie.ping(.2*r[1]),r[0]==="barrier"&&zs("bk",120)&&Ie.bounce(r[1]*.3*(1-n/50)),r[0]==="fall"&&i.s>t.s&&i.name&&Zr(`${i.name} missed the jump!`));continue}if(r[0]==="clack")zs("ck",60)&&(Ie.clack(.3+.7*r[1]),r[1]>.25&&(at(1),We.shake=Math.max(We.shake,r[1]*.7),We.glint(t.p,Math.round(6+r[1]*18),.6+r[1])));else if(r[0]==="peg")Ie.ping(.4+.6*r[1]),at(1),We.shake=Math.max(We.shake,.3+r[1]*.5),We.glint(t.p,16,1);else if(r[0]==="barrier")Ie.bounce(r[1]),at(r[1]>.6?2:1),We.shake=Math.max(We.shake,.3+r[1]*.6),We.glint(t.p,Math.round(8+r[1]*14),.8);else if(r[0]==="touch")Ie.clack(Se(r[1]/14,.1,.4));else if(r[0]==="chime")Ie.chime(r[1].n);else if(r[0]==="land")Ie.thud(Se(r[1]*.5,.15,.6)),Ie.clack(.3),at(1),We.shake=Math.max(We.shake,Se(r[1]*.5,0,.7));else if(r[0]==="fall")Ie.drop(),at(2),Zr("Too slow!");else if(r[0]==="splash")Ie.splash(1),We.splash(r[1],We.mb[0].u.a.value),at(3);else if(r[0]==="finish"){Ie.end(t.pos<4),at(3),Zr(t.pos===1?"You won!":Ui[t.pos]+" place"),C.over=2.6,Ie.band=!1;for(let o=0;o<70;o++)We.puff([t.p[0]+(Math.random()-.5)*14,t.p[1]+4+Math.random()*6,t.p[2]+(Math.random()-.5)*14],[(Math.random()-.5)*6,Math.random()*4,(Math.random()-.5)*6],.16+Math.random()*.25,2+Math.random(),We.u.inks.value[o%5],4)}}t.pos!==C.lastPos&&!t.done&&(t.pos<C.lastPos&&t.t>4&&t.fell<=0&&zs("ptm",1500)&&Zr(t.pos===1?"You lead!":"Up to "+Ui[t.pos]),C.lastPos=t.pos,V("#ps").textContent=Ui[t.pos])}function O1(){let e=C.r,t=V("#note"),i=e.done||e.fell>0?null:Ah(C.M,e);if(!i){t.className="",C.nc=null;return}let{c:r,dist:a}=i,n=Math.sqrt(18.5/Math.max(r.k,1e-4)*1.22+16*Math.max(0,a+(r.apex-r.a)*.4-4)),o=r.level===0?"g":e.v>n?"r":e.v>n*.86||r.level===2?"a":"g";if(C.nc!==r){C.nc=r;let h=r.angle>1.75?2:r.angle>.85?1:0;V("#na").setAttribute("d",N1[h]),V("#nh").setAttribute("d",U1[h]),t.querySelector("svg").style.transform=r.dir<0?"scaleX(-1)":""}t.className="on "+o;let s=o==="r"?"Brake!":r.level===0?"Flat out":r.level===1?"Ease off":"Slow",l=t.querySelector("b");l.textContent!==s&&(l.textContent=s),o==="r"&&C.warn!==r&&(C.warn=r,Ie.tick(1),at(1))}var Kd=e=>Math.round(e*Zi*2.1),Vd=(e,t)=>Math.max(0,(e.s-t.s)/Math.max(6,t.v)/Zi);function k1(){let e=C.r,t=C.race.all;if(e.done||e.fell>0||e.t<4||t.length<2)return"";let i=C.race.order(),r=e.pos-1;if(!r){let n=i[1];return n?`${Vd(e,n).toFixed(1)} s ahead of ${n.name}`:""}let a=i[r-1];return a.done?"":`${Vd(a,e).toFixed(1)} s behind ${a.name}`}function Jd(){Ie.hush(),Ae.on(!1),clearTimeout(C.late),C.late=setTimeout(()=>Cs(!1),9e4);let e=C.race,t=C.r,i=C.p,r=C.o.league;t.steer=t.gas=0;for(let _=0;_<9e3&&e.all.some(p=>!p.done);_++)e.step(1/60);let a=e.order(),n=a[0].time,o=C.o.keep,s=C.o.ch,l=o||s,h=l?null:C.best[i.id],c=!h||!h.t||t.time<h.t,d=Kd(t.top),u=d>C.fast,g=Ed(e.trk);l||(C.best[i.id]={p:Math.min(t.pos,h?h.p:6),t:Math.min(t.time,h&&h.t||1e9)},Je("times",C.best),kd(i.id,t.time,g));let v={pos:t.pos,time:t.time,top:d,fast:u&&C.fast>0,record:c&&!!(h&&h.t),league:r,dare:!l&&r==null,table:a.map((_,p)=>({name:_.name,me:_===t,c:We.tint[_.id],t:r!=null?`+${to[p]} pts`:_.done?p?"+"+(_.time-n).toFixed(1):fi(n):""}))};if(u&&(C.fast=d,Je("fastest",d)),o){let _=t.pos===1,p=ih(o,_);C.show=null,v.head=_?"You won it!":`${Xe(o.name)} won`,v.extra=Id(o,_,p),v.go=_?"Play again":"Win something back",v.next=Cr}if(s){let _=s.time-t.time;(!s.mt||t.time<s.mt)&&(s.mt=t.time,s.mr=g),Je("challenges",C.ch),v.head=_>0?"You beat the ghost!":"Not this time",v.extra=`<p class="news ${_>0?"good":""}">${_>0?`You were ${_.toFixed(1)} s quicker than ${Xe(s.from)}.`:`${Xe(s.from)} was ${(-_).toFixed(1)} s quicker.`}</p>`,v.ch=s,v.dare=1}if(r!=null){let _=Qr(r);if(a.forEach((p,f)=>{_.pts[p.name]=(_.pts[p.name]||0)+to[f],f||(_.wins=_.wins||{},_.wins[p.name]=(_.wins[p.name]||0)+1)}),_.res[_.round]=t.pos,_.round++,_.round>=4){let p=Xd(r).findIndex(E=>E.me)+1,f=p<=wn&&C.lg.open===r;_.best=Math.min(p,_.best||6),f&&r<4&&(C.lg.open=r+1),v.news=`<p class="news ${p<=wn?"good":""}">${p===1?"Champion!":Ui[p]+" overall."} ${p<=wn?r<4?f?`You\u2019re promoted to the ${ni[r+1].name}.`:"Another podium.":"A World of Marbles medal.":"The top 3 go up. Have another go."}</p>`}Wd()}Hs(i,v)}var F1=[[1.5,()=>Ae.useTilt()?"Lean left and right to steer":"Drag left and right to steer"],[7,()=>Ae.useTilt()?"Tip it forward to roll faster":"Drag up to roll faster"],[13,()=>Ae.useTilt()?"Tip it back when the sign turns red":"Drag down when the sign turns red"],[20,()=>"Go into bends wide, then cut to the inside"],[28,()=>"Hitting the barrier costs a lot of speed"],[35,()=>"Tuck in behind a rival to slipstream past"],[42,()=>""]],Vs=["map","dive","ready","grid","ride","pause","count"];function Zd(e){requestAnimationFrame(Zd);let t=Math.min(.05,(e-Gs)/1e3||.016);if(Gs=e,C.hold||document.hidden)return;let i=C.mode;if(i==="draw")return Sd(e);if(C.after&&C.race)return We.frame(C.race,t,e,"end",.42);if(!Vs.includes(i)){i&&i!=="load"&&(i==="home"?V("#home").scrollTop:0)<innerHeight*.6&&We.desk(C.show||(i==="home"?pn().look:C.look),t,e,C.pal,vn,i==="home"||i==="gar"?.5:.44,i==="home"?1.75:1.5);return}let r=C.r,a=C.M,n=C.race;if(i==="ready")return Hd(t),We.frame(n,t,e,"ride",1);if(i==="pause")return Hd(t),We.frame(n,0,C.pn,"ride",1);if(Ae.read(t),Ae.useTilt()&&(V("#ball i").style.transform=`translate(${Ae.steer*21}px,${-Ae.gas*21}px)`,V("#ball").className=Ae.gas>.12?"go":Ae.gas<-.12?"br":""),i==="map"){Xt.t+=t,We.u.front.value=Pt(0,3,Xt.t)*a.len+20,We.frame(n,t,e,"map",Se(Xt.t/4,0,1)),We.plan(V("#plan"),We.u.front.value,1),Xt.t>4&&(C.mode="dive",Xt.t=0,We.u.front.value=1e6,V("#intro").classList.add("off"));return}if(i==="dive"){Xt.t+=t;let l=Xt.t/2.2;We.frame(n,t,e,"dive",Se(l,0,1)),We.plan(V("#plan"),1e6,1-l*4),l>=1&&oh();return}if(i==="count"||i==="grid"){Xt.t+=t;let l=i==="count",h=3-Math.floor(Xt.t/(l?.6:.8));!C.cal&&Xt.t<1.6&&Ae.settle(Xt.t<=t),h<Xt.n&&(Xt.n=h,h>0?(Zr(String(h)),Ie.tick(0),at(1)):(C.mode="ride",C.cal=!1,Ie.tick(1),C.began=!0,!l&&!a.chimes.length&&Ie.startBand(),Zr("Go!"),at(2),gn=0)),We.frame(n,l?0:t,l?C.pn:e,"ride",1),ws.draw(V("#mini"),n,t);return}for(C.auto?(r.steer=eo(r,1.06,0),Ae.steer=r.steer):(r.steer=Ae.steer,r.gas=Ae.gas),gn=Math.min(gn+t,.1);gn>=1/120;)I1(n.step(1/120)),gn-=1/120;Ie.ride(a,r),We.frame(n,t,e,"ride",1),ws.draw(V("#mini"),n,t);let o=r.fell>0?0:Kd(r.v);if(C.kmh!==o&&(C.kmh=o,V("#sp span").textContent=o),e-(C.gt||0)>220){C.gt=e;let l=k1();V("#gp").textContent!==l&&(V("#gp").textContent=l)}document.querySelectorAll("#bar i").forEach(l=>{n.all[l.dataset.i]&&(l.style.left=Se(n.all[l.dataset.i].s/a.finish,0,1)*100+"%")}),O1();let s=r.draft>.45&&!r.done?"Slipstream":"";if(!C.seen){s="";for(let[l,h]of F1)r.t/Zi>l&&(s=h());r.done&&(C.seen=1,Je("seen",1),s="")}V("#tip").textContent!==s&&(V("#tip").textContent=s),C.over>0&&(C.over-=t,C.over<=0&&Jd())}var Ws=V("#gl"),Ii=null;Ws.addEventListener("pointerdown",e=>{if(C.mode==="map"){Xt.t=99;return}Ii||(Ii={id:e.pointerId,x:e.clientX,y:e.clientY})});Ws.addEventListener("pointermove",e=>{if(!Ii||e.pointerId!==Ii.id||Ae.useTilt())return;let t=Math.min(110,innerWidth*.25),i=e.clientX-Ii.x;Math.abs(i)>t&&(Ii.x=e.clientX-Math.sign(i)*t),Ae.touch.steer=Se((e.clientX-Ii.x)/t,-1,1),Ae.touch.gas=Se(.35+(Ii.y-e.clientY)/70,-1,1)});var Qd=e=>{Ii&&e.pointerId===Ii.id&&(Ii=null,Ae.touch.steer=0,Ae.touch.gas=.35)};Ws.addEventListener("pointerup",Qd);Ws.addEventListener("pointercancel",Qd);var ep={ArrowLeft:"l",a:"l",ArrowRight:"r",d:"r",ArrowUp:"u",w:"u",ArrowDown:"d",s:"d"};addEventListener("keydown",e=>{let t=ep[e.key];t&&Vs.includes(C.mode)&&(Ae.keys[t]=!0,e.preventDefault()),(e.key==="Escape"||e.key==="p")&&!nt.open&&!_n()&&C.mode==="pause"&&V("#rg").click()});addEventListener("keyup",e=>{let t=ep[e.key];t&&(Ae.keys[t]=!1)});document.addEventListener("visibilitychange",()=>{document.hidden?(_n(),Ae.keys={},Ie.c&&Ie.c.suspend()):(Gs=performance.now(),Ie.c&&C.mode!=="pause"&&Ie.c.resume())});V("#home").addEventListener("click",e=>{let t=r=>e.target.closest(r),i=t("[data-locked]");if(i){i.classList.remove("no"),i.offsetWidth,i.classList.add("no");return}if(t("button")){if(Ie.init(),Ie.clack(.3),t("#gear"))return cr();if(t("#lgo")){let r=Math.min(C.lg.open,4),a=Qr(r);return a.round>=4||a.round?Pr(r):Ji(wi(_r(r,0)),{league:r})}if(t("#mine"))return Yr();if(t("#keep"))return Cr();if(t("#chal"))return Jr();if(t("#draw"))return md({home:ur,start:Ji,Snd:Ie});if(t("[data-l]"))return Pr(+t("[data-l]").dataset.l);t("[data-p]")&&Hs(ad(t("[data-p]").dataset.p))}});Ld({view:We,Snd:Ie,dlg:nt,leave:Mn,home:ur,start:Ji,workshop:$d});var hh=e=>{let t=mn(e);if(t&&t.id){if(Vs.includes(C.mode)||C.mode==="load")return;Kr(t)}else t==="cut"?Jr("Part of that message is missing. Copy the whole thing and try again."):t==="old"?Jr(Fs):Jr("There\u2019s no challenge in what you shared.")};window.MB={bagPage:Yr,keepPage:Cr,challPage:Jr,receive:mn,incoming:hh,G:C,Ctl:Ae,view:We,start:Ji,home:ur,leaguePage:Pr,trackPage:Hs,trackOf:wi,settings:cr,workshop:$d,LEAGUES:ni,finish:Jd,pause:nh};window.HH={insets(e,t){let i=document.documentElement.style;i.setProperty("--top",e+"px"),i.setProperty("--bot",t+"px")},onPause(){_n(),C.cs=0,C.hold=!0,Ie.c&&Ie.c.suspend()},onResume(){C.hold=!1,Gs=performance.now(),Ie.c&&C.mode!=="pause"&&Ie.c.resume(),(C.mode==="ready"||C.mode==="pause")&&lh(C.mode==="pause")},shared(e){nt.open&&nt.close(),hh(e)},back(){return nt.open?(nt.close(),!0):C.mode==="home"?!1:_n()?!0:Vs.includes(C.mode)||C.mode==="load"?(sh(),!0):C.mode==="draw"?(ql(),!0):(ur(),!0)}};Ie.on=!C.mute;C.set.mode==="tilt"&&ln.start();(document.fonts?Promise.race([Promise.all([document.fonts.load("40px Shrikhand"),document.fonts.load("700 16px Figtree")]),new Promise(e=>setTimeout(e,2500))]):Promise.resolve()).then(()=>{if(ur(),window.Native){Native.ready();let e=Native.shared?Native.shared():"";e&&hh(e)}requestAnimationFrame(Zd)});})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/
