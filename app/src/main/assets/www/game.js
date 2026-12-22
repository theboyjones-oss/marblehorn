(()=>{var ue=(e,t,i)=>e<t?t:e>i?i:e,ze=(e,t,i)=>e+(t-e)*i,$t=(e,t,i)=>(i=ue((i-e)/(t-e),0,1),i*i*(3-2*i));function xi(e){return e=e>>>0||1,()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Ct=3,gp=5.6,Q1=gp+6.6;var vp=17,qe=160,gr=1250,zr=5;function eo(e,t,i){for(let r=0;r<60;r++){let a=xi(e*97+r*7919),n=[],s=(_,f)=>{for(let m=0;m<_;m++)n.push(f(m/_))},o=0,l=a()<.5?1:-1,h=0;for(s(26,()=>0);n.length*Ct<i-150;){let _=a(),f=_<.3+t*.22?"slow":_<.66?"mid":"fast",m=f==="slow"?ze(24,13.5,t)+a()*5:f==="mid"?ze(52,32,t)+a()*14:85+a()*50,w=f==="slow"?ze(70,135,t):f==="mid"?70:42,L=f==="slow"?55:24;l=o*l>.5||a()<.82?-l:l;let R=(L+a()*(w-L))*Math.PI/180,b=1.75;if(Math.abs(o+l*R)>b&&(Math.sign(o)===l&&(l=-l),R=Math.min(R,Math.abs(l*b-o))),R<.2)continue;let T=Math.max(4,Math.round(R*m*1.35/Ct)),g=I=>$t(0,.3,I)*(1-$t(.7,1,I)),S=0;for(let I=0;I<T;I++)S+=g(I/T);let U=l*R/(S*Ct);s(T,I=>U*g(I)),o+=l*R,f==="slow"&&h++,s(Math.round((f==="fast"?14:ze(46,22,t))/Ct+a()*(a()<.3?40:12)),()=>0)}s(24,_=>-o/(24*Ct)),s(26,()=>0);let c=[[0,0]],d=0;for(let _ of n){d+=_*Ct;let f=c[c.length-1];c.push([f[0]+Math.sin(d)*Ct,f[1]+Math.cos(d)*Ct])}let u=c.map(_=>_[0]);if(Math.max(...u)-Math.min(...u)>330||h<1+t*3||c[c.length-1][1]<i*.3)continue;let v=!0;for(let _=0;_<c.length&&v;_+=3)for(let f=_+24;f<c.length;f+=3)if(Math.hypot(c[_][0]-c[f][0],c[_][1]-c[f][1])<36){v=!1;break}if(v)return c}return eo(e+1e3,Math.max(0,t-.15),i)}var _p=e=>e<.5?{A:ze(190,270,e*2),R:80*Math.pow(17/80,e*2)}:{A:ze(270,390,e*2-1),R:ze(17,13.5,e*2-1)};function Ln(e,t){let i=t==null?.5:ue(t,0,1),r=t==null?0:55;if(i>.5){let o=Mp(e,.09),l=Math.pow(i*2-1,.75);e=Array.from(e,(h,c)=>ze(h,o[c],l))}let{A:a,R:n}=_p(i),s=Ph(e,a,n,i,r);if(i<=.5)return s;for(let o=0;o<9&&(s.length*Ct>4300*e.length/qe||xp(s));o++)a*=.9,n=Math.min(20,n*1.05),s=Ph(e,a,n,i,r);return s}function Mp(e,t){let i=e.length,r=new Array(i),a=(n,s)=>{let o=0,l=-1;for(let h=n+1;h<s;h++){let c=Math.abs(e[h]-ze(e[n],e[s],(h-n)/(s-n)));c>o&&(o=c,l=h)}if(o>t)a(n,l),a(l,s);else for(let h=n;h<=s;h++)r[h]=ze(e[n],e[s],(h-n)/(s-n))};return a(0,i-1),r}function xp(e){for(let t=0;t<e.length;t+=3)for(let i=t+22;i<e.length;i+=3)if(Math.hypot(e[t][0]-e[i][0],e[t][1]-e[i][1])<27)return!0;return!1}function Ph(e,t,i,r,a){let n=e.length,s=r<.5?Math.round(ze(240,14,Math.sqrt(r*2))):14,o=[];for(let h=-8;h<n+8;h++)o.push([(.5-e[ue(h,0,n-1)])*t,h*gr/qe]);let l=h=>{let c=[h[0]],d=0;for(let u=1;u<h.length;u++){let p=Math.hypot(h[u][0]-h[u-1][0],h[u][1]-h[u-1][1]),v=Ct-d;for(;v<=p;)c.push([ze(h[u-1][0],h[u][0],v/p),ze(h[u-1][1],h[u][1],v/p)]),v+=Ct;d=p-(v-Ct)}return c};o=l(o);for(let h=0;h<900;h++){let c=0,d=o.length,u=new Array(d);u[0]=o[0],u[d-1]=o[d-1];for(let p=1;p<d-1;p++){let v=Math.abs(Sp(o,p)),_=a&&(p<42||p>d-42)?Math.max(i,a):i;c=Math.max(c,v*_/i);let f=h<s||v>1/_?.5:v>1/(_*22/17)?.25:0;u[p]=f?[ze(o[p][0],(o[p-1][0]+o[p+1][0])/2,f),ze(o[p][1],(o[p-1][1]+o[p+1][1])/2,f)]:o[p]}if(o=u,h%25===24&&(o=l(o)),h>s&&c<17/(15*i))break}return l(o)}function Sp(e,t){let i=e[t-1],r=e[t],a=e[t+1],n=r[0]-i[0],s=r[1]-i[1],o=a[0]-r[0],l=a[1]-r[1],h=Math.hypot(n,s)||1;return Math.asin(ue((o*s-l*n)/(h*(Math.hypot(o,l)||1)),-1,1))/h}function vr(e){let t={},i=t.n=e.length,r=t.len=(i-1)*Ct,a=t.px=new Float64Array(i),n=t.pz=new Float64Array(i),s=t.th=new Float64Array(i),o=t.k=new Float64Array(i),l=1e9,h=-1e9,c=1e9,d=-1e9;e.forEach(([p,v],_)=>{a[_]=p,n[_]=v,l=Math.min(l,p),h=Math.max(h,p),c=Math.min(c,v),d=Math.max(d,v)});for(let p=0;p<i;p++){let v=Math.max(0,p-1),_=Math.min(i-1,p+1);s[p]=Math.atan2(a[_]-a[v],n[_]-n[v])}for(let p=1;p<i;p++){for(;s[p]-s[p-1]>Math.PI;)s[p]-=2*Math.PI;for(;s[p]-s[p-1]<-Math.PI;)s[p]+=2*Math.PI}let u=new Float64Array(i);for(let p=1;p<i-1;p++)u[p]=(s[p+1]-s[p-1])/(2*Ct);for(let p=0;p<i;p++){let v=0,_=0;for(let f=-2;f<=2;f++){let m=ue(p+f,0,i-1),w=3-Math.abs(f);v+=u[m]*w,_+=w}o[p]=v/_}t.corners=[];for(let p=0;p<i;p++)if(Math.abs(o[p])>1/150){let v=Math.sign(o[p]),_=p,f=0,m=p,w=0;for(;p<i&&o[p]*v>1/170;)Math.abs(o[p])>f&&(f=Math.abs(o[p]),m=p),w+=Math.abs(o[p])*Ct,p++;if(w>.22){let L=yp(f);t.corners.push({a:_*Ct,b:p*Ct,apex:m*Ct,dir:v,k:f,angle:w,v:L,level:L>34?0:L>23?1:2})}}return Object.assign(t,{x0:l,x1:h,z0:c,z1:d}),t}function Lh(e,t,i,r){for(let a=Math.max(0,t/Ct|0);a<=Math.min(e.n-1,i/Ct);a++)if(Math.abs(e.k[a])>1/r)return!1;return!0}var _r=(e,t)=>{let i=t*gr,r=0,a=e.n-1;for(;r<a;){let n=r+a>>1;e.pz[n]<i?r=n+1:a=n}return r*Ct};var yp=e=>Math.min(46,Math.sqrt(vp*1.12/Math.max(e,1e-4)));var ni=.62,yt=4.2,Dh=yt-.34,Mt=1.5,to=16,bp=.15,ao=7.6,io={a:.34,b:.72,t:1.1},Wa=.35,Gr=.5,Fi=24,ra={own:6,trail:.7,splash:3.2,fill:.2,len:62},no=class{constructor(t){this.n=Math.ceil(t.len/Gr)+2,this.a=new Uint8Array(this.n*Fi),this.ch=[]}at(t,i){let r=t/Gr|0,a=Math.floor((i+yt)/Wa);return r<0||r>=this.n||a<0||a>=Fi?0:this.a[r*Fi+a]}row(t,i,r,a){let n=t/Gr|0;if(!(n<0||n>=this.n))for(let s=Math.max(0,Math.round((i-r+yt)/Wa)),o=Math.min(Fi-1,Math.round((i+r+yt)/Wa)-1);s<=o;s++){let l=n*Fi+s;this.a[l]!==a&&(this.a[l]=a,this.ch.push(l))}}},Uh=[3,3,3,3],Tp=2*Math.PI*ao,ro=yt*2+2.6,ja=e=>1.9*Math.pow(Math.min(1.15,Math.abs(e)/yt),3),Nh=e=>Math.sign(e)*1.9*3/yt*Math.pow(Math.min(1,Math.abs(e)/yt),2),Ep=[0,7,13],wp=[0,1.75,2.7];function Un(e,t,i){return t<80?"start":t>e.len-(i===3?110:140)?"finish":Lh(e,t-(i===3?14:20),t+(i===3?16:i===2?70:48),i===3?90:75)?"":"bend"}function Mr(e,t){let i=[];for(let[r,a]of t.slice().sort((n,s)=>n[0]-s[0])){let n=_r(e,r);!Un(e,n,a)&&(!i.length||n-i[i.length-1][0]>(i[i.length-1][1]===2?80:60))&&i.push([n,a])}return i}function oo(e,t,i){let r=[],a=0;for(let n=95;n<e.len-150;n+=8){if(n-a<ze(165,105,i))continue;let s=t(),o=s<.36?3:s<.36+.34*i?2:1;!Un(e,n,o)&&t()<.8&&(r.push([n,o]),a=n)}return r}function Ih(e,t,i){i=i||{};let r=vr(e),a=xi(t),n=i.diff==null?.4:i.diff,s=i.items?Mr(r,i.items):oo(r,a,n),o={seed:t,diff:n,plan:r,jumps:[],loops:[],pads:[],pegs:[],open:[]},l=[],h=[],c=[],d=[],u=[],p=E=>{let D=ue(E/3,0,r.n-1.001),F=D|0;return[ze(r.px[F],r.px[F+1],D-F),ze(r.pz[F],r.pz[F+1],D-F),ze(r.th[F],r.th[F+1],D-F),ze(r.k[F],r.k[F+1],D-F)]},v=0,_=0,f=0,m=a()*6,w=E=>-bp*E-3.4*Math.sin(E*.021+m)-1.6*Math.sin(E*.047+m*2);for(let E=0;E<=r.len;E+=Mt){for(;f<s.length&&E>=s[f][0];){let[,X]=s[f++],ae=l.length*Mt;if(X<3){o.jumps.push({s:ae,kind:X,gap:Ep[X]});continue}let[he,Z,ee]=p(E),fe=Dn([-Math.sin(ee),w(E+1)-w(E),Math.cos(ee)]),Ee=[-Math.cos(ee),0,-Math.sin(ee)],ye=Va(Ee,fe),oe=[-(he+v),w(E),Z+_],Oe=a()<.5?1:-1,We=Math.round(Tp/Mt);o.loops.push({s:ae,len:We*Mt});for(let Ae=0;Ae<We;Ae++){let dt=Ae/We*Math.PI*2,Gt=Oe*ro*$t(.12,.88,Ae/We);l.push([0,1,2].map(mt=>oe[mt]+fe[mt]*Math.sin(dt)*ao+ye[mt]*(1-Math.cos(dt))*ao+Ee[mt]*Gt)),h.push([0,1,2].map(mt=>ye[mt]*Math.cos(dt)-fe[mt]*Math.sin(dt))),c.push(0),d.push(0)}v+=Math.cos(ee)*Oe*ro,_-=Math.sin(ee)*Oe*ro}let[D,F,,z]=p(E);u.push([E,l.length*Mt]),l.push([-(D+v),w(E),F+_]),h.push(null),c.push(z),d.push(ue(z*8,-.62,.62))}let L=o.n=l.length;o.len=(L-1)*Mt;for(let E of o.jumps)for(let D=0;D<L;D++){let F=D*Mt-E.s;F>-15&&F<=0&&(l[D][1]+=wp[E.kind]*Math.pow((F+15)/15,1.8))}let R=[],b=[];for(let E=0;E<L;E++){let D=o.jumps.some(Z=>E*Mt<=Z.s&&(E+1)*Mt>Z.s),F=l[Math.max(0,E-1)],z=l[Math.min(L-1,D?E:E+1)],X=Dn([z[0]-F[0],z[1]-F[1],z[2]-F[2]]),ae=h[E];if(!ae){let Z=Dn(Va(X,[0,1,0])),ee=Va(Z,X),fe=Math.cos(d[E]),Ee=Math.sin(d[E]);ae=[0,1,2].map(ye=>ee[ye]*fe+Z[ye]*Ee)}let he=Dn(Va(X,ae));R.push(X),b.push(he),h[E]=Va(he,X)}Object.assign(o,{P:l,F:R,R:b,U:h,K:c,B:d}),o.toRun=E=>{let D=0,F=u.length-1;for(;D<F;){let z=D+F>>1;u[z][0]<E?D=z+1:F=z}return u[D][1]};let T=(E,D)=>{let F=ue(D/Mt,0,L-1.001),z=F|0;return ze(E[z],E[z+1],F-z)},g=(E,D)=>{let F=ue(D/Mt,0,L-1.001),z=F|0,X=F-z,ae=E[z],he=E[z+1];return[ze(ae[0],he[0],X),ze(ae[1],he[1],X),ze(ae[2],he[2],X)]};o.kap=E=>T(c,E),o.bank=E=>T(d,E),o.pos=E=>g(l,E),o.fwd=E=>g(R,E),o.right=E=>g(b,E),o.up=E=>g(h,E),o.loopAt=E=>o.loops.find(D=>E>=D.s-1&&E<=D.s+D.len+1),o.gapAt=E=>o.jumps.find(D=>E>D.s&&E<D.s+D.gap),o.openAt=E=>o.open.some(D=>E>D[0]&&E<D[1]),o.high=w,o.flat=E=>{let D=0;for(let[F,z]of o.open)D=Math.max(D,$t(F-4,F,E)*(1-$t(z,z+4,E)));return D},o.at=(E,D,F)=>{let z=o.pos(E),X=o.right(E),ae=o.up(E),he=ja(D)*(1-o.flat(E))+(F||0);return[z[0]+X[0]*D+ae[0]*he,z[1]+X[1]*D+ae[1]*he,z[2]+X[2]*D+ae[2]*he]},o.corners=r.corners.map(E=>({...E,a:o.toRun(E.a),b:o.toRun(E.b),apex:o.toRun(E.apex)}));let S=new Float64Array(L);for(let E=0;E<L;E++){let D=0;for(let F=-4;F<=4;F++)D=Math.max(D,Math.abs(c[ue(E+F,0,L-1)]));S[E]=Math.min(46,Math.sqrt(18.5/Math.max(D,1e-4)))}o.vAt=E=>T(S,E);let U=(E,D)=>o.jumps.some(F=>E<F.s+F.gap+32&&D>F.s-24)||o.loops.some(F=>E<F.s+F.len+12&&D>F.s-34),I=(E,D)=>{for(let F=E;F<D;F+=3)if(Math.abs(o.kap(F))>1/170)return!1;return!U(E,D)};for(let E of o.loops)o.pads.push({s:E.s-26,d:0,wide:1});let A=60;for(let E=90;E<o.len-120;E+=7){if(E-A<70)continue;let D=a();if(D<.14+.12*n&&I(E-6,E+48))o.open.push([E,E+26+16*n]),A=E+40;else if(D<.42&&n>.12&&I(E-4,E+40)){let F=2+Math.round(n*2),z=a()<.5?1:-1;for(let X=0;X<F;X++)o.pegs.push({s:E+4+X*10,d:z*(X&1?-1:1)*(.7+a()*1.3)});A=E+F*10}else D<.75&&I(E-2,E+20)&&(o.pads.push({s:E,d:(a()-.5)*4.2}),A=E-20)}let N=l[0][2],O=l[L-1][2];o.gs=(l[L-1][1]-l[0][1])/Math.max(200,O-N),o.gb=1e9;for(let E of l)o.gb=Math.min(o.gb,E[1]-o.gs*(E[2]-N));o.gb-=34,o.ink=E=>o.gb+o.gs*(E-N),o.x0=Math.min(...l.map(E=>E[0])),o.x1=Math.max(...l.map(E=>E[0])),o.z0=Math.min(...l.map(E=>E[2])),o.z1=Math.max(...l.map(E=>E[2])),o.start=22,o.finish=o.len-60,o.drops=[];let G=xi(t+77),W=E=>!o.loopAt(E)&&!o.jumps.some(D=>E>D.s-3&&E<D.s+D.gap+9);for(let E=66;E<o.finish-40;E+=60+G()*34){let D=(G()-.5)*4.6,F=(G()-.5)*1.5;for(let z=0;z<3;z++)W(E+z*6)&&o.drops.push({s:E+z*6,d:ue(D+(z-1)*F,-2.7,2.7)})}if(o.chimes=[],i.tune&&i.tune.length){let D=i.tune[i.tune.length-1][0]+10;for(let F=0;F<60;F++){let z=!1;for(let[X,ae]of i.tune){let he=60+(X+F*D)*1.3;if(he>o.finish-6)break;z=!0,!o.gapAt(he)&&!o.gapAt(he+.8)&&o.chimes.push({s:he,n:ae})}if(!z)break}}return o}var Va=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]];var Dn=e=>{let t=Math.hypot(...e)||1;return[e[0]/t,e[1]/t,e[2]/t]},so=class{constructor(t,i){this.T=t,Object.assign(this,{s:t.start,d:0,v:0,w:0,steer:0,gas:0,help:.5,f:1,y:0,vy:0,air:!1,airT:0,hop:0,hv:0,hit:0,daze:0,fell:0,ghost:0,t:0,draft:0,boost:0,falls:0,top:0,done:"",tank:0,sl:0,di:0,jet:null,st:Uh},i||{}),this.took=new Uint8Array(t.drops.length),this.ci=0,this.place()}place(){this.fell>0||(this.p=this.T.at(this.s,this.d,ni+this.hop),this.air&&(this.p[1]=this.y))}step(t){let i=this.T,r=[];if(this.t+=t,this.ghost=Math.max(0,this.ghost-t),this.hit=Math.max(0,this.hit-t),this.daze=Math.max(0,this.daze-t),this.boost=Math.max(0,this.boost-t),this.fell>0){this.fell-=t;let u=this.p,p=this.fv;p[1]-=22*t;for(let v=0;v<3;v++)u[v]+=p[v]*t;return!this.wet&&u[1]<i.ink(u[2])&&(this.wet=!0,r.push(["splash",u.slice()])),this.fell<=0&&(this.s=this.back,this.d=this.w=0,this.v=13,this.air=!1,this.hop=this.hv=0,this.ghost=1.3,this.place(),r.push(["back"])),r}let a=this.done?-.9:ue(this.gas,-1,this.daze>0?-.1:1),n=this.done?0:ue(this.steer,-1,1),s=i.fwd(this.s)[1],o=i.loopAt(this.s),l=i.openAt(this.s),h=this.v,c=this.w;if(!this.air){let[u,p,v]=this.st,_=1+.02*(u-3)+.013*(v-3),f=.0042/(this.f*this.f*_*_),m=this.ink&&!this.done?this.ink.at(this.s+1.2,this.d):0;this.on=m?(m&7)===this.id+1?1:m&8?-1:-ra.trail/ra.splash:0,this.sl+=(this.on-this.sl)*Math.min(1,t*9);let w=-to*.72*s+(a>0?5.6*(1-.02*(v-3)):9)*a+(this.sl>0?this.sl*ra.own:this.sl*ra.splash*ue(h/22,0,1.2))-f*h*h-.25+this.draft*2.6+(this.boost>0?10:0)-Math.abs(Nh(this.d))*(l?0:.5);h<13&&a>-.3&&(w+=(13-h)*.5),h+=w*t;let L=this.done?0:o?11:6*Math.min(1,this.t);h=Math.max(L,h);let R=i.kap(this.s),b=n*(this.hop>0?7:13)*(1+.05*(p-3))-R*h*h*(1-.03*(p-3))+to*Math.sin(i.bank(this.s))*.9-(l?0:to*Nh(this.d));b-=this.help*(this.d*1.1+c*.9)*(1-.6*Math.abs(n)),o&&(b-=this.d*6+c*3),c=(c+b*t)*Math.exp(-t*.55),this.done&&(c*=Math.exp(-t*2))}this.v=h,this.w=c,this.top=Math.max(this.top,h);let d=this.s;if(this.s+=h*t/ue(1-i.kap(this.s)*this.d,.6,1.5),this.d+=c*t,this.s>i.len-4&&(this.s=i.len-4,this.v=0),(this.hop>0||this.hv>0)&&(this.hv-=24*t,this.hop+=this.hv*t,this.hop<=0)){let u=-this.hv;this.hop=0,this.hv=u>3.4?u*.36:0,u>1.5&&r.push(["touch",u])}if(Math.abs(this.d)>Dh){let u=Math.sign(this.d),p=this.w*u;if(this.d=u*Dh,p>0){let v=ue(p/9,0,1);this.hit<=0&&p>.8?(this.hit=.3,this.v=Math.min(this.v,Math.max(6,this.v*(1-ze(io.a,io.b,v)*(1-.09*(this.st[2]-3))))),this.daze=io.t*(.5+.5*v),this.w=-u*ze(2.4,4.6,v),!o&&!this.air&&(this.hv=ze(3.6,6.4,v)),this.boost=0,r.push(["barrier",ze(.35,1,v)])):(this.w=-u*p*.2,this.v=Math.min(this.v,Math.max(6,this.v-5*t)))}}if(!this.air)for(let u of i.jumps)d<=u.s&&this.s>u.s&&(this.air=!0,this.airT=0,this.y=i.at(u.s,this.d,ni+this.hop)[1],this.vy=i.fwd(u.s-.4)[1]*h+Math.max(0,this.hv)*.5,this.hop=this.hv=0,r.push(["jump",u]));if(this.air){this.airT+=t,this.vy-=20*t,this.y+=this.vy*t;let u=i.at(this.s,this.d,ni)[1],p=i.gapAt(this.s);this.y<u-(p?1.4:0)&&(p||this.y<u-1.25?this.fall(r,"gap"):(this.air=!1,r.push(["land",this.airT])))}else{for(this.ink&&!this.done&&this.ink.row(this.s,this.d,.35,this.id+1);this.di<i.drops.length&&i.drops[this.di].s<=this.s;this.di++){let u=i.drops[this.di];if(u.s>d-.01&&Math.abs(u.d-this.d)<1.05&&this.hop<1.2){this.took[this.di]=1;let p=this.tank>=1;this.tank=Math.min(1,this.tank+ra.fill*(1+.13*(this.st[3]-3))*(1+.07*((this.pos||1)-1))),this.tank>.98&&(this.tank=1),r.push(["drop",this.di,this.tank>=1&&!p])}}for(;this.ci<i.chimes.length&&i.chimes[this.ci].s<=this.s;this.ci++)i.chimes[this.ci].s>d-.01&&r.push(["chime",i.chimes[this.ci]]);for(let u of i.pads)d<u.s&&this.s>=u.s&&(u.wide||Math.abs(this.d-u.d)<1.5)&&(this.boost=u.wide?1.1:.9,u.wide&&(this.v=Math.max(this.v,24)),r.push(["pad"]));for(let u of i.pegs){let p=this.s-u.s,v=this.d-u.d,_=Math.hypot(p,v),f=ni+.36;if(_<f&&_>0&&this.hop<1.1){let m=p/_,w=v/_,L=this.v*m+this.w*w;this.s+=m*(f-_),this.d+=w*(f-_),L<0&&(this.v=Math.max(3,this.v-1.55*L*m),this.w-=1.55*L*w,r.push(["peg",Math.min(1,-L/14)]))}}}if(this.jet){let u=this.jet,p=Math.min(u.e,u.s+(this.v+62)*t);for(let v=u.s;v<p;v+=Gr){let _=(v-u.a)/(u.e-u.a),f=1.5*Math.min(1,.55+_*4)*(_>.8?1-(_-.8)*3.2:1)*(.86+.16*Math.sin(v*1.3+u.a)+.1*Math.sin(v*3.1));this.ink.row(v,u.d+.18*Math.sin(v*.7),f,this.id+9);let m=Math.sin(v*12.9898+u.a)*43758.5;m-Math.floor(m)>.9&&this.ink.row(v,u.d+(m-Math.floor(m)-.95)*44,.35,this.id+9)}u.p=u.s,u.s=p,p>=u.e&&(this.jet=null)}return!this.done&&this.fell<=0&&this.s>=i.finish&&(this.done="finish",this.time=this.t-(this.s-i.finish)/Math.max(1,this.v),r.push(["finish"])),this.place(),r}squirt(){if(this.tank<1||this.air||this.fell>0||this.done||!this.ink)return!1;this.tank=0;let t=this.s+2;return this.jet={a:t,s:t,p:t,e:Math.min(this.T.finish+8,t+ra.len*(1+.09*(this.st[3]-3))),d:ue(this.d,-2.5,2.5)},this.mark=this.jet,this.shots=(this.shots||0)+1,!0}fall(t,i){let r=this.T,a=r.fwd(this.s),n=r.right(this.s),s=r.gapAt(this.s)||r.jumps.find(o=>this.s>o.s&&this.s<o.s+o.gap+6);this.place(),this.fv=[0,1,2].map(o=>a[o]*this.v*.8+n[o]*this.w*1.2),this.air&&(this.fv[1]=Math.min(this.vy,0)),this.fell=1.55,this.wet=!1,this.falls++,this.boost=0,this.air=!1,this.hop=this.hv=0,this.back=s?s.s+s.gap+4:Math.max(r.start,this.s-6),t.push(["fall",i])}};function lo(e,t,i){let r=e.T,a=e.v,n=99;for(let l=0;l<80;l+=5){let h=r.vAt(e.s+l)*Math.sqrt(e.f)/t,c=Math.sqrt(h*h+2*7.2*Math.max(0,l-4));c<n&&(n=c)}e.gas=ue((n-a)*.5,-1,1);let s=i||0;for(let l of r.pads)!l.wide&&l.s>e.s&&l.s-e.s<34&&e.skill>.84&&(s=l.d);for(let l of r.pegs)l.s>e.s&&l.s-e.s<20&&Math.abs(s-l.d)<1.35&&(s=l.d+(s>=l.d?1.5:-1.5));(r.openAt(e.s+10)||r.openAt(e.s))&&(s=ue(s,-1.4,1.4));for(let l of r.jumps)l.s>e.s-1&&l.s-e.s<40&&(s=ue(s,-1.2,1.2),l.s-e.s<32&&(e.gas=Math.max(e.gas,a<(l.kind>1?27:20)?1:-1)));let o=r.kap(e.s+a*.12);return ue(((s-e.d)*2.6-e.w*1.7+o*a*a*.35)/9,-1,1)}function Ap(e,t){let i=e.T,r=6+e.v*.25,a=t,n=-9;for(let s=-2.5;s<2.6;s+=.5){let o=-Math.abs(s-t)*.16-Math.abs(s-e.d)*.22;for(let l=0;l<7;l++){let h=e.ink?e.ink.at(e.s+r+l*3,s):0;o+=h?(h&7)===e.id+1?.42:h&8?-.3:-.05:0}if(e.tank<1)for(let l=e.di;l<i.drops.length&&i.drops[l].s<e.s+34;l++)i.drops[l].s>e.s+r*.6&&Math.abs(i.drops[l].d-s)<.8&&(o+=.36);o>n&&(n=o,a=s)}return a}var Nn=class{constructor(t,i,r,a,n){this.T=t,this.ink=new no(t),this.log=[],this.shots=[],this.trk=[],this.rnd=xi(r||3),this.t=0;let s=[0,-1.9,1.9,-1.9,1.9,0],o=[0,4,4,8,8,12];i.length===1&&(s.length=2,s[0]=-1.4,s[1]=1.4,o[1]=0),this.all=s.map((l,h)=>new so(t,{s:t.start+o[h],d:l,id:h,ai:!!h,name:h?i[h-1].name:"You",skill:h?i[h-1].skill:1,lane:l,next:.5+h*.3,care:1,help:h?.5:a??.5,st:(h?i[h-1].st:n)||Uh,gst:h&&i[h-1].gst||null,ink:h&&i[h-1].gst?null:this.ink,wait:1,look:0})),this.me=this.all[0],this.order()}order(){let t=this.all.slice().sort((i,r)=>i.done&&r.done?i.time-r.time:i.done?-1:r.done?1:r.s-i.s);return t.forEach((i,r)=>{i.pos=r+1}),t}step(t){this.t+=t;let i=[],r=this.all,a=this.me;!a.done&&this.t-t>=this.trk.length/4-1e-9&&this.trk.push([a.s,a.d,a.fell>0?0:a.air?Math.max(0,a.p[1]-this.T.at(a.s,a.d,ni)[1]):a.hop]),!a.done&&this.t>=this.log.length*.35&&this.log.push(r.map(n=>[n.s,n.d]));for(let n of r){let s=0;if(!n.gst){for(let o of r)if(o!==n&&!o.gst&&!o.done&&o.fell<=0){let l=o.s-n.s;l>1.6&&l<13&&Math.abs(o.d-n.d)<1.3&&!n.air&&n.v>12&&(s=Math.max(s,1-Math.abs(l-4)/11))}}n.draft=ze(n.draft,ue(s,0,1),Math.min(1,t*3))}for(let n of r){if(n.gst){this.haunt(n,i);continue}if(n.ai){if(n.f=ue(n.skill*(1+ue(a.s-n.s,-120,120)*5e-4),.6,1.08),(n.next-=t)<0){n.next=.8+this.rnd()*1.8,n.want=(this.rnd()-.5)*4.4,n.care=1.03+(1-n.skill)*.4+(this.rnd()<.05?-.2:(this.rnd()-.5)*.07);for(let s of r)s!==n&&s.s>n.s&&s.s-n.s<9&&s.v<n.v+1&&Math.abs(s.d-n.d)<1.5&&(n.want=s.d>0?-2.4:2.4)}(n.look-=t)<0&&(n.look=.28,n.sees=n.skill>.7+this.rnd()*.3,n.sees?n.go=Ap(n,n.want||0):n.go=n.want||0),n.lane=ze(n.lane,n.go||0,Math.min(1,t*2.2)),n.tank>=1&&(n.wait-=t)<0&&!Rp(n)&&n.squirt()&&(n.wait=.4+this.rnd()*3*(1.35-n.skill),this.shot(n,i)),n.steer=lo(n,n.care,n.lane)}for(let s of n.step(t))i.push([n,s])}for(let n of r)if(n.jet)for(let s of r)s!==n&&!s.gst&&!s.done&&s.s>n.jet.p&&s.s<=n.jet.s&&Math.abs(s.d-n.jet.d)<1.5&&!s.air&&s.fell<=0&&(s.v*=.93,i.push([n,["inked",s]]));for(let n=0;n<r.length;n++)for(let s=n+1;s<r.length;s++){let o=r[n],l=r[s];if(o.gst||l.gst||o.fell>0||l.fell>0||o.ghost>0||l.ghost>0)continue;let h=o.s-l.s,c=o.d-l.d,d=Math.hypot(h,c);if(d>ni*2||Math.abs(o.p[1]-l.p[1])>1.6+Math.abs(h))continue;let u=d?h/d:1,p=d?c/d:0,v=(ni*2-d)/2;o.s+=u*v,l.s-=u*v,o.d+=p*v,l.d-=p*v;let _=(o.v-l.v)*u+(o.w-l.w)*p;if(_<0){let f=-_*.93,m=1+.17*(o.st[2]-3),w=1+.17*(l.st[2]-3),L=2*w/(m+w),R=2*m/(m+w);o.v=Math.max(2,o.v+f*u*L),l.v=Math.max(2,l.v-f*u*R),o.w+=f*p*L,l.w-=f*p*R,_<-.5&&i.push([o,["clack",Math.min(1,-_/9),l]])}}return this.order(),i}fire(t){return this.me.squirt()?(this.shot(this.me,t),!0):!1}shot(t,i){this.shots.push([t.id,t.s,t.d]),i&&i.push([t,["squirt"]])}haunt(t,i){let r=t.gst,a=this.t;if(t.done)return;if(a>=r.time){t.done="finish",t.time=r.time,t.v=0,t.s=this.T.finish,i.push([t,["finish"]]),t.p=this.T.at(t.s,t.d,ni);return}let[n,s,o,l]=r.at(a);t.w=0,t.s=n,t.d=s,t.v=l,t.air=o>.3,t.p=this.T.at(n,s,ni),t.p[1]+=o}},Rp=e=>e.T.vAt(e.s+14)<e.v*.86||e.T.jumps.some(t=>t.s>e.s-2&&t.s-e.s<26)||e.T.loops.some(t=>t.s>e.s-2&&t.s-e.s<12);function Oh(e,t){for(let i of e.corners){if(i.b<t.s+4)continue;let r=i.a-t.s;return r>20+t.v*3?null:{c:i,dist:Math.max(0,r)}}return null}var ho=[10,8,6,4,2,1],In=3,Dt=(e,t,i,r,a)=>({name:e,seed:t,diff:i,len:r,pal:a}),si=[{name:"Pocket League",blurb:"Gentle chutes and friendly marbles",skill:.8,rivals:["Pip","Bubbles","Dottie","Plonk","Old Agate"],rounds:[Dt("Windowsill",211,0,1100,0),Dt("Teapot Drop",223,.08,1200,5),Dt("Banister Run",205,.14,1250,2),Dt("Biscuit Tin",231,.2,1300,7)]},{name:"Playground Cup",blurb:"Tighter bends and the first big gaps",skill:.835,rivals:["Alley","Taw","Cleo","Bosco","Mibs"],rounds:[Dt("Chalk Circle",241,.28,1400,3),Dt("Slide and Seek",252,.32,1450,1),Dt("Conker Lane",267,.36,1500,6),Dt("Dusty Knees",273,.42,1550,4)]},{name:"Glassworks Trophy",blurb:"Hot, fast and slippery at the edges",skill:.872,rivals:["Ember","Cobalt","Flint","Rosetta","Quench"],rounds:[Dt("Furnace Mouth",283,.48,1650,8),Dt("Blowpipe",297,.52,1700,2),Dt("Molten Mile",301,.56,1700,5),Dt("The Annealer",313,.62,1750,9)]},{name:"Ink Masters",blurb:"Long runs over deep colour",skill:.915,rivals:["Ebru","Suma","Vellum","Indigo","Combs"],rounds:[Dt("Peacock Tail",327,.68,1850,1),Dt("Nonpareil",331,.72,1900,6),Dt("Stone and Vein",349,.76,1950,0),Dt("Oxgall Falls",357,.8,2e3,3)]},{name:"World of Marbles",blurb:"The finest glass on the hardest runs",skill:.955,rivals:["Galaxia","Onyx","Kintsugi","Mirage","The Shooter"],rounds:[Dt("Gravity Well",363,.86,2050,9),Dt("Loop the Moon",379,.9,2100,8),Dt("Shatterpoint",391,.95,2150,4),Dt("The Big Marble",399,1,2300,7)]}],xr=(e,t)=>`l${e}r${t}`,Pi=e=>{let t=/^l(\d)r(\d)$/.exec(e);return t?{id:e,l:+t[1],r:+t[2],...si[+t[1]].rounds[+t[2]]}:null},kh=(e,t)=>si[e].rivals.map((i,r)=>({name:i,skill:si[e].skill+(t||0)+[.012,.004,-.008,-.022,-.04][r]}));var Bi=(e,t,i,r,a,n,s)=>({name:e,inks:t,sky:i,wood:r,rail:a,ink:n,style:s}),bt=[Bi("Harbour",["#12385e","#f3e7cc","#2f7f9e","#e4a93c","#c9513f"],["#2b6f93","#cfe6e2"],["#edc793","#a86f3f"],"#c9513f","#0e2742",0),Bi("Peacock",["#0a4650","#17a08f","#f1ead2","#f08a35","#1d2050"],["#0f6d73","#bfe8d4"],["#f0cf9f","#93613b"],"#f08a35","#0b2d3a",1),Bi("Rhubarb",["#8c1f45","#ef7d95","#fbe6da","#f3b25f","#46306b"],["#d65f80","#fbdcd0"],["#f3d3a8","#9a5d43"],"#46306b","#3a1636",0),Bi("Meadow",["#1c5a43","#a9cf5c","#f6f0d6","#e86a3a","#3f9c79"],["#58a98a","#e6f0c4"],["#eccb95","#8f6238"],"#e86a3a","#143a30",2),Bi("Clay",["#7b2d1f","#e2855a","#f7e3c8","#2c6a73","#d9a23f"],["#cf7549","#f8dfba"],["#f1d2a6","#7c4a30"],"#2c6a73","#3b1b18",1),Bi("Sherbet",["#2f63c8","#ffd45c","#fff6e6","#ff7f6b","#62c3cf"],["#5ea5ee","#ffeec0"],["#f6d7a6","#a56a42"],"#ff7f6b","#1b2f66",2),Bi("Orchid",["#3b2a78","#b98bdc","#f8ebf4","#f2a03d","#d4588f"],["#8569c9","#f3d3e6"],["#efd0a8","#85563f"],"#f2a03d","#271a52",0),Bi("Mustard",["#5b3b12","#efb52e","#fdf2cf","#1f7a78","#d3602b"],["#e2a83a","#fdf0c0"],["#efca92","#855631"],"#1f7a78","#3a2510",1),Bi("Midnight",["#0c1440","#3656c4","#e9ecff","#f7c74b","#8b3fae"],["#10184a","#3f59a8"],["#c9a47c","#5e4032"],"#f7c74b","#070c2b",0),Bi("Ember",["#2a0f1c","#d8402b","#ffd98a","#f58a2c","#7a1f3a"],["#4a1528","#d9623a"],["#dba671","#5a3122"],"#ffd98a","#1f0a14",2)],ii=["#e23d32","#ff8a34","#ffcf3d","#a6d14a","#27a567","#17b8b0","#3591ea","#2a43ad","#7d4cd6","#e64f9b","#fbf3e2","#a7b0b9","#4a5060","#16171d"],Fh=["Red","Orange","Yellow","Lime","Green","Teal","Blue","Navy","Purple","Pink","Cream","Silver","Slate","Black"],Xa=["Cat\u2019s eye","Swirl","Galaxy","Inked","Steel","Ember","Bubbles","Beach ball"],Bh={kind:0,a:0,b:2,c:6},uo=e=>{let t=a=>Math.floor(e()*a),i=t(14),r=(i+2+t(10))%14;return{kind:t(Xa.length),a:i,b:r,c:(r+3+t(8))%14}},Cp=e=>[...e].reduce((t,i)=>t*33+i.charCodeAt(0)>>>0,5381),co=e=>[1,3,5].map(t=>parseInt(e.substr(t,2),16)),Pp=(e,t)=>Math.hypot(...co(e).map((i,r)=>i-co(t)[r]));function zh(e,t){let i=[ii[t.a]];return e.map(r=>{let a=Cp(r),n=uo(()=>(a=Math.imul(a,1664525)+1013904223>>>0,a/4294967296));for(let s=0;s<14&&i.some(o=>Pp(o,ii[n.a])<95);s++)n.a=(n.a+5)%13;return n.b===n.a&&(n.b=(n.b+4)%14),i.push(ii[n.a]),n})}var Gh=e=>{let t=co(e);return(t[0]*.3+t[1]*.59+t[2]*.11)/255};var Lp=0,Hh=1,Dp=2,ds=1,Np=2,en=3,qr=0,Zt=1,oi=2,ya=0,rn=1,Vh=2,Wh=3,jh=4,Up=5,_a=100,Ip=101,Op=102,kp=103,Fp=104,Bp=200,zp=201,Gp=202,Hp=203,Qc=204,eu=205,Vp=206,Wp=207,jp=208,Xp=209,qp=210,$p=211,Yp=212,Kp=213,Jp=214,Ho=0,Vo=1,Wo=2,an=3,jo=4,Xo=5,qo=6,$o=7,tu=0,Zp=1,Qp=2,hr=0,iu=1,ru=2,au=3,nu=4,su=5,ou=6,lu=7,hu=300,Ar=301,$r=302,ps=303,fs=304,Yo=1e3,or=1001,Ko=1002,Et=1003,po=1004,Xh=1005,Jt=1006,ef=1007,Ta=1008,bi=1009,cu=1010,uu=1011,nn=1012,Dl=1013,Xi=1014,Ti=1015,qi=1016,Nl=1017,Ul=1018,Ea=1020,du=35902,pu=35899,fu=1021,mu=1022,Wi=1023,ur=1026,sr=1027,Il=1028,Ol=1029,Yr=1030,kl=1031,Fl=1033,ms=33776,gs=33777,vs=33778,_s=33779,Jo=35840,Zo=35841,Qo=35842,el=35843,tl=36196,il=37492,rl=37496,al=37488,nl=37489,Ss=37490,sl=37491,ol=37808,ll=37809,hl=37810,cl=37811,ul=37812,dl=37813,pl=37814,fl=37815,ml=37816,gl=37817,vl=37818,_l=37819,Ml=37820,xl=37821,Sl=36492,yl=36494,bl=36495,Tl=36283,El=36284,ys=36285,wl=36286,bs=2300,Al=2301,fo=2302,qh=2303,$h=2400,Yh=2401,Kh=2402,tf=3200,Jh=0,rf=1,wr="",yi="srgb",wa="srgb-linear",Ts="linear",st="srgb",mo=7680,af=519,nf=512,sf=513,of=514,gu=515,lf=516,hf=517,vu=518,_u=519,cf=35044;var Zh="300 es",Ii=2e3,Es=2001;function uf(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var df={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(df.Float16Array=Float16Array);function pf(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function ws(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function ff(){let e=ws("canvas");return e.style.display="block",e}var Qh={},Aa=null;function ec(...e){let t="THREE."+e.shift();Aa?Aa("log",t,...e):console.log(t,...e)}function Mu(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let i=e[1];i&&i.isStackTrace?e[0]+=" "+i.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Ge(...e){e=Mu(e);let t="THREE."+e.shift();if(Aa)Aa("warn",t,...e);else{let i=e[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...e)}}function Be(...e){e=Mu(e);let t="THREE."+e.shift();if(Aa)Aa("error",t,...e);else{let i=e[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...e)}}function lr(...e){let t=e.join(" ");t in Qh||(Qh[t]=!0,Ge(...e))}function mf(e,t,i){return new Promise(function(r,a){function n(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(n,i);break;default:r()}}setTimeout(n,i)})}var gf={[Ho]:Ho,[Wo]:qo,[jo]:jo,[an]:Xo,[Vo]:Vo,[qo]:Wo,[$o]:$o,[Xo]:an},Kr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,n=r.length;a<n;a++)r[a].call(this,e);e.target=null}}},Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],go=Math.PI/180,Rl=180/Math.PI;function on(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Yt[e&255]+Yt[e>>8&255]+Yt[e>>16&255]+Yt[e>>24&255]+"-"+Yt[t&255]+Yt[t>>8&255]+"-"+Yt[t>>16&15|64]+Yt[t>>24&255]+"-"+Yt[i&63|128]+Yt[i>>8&255]+"-"+Yt[i>>16&255]+Yt[i>>24&255]+Yt[r&255]+Yt[r>>8&255]+Yt[r>>16&255]+Yt[r>>24&255]).toLowerCase()}function Je(e,t,i){return Math.max(t,Math.min(i,e))}function vf(e,t){return(e%t+t)%t}function vo(e,t,i){return(1-i)*e+i*t}function Cl(e){return Math.pow(2,Math.floor(Math.log2(e)))}function Bl(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _f(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let i=Bl(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/i,-1)}function Mf(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let i=Bl(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*i)}var xu=class{constructor(t=0,i=0){this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let i=this.x,r=this.y,a=t.elements;return this.x=a[0]*i+a[3]*r+a[6],this.y=a[1]*i+a[4]*r+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Je(this.x,t.x,i.x),this.y=Je(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=Je(this.x,t,i),this.y=Je(this.y,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Je(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(Je(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){let r=Math.cos(i),a=Math.sin(i),n=this.x-t.x,s=this.y-t.y;return this.x=n*r-s*a+t.x,this.y=n*a+s*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};xu.prototype.isVector2=!0;var Qe=xu,li=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,n,s){let o=i[r+0],l=i[r+1],h=i[r+2],c=i[r+3],d=a[n+0],u=a[n+1],p=a[n+2],v=a[n+3];if(c!==v||o!==d||l!==u||h!==p){let _=o*d+l*u+h*p+c*v;_<0&&(d=-d,u=-u,p=-p,v=-v,_=-_);let f=1-s;if(_<.9995){let m=Math.acos(_),w=Math.sin(m);f=Math.sin(f*m)/w,s=Math.sin(s*m)/w,o=o*f+d*s,l=l*f+u*s,h=h*f+p*s,c=c*f+v*s}else{o=o*f+d*s,l=l*f+u*s,h=h*f+p*s,c=c*f+v*s;let m=1/Math.sqrt(o*o+l*l+h*h+c*c);o*=m,l*=m,h*=m,c*=m}}e[t]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c}static multiplyQuaternionsFlat(e,t,i,r,a,n){let s=i[r],o=i[r+1],l=i[r+2],h=i[r+3],c=a[n],d=a[n+1],u=a[n+2],p=a[n+3];return e[t]=s*p+h*c+o*u-l*d,e[t+1]=o*p+h*d+l*c-s*u,e[t+2]=l*p+h*u+s*d-o*c,e[t+3]=h*p-s*c-o*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,n=e._order,s=Math.cos,o=Math.sin,l=s(i/2),h=s(r/2),c=s(a/2),d=o(i/2),u=o(r/2),p=o(a/2);switch(n){case"XYZ":this._x=d*h*c+l*u*p,this._y=l*u*c-d*h*p,this._z=l*h*p+d*u*c,this._w=l*h*c-d*u*p;break;case"YXZ":this._x=d*h*c+l*u*p,this._y=l*u*c-d*h*p,this._z=l*h*p-d*u*c,this._w=l*h*c+d*u*p;break;case"ZXY":this._x=d*h*c-l*u*p,this._y=l*u*c+d*h*p,this._z=l*h*p+d*u*c,this._w=l*h*c-d*u*p;break;case"ZYX":this._x=d*h*c-l*u*p,this._y=l*u*c+d*h*p,this._z=l*h*p-d*u*c,this._w=l*h*c+d*u*p;break;case"YZX":this._x=d*h*c+l*u*p,this._y=l*u*c+d*h*p,this._z=l*h*p-d*u*c,this._w=l*h*c-d*u*p;break;case"XZY":this._x=d*h*c-l*u*p,this._y=l*u*c-d*h*p,this._z=l*h*p+d*u*c,this._w=l*h*c+d*u*p;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],h=t[6],c=t[10],d=i+s+c;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-o)*u,this._y=(a-l)*u,this._z=(n-r)*u}else if(i>s&&i>c){let u=2*Math.sqrt(1+i-s-c);this._w=(h-o)/u,this._x=.25*u,this._y=(r+n)/u,this._z=(a+l)/u}else if(s>c){let u=2*Math.sqrt(1+s-i-c);this._w=(a-l)/u,this._x=(r+n)/u,this._y=.25*u,this._z=(o+h)/u}else{let u=2*Math.sqrt(1+c-i-s);this._w=(n-r)/u,this._x=(a+l)/u,this._y=(o+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=t._x,o=t._y,l=t._z,h=t._w;return this._x=i*h+n*s+r*l-a*o,this._y=r*h+n*o+a*s-i*l,this._z=a*h+n*l+i*o-r*s,this._w=n*h-i*s-r*o-a*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=this.dot(e);s<0&&(i=-i,r=-r,a=-a,n=-n,s=-s);let o=1-t;if(s<.9995){let l=Math.acos(s),h=Math.sin(l);o=Math.sin(o*l)/h,t=Math.sin(t*l)/h,this._x=this._x*o+i*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+n*t,this._onChangeCallback()}else this._x=this._x*o+i*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+n*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Su=class{constructor(t=0,i=0,r=0){this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(tc.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(tc.setFromAxisAngle(t,i))}applyMatrix3(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[3]*r+n[6]*a,this.y=n[1]*i+n[4]*r+n[7]*a,this.z=n[2]*i+n[5]*r+n[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=t.elements,s=1/(n[3]*i+n[7]*r+n[11]*a+n[15]);return this.x=(n[0]*i+n[4]*r+n[8]*a+n[12])*s,this.y=(n[1]*i+n[5]*r+n[9]*a+n[13])*s,this.z=(n[2]*i+n[6]*r+n[10]*a+n[14])*s,this}applyQuaternion(t){let i=this.x,r=this.y,a=this.z,n=t.x,s=t.y,o=t.z,l=t.w,h=2*(s*a-o*r),c=2*(o*i-n*a),d=2*(n*r-s*i);return this.x=i+l*h+s*d-o*c,this.y=r+l*c+o*h-n*d,this.z=a+l*d+n*c-s*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[4]*r+n[8]*a,this.y=n[1]*i+n[5]*r+n[9]*a,this.z=n[2]*i+n[6]*r+n[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Je(this.x,t.x,i.x),this.y=Je(this.y,t.y,i.y),this.z=Je(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=Je(this.x,t,i),this.y=Je(this.y,t,i),this.z=Je(this.z,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Je(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){let r=t.x,a=t.y,n=t.z,s=i.x,o=i.y,l=i.z;return this.x=a*l-n*o,this.y=n*s-r*l,this.z=r*o-a*s,this}projectOnVector(t){let i=t.lengthSq();if(i===0)return this.set(0,0,0);let r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return _o.copy(this).projectOnVector(t),this.sub(_o)}reflect(t){return this.sub(_o.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(Je(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y,a=this.z-t.z;return i*i+r*r+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){let a=Math.sin(i)*t;return this.x=a*Math.sin(r),this.y=Math.cos(i)*t,this.z=a*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){let i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=a,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(t),this.y=i,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Su.prototype.isVector3=!0;var K=Su,_o=new K,tc=new li,yu=class{constructor(t,i,r,a,n,s,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,h)}set(t,i,r,a,n,s,o,l,h){let c=this.elements;return c[0]=t,c[1]=a,c[2]=o,c[3]=i,c[4]=n,c[5]=l,c[6]=r,c[7]=s,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[3],l=r[6],h=r[1],c=r[4],d=r[7],u=r[2],p=r[5],v=r[8],_=a[0],f=a[3],m=a[6],w=a[1],L=a[4],R=a[7],b=a[2],T=a[5],g=a[8];return n[0]=s*_+o*w+l*b,n[3]=s*f+o*L+l*T,n[6]=s*m+o*R+l*g,n[1]=h*_+c*w+d*b,n[4]=h*f+c*L+d*T,n[7]=h*m+c*R+d*g,n[2]=u*_+p*w+v*b,n[5]=u*f+p*L+v*T,n[8]=u*m+p*R+v*g,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return i*s*c-i*o*h-r*n*c+r*o*l+a*n*h-a*s*l}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8],d=c*s-o*h,u=o*l-c*n,p=h*n-s*l,v=i*d+r*u+a*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/v;return t[0]=d*_,t[1]=(a*h-c*r)*_,t[2]=(o*r-a*s)*_,t[3]=u*_,t[4]=(c*i-a*l)*_,t[5]=(a*n-o*i)*_,t[6]=p*_,t[7]=(r*l-h*i)*_,t[8]=(s*i-r*n)*_,this}transpose(){let t,i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,a,n,s,o){let l=Math.cos(n),h=Math.sin(n);return this.set(r*l,r*h,-r*(l*s+h*o)+s+t,-a*h,a*l,-a*(-h*s+l*o)+o+i,0,0,1),this}scale(t,i){return lr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Mo.makeScale(t,i)),this}rotate(t){return lr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Mo.makeRotation(-t)),this}translate(t,i){return lr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Mo.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<9;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}};yu.prototype.isMatrix3=!0;var He=yu,Mo=new He,ic=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rc=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xf(){let e={enabled:!0,workingColorSpace:wa,spaces:{},convert:function(a,n,s){return this.enabled===!1||n===s||!n||!s||(this.spaces[n].transfer===st&&(a.r=cr(a.r),a.g=cr(a.g),a.b=cr(a.b)),this.spaces[n].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[n].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===st&&(a.r=ba(a.r),a.g=ba(a.g),a.b=ba(a.b))),a},workingToColorSpace:function(a,n){return this.convert(a,this.workingColorSpace,n)},colorSpaceToWorking:function(a,n){return this.convert(a,n,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===wr?Ts:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,n=this.workingColorSpace){return a.fromArray(this.spaces[n].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,n,s){return a.copy(this.spaces[s].fromXYZ).multiply(this.spaces[n].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[wa]:{primaries:t,whitePoint:r,transfer:Ts,toXYZ:ic,fromXYZ:rc,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:yi},outputColorSpaceConfig:{drawingBufferColorSpace:yi}},[yi]:{primaries:t,whitePoint:r,transfer:st,toXYZ:ic,fromXYZ:rc,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:yi}}}),e}var Ze=xf();function cr(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function ba(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var aa,Sf=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{aa===void 0&&(aa=ws("canvas")),aa.width=e.width,aa.height=e.height;let r=aa.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=aa}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ws("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let n=0;n<a.length;n++)a[n]=cr(a[n]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(cr(t[i]/255)*255):t[i]=cr(t[i]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},yf=0,zl=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=on(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let n=0,s=r.length;n<s;n++)r[n].isDataTexture?a.push(xo(r[n].image)):a.push(xo(r[n]))}else a=xo(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function xo(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Sf.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}var bf=0,So=new K,Oi=class Ms extends Kr{constructor(t=Ms.DEFAULT_IMAGE,i=Ms.DEFAULT_MAPPING,r=or,a=or,n=Jt,s=Ta,o=Wi,l=bi,h=Ms.DEFAULT_ANISOTROPY,c=wr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=on(),this.name="",this.source=new zl(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Qe(0,0),this.repeat=new Qe(1,1),this.center=new Qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(So).x}get height(){return this.source.getSize(So).y}get depth(){return this.source.getSize(So).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let r=t[i];if(r===void 0){Ge(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let a=this[i];if(a===void 0){Ge(`Texture.setValues(): property '${i}' does not exist.`);continue}a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[i]=r}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Yo:t.x=t.x-Math.floor(t.x);break;case or:t.x=t.x<0?0:1;break;case Ko:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Yo:t.y=t.y-Math.floor(t.y);break;case or:t.y=t.y<0?0:1;break;case Ko:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Oi.DEFAULT_IMAGE=null;Oi.DEFAULT_MAPPING=hu;Oi.DEFAULT_ANISOTROPY=1;var bu=class{constructor(t=0,i=0,r=0,a=1){this.x=t,this.y=i,this.z=r,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,a){return this.x=t,this.y=i,this.z=r,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=this.w,s=t.elements;return this.x=s[0]*i+s[4]*r+s[8]*a+s[12]*n,this.y=s[1]*i+s[5]*r+s[9]*a+s[13]*n,this.z=s[2]*i+s[6]*r+s[10]*a+s[14]*n,this.w=s[3]*i+s[7]*r+s[11]*a+s[15]*n,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let i=Je(t.w,-1,1);this.w=2*Math.acos(i);let r=Math.sqrt(1-i*i);return r<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/r,this.y=t.y/r,this.z=t.z/r),this}setAxisAngleFromRotationMatrix(t){let i,r,a,n,s=t.elements,o=s[0],l=s[4],h=s[8],c=s[1],d=s[5],u=s[9],p=s[2],v=s[6],_=s[10];if(Math.abs(l-c)<.01&&Math.abs(h-p)<.01&&Math.abs(u-v)<.01){if(Math.abs(l+c)<.1&&Math.abs(h+p)<.1&&Math.abs(u+v)<.1&&Math.abs(o+d+_-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;let m=(o+1)/2,w=(d+1)/2,L=(_+1)/2,R=(l+c)/4,b=(h+p)/4,T=(u+v)/4;return m>w&&m>L?m<.01?(r=0,a=.707106781,n=.707106781):(r=Math.sqrt(m),a=R/r,n=b/r):w>L?w<.01?(r=.707106781,a=0,n=.707106781):(a=Math.sqrt(w),r=R/a,n=T/a):L<.01?(r=.707106781,a=.707106781,n=0):(n=Math.sqrt(L),r=b/n,a=T/n),this.set(r,a,n,i),this}let f=Math.sqrt((v-u)*(v-u)+(h-p)*(h-p)+(c-l)*(c-l));return Math.abs(f)<.001&&(f=1),this.x=(v-u)/f,this.y=(h-p)/f,this.z=(c-l)/f,this.w=Math.acos((o+d+_-1)/2),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Je(this.x,t.x,i.x),this.y=Je(this.y,t.y,i.y),this.z=Je(this.z,t.z,i.z),this.w=Je(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=Je(this.x,t,i),this.y=Je(this.y,t,i),this.z=Je(this.z,t,i),this.w=Je(this.w,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Je(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};bu.prototype.isVector4=!0;var wt=bu,Tf=class extends Kr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t),this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=new Oi({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,n=this.textures.length;a<n;a++){let s=this.textures[a],o=s.images?s.images[0]:s.image;o.width=e,o.height=t,o.depth=i,s.isData3DTexture!==!0&&(s.isArrayTexture=o.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new zl(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ji=class extends Tf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Tu=class extends Oi{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Et,this.minFilter=Et,this.wrapR=or,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Ef=class extends Oi{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Et,this.minFilter=Et,this.wrapR=or,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Eu=class wu{constructor(t,i,r,a,n,s,o,l,h,c,d,u,p,v,_,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,h,c,d,u,p,v,_,f)}set(t,i,r,a,n,s,o,l,h,c,d,u,p,v,_,f){let m=this.elements;return m[0]=t,m[4]=i,m[8]=r,m[12]=a,m[1]=n,m[5]=s,m[9]=o,m[13]=l,m[2]=h,m[6]=c,m[10]=d,m[14]=u,m[3]=p,m[7]=v,m[11]=_,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wu().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let i=this.elements,r=t.elements,a=1/na.setFromMatrixColumn(t,0).length(),n=1/na.setFromMatrixColumn(t,1).length(),s=1/na.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*n,i[5]=r[5]*n,i[6]=r[6]*n,i[7]=0,i[8]=r[8]*s,i[9]=r[9]*s,i[10]=r[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,a=t.y,n=t.z,s=Math.cos(r),o=Math.sin(r),l=Math.cos(a),h=Math.sin(a),c=Math.cos(n),d=Math.sin(n);if(t.order==="XYZ"){let u=s*c,p=s*d,v=o*c,_=o*d;i[0]=l*c,i[4]=-l*d,i[8]=h,i[1]=p+v*h,i[5]=u-_*h,i[9]=-o*l,i[2]=_-u*h,i[6]=v+p*h,i[10]=s*l}else if(t.order==="YXZ"){let u=l*c,p=l*d,v=h*c,_=h*d;i[0]=u+_*o,i[4]=v*o-p,i[8]=s*h,i[1]=s*d,i[5]=s*c,i[9]=-o,i[2]=p*o-v,i[6]=_+u*o,i[10]=s*l}else if(t.order==="ZXY"){let u=l*c,p=l*d,v=h*c,_=h*d;i[0]=u-_*o,i[4]=-s*d,i[8]=v+p*o,i[1]=p+v*o,i[5]=s*c,i[9]=_-u*o,i[2]=-s*h,i[6]=o,i[10]=s*l}else if(t.order==="ZYX"){let u=s*c,p=s*d,v=o*c,_=o*d;i[0]=l*c,i[4]=v*h-p,i[8]=u*h+_,i[1]=l*d,i[5]=_*h+u,i[9]=p*h-v,i[2]=-h,i[6]=o*l,i[10]=s*l}else if(t.order==="YZX"){let u=s*l,p=s*h,v=o*l,_=o*h;i[0]=l*c,i[4]=_-u*d,i[8]=v*d+p,i[1]=d,i[5]=s*c,i[9]=-o*c,i[2]=-h*c,i[6]=p*d+v,i[10]=u-_*d}else if(t.order==="XZY"){let u=s*l,p=s*h,v=o*l,_=o*h;i[0]=l*c,i[4]=-d,i[8]=h*c,i[1]=u*d+_,i[5]=s*c,i[9]=p*d-v,i[2]=v*d-p,i[6]=o*c,i[10]=_*d+u}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wf,t,Af)}lookAt(t,i,r){let a=this.elements;return pi.subVectors(t,i),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),Sr.crossVectors(r,pi),Sr.lengthSq()===0&&(Math.abs(r.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),Sr.crossVectors(r,pi)),Sr.normalize(),On.crossVectors(pi,Sr),a[0]=Sr.x,a[4]=On.x,a[8]=pi.x,a[1]=Sr.y,a[5]=On.y,a[9]=pi.y,a[2]=Sr.z,a[6]=On.z,a[10]=pi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[4],l=r[8],h=r[12],c=r[1],d=r[5],u=r[9],p=r[13],v=r[2],_=r[6],f=r[10],m=r[14],w=r[3],L=r[7],R=r[11],b=r[15],T=a[0],g=a[4],S=a[8],U=a[12],I=a[1],A=a[5],N=a[9],O=a[13],G=a[2],W=a[6],E=a[10],D=a[14],F=a[3],z=a[7],X=a[11],ae=a[15];return n[0]=s*T+o*I+l*G+h*F,n[4]=s*g+o*A+l*W+h*z,n[8]=s*S+o*N+l*E+h*X,n[12]=s*U+o*O+l*D+h*ae,n[1]=c*T+d*I+u*G+p*F,n[5]=c*g+d*A+u*W+p*z,n[9]=c*S+d*N+u*E+p*X,n[13]=c*U+d*O+u*D+p*ae,n[2]=v*T+_*I+f*G+m*F,n[6]=v*g+_*A+f*W+m*z,n[10]=v*S+_*N+f*E+m*X,n[14]=v*U+_*O+f*D+m*ae,n[3]=w*T+L*I+R*G+b*F,n[7]=w*g+L*A+R*W+b*z,n[11]=w*S+L*N+R*E+b*X,n[15]=w*U+L*O+R*D+b*ae,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[12],s=t[1],o=t[5],l=t[9],h=t[13],c=t[2],d=t[6],u=t[10],p=t[14],v=t[3],_=t[7],f=t[11],m=t[15],w=l*p-h*u,L=o*p-h*d,R=o*u-l*d,b=s*p-h*c,T=s*u-l*c,g=s*d-o*c;return i*(_*w-f*L+m*R)-r*(v*w-f*b+m*T)+a*(v*L-_*b+m*g)-n*(v*R-_*T+f*g)}determinantAffine(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],h=t[6],c=t[10];return i*(s*c-o*h)-r*(n*c-o*l)+a*(n*h-s*l)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8],d=t[9],u=t[10],p=t[11],v=t[12],_=t[13],f=t[14],m=t[15],w=i*o-r*s,L=i*l-a*s,R=i*h-n*s,b=r*l-a*o,T=r*h-n*o,g=a*h-n*l,S=c*_-d*v,U=c*f-u*v,I=c*m-p*v,A=d*f-u*_,N=d*m-p*_,O=u*m-p*f,G=w*O-L*N+R*A+b*I-T*U+g*S;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/G;return t[0]=(o*O-l*N+h*A)*W,t[1]=(a*N-r*O-n*A)*W,t[2]=(_*g-f*T+m*b)*W,t[3]=(u*T-d*g-p*b)*W,t[4]=(l*I-s*O-h*U)*W,t[5]=(i*O-a*I+n*U)*W,t[6]=(f*R-v*g-m*L)*W,t[7]=(c*g-u*R+p*L)*W,t[8]=(s*N-o*I+h*S)*W,t[9]=(r*I-i*N-n*S)*W,t[10]=(v*T-_*R+m*w)*W,t[11]=(d*R-c*T-p*w)*W,t[12]=(o*U-s*A-l*S)*W,t[13]=(i*A-r*U+a*S)*W,t[14]=(_*L-v*b-f*w)*W,t[15]=(c*b-d*L+u*w)*W,this}scale(t){let i=this.elements,r=t.x,a=t.y,n=t.z;return i[0]*=r,i[4]*=a,i[8]*=n,i[1]*=r,i[5]*=a,i[9]*=n,i[2]*=r,i[6]*=a,i[10]*=n,i[3]*=r,i[7]*=a,i[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),a=Math.sin(i),n=1-r,s=t.x,o=t.y,l=t.z,h=n*s,c=n*o;return this.set(h*s+r,h*o-a*l,h*l+a*o,0,h*o+a*l,c*o+r,c*l-a*s,0,h*l-a*o,c*l+a*s,n*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,n,s){return this.set(1,r,n,0,t,1,s,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){let a=this.elements,n=i._x,s=i._y,o=i._z,l=i._w,h=n+n,c=s+s,d=o+o,u=n*h,p=n*c,v=n*d,_=s*c,f=s*d,m=o*d,w=l*h,L=l*c,R=l*d,b=r.x,T=r.y,g=r.z;return a[0]=(1-(_+m))*b,a[1]=(p+R)*b,a[2]=(v-L)*b,a[3]=0,a[4]=(p-R)*T,a[5]=(1-(u+m))*T,a[6]=(f+w)*T,a[7]=0,a[8]=(v+L)*g,a[9]=(f-w)*g,a[10]=(1-(u+_))*g,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){let a=this.elements;t.x=a[12],t.y=a[13],t.z=a[14];let n=this.determinantAffine();if(n===0)return r.set(1,1,1),i.identity(),this;let s=na.set(a[0],a[1],a[2]).length(),o=na.set(a[4],a[5],a[6]).length(),l=na.set(a[8],a[9],a[10]).length();n<0&&(s=-s),Li.copy(this);let h=1/s,c=1/o,d=1/l;return Li.elements[0]*=h,Li.elements[1]*=h,Li.elements[2]*=h,Li.elements[4]*=c,Li.elements[5]*=c,Li.elements[6]*=c,Li.elements[8]*=d,Li.elements[9]*=d,Li.elements[10]*=d,i.setFromRotationMatrix(Li),r.x=s,r.y=o,r.z=l,this}makePerspective(t,i,r,a,n,s,o=Ii,l=!1){let h=this.elements,c=2*n/(i-t),d=2*n/(r-a),u=(i+t)/(i-t),p=(r+a)/(r-a),v,_;if(l)v=n/(s-n),_=s*n/(s-n);else if(o===Ii)v=-(s+n)/(s-n),_=-2*s*n/(s-n);else if(o===Es)v=-s/(s-n),_=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=d,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=v,h[14]=_,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,i,r,a,n,s,o=Ii,l=!1){let h=this.elements,c=2/(i-t),d=2/(r-a),u=-(i+t)/(i-t),p=-(r+a)/(r-a),v,_;if(l)v=1/(s-n),_=s/(s-n);else if(o===Ii)v=-2/(s-n),_=-(s+n)/(s-n);else if(o===Es)v=-1/(s-n),_=-n/(s-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=d,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=v,h[14]=_,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}};Eu.prototype.isMatrix4=!0;var ut=Eu,na=new K,Li=new ut,wf=new K(0,0,0),Af=new K(1,1,1),Sr=new K,On=new K,pi=new K,ac=new ut,nc=new li,sn=class Au{constructor(t=0,i=0,r=0,a=Au.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let a=t.elements,n=a[0],s=a[4],o=a[8],l=a[1],h=a[5],c=a[9],d=a[2],u=a[6],p=a[10];switch(i){case"XYZ":this._y=Math.asin(Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,n),this._z=0);break;case"ZXY":this._x=Math.asin(Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-s,h)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-Je(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-s,h));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-d,n)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Je(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-c,p),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return ac.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ac,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return nc.setFromEuler(this),this.setFromQuaternion(nc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sn.DEFAULT_ORDER="XYZ";var Ru=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Rf=0,sc=new K,sa=new li,tr=new ut,kn=new K,qa=new K,Cf=new K,Pf=new li,oc=new K(1,0,0),lc=new K(0,1,0),hc=new K(0,0,1),cc={type:"added"},Lf={type:"removed"},oa={type:"childadded",child:null},yo={type:"childremoved",child:null},bo=!0,To=!0,$i=class Cu extends Kr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=on(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Cu.DEFAULT_UP.clone();let t=new K,i=new sn,r=new li,a=new K(1,1,1);function n(){r.setFromEuler(i,!1)}function s(){i.setFromQuaternion(r,void 0,!1)}i._onChange(n),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new ut},normalMatrix:{value:new He}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=bo,this.matrixWorldAutoUpdate=To,this.matrixWorldNeedsUpdate=!1,this.layers=new Ru,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return sa.setFromAxisAngle(t,i),this.quaternion.multiply(sa),this}rotateOnWorldAxis(t,i){return sa.setFromAxisAngle(t,i),this.quaternion.premultiply(sa),this}rotateX(t){return this.rotateOnAxis(oc,t)}rotateY(t){return this.rotateOnAxis(lc,t)}rotateZ(t){return this.rotateOnAxis(hc,t)}translateOnAxis(t,i){return sc.copy(t).applyQuaternion(this.quaternion),this.position.add(sc.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(oc,t)}translateY(t){return this.translateOnAxis(lc,t)}translateZ(t){return this.translateOnAxis(hc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(tr.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?kn.copy(t):kn.set(t,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),qa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?tr.lookAt(qa,kn,this.up):tr.lookAt(kn,qa,this.up),this.quaternion.setFromRotationMatrix(tr),a&&(tr.extractRotation(a.matrixWorld),sa.setFromRotationMatrix(tr),this.quaternion.premultiply(sa.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(Be("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(cc),oa.child=t,this.dispatchEvent(oa),oa.child=null):Be("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(Lf),yo.child=t,this.dispatchEvent(yo),yo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),tr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),tr.multiply(t.parent.matrixWorld)),t.applyMatrix4(tr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(cc),oa.child=t,this.dispatchEvent(oa),oa.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let n=this.children[r].getObjectByProperty(t,i);if(n!==void 0)return n}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qa,t,Cf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qa,Pf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let i=t.x,r=t.y,a=t.z,n=this.matrix.elements;n[12]+=i-n[0]*i-n[4]*r-n[8]*a,n[13]+=r-n[1]*i-n[5]*r-n[9]*a,n[14]+=a-n[2]*i-n[6]*r-n[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i,r=!1){let a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1)===!0&&(r=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0,r)}return r}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,a.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(a.count=this.count),this.isInstancedMesh&&(a.type="InstancedMesh",a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(a.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let d=l[h];n(t.shapes,d)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(n(t.materials,this.material[l]));a.material=o}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(n(t.animations,l))}}if(i){let o=s(t.geometries),l=s(t.materials),h=s(t.textures),c=s(t.images),d=s(t.shapes),u=s(t.skeletons),p=s(t.animations),v=s(t.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),h.length>0&&(r.textures=h),c.length>0&&(r.images=c),d.length>0&&(r.shapes=d),u.length>0&&(r.skeletons=u),p.length>0&&(r.animations=p),v.length>0&&(r.nodes=v)}return r.object=a,r;function s(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return lr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bo}static set DEFAULT_MATRIX_AUTO_UPDATE(t){lr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bo=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return lr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),To}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){lr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),To=t}};$i.DEFAULT_UP=new K(0,1,0);var Sa=class extends $i{constructor(){super(),this.isGroup=!0,this.type="Group"}},Df={type:"move"},Eo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Sa,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Sa,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Sa,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,n=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){n=!0;for(let v of e.hand.values()){let _=t.getJointPose(v,i),f=this._getHandJoint(l,v);_!==null&&(f.matrix.fromArray(_.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=_.radius),f.visible=_!==null}let h=l.joints["index-finger-tip"],c=l.joints["thumb-tip"],d=h.position.distanceTo(c.position),u=.02,p=.005;l.inputState.pinching&&d>u+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=u-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));s!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(Df)))}return s!==null&&(s.visible=r!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Sa;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Pu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},Hr={h:0,s:0,l:0};function wo(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}var Ue=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ze.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Ze.workingColorSpace){if(e=vf(e,1),t=Je(t,0,1),i=Je(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,n=2*i-a;this.r=wo(n,a,e+1/3),this.g=wo(n,a,e),this.b=wo(n,a,e-1/3)}return Ze.colorSpaceToWorking(this,r),this}setStyle(e,t=yi){function i(a){a!==void 0&&parseFloat(a)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=r[1],s=r[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yi){let i=Pu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cr(e.r),this.g=cr(e.g),this.b=cr(e.b),this}copyLinearToSRGB(e){return this.r=ba(e.r),this.g=ba(e.g),this.b=ba(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yi){return Ze.workingToColorSpace(Kt.copy(this),e),Math.round(Je(Kt.r*255,0,255))*65536+Math.round(Je(Kt.g*255,0,255))*256+Math.round(Je(Kt.b*255,0,255))}getHexString(e=yi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(Kt.copy(this),t);let i=Kt.r,r=Kt.g,a=Kt.b,n=Math.max(i,r,a),s=Math.min(i,r,a),o,l,h=(s+n)/2;if(s===n)o=0,l=0;else{let c=n-s;switch(l=h<=.5?c/(n+s):c/(2-n-s),n){case i:o=(r-a)/c+(r<a?6:0);break;case r:o=(a-i)/c+2;break;case a:o=(i-r)/c+4;break}o/=6}return e.h=o,e.s=l,e.l=h,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=yi){Ze.workingToColorSpace(Kt.copy(this),e);let t=Kt.r,i=Kt.g,r=Kt.b;return e!==yi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Di),this.setHSL(Di.h+e,Di.s+t,Di.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Di),e.getHSL(Hr),Di.s===0&&(Di.h=Hr.h),Hr.s===0&&(Hr.h=Di.h);let i=vo(Di.h,Hr.h,t),r=vo(Di.s,Hr.s,t),a=vo(Di.l,Hr.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kt=new Ue;Ue.NAMES=Pu;var Gl=class extends $i{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ni=new K,ir=new K,Ao=new K,rr=new K,la=new K,ha=new K,uc=new K,Ro=new K,Co=new K,Po=new K,Lo=new wt,Do=new wt,No=new wt,dc=class Ma{constructor(t=new K,i=new K,r=new K){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),Ni.subVectors(t,i),a.cross(Ni);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,i,r,a,n){Ni.subVectors(a,i),ir.subVectors(r,i),Ao.subVectors(t,i);let s=Ni.dot(Ni),o=Ni.dot(ir),l=Ni.dot(Ao),h=ir.dot(ir),c=ir.dot(Ao),d=s*h-o*o;if(d===0)return n.set(0,0,0),null;let u=1/d,p=(h*l-o*c)*u,v=(s*c-o*l)*u;return n.set(1-p-v,v,p)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,rr)===null?!1:rr.x>=0&&rr.y>=0&&rr.x+rr.y<=1}static getInterpolation(t,i,r,a,n,s,o,l){return this.getBarycoord(t,i,r,a,rr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,rr.x),l.addScaledVector(s,rr.y),l.addScaledVector(o,rr.z),l)}static getInterpolatedAttribute(t,i,r,a,n,s){return Lo.setScalar(0),Do.setScalar(0),No.setScalar(0),Lo.fromBufferAttribute(t,i),Do.fromBufferAttribute(t,r),No.fromBufferAttribute(t,a),s.setScalar(0),s.addScaledVector(Lo,n.x),s.addScaledVector(Do,n.y),s.addScaledVector(No,n.z),s}static isFrontFacing(t,i,r,a){return Ni.subVectors(r,i),ir.subVectors(t,i),Ni.cross(ir).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ni.subVectors(this.c,this.b),ir.subVectors(this.a,this.b),Ni.cross(ir).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ma.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Ma.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,a,n){return Ma.getInterpolation(t,this.a,this.b,this.c,i,r,a,n)}containsPoint(t){return Ma.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ma.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,a=this.b,n=this.c,s,o;la.subVectors(a,r),ha.subVectors(n,r),Ro.subVectors(t,r);let l=la.dot(Ro),h=ha.dot(Ro);if(l<=0&&h<=0)return i.copy(r);Co.subVectors(t,a);let c=la.dot(Co),d=ha.dot(Co);if(c>=0&&d<=c)return i.copy(a);let u=l*d-c*h;if(u<=0&&l>=0&&c<=0&&l-c>0)return s=l/(l-c),i.copy(r).addScaledVector(la,s);Po.subVectors(t,n);let p=la.dot(Po),v=ha.dot(Po);if(v>=0&&p<=v)return i.copy(n);let _=p*h-l*v;if(_<=0&&h>=0&&v<=0)return o=h/(h-v),i.copy(r).addScaledVector(ha,o);let f=c*v-p*d;if(f<=0&&d-c>=0&&p-v>=0)return uc.subVectors(n,a),o=(d-c)/(d-c+(p-v)),i.copy(a).addScaledVector(uc,o);let m=1/(f+_+u);return s=_*m,o=u*m,i.copy(r).addScaledVector(la,s).addScaledVector(ha,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Jr=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let n=0,s=a.count;n<s;n++)e.isMesh===!0?e.getVertexPosition(n,Ui):Ui.fromBufferAttribute(a,n),Ui.applyMatrix4(e.matrixWorld),this.expandByPoint(Ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fn.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Fn.copy(i.boundingBox)),Fn.applyMatrix4(e.matrixWorld),this.union(Fn)}let r=e.children;for(let a=0,n=r.length;a<n;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ui),Ui.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter($a),Bn.subVectors(this.max,$a),ca.subVectors(e.a,$a),ua.subVectors(e.b,$a),da.subVectors(e.c,$a),!Uo(Nf,ca,ua,da,Bn)))return!1;yr.subVectors(ua,ca),br.subVectors(da,ua),Vr.subVectors(ca,da);let t=[0,-yr.z,yr.y,0,-br.z,br.y,0,-Vr.z,Vr.y,yr.z,0,-yr.x,br.z,0,-br.x,Vr.z,0,-Vr.x,-yr.y,yr.x,0,-br.y,br.x,0,-Vr.y,Vr.x,0];return Uo(t,ca,ua,da,Bn)?(zn.crossVectors(yr,br),t=[zn.x,zn.y,zn.z],Uo(t,ca,ua,da,Bn)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ar[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ar[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ar[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ar[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ar[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ar[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ar[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ar[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ar),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ar=[new K,new K,new K,new K,new K,new K,new K,new K],Ui=new K,Fn=new Jr,ca=new K,ua=new K,da=new K,yr=new K,br=new K,Vr=new K,$a=new K,Bn=new K,zn=new K,Wr=new K,Nf=[1,0,0,0,1,0,0,0,1];function Uo(e,t,i,r,a){for(let n=0,s=e.length-3;n<=s;n+=3){Wr.fromArray(e,n);let o=a.x*Math.abs(Wr.x)+a.y*Math.abs(Wr.y)+a.z*Math.abs(Wr.z),l=t.dot(Wr),h=i.dot(Wr),c=r.dot(Wr);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var Nt=new K,Gn=new Qe,Uf=0,Ei=class extends Kr{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Uf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=cf,this.updateRanges=[],this.gpuType=Ti,this.version=0,this._normalizationScale=e!==void 0?Bl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Gn.fromBufferAttribute(this,t),Gn.applyMatrix3(e),this.setXY(t,Gn.x,Gn.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):_f(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Mf(e,this.array)}},Lu=class extends Ei{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Du=class extends Ei{constructor(e,t,i){super(new Uint32Array(e),t,i)}},gt=class extends Ei{constructor(e,t,i){super(new Float32Array(e),t,i)}},If=new Jr,Ya=new K,Io=new K,Pa=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):If.setFromPoints(e).getCenter(i);let r=0;for(let a=0,n=e.length;a<n;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ya.subVectors(e,this.center);let t=Ya.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ya,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Io.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ya.copy(e.center).add(Io)),this.expandByPoint(Ya.copy(e.center).sub(Io))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Of=0,Si=new ut,Oo=new $i,pa=new K,fi=new Jr,Ka=new Jr,zi=new K,Hn=new K,Vn=new K,gi=class Nu extends Kr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=on(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(uf(t)?Du:Lu)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let n=new He().getNormalMatrix(t);r.applyNormalMatrix(n),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Si.makeRotationFromQuaternion(t),this.applyMatrix4(Si),this}rotateX(t){return Si.makeRotationX(t),this.applyMatrix4(Si),this}rotateY(t){return Si.makeRotationY(t),this.applyMatrix4(Si),this}rotateZ(t){return Si.makeRotationZ(t),this.applyMatrix4(Si),this}translate(t,i,r){return Si.makeTranslation(t,i,r),this.applyMatrix4(Si),this}scale(t,i,r){return Si.makeScale(t,i,r),this.applyMatrix4(Si),this}lookAt(t){return Oo.lookAt(t),Oo.updateMatrix(),this.applyMatrix4(Oo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pa).negate(),this.translate(pa.x,pa.y,pa.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,n=t.length;a<n;a++){let s=t[a];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new gt(r,3))}else{let r=Math.min(t.length,i.count);for(let a=0;a<r;a++){let n=t[a];i.setXYZ(a,n.x,n.y,n.z||0)}t.length>i.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jr);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let n=i[r];fi.setFromBufferAttribute(n),this.morphTargetsRelative?(Hn.addVectors(this.boundingBox.min,fi.min),Vn.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(Hn),this.boundingBox.expandByPoint(Vn)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pa);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(t){let r=this.boundingSphere.center;if(fi.setFromBufferAttribute(t),i)for(let n=0,s=i.length;n<s;n++){let o=i[n];Ka.setFromBufferAttribute(o),this.morphTargetsRelative?(Hn.addVectors(fi.min,Ka.min),Vn.addVectors(fi.max,Ka.max),fi.expandByPoint(Hn),fi.expandByPoint(Vn)):(fi.expandByPoint(Ka.min),fi.expandByPoint(Ka.max))}fi.getCenter(r);let a=0;for(let n=0,s=t.count;n<s;n++)zi.fromBufferAttribute(t,n),a=Math.max(a,r.distanceToSquared(zi));if(i)for(let n=0,s=i.length;n<s;n++){let o=i[n],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)zi.fromBufferAttribute(o,h),l&&(pa.fromBufferAttribute(t,h),zi.add(pa)),a=Math.max(a,r.distanceToSquared(zi))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&Be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,n=i.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==r.count)&&(s=new Ei(new Float32Array(4*r.count),4),this.setAttribute("tangent",s));let o=[],l=[],h=new Uint8Array(r.count);for(let U=0;U<r.count;U++)o[U]=new K,l[U]=new K;let c=new K,d=new K,u=new K,p=new Qe,v=new Qe,_=new Qe,f=new K,m=new K;function w(U,I,A){h[U]=h[I]=h[A]=1,c.fromBufferAttribute(r,U),d.fromBufferAttribute(r,I),u.fromBufferAttribute(r,A),p.fromBufferAttribute(n,U),v.fromBufferAttribute(n,I),_.fromBufferAttribute(n,A),d.sub(c),u.sub(c),v.sub(p),_.sub(p);let N=1/(v.x*_.y-_.x*v.y);isFinite(N)&&(f.copy(d).multiplyScalar(_.y).addScaledVector(u,-v.y).multiplyScalar(N),m.copy(u).multiplyScalar(v.x).addScaledVector(d,-_.x).multiplyScalar(N),o[U].add(f),o[I].add(f),o[A].add(f),l[U].add(m),l[I].add(m),l[A].add(m))}let L=this.groups;L.length===0&&(L=[{start:0,count:t.count}]);for(let U=0,I=L.length;U<I;++U){let A=L[U],N=A.start,O=A.count;for(let G=N,W=Math.min(t.count,N+O);G<W;G+=3)w(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let R=new K,b=new K,T=new K,g=new K;function S(U){T.fromBufferAttribute(a,U),g.copy(T);let I=o[U];R.copy(I),R.sub(T.multiplyScalar(T.dot(I))).normalize(),R.lengthSq()===0&&(Math.abs(g.x)<.9?R.set(1,0,0):R.set(0,1,0),R.crossVectors(g,R).normalize()),b.crossVectors(g,I);let A=b.dot(l[U])<0?-1:1;s.setXYZW(U,R.x,R.y,R.z,A)}for(let U=0,I=r.count;U<I;++U)h[U]&&S(U);this._transformed=!0}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new Ei(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let u=0,p=r.count;u<p;u++)r.setXYZ(u,0,0,0);let a=new K,n=new K,s=new K,o=new K,l=new K,h=new K,c=new K,d=new K;if(t)for(let u=0,p=t.count;u<p;u+=3){let v=t.getX(u+0),_=t.getX(u+1),f=t.getX(u+2);a.fromBufferAttribute(i,v),n.fromBufferAttribute(i,_),s.fromBufferAttribute(i,f),c.subVectors(s,n),d.subVectors(a,n),c.cross(d),o.fromBufferAttribute(r,v),l.fromBufferAttribute(r,_),h.fromBufferAttribute(r,f),o.add(c),l.add(c),h.add(c),r.setXYZ(v,o.x,o.y,o.z),r.setXYZ(_,l.x,l.y,l.z),r.setXYZ(f,h.x,h.y,h.z)}else for(let u=0,p=i.count;u<p;u+=3)a.fromBufferAttribute(i,u+0),n.fromBufferAttribute(i,u+1),s.fromBufferAttribute(i,u+2),c.subVectors(s,n),d.subVectors(a,n),c.cross(d),r.setXYZ(u+0,c.x,c.y,c.z),r.setXYZ(u+1,c.x,c.y,c.z),r.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)zi.fromBufferAttribute(t,i),zi.normalize(),t.setXYZ(i,zi.x,zi.y,zi.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,d=o.normalized,u=new h.constructor(l.length*c),p=0,v=0;for(let _=0,f=l.length;_<f;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*c;for(let m=0;m<c;m++)u[v++]=h[p++]}return new Ei(u,c,d)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new Nu,r=this.index.array,a=this.attributes;for(let o in a){let l=a[o],h=t(l,r);i.setAttribute(o,h)}let n=this.morphAttributes;for(let o in n){let l=[],h=n[o];for(let c=0,d=h.length;c<d;c++){let u=h[c],p=t(u,r);l.push(p)}i.morphAttributes[o]=l}i.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let h=s[o];i.addGroup(h.start,h.count,h.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let h=r[l];t.data.attributes[l]=h.toJSON(t.data)}let a={},n=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let d=0,u=h.length;d<u;d++){let p=h[d];c.push(p.toJSON(t.data))}c.length>0&&(a[l]=c,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let a=t.attributes;for(let h in a){let c=a[h];this.setAttribute(h,c.clone(i))}let n=t.morphAttributes;for(let h in n){let c=[],d=n[h];for(let u=0,p=d.length;u<p;u++)c.push(d[u].clone(i));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let h=0,c=s.length;h<c;h++){let d=s[h];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ko=new K,kf=new K,Ff=new He,Er=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=ko.subVectors(i,t).cross(kf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(ko),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let n=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(n<0||n>1)?null:t.copy(e.start).addScaledVector(r,n)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Ff.getNormalMatrix(e),r=this.coplanarPoint(ko).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Bf=0,ln=class extends Kr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=on(),this.name="",this.type="Material",this.blending=rn,this.side=qr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qc,this.blendDst=eu,this.blendEquation=_a,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=an,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=af,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mo,this.stencilZFail=mo,this.stencilZPass=mo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let n=[];for(let s in a){let o=a[s];delete o.metadata,n.push(o)}return n}if(t){let a=r(e.textures),n=r(e.images);a.length>0&&(i.textures=a),n.length>0&&(i.images=n)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ue().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Er().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Qe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Qe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},nr=new K,Fo=new K,Wn=new K,jn=new K,Uu=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,nr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=nr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(nr.copy(this.origin).addScaledVector(this.direction,t),nr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Fo.copy(e).add(t).multiplyScalar(.5),Wn.copy(t).sub(e).normalize(),jn.copy(this.origin).sub(Fo);let a=e.distanceTo(t)*.5,n=-this.direction.dot(Wn),s=jn.dot(this.direction),o=-jn.dot(Wn),l=jn.lengthSq(),h=Math.abs(1-n*n),c,d,u,p;if(h>0)if(c=n*o-s,d=n*s-o,p=a*h,c>=0)if(d>=-p)if(d<=p){let v=1/h;c*=v,d*=v,u=c*(c+n*d+2*s)+d*(n*c+d+2*o)+l}else d=a,c=Math.max(0,-(n*d+s)),u=-c*c+d*(d+2*o)+l;else d=-a,c=Math.max(0,-(n*d+s)),u=-c*c+d*(d+2*o)+l;else d<=-p?(c=Math.max(0,-(-n*a+s)),d=c>0?-a:Math.min(Math.max(-a,-o),a),u=-c*c+d*(d+2*o)+l):d<=p?(c=0,d=Math.min(Math.max(-a,-o),a),u=d*(d+2*o)+l):(c=Math.max(0,-(n*a+s)),d=c>0?a:Math.min(Math.max(-a,-o),a),u=-c*c+d*(d+2*o)+l);else d=n>0?-a:a,c=Math.max(0,-(n*d+s)),u=-c*c+d*(d+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy(Fo).addScaledVector(Wn,d),u}intersectSphere(e,t){if(e.radius<0)return null;nr.subVectors(e.center,this.origin);let i=nr.dot(this.direction),r=nr.dot(nr)-i*i,a=e.radius*e.radius;if(r>a)return null;let n=Math.sqrt(a-r),s=i-n,o=i+n;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,n,s,o,l=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),h>=0?(a=(e.min.y-d.y)*h,n=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,n=(e.min.y-d.y)*h),i>n||a>r||((a>i||isNaN(i))&&(i=a),(n<r||isNaN(r))&&(r=n),c>=0?(s=(e.min.z-d.z)*c,o=(e.max.z-d.z)*c):(s=(e.max.z-d.z)*c,o=(e.min.z-d.z)*c),i>o||s>r)||((s>i||i!==i)&&(i=s),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,nr)!==null}intersectTriangle(e,t,i,r,a){let n=this.origin,s=this.direction,o=s.x,l=s.y,h=s.z,c=e.x-n.x,d=e.y-n.y,u=e.z-n.z,p=t.x-n.x,v=t.y-n.y,_=t.z-n.z,f=i.x-n.x,m=i.y-n.y,w=i.z-n.z,L=Math.abs(o),R=Math.abs(l),b=Math.abs(h),T,g,S,U,I,A,N,O,G,W,E,D;if(L>=R&&L>=b?(S=o,A=c,G=p,D=f,o>=0?(T=l,g=h,U=d,I=u,N=v,O=_,W=m,E=w):(T=h,g=l,U=u,I=d,N=_,O=v,W=w,E=m)):R>=b?(S=l,A=d,G=v,D=m,l>=0?(T=h,g=o,U=u,I=c,N=_,O=p,W=w,E=f):(T=o,g=h,U=c,I=u,N=p,O=_,W=f,E=w)):(S=h,A=u,G=_,D=w,h>=0?(T=o,g=l,U=c,I=d,N=p,O=v,W=f,E=m):(T=l,g=o,U=d,I=c,N=v,O=p,W=m,E=f)),S===0)return null;let F=T/S,z=g/S,X=1/S,ae=U-F*A,he=I-z*A,Z=N-F*G,ee=O-z*G,fe=W-F*D,Ee=E-z*D,ye=fe*ee-Ee*Z,oe=ae*Ee-he*fe,Oe=Z*he-ee*ae;if(r){if(ye<0||oe<0||Oe<0)return null}else if((ye<0||oe<0||Oe<0)&&(ye>0||oe>0||Oe>0))return null;let We=ye+oe+Oe;if(We===0)return null;let Ae=X*(ye*A+oe*G+Oe*D);return(We>0?Ae<0:Ae>0)?null:this.at(Ae/We,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zf=class extends ln{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=tu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},pc=new ut,jr=new Uu,Xn=new Pa,fc=new K,qn=new K,$n=new K,Yn=new K,mc=new K,gc=new K,vc=new K,Kn=new Qe,Jn=new Qe,Zn=new Qe,Bo=new wt,Qn=new wt,_c=new K,es=new K,Bt=class extends $i{constructor(e=new gi,t=new zf){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,a=r.attributes[e],n=r.morphAttributes[e],s=r.morphTargetsRelative;i.fromBufferAttribute(a,t);let o=this.morphTargetInfluences;if(n&&o){Qn.setScalar(0);for(let l=0,h=n.length;l<h;l++){let c=o[l];c!==0&&(Bo.fromBufferAttribute(n[l],t),s?Qn.addScaledVector(Bo,c):Qn.addScaledVector(Bo.sub(i),c))}i.add(Qn)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xn.copy(i.boundingSphere),Xn.applyMatrix4(a),jr.copy(e.ray).recast(e.near),!(Xn.containsPoint(jr.origin)===!1&&(jr.intersectSphere(Xn,fc)===null||jr.origin.distanceToSquared(fc)>(e.far-e.near)**2))&&(pc.copy(a).invert(),jr.copy(e.ray).applyMatrix4(pc),!(i.boundingBox!==null&&jr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,jr)))}_computeIntersections(e,t,i){let r,a=this.geometry,n=this.material,s=a.index,o=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,c=a.attributes.normal,d=a.groups,u=a.drawRange;if(s!==null)if(Array.isArray(n))for(let p=0,v=d.length;p<v;p++){let _=d[p],f=n[_.materialIndex],m=Math.max(_.start,u.start),w=Math.min(s.count,Math.min(_.start+_.count,u.start+u.count));for(let L=m,R=w;L<R;L+=3){let b=s.getX(L),T=s.getX(L+1),g=s.getX(L+2);r=ts(this,f,e,i,l,h,c,b,T,g),r&&(r.faceIndex=Math.floor(L/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{let p=Math.max(0,u.start),v=Math.min(s.count,u.start+u.count);for(let _=p,f=v;_<f;_+=3){let m=s.getX(_),w=s.getX(_+1),L=s.getX(_+2);r=ts(this,n,e,i,l,h,c,m,w,L),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}else if(o!==void 0)if(Array.isArray(n))for(let p=0,v=d.length;p<v;p++){let _=d[p],f=n[_.materialIndex],m=Math.max(_.start,u.start),w=Math.min(o.count,Math.min(_.start+_.count,u.start+u.count));for(let L=m,R=w;L<R;L+=3){let b=L,T=L+1,g=L+2;r=ts(this,f,e,i,l,h,c,b,T,g),r&&(r.faceIndex=Math.floor(L/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{let p=Math.max(0,u.start),v=Math.min(o.count,u.start+u.count);for(let _=p,f=v;_<f;_+=3){let m=_,w=_+1,L=_+2;r=ts(this,n,e,i,l,h,c,m,w,L),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}}};function Gf(e,t,i,r,a,n,s,o){let l;if(t.side===Zt?l=r.intersectTriangle(s,n,a,!0,o):l=r.intersectTriangle(a,n,s,t.side===qr,o),l===null)return null;es.copy(o),es.applyMatrix4(e.matrixWorld);let h=i.ray.origin.distanceTo(es);return h<i.near||h>i.far?null:{distance:h,point:es.clone(),object:e}}function ts(e,t,i,r,a,n,s,o,l,h){e.getVertexAttribute("position",o,qn),e.getVertexAttribute("position",l,$n),e.getVertexAttribute("position",h,Yn);let c=Gf(e,t,i,r,qn,$n,Yn,_c);if(c){let d=new K;dc.getBarycoord(_c,qn,$n,Yn,d),a&&(e.getVertexAttribute("uv",o,Kn),e.getVertexAttribute("uv",l,Jn),e.getVertexAttribute("uv",h,Zn),c.uv=new Qe().addScaledVector(Kn,d.x).addScaledVector(Jn,d.y).addScaledVector(Zn,d.z)),n&&(e.getVertexAttribute("uv1",o,Kn),e.getVertexAttribute("uv1",l,Jn),e.getVertexAttribute("uv1",h,Zn),c.uv1=new Qe().addScaledVector(Kn,d.x).addScaledVector(Jn,d.y).addScaledVector(Zn,d.z)),s&&(e.getVertexAttribute("normal",o,mc),e.getVertexAttribute("normal",l,gc),e.getVertexAttribute("normal",h,vc),c.normal=new K().addScaledVector(mc,d.x).addScaledVector(gc,d.y).addScaledVector(vc,d.z),c.normal.dot(r.direction)>0&&c.normal.multiplyScalar(-1));let u={a:o,b:l,c:h,normal:new K,materialIndex:0};dc.getNormal(qn,$n,Yn,u.normal),c.face=u,c.barycoord=d}return c}var Cs=class extends Oi{constructor(e=null,t=1,i=1,r,a,n,s,o,l=Et,h=Et,c,d){super(null,n,s,o,l,h,r,a,c,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Mc=class extends Ei{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},fa=new ut,xc=new ut,is=[],Sc=new Jr,Hf=new ut,Ja=new Bt,Za=new Pa,Iu=class extends Bt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Mc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Hf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Jr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,fa),Sc.copy(e.boundingBox).applyMatrix4(fa),this.boundingBox.union(Sc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pa),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,fa),Za.copy(e.boundingSphere).applyMatrix4(fa),this.boundingSphere.union(Za)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,n=e*a+1;for(let s=0;s<i.length;s++)i[s]=r[n+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Ja.geometry=this.geometry,Ja.material=this.material,Ja.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Za.copy(this.boundingSphere),Za.applyMatrix4(i),e.ray.intersectsSphere(Za)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,fa),xc.multiplyMatrices(i,fa),Ja.matrixWorld=xc,Ja.raycast(e,is);for(let n=0,s=is.length;n<s;n++){let o=is[n];o.instanceId=a,o.object=this,t.push(o)}is.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Mc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Cs(new Float32Array(r*this.count),r,this.count,Il,Ti));let a=this.morphTexture.source.data.data,n=0;for(let l=0;l<i.length;l++)n+=i[l];let s=this.geometry.morphTargetsRelative?1:1-n,o=r*e;return a[o]=s,a.set(i,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Xr=new Pa,Vf=new Qe(.5,.5),rs=new K,As=class{constructor(e=new Er,t=new Er,i=new Er,r=new Er,a=new Er,n=new Er){this.planes=[e,t,i,r,a,n]}set(e,t,i,r,a,n){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(r),s[4].copy(a),s[5].copy(n),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ii,i=!1){let r=this.planes,a=e.elements,n=a[0],s=a[1],o=a[2],l=a[3],h=a[4],c=a[5],d=a[6],u=a[7],p=a[8],v=a[9],_=a[10],f=a[11],m=a[12],w=a[13],L=a[14],R=a[15];if(r[0].setComponents(l-n,u-h,f-p,R-m).normalize(),r[1].setComponents(l+n,u+h,f+p,R+m).normalize(),r[2].setComponents(l+s,u+c,f+v,R+w).normalize(),r[3].setComponents(l-s,u-c,f-v,R-w).normalize(),i)r[4].setComponents(o,d,_,L).normalize(),r[5].setComponents(l-o,u-d,f-_,R-L).normalize();else if(r[4].setComponents(l-o,u-d,f-_,R-L).normalize(),t===Ii)r[5].setComponents(l+o,u+d,f+_,R+L).normalize();else if(t===Es)r[5].setComponents(o,d,_,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xr)}intersectsSprite(e){Xr.center.set(0,0,0);let t=Vf.distanceTo(e.center);return Xr.radius=.7071067811865476+t,Xr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(rs.x=r.normal.x>0?e.max.x:e.min.x,rs.y=r.normal.y>0?e.max.y:e.min.y,rs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(rs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yc=new ut,Wf=class Ou{constructor(){this.coordinateSystem=Ii,this._frustums=[],this._count=0}setFromArrayCamera(t){let i=t.cameras,r=this._frustums;for(let a=0;a<i.length;a++){let n=i[a];yc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),r[a]===void 0&&(r[a]=new As),r[a].setFromProjectionMatrix(yc,n.coordinateSystem,n.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsObject(t))return!0;return!1}intersectsSprite(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSphere(t))return!0;return!1}intersectsBox(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsBox(t))return!0;return!1}containsPoint(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let i=this._frustums,r=t._frustums;for(let a=0;a<t._count;a++)i[a]===void 0&&(i[a]=new As),i[a].copy(r[a]);return this._count=t._count,this}clone(){return new Ou().copy(this)}},jf=class extends ln{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},bc=new ut,Pl=new Uu,as=new Pa,ns=new K,ku=class extends $i{constructor(e=new gi,t=new jf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),as.copy(i.boundingSphere),as.applyMatrix4(r),as.radius+=a,e.ray.intersectsSphere(as)===!1)return;bc.copy(r).invert(),Pl.copy(e.ray).applyMatrix4(bc);let s=a/r.getMaxScaleOnAxis(),o=s*s,l=i.index,h=i.attributes.position;if(l!==null){let c=Math.max(0,n.start),d=Math.min(l.count,n.start+n.count);for(let u=c,p=d;u<p;u++){let v=l.getX(u);ns.fromBufferAttribute(h,v),Tc(ns,v,o,r,e,t,this)}}else{let c=Math.max(0,n.start),d=Math.min(h.count,n.start+n.count);for(let u=c,p=d;u<p;u++)ns.fromBufferAttribute(h,u),Tc(ns,u,o,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}};function Tc(e,t,i,r,a,n,s){let o=Pl.distanceSqToPoint(e);if(o<i){let l=new K;Pl.closestPointToPoint(e,l),l.applyMatrix4(r);let h=a.ray.origin.distanceTo(l);if(h<a.near||h>a.far)return;n.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:s})}}var Fu=class extends Oi{constructor(e=[],t=Ar,i,r,a,n,s,o,l,h){super(e,t,i,r,a,n,s,o,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ra=class extends Oi{constructor(e,t,i=Xi,r,a,n,s=Et,o=Et,l,h=ur,c=1){if(h!==ur&&h!==sr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:c};super(d,r,a,n,s,o,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Bu=class extends Ra{constructor(e,t=Xi,i=Ar,r,a,n=Et,s=Et,o,l=ur){let h={width:e,height:e,depth:1},c=[h,h,h,h,h,h];super(e,e,t,i,r,a,n,s,o,l),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},zu=class extends Oi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Hl=class Gu extends gi{constructor(t=1,i=1,r=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:n,depthSegments:s};let o=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);let l=[],h=[],c=[],d=[],u=0,p=0;v("z","y","x",-1,-1,r,i,t,s,n,0),v("z","y","x",1,-1,r,i,-t,s,n,1),v("x","z","y",1,1,t,r,i,a,s,2),v("x","z","y",1,-1,t,r,-i,a,s,3),v("x","y","z",1,-1,t,i,r,a,n,4),v("x","y","z",-1,-1,t,i,-r,a,n,5),this.setIndex(l),this.setAttribute("position",new gt(h,3)),this.setAttribute("normal",new gt(c,3)),this.setAttribute("uv",new gt(d,2));function v(_,f,m,w,L,R,b,T,g,S,U){let I=R/g,A=b/S,N=R/2,O=b/2,G=T/2,W=g+1,E=S+1,D=0,F=0,z=new K;for(let X=0;X<E;X++){let ae=X*A-O;for(let he=0;he<W;he++){let Z=he*I-N;z[_]=Z*w,z[f]=ae*L,z[m]=G,h.push(z.x,z.y,z.z),z[_]=0,z[f]=0,z[m]=T>0?1:-1,c.push(z.x,z.y,z.z),d.push(he/g),d.push(1-X/S),D+=1}}for(let X=0;X<S;X++)for(let ae=0;ae<g;ae++){let he=u+ae+W*X,Z=u+ae+W*(X+1),ee=u+(ae+1)+W*(X+1),fe=u+(ae+1)+W*X;l.push(he,Z,fe),l.push(Z,ee,fe),F+=6}o.addGroup(p,F,U),p+=F,u+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gu(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Vl=class Hu extends gi{constructor(t=1,i=1,r=1,a=32,n=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:a,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:l};let h=this;a=Math.floor(a),n=Math.floor(n);let c=[],d=[],u=[],p=[],v=0,_=[],f=r/2,m=0;w(),s===!1&&(t>0&&L(!0),i>0&&L(!1)),this.setIndex(c),this.setAttribute("position",new gt(d,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(p,2));function w(){let R=new K,b=new K,T=0,g=(i-t)/r;for(let S=0;S<=n;S++){let U=[],I=S/n,A=I*(i-t)+t;for(let N=0;N<=a;N++){let O=N/a,G=O*l+o,W=Math.sin(G),E=Math.cos(G);b.x=A*W,b.y=-I*r+f,b.z=A*E,d.push(b.x,b.y,b.z),R.set(W,g,E).normalize(),u.push(R.x,R.y,R.z),p.push(O,1-I),U.push(v++)}_.push(U)}for(let S=0;S<a;S++)for(let U=0;U<n;U++){let I=_[U][S],A=_[U+1][S],N=_[U+1][S+1],O=_[U][S+1];(t>0||U!==0)&&(c.push(I,A,O),T+=3),(i>0||U!==n-1)&&(c.push(A,N,O),T+=3)}h.addGroup(m,T,0),m+=T}function L(R){let b=v,T=new Qe,g=new K,S=0,U=R===!0?t:i,I=R===!0?1:-1;for(let N=1;N<=a;N++)d.push(0,f*I,0),u.push(0,I,0),p.push(.5,.5),v++;let A=v;for(let N=0;N<=a;N++){let O=N/a*l+o,G=Math.cos(O),W=Math.sin(O);g.x=U*W,g.y=f*I,g.z=U*G,d.push(g.x,g.y,g.z),u.push(0,I,0),T.x=G*.5+.5,T.y=W*.5*I+.5,p.push(T.x,T.y),v++}for(let N=0;N<a;N++){let O=b+N,G=A+N;R===!0?c.push(G,G+1,O):c.push(G+1,G,O),S+=3}h.addGroup(m,S,R===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hu(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},La=class Vu extends gi{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};let n=t/2,s=i/2,o=Math.floor(r),l=Math.floor(a),h=o+1,c=l+1,d=t/o,u=i/l,p=[],v=[],_=[],f=[];for(let m=0;m<c;m++){let w=m*u-s;for(let L=0;L<h;L++){let R=L*d-n;v.push(R,-w,0),_.push(0,0,1),f.push(L/o),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let w=0;w<o;w++){let L=w+h*m,R=w+h*(m+1),b=w+1+h*(m+1),T=w+1+h*m;p.push(L,R,T),p.push(R,b,T)}this.setIndex(p),this.setAttribute("position",new gt(v,3)),this.setAttribute("normal",new gt(_,3)),this.setAttribute("uv",new gt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vu(t.width,t.height,t.widthSegments,t.heightSegments)}},hn=class Wu extends gi{constructor(t=1,i=32,r=16,a=0,n=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:a,phiLength:n,thetaStart:s,thetaLength:o},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let l=Math.min(s+o,Math.PI),h=0,c=[],d=new K,u=new K,p=[],v=[],_=[],f=[];for(let m=0;m<=r;m++){let w=[],L=m/r,R=s+L*o,b=t*Math.cos(R),T=Math.sqrt(t*t-b*b),g=0;m===0&&s===0?g=.5/i:m===r&&l===Math.PI&&(g=-.5/i);for(let S=0;S<=i;S++){let U=S/i,I=a+U*n;d.x=-T*Math.cos(I),d.y=b,d.z=T*Math.sin(I),v.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),f.push(U+g,1-L),w.push(h++)}c.push(w)}for(let m=0;m<r;m++)for(let w=0;w<i;w++){let L=c[m][w+1],R=c[m][w],b=c[m+1][w],T=c[m+1][w+1];(m!==0||s>0)&&p.push(L,R,T),(m!==r-1||l<Math.PI)&&p.push(R,b,T)}this.setIndex(p),this.setAttribute("position",new gt(v,3)),this.setAttribute("normal",new gt(_,3)),this.setAttribute("uv",new gt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wu(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Ca(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let a=e[i][r];if(Ec(a))a.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone();else if(Array.isArray(a))if(Ec(a[0])){let n=[];for(let s=0,o=a.length;s<o;s++)n[s]=a[s].clone();t[i][r]=n}else t[i][r]=a.slice();else t[i][r]=a}}return t}function ri(e){let t={};for(let i=0;i<e.length;i++){let r=Ca(e[i]);for(let a in r)t[a]=r[a]}return t}function Ec(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Xf(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function ju(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ze.workingColorSpace}var qf={clone:Ca,merge:ri},$f=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ut=class extends ln{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$f,this.fragmentShader=Yf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ca(e.uniforms),this.uniformsGroups=Xf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ue().setHex(r.value);break;case"v2":this.uniforms[i].value=new Qe().fromArray(r.value);break;case"v3":this.uniforms[i].value=new K().fromArray(r.value);break;case"v4":this.uniforms[i].value=new wt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new He().fromArray(r.value);break;case"m4":this.uniforms[i].value=new ut().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Kf=class extends Ut{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Jf=class extends ln{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Zf=class extends ln{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ma(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function ss(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var cn=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];i:{e:{let n;t:{r:if(!(e<r)){for(let s=i+2;;){if(r===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(a=r,r=t[++i],e<r)break e}n=t.length;break t}if(!(e>=a)){let s=t[1];e<s&&(i=2,a=s);for(let o=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(r=a,a=t[--i-1],e>=a)break e}n=i,i=0;break t}break i}for(;i<n;){let s=i+n>>>1;e<t[s]?n=s:i=s+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let n=0;n!==r;++n)t[n]=i[a+n];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qf=class extends cn{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$h,endingEnd:$h}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,n=e+1,s=r[a],o=r[n];if(s===void 0)switch(this.getSettings_().endingStart){case Yh:a=e,s=2*t-i;break;case Kh:a=r.length-2,s=t+r[a]-r[a+1];break;default:a=e,s=i}if(o===void 0)switch(this.getSettings_().endingEnd){case Yh:n=e,o=2*i-t;break;case Kh:n=1,o=i+r[1]-r[0];break;default:n=e-1,o=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(o-i),this._offsetPrev=a*h,this._offsetNext=n*h}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=this._offsetPrev,c=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(i-t)/(r-t),v=p*p,_=v*p,f=-d*_+2*d*v-d*p,m=(1+d)*_+(-1.5-2*d)*v+(-.5+d)*p+1,w=(-1-u)*_+(1.5+u)*v+.5*p,L=u*_-u*v;for(let R=0;R!==s;++R)a[R]=f*n[h+R]+m*n[l+R]+w*n[o+R]+L*n[c+R];return a}},em=class extends cn{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=(i-t)/(r-t),c=1-h;for(let d=0;d!==s;++d)a[d]=n[l+d]*c+n[o+d]*h;return a}},tm=class extends cn{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},im=class extends cn{interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=this.inTangents,c=this.outTangents;if(!h||!c){let p=(i-t)/(r-t),v=1-p;for(let _=0;_!==s;++_)a[_]=n[l+_]*v+n[o+_]*p;return a}let d=s*2,u=e-1;for(let p=0;p!==s;++p){let v=n[l+p],_=n[o+p],f=u*d+p*2,m=c[f],w=c[f+1],L=e*d+p*2,R=h[L],b=h[L+1],T=am(i,t,m,R,r);a[p]=Xu(T,v,w,b,_)}return a}};function Xu(e,t,i,r,a){let n=1-e;return n*n*n*t+3*n*n*e*i+3*n*e*e*r+e*e*e*a}function rm(e,t,i,r,a){let n=1-e;return 3*n*n*(i-t)+6*n*e*(r-i)+3*e*e*(a-r)}function am(e,t,i,r,a){let n=(e-t)/(a-t);for(let s=0;s<8;s++){let o=Xu(n,t,i,r,a)-e;if(Math.abs(o)<1e-10)break;let l=rm(n,t,i,r,a);if(Math.abs(l)<1e-10)break;n=Math.max(0,Math.min(1,n-o/l))}return n}var Yi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ma(t,this.TimeBufferType),this.values=ma(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ma(e.times,Array),values:ma(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),ss(e.settings)&&(i.settings={inTangents:ma(e.settings.inTangents,Array),outTangents:ma(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new tm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new em(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Qf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new im(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case bs:t=this.InterpolantFactoryMethodDiscrete;break;case Al:t=this.InterpolantFactoryMethodLinear;break;case fo:t=this.InterpolantFactoryMethodSmooth;break;case qh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ge("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return bs;case this.InterpolantFactoryMethodLinear:return Al;case this.InterpolantFactoryMethodSmooth:return fo;case this.InterpolantFactoryMethodBezier:return qh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;ss(this.settings)&&(wc(this.settings.inTangents,e),wc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;ss(this.settings)&&(Ac(this.settings.inTangents,e),Ac(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,a=0,n=r-1;for(;a!==r&&i[a]<e;)++a;for(;n!==-1&&i[n]>t;)--n;if(++n,a!==0||n!==r){a>=n&&(n=Math.max(n,1),a=n-1);let s=this.getValueSize();this.times=i.slice(a,n),this.values=this.values.slice(a*s,n*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Be("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(Be("KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let s=0;s!==a;s++){let o=i[s];if(typeof o=="number"&&isNaN(o)){Be("KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(n!==null&&n>o){Be("KeyframeTrack: Out of order keys.",this,s,o,n),e=!1;break}n=o}if(r!==void 0&&pf(r))for(let s=0,o=r.length;s!==o;++s){let l=r[s];if(isNaN(l)){Be("KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===fo,a=e.length-1,n=1;for(let s=1;s<a;++s){let o=!1,l=e[s],h=e[s+1];if(l!==h&&(s!==1||l!==e[0]))if(r)o=!0;else{let c=s*i,d=c-i,u=c+i;for(let p=0;p!==i;++p){let v=t[c+p];if(v!==t[d+p]||v!==t[u+p]){o=!0;break}}}if(o){if(s!==n){e[n]=e[s];let c=s*i,d=n*i;for(let u=0;u!==i;++u)t[d+u]=t[c+u]}++n}}if(a>0){e[n]=e[a];for(let s=a*i,o=n*i,l=0;l!==i;++l)t[o+l]=t[s+l];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,ss(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function wc(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]+=t}function Ac(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]*=t}Yi.prototype.ValueTypeName="";Yi.prototype.TimeBufferType=Float32Array;Yi.prototype.ValueBufferType=Float32Array;Yi.prototype.DefaultInterpolation=Al;var un=class extends Yi{constructor(e,t,i){super(e,t,i)}};un.prototype.ValueTypeName="bool";un.prototype.ValueBufferType=Array;un.prototype.DefaultInterpolation=bs;un.prototype.InterpolantFactoryMethodLinear=void 0;un.prototype.InterpolantFactoryMethodSmooth=void 0;var nm=class extends Yi{constructor(e,t,i,r){super(e,t,i,r)}};nm.prototype.ValueTypeName="color";var sm=class extends Yi{constructor(e,t,i,r){super(e,t,i,r)}};sm.prototype.ValueTypeName="number";var om=class extends cn{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=(i-t)/(r-t),l=e*s;for(let h=l+s;l!==h;l+=4)li.slerpFlat(a,0,n,l-s,n,l,o);return a}},qu=class extends Yi{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new om(this.times,this.values,this.getValueSize(),e)}};qu.prototype.ValueTypeName="quaternion";qu.prototype.InterpolantFactoryMethodSmooth=void 0;var dn=class extends Yi{constructor(e,t,i){super(e,t,i)}};dn.prototype.ValueTypeName="string";dn.prototype.ValueBufferType=Array;dn.prototype.DefaultInterpolation=bs;dn.prototype.InterpolantFactoryMethodLinear=void 0;dn.prototype.InterpolantFactoryMethodSmooth=void 0;var lm=class extends Yi{constructor(e,t,i,r){super(e,t,i,r)}};lm.prototype.ValueTypeName="vector";var hm=class{constructor(e,t,i){let r=this,a=!1,n=0,s=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){s++,a===!1&&r.onStart!==void 0&&r.onStart(h,n,s),a=!0},this.itemEnd=function(h){n++,r.onProgress!==void 0&&r.onProgress(h,n,s),n===s&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,c){return l.push(h,c),this},this.removeHandler=function(h){let c=l.indexOf(h);return c!==-1&&l.splice(c,2),this},this.getHandler=function(h){for(let c=0,d=l.length;c<d;c+=2){let u=l[c],p=l[c+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},cm=new hm,um=class{constructor(e){this.manager=e!==void 0?e:cm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};um.DEFAULT_MATERIAL_NAME="__DEFAULT";var os=new K,ls=new li,Gi=new K,$u=class extends $i{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=Ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(os,ls,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(os,ls,Gi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(os,ls,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(os,ls,Gi.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Tr=new K,Rc=new Qe,Cc=new Qe,mi=class extends $u{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Rl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(go*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Rl*2*Math.atan(Math.tan(go*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Tr.x,Tr.y).multiplyScalar(-e/Tr.z),Tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Tr.x,Tr.y).multiplyScalar(-e/Tr.z)}getViewSize(e,t){return this.getViewBounds(e,Rc,Cc),t.subVectors(Cc,Rc)}setViewOffset(e,t,i,r,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(go*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,n=this.view;if(this.view!==null&&this.view.enabled){let o=n.fullWidth,l=n.fullHeight;a+=n.offsetX*r/o,t-=n.offsetY*i/l,r*=n.width/o,i*=n.height/l}let s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},dm=class extends $u{constructor(e=-1,t=1,i=1,r=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,n=i+e,s=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,s-=h*this.view.offsetY,o=s-h*this.view.height}this.projectionMatrix.makeOrthographic(a,n,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ga=-90,va=1,Wl=class extends $i{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new mi(ga,va,e,t);r.layers=this.layers,this.add(r);let a=new mi(ga,va,e,t);a.layers=this.layers,this.add(a);let n=new mi(ga,va,e,t);n.layers=this.layers,this.add(n);let s=new mi(ga,va,e,t);s.layers=this.layers,this.add(s);let o=new mi(ga,va,e,t);o.layers=this.layers,this.add(o);let l=new mi(ga,va,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,n,s,o]=t;for(let l of t)this.remove(l);if(e===Ii)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Es)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,s,o,l,h]=this.children,c=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(i,2,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,3,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,4,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(c,d,u),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},pm=class extends mi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},jl="\\[\\]\\.:\\/",fm=new RegExp("["+jl+"]","g"),Xl="[^"+jl+"]",mm="[^"+jl.replace("\\.","")+"]",gm=/((?:WC+[\/:])*)/.source.replace("WC",Xl),vm=/(WCOD+)?/.source.replace("WCOD",mm),_m=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xl),Mm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xl),xm=new RegExp("^"+gm+vm+_m+Mm+"$"),Sm=["material","materials","bones","map"],hs=["__proto__","constructor","prototype"],ym=class{constructor(e,t,i){let r=i||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Tt=class xa{constructor(t,i,r){this.path=i,this.parsedPath=r||xa.parseTrackName(i),this.node=xa.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new xa.Composite(t,i,r):new xa(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(fm,"")}static parseTrackName(t){let i=xm.exec(t);if(i===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=r.nodeName.substring(a+1);Sm.indexOf(n)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=n)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(n){for(let s=0;s<n.length;s++){let o=n[s];if(o.name===i||o.uuid===i)return o;let l=r(o.children);if(l)return l}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)t[i++]=r[a]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,n=i.propertyIndex;if(t||(t=xa.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(hs.includes(r)||hs.includes(i.objectIndex)||hs.includes(a)||hs.includes(n)){Be("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(r){let h=i.objectIndex;switch(r){case"materials":if(!t.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Be("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Be("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Be("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){Be("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(h!==void 0){if(t[h]===void 0){Be("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let s=t[a];if(s===void 0){let h=i.nodeName;Be("PropertyBinding: Trying to update property for track: "+h+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}if(s[n]===void 0){Be("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=ym;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cM=new Float32Array(1),bm=class{constructor(t,i,r,a){this.elements=[1,0,0,1],t!==void 0&&this.set(t,i,r,a)}identity(){return this.set(1,0,0,1),this}fromArray(t,i=0){for(let r=0;r<4;r++)this.elements[r]=t[r+i];return this}set(t,i,r,a){let n=this.elements;return n[0]=t,n[2]=i,n[1]=r,n[3]=a,this}};bm.prototype.isMatrix2=!0;function Pc(e,t,i,r){let a=Tm(r);switch(i){case fu:return e*t;case Il:return e*t/a.components*a.byteLength;case Ol:return e*t/a.components*a.byteLength;case Yr:return e*t*2/a.components*a.byteLength;case kl:return e*t*2/a.components*a.byteLength;case mu:return e*t*3/a.components*a.byteLength;case Wi:return e*t*4/a.components*a.byteLength;case Fl:return e*t*4/a.components*a.byteLength;case ms:case gs:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case vs:case _s:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Zo:case el:return Math.max(e,16)*Math.max(t,8)/4;case Jo:case Qo:return Math.max(e,8)*Math.max(t,8)/2;case tl:case il:case al:case nl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case rl:case Ss:case sl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ol:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ll:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case hl:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case cl:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ul:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case dl:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case pl:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case fl:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ml:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case gl:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case vl:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case _l:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ml:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case xl:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Sl:case yl:case bl:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Tl:case El:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ys:case wl:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function Tm(e){switch(e){case bi:case cu:return{byteLength:1,components:1};case nn:case uu:case qi:return{byteLength:2,components:1};case Nl:case Ul:return{byteLength:2,components:4};case Xi:case Dl:case Ti:return{byteLength:4,components:1};case du:case pu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Yu(){let e=null,t=!1,i=null,r=null;function a(n,s){r=e.requestAnimationFrame(a),i(n,s)}return{start:function(){t!==!0&&i!==null&&e!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(n){i=n},setContext:function(n){e=n}}}function Em(e){let t=new WeakMap;function i(l,h){let c=l.array,d=l.usage,u=c.byteLength,p=e.createBuffer();e.bindBuffer(h,p),e.bufferData(h,c,d),l.onUploadCallback();let v;if(c instanceof Float32Array)v=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)v=e.HALF_FLOAT;else if(c instanceof Uint16Array)v=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)v=e.SHORT;else if(c instanceof Uint32Array)v=e.UNSIGNED_INT;else if(c instanceof Int32Array)v=e.INT;else if(c instanceof Int8Array)v=e.BYTE;else if(c instanceof Uint8Array)v=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)v=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:v,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:u}}function r(l,h,c){let d=h.array,u=h.updateRanges;if(e.bindBuffer(c,l),u.length===0)e.bufferSubData(c,0,d);else{u.sort(a);let p=0;for(let v=1;v<u.length;v++){let _=u[p],f=u[v];f.start<=_.start+_.count+1?_.count=Math.max(_.count,f.start+f.count-_.start):(++p,u[p]=f)}u.length=p+1;for(let v=0,_=u.length;v<_;v++){let f=u[v];e.bufferSubData(c,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count)}h.clearUpdateRanges()}h.onUploadCallback()}function a(l,h){return l.start-h.start}function n(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(e.deleteBuffer(h.buffer),t.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,i(l,h));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(c.buffer,l,h),c.version=l.version}}return{get:n,remove:s,update:o}}var wm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Am=`#ifdef USE_ALPHAHASH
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
#endif`,Rm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dm=`#ifdef USE_AOMAP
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
#endif`,Nm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Um=`#ifdef USE_BATCHING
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
#endif`,Im=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Om=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,km=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bm=`#ifdef USE_IRIDESCENCE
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
#endif`,zm=`#ifdef USE_BUMPMAP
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
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ym=`#define PI 3.141592653589793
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
} // validated`,Km=`vec3 transformedNormal = objectNormal;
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
#endif`,Jm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,eg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ig=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rg=`#ifdef USE_ENVMAP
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
#endif`,ag=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ng=`#ifdef USE_ENVMAP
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
#endif`,sg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,og=`#ifdef USE_ENVMAP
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
#endif`,lg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ug=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dg=`#ifdef USE_GRADIENTMAP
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
}`,pg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,vg=`#ifdef USE_ANISOTROPY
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
#endif`,_g=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yg=`PhysicalMaterial material;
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
#endif`,bg=`uniform sampler2D dfgLUT;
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
}`,Tg=`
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
#endif`,Eg=`#if defined( RE_IndirectDiffuse )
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
#endif`,wg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ag=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Rg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ng=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ug=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ig=`#if defined( USE_POINTS_UV )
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
#endif`,Og=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bg=`#if defined( USE_MORPHCOLORS )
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
#endif`,zg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gg=`#ifdef USE_MORPHTARGETS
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
#endif`,Hg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$g=`#ifdef USE_NORMALMAP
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
#endif`,Yg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,e0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,t0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,i0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,r0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,a0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,n0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,s0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,o0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,c0=`float getShadowMask() {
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
}`,u0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,d0=`#ifdef USE_SKINNING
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
#endif`,p0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,f0=`#ifdef USE_SKINNING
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
#endif`,m0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,g0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,v0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,M0=`#ifdef USE_TRANSMISSION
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
#endif`,x0=`#ifdef USE_TRANSMISSION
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
#endif`,S0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,E0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,w0=`uniform sampler2D t2D;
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
}`,A0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R0=`uniform float backgroundBlurriness;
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
}`,C0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L0=`#include <common>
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
}`,D0=`#if DEPTH_PACKING == 3200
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
}`,N0=`#define DISTANCE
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
}`,U0=`#define DISTANCE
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
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,O0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k0=`uniform float scale;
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
}`,F0=`uniform vec3 diffuse;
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
}`,B0=`#include <common>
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
}`,z0=`uniform vec3 diffuse;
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
}`,G0=`#define LAMBERT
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
}`,H0=`#define LAMBERT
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
}`,V0=`#define MATCAP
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
}`,W0=`#define MATCAP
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
}`,j0=`#define NORMAL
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
}`,X0=`#define NORMAL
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
}`,q0=`#define PHONG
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
}`,$0=`#define PHONG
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
}`,Y0=`#define STANDARD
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
}`,K0=`#define STANDARD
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
}`,J0=`#define TOON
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
}`,Z0=`#define TOON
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
}`,Q0=`uniform float size;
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
}`,ev=`uniform vec3 diffuse;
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
}`,tv=`#include <common>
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
}`,iv=`uniform vec3 color;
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
}`,rv=`uniform float rotation;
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
}`,av=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:wm,alphahash_pars_fragment:Am,alphamap_fragment:Rm,alphamap_pars_fragment:Cm,alphatest_fragment:Pm,alphatest_pars_fragment:Lm,aomap_fragment:Dm,aomap_pars_fragment:Nm,batching_pars_vertex:Um,batching_vertex:Im,begin_vertex:Om,beginnormal_vertex:km,bsdfs:Fm,iridescence_fragment:Bm,bumpmap_pars_fragment:zm,clipping_planes_fragment:Gm,clipping_planes_pars_fragment:Hm,clipping_planes_pars_vertex:Vm,clipping_planes_vertex:Wm,color_fragment:jm,color_pars_fragment:Xm,color_pars_vertex:qm,color_vertex:$m,common:Ym,defaultnormal_vertex:Km,displacementmap_pars_vertex:Jm,displacementmap_vertex:Zm,emissivemap_fragment:Qm,emissivemap_pars_fragment:eg,colorspace_fragment:tg,colorspace_pars_fragment:ig,envmap_fragment:rg,envmap_common_pars_fragment:ag,envmap_pars_fragment:ng,envmap_pars_vertex:sg,envmap_physical_pars_fragment:vg,envmap_vertex:og,fog_vertex:lg,fog_pars_vertex:hg,fog_fragment:cg,fog_pars_fragment:ug,gradientmap_pars_fragment:dg,lightmap_pars_fragment:pg,lights_lambert_fragment:fg,lights_lambert_pars_fragment:mg,lights_pars_begin:gg,lights_toon_fragment:_g,lights_toon_pars_fragment:Mg,lights_phong_fragment:xg,lights_phong_pars_fragment:Sg,lights_physical_fragment:yg,lights_physical_pars_fragment:bg,lights_fragment_begin:Tg,lights_fragment_maps:Eg,lights_fragment_end:wg,lightprobes_pars_fragment:Ag,logdepthbuf_fragment:Rg,logdepthbuf_pars_fragment:Cg,logdepthbuf_pars_vertex:Pg,logdepthbuf_vertex:Lg,map_fragment:Dg,map_pars_fragment:Ng,map_particle_fragment:Ug,map_particle_pars_fragment:Ig,metalnessmap_fragment:Og,metalnessmap_pars_fragment:kg,morphinstance_vertex:Fg,morphcolor_vertex:Bg,morphnormal_vertex:zg,morphtarget_pars_vertex:Gg,morphtarget_vertex:Hg,normal_fragment_begin:Vg,normal_fragment_maps:Wg,normal_pars_fragment:jg,normal_pars_vertex:Xg,normal_vertex:qg,normalmap_pars_fragment:$g,clearcoat_normal_fragment_begin:Yg,clearcoat_normal_fragment_maps:Kg,clearcoat_pars_fragment:Jg,iridescence_pars_fragment:Zg,opaque_fragment:Qg,packing:e0,premultiplied_alpha_fragment:t0,project_vertex:i0,dithering_fragment:r0,dithering_pars_fragment:a0,roughnessmap_fragment:n0,roughnessmap_pars_fragment:s0,shadowmap_pars_fragment:o0,shadowmap_pars_vertex:l0,shadowmap_vertex:h0,shadowmask_pars_fragment:c0,skinbase_vertex:u0,skinning_pars_vertex:d0,skinning_vertex:p0,skinnormal_vertex:f0,specularmap_fragment:m0,specularmap_pars_fragment:g0,tonemapping_fragment:v0,tonemapping_pars_fragment:_0,transmission_fragment:M0,transmission_pars_fragment:x0,uv_pars_fragment:S0,uv_pars_vertex:y0,uv_vertex:b0,worldpos_vertex:T0,background_vert:E0,background_frag:w0,backgroundCube_vert:A0,backgroundCube_frag:R0,cube_vert:C0,cube_frag:P0,depth_vert:L0,depth_frag:D0,distance_vert:N0,distance_frag:U0,equirect_vert:I0,equirect_frag:O0,linedashed_vert:k0,linedashed_frag:F0,meshbasic_vert:B0,meshbasic_frag:z0,meshlambert_vert:G0,meshlambert_frag:H0,meshmatcap_vert:V0,meshmatcap_frag:W0,meshnormal_vert:j0,meshnormal_frag:X0,meshphong_vert:q0,meshphong_frag:$0,meshphysical_vert:Y0,meshphysical_frag:K0,meshtoon_vert:J0,meshtoon_frag:Z0,points_vert:Q0,points_frag:ev,shadow_vert:tv,shadow_frag:iv,sprite_vert:rv,sprite_frag:av},ql=class extends ji{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Fu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Hl(5,5,5),a=new Ut({name:"CubemapFromEquirect",uniforms:Ca(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Zt,blending:ya});a.uniforms.tEquirect.value=t;let n=new Bt(r,a),s=t.minFilter;return t.minFilter===Ta&&(t.minFilter=Jt),new Wl(1,10,this).update(e,n),t.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,i,r);e.setRenderTarget(a)}},Ku=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Wl(1,10,null),this._boxMesh=new Bt(new Hl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Ar||e.mapping===$r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dc(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Lc(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,a=this._cubeCamera;r.material=i,a.renderTarget=e,a.activeMipmapLevel=t;let n=e.width>>t;e.viewport.set(0,0,n,n),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Rs(e,t,i){return new ql(e,{minFilter:Ta,generateMipmaps:t,type:qi,colorSpace:wa,depthBuffer:i})}function Da(e,t,i){return new Ut({name:e,uniforms:t,vertexShader:$e.cube_vert,fragmentShader:i,side:Zt,blending:ya,depthTest:!1,depthWrite:!1})}function Lc(e){return Da(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Dc(e){return Da(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var nv=256,Nc=256,sv=512,ov=class{constructor(e){this._cubeMapGenerator=new Ku(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,a=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,n=Math.min(Math.max(Cl(6/a),16),nv),s=Math.min(2*n,Nc),o=2/s,l=2/n,h=Math.max(Math.sqrt(Math.max(a*a-l*l/3-o*o/6,0)),.25*l);i!==null&&i.width!==n&&(i.dispose(),i=null),i===null&&(i=Rs(n,!1,!1),i.texture.minFilter=Jt);let c=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=lv());let d=this._blurMaterial.uniforms;return d.envMap.value=c.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(c.width/s),d.sourceSize.value=s,d.radius.value=n>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Ar||e.mapping===$r?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Cl(i),Nc),sv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Rs(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function lv(){return Da("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var _e={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new Qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},Vi={basic:{uniforms:ri([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:ri([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Ue(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:ri([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:ri([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:ri([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Ue(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:ri([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:ri([_e.points,_e.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:ri([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:ri([_e.common,_e.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:ri([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:ri([_e.sprite,_e.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:ri([_e.common,_e.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:ri([_e.lights,_e.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};Vi.physical={uniforms:ri([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new He},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var cs={r:0,b:0,g:0},hv=new ut,Ju=new He;Ju.set(-1,0,0,0,1,0,0,0,1);function cv(e,t,i,r,a,n){let s=new Ue(0),o=a===!0?0:1,l,h,c=null,d=0,u=null,p=new WeakMap,v=null;function _(b){let T=b.isScene===!0?b.background:null;if(T&&T.isTexture){let g=T.mapping;(g===Ar||g===$r||g===ps||g===fs)&&b.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=f(b):T=t.get(T)}return T}function f(b){let T=b.background,g=p.get(b);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},p.set(b,g));let S=b.backgroundBlurriness;if(g.texture!==T||g.version!==T.pmremVersion||g.blurriness!==S){let U=T.image;if(!(U&&(T.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;v===null&&(v=new ov(e)),g.renderTarget=v.fromTexture(T,S,g.renderTarget),g.texture!==T&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),T.addEventListener("dispose",g.onTextureDispose),g.texture=T),g.version=T.pmremVersion,g.blurriness=S}return g.renderTarget.texture}function m(b){let T=!1,g=_(b);g===null?L(s,o):g&&g.isColor&&(L(g,1),T=!0);let S=e.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,n):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,n),(e.autoClear||T)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function w(b,T){let g=_(T);g&&g.isCubeTexture?(h===void 0&&(h=new Bt(new Hl(1,1,1),new Ut({name:"BackgroundCubeMaterial",uniforms:Ca(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,U,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),h.material.uniforms.envMap.value=g,h.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(hv.makeRotationFromEuler(T.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Ju),h.material.toneMapped=Ze.getTransfer(g.colorSpace)!==st,(c!==g||d!==g.version||u!==e.toneMapping)&&(h.material.needsUpdate=!0,c=g,d=g.version,u=e.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Bt(new La(2,2),new Ut({name:"BackgroundMaterial",uniforms:Ca(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:qr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Ze.getTransfer(g.colorSpace)!==st,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(c!==g||d!==g.version||u!==e.toneMapping)&&(l.material.needsUpdate=!0,c=g,d=g.version,u=e.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function L(b,T){b.getRGB(cs,ju(e)),i.buffers.color.setClear(cs.r,cs.g,cs.b,T,n)}function R(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return s},setClearColor:function(b,T=1){s.set(b),o=T,L(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,L(s,o)},render:m,addToRenderList:w,dispose:R}}function uv(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},a=u(null),n=a,s=!1;function o(A,N,O,G,W){let E=!1,D=d(A,G,O,N);n!==D&&(n=D,h(n.object)),E=p(A,G,O,W),E&&v(A,G,O,W),W!==null&&t.update(W,e.ELEMENT_ARRAY_BUFFER),(E||s)&&(s=!1,R(A,N,O,G),W!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return e.createVertexArray()}function h(A){return e.bindVertexArray(A)}function c(A){return e.deleteVertexArray(A)}function d(A,N,O,G){let W=G.wireframe===!0,E=r[N.id];E===void 0&&(E={},r[N.id]=E);let D=A.isInstancedMesh===!0?A.id:0,F=E[D];F===void 0&&(F={},E[D]=F);let z=F[O.id];z===void 0&&(z={},F[O.id]=z);let X=z[W];return X===void 0&&(X=u(l()),z[W]=X),X}function u(A){let N=[],O=[],G=[];for(let W=0;W<i;W++)N[W]=0,O[W]=0,G[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:O,attributeDivisors:G,object:A,attributes:{},index:null}}function p(A,N,O,G){let W=n.attributes,E=N.attributes,D=0,F=O.getAttributes();for(let z in F)if(F[z].location>=0){let X=W[z],ae=E[z];if(ae===void 0&&(z==="instanceMatrix"&&A.instanceMatrix&&(ae=A.instanceMatrix),z==="instanceColor"&&A.instanceColor&&(ae=A.instanceColor)),X===void 0||X.attribute!==ae||ae&&X.data!==ae.data)return!0;D++}return n.attributesNum!==D||n.index!==G}function v(A,N,O,G){let W={},E=N.attributes,D=0,F=O.getAttributes();for(let z in F)if(F[z].location>=0){let X=E[z];X===void 0&&(z==="instanceMatrix"&&A.instanceMatrix&&(X=A.instanceMatrix),z==="instanceColor"&&A.instanceColor&&(X=A.instanceColor));let ae={};ae.attribute=X,X&&X.data&&(ae.data=X.data),W[z]=ae,D++}n.attributes=W,n.attributesNum=D,n.index=G}function _(){let A=n.newAttributes;for(let N=0,O=A.length;N<O;N++)A[N]=0}function f(A){m(A,0)}function m(A,N){let O=n.newAttributes,G=n.enabledAttributes,W=n.attributeDivisors;O[A]=1,G[A]===0&&(e.enableVertexAttribArray(A),G[A]=1),W[A]!==N&&(e.vertexAttribDivisor(A,N),W[A]=N)}function w(){let A=n.newAttributes,N=n.enabledAttributes;for(let O=0,G=N.length;O<G;O++)N[O]!==A[O]&&(e.disableVertexAttribArray(O),N[O]=0)}function L(A,N,O,G,W,E,D){D===!0?e.vertexAttribIPointer(A,N,O,W,E):e.vertexAttribPointer(A,N,O,G,W,E)}function R(A,N,O,G){_();let W=G.attributes,E=O.getAttributes(),D=N.defaultAttributeValues;for(let F in E){let z=E[F];if(z.location>=0){let X=W[F];if(X===void 0&&(F==="instanceMatrix"&&A.instanceMatrix&&(X=A.instanceMatrix),F==="instanceColor"&&A.instanceColor&&(X=A.instanceColor)),X!==void 0){let ae=X.normalized,he=X.itemSize,Z=t.get(X);if(Z===void 0)continue;let ee=Z.buffer,fe=Z.type,Ee=Z.bytesPerElement,ye=fe===e.INT||fe===e.UNSIGNED_INT||X.gpuType===Dl;if(X.isInterleavedBufferAttribute){let oe=X.data,Oe=oe.isInterleavedBuffer===!0?oe.stride:oe.itemSize,We=X.offset;if(oe.isInstancedInterleavedBuffer||oe.isInstancedBufferAttribute){for(let Ae=0;Ae<z.locationSize;Ae++)m(z.location+Ae,oe.meshPerAttribute);A.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Ae=0;Ae<z.locationSize;Ae++)f(z.location+Ae);e.bindBuffer(e.ARRAY_BUFFER,ee);for(let Ae=0;Ae<z.locationSize;Ae++)L(z.location+Ae,he/z.locationSize,fe,ae,Oe*Ee,(We+he/z.locationSize*Ae)*Ee,ye)}else{if(X.isInstancedBufferAttribute){for(let oe=0;oe<z.locationSize;oe++)m(z.location+oe,X.meshPerAttribute);A.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let oe=0;oe<z.locationSize;oe++)f(z.location+oe);e.bindBuffer(e.ARRAY_BUFFER,ee);for(let oe=0;oe<z.locationSize;oe++)L(z.location+oe,he/z.locationSize,fe,ae,he*Ee,he/z.locationSize*oe*Ee,ye)}}else if(D!==void 0){let ae=D[F];if(ae!==void 0)switch(ae.length){case 2:e.vertexAttrib2fv(z.location,ae);break;case 3:e.vertexAttrib3fv(z.location,ae);break;case 4:e.vertexAttrib4fv(z.location,ae);break;default:e.vertexAttrib1fv(z.location,ae)}}}}w()}function b(){U();for(let A in r){let N=r[A];for(let O in N){let G=N[O];for(let W in G){let E=G[W];for(let D in E)c(E[D].object),delete E[D];delete G[W]}}delete r[A]}}function T(A){if(r[A.id]===void 0)return;let N=r[A.id];for(let O in N){let G=N[O];for(let W in G){let E=G[W];for(let D in E)c(E[D].object),delete E[D];delete G[W]}}delete r[A.id]}function g(A){for(let N in r){let O=r[N];for(let G in O){let W=O[G];if(W[A.id]===void 0)continue;let E=W[A.id];for(let D in E)c(E[D].object),delete E[D];delete W[A.id]}}}function S(A){for(let N in r){let O=r[N],G=A.isInstancedMesh===!0?A.id:0,W=O[G];if(W!==void 0){for(let E in W){let D=W[E];for(let F in D)c(D[F].object),delete D[F];delete W[E]}delete O[G],Object.keys(O).length===0&&delete r[N]}}}function U(){I(),s=!0,n!==a&&(n=a,h(n.object))}function I(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:U,resetDefaultState:I,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:f,disableUnusedAttributes:w}}function dv(e,t,i){let r;function a(l){r=l}function n(l,h){e.drawArrays(r,l,h),i.update(h,r,1)}function s(l,h,c){c!==0&&(e.drawArraysInstanced(r,l,h,c),i.update(h,r,c))}function o(l,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,l,0,h,0,c);let d=0;for(let u=0;u<c;u++)d+=h[u];i.update(d,r,1)}this.setMode=a,this.render=n,this.renderInstances=s,this.renderMultiDraw=o}function pv(e,t,i,r){let a;function n(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(g){return!(g!==Wi&&r.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let S=g===qi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==bi&&g!==Ti&&!S&&r.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=i.precision!==void 0?i.precision:"highp",c=l(h);c!==h&&(Ge("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let d=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.logarithmicDepthBuffer===!0&&d===!1;i.reversedDepthBuffer===!0&&d===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&d===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_TEXTURE_SIZE),f=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),w=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),L=e.getParameter(e.MAX_VARYING_VECTORS),R=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),b=e.getParameter(e.MAX_SAMPLES),T=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:w,maxVaryings:L,maxFragmentUniforms:R,maxSamples:b,samples:T}}function fv(e){let t=this,i=null,r=0,a=!1,n=!1,s=new Er,o=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||r!==0||a;return a=u,r=d.length,p},this.beginShadows=function(){n=!0,c(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(d,u){i=c(d,u,0)},this.setState=function(d,u,p){let v=d.clippingPlanes,_=d.clipIntersection,f=d.clipShadows,m=e.get(d);if(!a||v===null||v.length===0||n&&!f)n?c(null):h();else{let w=n?0:r,L=w*4,R=m.clippingState||null;l.value=R,R=c(v,u,L,p);for(let b=0;b!==L;++b)R[b]=i[b];m.clippingState=R,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function h(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function c(d,u,p,v){let _=d!==null?d.length:0,f=null;if(_!==0){if(f=l.value,v!==!0||f===null){let m=p+_*4,w=u.matrixWorldInverse;o.getNormalMatrix(w),(f===null||f.length<m)&&(f=new Float32Array(m));for(let L=0,R=p;L!==_;++L,R+=4)s.copy(d[L]).applyMatrix4(w,o),s.normal.toArray(f,R),f[R+3]=s.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,f}}var Uc=256,mv=3,gv=20,Zu=256,Qu=16,vv=3,_v=new K,Mv=new Ue,Ic=class ed{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ku(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,r=.1,a=100,n={}){let{size:s=256,position:o=_v}=n,l=this._renderer;this._setSize(s);let h=this._allocateTarget(),c=this._getSourceTarget(!0);i>0&&(c.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,v=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Mv));let f=new Wl(r,a,c);return f.position.copy(o),f.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=v,t.background=_,i>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,i)),this._applyPMREM(h),h}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(Uc,Cl(t))}_fromTexture(t,i){t.mapping===Ar||t.mapping===$r?this._setSize(t.image.length===0?Uc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let r=i||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(r),r}_allocateTarget(){let t=this._cubeSize,i=Rs(t,!1,!1),r=Math.log2(t)-mv;for(let a=0;a<=r;a++)i.texture.mipmaps.push({width:t>>a,height:t>>a});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){let i=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==i||t&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=Rs(i,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=xv(),this._integrationMaterial=Sv());let i=this._cubeSize,r=t.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let n=this._integrationMaterial.uniforms;n.envMap.value=this._sourceTarget.texture,n.sourceLod.value=Math.log2(i/Qu);for(let s=0;s<=r;s++){let o=ed.lodToRoughness(s,r);if(s>r-vv)n.roughness.value=o,this._cubeMapGenerator.render(t,s,this._integrationMaterial);else{let l=o>0?Math.log2(i)+.5*Math.log2(6/(Zu*Math.pow(o,4)))+.5:0;a.roughness.value=o,a.lodBias.value=l,this._cubeMapGenerator.render(t,s,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=yv());let r=this._blurMaterial,a=r.uniforms,n=this._sourceTarget;a.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,a.envMap.value=n.texture,this._cubeMapGenerator.render(t,0,r),a.envMap.value=t.texture,this._cubeMapGenerator.render(n,0,r)}};function xv(){return Da("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zu}u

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
	`)}function Sv(){return Da("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qu}},`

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
	`)}function yv(){return Da("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gv}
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
	`)}function bv(e){let t=new WeakMap,i=new WeakMap,r=null;function a(u,p=!1){return u==null?null:p?s(u):n(u)}function n(u){if(u&&u.isTexture){let p=u.mapping;if(p===ps||p===fs)if(t.has(u)){let v=t.get(u).texture;return o(v,u.mapping)}else{let v=u.image;if(v&&v.height>0){let _=new ql(v.height);return _.fromEquirectangularTexture(e,u),t.set(u,_),u.addEventListener("dispose",h),o(_.texture,u.mapping)}else return null}}return u}function s(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,v=p===ps||p===fs,_=p===Ar||p===$r;if(v||_){let f=i.get(u),m=f!==void 0?f.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return r===null&&(r=new Ic(e)),f=v?r.fromEquirectangular(u,f):r.fromCubemap(u,f),f.texture.pmremVersion=u.pmremVersion,i.set(u,f),f.texture;if(f!==void 0)return f.texture;{let w=u.image;return v&&w&&w.height>0||_&&w&&l(w)?(r===null&&(r=new Ic(e)),f=v?r.fromEquirectangular(u):r.fromCubemap(u),f.texture.pmremVersion=u.pmremVersion,i.set(u,f),u.addEventListener("dispose",c),f.texture):null}}}return u}function o(u,p){return p===ps?u.mapping=Ar:p===fs&&(u.mapping=$r),u}function l(u){let p=0,v=6;for(let _=0;_<v;_++)u[_]!==void 0&&p++;return p===v}function h(u){let p=u.target;p.removeEventListener("dispose",h);let v=t.get(p);v!==void 0&&(t.delete(p),v.dispose())}function c(u){let p=u.target;p.removeEventListener("dispose",c);let v=i.get(p);v!==void 0&&(i.delete(p),v.dispose())}function d(){t=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:a,dispose:d}}function Tv(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let a=e.getExtension(r);return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&lr("WebGLRenderer: "+r+" extension not supported."),a}}}function Ev(e,t,i,r){let a={},n=new WeakMap,s=new FinalizationRegistry(v=>delete a[v]);function o(v){l(v.target)}function l(v){v.index!==null&&t.remove(v.index);for(let f in v.attributes)t.remove(v.attributes[f]);v.removeEventListener("dispose",o),delete a[v.id],s.unregister(v);let _=n.get(v);_&&(t.remove(_),n.delete(v)),r.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,i.memory.geometries--}function h(v,_){return a[_.id]!==void 0||(_.addEventListener("dispose",o),a[_.id]=new WeakRef(_),s.register(_,_.id,_),i.memory.geometries++),_}function c(v){let _=v.attributes;for(let f in _)t.update(_[f],e.ARRAY_BUFFER)}function d(v){let _=v.index,f=v.attributes.position,m=0;if(f===void 0)return;let w=_!==null?_.count:f.count-1,L=f.count>=65535?Du:Lu,R=new L(Math.ceil(w/3)*6,1),b=R.array;if(_!==null){let g=_.array;m=_.version;for(let S=0,U=0;S<w;S+=3){let I=g[S+0],A=g[S+1],N=g[S+2];b[U++]=I,b[U++]=A,b[U++]=A,b[U++]=N,b[U++]=N,b[U++]=I}}else{m=f.version;for(let g=0,S=0;g<w;g+=3){let U=g+0,I=g+1,A=g+2;b[S++]=U,b[S++]=I,b[S++]=I,b[S++]=A,b[S++]=A,b[S++]=U}}R.version=m;let T=n.get(v);T&&t.remove(T),n.set(v,R)}function u(v){let _=n.get(v);if(_){let f=v.index;f!==null&&_.version<f.version&&d(v)}else d(v);return n.get(v)}function p(){for(let v in a){let _=a[v].deref();_!==void 0&&l(_)}}return{get:h,update:c,getWireframeAttribute:u,dispose:p}}function wv(e,t,i){let r;function a(d){r=d}let n,s;function o(d){n=d.type,s=d.bytesPerElement}function l(d,u){e.drawElements(r,u,n,d*s),i.update(u,r,1)}function h(d,u,p){p!==0&&(e.drawElementsInstanced(r,u,n,d*s,p),i.update(u,r,p))}function c(d,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,u,0,n,d,0,p);let v=0;for(let _=0;_<p;_++)v+=u[_];i.update(v,r,1)}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function Av(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(n,s,o){switch(i.calls++,s){case e.TRIANGLES:i.triangles+=o*(n/3);break;case e.LINES:i.lines+=o*(n/2);break;case e.LINE_STRIP:i.lines+=o*(n-1);break;case e.LINE_LOOP:i.lines+=o*n;break;case e.POINTS:i.points+=o*n;break;default:Be("WebGLInfo: Unknown draw mode:",s);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:a,update:r}}function Rv(e,t,i){let r=new WeakMap,a=new wt;function n(s,o,l){let h=s.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0,u=r.get(o);if(u===void 0||u.count!==d){let p=function(){S.dispose(),r.delete(o),o.removeEventListener("dispose",p)};u!==void 0&&u.texture.dispose();let v=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,f=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],w=o.morphAttributes.normal||[],L=o.morphAttributes.color||[],R=0;v===!0&&(R=1),_===!0&&(R=2),f===!0&&(R=3);let b=o.attributes.position.count*R,T=1;b>t.maxTextureSize&&(T=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let g=new Float32Array(b*T*4*d),S=new Tu(g,b,T,d);S.type=Ti,S.needsUpdate=!0;let U=R*4;for(let I=0;I<d;I++){let A=m[I],N=w[I],O=L[I],G=b*T*4*I;for(let W=0;W<A.count;W++){let E=W*U;v===!0&&(a.fromBufferAttribute(A,W),g[G+E+0]=a.x,g[G+E+1]=a.y,g[G+E+2]=a.z,g[G+E+3]=0),_===!0&&(a.fromBufferAttribute(N,W),g[G+E+4]=a.x,g[G+E+5]=a.y,g[G+E+6]=a.z,g[G+E+7]=0),f===!0&&(a.fromBufferAttribute(O,W),g[G+E+8]=a.x,g[G+E+9]=a.y,g[G+E+10]=a.z,g[G+E+11]=O.itemSize===4?a.w:1)}}u={count:d,texture:S,size:new Qe(b,T)},r.set(o,u),o.addEventListener("dispose",p)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",s.morphTexture,i);else{let p=0;for(let _=0;_<h.length;_++)p+=h[_];let v=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",v),l.getUniforms().setValue(e,"morphTargetInfluences",h)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,i),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:n}}function Cv(e,t,i,r,a){let n=new WeakMap;function s(h){let c=a.render.frame,d=h.geometry,u=t.get(h,d);if(n.get(u)!==c&&(t.update(u),n.set(u,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),n.get(h)!==c&&(i.update(h.instanceMatrix,e.ARRAY_BUFFER),h.instanceColor!==null&&i.update(h.instanceColor,e.ARRAY_BUFFER),n.set(h,c))),h.isSkinnedMesh){let p=h.skeleton;n.get(p)!==c&&(p.update(),n.set(p,c))}return u}function o(){n=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),r.releaseStatesOfObject(c),i.remove(c.instanceMatrix),c.instanceColor!==null&&i.remove(c.instanceColor)}return{update:s,dispose:o}}var Pv={[iu]:"LINEAR_TONE_MAPPING",[ru]:"REINHARD_TONE_MAPPING",[au]:"CINEON_TONE_MAPPING",[nu]:"ACES_FILMIC_TONE_MAPPING",[ou]:"AGX_TONE_MAPPING",[lu]:"NEUTRAL_TONE_MAPPING",[su]:"CUSTOM_TONE_MAPPING"};function Lv(e,t,i,r,a,n){let s=new ji(t,i,{type:e,depthBuffer:a,stencilBuffer:n,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,c=new gi;c.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new gt([0,2,0,0,2,0],2));let d=new Kf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Bt(c,d),p=new dm(-1,1,1,-1,0,1),v=null,_=null,f=!1,m,w=null,L=[],R=!1,b=performance.now();this.setSize=function(T,g){s.setSize(T,g),o!==null&&o.setSize(T,g),l!==null&&l.setSize(T,g);for(let S=0;S<L.length;S++){let U=L[S];U.setSize&&U.setSize(T,g)}},this.setEffects=function(T){L=T,R=L.length>0&&L[0].isRenderPass===!0;let g=s.width,S=s.height;L.length>0&&o===null&&(o=new ji(g,S,{type:qi,depthBuffer:!1,stencilBuffer:!1}),l=new ji(g,S,{type:qi,depthBuffer:!1,stencilBuffer:!1}));let U=a===!0&&L.some(I=>I.needsDepthTexture===!0);U!==(s.depthTexture!==null)&&(U===!0&&h===null&&(h=new Ra(g,S),n===!0&&(h.format=sr,h.type=Ea)),s.dispose(),s.depthTexture=U?h:null,s.resolveDepthBuffer=U,s.storeMultisampledDepthBuffer=U);for(let I=0;I<L.length;I++){let A=L[I];A.setSize&&A.setSize(g,S),U&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(h)}},this.begin=function(T,g){if(f||T.toneMapping===hr&&L.length===0)return!1;if(w=g,g!==null){let S=g.width,U=g.height;(s.width!==S||s.height!==U)&&this.setSize(S,U)}return R===!1&&T.setRenderTarget(s),m=T.toneMapping,T.toneMapping=hr,!0},this.hasRenderPass=function(){return R},this.end=function(T){T.toneMapping=m,f=!0;let g=performance.now(),S=(g-b)/1e3;b=g;let U=s,I=o;for(let A=0;A<L.length;A++){let N=L[A];N.enabled!==!1&&(N.render(T,I,U,S),N.needsSwap!==!1&&(U=I,I=I===o?l:o))}if(v!==T.outputColorSpace||_!==T.toneMapping){v=T.outputColorSpace,_=T.toneMapping,d.defines={},Ze.getTransfer(v)===st&&(d.defines.SRGB_TRANSFER="");let A=Pv[_];A&&(d.defines[A]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=U.texture,T.setRenderTarget(w),T.render(u,p),w=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),c.dispose(),d.dispose()}}var td=new Oi,id=new Ra(1,1),rd=new Bu(1),ad=new Tu,nd=new Ef,sd=new Fu,Oc=[],kc=[],Fc=new Float32Array(16),Bc=new Float32Array(9),zc=new Float32Array(4);function Na(e,t,i){let r=e[0];if(r<=0||r>0)return e;let a=t*i,n=Oc[a];if(n===void 0&&(n=new Float32Array(a),Oc[a]=n),t!==0){r.toArray(n,0);for(let s=1,o=0;s!==t;++s)o+=i,e[s].toArray(n,o)}return n}function It(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function Ot(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function Ps(e,t){let i=kc[t];i===void 0&&(i=new Int32Array(t),kc[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function Dv(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function Nv(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(It(i,t))return;e.uniform2fv(this.addr,t),Ot(i,t)}}function Uv(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(It(i,t))return;e.uniform3fv(this.addr,t),Ot(i,t)}}function Iv(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(It(i,t))return;e.uniform4fv(this.addr,t),Ot(i,t)}}function Ov(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(It(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ot(i,t)}else{if(It(i,r))return;zc.set(r),e.uniformMatrix2fv(this.addr,!1,zc),Ot(i,r)}}function kv(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(It(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ot(i,t)}else{if(It(i,r))return;Bc.set(r),e.uniformMatrix3fv(this.addr,!1,Bc),Ot(i,r)}}function Fv(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(It(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ot(i,t)}else{if(It(i,r))return;Fc.set(r),e.uniformMatrix4fv(this.addr,!1,Fc),Ot(i,r)}}function Bv(e,t){let i=this.cache;t=Number(t),i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function zv(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(It(i,t))return;e.uniform2iv(this.addr,t),Ot(i,t)}}function Gv(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(It(i,t))return;e.uniform3iv(this.addr,t),Ot(i,t)}}function Hv(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(It(i,t))return;e.uniform4iv(this.addr,t),Ot(i,t)}}function Vv(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function Wv(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(It(i,t))return;e.uniform2uiv(this.addr,t),Ot(i,t)}}function jv(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(It(i,t))return;e.uniform3uiv(this.addr,t),Ot(i,t)}}function Xv(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(It(i,t))return;e.uniform4uiv(this.addr,t),Ot(i,t)}}function Ls(e){return e.version===0&&(e.compareFunction=_u,e.needsUpdate=!0),e}function qv(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_2D_SHADOW?n=Ls(id):n=td,i.setTexture2D(t||n,a)}function $v(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||nd,a)}function Yv(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_CUBE_SHADOW?n=Ls(rd):n=sd,i.setTextureCube(t||n,a)}function Kv(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||ad,a)}function Jv(e){switch(e){case 5126:return Dv;case 35664:return Nv;case 35665:return Uv;case 35666:return Iv;case 35674:return Ov;case 35675:return kv;case 35676:return Fv;case 5124:case 35670:return Bv;case 35667:case 35671:return zv;case 35668:case 35672:return Gv;case 35669:case 35673:return Hv;case 5125:return Vv;case 36294:return Wv;case 36295:return jv;case 36296:return Xv;case 35678:case 36198:case 36298:case 36306:case 35682:return qv;case 35679:case 36299:case 36307:return $v;case 35680:case 36300:case 36308:case 36293:return Yv;case 36289:case 36303:case 36311:case 36292:return Kv}}function Zv(e,t){e.uniform1fv(this.addr,t)}function Qv(e,t){let i=Na(t,this.size,2);e.uniform2fv(this.addr,i)}function e_(e,t){let i=Na(t,this.size,3);e.uniform3fv(this.addr,i)}function t_(e,t){let i=Na(t,this.size,4);e.uniform4fv(this.addr,i)}function i_(e,t){let i=Na(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function r_(e,t){let i=Na(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function a_(e,t){let i=Na(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function n_(e,t){e.uniform1iv(this.addr,t)}function s_(e,t){e.uniform2iv(this.addr,t)}function o_(e,t){e.uniform3iv(this.addr,t)}function l_(e,t){e.uniform4iv(this.addr,t)}function h_(e,t){e.uniform1uiv(this.addr,t)}function c_(e,t){e.uniform2uiv(this.addr,t)}function u_(e,t){e.uniform3uiv(this.addr,t)}function d_(e,t){e.uniform4uiv(this.addr,t)}function p_(e,t,i){let r=this.cache,a=t.length,n=Ps(i,a);It(r,n)||(e.uniform1iv(this.addr,n),Ot(r,n));let s;this.type===e.SAMPLER_2D_SHADOW?s=Ls(id):s=td;for(let o=0;o!==a;++o)i.setTexture2D(t[o]||s,n[o])}function f_(e,t,i){let r=this.cache,a=t.length,n=Ps(i,a);It(r,n)||(e.uniform1iv(this.addr,n),Ot(r,n));for(let s=0;s!==a;++s)i.setTexture3D(t[s]||nd,n[s])}function m_(e,t,i){let r=this.cache,a=t.length,n=Ps(i,a);It(r,n)||(e.uniform1iv(this.addr,n),Ot(r,n));let s;this.type===e.SAMPLER_CUBE_SHADOW?s=Ls(rd):s=sd;for(let o=0;o!==a;++o)i.setTextureCube(t[o]||s,n[o])}function g_(e,t,i){let r=this.cache,a=t.length,n=Ps(i,a);It(r,n)||(e.uniform1iv(this.addr,n),Ot(r,n));for(let s=0;s!==a;++s)i.setTexture2DArray(t[s]||ad,n[s])}function v_(e){switch(e){case 5126:return Zv;case 35664:return Qv;case 35665:return e_;case 35666:return t_;case 35674:return i_;case 35675:return r_;case 35676:return a_;case 5124:case 35670:return n_;case 35667:case 35671:return s_;case 35668:case 35672:return o_;case 35669:case 35673:return l_;case 5125:return h_;case 36294:return c_;case 36295:return u_;case 36296:return d_;case 35678:case 36198:case 36298:case 36306:case 35682:return p_;case 35679:case 36299:case 36307:return f_;case 35680:case 36300:case 36308:case 36293:return m_;case 36289:case 36303:case 36311:case 36292:return g_}}var __=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Jv(t.type)}},M_=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=v_(t.type)}},x_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,n=r.length;a!==n;++a){let s=r[a];s.setValue(e,t[s.id],i)}}},zo=/(\w+)(\])?(\[|\.)?/g;function Gc(e,t){e.seq.push(t),e.map[t.id]=t}function S_(e,t,i){let r=e.name,a=r.length;for(zo.lastIndex=0;;){let n=zo.exec(r),s=zo.lastIndex,o=n[1],l=n[2]==="]",h=n[3];if(l&&(o=o|0),h===void 0||h==="["&&s+2===a){Gc(i,h===void 0?new __(o,e,t):new M_(o,e,t));break}else{let c=i.map[o];c===void 0&&(c=new x_(o),Gc(i,c)),i=c}}}var xs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=e.getActiveUniform(t,n),o=e.getUniformLocation(t,s.name);S_(s,o,this)}let r=[],a=[];for(let n of this.seq)n.type===e.SAMPLER_2D_SHADOW||n.type===e.SAMPLER_CUBE_SHADOW||n.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(n):a.push(n);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,n=t.length;a!==n;++a){let s=t[a],o=i[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let n=e[r];n.id in t&&i.push(n)}return i}};function Hc(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}var y_=37297,b_=0;function T_(e,t){let i=e.split(`
`),r=[],a=Math.max(t-6,0),n=Math.min(t+6,i.length);for(let s=a;s<n;s++){let o=s+1;r.push(`${o===t?">":" "} ${o}: ${i[s]}`)}return r.join(`
`)}var Vc=new He;function E_(e){Ze._getMatrix(Vc,Ze.workingColorSpace,e);let t=`mat3( ${Vc.elements.map(i=>i.toFixed(4))} )`;switch(Ze.getTransfer(e)){case Ts:return[t,"LinearTransferOETF"];case st:return[t,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Wc(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(r&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let s=parseInt(n[1]);return i.toUpperCase()+`

`+a+`

`+T_(e.getShaderSource(t),s)}else return a}function w_(e,t){let i=E_(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var A_={[iu]:"Linear",[ru]:"Reinhard",[au]:"Cineon",[nu]:"ACESFilmic",[ou]:"AgX",[lu]:"Neutral",[su]:"Custom"};function R_(e,t){let i=A_[t];return i===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var us=new K;function C_(){Ze.getLuminanceCoefficients(us);let e=us.x.toFixed(4),t=us.y.toFixed(4),i=us.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function P_(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tn).join(`
`)}function L_(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function D_(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let n=e.getActiveAttrib(t,a),s=n.name,o=1;n.type===e.FLOAT_MAT2&&(o=2),n.type===e.FLOAT_MAT3&&(o=3),n.type===e.FLOAT_MAT4&&(o=4),i[s]={type:n.type,location:e.getAttribLocation(t,s),locationSize:o}}return i}function tn(e){return e!==""}function jc(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Xc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var N_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ll(e){return e.replace(N_,U_)}function U_(e,t){let i=$e[t];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ll(i)}var I_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qc(e){return e.replace(I_,O_)}function O_(e,t,i,r){let a="";for(let n=parseInt(t);n<parseInt(i);n++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function $c(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var k_={[ds]:"SHADOWMAP_TYPE_PCF",[en]:"SHADOWMAP_TYPE_VSM"};function F_(e){return k_[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var B_={[$r]:"ENVMAP_MODE_REFRACTION"};function z_(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":B_[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var G_={[tu]:"ENVMAP_BLENDING_MULTIPLY",[Zp]:"ENVMAP_BLENDING_MIX",[Qp]:"ENVMAP_BLENDING_ADD"};function H_(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":G_[e.combine]||"ENVMAP_BLENDING_NONE"}function V_(e,t,i,r){let a=e.getContext(),n=i.defines,s=i.vertexShader,o=i.fragmentShader,l=F_(i),h=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=z_(i),d=H_(i),u=P_(i),p=L_(n),v=a.createProgram(),_,f,m=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(_=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,p].filter(tn).join(`
`),_.length>0&&(_+=`
`),f=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,p].filter(tn).join(`
`),f.length>0&&(f+=`
`)):(_=[$c(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,p,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tn).join(`
`),f=[$c(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,p,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.envMap?"#define "+c:"",i.envMap?"#define "+d:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==hr?"#define TONE_MAPPING":"",i.toneMapping!==hr?$e.tonemapping_pars_fragment:"",i.toneMapping!==hr?R_("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,w_("linearToOutputTexel",i.outputColorSpace),C_(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(tn).join(`
`)),s=Ll(s),s=jc(s,i),s=Xc(s,i),o=Ll(o),o=jc(o,i),o=Xc(o,i),s=qc(s),o=qc(o),i.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,f=["#define varying in",i.glslVersion===Zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let w=m+_+s,L=m+f+o,R=Hc(a,a.VERTEX_SHADER,w),b=Hc(a,a.FRAGMENT_SHADER,L);a.attachShader(v,R),a.attachShader(v,b),i.index0AttributeName!==void 0?a.bindAttribLocation(v,0,i.index0AttributeName):i.hasPositionAttribute===!0&&a.bindAttribLocation(v,0,"position"),a.linkProgram(v);function T(I){if(e.debug.checkShaderErrors){let A=a.getProgramInfoLog(v)||"",N=a.getShaderInfoLog(R)||"",O=a.getShaderInfoLog(b)||"",G=A.trim(),W=N.trim(),E=O.trim(),D=!0,F=!0;if(a.getProgramParameter(v,a.LINK_STATUS)===!1)if(D=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,v,R,b);else{let z=Wc(a,R,"vertex"),X=Wc(a,b,"fragment");Be("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(v,a.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+G+`
`+z+`
`+X)}else G!==""?Ge("WebGLProgram: Program Info Log:",G):(W===""||E==="")&&(F=!1);F&&(I.diagnostics={runnable:D,programLog:G,vertexShader:{log:W,prefix:_},fragmentShader:{log:E,prefix:f}})}a.deleteShader(R),a.deleteShader(b),g=new xs(a,v),S=D_(a,v)}let g;this.getUniforms=function(){return g===void 0&&T(this),g};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let U=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=a.getProgramParameter(v,y_)),U},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(v),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=b_++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=b,this}var W_=0,j_=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new X_(e),t.set(e,i)),i}},X_=class{constructor(e){this.id=W_++,this.code=e,this.usedTimes=0}};function q_(e){return e===Yr||e===Ss||e===ys}function $_(e,t,i,r,a,n){let s=new Ru,o=new j_,l=new Set,h=[],c=new Map,d=r.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return l.add(g),g===0?"uv":`uv${g}`}function v(g,S,U,I,A,N){let O=I.fog,G=A.geometry,W=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?I.environment:null,E=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,D=t.get(g.envMap||W,E),F=u[g.type],z=r.precision;g.precision!==null&&(z=r.getMaxPrecision(g.precision),z!==g.precision&&Ge("WebGLProgram.getParameters:",g.precision,"not supported, using",z,"instead."));let X=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ae=X!==void 0?X.length:0,he=0;G.morphAttributes.position!==void 0&&(he=1),G.morphAttributes.normal!==void 0&&(he=2),G.morphAttributes.color!==void 0&&(he=3);let Z,ee,fe,Ee;if(F){let Se=Vi[F];Z=Se.vertexShader,ee=Se.fragmentShader}else{Z=g.vertexShader,ee=g.fragmentShader;let Se=o.getVertexShaderStage(g),et=o.getFragmentShaderStage(g);o.update(g,Se,et),fe=Se.id,Ee=et.id}let ye=e.getRenderTarget(),oe=e.state.buffers.depth.getReversed(),Oe=A.isInstancedMesh===!0,We=A.isBatchedMesh===!0,Ae=!!g.map,dt=!!g.matcap,Gt=!!D,mt=Gt&&D.isPMREMTexture===!0,Lt=!!g.aoMap,Ht=!!g.lightMap,wi=!!g.bumpMap&&g.wireframe===!1,Rt=!!g.normalMap,Vt=!!g.displacementMap,di=!!g.emissiveMap,ei=!!g.metalnessMap,Ai=!!g.roughnessMap,j=g.anisotropy>0,Ri=g.clearcoat>0,ot=g.diffuseRoughness>0,kt=g.dispersion>0,de=g.retroreflectivity>0,pt=g.iridescence>0,ke=g.sheen>0,Ve=g.transmission>0,jt=j&&!!g.anisotropyMap,P=Ri&&!!g.clearcoatMap,M=Ri&&!!g.clearcoatNormalMap,$=Ri&&!!g.clearcoatRoughnessMap,re=ot&&!!g.diffuseRoughnessMap,Q=pt&&!!g.iridescenceMap,me=pt&&!!g.iridescenceThicknessMap,pe=ke&&!!g.sheenColorMap,V=ke&&!!g.sheenRoughnessMap,ne=!!g.specularMap,xe=!!g.specularColorMap,Le=!!g.specularIntensityMap,k=Ve&&!!g.transmissionMap,se=Ve&&!!g.thicknessMap,te=!!g.gradientMap,ce=!!g.alphaMap,be=g.alphaTest>0,Me=!!g.alphaHash,ie=!!g.extensions,De=hr;g.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(De=e.toneMapping);let Ye=mt?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,Ne={shaderID:F,shaderType:g.type,shaderName:g.name,vertexShader:Z,fragmentShader:ee,defines:g.defines,customVertexShaderID:fe,customFragmentShaderID:Ee,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:z,batching:We,batchingColor:We&&A._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&A.instanceColor!==null,instancingMorph:Oe&&A.morphTexture!==null,outputColorSpace:ye===null?e.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:Ze.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ae,matcap:dt,envMap:Gt,envMapMode:Gt&&D.mapping,envMapPMREM:mt,envMapMaxLod:mt?Ye.length-1:null,envMapSize:mt?Ye[0].width:null,aoMap:Lt,lightMap:Ht,bumpMap:wi,normalMap:Rt,displacementMap:Vt,emissiveMap:di,normalMapObjectSpace:Rt&&g.normalMapType===rf,normalMapTangentSpace:Rt&&g.normalMapType===Jh,packedNormalMap:Rt&&g.normalMapType===Jh&&q_(g.normalMap.format),metalnessMap:ei,roughnessMap:Ai,anisotropy:j,anisotropyMap:jt,clearcoat:Ri,clearcoatMap:P,clearcoatNormalMap:M,clearcoatRoughnessMap:$,diffuseRoughness:ot,diffuseRoughnessMap:re,dispersion:kt,retroreflection:de,iridescence:pt,iridescenceMap:Q,iridescenceThicknessMap:me,sheen:ke,sheenColorMap:pe,sheenRoughnessMap:V,specularMap:ne,specularColorMap:xe,specularIntensityMap:Le,transmission:Ve,transmissionMap:k,thicknessMap:se,gradientMap:te,opaque:g.transparent===!1&&g.blending===rn&&g.alphaToCoverage===!1,alphaMap:ce,alphaTest:be,alphaHash:Me,combine:g.combine,mapUv:Ae&&p(g.map.channel),aoMapUv:Lt&&p(g.aoMap.channel),lightMapUv:Ht&&p(g.lightMap.channel),bumpMapUv:wi&&p(g.bumpMap.channel),normalMapUv:Rt&&p(g.normalMap.channel),displacementMapUv:Vt&&p(g.displacementMap.channel),emissiveMapUv:di&&p(g.emissiveMap.channel),metalnessMapUv:ei&&p(g.metalnessMap.channel),roughnessMapUv:Ai&&p(g.roughnessMap.channel),anisotropyMapUv:jt&&p(g.anisotropyMap.channel),clearcoatMapUv:P&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:M&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:me&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:V&&p(g.sheenRoughnessMap.channel),specularMapUv:ne&&p(g.specularMap.channel),specularColorMapUv:xe&&p(g.specularColorMap.channel),specularIntensityMapUv:Le&&p(g.specularIntensityMap.channel),transmissionMapUv:k&&p(g.transmissionMap.channel),thicknessMapUv:se&&p(g.thicknessMap.channel),alphaMapUv:ce&&p(g.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Rt||j),vertexNormals:!!G.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!G.attributes.uv&&(Ae||ce),fog:!!O,useFog:g.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||G.attributes.normal===void 0&&Rt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:oe,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:he,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Se=>Se.texture!==null).length,numClippingPlanes:n.numPlanes,numClipIntersection:n.numIntersection,dithering:g.dithering,shadowMapEnabled:e.shadowMap.enabled&&U.length>0,shadowMapType:e.shadowMap.type,toneMapping:De,decodeVideoTexture:Ae&&g.map.isVideoTexture===!0&&Ze.getTransfer(g.map.colorSpace)===st,decodeVideoTextureEmissive:di&&g.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(g.emissiveMap.colorSpace)===st,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===oi,flipSided:g.side===Zt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:ie&&g.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&g.extensions.multiDraw===!0||We)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ne.vertexUv1s=l.has(1),Ne.vertexUv2s=l.has(2),Ne.vertexUv3s=l.has(3),l.clear(),Ne}function _(g){let S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(let U in g.defines)S.push(U),S.push(g.defines[U]);return g.isRawShaderMaterial===!1&&(f(S,g),m(S,g)),S.push(g.customProgramCacheKey),S.join()}function f(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function m(g,S){s.disableAll(),S.instancing&&s.enable(0),S.instancingColor&&s.enable(1),S.instancingMorph&&s.enable(2),S.matcap&&s.enable(3),S.envMap&&s.enable(4),S.normalMapObjectSpace&&s.enable(5),S.normalMapTangentSpace&&s.enable(6),S.clearcoat&&s.enable(7),S.iridescence&&s.enable(8),S.alphaTest&&s.enable(9),S.vertexColors&&s.enable(10),S.vertexAlphas&&s.enable(11),S.vertexUv1s&&s.enable(12),S.vertexUv2s&&s.enable(13),S.vertexUv3s&&s.enable(14),S.vertexTangents&&s.enable(15),S.anisotropy&&s.enable(16),S.alphaHash&&s.enable(17),S.batching&&s.enable(18),S.dispersion&&s.enable(19),S.retroreflection&&s.enable(24),S.diffuseRoughness&&s.enable(25),S.batchingColor&&s.enable(20),S.gradientMap&&s.enable(21),S.packedNormalMap&&s.enable(22),S.vertexNormals&&s.enable(23),g.push(s.mask),s.disableAll(),S.fog&&s.enable(0),S.useFog&&s.enable(1),S.flatShading&&s.enable(2),S.logarithmicDepthBuffer&&s.enable(3),S.reversedDepthBuffer&&s.enable(4),S.skinning&&s.enable(5),S.morphTargets&&s.enable(6),S.morphNormals&&s.enable(7),S.morphColors&&s.enable(8),S.premultipliedAlpha&&s.enable(9),S.shadowMapEnabled&&s.enable(10),S.doubleSided&&s.enable(11),S.flipSided&&s.enable(12),S.useDepthPacking&&s.enable(13),S.dithering&&s.enable(14),S.transmission&&s.enable(15),S.sheen&&s.enable(16),S.opaque&&s.enable(17),S.pointsUvs&&s.enable(18),S.decodeVideoTexture&&s.enable(19),S.decodeVideoTextureEmissive&&s.enable(20),S.alphaToCoverage&&s.enable(21),S.numLightProbeGrids>0&&s.enable(22),S.hasPositionAttribute&&s.enable(23),g.push(s.mask)}function w(g){let S=u[g.type],U;if(S){let I=Vi[S];U=qf.clone(I.uniforms)}else U=g.uniforms;return U}function L(g,S){let U=c.get(S);return U!==void 0?++U.usedTimes:(U=new V_(e,S,g,a),h.push(U),c.set(S,U)),U}function R(g){if(--g.usedTimes===0){let S=h.indexOf(g);h[S]=h[h.length-1],h.pop(),c.delete(g.cacheKey),g.destroy()}}function b(g){o.remove(g)}function T(){o.dispose()}return{getParameters:v,getProgramCacheKey:_,getUniforms:w,acquireProgram:L,releaseProgram:R,releaseShaderCache:b,programs:h,dispose:T}}function Y_(){let e=new WeakMap;function t(s){return e.has(s)}function i(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function r(s){e.delete(s)}function a(s,o,l){e.get(s)[o]=l}function n(){e=new WeakMap}return{has:t,get:i,remove:r,update:a,dispose:n}}function K_(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function Yc(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Kc(){let e=[],t=0,i=[],r=[],a=[];function n(){t=0,i.length=0,r.length=0,a.length=0}function s(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,v,_,f,m){let w=e[t];return w===void 0?(w={id:u.id,object:u,geometry:p,material:v,materialVariant:s(u),groupOrder:_,renderOrder:u.renderOrder,z:f,group:m},e[t]=w):(w.id=u.id,w.object=u,w.geometry=p,w.material=v,w.materialVariant=s(u),w.groupOrder=_,w.renderOrder=u.renderOrder,w.z=f,w.group=m),t++,w}function l(u,p,v,_,f,m,w){w.reversedDepth===!0&&(f=-f);let L=o(u,p,v,_,f,m);v.transmission>0?r.push(L):v.transparent===!0?a.push(L):i.push(L)}function h(u,p,v,_,f,m){let w=o(u,p,v,_,f,m);v.transmission>0?r.unshift(w):v.transparent===!0?a.unshift(w):i.unshift(w)}function c(u,p){i.length>1&&i.sort(u||K_),r.length>1&&r.sort(p||Yc),a.length>1&&a.sort(p||Yc)}function d(){for(let u=t,p=e.length;u<p;u++){let v=e[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:i,transmissive:r,transparent:a,init:n,push:l,unshift:h,finish:d,sort:c}}function J_(){let e=new WeakMap;function t(r,a){let n=e.get(r),s;return n===void 0?(s=new Kc,e.set(r,[s])):a>=n.length?(s=new Kc,n.push(s)):s=n[a],s}function i(){e=new WeakMap}return{get:t,dispose:i}}function Z_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new K,color:new Ue};break;case"SpotLight":i={position:new K,direction:new K,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new K,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":i={direction:new K,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":i={color:new Ue,position:new K,halfWidth:new K,halfHeight:new K};break}return e[t.id]=i,i}}}function Q_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}var e1=0;function t1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function i1(e){let t=new Z_,i=Q_(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},a=new K,n=new ut,s=new ut;function o(h){let c=0,d=0,u=0,p=0,v=0,_=0,f=0,m=0,w=0,L=0,R=0,b=0,T=0,g=0,S=0,U=0;h.sort(t1);for(let A=0,N=h.length;A<N;A++){let O=h[A],G=O.color,W=O.intensity,E=O.distance,D=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Yr?D=O.shadow.map.texture:D=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)c+=G.r*W,d+=G.g*W,u+=G.b*W;else if(O.isSunLight){let F=t.get(O);if(F.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let z=O.shadow,X=i.get(O);X.shadowIntensity=z.intensity,X.shadowBias=z.bias,X.shadowNormalBias=z.normalBias,X.shadowRadius=z.radius,X.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),r.sunShadow[v]=X,r.sunShadowMap[v]=D;let ae=z.getViewportCount();for(let he=0;he<ae;he++)r.sunShadowMatrix[_+he]=z.getMatrix(he),r.sunShadowCascade[_+he]=z._cascadeData[he];_+=ae,v++}r.sun[p]=F,p++}else if(O.isDirectionalLight){let F=t.get(O);if(F.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let z=O.shadow,X=i.get(O);X.shadowIntensity=z.intensity,X.shadowBias=z.bias,X.shadowNormalBias=z.normalBias,X.shadowRadius=z.radius,X.shadowMapSize=z.mapSize,r.directionalShadow[f]=X,r.directionalShadowMap[f]=D,r.directionalShadowMatrix[f]=O.shadow.matrix,b++}r.directional[f]=F,f++}else if(O.isSpotLight){let F=t.get(O);F.position.setFromMatrixPosition(O.matrixWorld),F.color.copy(G).multiplyScalar(W),F.distance=E,F.coneCos=Math.cos(O.angle),F.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),F.decay=O.decay,r.spot[w]=F;let z=O.shadow;if(O.map&&(r.spotLightMap[S]=O.map,S++,z.updateMatrices(O),O.castShadow&&U++),r.spotLightMatrix[w]=z.matrix,O.castShadow){let X=i.get(O);X.shadowIntensity=z.intensity,X.shadowBias=z.bias,X.shadowNormalBias=z.normalBias,X.shadowRadius=z.radius,X.shadowMapSize=z.mapSize,r.spotShadow[w]=X,r.spotShadowMap[w]=D,g++}w++}else if(O.isRectAreaLight){let F=t.get(O);F.color.copy(G).multiplyScalar(W),F.halfWidth.set(O.width*.5,0,0),F.halfHeight.set(0,O.height*.5,0),r.rectArea[L]=F,L++}else if(O.isPointLight){let F=t.get(O);if(F.color.copy(O.color).multiplyScalar(O.intensity),F.distance=O.distance,F.decay=O.decay,O.castShadow){let z=O.shadow,X=i.get(O);X.shadowIntensity=z.intensity,X.shadowBias=z.bias,X.shadowNormalBias=z.normalBias,X.shadowRadius=z.radius,X.shadowMapSize=z.mapSize,X.shadowCameraNear=z.camera.near,X.shadowCameraFar=z.camera.far,r.pointShadow[m]=X,r.pointShadowMap[m]=D,r.pointShadowMatrix[m]=O.shadow.matrix,T++}r.point[m]=F,m++}else if(O.isHemisphereLight){let F=t.get(O);F.skyColor.copy(O.color).multiplyScalar(W),F.groundColor.copy(O.groundColor).multiplyScalar(W),r.hemi[R]=F,R++}}L>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=_e.LTC_FLOAT_1,r.rectAreaLTC2=_e.LTC_FLOAT_2):(r.rectAreaLTC1=_e.LTC_HALF_1,r.rectAreaLTC2=_e.LTC_HALF_2)),r.ambient[0]=c,r.ambient[1]=d,r.ambient[2]=u;let I=r.hash;(I.sunLength!==p||I.directionalLength!==f||I.pointLength!==m||I.spotLength!==w||I.rectAreaLength!==L||I.hemiLength!==R||I.numSunShadows!==v||I.numDirectionalShadows!==b||I.numPointShadows!==T||I.numSpotShadows!==g||I.numSpotMaps!==S)&&(r.sun.length=p,r.directional.length=f,r.spot.length=w,r.rectArea.length=L,r.point.length=m,r.hemi.length=R,r.sunShadow.length=v,r.sunShadowMap.length=v,r.sunShadowMatrix.length=_,r.sunShadowCascade.length=_,r.directionalShadow.length=b,r.directionalShadowMap.length=b,r.directionalShadowMatrix.length=b,r.pointShadow.length=T,r.pointShadowMap.length=T,r.pointShadowMatrix.length=T,r.spotShadow.length=g,r.spotShadowMap.length=g,r.spotLightMatrix.length=g+S-U,r.spotLightMap.length=S,r.numSpotLightShadowsWithMaps=U,I.sunLength=p,I.directionalLength=f,I.pointLength=m,I.spotLength=w,I.rectAreaLength=L,I.hemiLength=R,I.numSunShadows=v,I.numDirectionalShadows=b,I.numPointShadows=T,I.numSpotShadows=g,I.numSpotMaps=S,r.version=e1++)}function l(h,c){let d=0,u=0,p=0,v=0,_=0,f=0,m=c.matrixWorldInverse;for(let w=0,L=h.length;w<L;w++){let R=h[w];if(R.isSunLight){let b=r.sun[d];b.direction.setFromMatrixPosition(R.matrixWorld),b.direction.transformDirection(m),d++}else if(R.isDirectionalLight){let b=r.directional[u];b.direction.setFromMatrixPosition(R.matrixWorld),a.setFromMatrixPosition(R.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(m),u++}else if(R.isSpotLight){let b=r.spot[v];b.position.setFromMatrixPosition(R.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(R.matrixWorld),a.setFromMatrixPosition(R.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(m),v++}else if(R.isRectAreaLight){let b=r.rectArea[_];b.position.setFromMatrixPosition(R.matrixWorld),b.position.applyMatrix4(m),s.identity(),n.copy(R.matrixWorld),n.premultiply(m),s.extractRotation(n),b.halfWidth.set(R.width*.5,0,0),b.halfHeight.set(0,R.height*.5,0),b.halfWidth.applyMatrix4(s),b.halfHeight.applyMatrix4(s),_++}else if(R.isPointLight){let b=r.point[p];b.position.setFromMatrixPosition(R.matrixWorld),b.position.applyMatrix4(m),p++}else if(R.isHemisphereLight){let b=r.hemi[f];b.direction.setFromMatrixPosition(R.matrixWorld),b.direction.transformDirection(m),f++}}}return{setup:o,setupView:l,state:r}}function Jc(e){let t=new i1(e),i=[],r=[],a=[];function n(d){c.camera=d,i.length=0,r.length=0,a.length=0}function s(d){d.isLightProbeGrid?a.push(d):i.push(d)}function o(d){r.push(d)}function l(){t.setup(i),a.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function h(d){t.setupView(i,d)}let c={lightsArray:i,shadowsArray:r,lightProbeGridArray:a,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:n,state:c,setupLights:l,setupLightsView:h,pushLight:s,pushShadow:o}}function r1(e){let t=new WeakMap;function i(a,n=0){let s=t.get(a),o;return s===void 0?(o=new Jc(e),t.set(a,[o])):n>=s.length?(o=new Jc(e),s.push(o)):o=s[n],o}function r(){t=new WeakMap}return{get:i,dispose:r}}var a1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n1=`uniform sampler2D shadow_pass;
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
}`,s1=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],o1=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],Zc=new ut,Qa=new K,Go=new K;function l1(e,t,i){let r=new As,a=new Qe,n=new Qe,s=new wt,o=new Jf,l=new Zf,h={},c=i.maxTextureSize,d={[qr]:Zt,[Zt]:qr,[oi]:oi},u=new Ut({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qe},radius:{value:4}},vertexShader:a1,fragmentShader:n1}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let v=new gi;v.setAttribute("position",new Ei(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Bt(v,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ds;let m=this.type;this.render=function(T,g,S){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||T.length===0)return;this.type===Np&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ds);let U=e.getRenderTarget(),I=e.getActiveCubeFace(),A=e.getActiveMipmapLevel(),N=e.state;N.setBlending(ya),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let O=m!==this.type;O&&g.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(W=>W.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,W=T.length;G<W;G++){let E=T[G],D=E.shadow;if(D===void 0){Ge("WebGLShadowMap:",E,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;a.copy(D.mapSize);let F=D.getFrameExtents();a.multiply(F),n.copy(D.mapSize),(a.x>c||a.y>c)&&(a.x>c&&(n.x=Math.floor(c/F.x),a.x=n.x*F.x,D.mapSize.x=n.x),a.y>c&&(n.y=Math.floor(c/F.y),a.y=n.y*F.y,D.mapSize.y=n.y));let z=e.state.buffers.depth.getReversed();if(D.camera._reversedDepth=z,D.map===null||O===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===en){if(E.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new ji(a.x,a.y,{format:Yr,type:qi,minFilter:Jt,magFilter:Jt,generateMipmaps:!1}),D.map.texture.name=E.name+".shadowMap",D.map.depthTexture=new Ra(a.x,a.y,Ti),D.map.depthTexture.name=E.name+".shadowMapDepth",D.map.depthTexture.format=ur,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Et,D.map.depthTexture.magFilter=Et}else E.isPointLight?(D.map=new ql(a.x),D.map.depthTexture=new Bu(a.x,Xi)):(D.map=new ji(a.x,a.y),D.map.depthTexture=new Ra(a.x,a.y,Xi)),D.map.depthTexture.name=E.name+".shadowMap",D.map.depthTexture.format=ur,this.type===ds?(D.map.depthTexture.compareFunction=z?vu:gu,D.map.depthTexture.minFilter=Jt,D.map.depthTexture.magFilter=Jt):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Et,D.map.depthTexture.magFilter=Et);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==a.x||D.map.height!==a.y)&&D.map.setSize(a.x,a.y);let X=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();E.isPointLight!==!0&&D.updateMatrices(E,S);let ae=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:S.layers;for(let he=0;he<X;he++){let Z=D.getCamera(he);if(E.isPointLight){let ee=D.camera,fe=D.matrix,Ee=E.distance||ee.far;Ee!==ee.far&&(ee.far=Ee,ee.updateProjectionMatrix()),Qa.setFromMatrixPosition(E.matrixWorld),ee.position.copy(Qa),Go.copy(ee.position),Go.add(s1[he]),ee.up.copy(o1[he]),ee.lookAt(Go),ee.updateMatrixWorld(),fe.makeTranslation(-Qa.x,-Qa.y,-Qa.z),Zc.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),D._frustum.setFromProjectionMatrix(Zc,ee.coordinateSystem,ee.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)e.setRenderTarget(D.map,he),e.clear();else{he===0&&(e.setRenderTarget(D.map),e.clear());let ee=D.getViewport(he);s.set(n.x*ee.x,n.y*ee.y,n.x*ee.z,n.y*ee.w),N.viewport(s)}r=D.getFrustum(he),R(g,S,Z,E,ae,this.type)}D.isPointLightShadow!==!0&&this.type===en&&w(D,S),D.needsUpdate=!1}m=this.type,f.needsUpdate=!1,e.setRenderTarget(U,I,A)};function w(T,g){let S=t.update(_);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new ji(a.x,a.y,{format:Yr,type:qi}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,e.setRenderTarget(T.mapPass),e.clear(),e.renderBufferDirect(g,null,S,u,_,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,e.setRenderTarget(T.map),e.clear(),e.renderBufferDirect(g,null,S,p,_,null)}function L(T,g,S,U){let I=null,A=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(A!==void 0)I=A;else if(I=S.isPointLight===!0?l:o,e.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let N=I.uuid,O=g.uuid,G=h[N];G===void 0&&(G={},h[N]=G);let W=G[O];W===void 0&&(W=I.clone(),G[O]=W,g.addEventListener("dispose",b)),I=W}if(I.visible=g.visible,I.wireframe=g.wireframe,U===en?I.side=g.shadowSide!==null?g.shadowSide:g.side:I.side=g.shadowSide!==null?g.shadowSide:d[g.side],I.alphaMap=g.alphaMap,I.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,I.map=g.map,I.clipShadows=g.clipShadows,I.clippingPlanes=g.clippingPlanes,I.clipIntersection=g.clipIntersection,I.displacementMap=g.displacementMap,I.displacementScale=g.displacementScale,I.displacementBias=g.displacementBias,I.wireframeLinewidth=g.wireframeLinewidth,I.linewidth=g.linewidth,S.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let N=e.properties.get(I);N.light=S}return I}function R(T,g,S,U,I,A){if(T.visible===!1)return;if(T.layers.test(I)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&A===en)&&(!T.frustumCulled||T.intersectsFrustum(r))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let O=t.update(T),G=T.material;if(Array.isArray(G)){let W=O.groups;for(let E=0,D=W.length;E<D;E++){let F=W[E],z=G[F.materialIndex];if(z&&z.visible){let X=L(T,z,U,A);T.onBeforeShadow(e,T,g,S,O,X,F),e.renderBufferDirect(S,null,O,X,T,F),T.onAfterShadow(e,T,g,S,O,X,F)}}}else if(G.visible){let W=L(T,G,U,A);T.onBeforeShadow(e,T,g,S,O,W,null),e.renderBufferDirect(S,null,O,W,T,null),T.onAfterShadow(e,T,g,S,O,W,null)}}let N=T.children;for(let O=0,G=N.length;O<G;O++)R(N[O],g,S,U,I,A)}function b(T){T.target.removeEventListener("dispose",b);for(let g in h){let S=h[g],U=T.target.uuid;U in S&&(S[U].dispose(),delete S[U])}}}function h1(e,t){function i(){let k=!1,se=new wt,te=null,ce=new wt(0,0,0,0);return{setMask:function(be){te!==be&&!k&&(e.colorMask(be,be,be,be),te=be)},setLocked:function(be){k=be},setClear:function(be,Me,ie,De,Ye){Ye===!0&&(be*=De,Me*=De,ie*=De),se.set(be,Me,ie,De),ce.equals(se)===!1&&(e.clearColor(be,Me,ie,De),ce.copy(se))},reset:function(){k=!1,te=null,ce.set(-1,0,0,0)}}}function r(){let k=!1,se=!1,te=null,ce=null,be=null;return{setReversed:function(Me){if(se!==Me){let ie=t.get("EXT_clip_control");Me?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT),se=Me;let De=be;be=null,this.setClear(De)}},getReversed:function(){return se},setTest:function(Me){Me?oe(e.DEPTH_TEST):Oe(e.DEPTH_TEST)},setMask:function(Me){te!==Me&&!k&&(e.depthMask(Me),te=Me)},setFunc:function(Me){if(se&&(Me=gf[Me]),ce!==Me){switch(Me){case Ho:e.depthFunc(e.NEVER);break;case Vo:e.depthFunc(e.ALWAYS);break;case Wo:e.depthFunc(e.LESS);break;case an:e.depthFunc(e.LEQUAL);break;case jo:e.depthFunc(e.EQUAL);break;case Xo:e.depthFunc(e.GEQUAL);break;case qo:e.depthFunc(e.GREATER);break;case $o:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ce=Me}},setLocked:function(Me){k=Me},setClear:function(Me){be!==Me&&(be=Me,se&&(Me=1-Me),e.clearDepth(Me))},reset:function(){k=!1,te=null,ce=null,be=null,se=!1}}}function a(){let k=!1,se=null,te=null,ce=null,be=null,Me=null,ie=null,De=null,Ye=null;return{setTest:function(Ne){k||(Ne?oe(e.STENCIL_TEST):Oe(e.STENCIL_TEST))},setMask:function(Ne){se!==Ne&&!k&&(e.stencilMask(Ne),se=Ne)},setFunc:function(Ne,Se,et){(te!==Ne||ce!==Se||be!==et)&&(e.stencilFunc(Ne,Se,et),te=Ne,ce=Se,be=et)},setOp:function(Ne,Se,et){(Me!==Ne||ie!==Se||De!==et)&&(e.stencilOp(Ne,Se,et),Me=Ne,ie=Se,De=et)},setLocked:function(Ne){k=Ne},setClear:function(Ne){Ye!==Ne&&(e.clearStencil(Ne),Ye=Ne)},reset:function(){k=!1,se=null,te=null,ce=null,be=null,Me=null,ie=null,De=null,Ye=null}}}let n=new i,s=new r,o=new a,l={},h=new WeakMap,c={},d={},u={},p=new WeakMap,v=[],_=null,f=!1,m=null,w=null,L=null,R=null,b=null,T=null,g=null,S=new Ue(0,0,0),U=0,I=!1,A=null,N=null,O=null,G=null,W=null,E=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,F=0,z=e.getParameter(e.VERSION);z.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(z)[1]),D=F>=1):z.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),D=F>=2);let X=null,ae={},he=e.getParameter(e.SCISSOR_BOX),Z=e.getParameter(e.VIEWPORT),ee=new wt().fromArray(he),fe=new wt().fromArray(Z);function Ee(k,se,te,ce){let be=new Uint8Array(4),Me=e.createTexture();e.bindTexture(k,Me),e.texParameteri(k,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(k,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let ie=0;ie<te;ie++)k===e.TEXTURE_3D||k===e.TEXTURE_2D_ARRAY?e.texImage3D(se,0,e.RGBA,1,1,ce,0,e.RGBA,e.UNSIGNED_BYTE,be):e.texImage2D(se+ie,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,be);return Me}let ye={};ye[e.TEXTURE_2D]=Ee(e.TEXTURE_2D,e.TEXTURE_2D,1),ye[e.TEXTURE_CUBE_MAP]=Ee(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[e.TEXTURE_2D_ARRAY]=Ee(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ye[e.TEXTURE_3D]=Ee(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),o.setClear(0),oe(e.DEPTH_TEST),s.setFunc(an),Rt(!1),Vt(Hh),oe(e.CULL_FACE),Ht(ya);function oe(k){c[k]!==!0&&(e.enable(k),c[k]=!0)}function Oe(k){c[k]!==!1&&(e.disable(k),c[k]=!1)}function We(k,se){return k===e.FRAMEBUFFER?u[e.DRAW_FRAMEBUFFER]===se&&u[e.READ_FRAMEBUFFER]===se?!1:(e.bindFramebuffer(e.FRAMEBUFFER,se),u[e.DRAW_FRAMEBUFFER]=se,u[e.READ_FRAMEBUFFER]=se,!0):u[k]===se?!1:(e.bindFramebuffer(k,se),u[k]=se,!0)}function Ae(k){return k===e.FRAMEBUFFER&&(k=e.DRAW_FRAMEBUFFER),u[k]||null}function dt(k,se){let te=v,ce=!1;if(k){te=p.get(se),te===void 0&&(te=[],p.set(se,te));let be=k.textures;if(te.length!==be.length||te[0]!==e.COLOR_ATTACHMENT0){for(let Me=0,ie=be.length;Me<ie;Me++)te[Me]=e.COLOR_ATTACHMENT0+Me;te.length=be.length,ce=!0}}else te[0]!==e.BACK&&(te[0]=e.BACK,ce=!0);ce&&e.drawBuffers(te)}function Gt(k){return _!==k?(e.useProgram(k),_=k,!0):!1}let mt={[_a]:e.FUNC_ADD,[Ip]:e.FUNC_SUBTRACT,[Op]:e.FUNC_REVERSE_SUBTRACT};mt[kp]=e.MIN,mt[Fp]=e.MAX;let Lt={[Bp]:e.ZERO,[zp]:e.ONE,[Gp]:e.SRC_COLOR,[Qc]:e.SRC_ALPHA,[qp]:e.SRC_ALPHA_SATURATE,[jp]:e.DST_COLOR,[Vp]:e.DST_ALPHA,[Hp]:e.ONE_MINUS_SRC_COLOR,[eu]:e.ONE_MINUS_SRC_ALPHA,[Xp]:e.ONE_MINUS_DST_COLOR,[Wp]:e.ONE_MINUS_DST_ALPHA,[$p]:e.CONSTANT_COLOR,[Yp]:e.ONE_MINUS_CONSTANT_COLOR,[Kp]:e.CONSTANT_ALPHA,[Jp]:e.ONE_MINUS_CONSTANT_ALPHA};function Ht(k,se,te,ce,be,Me,ie,De,Ye,Ne){if(k===ya){f===!0&&(Oe(e.BLEND),f=!1);return}if(f===!1&&(oe(e.BLEND),f=!0),k!==Up){if(k!==m||Ne!==I){if((w!==_a||b!==_a)&&(e.blendEquation(e.FUNC_ADD),w=_a,b=_a),Ne)switch(k){case rn:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Vh:e.blendFunc(e.ONE,e.ONE);break;case Wh:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case jh:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Be("WebGLState: Invalid blending: ",k);break}else switch(k){case rn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Vh:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Wh:Be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jh:Be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Be("WebGLState: Invalid blending: ",k);break}L=null,R=null,T=null,g=null,S.set(0,0,0),U=0,m=k,I=Ne}return}be=be||se,Me=Me||te,ie=ie||ce,(se!==w||be!==b)&&(e.blendEquationSeparate(mt[se],mt[be]),w=se,b=be),(te!==L||ce!==R||Me!==T||ie!==g)&&(e.blendFuncSeparate(Lt[te],Lt[ce],Lt[Me],Lt[ie]),L=te,R=ce,T=Me,g=ie),(De.equals(S)===!1||Ye!==U)&&(e.blendColor(De.r,De.g,De.b,Ye),S.copy(De),U=Ye),m=k,I=!1}function wi(k,se){k.side===oi?Oe(e.CULL_FACE):oe(e.CULL_FACE);let te=k.side===Zt;se&&(te=!te),Rt(te),k.blending===rn&&k.transparent===!1?Ht(ya):Ht(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),s.setFunc(k.depthFunc),s.setTest(k.depthTest),s.setMask(k.depthWrite),n.setMask(k.colorWrite);let ce=k.stencilWrite;o.setTest(ce),ce&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),ei(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):Oe(e.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(k){A!==k&&(k?e.frontFace(e.CW):e.frontFace(e.CCW),A=k)}function Vt(k){k!==Lp?(oe(e.CULL_FACE),k!==N&&(k===Hh?e.cullFace(e.BACK):k===Dp?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Oe(e.CULL_FACE),N=k}function di(k){k!==O&&(D&&e.lineWidth(k),O=k)}function ei(k,se,te){k?(oe(e.POLYGON_OFFSET_FILL),(G!==se||W!==te)&&(G=se,W=te,s.getReversed()&&(se=-se,te=-te),e.polygonOffset(se,te))):Oe(e.POLYGON_OFFSET_FILL)}function Ai(k){k?oe(e.SCISSOR_TEST):Oe(e.SCISSOR_TEST)}function j(k){k===void 0&&(k=e.TEXTURE0+E-1),X!==k&&(e.activeTexture(k),X=k)}function Ri(k,se,te){te===void 0&&(X===null?te=e.TEXTURE0+E-1:te=X);let ce=ae[te];ce===void 0&&(ce={type:void 0,texture:void 0},ae[te]=ce),(ce.type!==k||ce.texture!==se)&&(X!==te&&(e.activeTexture(te),X=te),e.bindTexture(k,se||ye[k]),ce.type=k,ce.texture=se)}function ot(){let k=ae[X];k!==void 0&&k.type!==void 0&&(e.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function kt(){try{e.compressedTexImage2D(...arguments)}catch(k){Be("WebGLState:",k)}}function de(){try{e.compressedTexImage3D(...arguments)}catch(k){Be("WebGLState:",k)}}function pt(){try{e.texSubImage2D(...arguments)}catch(k){Be("WebGLState:",k)}}function ke(){try{e.texSubImage3D(...arguments)}catch(k){Be("WebGLState:",k)}}function Ve(){try{e.compressedTexSubImage2D(...arguments)}catch(k){Be("WebGLState:",k)}}function jt(){try{e.compressedTexSubImage3D(...arguments)}catch(k){Be("WebGLState:",k)}}function P(){try{e.texStorage2D(...arguments)}catch(k){Be("WebGLState:",k)}}function M(){try{e.texStorage3D(...arguments)}catch(k){Be("WebGLState:",k)}}function $(){try{e.texImage2D(...arguments)}catch(k){Be("WebGLState:",k)}}function re(){try{e.texImage3D(...arguments)}catch(k){Be("WebGLState:",k)}}function Q(k){return d[k]!==void 0?d[k]:e.getParameter(k)}function me(k,se){d[k]!==se&&(e.pixelStorei(k,se),d[k]=se)}function pe(k){ee.equals(k)===!1&&(e.scissor(k.x,k.y,k.z,k.w),ee.copy(k))}function V(k){fe.equals(k)===!1&&(e.viewport(k.x,k.y,k.z,k.w),fe.copy(k))}function ne(k,se){let te=h.get(se);te===void 0&&(te=new WeakMap,h.set(se,te));let ce=te.get(k);ce===void 0&&(ce=e.getUniformBlockIndex(se,k.name),e.uniformBlockBinding(se,ce,ce),te.set(k,ce))}function xe(k,se,te){let ce=h.get(se).get(k);l[ce]!==te&&(e.bindBufferBase(e.UNIFORM_BUFFER,ce,te),l[ce]=te)}function Le(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),c={},d={},X=null,ae={},u={},l={},p=new WeakMap,v=[],_=null,f=!1,m=null,w=null,L=null,R=null,b=null,T=null,g=null,S=new Ue(0,0,0),U=0,I=!1,A=null,N=null,O=null,G=null,W=null,ee.set(0,0,e.canvas.width,e.canvas.height),fe.set(0,0,e.canvas.width,e.canvas.height),n.reset(),s.reset(),o.reset()}return{buffers:{color:n,depth:s,stencil:o},enable:oe,disable:Oe,bindFramebuffer:We,getBoundFramebuffer:Ae,drawBuffers:dt,useProgram:Gt,setBlending:Ht,setMaterial:wi,setFlipSided:Rt,setCullFace:Vt,setLineWidth:di,setPolygonOffset:ei,setScissorTest:Ai,activeTexture:j,bindTexture:Ri,unbindTexture:ot,compressedTexImage2D:kt,compressedTexImage3D:de,texImage2D:$,texImage3D:re,pixelStorei:me,getParameter:Q,updateUBOMapping:ne,uniformBlockBinding:xe,texStorage2D:P,texStorage3D:M,texSubImage2D:pt,texSubImage3D:ke,compressedTexSubImage2D:Ve,compressedTexSubImage3D:jt,scissor:pe,viewport:V,reset:Le}}function c1(e,t,i,r,a,n,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Qe,c=new WeakMap,d=new Set,u,p=new WeakMap,v=new Set,_=new FinalizationRegistry(P=>v.delete(P)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,M){return f?new OffscreenCanvas(P,M):ws("canvas")}function w(P,M,$){let re=1,Q=jt(P);if((Q.width>$||Q.height>$)&&(re=$/Math.max(Q.width,Q.height)),re<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let me=Math.floor(re*Q.width),pe=Math.floor(re*Q.height);u===void 0&&(u=m(me,pe));let V=M?m(me,pe):u;return V.width=me,V.height=pe,V.getContext("2d").drawImage(P,0,0,me,pe),Ge("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+me+"x"+pe+")."),V}else return"data"in P&&Ge("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),P;return P}function L(P){return P.type===Ti&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function R(P){e.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?e.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function T(P,M,$,re,Q,me=!1){if(P!==null){if(e[P]!==void 0)return e[P];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let pe;re&&(pe=t.get("EXT_texture_norm16"),pe||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let V=M;if(M===e.RED&&($===e.FLOAT&&(V=e.R32F),$===e.HALF_FLOAT&&(V=e.R16F),$===e.UNSIGNED_BYTE&&(V=e.R8),$===e.UNSIGNED_SHORT&&pe&&(V=pe.R16_EXT),$===e.SHORT&&pe&&(V=pe.R16_SNORM_EXT)),M===e.RED_INTEGER&&($===e.UNSIGNED_BYTE&&(V=e.R8UI),$===e.UNSIGNED_SHORT&&(V=e.R16UI),$===e.UNSIGNED_INT&&(V=e.R32UI),$===e.BYTE&&(V=e.R8I),$===e.SHORT&&(V=e.R16I),$===e.INT&&(V=e.R32I)),M===e.RG&&($===e.FLOAT&&(V=e.RG32F),$===e.HALF_FLOAT&&(V=e.RG16F),$===e.UNSIGNED_BYTE&&(V=e.RG8),$===e.UNSIGNED_SHORT&&pe&&(V=pe.RG16_EXT),$===e.SHORT&&pe&&(V=pe.RG16_SNORM_EXT)),M===e.RG_INTEGER&&($===e.UNSIGNED_BYTE&&(V=e.RG8UI),$===e.UNSIGNED_SHORT&&(V=e.RG16UI),$===e.UNSIGNED_INT&&(V=e.RG32UI),$===e.BYTE&&(V=e.RG8I),$===e.SHORT&&(V=e.RG16I),$===e.INT&&(V=e.RG32I)),M===e.RGB_INTEGER&&($===e.UNSIGNED_BYTE&&(V=e.RGB8UI),$===e.UNSIGNED_SHORT&&(V=e.RGB16UI),$===e.UNSIGNED_INT&&(V=e.RGB32UI),$===e.BYTE&&(V=e.RGB8I),$===e.SHORT&&(V=e.RGB16I),$===e.INT&&(V=e.RGB32I)),M===e.RGBA_INTEGER&&($===e.UNSIGNED_BYTE&&(V=e.RGBA8UI),$===e.UNSIGNED_SHORT&&(V=e.RGBA16UI),$===e.UNSIGNED_INT&&(V=e.RGBA32UI),$===e.BYTE&&(V=e.RGBA8I),$===e.SHORT&&(V=e.RGBA16I),$===e.INT&&(V=e.RGBA32I)),M===e.RGB&&($===e.UNSIGNED_SHORT&&pe&&(V=pe.RGB16_EXT),$===e.SHORT&&pe&&(V=pe.RGB16_SNORM_EXT),$===e.UNSIGNED_INT_5_9_9_9_REV&&(V=e.RGB9_E5),$===e.UNSIGNED_INT_10F_11F_11F_REV&&(V=e.R11F_G11F_B10F)),M===e.RGBA){let ne=me?Ts:Ze.getTransfer(Q);$===e.FLOAT&&(V=e.RGBA32F),$===e.HALF_FLOAT&&(V=e.RGBA16F),$===e.UNSIGNED_BYTE&&(V=ne===st?e.SRGB8_ALPHA8:e.RGBA8),$===e.UNSIGNED_SHORT&&pe&&(V=pe.RGBA16_EXT),$===e.SHORT&&pe&&(V=pe.RGBA16_SNORM_EXT),$===e.UNSIGNED_SHORT_4_4_4_4&&(V=e.RGBA4),$===e.UNSIGNED_SHORT_5_5_5_1&&(V=e.RGB5_A1)}return(V===e.R16F||V===e.R32F||V===e.RG16F||V===e.RG32F||V===e.RGBA16F||V===e.RGBA32F)&&t.get("EXT_color_buffer_float"),V}function g(P,M){let $;return P?M===null||M===Xi||M===Ea?$=e.DEPTH24_STENCIL8:M===Ti?$=e.DEPTH32F_STENCIL8:M===nn&&($=e.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Xi||M===Ea?$=e.DEPTH_COMPONENT24:M===Ti?$=e.DEPTH_COMPONENT32F:M===nn&&($=e.DEPTH_COMPONENT16),$}function S(P,M){return L(P)===!0||P.isFramebufferTexture&&P.minFilter!==Et&&P.minFilter!==Jt?Math.log2(Math.max(M.width,M.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?M.mipmaps.length:1}function U(P){let M=new WeakRef(P);r.get(P).__ref=M,v.add(M),_.register(P,M,M)}function I(P){let M=r.get(P).__ref;M!==void 0&&(v.delete(M),_.unregister(M))}function A(P){O(P.target)}function N(P){G(P.target)}function O(P){P.removeEventListener("dispose",A),I(P),E(P),P.isVideoTexture&&c.delete(P),P.isHTMLTexture&&d.delete(P)}function G(P){P.removeEventListener("dispose",N),I(P),F(P)}function W(){for(let P of v){let M=P.deref();M!==void 0&&(M.isRenderTarget===!0?G(M):O(M))}v.clear(),d.clear()}function E(P){let M=r.get(P);if(M.__webglInit===void 0)return;let $=P.source,re=p.get($);if(re){let Q=re[M.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&D(P),Object.keys(re).length===0&&p.delete($)}r.remove(P)}function D(P){let M=r.get(P);e.deleteTexture(M.__webglTexture);let $=P.source,re=p.get($);delete re[M.__cacheKey],s.memory.textures--}function F(P){let M=r.get(P);M.__depthDisposeCallback&&M.__depthDisposeCallback();let $=P.depthTexture;if($&&$.renderTarget===P&&O($),P.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(M.__webglFramebuffer[Q]))for(let me=0;me<M.__webglFramebuffer[Q].length;me++)e.deleteFramebuffer(M.__webglFramebuffer[Q][me]);else e.deleteFramebuffer(M.__webglFramebuffer[Q]);M.__webglDepthbuffer&&e.deleteRenderbuffer(M.__webglDepthbuffer[Q])}else{if(Array.isArray(M.__webglFramebuffer))for(let Q=0;Q<M.__webglFramebuffer.length;Q++)e.deleteFramebuffer(M.__webglFramebuffer[Q]);else e.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&e.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&e.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Q=0;Q<M.__webglColorRenderbuffer.length;Q++)M.__webglColorRenderbuffer[Q]&&e.deleteRenderbuffer(M.__webglColorRenderbuffer[Q]);M.__webglDepthRenderbuffer&&e.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let re=P.textures;for(let Q=0,me=re.length;Q<me;Q++){let pe=r.get(re[Q]);pe.__webglTexture&&(e.deleteTexture(pe.__webglTexture),s.memory.textures--),r.remove(re[Q])}r.remove(P)}let z=0;function X(){z=0}function ae(){return z}function he(P){z=P}function Z(){let P=z;return P>=a.maxTextures&&Ge("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+a.maxTextures),z+=1,P}function ee(P){let M=[];return M.push(P.wrapS),M.push(P.wrapT),M.push(P.wrapR||0),M.push(P.magFilter),M.push(P.minFilter),M.push(P.anisotropy),M.push(P.internalFormat),M.push(P.format),M.push(P.type),M.push(P.generateMipmaps),M.push(P.mipmapsAutoUpdate),M.push(P.premultiplyAlpha),M.push(P.flipY),M.push(P.unpackAlignment),M.push(P.colorSpace),M.join()}function fe(P,M){let $=r.get(P);if(P.isVideoTexture&&ke(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&$.__version!==P.version){let re=P.image;if(re===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{Ht($,P,M);return}}else P.isExternalTexture&&($.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,$.__webglTexture,e.TEXTURE0+M)}function Ee(P,M){let $=r.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&$.__version!==P.version){Ht($,P,M);return}else P.isExternalTexture&&($.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(e.TEXTURE_2D_ARRAY,$.__webglTexture,e.TEXTURE0+M)}function ye(P,M){let $=r.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&$.__version!==P.version){Ht($,P,M);return}i.bindTexture(e.TEXTURE_3D,$.__webglTexture,e.TEXTURE0+M)}function oe(P,M){let $=r.get(P);if(P.version>0&&$.__version!==P.version){wi($,P,M);return}i.bindTexture(e.TEXTURE_CUBE_MAP,$.__webglTexture,e.TEXTURE0+M)}let Oe={[Yo]:e.REPEAT,[or]:e.CLAMP_TO_EDGE,[Ko]:e.MIRRORED_REPEAT},We={[Et]:e.NEAREST,[po]:e.NEAREST_MIPMAP_NEAREST,[Xh]:e.NEAREST_MIPMAP_LINEAR,[Jt]:e.LINEAR,[ef]:e.LINEAR_MIPMAP_NEAREST,[Ta]:e.LINEAR_MIPMAP_LINEAR},Ae={[nf]:e.NEVER,[_u]:e.ALWAYS,[sf]:e.LESS,[gu]:e.LEQUAL,[of]:e.EQUAL,[vu]:e.GEQUAL,[lf]:e.GREATER,[hf]:e.NOTEQUAL};function dt(P,M){let $=M.magFilter,re=M.minFilter;if(M.type===Ti&&M.format!==ur&&M.format!==sr&&t.has("OES_texture_float_linear")===!1&&(($!==Et||re!==Et&&re!==po)&&lr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=Et,re=re!==Et&&re!==Jt&&M.mipmaps.length>0?po:Et),e.texParameteri(P,e.TEXTURE_WRAP_S,Oe[M.wrapS]),e.texParameteri(P,e.TEXTURE_WRAP_T,Oe[M.wrapT]),(P===e.TEXTURE_3D||P===e.TEXTURE_2D_ARRAY)&&e.texParameteri(P,e.TEXTURE_WRAP_R,Oe[M.wrapR]),e.texParameteri(P,e.TEXTURE_MAG_FILTER,We[$]),e.texParameteri(P,e.TEXTURE_MIN_FILTER,We[re]),M.compareFunction&&(e.texParameteri(P,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(P,e.TEXTURE_COMPARE_FUNC,Ae[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Et||M.minFilter!==Xh&&M.minFilter!==Ta||M.type===Ti&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||r.get(M).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");e.texParameterf(P,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,a.getMaxAnisotropy())),r.get(M).__currentAnisotropy=M.anisotropy}}}function Gt(P,M){let $=!1;P.__webglInit===void 0&&(P.__webglInit=!0,M.addEventListener("dispose",A),U(M));let re=M.source,Q=p.get(re);Q===void 0&&(Q={},p.set(re,Q));let me=ee(M);if(me!==P.__cacheKey){Q[me]===void 0&&(Q[me]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,$=!0),Q[me].usedTimes++;let pe=Q[P.__cacheKey];pe!==void 0&&(Q[P.__cacheKey].usedTimes--,pe.usedTimes===0&&D(M)),P.__cacheKey=me,P.__webglTexture=Q[me].texture}return $}function mt(P,M,$){return Math.floor(Math.floor(P/$)/M)}function Lt(P,M,$,re){let Q=P.updateRanges;if(Q.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,M.width,M.height,$,re,M.data);else{Q.sort((xe,Le)=>xe.start-Le.start);let me=0;for(let xe=1;xe<Q.length;xe++){let Le=Q[me],k=Q[xe],se=Le.start+Le.count,te=mt(k.start,M.width,4),ce=mt(Le.start,M.width,4);k.start<=se+1&&te===ce&&mt(k.start+k.count-1,M.width,4)===te?Le.count=Math.max(Le.count,k.start+k.count-Le.start):(++me,Q[me]=k)}Q.length=me+1;let pe=i.getParameter(e.UNPACK_ROW_LENGTH),V=i.getParameter(e.UNPACK_SKIP_PIXELS),ne=i.getParameter(e.UNPACK_SKIP_ROWS);i.pixelStorei(e.UNPACK_ROW_LENGTH,M.width);for(let xe=0,Le=Q.length;xe<Le;xe++){let k=Q[xe],se=Math.floor(k.start/4),te=Math.ceil(k.count/4),ce=se%M.width,be=Math.floor(se/M.width),Me=te;i.pixelStorei(e.UNPACK_SKIP_PIXELS,ce),i.pixelStorei(e.UNPACK_SKIP_ROWS,be),i.texSubImage2D(e.TEXTURE_2D,0,ce,be,Me,1,$,re,M.data)}P.clearUpdateRanges(),i.pixelStorei(e.UNPACK_ROW_LENGTH,pe),i.pixelStorei(e.UNPACK_SKIP_PIXELS,V),i.pixelStorei(e.UNPACK_SKIP_ROWS,ne)}}function Ht(P,M,$){let re=e.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(re=e.TEXTURE_2D_ARRAY),M.isData3DTexture&&(re=e.TEXTURE_3D);let Q=Gt(P,M),me=M.source;i.bindTexture(re,P.__webglTexture,e.TEXTURE0+$);let pe=r.get(me);if(me.version!==pe.__version||Q===!0){if(i.activeTexture(e.TEXTURE0+$),!(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)){let ie=Ze.getPrimaries(Ze.workingColorSpace),De=M.colorSpace===wr?null:Ze.getPrimaries(M.colorSpace),Ye=M.colorSpace===wr||ie===De?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye)}i.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment);let V=w(M.image,!1,a.maxTextureSize);V=Ve(M,V);let ne=n.convert(M.format,M.colorSpace),xe=n.convert(M.type),Le=T(M.internalFormat,ne,xe,M.normalized,M.colorSpace,M.isVideoTexture);dt(re,M);let k,se=M.mipmaps,te=M.isVideoTexture!==!0,ce=pe.__version===void 0||Q===!0,be=me.dataReady,Me=S(M,V);if(M.isDepthTexture)Le=g(M.format===sr,M.type),ce&&(te?i.texStorage2D(e.TEXTURE_2D,1,Le,V.width,V.height):i.texImage2D(e.TEXTURE_2D,0,Le,V.width,V.height,0,ne,xe,null));else if(M.isDataTexture)if(se.length>0){te&&ce&&i.texStorage2D(e.TEXTURE_2D,Me,Le,se[0].width,se[0].height);for(let ie=0,De=se.length;ie<De;ie++)k=se[ie],te?be&&i.texSubImage2D(e.TEXTURE_2D,ie,0,0,k.width,k.height,ne,xe,k.data):i.texImage2D(e.TEXTURE_2D,ie,Le,k.width,k.height,0,ne,xe,k.data);M.generateMipmaps=!1}else te?(ce&&i.texStorage2D(e.TEXTURE_2D,Me,Le,V.width,V.height),be&&Lt(M,V,ne,xe)):i.texImage2D(e.TEXTURE_2D,0,Le,V.width,V.height,0,ne,xe,V.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){te&&ce&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Me,Le,se[0].width,se[0].height,V.depth);for(let ie=0,De=se.length;ie<De;ie++)if(k=se[ie],M.format!==Wi)if(ne!==null)if(te){if(be)if(M.layerUpdates.size>0){let Ye=Pc(k.width,k.height,M.format,M.type);for(let Ne of M.layerUpdates){let Se=k.data.subarray(Ne*Ye/k.data.BYTES_PER_ELEMENT,(Ne+1)*Ye/k.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ie,0,0,Ne,k.width,k.height,1,ne,Se)}}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ie,0,0,0,k.width,k.height,V.depth,ne,k.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ie,Le,k.width,k.height,V.depth,0,k.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else te?be&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,ie,0,0,0,k.width,k.height,V.depth,ne,xe,k.data):i.texImage3D(e.TEXTURE_2D_ARRAY,ie,Le,k.width,k.height,V.depth,0,ne,xe,k.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{te&&ce&&i.texStorage2D(e.TEXTURE_2D,Me,Le,se[0].width,se[0].height);for(let ie=0,De=se.length;ie<De;ie++)k=se[ie],M.format!==Wi?ne!==null?te?be&&i.compressedTexSubImage2D(e.TEXTURE_2D,ie,0,0,k.width,k.height,ne,k.data):i.compressedTexImage2D(e.TEXTURE_2D,ie,Le,k.width,k.height,0,k.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):te?be&&i.texSubImage2D(e.TEXTURE_2D,ie,0,0,k.width,k.height,ne,xe,k.data):i.texImage2D(e.TEXTURE_2D,ie,Le,k.width,k.height,0,ne,xe,k.data)}else if(M.isDataArrayTexture)if(te){if(ce&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Me,Le,V.width,V.height,V.depth),be)if(M.layerUpdates.size>0){let ie=Pc(V.width,V.height,M.format,M.type);for(let De of M.layerUpdates){let Ye=V.data.subarray(De*ie/V.data.BYTES_PER_ELEMENT,(De+1)*ie/V.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,De,V.width,V.height,1,ne,xe,Ye)}M.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,V.width,V.height,V.depth,ne,xe,V.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,Le,V.width,V.height,V.depth,0,ne,xe,V.data);else if(M.isData3DTexture)te?(ce&&i.texStorage3D(e.TEXTURE_3D,Me,Le,V.width,V.height,V.depth),be&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,V.width,V.height,V.depth,ne,xe,V.data)):i.texImage3D(e.TEXTURE_3D,0,Le,V.width,V.height,V.depth,0,ne,xe,V.data);else if(M.isFramebufferTexture){if(ce)if(te)i.texStorage2D(e.TEXTURE_2D,Me,Le,V.width,V.height);else{let ie=V.width,De=V.height;for(let Ye=0;Ye<Me;Ye++)i.texImage2D(e.TEXTURE_2D,Ye,Le,ie,De,0,ne,xe,null),ie>>=1,De>>=1}}else if(M.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){let ie=e.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),V.hasAttribute("drawable")||V.setAttribute("drawable",""),V.parentNode!==ie){ie.appendChild(V),d.add(M),ie.onpaint=Se=>{let et=Se.changedElements;for(let lt of d)et.includes(lt.image)&&(lt.needsUpdate=!0)},ie.requestPaint();return}let De;try{De=ie.getElementImageDefaultSize(V)}catch(Se){if(Se.name!=="InvalidStateError")throw Se;ie.requestPaint();return}let Ye=Math.ceil(De.width),Ne=Math.ceil(De.height);if(Ye===0||Ne===0)return;(ce||P.__width!==Ye||P.__height!==Ne)&&(i.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Ye,Ne,0,e.RGBA,e.UNSIGNED_BYTE,null),P.__width=Ye,P.__height=Ne),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,V,{width:Ye,height:Ne}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(se.length>0){if(te&&ce){let ie=jt(se[0]);i.texStorage2D(e.TEXTURE_2D,Me,Le,ie.width,ie.height)}for(let ie=0,De=se.length;ie<De;ie++)k=se[ie],te?be&&i.texSubImage2D(e.TEXTURE_2D,ie,0,0,ne,xe,k):i.texImage2D(e.TEXTURE_2D,ie,Le,ne,xe,k);M.generateMipmaps=!1}else if(te){if(ce){let ie=jt(V);i.texStorage2D(e.TEXTURE_2D,Me,Le,ie.width,ie.height)}be&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,ne,xe,V)}else i.texImage2D(e.TEXTURE_2D,0,Le,ne,xe,V);L(M)&&M.mipmapsAutoUpdate===!0&&R(re),pe.__version=me.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function wi(P,M,$){if(M.image.length!==6)return;let re=Gt(P,M),Q=M.source;i.bindTexture(e.TEXTURE_CUBE_MAP,P.__webglTexture,e.TEXTURE0+$);let me=r.get(Q);if(Q.version!==me.__version||re===!0){i.activeTexture(e.TEXTURE0+$);let pe=Ze.getPrimaries(Ze.workingColorSpace),V=M.colorSpace===wr?null:Ze.getPrimaries(M.colorSpace),ne=M.colorSpace===wr||pe===V?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let xe=M.isCompressedTexture||M.image[0].isCompressedTexture,Le=M.image[0]&&M.image[0].isDataTexture,k=[];for(let Se=0;Se<6;Se++)!xe&&!Le?k[Se]=w(M.image[Se],!0,a.maxCubemapSize):k[Se]=Le?M.image[Se].image:M.image[Se],k[Se]=Ve(M,k[Se]);let se=k[0],te=n.convert(M.format,M.colorSpace),ce=n.convert(M.type),be=T(M.internalFormat,te,ce,M.normalized,M.colorSpace),Me=M.isVideoTexture!==!0,ie=me.__version===void 0||re===!0,De=Q.dataReady,Ye=S(M,se);dt(e.TEXTURE_CUBE_MAP,M);let Ne;if(M.isDepthTexture){if(be=g(M.format===sr,M.type),ie)if(Me)i.texStorage2D(e.TEXTURE_CUBE_MAP,1,be,se.width,se.height);else for(let Se=0;Se<6;Se++)i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,be,se.width,se.height,0,te,ce,null)}else if(xe){Me&&ie&&i.texStorage2D(e.TEXTURE_CUBE_MAP,Ye,be,se.width,se.height);for(let Se=0;Se<6;Se++){Ne=k[Se].mipmaps;for(let et=0;et<Ne.length;et++){let lt=Ne[et];M.format!==Wi?te!==null?Me?De&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,et,0,0,lt.width,lt.height,te,lt.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,et,be,lt.width,lt.height,0,lt.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?De&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,et,0,0,lt.width,lt.height,te,ce,lt.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,et,be,lt.width,lt.height,0,te,ce,lt.data)}}}else{if(Ne=M.mipmaps,Me&&ie){Ne.length>0&&Ye++;let Se=jt(k[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,Ye,be,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(Le){Me?De&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,k[Se].width,k[Se].height,te,ce,k[Se].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,be,k[Se].width,k[Se].height,0,te,ce,k[Se].data);for(let et=0;et<Ne.length;et++){let lt=Ne[et].image[Se].image;Me?De&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,et+1,0,0,lt.width,lt.height,te,ce,lt.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,et+1,be,lt.width,lt.height,0,te,ce,lt.data)}}else{Me?De&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,te,ce,k[Se]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,be,te,ce,k[Se]);for(let et=0;et<Ne.length;et++){let lt=Ne[et];Me?De&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,et+1,0,0,te,ce,lt.image[Se]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,et+1,be,te,ce,lt.image[Se])}}}L(M)&&M.mipmapsAutoUpdate===!0&&R(e.TEXTURE_CUBE_MAP),me.__version=Q.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function Rt(P,M,$,re,Q,me){let pe=n.convert($.format,$.colorSpace),V=n.convert($.type),ne=T($.internalFormat,pe,V,$.normalized,$.colorSpace),xe=r.get(M),Le=r.get($);if(Le.__renderTarget=M,!xe.__hasExternalTextures){let k=Math.max(1,M.width>>me),se=Math.max(1,M.height>>me);Q===e.TEXTURE_3D||Q===e.TEXTURE_2D_ARRAY?i.texImage3D(Q,me,ne,k,se,M.depth,0,pe,V,null):i.texImage2D(Q,me,ne,k,se,0,pe,V,null)}i.bindFramebuffer(e.FRAMEBUFFER,P),pt(M)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,re,Q,Le.__webglTexture,0,de(M)):(Q===e.TEXTURE_2D||Q>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,re,Q,Le.__webglTexture,me),i.bindFramebuffer(e.FRAMEBUFFER,null)}function Vt(P,M,$){if(e.bindRenderbuffer(e.RENDERBUFFER,P),M.depthBuffer){let re=M.depthTexture,Q=re&&re.isDepthTexture?re.type:null,me=g(M.stencilBuffer,Q),pe=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;pt(M)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,de(M),me,M.width,M.height):$?e.renderbufferStorageMultisample(e.RENDERBUFFER,de(M),me,M.width,M.height):e.renderbufferStorage(e.RENDERBUFFER,me,M.width,M.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,pe,e.RENDERBUFFER,P)}else{let re=M.textures;for(let Q=0;Q<re.length;Q++){let me=re[Q],pe=n.convert(me.format,me.colorSpace),V=n.convert(me.type),ne=T(me.internalFormat,pe,V,me.normalized,me.colorSpace);pt(M)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,de(M),ne,M.width,M.height):$?e.renderbufferStorageMultisample(e.RENDERBUFFER,de(M),ne,M.width,M.height):e.renderbufferStorage(e.RENDERBUFFER,ne,M.width,M.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function di(P,M,$){let re=M.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(e.FRAMEBUFFER,P),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=r.get(M.depthTexture);Q.__renderTarget=M;let me=re?M.depthTexture.image[0]:M.depthTexture.image;(!Q.__webglTexture||me.width!==M.width||me.height!==M.height)&&(me.width=M.width,me.height=M.height,M.depthTexture.needsUpdate=!0),re?oe(M.depthTexture,0):fe(M.depthTexture,0);let pe=Q.__webglTexture,V=de(M),ne=re?e.TEXTURE_CUBE_MAP_POSITIVE_X+$:e.TEXTURE_2D,xe=M.depthTexture.format===sr?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(M.depthTexture.format===ur)pt(M)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,xe,ne,pe,0,V):e.framebufferTexture2D(e.FRAMEBUFFER,xe,ne,pe,0);else if(M.depthTexture.format===sr)pt(M)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,xe,ne,pe,0,V):e.framebufferTexture2D(e.FRAMEBUFFER,xe,ne,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ei(P){let M=r.get(P),$=P.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==P.depthTexture){let re=P.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),re){let Q=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,re.removeEventListener("dispose",Q)};re.addEventListener("dispose",Q),M.__depthDisposeCallback=Q}M.__boundDepthTexture=re}if(P.depthTexture&&!M.__autoAllocateDepthBuffer)if($)for(let re=0;re<6;re++)di(M.__webglFramebuffer[re],P,re);else P.texture.mipmaps.length>0?di(M.__webglFramebuffer[0],P,0):di(M.__webglFramebuffer,P,0);else if($){M.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(i.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[re]),M.__webglDepthbuffer[re]===void 0)M.__webglDepthbuffer[re]=e.createRenderbuffer(),Vt(M.__webglDepthbuffer[re],P,!1);else{let Q=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,me=M.__webglDepthbuffer[re];e.bindRenderbuffer(e.RENDERBUFFER,me),e.framebufferRenderbuffer(e.FRAMEBUFFER,Q,e.RENDERBUFFER,me)}}else if(P.texture.mipmaps.length>0?i.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=e.createRenderbuffer(),Vt(M.__webglDepthbuffer,P,!1);else{let re=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Q=M.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Q),e.framebufferRenderbuffer(e.FRAMEBUFFER,re,e.RENDERBUFFER,Q)}i.bindFramebuffer(e.FRAMEBUFFER,null)}function Ai(P,M,$){let re=r.get(P);M!==void 0&&Rt(re.__webglFramebuffer,P,P.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),$!==void 0&&ei(P)}function j(P){let M=P.texture,$=r.get(P),re=r.get(M);P.addEventListener("dispose",N),U(P);let Q=P.textures,me=P.isWebGLCubeRenderTarget===!0,pe=Q.length>1;if(pe||(re.__webglTexture===void 0&&(re.__webglTexture=e.createTexture()),re.__version=M.version,s.memory.textures++),me){$.__webglFramebuffer=[];for(let V=0;V<6;V++)if(M.mipmaps.length>0){$.__webglFramebuffer[V]=[];for(let ne=0;ne<M.mipmaps.length;ne++)$.__webglFramebuffer[V][ne]=e.createFramebuffer()}else $.__webglFramebuffer[V]=e.createFramebuffer()}else{if(M.mipmaps.length>0){$.__webglFramebuffer=[];for(let V=0;V<M.mipmaps.length;V++)$.__webglFramebuffer[V]=e.createFramebuffer()}else $.__webglFramebuffer=e.createFramebuffer();if(pe)for(let V=0,ne=Q.length;V<ne;V++){let xe=r.get(Q[V]);xe.__webglTexture===void 0&&(xe.__webglTexture=e.createTexture(),s.memory.textures++)}if(P.samples>0&&pt(P)===!1){$.__webglMultisampledFramebuffer=e.createFramebuffer(),$.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let V=0;V<Q.length;V++){let ne=Q[V];$.__webglColorRenderbuffer[V]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,$.__webglColorRenderbuffer[V]);let xe=n.convert(ne.format,ne.colorSpace),Le=n.convert(ne.type),k=T(ne.internalFormat,xe,Le,ne.normalized,ne.colorSpace,P.isXRRenderTarget===!0),se=de(P);e.renderbufferStorageMultisample(e.RENDERBUFFER,se,k,P.width,P.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+V,e.RENDERBUFFER,$.__webglColorRenderbuffer[V])}e.bindRenderbuffer(e.RENDERBUFFER,null),P.depthBuffer&&($.__webglDepthRenderbuffer=e.createRenderbuffer(),Vt($.__webglDepthRenderbuffer,P,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(me){i.bindTexture(e.TEXTURE_CUBE_MAP,re.__webglTexture),dt(e.TEXTURE_CUBE_MAP,M);for(let V=0;V<6;V++)if(M.mipmaps.length>0)for(let ne=0;ne<M.mipmaps.length;ne++)Rt($.__webglFramebuffer[V][ne],P,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+V,ne);else Rt($.__webglFramebuffer[V],P,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+V,0);L(M)?R(e.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),i.unbindTexture()}else if(pe){for(let V=0,ne=Q.length;V<ne;V++){let xe=Q[V],Le=r.get(xe),k=e.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(k=P.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(k,Le.__webglTexture),dt(k,xe),Rt($.__webglFramebuffer,P,xe,e.COLOR_ATTACHMENT0+V,k,0),L(xe)&&R(k)}i.unbindTexture()}else{let V=e.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(V=P.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(V,re.__webglTexture),dt(V,M),M.mipmaps.length>0)for(let ne=0;ne<M.mipmaps.length;ne++)Rt($.__webglFramebuffer[ne],P,M,e.COLOR_ATTACHMENT0,V,ne);else Rt($.__webglFramebuffer,P,M,e.COLOR_ATTACHMENT0,V,0);L(M)?R(V):M.mipmaps.length>0&&e.texParameteri(V,e.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),i.unbindTexture()}P.depthBuffer&&ei(P)}function Ri(P){let M=P.textures;for(let $=0,re=M.length;$<re;$++){let Q=M[$];if(L(Q)&&Q.mipmapsAutoUpdate===!0){let me=b(P),pe=r.get(Q).__webglTexture;i.bindTexture(me,pe),R(me),i.unbindTexture()}}}let ot=[];function kt(P){if(P.samples>0){if(pt(P)===!1){let M=P.textures,$=P.width,re=P.height,Q=e.COLOR_BUFFER_BIT,me=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,pe=r.get(P),V=M.length>1;if(V)for(let ne=0;ne<M.length;ne++)i.bindFramebuffer(e.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ne,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,pe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ne,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let ne=0;ne<M.length;ne++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Q|=e.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Q|=e.STENCIL_BUFFER_BIT)),V){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,pe.__webglColorRenderbuffer[ne]);let xe=r.get(M[ne]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,xe,0)}e.blitFramebuffer(0,0,$,re,0,0,$,re,Q,e.NEAREST),l===!0&&(ot.length=0,ot.push(e.COLOR_ATTACHMENT0+ne),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&ot.push(me),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ot))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),V)for(let ne=0;ne<M.length;ne++){i.bindFramebuffer(e.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ne,e.RENDERBUFFER,pe.__webglColorRenderbuffer[ne]);let xe=r.get(M[ne]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,pe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ne,e.TEXTURE_2D,xe,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let M=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[M])}}}function de(P){return Math.min(a.maxSamples,P.samples)}function pt(P){let M=r.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ke(P){let M=s.render.frame;c.get(P)!==M&&(c.set(P,M),P.update())}function Ve(P,M){let $=P.colorSpace,re=P.format,Q=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||$!==wa&&$!==wr&&(Ze.getTransfer($)===st?(re!==Wi||Q!==bi)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Be("WebGLTextures: Unsupported texture color space:",$)),M}function jt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(h.width=P.naturalWidth||P.width,h.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(h.width=P.displayWidth,h.height=P.displayHeight):(h.width=P.width,h.height=P.height),h}this.allocateTextureUnit=Z,this.resetTextureUnits=X,this.getTextureUnits=ae,this.setTextureUnits=he,this.setTexture2D=fe,this.setTexture2DArray=Ee,this.setTexture3D=ye,this.setTextureCube=oe,this.rebindTextures=Ai,this.setupRenderTarget=j,this.updateRenderTargetMipmap=Ri,this.updateMultisampleRenderTarget=kt,this.setupDepthRenderbuffer=ei,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=pt,this.dispose=W}function u1(e,t){function i(r,a=wr){let n,s=Ze.getTransfer(a);if(r===bi)return e.UNSIGNED_BYTE;if(r===Nl)return e.UNSIGNED_SHORT_4_4_4_4;if(r===Ul)return e.UNSIGNED_SHORT_5_5_5_1;if(r===du)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===pu)return e.UNSIGNED_INT_10F_11F_11F_REV;if(r===cu)return e.BYTE;if(r===uu)return e.SHORT;if(r===nn)return e.UNSIGNED_SHORT;if(r===Dl)return e.INT;if(r===Xi)return e.UNSIGNED_INT;if(r===Ti)return e.FLOAT;if(r===qi)return e.HALF_FLOAT;if(r===fu)return e.ALPHA;if(r===mu)return e.RGB;if(r===Wi)return e.RGBA;if(r===ur)return e.DEPTH_COMPONENT;if(r===sr)return e.DEPTH_STENCIL;if(r===Il)return e.RED;if(r===Ol)return e.RED_INTEGER;if(r===Yr)return e.RG;if(r===kl)return e.RG_INTEGER;if(r===Fl)return e.RGBA_INTEGER;if(r===ms||r===gs||r===vs||r===_s)if(s===st)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(r===ms)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===gs)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===vs)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===_s)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(r===ms)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===gs)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===vs)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===_s)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Jo||r===Zo||r===Qo||r===el)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(r===Jo)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Zo)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Qo)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===el)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===tl||r===il||r===rl||r===al||r===nl||r===Ss||r===sl)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(r===tl||r===il)return s===st?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(r===rl)return s===st?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC;if(r===al)return n.COMPRESSED_R11_EAC;if(r===nl)return n.COMPRESSED_SIGNED_R11_EAC;if(r===Ss)return n.COMPRESSED_RG11_EAC;if(r===sl)return n.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===ol||r===ll||r===hl||r===cl||r===ul||r===dl||r===pl||r===fl||r===ml||r===gl||r===vl||r===_l||r===Ml||r===xl)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(r===ol)return s===st?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===ll)return s===st?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===hl)return s===st?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===cl)return s===st?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===ul)return s===st?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===dl)return s===st?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===pl)return s===st?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===fl)return s===st?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===ml)return s===st?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===gl)return s===st?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===vl)return s===st?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===_l)return s===st?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Ml)return s===st?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===xl)return s===st?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Sl||r===yl||r===bl)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(r===Sl)return s===st?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===yl)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===bl)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Tl||r===El||r===ys||r===wl)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(r===Tl)return n.COMPRESSED_RED_RGTC1_EXT;if(r===El)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===ys)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===wl)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ea?e.UNSIGNED_INT_24_8:e[r]!==void 0?e[r]:null}return{convert:i}}var d1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p1=`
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

}`,f1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new zu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ut({vertexShader:d1,fragmentShader:p1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Bt(new La(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},m1=class extends Kr{constructor(e,t){super();let i=this,r=null,a=1,n=null,s="local-floor",o=1,l=null,h=null,c=null,d=null,u=null,p=null,v=typeof XRWebGLBinding<"u",_=new f1,f={},m=t.getContextAttributes(),w=null,L=null,R=[],b=[],T=new Qe,g=null,S=null,U=new mi;U.viewport=new wt;let I=new mi;I.viewport=new wt;let A=[U,I],N=new pm,O=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ee=R[Z];return ee===void 0&&(ee=new Eo,R[Z]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(Z){let ee=R[Z];return ee===void 0&&(ee=new Eo,R[Z]=ee),ee.getGripSpace()},this.getHand=function(Z){let ee=R[Z];return ee===void 0&&(ee=new Eo,R[Z]=ee),ee.getHandSpace()};function W(Z){let ee=b.indexOf(Z.inputSource);if(ee===-1)return;let fe=R[ee];fe!==void 0&&(fe.update(Z.inputSource,Z.frame,l||n),fe.dispatchEvent({type:Z.type,data:Z.inputSource}))}function E(){r.removeEventListener("select",W),r.removeEventListener("selectstart",W),r.removeEventListener("selectend",W),r.removeEventListener("squeeze",W),r.removeEventListener("squeezestart",W),r.removeEventListener("squeezeend",W),r.removeEventListener("end",E),r.removeEventListener("inputsourceschange",D);for(let Z=0;Z<R.length;Z++){let ee=b[Z];ee!==null&&(b[Z]=null,R[Z].disconnect(ee))}O=null,G=null,_.reset();for(let Z in f)delete f[Z];if(e.setRenderTarget(w),u=null,d=null,c=null,r=null,L=null,he.stop(),i.isPresenting=!1,e.setPixelRatio(g),e.setSize(T.width,T.height,!1),S!==null){let Z=S.camera;Z.fov=S.fov,Z.zoom=S.zoom,Z.updateProjectionMatrix(),S=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){a=Z,i.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){s=Z,i.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return c===null&&v&&(c=new XRWebGLBinding(r,t)),c},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(w=e.getRenderTarget(),r.addEventListener("select",W),r.addEventListener("selectstart",W),r.addEventListener("selectend",W),r.addEventListener("squeeze",W),r.addEventListener("squeezestart",W),r.addEventListener("squeezeend",W),r.addEventListener("end",E),r.addEventListener("inputsourceschange",D),m.xrCompatible!==!0&&await t.makeXRCompatible(),g=e.getPixelRatio(),e.getSize(T),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,fe=null,Ee=null;m.depth&&(Ee=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=m.stencil?sr:ur,fe=m.stencil?Ea:Xi);let ye={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:a};c=this.getBinding(),d=c.createProjectionLayer(ye),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),L=new ji(d.textureWidth,d.textureHeight,{format:Wi,type:bi,depthTexture:new Ra(d.textureWidth,d.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ee={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};u=new XRWebGLLayer(r,t,ee),r.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),L=new ji(u.framebufferWidth,u.framebufferHeight,{format:Wi,type:bi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(o),l=null,n=await r.requestReferenceSpace(s),he.setContext(r),he.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function D(Z){for(let ee=0;ee<Z.removed.length;ee++){let fe=Z.removed[ee],Ee=b.indexOf(fe);Ee>=0&&(b[Ee]=null,R[Ee].disconnect(fe))}for(let ee=0;ee<Z.added.length;ee++){let fe=Z.added[ee],Ee=b.indexOf(fe);if(Ee===-1){for(let oe=0;oe<R.length;oe++)if(oe>=b.length){b.push(fe),Ee=oe;break}else if(b[oe]===null){b[oe]=fe,Ee=oe;break}if(Ee===-1)break}let ye=R[Ee];ye&&ye.connect(fe)}}function F(Z,ee){ee===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ee.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let ee=Z.near,fe=Z.far;_.texture!==null&&(_.depthNear>0&&(ee=_.depthNear),_.depthFar>0&&(fe=_.depthFar)),N.near=I.near=U.near=ee,N.far=I.far=U.far=fe,(O!==N.near||G!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),O=N.near,G=N.far),N.layers.mask=Z.layers.mask|6,U.layers.mask=N.layers.mask&-5,I.layers.mask=N.layers.mask&-3;let Ee=Z.parent,ye=N.cameras;F(N,Ee);for(let oe=0;oe<ye.length;oe++)F(ye[oe],Ee);N.projectionMatrix.copy(U.projectionMatrix),N.projectionMatrixInverse.copy(U.projectionMatrixInverse),S===null&&Z.isPerspectiveCamera&&(S={camera:Z,fov:Z.fov,zoom:Z.zoom}),z(Z,N,Ee)};function z(Z,ee,fe){fe===null?Z.matrix.copy(ee.matrixWorld):(Z.matrix.copy(fe.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ee.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ee.projectionMatrix),Z.projectionMatrixInverse.copy(ee.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Rl*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&u===null))return o},this.setFoveation=function(Z){o=Z,d!==null&&(d.fixedFoveation=Z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(N)},this.getCameraTexture=function(Z){return f[Z]};let X=null;function ae(Z,ee){if(h=ee.getViewerPose(l||n),p=ee,h!==null){let fe=h.views;u!==null&&(e.setRenderTargetFramebuffer(L,u.framebuffer),e.setRenderTarget(L));let Ee=!1;fe.length!==N.cameras.length&&(N.cameras.length=0,Ee=!0);for(let oe=0;oe<fe.length;oe++){let Oe=fe[oe],We=null;if(u!==null)We=u.getViewport(Oe);else{let dt=c.getViewSubImage(d,Oe);We=dt.viewport,oe===0&&(e.setRenderTargetTextures(L,dt.colorTexture,dt.depthStencilTexture),e.setRenderTarget(L))}let Ae=A[oe];Ae===void 0&&(Ae=new mi,Ae.layers.enable(oe),Ae.viewport=new wt,A[oe]=Ae),Ae.matrix.fromArray(Oe.transform.matrix),Ae.matrix.decompose(Ae.position,Ae.quaternion,Ae.scale),Ae.projectionMatrix.fromArray(Oe.projectionMatrix),Ae.projectionMatrixInverse.copy(Ae.projectionMatrix).invert(),Ae.viewport.set(We.x,We.y,We.width,We.height),oe===0&&(N.matrix.copy(Ae.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ee===!0&&N.cameras.push(Ae)}let ye=r.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){c=i.getBinding();let oe=c.getDepthInformation(fe[0]);oe&&oe.isValid&&oe.texture&&_.init(oe,r.renderState)}if(ye&&ye.includes("camera-access")&&v){e.state.unbindTexture(),c=i.getBinding();for(let oe=0;oe<fe.length;oe++){let Oe=fe[oe].camera;if(Oe){let We=f[Oe];We||(We=new zu,f[Oe]=We);let Ae=c.getCameraImage(Oe);We.sourceTexture=Ae}}}}for(let fe=0;fe<R.length;fe++){let Ee=b[fe],ye=R[fe];Ee!==null&&ye!==void 0&&ye.update(Ee,ee,l||n)}X&&X(Z,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),p=null}let he=new Yu;he.setAnimationLoop(ae),this.setAnimationLoop=function(Z){X=Z},this.dispose=function(){}}},g1=new ut,od=new He;od.set(-1,0,0,0,1,0,0,0,1);function v1(e,t){function i(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function r(f,m){m.color.getRGB(f.fogColor.value,ju(e)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function a(f,m,w,L,R){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?n(f,m):m.isMeshLambertMaterial?(n(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(n(f,m),d(f,m)):m.isMeshPhongMaterial?(n(f,m),c(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(n(f,m),u(f,m),m.isMeshPhysicalMaterial&&p(f,m,R)):m.isMeshMatcapMaterial?(n(f,m),v(f,m)):m.isMeshDepthMaterial?n(f,m):m.isMeshDistanceMaterial?(n(f,m),_(f,m)):m.isMeshNormalMaterial?n(f,m):m.isLineBasicMaterial?(s(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?l(f,m,w,L):m.isSpriteMaterial?h(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function n(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,i(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,i(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,i(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Zt&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,i(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Zt&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,i(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,i(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,i(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let w=t.get(m),L=w.envMap,R=w.envMapRotation;L&&(f.envMap.value=L,f.envMapRotation.value.setFromMatrix4(g1.makeRotationFromEuler(R)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(od),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,i(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,i(m.aoMap,f.aoMapTransform))}function s(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,i(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,w,L){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*w,f.scale.value=L*.5,m.map&&(f.map.value=m.map,i(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,i(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,i(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,i(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function d(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function u(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,i(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,i(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,w){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,i(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,i(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,i(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,i(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,i(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,i(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Zt&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,i(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,i(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=w.texture,f.transmissionSamplerSize.value.set(w.width,w.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,i(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,i(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,i(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,i(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,i(m.specularIntensityMap,f.specularIntensityMapTransform))}function v(f,m){m.matcap&&(f.matcap.value=m.matcap)}function _(f,m){let w=t.get(m).light;f.referencePosition.value.setFromMatrixPosition(w.matrixWorld),f.nearDistance.value=w.shadow.camera.near,f.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function _1(e,t,i,r){let a={},n={};function s(w,L){let R=L.program;r.uniformBlockBinding(w,R,a[w.id])}function o(w,L){let R=a[w.id];R===void 0&&(v(w),R=l(w),a[w.id]=R,w.addEventListener("dispose",f));let b=L.program;r.updateUBOMapping(w,b);let T=t.render.frame;n[w.id]!==T&&(h(w),n[w.id]=T)}function l(w){let L=e.createBuffer(),R=w.__size,b=w.usage;return e.bindBuffer(e.UNIFORM_BUFFER,L),e.bufferData(e.UNIFORM_BUFFER,R,b),e.bindBuffer(e.UNIFORM_BUFFER,null),L}function h(w){let L=a[w.id],R=w.uniforms,b=w.__cache;e.bindBuffer(e.UNIFORM_BUFFER,L);for(let T=0,g=R.length;T<g;T++){let S=R[T];if(Array.isArray(S))for(let U=0,I=S.length;U<I;U++)c(S[U],T,U,b);else c(S,T,0,b)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function c(w,L,R,b){if(u(w,L,R,b)===!0){let T=w.__offset,g=w.value;if(Array.isArray(g)){let S=0;for(let U=0;U<g.length;U++){let I=g[U],A=_(I,!0);d(I,w.__data,S),S+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,w.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,T,w.__data)}}function d(w,L,R){typeof w=="number"||typeof w=="boolean"?L[R]=w:w.isMatrix3?(L[R]=w.elements[0],L[R+1]=w.elements[1],L[R+2]=w.elements[2],L[R+3]=0,L[R+4]=w.elements[3],L[R+5]=w.elements[4],L[R+6]=w.elements[5],L[R+7]=0,L[R+8]=w.elements[6],L[R+9]=w.elements[7],L[R+10]=w.elements[8],L[R+11]=0):ArrayBuffer.isView(w)?L.set(w.subarray(0,L.length-R),R):w.toArray(L,R)}function u(w,L,R,b){let T=w.value,g=L+"_"+R;if(Array.isArray(T)){b[g]===void 0&&(b[g]=[]);let S=b[g],U=!1;for(let I=0;I<T.length;I++)p(T[I],S,I)===!0&&(U=!0);return U}return p(T,b,g)}function p(w,L,R){if(L[R]===void 0)return typeof w=="number"||typeof w=="boolean"?L[R]=w:ArrayBuffer.isView(w)?L[R]=w.slice():L[R]=w.clone(),!0;{let b=L[R];if(typeof w=="number"||typeof w=="boolean"){if(b!==w)return L[R]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(b.equals(w)===!1)return b.copy(w),!0}}return!1}function v(w){let L=w.uniforms,R=0,b=16;for(let g=0,S=L.length;g<S;g++){let U=Array.isArray(L[g])?L[g]:[L[g]];for(let I=0,A=U.length;I<A;I++){let N=U[I],O=Array.isArray(N.value)?N.value:[N.value],G=Array.isArray(L[g])||Array.isArray(N.value),W=R;for(let D=0,F=O.length;D<F;D++){let z=O[D],X=_(z,G),ae=R%b,he=ae%X.boundary,Z=ae+he;R+=he,Z!==0&&b-Z<X.storage&&(R+=b-Z),D===0&&(W=R),R+=X.storage}let E=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new E((R-W)/Float32Array.BYTES_PER_ELEMENT),N.__offset=W}}let T=R%b;return T>0&&(R+=b-T),w.__size=R,w.__cache={},this}function _(w,L){let R={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(R.boundary=4,R.storage=4):w.isVector2?(R.boundary=8,R.storage=8):w.isVector3||w.isColor?(R.boundary=16,R.storage=12):w.isVector4?(R.boundary=16,R.storage=16):w.isMatrix3?(R.boundary=16,R.storage=48):w.isMatrix4?(R.boundary=16,R.storage=64):w.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(R.boundary=16,R.storage=w.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",w),L===!0&&(R.boundary=16,R.storage=Math.ceil(R.storage/16)*16),R}function f(w){let L=w.target;L.removeEventListener("dispose",f),e.deleteBuffer(a[L.id]),delete a[L.id],delete n[L.id]}function m(){for(let w in a)e.deleteBuffer(a[w]);a={},n={}}return{bind:s,update:o,dispose:m}}var M1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hi=null;function x1(){return Hi===null&&(Hi=new Cs(M1,16,16,Yr,qi),Hi.name="DFG_LUT",Hi.minFilter=Jt,Hi.magFilter=Jt,Hi.wrapS=or,Hi.wrapT=or,Hi.generateMipmaps=!1,Hi.needsUpdate=!0),Hi}var ld=class{constructor(e={}){let{canvas:t=ff(),context:i=null,depth:r=!0,stencil:a=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:d=!1,outputBufferType:u=bi}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=n;let v=u,_=new Set([Fl,kl,Ol]),f=new Set([bi,Xi,nn,Ea,Nl,Ul]),m=new Uint32Array(4),w=new Int32Array(4),L={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,b=null,T=[],g=[],S=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,I=!1,A=null,N=null,O=null,G=null;this._outputColorSpace=yi;let W=0,E=0,D=null,F=-1,z=null,X=new wt,ae=new wt,he=null,Z=new Ue(0),ee=0,fe=t.width,Ee=t.height,ye=1,oe=null,Oe=null,We=new wt(0,0,fe,Ee),Ae=new wt(0,0,fe,Ee),dt=!1,Gt=new As,mt=new Wf,Lt=!1,Ht=!1,wi=new ut,Rt=new K,Vt=new wt,di={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ei=!1;function Ai(){return D===null?ye:1}let j=i;function Ri(x,B){return t.getContext(x,B)}let ot,kt,de,pt,ke,Ve,jt,P,M,$,re,Q,me,pe,V,ne,xe,Le,k,se,te,ce,be;try{let x={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r188"),t.addEventListener("webglcontextlost",De,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),j===null){let B="webgl2";if(j=Ri(B,x),j===null)throw Ri(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Me()}catch(x){throw t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),Be("WebGLRenderer: "+x.message),x}function Me(){ot=new Tv(j),ot.init(),te=new u1(j,ot),kt=new pv(j,ot,e,te),de=new h1(j,ot),kt.reversedDepthBuffer&&d&&de.buffers.depth.setReversed(!0),N=j.createFramebuffer(),O=j.createFramebuffer(),G=j.createFramebuffer(),pt=new Av(j),ke=new Y_,Ve=new c1(j,ot,de,ke,kt,te,pt),jt=new bv(U),P=new Em(j),ce=new uv(j,P),M=new Ev(j,P,pt,ce),$=new Cv(j,M,P,ce,pt),Le=new Rv(j,kt,Ve),V=new fv(ke),re=new $_(U,jt,ot,kt,ce,V),Q=new v1(U,ke),me=new J_,pe=new r1(ot),xe=new cv(U,jt,de,$,p,o),ne=new l1(U,$,kt),be=new _1(j,pt,kt,de),k=new dv(j,ot,pt),se=new wv(j,ot,pt),pt.programs=re.programs,U.capabilities=kt,U.extensions=ot,U.properties=ke,U.renderLists=me,U.shadowMap=ne,U.state=de,U.info=pt}v!==bi&&(S=new Lv(v,t.width,t.height,s,r,a));let ie=new m1(U,j);this.xr=ie,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let x=ot.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=ot.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(x){x===void 0||x===ye||(ye=x,this.setSize(fe,Ee,!1))},this.getSize=function(x){return x.set(fe,Ee)},this.setSize=function(x,B,J=!0){if(ie.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}fe=x,Ee=B,t.width=Math.floor(x*ye),t.height=Math.floor(B*ye),J===!0&&(t.style.width=x+"px",t.style.height=B+"px"),S!==null&&S.setSize(t.width,t.height),this.setViewport(0,0,x,B)},this.getDrawingBufferSize=function(x){return x.set(fe*ye,Ee*ye).floor()},this.setDrawingBufferSize=function(x,B,J){fe=x,Ee=B,ye=J,t.width=Math.floor(x*J),t.height=Math.floor(B*J),S!==null&&S.setSize(t.width,t.height),this.setViewport(0,0,x,B)},this.setEffects=function(x){if(v===bi){Be("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let B=0;B<x.length;B++)if(x[B].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(X)},this.getViewport=function(x){return x.copy(We)},this.setViewport=function(x,B,J,Y){x.isVector4?We.set(x.x,x.y,x.z,x.w):We.set(x,B,J,Y),de.viewport(X.copy(We).multiplyScalar(Ai()).round())},this.getScissor=function(x){return x.copy(Ae)},this.setScissor=function(x,B,J,Y){x.isVector4?Ae.set(x.x,x.y,x.z,x.w):Ae.set(x,B,J,Y),de.scissor(ae.copy(Ae).multiplyScalar(Ai()).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(x){de.setScissorTest(dt=x)},this.setOpaqueSort=function(x){oe=x},this.setTransparentSort=function(x){Oe=x},this.getClearColor=function(x){return x.copy(xe.getClearColor())},this.setClearColor=function(){xe.setClearColor(...arguments)},this.getClearAlpha=function(){return xe.getClearAlpha()},this.setClearAlpha=function(){xe.setClearAlpha(...arguments)},this.clear=function(x=!0,B=!0,J=!0){let Y=0;if(x){let q=!1;if(D!==null){let le=D.texture.format;q=_.has(le)}if(q){let le=D.texture.type,ve=f.has(le),ge=xe.getClearColor(),Te=xe.getClearAlpha(),Fe=ge.r,je=ge.g,tt=ge.b;ve?(m[0]=Fe,m[1]=je,m[2]=tt,m[3]=Te,j.clearBufferuiv(j.COLOR,0,m)):(w[0]=Fe,w[1]=je,w[2]=tt,w[3]=Te,j.clearBufferiv(j.COLOR,0,w))}else Y|=j.COLOR_BUFFER_BIT}B&&(Y|=j.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(Y|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&j.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),A=x},this.dispose=function(){t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),S!==null&&S.dispose(),xe.dispose(),me.dispose(),pe.dispose(),Ve.dispose(),ke.dispose(),jt.dispose(),$.dispose(),M.dispose(),ce.dispose(),be.dispose(),re.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",xh),ie.removeEventListener("sessionend",Sh),Or.stop()};function De(x){x.preventDefault(),ec("WebGLRenderer: Context Lost."),I=!0}function Ye(){ec("WebGLRenderer: Context Restored."),I=!1;let x=pt.autoReset,B=ne.enabled,J=ne.autoUpdate,Y=ne.needsUpdate,q=ne.type;Me(),pt.autoReset=x,ne.enabled=B,ne.autoUpdate=J,ne.needsUpdate=Y,ne.type=q}function Ne(x){Be("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function Se(x){let B=x.target;B.removeEventListener("dispose",Se),et(B)}function et(x){lt(x),ke.remove(x)}function lt(x){let B=ke.get(x).programs;B!==void 0&&(B.forEach(function(J){re.releaseProgram(J)}),(x.isShaderMaterial||x.isNodeMaterial)&&re.releaseShaderCache(x))}this.renderBufferDirect=function(x,B,J,Y,q,le){B===null&&(B=di);let ve=q.isMesh&&q.matrixWorld.determinantAffine()<0,ge=pp(x,B,J,Y,q);de.setMaterial(Y,ve);let Te=J.index,Fe=1;if(Y.wireframe===!0){if(Te=M.getWireframeAttribute(J),Te===void 0)return;Fe=2}let je=J.drawRange,tt=J.attributes.position,Re=je.start*Fe,at=(je.start+je.count)*Fe;le!==null&&(Re=Math.max(Re,le.start*Fe),at=Math.min(at,(le.start+le.count)*Fe)),Te!==null?(Re=Math.max(Re,0),at=Math.min(at,Te.count)):tt!=null&&(Re=Math.max(Re,0),at=Math.min(at,tt.count));let xt=at-Re;if(xt<0||xt===1/0)return;ce.setup(q,Y,ge,J,Te);let ht,ft=k;if(Te!==null&&(ht=P.get(Te),ft=se,ft.setIndex(ht)),q.isMesh)Y.wireframe===!0?(de.setLineWidth(Y.wireframeLinewidth*Ai()),ft.setMode(j.LINES)):ft.setMode(j.TRIANGLES);else if(q.isLine){let St=Y.linewidth;St===void 0&&(St=1),de.setLineWidth(St*Ai()),q.isLineSegments?ft.setMode(j.LINES):q.isLineLoop?ft.setMode(j.LINE_LOOP):ft.setMode(j.LINE_STRIP)}else q.isPoints?ft.setMode(j.POINTS):q.isSprite&&ft.setMode(j.TRIANGLES);if(q.isBatchedMesh)if(ot.get("WEBGL_multi_draw"))ft.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let St=q._multiDrawStarts,Ce=q._multiDrawCounts,ti=q._multiDrawCount,kr=Te?P.get(Te).bytesPerElement:1,Fr=ke.get(Y).currentProgram.getUniforms();for(let Xt=0;Xt<ti;Xt++)Fr.setValue(j,"_gl_DrawID",Xt),ft.render(St[Xt]/kr,Ce[Xt])}else if(q.isInstancedMesh)ft.renderInstances(Re,xt,q.count);else if(J.isInstancedBufferGeometry){let St=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ce=Math.min(J.instanceCount,St);ft.renderInstances(Re,xt,Ce)}else ft.render(Re,xt)};function Mh(x,B,J,Y){A!==null&&x.isNodeMaterial&&A.setObject(Y,x),Lt===!0&&V.setState(x,J,!1),x.transparent===!0&&x.side===oi&&x.forceSinglePass===!1?(x.side=Zt,x.needsUpdate=!0,Ha(x,B,Y),x.side=qr,x.needsUpdate=!0,Ha(x,B,Y),x.side=oi):Ha(x,B,Y)}this.compile=function(x,B,J=null){J===null&&(J=x),A!==null&&A.renderStart(x,B,J),b=pe.get(J),b.init(B),g.push(b),J.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(b.pushLight(q),q.castShadow&&b.pushShadow(q))}),x!==J&&x.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(b.pushLight(q),q.castShadow&&b.pushShadow(q))}),b.setupLights(),A!==null&&A.updateLights(b.state.lightsArray),Ht=this.localClippingEnabled,Lt=V.init(this.clippingPlanes,Ht),Lt===!0&&V.setGlobalState(this.clippingPlanes,B),A!==null&&ne.render(b.state.shadowsArray,J,B);let Y=new Set;return x.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let le=q.material;if(le)if(Array.isArray(le))for(let ve=0;ve<le.length;ve++){let ge=le[ve];Mh(ge,J,B,q),Y.add(ge)}else Mh(le,J,B,q),Y.add(le)}),b=g.pop(),A!==null&&A.renderEnd(),Y},this.compileAsync=function(x,B,J=null){let Y=this.compile(x,B,J);return new Promise(q=>{function le(){if(Y.forEach(function(ve){let ge=ke.get(ve).currentProgram;(ge===void 0||ge.isReady())&&Y.delete(ve)}),Y.size===0){q(x);return}setTimeout(le,10)}ot.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let Zs=null;function up(x){Zs&&Zs(x)}function xh(){Or.stop()}function Sh(){Or.start()}let Or=new Yu;Or.setAnimationLoop(up),typeof self<"u"&&Or.setContext(self),this.setAnimationLoop=function(x){Zs=x,ie.setAnimationLoop(x),x===null?Or.stop():Or.start()},ie.addEventListener("sessionstart",xh),ie.addEventListener("sessionend",Sh),this.render=function(x,B){if(B!==void 0&&B.isCamera!==!0){Be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;A!==null&&A.renderStart(x,B);let J=ie.enabled===!0&&ie.isPresenting===!0,Y=S!==null&&(D===null||J)&&S.begin(U,D);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(S===null||S.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(B),B=ie.getCamera()),x.isScene===!0&&x.onBeforeRender(U,x,B,D),b=pe.get(x,g.length),b.init(B),b.state.textureUnits=Ve.getTextureUnits(),g.push(b),wi.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?mt.setFromArrayCamera(B):Gt.setFromProjectionMatrix(wi,Ii,B.reversedDepth),Ht=this.localClippingEnabled,Lt=V.init(this.clippingPlanes,Ht),R=me.get(x,T.length),R.init(),T.push(R),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let le=U.xr.getDepthSensingMesh();le!==null&&Qs(le,B,-1/0,U.sortObjects)}Qs(x,B,0,U.sortObjects),R.finish(),A!==null&&A.updateLights(b.state.lightsArray),U.sortObjects===!0&&R.sort(oe,Oe),ei=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,ei&&xe.addToRenderList(R,x),this.info.autoReset===!0&&this.info.reset(),Lt===!0&&V.beginShadows();let q=b.state.shadowsArray;if(ne.render(q,x,B),Lt===!0&&V.endShadows(),(Y&&S.hasRenderPass())===!1){let le=R.opaque,ve=R.transmissive;if(b.setupLights(),B.isArrayCamera){let ge=B.cameras;if(ve.length>0)for(let Te=0,Fe=ge.length;Te<Fe;Te++){let je=ge[Te];bh(le,ve,x,je)}ei&&xe.render(x);for(let Te=0,Fe=ge.length;Te<Fe;Te++){let je=ge[Te];yh(R,x,je,je.viewport)}}else ve.length>0&&bh(le,ve,x,B),ei&&xe.render(x),yh(R,x,B)}D!==null&&E===0&&(Ve.updateMultisampleRenderTarget(D),Ve.updateRenderTargetMipmap(D)),Y&&S.end(U),x.isScene===!0&&x.onAfterRender(U,x,B),ce.resetDefaultState(),F=-1,z=null,g.pop(),g.length>0?(b=g[g.length-1],Ve.setTextureUnits(b.state.textureUnits),Lt===!0&&V.setGlobalState(U.clippingPlanes,b.state.camera)):b=null,T.pop(),T.length>0?R=T[T.length-1]:R=null,A!==null&&A.renderEnd()};function Qs(x,B,J,Y){if(x.visible===!1)return;if(x.layers.test(B.layers)){if(x.isGroup)J=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(B);else if(x.isLight)b.pushLight(x),x.castShadow&&b.pushShadow(x);else if(x.isSprite){let le=B.isArrayCamera?mt:Gt;if(!x.frustumCulled||x.intersectsFrustum(le)){Y&&Vt.setFromMatrixPosition(x.matrixWorld).applyMatrix4(wi);let ve=$.update(x),ge=x.material;ge.visible&&R.push(x,ve,ge,J,Vt.z,null,B)}}else if(x.isMesh||x.isLine||x.isPoints){let le=B.isArrayCamera?mt:Gt;if(!x.frustumCulled||x.intersectsFrustum(le)){let ve=$.update(x),ge=x.material;if(Y&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Vt.copy(x.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Vt.copy(ve.boundingSphere.center)),Vt.applyMatrix4(x.matrixWorld).applyMatrix4(wi)),Array.isArray(ge)){let Te=ve.groups;for(let Fe=0,je=Te.length;Fe<je;Fe++){let tt=Te[Fe],Re=ge[tt.materialIndex];Re&&Re.visible&&R.push(x,ve,Re,J,Vt.z,tt,B)}}else ge.visible&&R.push(x,ve,ge,J,Vt.z,null,B)}}}let q=x.children;for(let le=0,ve=q.length;le<ve;le++)Qs(q[le],B,J,Y)}function yh(x,B,J,Y){let{opaque:q,transmissive:le,transparent:ve}=x;b.setupLightsView(J),Lt===!0&&V.setGlobalState(U.clippingPlanes,J),Y&&de.viewport(X.copy(Y)),q.length>0&&Cn(q,B,J),le.length>0&&Cn(le,B,J),ve.length>0&&Cn(ve,B,J),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function bh(x,B,J,Y){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Y.id]===void 0){let tt=ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Y.id]=new ji(1,1,{generateMipmaps:!0,type:tt?qi:bi,minFilter:Ta,samples:Math.max(4,kt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ze.workingColorSpace})}let q=b.state.transmissionRenderTarget[Y.id],le=Y.viewport||X;q.setSize(le.z*U.transmissionResolutionScale,le.w*U.transmissionResolutionScale);let ve=U.getRenderTarget(),ge=U.getActiveCubeFace(),Te=U.getActiveMipmapLevel();U.setRenderTarget(q),U.getClearColor(Z),ee=U.getClearAlpha(),ee<1&&U.setClearColor(16777215,.5),U.clear(),ei&&xe.render(J);let Fe=U.toneMapping;U.toneMapping=hr;let je=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),b.setupLightsView(Y),Lt===!0&&V.setGlobalState(U.clippingPlanes,Y),Cn(x,J,Y),Ve.updateMultisampleRenderTarget(q),Ve.updateRenderTargetMipmap(q),ot.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let Re=0,at=B.length;Re<at;Re++){let xt=B[Re],{object:ht,geometry:ft,material:St,group:Ce}=xt;if(St.side===oi&&ht.layers.test(Y.layers)){let ti=St.side;St.side=Zt,St.needsUpdate=!0,Th(ht,J,Y,ft,St,Ce),St.side=ti,St.needsUpdate=!0,tt=!0}}tt===!0&&(Ve.updateMultisampleRenderTarget(q),Ve.updateRenderTargetMipmap(q))}U.setRenderTarget(ve,ge,Te),U.setClearColor(Z,ee),je!==void 0&&(Y.viewport=je),U.toneMapping=Fe}function Cn(x,B,J){let Y=B.isScene===!0?B.overrideMaterial:null;for(let q=0,le=x.length;q<le;q++){let ve=x[q],{object:ge,geometry:Te,group:Fe}=ve,je=ve.material;je.allowOverride===!0&&Y!==null&&(je=Y),ge.layers.test(J.layers)&&Th(ge,B,J,Te,je,Fe)}}function Th(x,B,J,Y,q,le){A!==null&&q.isNodeMaterial&&A.setObject(x,q),x.onBeforeRender(U,B,J,Y,q,le),x.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),q.onBeforeRender(U,B,J,Y,x,le),q.transparent===!0&&q.side===oi&&q.forceSinglePass===!1?(q.side=Zt,q.needsUpdate=!0,U.renderBufferDirect(J,B,Y,q,x,le),q.side=qr,q.needsUpdate=!0,U.renderBufferDirect(J,B,Y,q,x,le),q.side=oi):U.renderBufferDirect(J,B,Y,q,x,le),x.onAfterRender(U,B,J,Y,q,le)}function Eh(x){let B=0;for(let J of x)J.texture!==null&&B++;return B}function Ha(x,B,J){B.isScene!==!0&&(B=di);let Y=ke.get(x),q=b.state.lights,le=b.state.shadowsArray,ve=q.state.version,ge=re.getParameters(x,q.state,le,B,J,b.state.lightProbeGridArray),Te=re.getProgramCacheKey(ge),Fe=Y.programs;Y.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?B.environment:null,Y.fog=B.fog;let je=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;Y.envMap=jt.get(x.envMap||Y.environment,je),Y.envMapRotation=Y.environment!==null&&x.envMap===null?B.environmentRotation:x.envMapRotation,Fe===void 0&&(x.addEventListener("dispose",Se),Fe=new Map,Y.programs=Fe,Y.programVariants=new Map);let tt=Fe.get(Te);if(tt!==void 0){if(Y.currentProgram===tt&&Y.lightsStateVersion===ve)return Ah(x,ge),tt}else ge.uniforms=re.getUniforms(x),A!==null&&x.isNodeMaterial&&A.build(x,J,ge),x.onBeforeCompile(ge,U),tt=re.acquireProgram(ge,Te),Fe.set(Te,tt),Y.uniforms=ge.uniforms;let Re=Y.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Re.clippingPlanes=V.uniform),Ah(x,ge),Y.needsLights=mp(x),Y.lightsStateVersion=ve,Y.needsLights&&(Re.ambientLightColor.value=q.state.ambient,Re.sunLights.value=q.state.sun,Re.sunLightShadows.value=q.state.sunShadow,Re.directionalLights.value=q.state.directional,Re.directionalLightShadows.value=q.state.directionalShadow,Re.spotLights.value=q.state.spot,Re.spotLightShadows.value=q.state.spotShadow,Re.rectAreaLights.value=q.state.rectArea,Re.ltc_1.value=q.state.rectAreaLTC1,Re.ltc_2.value=q.state.rectAreaLTC2,Re.pointLights.value=q.state.point,Re.pointLightShadows.value=q.state.pointShadow,Re.hemisphereLights.value=q.state.hemi,Re.sunShadowMatrix.value=q.state.sunShadowMatrix,Re.sunShadowCascade.value=q.state.sunShadowCascade,Re.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Re.spotLightMatrix.value=q.state.spotLightMatrix,Re.spotLightMap.value=q.state.spotLightMap,Re.pointShadowMatrix.value=q.state.pointShadowMatrix),Y.numLightProbeGrids=Eh(b.state.lightProbeGridArray),Y.currentProgram=tt,Y.uniformsList=null,tt}function dp(x,B,J,Y,q){let le=ke.get(x),ve=le.currentProgram.id+","+Y+","+q,ge=le.programVariants.get(ve);return ge===void 0?(ge=Ha(x,B,J),le.programVariants.set(ve,ge)):(le.currentProgram=ge,le.uniformsList=null,le.outputColorSpace=Y,le.toneMapping=q),ge}function wh(x){if(x.uniformsList===null){let B=x.currentProgram.getUniforms();x.uniformsList=xs.seqWithValue(B.seq,x.uniforms)}return x.uniformsList}function Ah(x,B){let J=ke.get(x);J.outputColorSpace=B.outputColorSpace,J.batching=B.batching,J.batchingColor=B.batchingColor,J.instancing=B.instancing,J.instancingColor=B.instancingColor,J.instancingMorph=B.instancingMorph,J.skinning=B.skinning,J.morphTargets=B.morphTargets,J.morphNormals=B.morphNormals,J.morphColors=B.morphColors,J.morphTargetsCount=B.morphTargetsCount,J.numClippingPlanes=B.numClippingPlanes,J.numIntersection=B.numClipIntersection,J.vertexAlphas=B.vertexAlphas,J.vertexTangents=B.vertexTangents,J.toneMapping=B.toneMapping}function pp(x,B,J,Y,q){B.isScene!==!0&&(B=di),Ve.resetTextureUnits();let le=B.fog,ve=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?B.environment:null,ge=D===null?U.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Ze.workingColorSpace,Te=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Fe=jt.get(Y.envMap||ve,Te),je=Y.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,tt=!!J.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Re=!!J.morphAttributes.position,at=!!J.morphAttributes.normal,xt=!!J.morphAttributes.color,ht=hr;Y.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(ht=U.toneMapping);let ft=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,St=ft!==void 0?ft.length:0,Ce=ke.get(Y),ti=b.state.lights;if(Lt===!0&&(Ht===!0||x!==z)){let ct=x===z&&Y.id===F;V.setState(Y,x,ct)}let kr=!1,Fr=!1;Y.version===Ce.__version?Ce.needsLights&&Ce.lightsStateVersion!==ti.state.version||q.isBatchedMesh&&Ce.batching===!1||!q.isBatchedMesh&&Ce.batching===!0||q.isBatchedMesh&&Ce.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ce.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ce.instancing===!1||!q.isInstancedMesh&&Ce.instancing===!0||q.isSkinnedMesh&&Ce.skinning===!1||!q.isSkinnedMesh&&Ce.skinning===!0||q.isInstancedMesh&&Ce.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ce.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ce.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ce.instancingMorph===!1&&q.morphTexture!==null||Ce.envMap!==Fe||Y.fog===!0&&Ce.fog!==le||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==V.numPlanes||Ce.numIntersection!==V.numIntersection)||Ce.vertexAlphas!==je||Ce.vertexTangents!==tt||Ce.morphTargets!==Re||Ce.morphNormals!==at||Ce.morphColors!==xt||Ce.morphTargetsCount!==St||Ce.numLightProbeGrids!==Eh(b.state.lightProbeGridArray)?kr=!0:(Ce.outputColorSpace!==ge||Ce.toneMapping!==ht)&&(Fr=!0):(kr=!0,Ce.__version=Y.version);let Xt=Ce.currentProgram;(kr===!0||Fr===!0)&&(Xt=Fr===!0?dp(Y,B,q,ge,ht):Ha(Y,B,q),A&&Y.isNodeMaterial&&A.onUpdateProgram(Y,Xt,Ce));let Pn=!1,mr=!1,Br=!1,it=Xt.getUniforms(),Ft=Ce.uniforms;if(de.useProgram(Xt.program)&&(Pn=!0,mr=!0,Br=!0),Y.id!==F&&(F=Y.id,mr=!0),Pn||z!==x){de.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),it.setValue(j,"projectionMatrix",x.projectionMatrix),it.setValue(j,"viewMatrix",x.matrixWorldInverse);let ct=it.map.cameraPosition;ct!==void 0&&ct.setValue(j,Rt.setFromMatrixPosition(x.matrixWorld)),kt.logarithmicDepthBuffer&&it.setValue(j,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&it.setValue(j,"isOrthographic",x.isOrthographicCamera===!0),z!==x&&(z=x,mr=!0,Br=!0)}if(Ce.needsLights&&(ti.state.sunShadowMap.length>0&&it.setValue(j,"sunShadowMap",ti.state.sunShadowMap,Ve),ti.state.directionalShadowMap.length>0&&it.setValue(j,"directionalShadowMap",ti.state.directionalShadowMap,Ve),ti.state.spotShadowMap.length>0&&it.setValue(j,"spotShadowMap",ti.state.spotShadowMap,Ve),ti.state.pointShadowMap.length>0&&it.setValue(j,"pointShadowMap",ti.state.pointShadowMap,Ve)),q.isSkinnedMesh){it.setOptional(j,q,"bindMatrix"),it.setOptional(j,q,"bindMatrixInverse");let ct=q.skeleton;ct&&(ct.boneTexture===null&&ct.computeBoneTexture(),it.setValue(j,"boneTexture",ct.boneTexture,Ve))}q.isBatchedMesh&&(it.setOptional(j,q,"batchingTexture"),it.setValue(j,"batchingTexture",q._matricesTexture,Ve),it.setOptional(j,q,"batchingIdTexture"),it.setValue(j,"batchingIdTexture",q._indirectTexture,Ve),it.setOptional(j,q,"batchingColorTexture"),q._colorsTexture!==null&&it.setValue(j,"batchingColorTexture",q._colorsTexture,Ve));let Ci=J.morphAttributes;if((Ci.position!==void 0||Ci.normal!==void 0||Ci.color!==void 0)&&Le.update(q,J,Xt),(mr||Ce.receiveShadow!==q.receiveShadow)&&(Ce.receiveShadow=q.receiveShadow,it.setValue(j,"receiveShadow",q.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&B.environment!==null&&(Ft.envMapIntensity.value=B.environmentIntensity),Ft.dfgLUT!==void 0&&(Ft.dfgLUT.value=x1()),mr){if(it.setValue(j,"toneMappingExposure",U.toneMappingExposure),Ce.needsLights&&fp(Ft,Br),le&&Y.fog===!0&&Q.refreshFogUniforms(Ft,le),Q.refreshMaterialUniforms(Ft,Y,ye,Ee,b.state.transmissionRenderTarget[x.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){let ct=L,qt=0;for(let ki of b.state.lightProbeGridArray)ki.texture!==null&&(ct.textures[qt]=ki.texture,ct.min[qt]=ki.boundingBox.min,ct.max[qt]=ki.boundingBox.max,ct.resolution[qt]=ki.resolution,ct.intensity[qt]=ki.intensity,qt++);for(let ki in ct)ct[ki].length=qt;Ft.probesSH.value=ct.textures,Ft.probesMin.value=ct.min,Ft.probesMax.value=ct.max,Ft.probesResolution.value=ct.resolution,Ft.probesIntensity.value=ct.intensity}xs.upload(j,wh(Ce),Ft,Ve)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(xs.upload(j,wh(Ce),Ft,Ve),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&it.setValue(j,"center",q.center),it.setValue(j,"modelViewMatrix",q.modelViewMatrix),it.setValue(j,"normalMatrix",q.normalMatrix),it.setValue(j,"modelMatrix",q.matrixWorld),Y.uniformsGroups!==void 0){let ct=Y.uniformsGroups;for(let qt=0,ki=ct.length;qt<ki;qt++){let Ch=ct[qt];be.update(Ch,Xt),be.bind(Ch,Xt)}}return Xt}function fp(x,B){x.ambientLightColor.needsUpdate=B,x.sunLights.needsUpdate=B,x.sunLightShadows.needsUpdate=B,x.directionalLights.needsUpdate=B,x.directionalLightShadows.needsUpdate=B,x.pointLights.needsUpdate=B,x.pointLightShadows.needsUpdate=B,x.spotLights.needsUpdate=B,x.spotLightShadows.needsUpdate=B,x.rectAreaLights.needsUpdate=B,x.hemisphereLights.needsUpdate=B}function mp(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(x,B,J){let Y=ke.get(x);Y.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),ke.get(x.texture).__webglTexture=B,ke.get(x.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:J,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,B){let J=ke.get(x);J.__webglFramebuffer=B,J.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(x,B=0,J=0){D=x,W=B,E=J;let Y=null,q=!1,le=!1;if(x){let ve=ke.get(x);if(ve.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(j.FRAMEBUFFER,ve.__webglFramebuffer),X.copy(x.viewport),ae.copy(x.scissor),he=x.scissorTest,de.viewport(X),de.scissor(ae),de.setScissorTest(he),F=-1;return}else if(ve.__webglFramebuffer===void 0)Ve.setupRenderTarget(x);else if(ve.__hasExternalTextures)Ve.rebindTextures(x,ke.get(x.texture).__webglTexture,ke.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let Fe=x.depthTexture;if(ve.__boundDepthTexture!==Fe){if(Fe!==null&&ke.has(Fe)&&(x.width!==Fe.image.width||x.height!==Fe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(x)}}let ge=x.texture;(ge.isData3DTexture||ge.isDataArrayTexture||ge.isCompressedArrayTexture)&&(le=!0);let Te=ke.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Te[B])?Y=Te[B][J]:Y=Te[B],q=!0):x.samples>0&&Ve.useMultisampledRTT(x)===!1?Y=ke.get(x).__webglMultisampledFramebuffer:Array.isArray(Te)?Y=Te[J]:Y=Te,X.copy(x.viewport),ae.copy(x.scissor),he=x.scissorTest}else X.copy(We).multiplyScalar(ye).round(),ae.copy(Ae).multiplyScalar(ye).round(),he=dt;if(J!==0&&(Y=N),de.bindFramebuffer(j.FRAMEBUFFER,Y)&&de.drawBuffers(x,Y),de.viewport(X),de.scissor(ae),de.setScissorTest(he),q){let ve=ke.get(x.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+B,ve.__webglTexture,J)}else if(le){let ve=B;for(let ge=0;ge<x.textures.length;ge++){let Te=ke.get(x.textures[ge]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+ge,Te.__webglTexture,J,ve)}}else if(x!==null&&J!==0){let ve=ke.get(x.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,ve.__webglTexture,J)}F=-1};function Rh(x){let B=ke.get(x);return(B.__readFormat!==x.format||B.__readType!==x.type)&&(B.__readFormat=x.format,B.__readType=x.type,B.__formatReadable=kt.textureFormatReadable(x.format),B.__typeReadable=kt.textureTypeReadable(x.type)),B}this.readRenderTargetPixels=function(x,B,J,Y,q,le,ve,ge=0){if(!(x&&x.isWebGLRenderTarget)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=ke.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ve!==void 0&&(Te=Te[ve]),Array.isArray(Te)&&(Te=Te[0]),Te){let Fe=de.getBoundFramebuffer(j.READ_FRAMEBUFFER);de.bindFramebuffer(j.READ_FRAMEBUFFER,Te);try{let je=x.textures[ge],tt=je.format,Re=je.type;x.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+ge);let at=Rh(je);if(at.__formatReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(at.__typeReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=x.width-Y&&J>=0&&J<=x.height-q&&j.readPixels(B,J,Y,q,te.convert(tt),te.convert(Re),le)}finally{de.bindFramebuffer(j.READ_FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(x,B,J,Y,q,le,ve,ge=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=ke.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ve!==void 0&&(Te=Te[ve]),Array.isArray(Te)&&(Te=Te[0]),Te)if(B>=0&&B<=x.width-Y&&J>=0&&J<=x.height-q){let Fe=de.getBoundFramebuffer(j.READ_FRAMEBUFFER);de.bindFramebuffer(j.READ_FRAMEBUFFER,Te);let je=x.textures[ge],tt=je.format,Re=je.type;x.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+ge);let at=Rh(je);if(at.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(at.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xt=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,xt),j.bufferData(j.PIXEL_PACK_BUFFER,le.byteLength,j.STREAM_READ),j.readPixels(B,J,Y,q,te.convert(tt),te.convert(Re),0),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),de.bindFramebuffer(j.READ_FRAMEBUFFER,Fe);let ht=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await mf(j,ht,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,xt),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,le),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),j.deleteBuffer(xt),j.deleteSync(ht),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,B=null,J=0){let Y=Math.pow(2,-J),q=Math.floor(x.image.width*Y),le=Math.floor(x.image.height*Y),ve=B!==null?B.x:0,ge=B!==null?B.y:0;Ve.setTexture2D(x,0),de.activeTexture(j.TEXTURE0),j.copyTexSubImage2D(j.TEXTURE_2D,J,0,0,ve,ge,q,le),de.unbindTexture()},this.copyTextureToTexture=function(x,B,J=null,Y=null,q=0,le=0){let ve,ge,Te,Fe,je,tt,Re,at,xt,ht=x.isCompressedTexture?x.mipmaps[le]:x.image;if(J!==null)ve=J.max.x-J.min.x,ge=J.max.y-J.min.y,Te=J.isBox3?J.max.z-J.min.z:1,Fe=J.min.x,je=J.min.y,tt=J.isBox3?J.min.z:0;else{let it=Math.pow(2,-q);ve=Math.floor(x.width*it),ge=Math.floor(x.height*it),x.isDataArrayTexture?Te=ht.depth:x.isData3DTexture?Te=Math.floor(ht.depth*it):Te=1,Fe=0,je=0,tt=0}Y!==null?(Re=Y.x,at=Y.y,xt=Y.z):(Re=0,at=0,xt=0);let ft=te.convert(B.format),St=te.convert(B.type),Ce;B.isData3DTexture?(Ve.setTexture3D(B,0),Ce=j.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Ve.setTexture2DArray(B,0),Ce=j.TEXTURE_2D_ARRAY):(Ve.setTexture2D(B,0),Ce=j.TEXTURE_2D),de.activeTexture(j.TEXTURE0),de.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,B.flipY),de.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),de.pixelStorei(j.UNPACK_ALIGNMENT,B.unpackAlignment);let ti=de.getParameter(j.UNPACK_ROW_LENGTH),kr=de.getParameter(j.UNPACK_IMAGE_HEIGHT),Fr=de.getParameter(j.UNPACK_SKIP_PIXELS),Xt=de.getParameter(j.UNPACK_SKIP_ROWS),Pn=de.getParameter(j.UNPACK_SKIP_IMAGES);de.pixelStorei(j.UNPACK_ROW_LENGTH,ht.width),de.pixelStorei(j.UNPACK_IMAGE_HEIGHT,ht.height),de.pixelStorei(j.UNPACK_SKIP_PIXELS,Fe),de.pixelStorei(j.UNPACK_SKIP_ROWS,je),de.pixelStorei(j.UNPACK_SKIP_IMAGES,tt);let mr=x.isDataArrayTexture||x.isData3DTexture,Br=B.isDataArrayTexture||B.isData3DTexture;if(x.isDepthTexture){let it=ke.get(x),Ft=ke.get(B),Ci=ke.get(it.__renderTarget),ct=ke.get(Ft.__renderTarget);de.bindFramebuffer(j.READ_FRAMEBUFFER,Ci.__webglFramebuffer),de.bindFramebuffer(j.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let qt=0;qt<Te;qt++)mr&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,ke.get(x).__webglTexture,q,tt+qt),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,ke.get(B).__webglTexture,le,xt+qt)),j.blitFramebuffer(Fe,je,Fe+ve,je+ge,Re,at,Re+ve,at+ge,j.DEPTH_BUFFER_BIT,j.NEAREST);de.bindFramebuffer(j.READ_FRAMEBUFFER,null),de.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(q!==0||x.isRenderTargetTexture||ke.has(x)){let it=ke.get(x),Ft=ke.get(B);de.bindFramebuffer(j.READ_FRAMEBUFFER,O),de.bindFramebuffer(j.DRAW_FRAMEBUFFER,G);for(let Ci=0;Ci<Te;Ci++)mr?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,it.__webglTexture,q,tt+Ci):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,it.__webglTexture,q),Br?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Ft.__webglTexture,le,xt+Ci):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Ft.__webglTexture,le),q!==0?j.blitFramebuffer(Fe,je,Fe+ve,je+ge,Re,at,Re+ve,at+ge,j.COLOR_BUFFER_BIT,j.NEAREST):Br?j.copyTexSubImage3D(Ce,le,Re,at,xt+Ci,Fe,je,ve,ge):j.copyTexSubImage2D(Ce,le,Re,at,Fe,je,ve,ge);de.bindFramebuffer(j.READ_FRAMEBUFFER,null),de.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else Br?x.isDataTexture||x.isData3DTexture?j.texSubImage3D(Ce,le,Re,at,xt,ve,ge,Te,ft,St,ht.data):B.isCompressedArrayTexture?j.compressedTexSubImage3D(Ce,le,Re,at,xt,ht.width,ht.height,Te,ft,ht.data):j.texSubImage3D(Ce,le,Re,at,xt,ve,ge,Te,ft,St,ht):x.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,le,Re,at,ve,ge,ft,St,ht.data):x.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,le,Re,at,ht.width,ht.height,ft,ht.data):j.texSubImage2D(j.TEXTURE_2D,le,Re,at,ve,ge,ft,St,ht);de.pixelStorei(j.UNPACK_ROW_LENGTH,ti),de.pixelStorei(j.UNPACK_IMAGE_HEIGHT,kr),de.pixelStorei(j.UNPACK_SKIP_PIXELS,Fr),de.pixelStorei(j.UNPACK_SKIP_ROWS,Xt),de.pixelStorei(j.UNPACK_SKIP_IMAGES,Pn),le===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&j.generateMipmap(Ce),de.unbindTexture()},this.initRenderTarget=function(x){ke.get(x).__webglFramebuffer===void 0&&Ve.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?Ve.setTextureCube(x,0):x.isData3DTexture?Ve.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?Ve.setTexture2DArray(x,0):Ve.setTexture2D(x,0),de.unbindTexture()},this.resetState=function(){W=0,E=0,D=null,de.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}};var Pt=(e,t,i)=>new K(e,t,i),hi=e=>new Ue(e).convertLinearToSRGB(),hd=Pt(-.5,.72,.48).normalize(),Qt=e=>Pt(e[0],e[1],e[2]),dr=2048,Rr=Fi+2,y1=[0,1,2,3,5,6,8,9],$l=`uniform vec3 inks[5]; uniform float style; uniform float tm;
vec2 stir(vec2 p){ for(int i=0;i<4;i++){ float f=float(i); p+=vec2(sin(p.y*(1.25+f*.42)+tm*.10+f*2.1),cos(p.x*(1.1+f*.38)-tm*.08+f*1.3))*(.52/(1.+f*.42)); } return p; }
vec3 paper(vec2 p){ vec2 q=stir(p); if(style>.5&&style<1.5){ q.x+=.55*abs(fract(q.y*.62)*2.-1.); q.y+=.20*sin(q.x*3.2); } float v=q.x*1.15+.55*sin(q.y*1.3); if(style>1.5) v=length(fract(q*.62)-.5)*2.9+floor(q.x*.62)*1.7+floor(q.y*.62)*2.3+.12*q.x;
  float b=v*1.9, w=fwidth(b), f=fract(b); int i=int(mod(floor(b),5.)), j=int(mod(floor(b)+4.,5.)); float th=.5; vec3 c=mix(inks[j],inks[i],smoothstep(0.,clamp(w*1.3,.015,1.),f)); float vein=smoothstep(.055+w,.055-w*.3,abs(f-.32)); c=mix(c,inks[2],vein*.75); vec3 avg=(inks[0]+inks[1]+inks[2]+inks[3]+inks[4])*.2; return mix(c,avg,smoothstep(.35,1.3,w)); }`,pn="uniform vec3 sky1,sky2,sun; vec3 env(vec3 d){ vec3 c=mix(sky2,sky1,smoothstep(-.05,.85,d.y)); c=mix(c,sky2*.62,smoothstep(.0,-.7,d.y)); float s=max(dot(d,sun),0.); c+=vec3(1.,.96,.86)*(smoothstep(.93,.97,s)*1.15+pow(s,6.)*.22); vec2 w=d.xz/max(.12,d.y+.35); float win=smoothstep(.62,.56,abs(w.x-.75))*smoothstep(.62,.56,abs(w.y+.35))*step(0.,d.y); c+=win*vec3(.5,.52,.55); return c; }",b1="float h2(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); } float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }",T1=`precision highp float; varying vec3 wp; uniform vec3 ctr,a,b,c; uniform float al; uniform mat3 inv; uniform int kind; uniform float tm; ${pn}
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
  float sp=max(dot(Rf,sun),0.); res+=vec3(1.,.98,.92)*(smoothstep(.985,.993,sp)*.95+pow(sp,30.)*.25); gl_FragColor=vec4(al<1.?mix(res,vec3(1.),.12+.4*fr):res,min(1.,al+fr*.6)); }`,E1="varying vec3 wp; void main(){ vec4 p=modelMatrix*vec4(position,1.); wp=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",Ds=class{constructor(t){this.c=t;let i=this.r=new ld({canvas:t,antialias:!0,powerPreference:"high-performance"});i.outputColorSpace=wa,this.pr=Math.min(devicePixelRatio||1,1.75),i.setPixelRatio(this.pr),this.s=new Gl,this.cam=new mi(62,1,.2,4e3),this.cp=Pt(0,0,0),this.ct=Pt(0,0,0),this.cu=Pt(0,1,0),this.shake=0,this.slow=0;let r=this.u={inks:{value:Array.from({length:5},()=>new Ue)},style:{value:0},tm:{value:0},sky1:{value:new Ue},sky2:{value:new Ue},sun:{value:hd},w0:{value:new Ue},w1:{value:new Ue},rail:{value:new Ue},dark:{value:new Ue},front:{value:1e6},map:{value:0},fin:{value:0},sta:{value:0},fog:{value:new Qe(150,620)},rip:{value:Array.from({length:6},()=>Pt(0,0,99))},inkT:{value:null},inkW:{value:Rr},mine:{value:new Ue},ps:{value:-99}},a=(l,h,c)=>{let d=new Bt(l,h);return d.frustumCulled=!1,d.renderOrder=c||0,this.s.add(d),d};this.sky=a(new hn(900,24,16),new Ut({uniforms:r,side:Zt,depthWrite:!1,vertexShader:"varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position.z=gl_Position.w*.99999; }",fragmentShader:`precision highp float; varying vec3 d; ${$l} ${pn} void main(){ vec3 n=normalize(d); vec3 c=mix(sky2,sky1,smoothstep(.0,.62,n.y)); vec2 p=n.xz/(n.y+.42)*2.1+7.; vec2 q=stir(p); float v=q.x*1.3+.6*sin(q.y*1.2), f=fract(v), w=fwidth(v); float band=smoothstep(0.,w+.02,f)*smoothstep(.55+w,.55,f); c=mix(c,mix(sky1,vec3(1.),.30),band*.34*smoothstep(.02,.22,n.y)); float s=max(dot(n,sun),0.); c=mix(c,vec3(1.,.98,.9),smoothstep(.9915,.993,s)*.95); c+=vec3(1.,.9,.7)*pow(s,9.)*.16; gl_FragColor=vec4(c,1.); }`}),-5),this.sheet=a(new La(2,2,1,1),new Ut({uniforms:r,vertexShader:"varying vec3 w; void main(){ vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:`precision highp float; varying vec3 w; ${$l} uniform vec3 sky1,sky2,sun; uniform float map; uniform vec2 fog; uniform vec3 rip[6]; void main(){ vec2 p=w.xz*.021; float gl=0.; for(int i=0;i<6;i++){ float t=rip[i].z; if(t<3.){ vec2 e=w.xz-rip[i].xy; float l=length(e), k=sin((l-t*13.)*.9)*exp(-abs(l-t*13.)*.16)*(1.-t/3.); p+=normalize(e+.001)*k*.10; gl+=k; } } vec3 c=paper(p); float dist=length(cameraPosition-w); vec3 V=normalize(cameraPosition-w); c+=max(0.,gl)*.12; c=mix(c,sky1,.18*pow(1.-max(V.y,0.),3.)); c=mix(c,inks[1],map*.72); c=mix(c,sky2,smoothstep(fog.x,fog.y,dist)*.92*(1.-map)); gl_FragColor=vec4(c,1.); }`}),-4),this.wood=new Ut({uniforms:r,side:oi,vertexShader:"attribute vec4 q; varying vec3 n,w; varying vec4 v; void main(){ n=normal; w=position; v=q; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`precision highp float; varying vec3 n,w; varying vec4 v; uniform vec3 w0,w1,rail,dark; uniform float front,map,fin,sta,tm,inkW; uniform sampler2D inkT; uniform vec2 fog; ${b1} ${pn}
      void main(){ if(v.x>front) discard; vec3 N=normalize(n), I=normalize(w-cameraPosition); if(dot(N,I)>0.) N=-N; float dist=length(w-cameraPosition), near=smoothstep(110.,12.,dist); vec3 c; float gloss=.25;
        if(v.z<.5){ float g=vn(vec2(v.y*3.2+sin(v.x*.05)*1.5,v.x*.10)), g2=vn(vec2(v.y*15.,v.x*.35)); c=mix(w0,w1,.10+.26*smoothstep(.45,.8,g)*near+.16*(g2-.5)*near); float pl=fract(v.x/12.); c=mix(c,w1*.55,smoothstep(.012,.006,abs(pl-.5))*near*.8); float side=abs(v.y); c*=1.-.16*smoothstep(1.6,4.2,side);
          if(abs(v.x-fin-1.8)<1.8) c=mix(dark,vec3(1.,.98,.92),step(.5,fract(floor((v.x-fin)/.9)*.5+floor(v.y/.9)*.5))); if(abs(v.x-sta)<.3) c=vec3(1.,.98,.92);
          float ro=(v.x+(vn(vec2(v.y*1.9,v.x*1.3))-.5)*.9)/${Gr.toFixed(2)}, sp=floor(ro/${dr}.); vec2 tx=vec2(sp*${Rr}.+1.+clamp((v.y+(vn(vec2(v.x*1.1,v.y*1.7))-.5)*.42+${yt.toFixed(2)})/${Wa.toFixed(2)},0.,${Fi}.),clamp(ro-sp*${dr}.,.5,${dr-.51}))-.5, tf=fract(tx), tb=floor(tx)+.5; vec4 wt=vec4((1.-tf.x)*(1.-tf.y),tf.x*(1.-tf.y),(1.-tf.x)*tf.y,tf.x*tf.y); vec2 ts=vec2(inkW,${dr}.); vec4 k0=texture2D(inkT,tb/ts),k1=texture2D(inkT,(tb+vec2(1.,0.))/ts),k2=texture2D(inkT,(tb+vec2(0.,1.))/ts),k3=texture2D(inkT,(tb+vec2(1.,1.))/ts); wt*=vec4(k0.a,k1.a,k2.a,k3.a); float ka=wt.x+wt.y+wt.z+wt.w, ia=smoothstep(.36,.48,ka); if(ia>0.){ vec3 A=k0.rgb; float m=wt.x; if(wt.y>m){ m=wt.y; A=k1.rgb; } if(wt.z>m){ m=wt.z; A=k2.rgb; } if(wt.w>m) A=k3.rgb; vec4 same=vec4(distance(k0.rgb,A),distance(k1.rgb,A),distance(k2.rgb,A),distance(k3.rgb,A)); same=1.-step(.02,same); float wa=dot(wt,same); vec4 ot=wt*(1.-same); float wo=ot.x+ot.y+ot.z+ot.w; vec3 B=(k0.rgb*ot.x+k1.rgb*ot.y+k2.rgb*ot.z+k3.rgb*ot.w)/max(wo,.001); float df=wa/max(ka,.001), aw=clamp(fwidth(v.y)*2.,.03,.4); vec3 ic=mix(B,A,smoothstep(.5-aw,.5+aw,df)); ic=mix(ic,vec3(1.,.98,.92),.55*smoothstep(.16,.02,abs(df-.5))*near); float sw=vn(vec2(v.y*1.3+vn(vec2(v.x*.5,v.y))*2.,v.x*.42)); ic=mix(ic,vec3(1.,.98,.92),.30*smoothstep(.56,.60,sw)*smoothstep(.66,.62,sw)*near); ic*=.93+.14*sw; ic=mix(ic,vec3(1.),.35*smoothstep(.60,.40,ka)*near); c=mix(c,ic,ia*.96); gloss=mix(gloss,1.,ia); } }
        else if(v.z<1.5){ float lv=v.w; c=rail; gloss=.5; if(lv>.5){ vec3 k=lv<1.5?vec3(1.,.76,.2):vec3(.93,.2,.16); c=mix(k,vec3(1.,.98,.92),step(.5,fract(v.x*.28))); } }
        else { c=w1*mix(.62,.8,vn(vec2(v.y*4.,v.x*.12))); gloss=.08; }
        float d=dot(N,sun); c*=.72+.13*N.y+.33*smoothstep(-.1,.75,d); vec3 R=reflect(I,N); float fr=.03+.6*pow(1.-max(dot(-I,N),0.),5.); c+=env(R)*fr*gloss*1.6; c+=vec3(1.,.96,.86)*pow(max(dot(R,sun),0.),38.)*gloss*1.1;
        if(map>0.&&v.z<1.5){ vec3 m=v.w<.5?vec3(1.,.98,.92):v.w<1.5?vec3(1.,.76,.2):vec3(.93,.2,.16); c=mix(c,v.z>.5?dark:m,map); } c=mix(c,sky2,smoothstep(fog.x,fog.y,dist)*.92*(1.-map)); gl_FragColor=vec4(c,1.); }`}),this.brass=new Ut({uniforms:Object.assign({tint:{value:hi("#e0a83e")}},r),vertexShader:`varying vec3 n,w; void main(){ mat4 m=modelMatrix;
#ifdef USE_INSTANCING
m=m*instanceMatrix;
#endif
vec4 p=m*vec4(position,1.); w=p.xyz; n=normalize(mat3(m)*normal); gl_Position=projectionMatrix*viewMatrix*p; }`,fragmentShader:`precision highp float; varying vec3 n,w; uniform vec3 tint; uniform vec2 fog; ${pn} void main(){ vec3 N=normalize(n), I=normalize(w-cameraPosition), R=reflect(I,N); vec3 c=tint*(.38+.3*N.y+.4*max(dot(N,sun),0.))+env(R)*tint*.55; c+=pow(max(dot(R,sun),0.),40.); c=mix(c,sky2,smoothstep(fog.x,fog.y,length(w-cameraPosition))*.92); gl_FragColor=vec4(c,1.); }`}),this.padM=new Ut({uniforms:r,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:oi,vertexShader:"attribute vec2 uv2; varying vec2 u; void main(){ u=uv2; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 u; uniform float tm; uniform vec3 rail,dark; void main(){ float f=fract(u.y*3.-tm*2.6+abs(u.x)*.9); float a=smoothstep(.0,.06,f)*smoothstep(.56,.5,f)*smoothstep(1.,.94,abs(u.x)); float in1=smoothstep(.07,.12,f)*smoothstep(.49,.44,f)*smoothstep(.98,.9,abs(u.x)); gl_FragColor=vec4(mix(dark,mix(vec3(1.,.80,.16),vec3(1.,.97,.62),.5+.5*sin(tm*9.)),in1),a); }"}),this.ball=new hn(1,44,30),this.mb=Array.from({length:6},()=>this.marble(this.s,r)),this.orbM=this.marbleMat(r),this.orbs=Array.from({length:9},()=>{let l=this.orbM.clone();l.uniforms=Object.assign({},this.orbM.uniforms,{ctr:{value:Pt(0,0,0)},inv:{value:new He},a:{value:new Ue},b:{value:new Ue},c:{value:new Ue},kind:{value:0}});let h=new Bt(this.ball,l);return this.s.add(h),h}),this.dropM=new Ut({uniforms:Object.assign({},r,{tint:r.mine}),vertexShader:this.brass.vertexShader,fragmentShader:`precision highp float; varying vec3 n,w; uniform vec3 tint; uniform vec2 fog; uniform float tm; ${pn} void main(){ vec3 N=normalize(n), I=normalize(w-cameraPosition), R=reflect(I,N); float f=pow(1.-max(dot(-I,N),0.),2.); vec3 c=mix(tint*(.72+.35*N.y),vec3(1.),f*.75)+env(R)*.22; c+=pow(max(dot(R,sun),0.),30.)*1.2; c=mix(c,sky2,smoothstep(fog.x,fog.y,length(w-cameraPosition))*.92); gl_FragColor=vec4(c,1.); }`}),this.barM=new Ut({uniforms:r,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:oi,vertexShader:"attribute vec3 bar; attribute vec3 co; varying vec3 b,c; void main(){ b=bar; c=co; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:"precision highp float; varying vec3 b,c; uniform float ps; void main(){ float g=ps-b.z, lit=step(0.,g)*exp(-max(g,0.)*.22); float e=max(smoothstep(.72,.95,abs(b.x)),smoothstep(.62,.95,abs(b.y))); vec3 q=mix(c,vec3(1.,.99,.94),lit*.75); q=mix(q,c*.62,e*(1.-lit)); q+=.16*smoothstep(.5,.1,abs(b.y+.25)); if(length(vec2((abs(b.x)-.88)*9.,b.y*1.1))<.5) q=vec3(1.,.96,.86); gl_FragColor=vec4(q+lit*.12,1.); }"}),this.sh=this.mb.map(()=>{let l=new Bt(new La(2,2),new Ut({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,side:oi,uniforms:{c:{value:new Ue},k:{value:1},g:{value:1}},vertexShader:"varying vec2 u; void main(){ u=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 u; uniform vec3 c; uniform float k,g; void main(){ float r=length(u), s=smoothstep(1.,.35,r), l=smoothstep(.42,.0,length(u-vec2(.16,.12)))*g; gl_FragColor=vec4(mix(vec3(.05,.03,.06),mix(c,vec3(1.),.45),l),(s*.5+l*.35)*k); }"}));return l.frustumCulled=!1,this.s.add(l),l});let n=420,s=this.fx={n,i:0,p:new Float32Array(n*3),v:new Float32Array(n*3),l:new Float32Array(n),L:new Float32Array(n).fill(1),z:new Float32Array(n),b:new Float32Array(n),c:new Float32Array(n*3),g:new Float32Array(n)},o=new gi;o.setAttribute("position",new Ei(s.p,3)),o.setAttribute("sz",new Ei(s.z,1)),o.setAttribute("co",new Ei(s.c,3)),s.m=new Ut({uniforms:{k:{value:1}},vertexShader:"attribute float sz; attribute vec3 co; varying vec3 c; uniform float k; void main(){ c=co; vec4 p=viewMatrix*vec4(position,1.); gl_PointSize=min(k*.06,sz*k/max(.6,-p.z)); gl_Position=projectionMatrix*p; }",fragmentShader:"varying vec3 c; void main(){ vec2 u=gl_PointCoord-.5; if(length(u)>.5) discard; gl_FragColor=vec4(c+smoothstep(.2,.05,length(u+vec2(.15,.15)))*.5,1.); }"}),this.pt=new ku(o,s.m),this.pt.frustumCulled=!1,this.s.add(this.pt)}marbleMat(t,i){return new Ut({defines:{STEPS:i?44:16},uniforms:{sky1:t.sky1,sky2:t.sky2,sun:t.sun,tm:t.tm,al:{value:1},ctr:{value:Pt(0,0,0)},inv:{value:new He},a:{value:new Ue},b:{value:new Ue},c:{value:new Ue},kind:{value:0}},vertexShader:E1,fragmentShader:T1})}marble(t,i,r){let a=new Bt(this.ball,this.marbleMat(i,r));return a.frustumCulled=!1,a.scale.setScalar(ni),t.add(a),{m:a,u:a.material.uniforms,q:new li().setFromAxisAngle(Pt(.4,.8,.45).normalize(),Math.random()*6)}}dress(t,i){t.u.kind.value=i.kind;for(let r of"abc")t.u[r].value.copy(hi(ii[i[r]]))}turn(t){t.m.quaternion.copy(t.q),t.u.ctr.value.copy(t.m.position),t.u.inv.value.setFromMatrix4(new ut().makeRotationFromQuaternion(t.q)).transpose()}size(){let t=this.c.clientWidth,i=this.c.clientHeight;t&&(t!==this.w||i!==this.h)&&(this.w=t,this.h=i,this.r.setSize(t,i,!1))}paint(t,i){let r=i||this.u;t.inks.forEach((a,n)=>r.inks.value[n].copy(hi(a))),r.style.value=t.style,r.sky1.value.copy(hi(t.sky[0])),r.sky2.value.copy(hi(t.sky[1])),r.w0&&(r.w0.value.copy(hi(t.wood[0])),r.w1.value.copy(hi(t.wood[1])),r.rail.value.copy(hi(t.rail)),r.dark.value.copy(hi(t.ink)))}soak(t){let i=t.ch,r=this.inkT,a=r.image.data,n=r.image.width;if(!i.length)return;let s=new Set;for(let o of i){let l=o/Fi|0,h=l/dr|0,c=l-h*dr,d=(c*n+h*Rr+1+o-l*Fi)*4,u=this.dye[(t.a[o]&7)-1];a[d]=u[0],a[d+1]=u[1],a[d+2]=u[2],a[d+3]=255,s.add(c*64+h)}if(i.length=0,s.size<160)for(let o of s)r.addUpdateRange((Math.floor(o/64)*n+o%64*Rr)*4,Rr*4);else r.clearUpdateRanges();r.needsUpdate=!0}dyes(){this.dye=this.tint.map(t=>[1,3,5].map(i=>parseInt(t.substr(i,2),16))),this.u.mine.value.copy(hi(this.tint[0]))}splat(t,i){let r=hi(this.tint[i]);for(let a=0;a<26;a++)this.puff([t[0],t[1]+.2,t[2]],[(Math.random()-.5)*16,2+Math.random()*9,(Math.random()-.5)*16],.12+Math.random()*.34,.4+Math.random()*.5,r)}take(t,i){let r=this.dropI;if(!r)return;r.setMatrixAt(t,new ut().makeScale(0,0,0)),r.instanceMatrix.needsUpdate=!0;let a=this.M.drops[t],n=this.M.at(a.s,a.d,.8);if(i)for(let s=0;s<9;s++)this.puff(n,[(Math.random()-.5)*7,2+Math.random()*5,(Math.random()-.5)*7+9],.1+Math.random()*.16,.35+Math.random()*.25,this.u.mine.value)}pics(t,i,r){let a=this.w,n=this.h,s=this.r,o=[];this.w=this.h=r,s.setPixelRatio(1),s.setSize(r,r,!1);let l=this.size;this.size=()=>{};let h=document.createElement("canvas");h.width=h.height=r;let c=h.getContext("2d");return t.forEach((d,u)=>{this.db&&this.db.q.set(.31,.45,.12,.83).normalize(),this.dl=null,this.desk(d,0,4e3+u*7e3,i,{},1,1.32),c.drawImage(this.c,0,0),o.push(h.toDataURL("image/jpeg",.86))}),this.size=l,s.setPixelRatio(this.pr),this.w=0,this.h=0,this.dl=null,this.size(),o}load(t,i,r){this.M=t,this.pal=i,this.paint(i),this.looks=r,this.tint=r.map(A=>ii[A.a]);let a=this.u,n=this.s;a.fin.value=t.finish,a.sta.value=t.start+16,this.g&&(n.remove(this.g),this.g.traverse(A=>{A.geometry&&A.geometry!==this.ball&&A.geometry.dispose()}));let s=this.g=new Sa;n.add(s),n.background=a.sky2.value,r.forEach((A,N)=>{this.dress(this.mb[N],A);let O=hi(ii[A.a]);this.sh[N].material.uniforms.c.value.copy(O),this.sh[N].material.uniforms.g.value=[3,4,7].includes(A.kind)?0:1}),a.rip.value.forEach(A=>{A.z=99}),this.inkT&&this.inkT.dispose();{let A=Math.ceil((Math.ceil(t.len/Gr)+2)/dr),N=this.inkT=new Cs(new Uint8Array(A*Rr*dr*4),A*Rr,dr);N.magFilter=N.minFilter=Jt,N.needsUpdate=!0,a.inkT.value=N,a.inkW.value=A*Rr}this.dyes(),a.ps.value=-99;let o=A=>{let N=[],O=1-A;for(let E=0;E<=14;E++){let D=ze(-yt,yt,E/14);N.push([D,ja(D)*O,0])}let G=ja(yt)*O,W=E=>[[0,.03],[-.04,.72],[.12,.98],[.36,.98],[.5,.05]].map(([D,F])=>[E*(yt+D),G+F,1]);N.push(...W(1));for(let E=0;E<=8;E++){let D=ze(yt+.5,-yt-.5,E/8);N.push([D,ja(D*.93)*O-.55+.35*Math.pow(Math.abs(D)/(yt+.5),6),2])}return N.push(...W(-1).reverse()),N},l=o(0),h=l.length,c=A=>A.map((N,O)=>{let G=A[(O+h-1)%h],W=A[(O+1)%h];G[2]!==N[2]&&(G=N),W[2]!==N[2]&&(W=N);let E=W[0]-G[0],D=W[1]-G[1],F=Math.hypot(E,D)||1;return[-D/F,E/F]}),d=c(l),u=A=>{for(let N of t.corners)if(A>=N.a-14&&A<=N.b)return N.level;return 0},p=[],v=[],_=[],f=[],m=0,w=()=>{if(m>1){let A=new gi;A.setAttribute("position",new gt(p,3)),A.setAttribute("normal",new gt(v,3)),A.setAttribute("q",new gt(_,4)),A.setIndex(f),s.add(new Bt(A,this.wood))}p=[],v=[],_=[],f=[],m=0},L=A=>{let N=t.flat(A),O=N>0?o(N):l,G=N>0?c(O):d,W=t.pos(A),E=t.right(A),D=t.up(A),F=u(A);if(O.forEach(([z,X,ae],he)=>{p.push(W[0]+E[0]*z+D[0]*X,W[1]+E[1]*z+D[1]*X,W[2]+E[2]*z+D[2]*X);let[Z,ee]=G[he];v.push(E[0]*Z+D[0]*ee,E[1]*Z+D[1]*ee,E[2]*Z+D[2]*ee),_.push(A,z,ae,F)}),m)for(let z=0;z<h;z++){let X=(m-1)*h+z,ae=(m-1)*h+(z+1)%h;f.push(X,X+h,ae,ae,X+h,ae+h)}m++},R=()=>{let A=(m-1)*h,N=O=>A+28-Math.round(O*8/14);for(let O=0;O<14;O++)f.push(A+O,A+O+1,N(O),A+O+1,N(O+1),N(O))};for(let A=0;A<=t.len+.01;A+=Mt){if(t.jumps.find(O=>A>O.s+.01&&A<O.s+O.gap-.01)){m&&(R(),w());continue}L(Math.min(A,t.len-.01)),m===1&&R(),m>34&&(w(),L(A))}R(),w();for(let A of t.pads){let N=new gi,O=[],G=[],W=[],E=A.wide?3.1:1.35;for(let D=0;D<=5;D++)for(let F=0;F<=8;F++){let z=(F/8-.5)*2,X=t.at(A.s-2.2+D*.9,A.d+z*E,.05);if(O.push(...X),G.push(z,D/5),D<5&&F<8){let ae=D*9+F;W.push(ae,ae+9,ae+1,ae+1,ae+9,ae+10)}}N.setAttribute("position",new gt(O,3)),N.setAttribute("uv2",new gt(G,2)),N.setIndex(W),s.add(new Bt(N,this.padM))}let b=new $i,T=(A,N,O)=>{if(!N.length)return;let G=new Iu(A,this.brass,N.length);return G.frustumCulled=!1,N.forEach((W,E)=>{O(W),b.updateMatrix(),G.setMatrixAt(E,b.matrix)}),s.add(G),G},g=A=>{b.position.copy(Qt(t.at(A.s,A.d,.55))),b.quaternion.setFromUnitVectors(Pt(0,1,0),Qt(t.up(A.s))),b.scale.setScalar(1)};if(T(new Vl(.36,.42,1.3,14),t.pegs,g),T(new hn(.5,14,10),t.pegs,A=>{g(A),b.position.addScaledVector(Qt(t.up(A.s)),.75)}),this.dropI=T(new hn(.56,18,12),t.drops,A=>{g(A),b.position.copy(Qt(t.at(A.s,A.d,.85)))}),this.dropI&&(this.dropI.material=this.dropM),t.chimes.length){let A=new gi,N=[],O=[],G=[],W=[],E=new Map;for(let F of t.chimes){let z=Math.round(F.s*20);E.set(z,[...E.get(z)||[],F.n])}for(let[F,z]of E){let X=F/20;z.sort((ae,he)=>ae-he),z.forEach((ae,he)=>{let Z=ze(-3.75,3.75,he/z.length),ee=ze(-3.75,3.75,(he+1)/z.length)-(he<z.length-1?.15:0),fe=hi(ii[y1[ae]]),Ee=Math.max(3,Math.round(10/z.length)),ye=N.length/3;for(let oe=0;oe<=Ee;oe++)for(let Oe=0;Oe<2;Oe++)N.push(...t.at(X-.62+Oe*1.24,ze(Z,ee,oe/Ee),.05)),O.push(oe/Ee*2-1,Oe*2-1,X),G.push(fe.r,fe.g,fe.b);for(let oe=0;oe<Ee;oe++)W.push(ye+oe*2,ye+oe*2+1,ye+oe*2+2,ye+oe*2+1,ye+oe*2+3,ye+oe*2+2)})}A.setAttribute("position",new gt(N,3)),A.setAttribute("bar",new gt(O,3)),A.setAttribute("co",new gt(G,3)),A.setIndex(W);let D=new Bt(A,this.barM);D.frustumCulled=!1,s.add(D)}let S=[];for(let A=8;A<t.len;A+=27)!t.gapAt(A)&&!t.loopAt(A)&&S.push(A);let U=A=>{let N=t.pos(A);for(let O=0;O<t.n;O+=3){let G=t.P[O];if(Math.abs(O*Mt-A)>24&&G[1]<N[1]-3&&Math.hypot(N[0]-G[0],N[2]-G[2])<6.5)return!1}return!0};T(new Vl(.28,.4,1,9),S.filter(U),A=>{let N=t.at(A,0,-.6),O=t.ink(N[2]);b.position.set(N[0],(N[1]+O)/2,N[2]),b.quaternion.identity(),b.scale.set(1,N[1]-O,1)});let I=xi(t.seed+5);this.orbs.forEach((A,N)=>{let O=(N+.3+I()*.5)/9*t.len,G=N&1?1:-1,W=t.pos(O),E=t.right(O),D=4+I()*9,F=G*(34+I()*60);A.position.set(W[0]+E[0]*F,W[1]+(I()-.35)*26,W[2]+E[2]*F),A.scale.setScalar(D),A.userData={y:A.position.y,p:I()*6,q:new li().setFromAxisAngle(Pt(I()-.5,1,I()-.5).normalize(),I()*6)};let z=A.material.uniforms;z.kind.value=[0,1,6,2,0,1,6,0,1][N],z.a.value.copy(a.inks.value[1]),z.b.value.copy(a.inks.value[3]),z.c.value.copy(a.inks.value[4])}),this.first=!0,this.fx.l.fill(0),this.fx.z.fill(0)}plan(t,i,r){let a=this.w,n=this.h,s=Math.min(devicePixelRatio||1,2),o=this.M;t.width!==Math.round(a*s)&&(t.width=Math.round(a*s),t.height=Math.round(n*s));let l=t.getContext("2d");if(l.setTransform(s,0,0,s,0,0),l.clearRect(0,0,a,n),r<=0)return;l.globalAlpha=r,this.cam.updateMatrixWorld();let h=Pt(0,0,0),c=p=>(h.set(...o.P[p]).project(this.cam),[(h.x+1)/2*a,(1-h.y)/2*n]),d=ue(Math.floor(i/Mt),2,o.n-1),u=(p,v,_,f)=>{l.beginPath();for(let m=p;m<=v;m+=2){let w=c(m);m===p?l.moveTo(...w):l.lineTo(...w)}l.lineWidth=_,l.strokeStyle=f,l.stroke()};l.lineJoin=l.lineCap="round",u(0,d,13,this.pal.ink),u(0,d,8,"#fff8ea"),l.lineCap="butt";for(let p of o.corners)p.level&&p.a/Mt<d&&u(Math.floor(p.a/Mt),Math.min(d,Math.ceil(p.b/Mt)),8,p.level===2?"#ff5a48":"#ffc23c");for(let p of o.loops)if(p.s/Mt<d){let v=c(Math.round((p.s+p.len/2)/Mt));l.beginPath(),l.arc(v[0],v[1],7.5,0,7),l.fillStyle=this.pal.rail,l.fill(),l.lineWidth=3,l.strokeStyle=this.pal.ink,l.stroke()}l.globalAlpha=1}puff(t,i,r,a,n,s){let o=this.fx,l=o.i=(o.i+1)%o.n;o.p.set(t,l*3),o.v.set(i,l*3),o.l[l]=o.L[l]=a,o.b[l]=o.z[l]=r,o.g[l]=s??18,o.c.set([n.r,n.g,n.b],l*3)}splash(t,i){this.u.rip.value.reduce((n,s)=>n.z>s.z?n:s).set(t[0],t[2],0);for(let n=0;n<46;n++){let s=Math.random()*6.28,o=3+Math.random()*7;this.puff([t[0],t[1]+.3,t[2]],[Math.cos(s)*o,8+Math.random()*13,Math.sin(s)*o],.3+Math.random()*.7,.9+Math.random()*.7,n%3?this.u.inks.value[n%5]:i)}}glint(t,i,r){let a=new Ue(1,1,.95);for(let n=0;n<i;n++)this.puff([t[0],t[1]+.3,t[2]],[(Math.random()-.5)*12*r,2+Math.random()*6*r,(Math.random()-.5)*12*r],.07+Math.random()*.12,.25+Math.random()*.3,n&1?a:this.u.rail.value)}frame(t,i,r,a,n){this.size();let s=this.M;if(!s||!this.w)return;let o=t.me,l=this.u,h=this.w<this.h,c=a==="map"?1:a==="dive"?1-$t(0,.5,n):0;l.tm.value=r*.001,l.map.value=c,l.fog.value.set(150+c*4e3,620+c*9e3),l.rip.value.forEach(E=>{E.z+=i}),l.ps.value=o.s,t.ink&&this.soak(t.ink);for(let E=t.all.length;E<6;E++)this.mb[E].m.visible=this.sh[E].visible=!1;t.all.forEach((E,D)=>{let F=this.mb[D],z=Qt(E.p),X=Qt(s.up(E.s)),ae=Qt(s.fwd(E.s)),he=Qt(s.right(E.s)),Z=E.fell>0?Qt(E.fv||[0,0,0]):ae.clone().multiplyScalar(E.v).addScaledVector(he,E.w),ee=X.clone().cross(Z),fe=ee.length();fe>.01&&i&&F.q.premultiply(new li().setFromAxisAngle(ee.divideScalar(fe),fe*i/ni*.8)).normalize(),F.m.position.copy(z),this.turn(F);let Ee=c<.7&&Math.abs(E.s-o.s)<420&&!(E.fell>0&&E.wet)&&!(E.ghost>0&&Math.floor(E.ghost*9)&1);if(F.m.visible=Ee,F.gh!==!!E.gst&&(F.gh=!!E.gst,F.m.material.transparent=F.gh,F.u.al.value=F.gh?.42:1,F.m.renderOrder=F.gh?3:0,F.m.material.needsUpdate=!0),E.jet&&i&&Ee)for(let We=0;We<4;We++){let Ae=s.at(E.jet.s+1,E.jet.d+(Math.random()-.5)*2.4,.5);this.puff(Ae,[ae.x*26+(Math.random()-.5)*8,3+Math.random()*7,ae.z*26+(Math.random()-.5)*8],.14+Math.random()*.34,.4+Math.random()*.4,hi(this.tint[D]))}let ye=this.sh[D],oe=s.at(E.s,E.d,.04),Oe=s.gapAt(E.s);if(ye.visible=Ee&&E.fell<=0&&!Oe,ye.visible){let We=Math.max(0,E.p[1]-oe[1]-ni),Ae=ue(E.d/yt,-1,1),dt=X.clone().addScaledVector(he,-Ae*Ae*Math.sign(Ae)*1.3*(1-s.flat(E.s))).normalize();ye.position.set(...oe);let Gt=ae.clone().cross(dt).normalize();ye.quaternion.setFromRotationMatrix(new ut().makeBasis(Gt,dt.clone().cross(Gt),dt)),ye.scale.setScalar(1.05+We*.12),ye.material.uniforms.k.value=1/(1+We*.35)}}),this.orbs.forEach(E=>{let D=E.userData;E.visible=c<.4,E.position.y=D.y+Math.sin(r*5e-4+D.p)*2;let F={m:E,u:E.material.uniforms,q:D.q};D.q.premultiply(new li().setFromAxisAngle(Pt(.2,1,.1).normalize(),i*.12)),this.turn(F)});let d=this.fx;for(let E=0;E<d.n;E++)if(d.l[E]>0){d.l[E]-=i,d.v[E*3+1]-=d.g[E]*i;for(let D=0;D<3;D++)d.p[E*3+D]+=d.v[E*3+D]*i;d.z[E]=d.l[E]<=0?0:d.b[E]*Math.min(1,d.l[E]/d.L[E]*1.8)}let u=this.pt.geometry.attributes;u.position.needsUpdate=u.sz.needsUpdate=u.co.needsUpdate=!0,d.m.uniforms.k.value=this.h*this.pr*.6;let p=Pt(0,0,0),v=Pt(0,0,0),_=Pt(0,1,0),f=62,m=()=>{let E=s.loopAt(o.s)||s.loopAt(o.s+7)||s.loopAt(o.s-6),D=(h?7.4:6.8)+o.v*.03+(o.boost>0?.7:0),F=Math.max(1,o.s-D),z=Qt(s.up(F)),X=E?2.9:3.5;if(o.fell>0){p.copy(this.cp),v.set(...o.p),_.copy(this.cu),f=66;return}p.copy(Qt(s.at(F,o.d*.55,0))).addScaledVector(z,X);let ae=o.s+7+o.v*.12,he=Qt(s.at(Math.min(s.len-2,ae),o.d*.35,.9));if(v.copy(he).lerp(Qt(o.p),E?.62:.35),o.air){let Z=s.at(o.s,o.d,ni)[1],ee=ue(o.p[1]-Z,-2,6);p.y+=ee*.7,v.y+=ee*.5}_.copy(Qt(s.up(o.s))).lerp(Pt(0,1,0),E?0:.35).normalize(),f=(h?68:56)+ue(o.v-14,0,30)*.5+(o.boost>0?6:0)},w=(s.x0+s.x1)/2,L=(s.z0+s.z1)/2,R=s.pos(s.len/2)[1],b=Math.tan(30*Math.PI/180),T=s.z1-s.z0+60,g=s.x1-s.x0+60,S=this.w/this.h,U=h?Math.max(T/2/b/.7,g/2/b/S):Math.max(T/2/b/S,g/2/b),I=E=>{p.set(w,R+U*E,L+(h?U*.115:0)),v.set(w,R,L+(h?U*.115:0)),_.set(h?0:1,0,h?-1:0)};this.cam.far=Math.max(2600,U*1.6);let A=1;if(a==="map")I(ze(1,.94,n)),f=60;else if(a==="dive"){m();let E=p.clone(),D=v.clone(),F=_.clone(),z=f;I(.94);let X=$t(0,1,n);v.lerp(D,$t(0,.6,n)),_.lerp(F,$t(.1,.7,n)).normalize(),p.lerp(E,Math.pow(X,.85)),f=ze(60,z,X)}else if(a==="end"){let E=Qt(s.up(o.s)),D=r*3e-4;v.set(...o.p),p.copy(Qt(s.at(ue(o.s+Math.cos(D)*5,1,s.len-1),ue(o.d+Math.sin(D)*4.4,-2.7,2.7),2.9))),v.addScaledVector(E,.1),_.copy(E),f=44,o.pos<4&&Math.random()<i*24&&this.puff([v.x+(Math.random()-.5)*6,v.y+5,v.z+(Math.random()-.5)*6],[(Math.random()-.5)*2,-.5,(Math.random()-.5)*2],.1+Math.random()*.14,3,l.inks.value[Math.floor(Math.random()*5)],1.6)}else m(),A=0;this.first||A?(this.cp.copy(p),this.ct.copy(v),this.cu.copy(_)):(this.cp.lerp(p,1-Math.exp(-i*15)),this.ct.lerp(v,1-Math.exp(-i*13)),this.cu.lerp(_,1-Math.exp(-i*9)).normalize(),o.fell<=0&&this.cp.distanceTo(p)>5&&this.cp.lerp(p,.35)),this.shake=Math.max(0,this.shake-i*2.8);let N=this.shake*this.shake*.4;this.cam.position.copy(this.cp).add(Pt((Math.random()-.5)*N,(Math.random()-.5)*N,0)),this.cam.up.copy(this.cu),this.cam.lookAt(this.ct),this.fov=A||this.first?f:ze(this.fov||f,f,Math.min(1,i*5)),this.cam.fov=this.fov,this.first=!1,a==="end"?this.cam.setViewOffset(this.w,this.h*n,0,0,this.w,this.h):(this.cam.clearViewOffset(),this.cam.aspect=S),this.cam.updateProjectionMatrix();let O=1500+c*U*3,G=c>.5?w:this.cp.x,W=c>.5?L:this.cp.z+300;this.sheet.position.set(G,s.ink(W),W),this.sheet.rotation.set(-Math.PI/2-Math.atan(s.gs),0,0),this.sheet.scale.set(O,O,1),this.sky.position.copy(this.cam.position),this.r.render(this.s,this.cam),i>.024&&i<.2?this.slow++:this.slow=Math.max(0,this.slow-.5),this.slow>40&&this.pr>.8&&!this.lock&&(this.pr=Math.max(.8,this.pr-.2),this.r.setPixelRatio(this.pr),this.w=0,this.slow=0)}desk(t,i,r,a,n,s,o){if(this.size(),!this.w)return;if(!this.ds){let _=this.ds=new Gl,f=this.du={inks:{value:Array.from({length:5},()=>new Ue)},style:{value:0},tm:{value:0},sky1:{value:new Ue},sky2:{value:new Ue},sun:{value:hd},asp:{value:1},sh:{value:Pt(0,0,0)}};this.db=this.marble(_,f,!0),this.db.m.scale.setScalar(1),this.db.m.renderOrder=2;let m=new Bt(new La(2,2),new Ut({uniforms:f,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u; void main(){ u=position.xy; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`precision highp float; varying vec2 u; uniform float asp; uniform vec3 sh; ${$l} void main(){ vec2 p=u*vec2(asp,1.); vec3 c=paper(p*1.5+3.); vec2 e=p-sh.xy; float r=sh.z; if(r>0.){ vec2 s=e-vec2(.20,-.30)*r; c*=1.-.52*smoothstep(1.35,.55,length(s*vec2(1.,1.08))/r); } gl_FragColor=vec4(c,1.); }`}));m.frustumCulled=!1,m.renderOrder=-1,_.add(m),this.dc=new mi(26,1,.1,60)}this.dp!==a&&(this.dp=a,this.paint(a,this.du));let l=this.db;this.dl!==t&&(this.dl=t,t&&this.dress(l,t)),l.m.visible=!!t;let h=this.du,c=this.dc;h.tm.value=r*.001,h.asp.value=this.w/this.h,l.q.premultiply(new li().setFromAxisAngle(Pt(.25,.9,.3).normalize(),i*.7+(n.d||0))),n.e&&l.q.premultiply(new li().setFromAxisAngle(Pt(1,0,0),n.e)),n.d=n.e=0,l.m.position.set(0,0,0),this.turn(l);let d=this.h*s,u=this.w/d,p=Math.max(1/Math.tan(.2269),1/Math.tan(.2269)/u)*(o||1.45);c.position.set(0,.35*p*.2,p),c.lookAt(0,0,0),c.setViewOffset(this.w,d,0,0,this.w,this.h),c.updateProjectionMatrix();let v=1/(p*Math.tan(.2269))*s;h.sh.value.set(0,1-s,t?v:0),this.r.render(this.ds,c)}swatch(t,i,r,a){this.desk(null,0,i*9100,t,{},1);let n=document.createElement("canvas"),s=this.c.width;n.width=r,n.height=a;let o=Math.min(s,this.c.height*r/a),l=o*a/r;return n.getContext("2d").drawImage(this.c,0,i*137%Math.max(1,this.c.height-l),o,l,0,0,r,a),n.toDataURL("image/jpeg",.82)}};var Ns={load(e,t,i){let r=(s,o)=>{let l=new Path2D;for(let h=Math.round(s/Mt),c=0;h<=Math.min(e.n-1,o/Mt);h+=2,c++)c?l.lineTo(e.P[h][0],e.P[h][2]):l.moveTo(e.P[h][0],e.P[h][2]);return l};this.M=e,this.tint=i,this.col={land:t.inks[1],ink:t.ink,way:"#fff8ea"},this.all=r(2,e.len-2),this.cor=e.corners.filter(s=>s.level).map(s=>[r(s.a,s.b),s.level]);let a=e.at(e.finish,-yt-2),n=e.at(e.finish,yt+2);this.fin=new Path2D,this.fin.moveTo(a[0],a[2]),this.fin.lineTo(n[0],n[2]),this.R=30,this.t=0,this.f=null},draw(e,t,i){let r=t.me,a=t.all.slice(1).map(A=>Math.abs(A.s-r.s)).sort((A,N)=>A-N),n=a[Math.min(2,a.length-1)];if(this.R=ze(this.R,ue(11+n*1.25,16,105),Math.min(1,i*1.1)),this.t+=i,this.t<.03&&this.done===t)return;this.t=0,this.done=t;let s=e.clientWidth,o=e.clientHeight;if(!s)return;let l=Math.min(devicePixelRatio||1,2);e.width!==Math.round(s*l)&&(e.width=Math.round(s*l),e.height=Math.round(o*l));let h=this.M.right(r.s),c=Math.hypot(h[0],h[2])||1,d=h[2]/c,u=-h[0]/c;this.f=this.f?[ze(this.f[0],d,.25),ze(this.f[1],u,.25)]:[d,u];let p=Math.hypot(...this.f)||1,v=this.f[0]/p,_=this.f[1]/p,f=e.getContext("2d"),m=this.col,w=o*.6/this.R,L=s/2,R=o*.64,b=r.p[0],T=r.p[2],g=A=>{let N=A[0]-b,O=A[2]-T;return[L+w*(-N*_+O*v),R-w*(N*v+O*_)]};f.setTransform(l,0,0,l,0,0),f.fillStyle=m.land,f.fillRect(0,0,s,o),f.lineJoin=f.lineCap="round",f.setTransform(-l*w*_,-l*w*v,l*w*v,-l*w*_,l*(L-w*(-b*_+T*v)),l*(R+w*(b*v+T*_)));let S=Math.max(yt*2,12/w),U=(A,N,O)=>{f.strokeStyle=N,f.lineWidth=O,f.stroke(A)};U(this.all,m.ink,S+5/w),U(this.all,m.way,S),f.lineCap="butt";for(let[A,N]of this.cor)U(A,N===2?"#ff6a58":"#ffcf5c",S);U(this.fin,m.ink,4.5),f.setLineDash([2.4,2.4]),U(this.fin,"#fff",4.5),f.setLineDash([]),f.setTransform(l,0,0,l,0,0);let I=(A,N,O,G,W)=>{f.beginPath(),f.arc(A,N,O,0,7),f.fillStyle=G,f.fill(),f.lineWidth=W,f.strokeStyle=m.ink,f.stroke()};for(let A of t.all.slice(1)){let[N,O]=g(A.p),G=ue(N,8,s-8),W=ue(O,8,o-8),E=Math.abs(G-N)+Math.abs(W-O)>2;I(G,W,E?4:5.2,this.tint[A.id],E?1.5:2)}I(L,R,8.5,m.ink,1),f.beginPath(),f.arc(L,R,6.2,0,7),f.fillStyle=this.tint[0],f.fill(),f.lineWidth=2,f.strokeStyle="#fff",f.stroke()}};var w1=[0,2,4,7,9],cd=e=>{let t=Math.round(ue(e,0,1)*13);return 196*Math.pow(2,(w1[t%5]+12*Math.floor(t/5))/12)},Pe={c:null,on:!0,init(){if(this.c){this.c.state==="suspended"&&this.c.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.c=new e;this.out=t.createGain(),this.out.gain.value=this.on?.9:0;let i=t.createDynamicsCompressor();this.out.connect(i),i.connect(t.destination);let r=t.sampleRate*1.8,a=t.createBuffer(2,r,t.sampleRate);for(let h=0;h<2;h++){let c=a.getChannelData(h);for(let d=0;d<r;d++)c[d]=(Math.random()*2-1)*Math.pow(1-d/r,2.6)}this.rv=t.createConvolver(),this.rv.buffer=a;let n=t.createGain();n.gain.value=.3,this.rv.connect(n),n.connect(this.out);let s=t.createBuffer(1,t.sampleRate*2,t.sampleRate),o=s.getChannelData(0);for(let h=0;h<o.length;h++)o[h]=Math.random()*2-1;this.nb=s;let l=(h,c,d)=>{let u=t.createBufferSource();u.buffer=s,u.loop=!0;let p=t.createBiquadFilter();p.type=h,p.frequency.value=c,p.Q.value=d;let v=t.createGain();return v.gain.value=0,u.connect(p),p.connect(v),v.connect(this.out),u.start(),{fl:p,g:v}};this.wind=l("bandpass",500,.8),this.roll=l("bandpass",260,1.3),this.hum=l("lowpass",150,1.1),this.jet=l("bandpass",900,1.6)},mute(e){this.on=!e,this.c&&this.out.gain.setTargetAtTime(e?0:.9,this.c.currentTime,.05)},hush(){for(let e of["wind","roll","hum","jet"])this[e]&&this[e].g.gain.setTargetAtTime(0,this.c.currentTime,.12);this.band=!1},ride(e,t){let i=this.c;if(!i)return;let r=i.currentTime,a=ue(t.v/44,0,1),n=!t.air&&t.fell<=0,s=(l,h,c)=>this[l].g.gain.setTargetAtTime(h,r,c||.06),o=e.loopAt(t.s)?1.5:1;s("wind",a*a*(t.air||t.fell>0?.3:.12)),this.wind.fl.frequency.setTargetAtTime(320+1100*a,r,.1),s("roll",n?(.1+.5*a)*o:0,.03),this.roll.fl.frequency.setTargetAtTime((190+620*a)*(1+Math.abs(t.d)*.09),r,.06),s("hum",n?.75*a*o:0,.04),this.hum.fl.frequency.setTargetAtTime(90+190*a,r,.1),s("jet",t.boost>0?.24:t.draft*.1,.09),this.jet.fl.frequency.setTargetAtTime(t.boost>0?2300:700,r,.25),this.music(r)},tone(e,t,i,r,a,n){let s=this.c;if(!s)return;let o=s.createOscillator(),l=s.createGain();return o.type=a||"sine",o.frequency.value=e,l.gain.setValueAtTime(0,t),l.gain.linearRampToValueAtTime(r,t+.006),l.gain.exponentialRampToValueAtTime(8e-4,t+i),o.connect(l),l.connect(this.out),n&&l.connect(this.rv),o.start(t),o.stop(t+i+.02),o},hit(e,t,i,r){let a=this.c;if(!a)return;let n=a.createBufferSource(),s=a.createGain(),o=a.createBiquadFilter();n.buffer=this.nb,o.type="highpass",o.frequency.value=r,s.gain.setValueAtTime(i,e),s.gain.exponentialRampToValueAtTime(8e-4,e+t),n.connect(o),o.connect(s),s.connect(this.out),n.start(e,Math.random()),n.stop(e+t)},startBand(){this.band=!0,this.beat=0,this.bt=this.c?this.c.currentTime+.05:0},bell(e,t,i,r){this.tone(e,t,r||.5,i,"sine",1),this.tone(e*3.98,t,.09,i*.35,"sine")},music(e){if(!this.band)return;let t=60/138/4;for(;this.bt<e+.12;){let i=this.beat%256,r=i%16,a=(i>>4)%8,n=this.bt+(r&1?t*.14:0),s=[98,98,130.8,110,98,98,146.8,130.8][a];if(r===0||r===6||r===10){let c=this.tone(128,n,.2,r?.24:.42);c&&c.frequency.exponentialRampToValueAtTime(46,n+.1)}(r===4||r===12)&&(this.hit(n,.09,.13,1900),this.tone(620,n,.05,.07,"triangle")),r%2===0&&this.hit(n,.022,r%4===2?.055:.02,8200),[0,3,6,8,11,14].includes(r)&&this.tone(s,n,.17,.16,"triangle");let o=[0,-1,7,4,-1,9,7,-1,12,-1,9,7,4,-1,7,2],l=[7,4,-1,12,9,-1,7,14,-1,12,9,7,-1,4,2,-1],h=i>>6&1?l[r]:o[(r+(a&1)*5)%16];h>=0&&this.bell(s*4*Math.pow(2,h/12),n,.045+(r%4===0?.02:0)),this.beat++,this.bt+=t}},boost(){if(!this.c)return;let e=this.c.currentTime;[784,988,1175,1568].forEach((t,i)=>this.bell(t,e+i*.05,.08,.35))},clack(e){if(!this.c)return;let t=this.c.currentTime,i=2300+Math.random()*700;this.tone(i,t,.07,.2*e),this.tone(i*1.71,t,.045,.14*e),this.tone(i*2.63,t,.03,.08*e),this.hit(t,.012,.3*e,4200)},ping(e){if(!this.c)return;let t=this.c.currentTime;[1318,2637,3520].forEach((i,r)=>this.tone(i,t,.5-r*.12,.12*e/(r+1),"sine",1)),this.hit(t,.02,.2*e,3e3)},bounce(e){if(!this.c)return;let t=this.c.currentTime,i=this.tone(150,t,.26,.42*e,"triangle");i&&(i.frequency.setValueAtTime(110,t),i.frequency.exponentialRampToValueAtTime(330,t+.14)),this.clack(.5*e),this.hit(t,.06,.25*e,700)},thud(e){if(!this.c)return;let t=this.c.currentTime,i=this.tone(170,t,.16,e);i&&i.frequency.exponentialRampToValueAtTime(70,t+.12),this.hit(t,.07,e*.4,1200)},splash(e){if(!this.c)return;let t=this.c.currentTime;this.hit(t,.5,.3*e,700),this.hit(t+.04,.35,.2*e,2400);for(let i=0;i<5;i++){let r=this.tone(420+Math.random()*500,t+.12+i*.07,.1,.09*e);r&&r.frequency.exponentialRampToValueAtTime(1100+Math.random()*600,t+.2+i*.07)}},drop(){if(!this.c)return;let e=this.tone(900,this.c.currentTime,.9,.09,"sine",1);e&&e.frequency.exponentialRampToValueAtTime(190,this.c.currentTime+.85)},end(e){this.c&&(e?[523,659,784,1047,1319]:[392,349,311,196]).forEach((t,i)=>this.tone(t,this.c.currentTime+i*.11,.8,.13,"triangle",1))},drip(e){if(!this.c)return;let t=this.c.currentTime,i=this.tone(420+420*e,t,.13,.16);i&&i.frequency.exponentialRampToValueAtTime(900+900*e,t+.09)},squirt(e){if(!this.c)return;let t=this.c.currentTime;this.hit(t,.32,.26*e,1500),this.hit(t+.05,.4,.16*e,500);let i=this.tone(760,t,.34,.16*e,"triangle");i&&i.frequency.exponentialRampToValueAtTime(150,t+.3);for(let r=0;r<4;r++){let a=this.tone(300+Math.random()*300,t+.14+r*.05,.08,.08*e);a&&a.frequency.exponentialRampToValueAtTime(900+Math.random()*500,t+.2+r*.05)}},chime(e,t){if(!this.c)return;let i=523.25*Math.pow(2,[0,2,4,5,7,9,11,12][e]/12),r=t||this.c.currentTime;this.tone(i,r,1.1,.26,"sine",1),this.tone(i*2.76,r,.32,.07,"sine",1),this.tone(i*5.4,r,.1,.035,"sine")},tick(e){this.c&&this.tone(e?880:440,this.c.currentTime,.25,.2,"triangle",1)}};var mn=window.Native||null,Yl=/iP(hone|ad|od)/.test(navigator.userAgent)?-1:1,Ki=null,ud=e=>{let t=e.accelerationIncludingGravity;if(!t||t.x==null)return;let i=Ki?.28:1,r=[t.x*Yl,t.y*Yl,t.z*Yl];Ki=Ki?Ki.map((a,n)=>a+(r[n]-a)*i):r},dd=!mn&&window.claude&&window.claude.use?window.claude.use("permissions").catch(()=>null):null,gn={on:!1,start(){!mn&&!this.on&&window.DeviceMotionEvent&&(this.on=!0,addEventListener("devicemotion",ud))},stop(){removeEventListener("devicemotion",ud),this.on=!1,Ki=null},async ask(){if(mn)return mn.hasTilt();if(!("ontouchstart"in window)||!window.DeviceMotionEvent)return!1;try{let e=dd?await Promise.race([dd,new Promise(t=>setTimeout(t,9e3))]):null;e&&e.request&&await e.request(["motion"])}catch{}try{window.DeviceMotionEvent&&DeviceMotionEvent.requestPermission&&await DeviceMotionEvent.requestPermission()}catch{}this.start();for(let e=0;e<12&&!Ki;e++)await new Promise(t=>setTimeout(t,120));return!!Ki}},fn=mn||{hasTilt:()=>!!Ki,tiltOn(e){e&&gn.start()},tilt:()=>Ki?Ki.join(","):""},Cr=180/Math.PI,Kl=e=>(e%360+540)%360-180,we={mode:"tilt",sens:1,flip:!1,steer:0,gas:0,fwd:0,n:0,live:!1,raw:0,p0:null,r0:0,w0:0,side:!1,over:!1,lf:1,rawL:0,q0:null,touch:{steer:0,gas:.35},keys:{},has:()=>!!(fn&&fn.hasTilt&&fn.hasTilt()),on(e){this.has()&&fn.tiltOn(!!e),this.live=!1,this.v=null},useTilt(){return this.mode==="tilt"&&this.has()},clear(){this.p0=null,this.n=0},level(e,t,i){let[r,a,n]=e,s=Math.hypot(r,a,n)||1,o=Math.asin(ue(-r/s,-1,1))*Cr;this.side=Math.abs(o)>(t?28:46),this.over=!this.side&&n/s<-.3,this.p0=Math.atan2(n,a)*Cr,this.w0=Math.atan2(-r,a)*Cr,this.r0=i||Math.abs(o)>12?o:0,this.q0=t||null},blind(){return this.side&&!this.q0},read(e){if(!this.useTilt()){let f=this.touch,m=this.keys,w=Math.min(1,e*14),L=m.l||m.r||m.u||m.d;this.steer=ze(this.steer,L?(m.r?1:0)-(m.l?1:0):f.steer,L?w*.6:w),this.gas=ze(this.gas,m.d?-1:m.u?1:f.gas,w);return}let t=fn.tilt();if(!t)return;let i=t.split(",").map(Number),r=i.slice(0,3),a=i.length>6&&i.slice(3,7).every(Number.isFinite)&&Math.hypot(...i.slice(3,7))>.5?i.slice(3,7):null,[n,s,o]=r,l=Math.hypot(n,s,o);if(!(l>4))return;this.v=r.map(f=>f/l),this.q=a,this.live=!0,this.p0==null&&this.level(r,a);let h,c;if(this.side){if(h=Kl(Math.atan2(-n,s)*Cr-this.w0),c=0,a&&this.q0){let[f,m,w,L]=this.q0,[R,b,T,g]=a,S=L*R-f*g-m*T+w*b,U=L*g+f*R+m*b+w*T;c=-Kl(2*Math.atan2(S,U)*Cr)}}else h=this.rawL=Math.asin(ue(-n/l,-1,1))*Cr-this.r0,this.over&&(h*=this.lf),c=Kl(Math.atan2(o,s)*Cr-this.p0);this.raw=c;let d=[32,24,17][this.sens],u=(f,m)=>Math.sign(f)*Math.max(0,Math.abs(f)-m),p=ue(u(h,1.5)/d,-1,1),v=u(c*(this.flip?-1:1),2),_=this.fwd||[14,11,8][this.sens];this.steer=Math.sign(p)*Math.pow(Math.abs(p),1.18),this.gas=ue(v/(v>0?_:[15,12,9][this.sens]),-1,1)},settle(e,t){if(e&&(this.n=0),!this.useTilt()||!this.live||!this.v)return;if(this.n||(this.sv=[0,0,0],this.sq=this.q?[0,0,0,0]:null),this.n++,this.v.forEach((r,a)=>{this.sv[a]+=r}),this.sq&&this.q){let r=this.sq.reduce((a,n,s)=>a+n*this.q[s],0)<0?-1:1;this.q.forEach((a,n)=>{this.sq[n]+=a*r})}let i=this.sq?Math.hypot(...this.sq):0;this.level(this.sv,i>0?this.sq.map(r=>r/i):null,t)},centre(){if(!(!this.useTilt()||!this.v))if(this.side){let e=this.w0;this.level(this.v,this.q,!0),this.w0=e,this.side=!0}else this.p0=Math.atan2(this.v[2],this.v[1])*Cr}};var H=e=>document.querySelector(e),Xe=e=>String(e).replace(/[&<>"']/g,t=>"&#"+t.charCodeAt(0)+";"),_i=["","1st","2nd","3rd","4th","5th","6th"],ci=e=>e>=60?Math.floor(e/60)+":"+(e%60).toFixed(1).padStart(4,"0"):e.toFixed(1)+" s",Pr=window.Native||null,vi=(e,t)=>{try{let i=Pr?Pr.load(e):localStorage.getItem("marblehorn_"+e);return i?JSON.parse(i):t}catch{return t}},nt=(e,t)=>{try{Pr?Pr.save(e,JSON.stringify(t)):localStorage.setItem("marblehorn_"+e,JSON.stringify(t))}catch{}},C={best:vi("times",{}),own:vi("own",[]),mute:vi("mute",!1),lg:Object.assign({open:0,s:{}},vi("league",{})),set:Object.assign({mode:"tilt",sens:1,flip:!1,help:!0,fwd:0,tuned:0,over:1},vi("set",{})),look:Object.assign({},Bh,vi("look",{})),seen:vi("seen",0),use:vi("use",""),bag:Object.assign({m:["clay","pepper","puddle"],wins:0,n:0,of:null},vi("bag",{})),prints:vi("prints",[]),ch:vi("challenges",[]),mode:"",M:null,r:null},Lr=()=>{we.mode=C.set.mode,we.sens=C.set.sens,we.flip=C.set.flip,we.fwd=C.set.fwd,we.lf=C.set.over};Lr();var Jl=new Map,Us=e=>(Jl.has(e.id)||Jl.set(e.id,e.prof?Ln(e.prof,e.t):eo(e.seed,e.diff,e.len)),Jl.get(e.id)),pd=e=>Pi(e)||C.own.find(t=>t.id===e),Is=e=>e.seed||Math.abs([...e.id].reduce((t,i)=>t*31+i.charCodeAt(0)|0,7))%9973+1,Ji=e=>{document.body.className=e},Ke=e=>{try{if(Pr)return Pr.haptic(e);navigator.vibrate&&navigator.vibrate(e>=3?[45,60,45]:[8,18,35][e])}catch{}};function Mi(e){let t=bt[e%bt.length],i=document.documentElement.style,r=(a,n)=>"#"+[1,3,5].map(s=>Math.round(parseInt(a.substr(s,2),16)*(1-n)+255*n).toString(16).padStart(2,"0")).join("");i.setProperty("--ink",t.ink),i.setProperty("--mid",r(t.ink,.17)),i.setProperty("--hot",t.rail),i.setProperty("--on",Gh(t.rail)>.52?"#1a1410":"#fff"),i.setProperty("--pale",t.inks[2]),C.pal=t}var Ua=null;async function Os(e){try{if(Pr)return Pr.keepOn(e);e&&!Ua&&navigator.wakeLock?Ua=await navigator.wakeLock.request("screen"):!e&&Ua&&(Ua.release(),Ua=null)}catch{Ua=null}}var vn=(e,t)=>`<p class="cor"><span><i></i>${e[0]} flat out</span><span><i class="a"></i>${e[1]} ease off</span><span><i class="r"></i>${e[2]} brake</span>${t||""}</p>`,Zl=e=>e.corners.reduce((t,i)=>(t[i.level]++,t),[0,0,0]);var vd,_d,ai,fd=["The Wobbler","Swirl Drop","Pocketful","Rattle and Roll","Glass Half Full","Lost My Marbles","The Clacker","Round the Twist","Ink Spiller","Taw and Order"],Md=(e,t)=>e.pz[ue(Math.round(t/3),0,e.n-1)]/gr,y={prof:null,t:.5},Ia=e=>.5+.34*Math.sin(e*9.2+.4)*$t(0,.16,e)*(1-$t(.86,1,e)),xd=["Sweeping","Gentle","Natural","Tight","Hairpins"],Ql=()=>{let e=H("#live"),t=e.clientWidth,i=e.clientHeight,r=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--top"))||0,a=26,n=r+90,s=i-30;return{w:t,h:i,m:a,y0:n,y1:s,X:o=>a+o*(t-2*a),Y:o=>n+o*(s-n)}},Oa=e=>{let t=0;for(let i=0;i<qe;i++)t+=y.prof[e*qe+i]>=0;return t>qe*.6},md=e=>(e/1e3).toFixed(1)+" km",Sd=()=>[...Array(y.n).keys()].find(e=>!Oa(e)),Zr=["","jump","big jump","loop"],zs=e=>e[0].toUpperCase()+e.slice(1),yd=e=>`<svg viewBox="-20 -20 40 40" aria-hidden="true"><circle r="17" fill="#fff" stroke="var(--ink)" stroke-width="3"/>${e===3?'<circle cy="-1" r="7" fill="none" stroke="var(--hot)" stroke-width="4.4"/><path d="M-10 6.5H10" stroke="var(--hot)" stroke-width="4"/>':`<path transform="scale(${e===2?1.12:.72})" d="M-10 6.5H9V-8.5Z" fill="var(--hot)" stroke="var(--ink)" stroke-width="1.6"/>`}</svg>`,bd=[0,1,2,3,5,6,8,9].map(e=>ii[e]),Bs=20,A1=64;function Td(e){({home:vd,start:_d,Snd:ai}=e),clearTimeout(y.late),y.late=0,C.mode="draw",Ji("rec"),C.after=!1,y.prof=new Float32Array(qe*zr).fill(-1),y.n=1,y.k=0,y.step=0,y.id="d"+Date.now().toString(36),y.j=[],y.fit=[],y.m=0,y.tn=[],y.say="",y.any=!1,y.dirty=!0,y.sh=null,y.drag=null,y.pick=0,y.sel=null,y.t=.5,y.t0=performance.now(),y.pal=y.pal==null?Math.floor(Math.random()*bt.length):(y.pal+1)%bt.length,Mi(y.pal),H("#rec").innerHTML=`<canvas id="live"></canvas><button class="pill tl" id="rb">Back</button><div class="seg steps" id="st">${["Draw","Bends","Jumps","Tune"].map((o,l)=>`<button data-i="${l}">${l+1} ${o}</button>`).join("")}</div><div class="deck"><div class="parts" id="ps2"></div><h2 id="dh"></h2><div id="rt" aria-live="polite"></div><div id="ct"></div><div class="two"><button class="btn alt" id="cl"></button><button class="btn" id="up"></button></div></div><div id="gst"></div>`,Fs(0),H("#rb").onclick=th,H("#st").onclick=o=>{let l=o.target.closest("button");l&&!l.disabled&&Fs(+l.dataset.i)},H("#ps2").onclick=o=>{let l=o.target.closest("button");l&&ks(+l.dataset.k)},H("#cl").onclick=()=>{y.step===0?(y.prof.fill(-1,y.k*qe,(y.k+1)*qe),y.t0=performance.now(),y.prof.every(o=>o<0)&&(y.j=[]),_n()):y.step===1?(y.pal=(y.pal+1)%bt.length,Mi(y.pal),y.dirty=!0):y.step===3?(y.tn=[],y.say="",Qr(),y.dirty=!0):(Zi(),y.j.length?(y.j=[],y.say="All cleared."):(y.j=oo(y.sh,xi(Math.random()*1e9),.4).map(([o,l])=>[eh(o),l]),y.say=y.j.length?"Done. Drag any of them to move it.":"There\u2019s no straight bit long enough. Try gentler bends.",Ke(1)),y.fit=Mr(y.sh,y.j),y.dirty=!0),zt()},H("#up").onclick=()=>{let o=Sd();if(o!=null)return ks(o);y.step<3?Fs(y.step+1):I1()},H("#ct").onclick=o=>{let l=o.target.closest("button");if(l){if(l.id==="lp"&&y.n<zr){let h=Oa(y.n-1);y.n++,_n(),ks(h?y.n-1:y.k)}if(l.id==="lm"&&y.n>1&&(y.n--,y.prof.fill(-1,y.n*qe,(y.n+1)*qe),y.j=y.j.filter(h=>h[0]<y.n),_n(),ks(Math.min(y.k,y.n-1))),l.id==="rm"&&(y.j=y.j.filter(h=>h!==y.sel),y.say=`${zs(Zr[y.sel[1]])} removed.`,Zi(),y.fit=Mr(y.sh,y.j),Ke(0),zt()),l.id==="kp"&&(Zi(),y.say="",zt()),l.dataset.t&&!y.was){let h=+l.dataset.t,c=y.pick===h;Zi(),y.say="",c||(y.pick=h,y.ok=Ed(h),y.say=y.ok.length?"":wd(h),y.ok.length||(y.pick=0)),zt()}y.was=0}},H("#rt").onclick=o=>{o.target.closest("#hear")&&C1()},H("#ct").onpointerdown=o=>{let l=o.target.closest("[data-n]");if(l)return o.preventDefault(),R1(+l.dataset.n);let h=o.target.closest("[data-t]");y.was=0,h&&(ai.init(),h.setPointerCapture(o.pointerId),Rd(+h.dataset.t,null,o))},H("#ct").oninput=o=>{y.t=o.target.value/100,y.say="",H("#tn").textContent=xd[Math.min(4,Math.floor(y.t*5))],y.late||(y.late=setTimeout(()=>{y.late=0,C.mode==="draw"&&y.any&&(_n(),zt())},80))},H("#rec").onpointermove=o=>{y.drag&&o.pointerId===y.drag.id&&L1(o)},H("#rec").onpointerup=o=>{y.drag&&o.pointerId===y.drag.id&&gd()},H("#rec").onpointercancel=o=>{y.drag&&o.pointerId===y.drag.id&&(y.drag.s=-1,y.drag.bin=!1,y.drag.far=99,gd())};let t=H("#live"),i=null,r=-1,a=o=>{let l=t.getBoundingClientRect(),h=Ql();return[y.k*qe+ue((o.clientY-l.top-h.y0)/(h.y1-h.y0),0,1)*(qe-1),ue((o.clientX-l.left-h.m)/(h.w-2*h.m),0,1)]},n=(o,l)=>{let h=Math.max(1,Math.ceil(Math.abs(l[0]-o[0])));for(let c=0;c<=h;c++)y.prof[ue(Math.round(o[0]+(l[0]-o[0])*c/h),y.k*qe,(y.k+1)*qe-1)]=o[1]+(l[1]-o[1])*c/h},s=o=>{let l=cd(o[1]),h=performance.now();l===r&&h-y.st<260||h-(y.st||0)<55||(r=l,y.st=h,ai.c&&(ai.tone(l,ai.c.currentTime,.5,.16,"sine",1),ai.tone(l*2,ai.c.currentTime,.2,.05,"triangle")),Ke(0))};t.onpointerdown=o=>{if(ai.init(),!(y.step===1||y.step===3)){if(y.step===2)return D1(o);if(!i){try{t.setPointerCapture(o.pointerId)}catch{}i=a(o),i.id=o.pointerId,Oa(y.k)&&i[0]-y.k*qe<qe*.12&&y.prof.fill(-1,y.k*qe,(y.k+1)*qe),y.any=!0,y.sh=null,y.say="",n(i,i),y.dirty=!0,s(i)}}},t.onpointermove=o=>{if(!i||o.pointerId!==i.id)return;let l=o.getCoalescedEvents?o.getCoalescedEvents():[];for(let h of l.length?l:[o]){let c=a(h);c.id=i.id,n(i,c),i=c}y.dirty=!0,s(i)},t.onpointerup=t.onpointercancel=o=>{!i||o.pointerId!==i.id||(i=null,r=-1,_n(),zt())}}function R1(e){ai.init(),Qr(),ai.chime(e),Ke(0);let t=H(`[data-n="${e}"]`);if(t.classList.remove("hit"),t.offsetWidth,t.classList.add("hit"),y.tn.length>=A1)return y.say="That\u2019s as long as a tune can be.",zt();let i=performance.now(),r=y.tn[y.tn.length-1],a=r?Math.min(1.2,(i-y.tt)/1e3):0,n=r&&a<.05?0:Math.max(r?2:0,Math.round(a*Bs));y.tt=i;let s=r?r[0]+n:0;y.tn.some(o=>o[0]===s&&o[1]===e)||y.tn.push([s,e]),y.say="",y.dirty=!0,zt()}function Qr(){(y.play||[]).forEach(clearTimeout),y.play=null,y.ph=-1,y.dirty=!0}function C1(){ai.init();let e=y.play;if(Qr(),e)return zt();let t=y.tn[y.tn.length-1][0];y.play=y.tn.map(([i,r],a)=>setTimeout(()=>{if(C.mode!=="draw"||y.step!==3)return Qr();ai.chime(r),y.ph=a,y.dirty=!0;let n=H(`[data-n="${r}"]`);n&&(n.classList.remove("hit"),n.offsetWidth,n.classList.add("hit"))},i*1e3/Bs+60)),y.play.push(setTimeout(()=>{Qr(),zt()},t*1e3/Bs+700)),zt()}var Zi=()=>{y.pick=0,y.sel=null,y.ok=null,y.dirty=!0},eh=e=>+Md(y.sh,e).toFixed(5),Fs=e=>{Qr(),y.step=e,y.say="",Zi(),e&&y.k&&(y.k=0),zt()},ks=e=>{y.k=ue(e,0,y.n-1),y.say="",Zi(),y.t0=performance.now(),zt()};function th(){y.step?Fs(y.step-1):vd()}function _n(){y.dirty=!0,y.sh=null,y.any=y.prof.some(i=>i>=0);let e=0;for(;e<y.n&&Oa(e);)e++;if(y.m=e,y.fit=[],!e)return;let t=Ld(y.prof.subarray(0,e*qe));y.prof.set(t),y.pts=Ln(t,y.t),y.sh=vr(y.pts),y.fit=Mr(y.sh,y.j)}function ih(){let e=y.sh,t=Ql(),i=.01;for(let a=0;a<e.n;a+=2)i=Math.max(i,Math.abs(e.px[a])/270);let r=Math.min(1,.5/i)/270;return a=>{let n=ue(Math.round(a/3),0,e.n-1);return[t.X(.5-e.px[n]*r),t.Y(e.pz[n]/gr-y.k)]}}function Ed(e){let t=y.sh,i=[],r=y.j.map(n=>[_r(t,n[0]),n[1]]),a=-1;for(let n=0;n<t.n;n++){let s=t.pz[n]/gr-y.k;if(s<0||s>=1)continue;let o=_r(t,eh(n*3));o===a||Un(t,o,e)||r.some(([l,h])=>l<o?o-l<=(h===2?80:60):l-o<=(e===2?80:60))||(a=o,i.push(o))}return i}var wd=e=>`No room here for another ${Zr[e]}. ${y.j.length?"Move something, or try gentler bends.":"It needs a straight bit, so try gentler bends."}`,Ad=(e,t,i)=>{let r=ih(),a=-1,n=i;for(let s of y.ok||[]){let o=r(s),l=Math.hypot(o[0]-e,o[1]-t);l<n&&(n=l,a=s)}return a},P1=40;function Rd(e,t,i){y.sel=null,y.pick=0,y.drag={kind:e,from:t,id:i.pointerId,x0:i.clientX,y0:i.clientY,far:0,s:-1},t&&(y.j=y.j.filter(r=>r!==t)),y.ok=Ed(e),y.dirty=!0}function L1(e){let t=y.drag,i=H("#gst"),r=H("#live").getBoundingClientRect(),a=t.s;if(t.far=Math.max(t.far,Math.hypot(e.clientX-t.x0,e.clientY-t.y0)),t.far<9)return;t.on||(t.on=1,i.innerHTML=yd(t.kind),Ke(0),y.say="",zt());let n=e.clientX-r.left,s=e.clientY-r.top-P1;t.bin=!!t.from&&e.clientY>r.bottom+6,t.s=e.clientY>r.bottom+34||t.bin?-1:Ad(n,s,95);let o=H("#ct .bin");o&&o.classList.toggle("on",t.bin),t.s>=0&&t.s!==a&&a<0&&(Ke(0),ai.clack(.2)),i.style.transform=`translate(${n}px,${s}px)`,i.className=t.s<0?"on":"",y.dirty=!0}function gd(){let e=y.drag;if(y.drag=null,H("#gst").className="",e.far<9){Zi(),e.from&&(y.j.push(e.from),y.sel=e.from,y.fit=Mr(y.sh,y.j),y.say="",zt());return}y.was=1,setTimeout(()=>{y.was=0},60),e.s>=0?Cd(e.kind,e.s,e.from):e.bin?(y.say=`${zs(Zr[e.kind])} removed.`,Ke(1)):(e.from&&y.j.push(e.from),y.say=y.ok.length?e.from?"Put back where it was.":"Let go over the green bits of the track.":wd(e.kind)),Zi(),y.fit=Mr(y.sh,y.j),zt()}function Cd(e,t,i){y.j.push([eh(t),e]),y.say=i?"Moved.":`${zs(Zr[e])} added.`,Ke(2),ai.c&&ai.bounce(.45)}function D1(e){let t=H("#live").getBoundingClientRect(),i=e.clientX-t.left,r=e.clientY-t.top,a=ih();if(y.drag)return;if(y.pick){let o=Ad(i,r,60),l=y.pick;return o>=0?(Cd(l,o),Zi(),y.fit=Mr(y.sh,y.j)):y.say="Tap one of the green bits of the track.",zt()}let n=null,s=34;for(let o of y.j){if(o[0]<y.k-.03||o[0]>y.k+1.03)continue;let l=a(_r(y.sh,o[0])),h=Math.hypot(l[0]-i,l[1]-r);h<s&&(s=h,n=o)}if(n){try{H("#live").setPointerCapture(e.pointerId)}catch{}Rd(n[1],n,e)}else Zi(),y.say="",zt()}function zt(){let e=y.sh&&y.m===y.n,t=y.step,i=Sd(),r=Oa(y.k),a=y.drag,n=y.sh?y.j.length-y.fit.length:0,s=(c,d)=>{c._h!==d&&(c._h=d,c.innerHTML=d)};H("#rec").classList.toggle("multi",y.n>1),H("#live").style.cursor=t?"default":"crosshair",document.querySelectorAll("#st button").forEach((c,d)=>{c.setAttribute("aria-pressed",d===t),c.disabled=d>0&&!e}),s(H("#ps2"),y.n>1?Array.from({length:y.n},(c,d)=>`<button data-k="${d}" aria-pressed="${d===y.k}" class="${Oa(d)?"ok":""}">Part ${d+1}</button>`).join(""):""),H("#dh").textContent=t===0?y.n>1?`Draw part ${y.k+1}`:"Draw your track":t===1?"Choose your bends":t===2?"Add jumps and loops":"Tap out a tune";let o;y.say?o=Xe(y.say):t===0?o=r?"Looks good. To change it, start again from the top.":y.prof.subarray(y.k*qe,(y.k+1)*qe).some(c=>c>=0)?"Keep going, right down to the bottom.":y.k?"Carry on from the top, down to the bottom.":"Put your finger on Start and draw down to Finish.":t===3?o=y.tn.length?`<span>${y.tn.length} note${y.tn.length>1?"s":""}, repeated to the finish. <button id="hear">${y.play?"Stop":"Hear it"}</button></span>`:"It plays as you roll over the chimes. Skip this if you like.":t===1?o=vn(y.sh.corners.reduce((c,d)=>(c[d.level]++,c),[0,0,0])):o=a?a.from?"Drop it on a green bit, or in the bin.":"Let go over the green bits of the track.":y.pick?`Now tap where you want the ${Zr[y.pick]}.`:y.sel?`Drag this ${Zr[y.sel[1]]} to move it.`:n>0?`${n} ${n>1?"pieces don\u2019t":"piece doesn\u2019t"} fit any more. Drag ${n>1?"them":"it"} somewhere straighter.`:y.j.length?"Drag on more, or carry on.":"Drag these onto the track, or leave it plain.",s(H("#rt"),o),s(H("#ct"),t===0?`<div class="bend len"><button id="lm"${y.n<2?" disabled":""}>Shorter</button><b>${e?md(y.sh.len):"about "+md(y.n*1400)}</b><button id="lp"${y.n>=zr?" disabled":""}>Longer</button></div>`:t===3?`<div class="keys">${bd.map((c,d)=>`<button data-n="${d}" style="--k:${c}" aria-label="${["C","D","E","F","G","A","B","High C"][d]}"></button>`).join("")}</div>`:t===1?'<label class="bend"><input type="range" id="tw" aria-label="How tight the bends are" min="0" max="100" step="5"><b id="tn"></b></label>':a&&a.from?'<div class="tray"><div class="bin">Drop here to remove it</div></div>':y.sel?'<div class="tray"><button class="ask" id="rm">Remove it</button><button class="ask" id="kp">Leave it</button></div>':`<div class="tray">${[1,2,3].map(c=>`<button data-t="${c}" aria-pressed="${y.pick===c}">${yd(c)}<span>${zs(Zr[c])}</span></button>`).join("")}</div>`),t===1&&(H("#tw").value=y.t*100,H("#tn").textContent=xd[Math.min(4,Math.floor(y.t*5))]);let l=H("#cl"),h=H("#up");l.textContent=t===0?"Rub out":t===1?"Change colours":t===3?"Clear":y.j.length?"Clear all":"Fill it for me",l.disabled=t===3&&!y.tn.length||t===0&&!y.prof.subarray(y.k*qe,(y.k+1)*qe).some(c=>c>=0),h.textContent=i!=null&&r?`Draw part ${i+1}`:t===3?"Race it":"Next",h.disabled=i!=null&&!r,y.dirty=!0}var N1=["#35d07f","#ffc23c","#ff4b3a"];function Pd(e){let t=H("#live"),i=Ql(),{w:r,h:a,X:n,Y:s}=i,o=Math.min(devicePixelRatio||1,2);if(!r||!y.dirty&&(y.any||y.k))return;(t.width!==Math.round(r*o)||t.height!==Math.round(a*o))&&(t.width=Math.round(r*o),t.height=Math.round(a*o)),y.dirty=!1;let l=t.getContext("2d"),h=bt[y.pal];l.setTransform(o,0,0,o,0,0),l.lineCap=l.lineJoin="round";let c=y.pal+":"+y.k+":"+t.width+"x"+t.height;if(y.key!==c){y.key=c;let b=y.bg=document.createElement("canvas");b.width=Math.ceil(r),b.height=Math.ceil(a);let T=b.getContext("2d");T.fillStyle=h.inks[1],T.fillRect(0,0,r,a);for(let g=0;g<15;g++){T.fillStyle=h.inks[[0,1,4,1,3][g%5]],T.globalAlpha=g%5===4?.75:.9,T.beginPath();let S=a*(g+.2)/14,U=(I,A)=>S+A+Math.sin(I*.013+g*1.7+y.k)*20+Math.sin(I*.034+g*.8)*9+Math.abs((I*.02+g*.3)%1*2-1)*(h.style===1?26:0);for(let I=0;I<=r+6;I+=6)I?T.lineTo(I,U(I,0)):T.moveTo(I,U(I,0));for(let I=r+6;I>=0;I-=6)T.lineTo(I,U(I,a/27+Math.sin(I*.021+g)*10));T.fill(),T.globalAlpha=.8,T.strokeStyle=h.inks[2],T.lineWidth=1.6,T.beginPath();for(let I=0;I<=r+6;I+=6)I?T.lineTo(I,U(I,-3)):T.moveTo(I,U(I,-3));T.stroke()}}l.drawImage(y.bg,0,0,r,a);let d=b=>{let T=y.prof[y.k*qe+ue(Math.round(b*(qe-1)),0,qe-1)];return T<0?null:T},u=y.k===0,p=y.k===y.n-1,v=null,_=null,f=!1;for(let b=0;b<qe&&!f;b++)f=y.prof[y.k*qe+b]>=0;if(y.sh&&y.k<y.m){let b=y.sh,T=ih();_=A=>T(A*3);let g=0,S=b.n-1,U=u?0:y.k-.12,I=p?y.n-.001:Math.min(y.m,y.k+1.12);for(;g<b.n-2&&b.pz[g]/gr<U;)g++;for(;S>g+1&&b.pz[S]/gr>I;)S--;v=[g,S]}let m=(b,T,g,S,U)=>{l.strokeStyle=U,l.lineWidth=S,l.beginPath();let I=!1;for(let A=0;A<=160;A++){let N=U1(T,g,A/160),O=b(N);if(O==null){I=!1;continue}I?l.lineTo(n(O),s(N)):l.moveTo(n(O),s(N)),I=!0}l.stroke()},w=(b,T,g)=>{l.fillStyle=h.ink,l.fillRect(b-24,T-5,48,10);for(let S=0;S<12;S++)for(let U=0;U<2;U++)S+U&1&&(l.fillStyle="#fff",l.fillRect(b-22+S*3.7,T-3.6+U*3.6,3.7,3.6));g&&(l.font="17px Shrikhand,serif",l.textAlign="center",l.lineWidth=4,l.strokeStyle=h.inks[2],l.strokeText(g,b,T+(g==="Start"?-11:21)),l.fillStyle=h.ink,l.fillText(g,b,T+(g==="Start"?-11:21)))},L=(b,T,g)=>{l.fillStyle=h.rail,l.strokeStyle=h.ink,l.lineWidth=3,l.beginPath(),l.arc(b,T,13,0,7),l.fill(),l.stroke(),l.font="18px Shrikhand,serif",l.textAlign="center",l.lineWidth=4,l.strokeStyle=h.inks[2],l.strokeText(g,ue(b,90,r-90),T+36),l.fillStyle=h.ink,l.fillText(g,ue(b,90,r-90),T+36)},R=(b,T,g,S)=>{let U=g===2?17:g===3?15:12.5;if(l.globalAlpha=S?1:.45,l.fillStyle=S?"#fff":"#b9bec9",l.strokeStyle=h.ink,l.lineWidth=3,l.beginPath(),l.arc(b,T,U,0,7),l.fill(),l.stroke(),g===3){l.strokeStyle=h.rail,l.lineWidth=4,l.beginPath(),l.arc(b,T-1,6.5,0,7),l.stroke(),l.beginPath(),l.moveTo(b-9,T+6),l.lineTo(b+9,T+6),l.stroke(),l.globalAlpha=1;return}l.fillStyle=h.rail,l.beginPath(),l.moveTo(b-U*.58,T+U*.38),l.lineTo(b+U*.5,T+U*.38),l.lineTo(b+U*.5,T-U*.5),l.closePath(),l.fill(),l.lineWidth=1.8,l.stroke(),l.globalAlpha=1};if(_){let b=(I,A,N,O)=>{l.strokeStyle=O,l.lineWidth=N,l.beginPath();for(let G=I;G<=A;G++){let W=_(G);G===I?l.moveTo(...W):l.lineTo(...W)}l.stroke()},[T,g]=v;if(b(T,g,17,h.ink),b(T,g,12,h.wood[0]),l.lineCap="butt",y.step===1)for(let I of y.sh.corners){if(I.b/3<T||I.a/3>g)continue;let A=ue(Math.round(I.a/3),T,g),N=ue(Math.round(I.b/3),T,g);N>A&&b(A,N,12,N1[I.level])}if(l.lineCap="round",u&&w(..._(T),"Start"),p&&w(..._(g),"Finish"),y.ok){let I=[];for(let A of y.ok){let N=Math.round(A/3),O=I[I.length-1];O&&N-O[1]<=2?O[1]=N:I.push([N,N])}l.lineCap="round";for(let[A,N]of[[23,"#fff"],[15,"#1fb866"]])for(let[O,G]of I)b(O,Math.max(G,O+1),A,N)}let S=new Set(y.fit.map(I=>Math.round(I[0]))),U=y.step===2?y.j:y.step===3?y.j.filter(I=>S.has(Math.round(_r(y.sh,I[0])))):[];if(y.step===3&&y.tn.length){let I=y.tn[y.tn.length-1][0]+Bs/2;for(let A=0,N=1;N&&A<60;A++)N=0,y.tn.forEach(([O,G],W)=>{let E=60+(O+A*I)*1.3;if(E>y.sh.len-60)return;N=1;let D=Md(y.sh,E)-y.k;if(D<0||D>1)return;let F=_(Math.round(E/3)),z=!A&&y.ph===W;l.beginPath(),l.arc(F[0],F[1],z?12:A?4:6.5,0,7),l.fillStyle=bd[G],l.fill(),l.lineWidth=z?3:A?1:2,l.strokeStyle=z?"#fff":h.ink,l.stroke()})}for(let[I,A]of U){if(I<y.k-.05||I>y.k+1.05||I>y.m)continue;let N=_r(y.sh,I),O=Math.round(N/3),G=_(O);y.sel&&y.sel[0]===I&&(l.fillStyle="#ffd45c",l.beginPath(),l.arc(G[0],G[1],25,0,7),l.fill()),R(G[0],G[1],A,!!y.drag||S.has(Math.round(N)))}if(y.drag&&y.drag.s>=0){let I=_(Math.round(y.drag.s/3));l.fillStyle="#ffd45c",l.strokeStyle=h.ink,l.lineWidth=3,l.beginPath(),l.arc(I[0],I[1],27,0,7),l.fill(),l.stroke(),R(I[0],I[1],y.drag.kind,!0)}}else if(f){m(d,0,1,17,h.ink),m(d,0,1,12,h.wood[0]),u&&w(n(d(0)==null?.5:d(0)),s(0),"Start");let b=qe-1;for(;b&&y.prof[y.k*qe+b]<0;)b--;b<qe*.97&&L(n(y.prof[y.k*qe+b]),s(b/(qe-1)),"Keep going"),p&&w(r/2,s(1),"Finish")}else if(y.k){let b=y.prof[y.k*qe-1];L(n(b<0?.5:b),s(0),"Carry on from here"),p&&w(r/2,s(1),"Finish")}else{let b=Math.min(1,(e-y.t0)/2600%1.35),T=.02+.96*b;l.setLineDash([1,13]),m(Ia,.02,.98,5,h.ink),l.setLineDash([]),m(Ia,.02,T,11,h.ink),m(Ia,.02,T,7,h.wood[0]),w(n(Ia(0)),s(0),"Start"),w(n(Ia(1)),s(1),"Finish"),l.fillStyle=h.rail,l.strokeStyle=h.ink,l.lineWidth=3,l.beginPath(),l.arc(n(Ia(T)),s(T),13,0,7),l.fill(),l.stroke()}}var U1=(e,t,i)=>e+(t-e)*i;function Ld(e){let t=e.length,i=Float32Array.from(e),r=-1;for(let a=0;a<t;a++)if(e[a]>=0){if(r<0)i.fill(e[a],0,a);else for(let n=r+1;n<a;n++)i[n]=e[r]+(e[a]-e[r])*(n-r)/(a-r);r=a}return r>=0&&i.fill(e[r],r),Array.from(i,(a,n)=>+((i[Math.max(0,n-1)]+2*a+i[Math.min(t-1,n+1)])/4).toFixed(3))}function I1(){let e={id:y.id,name:"",pal:y.pal,prof:Ld(y.prof.subarray(0,y.n*qe)),t:y.t};Qr(),e.j=y.j.filter(t=>t[0]<y.n),y.tn.length&&(e.m=y.tn.map(t=>t.slice()));for(let t=0;t<20&&(!e.name||C.own.some(i=>i.name===e.name));t++)e.name=fd[Math.floor(Math.random()*fd.length)];Ke(2),C.own.unshift(e),C.own.length>60&&(C.own.length=60),nt("own",C.own),_d(e,{})}var vt=(e,t,i,r,a,n,s,o,l)=>({id:e,name:t,look:{kind:i,a:r,b:a,c:n},st:s.split("").map(Number),tier:o,say:l}),Mn=["","Common","Uncommon","Rare","Legend"],Dd=["Roll","Grip","Weight","Ink"],ka=[vt("clay","Old Clay",3,1,11,10,"2343",1,"Dug up in somebody\u2019s garden."),vt("pepper","Peppermint",7,0,10,0,"3333",1,"Smells faintly of sweets."),vt("bee","Bumblebee",1,2,13,2,"3423",1,"Buzzes on fast straights."),vt("puddle","Puddle",6,6,5,10,"3324",1,"Leaves everything a bit damp."),vt("lime","Limeade",0,3,10,4,"4323",1,"Fizzy, and a bit light."),vt("brick","Brick End",3,0,1,12,"2352",1,"You don\u2019t bump it. It bumps you."),vt("ink","Inkling",3,7,6,10,"3225",1,"Never goes anywhere without a full bottle."),vt("cats","Alley Cat",0,4,2,11,"3432",1,"Always lands on its feet."),vt("ox","Oxblood",1,0,13,10,"4342",2,"Deep red and in no hurry to share."),vt("sea","Sea Glass",6,5,4,10,"3514",2,"Smoothed by a thousand tides."),vt("plum","Sugar Plum",2,8,9,10,"4333",2,"Sparkly, and knows it."),vt("ball","Ball Bearing",4,11,6,11,"4153",2,"Escaped from a digger."),vt("jelly","Jellyfish",5,9,8,6,"3424",2,"Glows when it\u2019s cross."),vt("humbug","Humbug",7,13,10,13,"4432",2,"Bah."),vt("lagoon","Lagoon",1,5,6,2,"3335",3,"You can hear the sea in it."),vt("lava","Lava Lamp",5,1,0,2,"5324",3,"Mesmerising. Watch the road."),vt("cannon","Cannonball",4,13,1,12,"4253",3,"Clears its own path."),vt("tiger","Tiger Eye",0,1,13,2,"4523",3,"Corners like it\u2019s hunting."),vt("frost","Frostbite",6,10,6,5,"5432",3,"Cold, quick and quiet."),vt("squid","Giant Squid",3,13,9,7,"3425",3,"An unreasonable amount of ink."),vt("milky","Milky Way",2,7,8,10,"5424",4,"There\u2019s a whole sky in there."),vt("gold","King\u2019s Gold",4,2,0,1,"4353",4,"Heavier than it looks. Worth it."),vt("phoenix","Phoenix",5,0,2,1,"5334",4,"Lose it and it always comes back. For someone else."),vt("doodle","The Marblehorn",3,9,5,2,"4434",4,"The one the whole playground talks about.")],At=e=>ka.find(t=>t.id===e)||null;var O1=["Pip","Bosco","Cleo","Taw","Mibs","Dottie","Flint","Rosetta","Ember","Suma","Indigo","Onyx","Mirage","Kintsugi"];function Nd(e,t,i){let r=Math.max(1,...e.map(h=>At(h).tier)),a=O1.slice(),n=ka.filter(h=>!e.includes(h.id)),s=[],o=h=>h.splice(Math.floor(i()*h.length),1)[0],l=Math.min(4,r+1);for(let h of[Math.max(1,l-1),l,1+Math.floor(i()*l)]){let c=n.filter(u=>u.tier===h);for(let u=l;!c.length&&u>0;u--)c=n.filter(p=>p.tier===u);if(c.length||(c=n.slice()),!c.length)break;let d=c[Math.floor(i()*c.length)];n.splice(n.indexOf(d),1),s.push({name:o(a),id:d.id,need:Math.max(1,d.tier-1),skill:[0,.775,.815,.85,.895][d.tier]+Math.min(.02,t*.0015)+(i()-.5)*.02,l:Math.min(4,Math.floor(i()*2)+d.tier-1),r:Math.floor(i()*4)})}return s}function Ud(e,t,i,r){let a=e.log,n=30,s=e.T,o=s.finish,l=[];for(let h=0;h<n;h++){let c=a[Math.min(a.length-1,Math.floor(h/n*a.length))];l.push(c.map(([d,u])=>[Math.round(ue(d/o,0,1)*200),Math.round(u*20)]))}return{pal:i,sd:r,tint:t,row:l,shot:e.shots.filter(h=>h[1]<o).slice(0,60).map(([h,c,d])=>[h,Math.round(c/o*200),Math.round(d*20)]),bend:s.corners.filter(h=>h.level).slice(0,26).map(h=>[Math.round(h.apex/o*200),h.dir,Math.round(ue(h.angle,.3,3)*20)]),loop:s.loops.slice(0,14).map(h=>[Math.round(h.s/o*200),h.s%2>1?1:-1])}}var rh=1.36;function k1(e){let t=bt[e.pal%bt.length],i=xi(e.sd),r=[],a=(l,h,c,d)=>r.push([0,l,h,c,d]),n=l=>.07+l/200*(rh-.14);for(let l=0;l<26;l++)a(i()*1.2-.1,i()*(rh+.2)-.1,.07+i()*.13,t.inks[[0,1,4,3,1,0,2][l%7]]);let s=e.shot.slice();e.row.forEach((l,h)=>{let c=l.map((d,u)=>[d,u]).sort((d,u)=>u[0][0]-d[0][0]);for(let[d,u]of c)a(.5+d[1]/20/4.2*.36+(i()-.5)*.05,n(d[0])+(i()-.5)*.02,(u?.026:.05)*(.8+i()*.5),e.tint[u]);for(h%5===2&&a(i(),n(l[0][0])+(i()-.5)*.1,.03+i()*.03,t.inks[2]);s.length&&s[0][1]<=l[0][0];){let[d,u,p]=s.shift(),v=.5+p/20/4.2*.36,_=n(u)+.05;a(v,_,d?.045:.085,e.tint[d]),a(v,_,d?.02:.04,t.inks[2]);for(let f=0;f<(d?3:8);f++){let m=i()*6.28,w=.05+i()*.16;a(v+Math.cos(m)*w,_+Math.sin(m)*w+.05,.006+i()*.013,e.tint[d])}}});for(let[l,h,c]of e.bend)r.push([1,0,n(l),1,0,h*(.05+c/20*.05),.035]);for(let[l,h]of e.loop)r.push([2,.5+h*.17,n(l),.085,h*.22,.045]);let o=t.style;if(o===1)for(let l=0;l<9;l++)r.push([1,(l+.5)/9,0,0,1,(l&1?1:-1)*.07,.022]);else for(let l=0;l<4;l++)r.push([1,.14+l*.24+(i()-.5)*.06,0,0,1,(l&1?1:-1)*(o===2?.05:.1),.05]);return{O:r,P:t}}function xn(e,t,i,r){let a=r?0:Math.round(i*.055),n=i-a*2,s=Math.round(n*rh)+a*(r?0:2),o=e.getContext("2d");e.width=i,e.height=s;let{O:l,P:h}=k1(t),c=i>400?96:40;o.fillStyle="#fffdf7",o.fillRect(0,0,i,s),o.save(),o.beginPath(),o.rect(a,a,n,s-a*2),o.clip(),o.fillStyle=h.inks[1],o.fillRect(a,a,n,s-a*2);let d=[];for(let u of l){let[p]=u;for(let v of d){let _=v.p;if(p===0){let f=u[1],m=u[2],w=u[3]*u[3];for(let L=0;L<_.length;L+=2){let R=_[L]-f,b=_[L+1]-m,T=Math.sqrt(1+w/Math.max(1e-7,R*R+b*b));_[L]=f+R*T,_[L+1]=m+b*T}}else if(p===1){let[,f,m,w,L,R,b]=u;for(let T=0;T<_.length;T+=2){let g=Math.abs((_[T]-f)*L-(_[T+1]-m)*w),S=R*Math.exp(-g/b);_[T]+=w*S,_[T+1]+=L*S}}else{let[,f,m,w,L,R]=u;for(let b=0;b<_.length;b+=2){let T=_[b]-f,g=_[b+1]-m,S=Math.hypot(T,g)||1e-6,U=L*Math.exp(-Math.abs(S-w)/R)/Math.max(S,.03)*.35,I=Math.cos(U),A=Math.sin(U);_[b]=f+T*I-g*A,_[b+1]=m+T*A+g*I}}}if(p===0){let v=Math.round(c*ue(u[3]/.05,.5,2)),_=new Float64Array(v*2);for(let f=0;f<v;f++){let m=f/v*Math.PI*2;_[f*2]=u[1]+Math.cos(m)*u[3],_[f*2+1]=u[2]+Math.sin(m)*u[3]}d.push({p:_,c:u[4]})}}o.lineJoin="round",o.lineWidth=n*.0032;for(let u of d){let p=u.p;o.beginPath();for(let v=0;v<p.length;v+=2){let _=a+p[v]*n,f=a+p[v+1]*n;v?o.lineTo(_,f):o.moveTo(_,f)}o.closePath(),o.fillStyle=u.c,o.fill(),o.strokeStyle=h.inks[2],o.globalAlpha=.5,o.stroke(),o.globalAlpha=1}if(i>400){let u=xi(9);for(let p=0;p<5200;p++)o.fillStyle=p&1?"#ffffff14":"#1200000d",o.fillRect(a+u()*n,a+u()*(s-a*2),1+u()*2.4,1+u()*1.4)}return o.restore(),e}function Id(e,t,i,r){let a=xn(document.createElement("canvas"),e,r),n=document.createElement("canvas"),s=n.getContext("2d"),o=Math.round(r*.15);n.width=r,n.height=a.height+o,s.fillStyle="#fffdf7",s.fillRect(0,0,r,n.height),s.drawImage(a,0,0),s.fillStyle=bt[e.pal%bt.length].ink,s.textBaseline="alphabetic";let l=Math.round(r*.055);return s.font=`${Math.round(r*.058)}px Shrikhand,serif`,s.fillText(t,l,a.height+o*.34,r*.6),s.font=`500 ${Math.round(r*.032)}px Figtree,sans-serif`,s.fillText(i,l,a.height+o*.68,r*.62),s.textAlign="right",s.font=`${Math.round(r*.044)}px Shrikhand,serif`,s.fillText("Marblehorn",r-l,a.height+o*.34),n}var Sn="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",Gs=4,nh=e=>{let t="";for(let i=0;i<e.length;i+=3){let r=e[i]<<16|(e[i+1]||0)<<8|(e[i+2]||0);t+=Sn[r>>18]+Sn[r>>12&63]+(i+1<e.length?Sn[r>>6&63]:"")+(i+2<e.length?Sn[r&63]:"")}return t},sh=e=>{let t=[],i=0,r=0;for(let a of e){let n=Sn.indexOf(a);if(n<0)throw 0;i=i<<6|n,r+=6,r>=8&&(r-=8,t.push(i>>r&255),i&=(1<<r)-1)}return t},Hs=class{constructor(){this.b=[]}u8(t){this.b.push(ue(Math.round(t),0,255))}n(t){for(t=Math.max(0,Math.round(t));t>127;)this.b.push(t&127|128),t=Math.floor(t/128);this.b.push(t)}z(t){t=Math.round(t),this.n(t<0?-t*2-1:t*2)}s(t){let i=[...new TextEncoder().encode(t)].slice(0,90);this.n(i.length),this.b.push(...i)}},Vs=class{constructor(t){this.b=t,this.i=0}u8(){if(this.i>=this.b.length)throw 0;return this.b[this.i++]}n(t){let i=0,r=1,a;do a=this.u8(),i+=(a&127)*r,r*=128;while(a>127&&r<1e12);if(i>t)throw 0;return i}z(t){let i=this.n(t*2+1);return i&1?-(i+1)/2:i/2}s(){let t=this.n(90),i=[];for(let r=0;r<t;r++)i.push(this.u8());return new TextDecoder().decode(new Uint8Array(i)).replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\ufffd]/g,"").trim()}},ah=e=>e.reduce((t,i,r)=>t+i*(r%7+1)&65535,42);function Od(e){let t=new Hs;t.n(e.length);let i=0;for(let[n,s]of e){let o=ue(Math.round((n-i)*10),0,255);t.u8(o),i+=o/10,t.u8((s+4.3)*29)}let r=e.map((n,s)=>[s,n[2]]).filter(n=>n[1]>.15);t.n(r.length);let a=0;for(let[n,s]of r)t.n(n-a),t.u8(s*10),a=n;return nh(t.b)}function oh(e,t,i,r){let a=new Vs(sh(e)),n=a.n(3e3),s=[],o=[],l=new Array(n).fill(0),h=0;for(let _=0;_<n;_++)h+=a.u8()/10,s.push(h),o.push(a.u8()/29-4.3);let c=0;for(let _=a.n(3e3);_>0;_--)c+=a.n(3e3),l[c]=a.u8()/10;if(n<2)throw 0;let d=_=>_<n&&_/Gs<t?[_/Gs,s[_],o[_],l[_]]:[t,r,o[n-1],0],u=Math.ceil(t*Gs-1e-6),p=_=>d(ue(_,0,u)),v=_=>{let f=p(_-1),m=p(_+1);return m[0]>f[0]?[(m[1]-f[1])/(m[0]-f[0]),(m[2]-f[2])/(m[0]-f[0])]:[0,0]};return{time:t,at(_){let f=ue(Math.floor(_*Gs),0,u-1),m=p(f),w=p(f+1),L=Math.max(.001,w[0]-m[0]),R=ue((_-m[0])/L,0,1),b=v(f),T=v(f+1),g=(S,U,I,A)=>{let N=R*R,O=N*R;return(2*O-3*N+1)*S+(O-2*N+R)*I*L+(3*N-2*O)*U+(O-N)*A*L};return[ue(g(m[1],w[1],b[0],T[0]),0,r),ue(g(m[2],w[2],b[1],T[1]),-4,4),Math.max(0,m[3]+(w[3]-m[3])*R),b[0]+(T[0]-b[0])*R]}}}function kd(e){let t=new Hs,i=e.track;t.u8(2),t.s(e.from);for(let n of["kind","a","b","c"])t.u8(e.look[n]);if(t.n(e.time*1e3),i.prof){t.u8(Math.round(i.prof.length/qe)),t.s(i.name),t.u8(i.pal),t.n(i.sd),t.n((i.t==null?.5:i.t)*100);let n=0;for(let l of i.prof){let h=Math.round(l*1e3);t.z(h-n),n=h}if(t.u8(i.j?1:0),i.j){t.n(i.j.length);for(let[l,h]of i.j)t.n(l*1e5),t.u8(h)}let s=i.m||[];t.n(s.length);let o=0;for(let[l,h]of s)t.n(l-o),t.u8(h),o=l}else t.u8(0),t.u8(i.l),t.u8(i.r);let r=sh(e.run);t.n(r.length),t.b.push(...r);let a=ah(t.b);return t.b.push(a>>8,a&255),"MH2."+nh(t.b)}function lh(e){let t=/MH2\.([A-Za-z0-9_-]{20,60000})/.exec(String(e||""));if(!t)return null;try{let i=sh(t[1]),r=i.splice(-2);if(ah(i)!==(r[0]<<8|r[1]))return"cut";let a=new Vs(i);if(a.u8()!==2)return"cut";let n={from:a.s().slice(0,16)||"A friend",look:{}};for(let h of["kind","a","b","c"])n.look[h]=a.u8()%(h==="kind"?Xa.length:ii.length);if(n.time=a.n(36e5)/1e3,n.time<5)return"cut";let s=a.u8();if(s>zr)return"cut";let o;if(s){o={name:a.s().slice(0,22)||"A track",pal:a.u8()%bt.length,seed:a.n(99999)+0||1,t:a.n(100)/100,prof:[]};let h=0;for(let u=0;u<s*qe;u++){if(h+=a.z(1e3),h<0||h>1e3)return"cut";o.prof.push(h/1e3)}if(a.u8()){o.j=[];for(let u=a.n(400);u>0;u--){let p=a.n(zr*1e5)/1e5,v=a.u8();if(v<1||v>3)return"cut";o.j.push([p,v])}}let c=a.n(200),d=0;c&&(o.m=[]);for(let u=0;u<c;u++){d+=a.n(2e3);let p=a.u8();if(p>7)return"cut";o.m.push([d,p])}}else{let h=a.u8(),c=a.u8();if(h>4||c>3)return"cut";o={l:h,r:c}}let l=[];for(let h=a.n(2e4);h>0;h--)l.push(a.u8());return n.run=nh(l),oh(n.run,n.time,0,1e5).at(1),n.track=o,n.id="c"+ah(i).toString(36)+i.length.toString(36)+Math.round(n.time*1e3).toString(36),s&&(o.id=n.id),n}catch{return"cut"}}var Dr=window.Native||null,F1="https://github.com/theboyjones-oss/marblehorn/releases/latest/download/Marblehorn.apk",_t={},Gd=e=>{_t=e},hh={};function ch(e){let t=e.filter(i=>!hh[i]);return t.length&&_t.view.pics(t.map(i=>At(i).look),bt[8],132).forEach((i,r)=>{hh[t[r]]=i}),e.map(i=>hh[i])}var Fd=null,Bd="",B1=()=>{let e=JSON.stringify(C.look);return e!==Bd&&(Bd=e,Fd=_t.view.pics([C.look],bt[8],132)[0]),Fd},Ws=()=>C.use&&C.bag.m.includes(C.use)?At(C.use):null,yn=()=>{let e=Ws();return e?{look:e.look,st:e.st,name:e.name}:{look:C.look,st:[3,3,3,3],name:"Your own"}},Hd=()=>nt("bag",C.bag),Vd=e=>`<div class="st">${Dd.map((t,i)=>`<span>${t}</span><i class="v${e[i]}" role="img" aria-label="${e[i]} out of 5">${"<u></u>".repeat(5)}</i>`).join("")}</div>`,bn=(e,t)=>{C.after=!1,C.mode="page",C.show=t||null,Ji("page"),H("#page").innerHTML=`<div class="card">${e}</div>`,H("#page").scrollTop=0},Nr=e=>{e.open&&e.close()};function ea(e){_t.leave(),Mi(8),e===void 0&&(e=C.use&&Ws()?C.use:"");let t=e?At(e):null,i=t&&C.bag.m.includes(e),r=(Ws()||{id:""}).id===e,a=ch(C.bag.m),n=ka.filter(o=>!C.bag.m.includes(o.id)),s=H("#page").scrollTop;bn(`<h1>${t?Xe(t.name):"Your own marble"}</h1><p class="sub">${t?`${Mn[t.tier]}. ${Xe(t.say)}`:"Yours for good. You can\u2019t lose it at keepsies."}</p>${Vd(t?t.st:[3,3,3,3])}
  ${r?'<p class="on">You\u2019re racing with this one</p>':i||!t?'<button class="btn" id="us">Race with this one</button>':""}${t?"":'<button class="btn alt" id="ed">Change how it looks</button>'}
  <h2>Your bag</h2><div class="mbs"><button data-m="" aria-pressed="${!e}"><img alt="" src="${B1()}"><span>Your own</span></button>${C.bag.m.map((o,l)=>`<button data-m="${o}" aria-pressed="${o===e}"><img alt="" src="${a[l]}"><span>${Xe(At(o).name)}</span></button>`).join("")}</div>
  <p class="sub">${n.length?`${C.bag.m.length} of ${ka.length} collected. Win the rest at keepsies.`:"You have every marble there is."}</p><button class="btn alt" id="kp">Play keepsies</button><div class="links"><button id="hm">Home</button></div>`,t?t.look:C.look),e!==void 0&&C.bagAt&&(H("#page").scrollTop=s),C.bagAt=1,H("#page").querySelector(".mbs").onclick=o=>{let l=o.target.closest("button");l&&(_t.Snd.init(),_t.Snd.clack(.35),Ke(0),ea(l.dataset.m))},H("#us")&&(H("#us").onclick=()=>{C.use=e,nt("use",e),Ke(1),ea(e)}),H("#ed")&&(H("#ed").onclick=_t.workshop),H("#kp").onclick=()=>Ur(),H("#hm").onclick=_t.home}var zd=()=>{C.bag.of=Nd(C.bag.m,C.bag.wins,Math.random),Hd()};function Ur(){_t.leave(),Mi(6),(!C.bag.of||C.bag.of.some(i=>C.bag.m.includes(i.id)||!At(i.id))||!C.bag.of.length&&C.bag.m.length<ka.length)&&zd();let e=C.bag.of,t=ch(e.map(i=>i.id));bn(`<h1>Keepsies</h1><p class="sub">You each put in a marble. Win the race and you keep both.</p>${e.length?`<div class="list">${e.map((i,r)=>{let a=At(i.id);return`<button class="row lite" data-o="${r}"><img alt="" src="${t[r]}"><span><b>${Xe(a.name)}</b>${Xe(i.name)} is playing for this. ${Mn[a.tier]}</span></button>`}).join("")}</div><button class="btn alt" id="ot">Find other players</button>`:'<p class="news good">You\u2019ve won every marble in the playground. Nobody will play you now.</p>'}<div class="links"><button id="bg">Your bag</button><button id="hm">Home</button></div>`,e.length?At(e[0].id).look:C.look),H("#page").onclick=i=>{let r=i.target.closest("[data-o]");r&&C.mode==="page"&&(_t.Snd.init(),_t.Snd.clack(.35),Wd(+r.dataset.o))},H("#ot")&&(H("#ot").onclick=()=>{_t.Snd.init(),_t.Snd.clack(.2),zd(),Ur()}),H("#bg").onclick=()=>ea(),H("#hm").onclick=_t.home}function Wd(e,t){let i=C.bag.of[e],r=At(i.id),a=C.bag.m.filter(l=>At(l).tier>=i.need),n=ch(a);a.includes(t)||(t=a.slice().sort((l,h)=>At(l).tier-At(h).tier)[0]);let s=H("#page").scrollTop,o=C.stk===i.id;C.stk=i.id,bn(`<h1>${Xe(r.name)}</h1><p class="sub">${Mn[r.tier]}. ${Xe(r.say)}</p>${Vd(r.st)}${a.length?`<h2>What will you put in?</h2><div class="mbs">${a.map((l,h)=>`<button data-m="${l}" aria-pressed="${l===t}"><img alt="" src="${n[h]}"><span>${Xe(At(l).name)}</span></button>`).join("")}</div><p class="sub">You\u2019ll race with it. If you lose, ${Xe(i.name)} keeps ${Xe(At(t).name)}.</p><button class="btn" id="go">Play ${Xe(i.name)}</button>`:`<p class="news">${Xe(i.name)} wants something ${Mn[i.need].toLowerCase()} or better. Win one of those first.</p>`}<div class="links"><button id="bk">Back</button></div>`,r.look),o&&(H("#page").scrollTop=s),a.length&&(H("#page").querySelector(".mbs").onclick=l=>{let h=l.target.closest("button");h&&(l.stopPropagation(),_t.Snd.clack(.3),Wd(e,h.dataset.m))},H("#go").onclick=()=>_t.start(Pi(xr(i.l,i.r)),{keep:{...i,stake:t}})),H("#bk").onclick=l=>{l.stopPropagation(),Ur()}}function uh(e,t){let i=C.bag;i.n++,i.of=null,t?(i.wins++,i.m.includes(e.id)||i.m.push(e.id)):(i.m=i.m.filter(a=>a!==e.stake),i.m.length||(i.m.push("clay"),i.gift=1)),Ws()||(C.use="",nt("use","")),Hd();let r=i.gift;return delete i.gift,r}var jd=(e,t,i)=>t?`<p class="news good">${Xe(At(e.id).name)} is yours, and you keep ${Xe(At(e.stake).name)}.</p>`:`<p class="news">${Xe(e.name)} keeps your ${Xe(At(e.stake).name)}.${i?" You find an Old Clay down the back of the sofa, so you\u2019re not out yet.":""}</p>`;function Xd(e,t,i,r){t.innerHTML=`<h2>Give up?</h2><p>If you leave now, ${Xe(e.name)} keeps your ${Xe(At(e.stake).name)}.</p><button class="btn" id="ok">Keep racing</button><button class="btn alt" id="no">Give it up</button>`,t.showModal(),H("#ok").onclick=()=>{Nr(t),r&&r()},H("#no").onclick=()=>{Nr(t),uh(e,!1),i()}}var z1=()=>new Date().toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}),qd=(e,t,i,r)=>({id:"p"+Date.now().toString(36),q:e,title:t,line:`${_i[i]} in ${ci(r)}, ${z1()}`}),G1=e=>xn(document.createElement("canvas"),e,150,!0).toDataURL("image/jpeg",.8);function js(e,t){let i=()=>C.prints.some(s=>s.id===e.id),r=Id(e.q,e.title,e.line,1e3);t.className="print",t.innerHTML='<div class="sheet2"></div><div class="two"><button class="btn alt" id="kp"></button><button class="btn" id="sh">Share</button></div><p class="nt" id="ps3" hidden></p><button class="btn alt" id="no">Close</button>',t.querySelector(".sheet2").append(r),r.setAttribute("role","img"),r.setAttribute("aria-label",`Marbled print of ${e.title}`);let a=()=>{H("#kp").textContent=i()?"Throw away":"Keep it"};a();let n=s=>{let o=H("#ps3");o&&(o.hidden=!1,o.textContent=s)};H("#kp").onclick=()=>{i()?C.prints=C.prints.filter(s=>s.id!==e.id):(C.prints.unshift({...e,th:G1(e.q)}),C.prints.length>40&&(C.prints.length=40),Ke(1),n("Kept. You\u2019ll find it on the home screen.")),nt("prints",C.prints),a()},H("#no").onclick=()=>Nr(t),H("#sh").onclick=async()=>{let s=e.title.replace(/[^A-Za-z0-9 ]/g,"").trim()+" print.png",o=r.toDataURL("image/png");if(Dr)return Dr.shareFile(s,"image/png",o.split(",")[1]);try{let l=new File([await(await fetch(o)).blob()],s,{type:"image/png"});if(navigator.canShare&&navigator.canShare({files:[l]}))return await navigator.share({files:[l]})}catch(l){if(l&&l.name==="AbortError")return}try{let l=document.createElement("a");l.href=o,l.download=s,l.click(),n("Saved as a picture, if this browser allows it.")}catch{n("This browser won\u2019t share pictures. A screenshot works.")}},t.addEventListener("close",()=>{t.className="",C.mode==="home"&&_t.home(!0)},{once:!0}),t.showModal(),t.scrollTop=0}var Fa=vi("ghosts",{}),dh=e=>Fa[e],$d=(e,t,i)=>{let r=Fa[e];r&&r.t<=t||(Fa[e]={t,run:i},nt("ghosts",Fa))},Yd=e=>{delete Fa[e],nt("ghosts",Fa)},H1=e=>e.track.prof?e.track.name:Pi(xr(e.track.l,e.track.r)).name,V1=e=>e.track.prof?e.track:Pi(xr(e.track.l,e.track.r));function W1(e,t){if(C.set.name)return t();e.innerHTML='<form method="dialog"><h2>Who\u2019s the challenge from?</h2><p>Your friend will see this name on your ghost.</p><input id="nm" maxlength="16" aria-label="Your name" autocomplete="off"><button class="btn" id="ok">Next</button><button class="btn alt" id="no" type="button">Cancel</button></form>',e.showModal(),H("#nm").focus(),H("#ok").onclick=i=>{i.preventDefault();let r=H("#nm").value.trim();r&&(C.set.name=r,nt("set",C.set),Nr(e),t())},H("#no").onclick=()=>Nr(e)}function Xs(e,t,i){W1(i,async()=>{let r=kd({from:C.set.name,look:yn().look,time:t.t,run:t.run,track:e.prof?{...e,sd:Is(e)}:e}),a=`I rolled ${e.name} in ${ci(t.t)} on Marblehorn. Can you beat my ghost?

Copy this whole message, open Marblehorn, tap Challenges, then Paste a challenge.

Get the game: ${F1}

${r}`;if(Dr&&Dr.shareText)return Dr.shareText(a);if(navigator.share)try{return await navigator.share({text:a})}catch(s){if(s&&s.name==="AbortError")return}let n=!1;try{await navigator.clipboard.writeText(a),n=!0}catch{}i.innerHTML=`<h2>${n?"Copied":"Copy this message"}</h2><p>${n?"Paste it into a message to your friend.":"Press and hold the box, choose Select all, then Copy, and send it to your friend."}</p>${n?"":'<textarea id="tx" readonly rows="6"></textarea>'}<button class="btn" id="ok">Done</button>`,n||(H("#tx").value=a,H("#tx").onfocus=()=>H("#tx").select()),i.showModal(),H("#ok").onclick=()=>Nr(i)})}function Tn(e){let t=lh(e);if(!t||t==="cut")return t;let i=C.ch.findIndex(r=>r.id===t.id);return i>=0?C.ch[i]:(C.ch.unshift(t),C.ch.length>20&&(C.ch.length=20),nt("challenges",C.ch),t)}function Ba(e){_t.leave(),Mi(1),bn(`<h1>Challenges</h1><p class="sub">Race a friend\u2019s ghost, on their track or one of the game\u2019s.</p>${e?`<p class="news">${Xe(e)}</p>`:""}<button class="btn" id="pt">Paste a challenge</button>${C.ch.length?`<h2>Waiting for you</h2><div class="list">${C.ch.map(t=>`<button class="row lite plain" data-c="${Xe(t.id)}"><span><b>${Xe(t.from)}</b>${Xe(H1(t))}, ${ci(t.time)}${t.mt?t.mt<t.time?`. Beaten: ${ci(t.mt)}`:`. Your best: ${ci(t.mt)}`:""}</span></button>`).join("")}</div>`:""}<h2>Send one</h2><p>Race any track, then tap Challenge a friend on its page. Your best run goes with it as a ghost.</p><div class="links"><button id="hm">Home</button></div>`,C.look),H("#page").onclick=t=>{let i=t.target.closest("[data-c]");i&&ta(C.ch.find(r=>r.id===i.dataset.c))},H("#hm").onclick=_t.home,H("#pt").onclick=async()=>{let t="";Dr&&Dr.paste&&(t=Dr.paste()||"");let i=lh(t);if(i&&i!=="cut")return ta(Tn(t));j1(i==="cut")}}function j1(e){let t=_t.dlg;t.innerHTML=`<h2>Paste a challenge</h2><p id="bx">${e?"Part of that message is missing. Copy the whole thing and try again.":"Copy the whole message from your friend, then press and hold in the box and choose Paste."}</p><textarea id="tx" rows="5" aria-label="Challenge message"></textarea><button class="btn" id="ok">Open it</button><button class="btn alt" id="no">Cancel</button>`,t.showModal(),H("#no").onclick=()=>Nr(t),H("#ok").onclick=()=>{let i=Tn(H("#tx").value);if(i&&i!=="cut")return Nr(t),ta(i);H("#bx").textContent=i==="cut"?"Part of that message is missing. Copy the whole thing and try again.":"There\u2019s no challenge in that. It should have a long line starting MH2.",Ke(1)}}function ta(e){_t.leave();let t=V1(e);Mi(t.pal),bn(`<h1>${Xe(e.from)}\u2019s challenge</h1><p class="sub">Roll ${Xe(t.name)} in under ${ci(e.time)}.</p>${e.mt?`<p class="news ${e.mt<e.time?"good":""}">${e.mt<e.time?`You did it in ${ci(e.mt)}.`:`Your best so far is ${ci(e.mt)}.`}</p>`:""}<button class="btn" id="go">Race the ghost</button>${e.mr?'<button class="btn alt" id="sb">Send your ghost back</button>':""}<div class="links">${t.prof?'<button id="kt">Keep this track</button>':""}<button id="dl">Delete</button><button id="hm">Home</button></div>`,e.look),H("#go").onclick=()=>_t.start(t,{ch:e}),H("#sb")&&(H("#sb").onclick=()=>Xs(t,{t:e.mt,run:e.mr},_t.dlg)),H("#kt")&&(C.own.some(r=>r.id==="k"+e.id)?H("#kt").hidden=!0:H("#kt").onclick=()=>{C.own.unshift({...t,id:"k"+e.id}),C.own.length>60&&(C.own.length=60),nt("own",C.own),Ke(1),H("#kt").textContent="Kept in your tracks",H("#kt").disabled=!0}),H("#dl").onclick=()=>{C.ch=C.ch.filter(i=>i!==e),nt("challenges",C.ch),Ba()},H("#hm").onclick=_t.home}var Ie=new Ds(H("#gl")),rt=H("#ask"),wn={},Wt={t:0,n:0},qs=0,En=0,ia=e=>C.lg.s[e]||(C.lg.s[e]={round:0,pts:{},res:[],best:0}),ep=()=>nt("league",C.lg);function tp(e){let t=ia(e);return["You",...si[e].rivals].map((r,a)=>({name:r,me:!a,p:t.pts[r]||0,w:(t.wins||{})[r]||0,i:a})).sort((r,a)=>a.p-r.p||a.w-r.w||a.me-r.me||r.i-a.i)}var ip=(e,t)=>`<ol class="table">${e.map(i=>`<li class="${i.me?"me":""}">${i.c?`<i style="background:${i.c}"></i>`:""}<b>${Xe(i.name)}</b><span>${t(i)}</span></li>`).join("")}</ol>`,Kd={},X1=e=>Kd[e]||(Kd[e]=Ie.swatch(bt[e],e+1,150,130)),Rn=()=>{C.after=!1,C.show=null,H("#page").onclick=null,clearTimeout(C.late),Os(!1),Pe.hush(),we.on(!1)};function fr(e){let t=e===!0?H("#home").scrollTop:0;Rn(),C.mode="home";let i=Math.min(C.lg.open,4),r=ia(i),a=si[i],n=r.round>=4;Mi(a.rounds[Math.min(3,r.round)].pal),Ji("home");let s=o=>{let l=C.best[o.id];return`<button class="row" data-p="${o.id}"><img alt="" src="${X1(o.pal)}"><span><b>${Xe(o.name)}</b>${l?`${_i[l.p]}, best ${ci(l.t)}`:"Not raced yet"}</span></button>`};H("#home").innerHTML=`<h1 class="logo">Marblehorn</h1><div class="sheet"><button class="pill gear" id="gear">Settings</button>
  <button class="big" id="lgo"><b>${a.name}</b>${n?"Season finished. See the table":`Race round ${r.round+1} of 4: ${Xe(a.rounds[r.round].name)}`}</button>
  <div class="two"><button class="tile" id="mine"><b>Your marbles</b>Racing: ${Xe(yn().name)}</button><button class="tile" id="draw"><b>Draw a track</b>With jumps, loops and a tune</button></div>
  <div class="two"><button class="tile" id="keep"><b>Keepsies</b>Win your rivals\u2019 marbles</button><button class="tile" id="chal"><b>Challenges</b>${C.ch.some(o=>!o.mt)?`${Xe(C.ch.find(o=>!o.mt).from)} is waiting`:"Race a friend\u2019s ghost"}</button></div>
  ${C.prints.length?`<h2>Your prints</h2><div class="strip">${C.prints.map((o,l)=>`<button data-pr="${l}" aria-label="Print of ${Xe(o.title)}"><img alt="" src="${o.th}"></button>`).join("")}</div>`:""}
  ${C.own.length?`<h2>Your tracks</h2><div class="list">${C.own.map(s).join("")}</div>`:""}
  <h2>Leagues</h2><div class="list">${si.map((o,l)=>{let h=ia(l),c=l>C.lg.open;return`<button class="row plain" data-l="${l}" ${c?'data-locked="1"':""}><span><b>${o.name}</b>${c?`Finish in the top 3 of the ${si[l-1].name}`:h.best?`Best season: ${_i[h.best]}`:o.blurb}</span></button>`}).join("")}</div>
  <h2>Single race</h2><div class="list">${si.map((o,l)=>l<=C.lg.open?o.rounds.map((h,c)=>s(Pi(xr(l,c)))).join(""):"").join("")}</div></div>`,H("#home").scrollTop=t}function Ir(e,t,i){i||Rn(),C.after=!!i,C.mode="league";let r=si[e],a=ia(e),n=a.round>=4;i||Mi(r.rounds[Math.min(3,a.round)].pal),Ji("page"),H("#page").innerHTML=`<div class="card">${t||""}<h1>${r.name}</h1><p class="sub">${n?"Season finished":a.round?`After ${a.round} of 4 rounds`:`Four rounds. Finish in the top 3 to ${e<4?"move up":"take a medal"}.`}</p>${ip(tp(e),s=>s.p+" pts")}
  ${n?`${e<4&&C.lg.open>e?`<button class="btn" id="up">Go to the ${si[e+1].name}</button>`:""}<button class="btn ${e<4&&C.lg.open>e?"alt":""}" id="re">Start a new season</button>`:`<button class="btn" id="go">Race round ${a.round+1}</button>`}<div class="links"><button id="hm">Home</button></div>
  <ul class="rounds">${r.rounds.map((s,o)=>`<li class="${o===a.round?"now":""}"><span>${Xe(s.name)}</span><span>${a.res[o]?_i[a.res[o]]:o===a.round?"Next":""}</span></li>`).join("")}</ul></div>`,H("#page").scrollTop=0,H("#go")&&(H("#go").onclick=()=>er(Pi(xr(e,a.round)),{league:e})),H("#re")&&(H("#re").onclick=()=>{C.lg.s[e]={round:0,pts:{},res:[],best:a.best},ep(),Ir(e,"",i)}),H("#up")&&(H("#up").onclick=()=>Ir(e+1,"",i)),H("#hm").onclick=fr}function Ys(e,t){if(!t&&String(e.id)[0]==="c"&&!e.own){let n=C.ch.find(s=>s.id===e.id);if(n)return ta(n)}t||(Rn(),Mi(e.pal)),C.after=!!t,C.mode="page",Ji("page");let i=C.best[e.id],r=!!e.prof,a=vr(Us(e));if(H("#page").innerHTML=`<div class="card ${t?"res":""}">${t&&t.print?'<button id="pr" aria-label="See the print of this race"></button>':""}${t&&t.head?`<h1>${t.head}</h1>`:`<h1>${t?t.pos===1?"You won!":_i[t.pos]+" place":Xe(e.name)}</h1>`}<p class="sub">${t?ci(t.time)+(t.record?", your fastest yet":""):i?`Best: ${_i[i.p]} in ${ci(i.t)}`:`${(a.len/1e3).toFixed(1)} km`}</p>${t&&t.extra?t.extra:""}${t?ip(t.table,n=>n.t):`<div style="margin-top:12px">${vn(Zl(a))}</div>`}
  ${t&&t.league!=null?'<button class="btn" id="tb">See the league table</button>':`<button class="btn" id="go">${t&&t.go?t.go:t?"Race again":"Race it"}</button>`}${(t?t.dare:dh(e.id))?`<button class="btn alt" id="df">${t&&t.ch?"Send your ghost back":"Challenge a friend"}</button>`:""}<div class="links">${r&&!t?'<button id="rn">Rename</button><button id="dl">Delete</button>':""}<button id="hm">Home</button></div></div>`,H("#page").scrollTop=0,H("#tb")&&(H("#tb").onclick=()=>Ir(t.league,t.news,!0)),H("#go")&&(H("#go").onclick=()=>t&&t.next?t.next():er(e,{quick:!!t,ch:t&&t.ch})),H("#hm").onclick=fr,H("#df")&&(H("#df").onclick=()=>t&&t.ch?Xs(e,{t:t.ch.mt,run:t.ch.mr},rt):Xs(e,dh(e.id),rt)),H("#pr")){let n=document.createElement("canvas");xn(n,t.print.q,260),H("#pr").append(n),H("#pr").onclick=()=>js(t.print,rt)}r&&!t&&(H("#rn").onclick=()=>Jd("Name your track",e.name,n=>{e.name=n,nt("own",C.own),Ys(e)}),H("#dl").onclick=()=>Jd(`Delete ${e.name}?`,null,()=>{C.own=C.own.filter(n=>n!==e),nt("own",C.own),delete C.best[e.id],nt("times",C.best),Yd(e.id),fr()}))}function Jd(e,t,i){rt.innerHTML=`<form method="dialog"><h2>${Xe(e)}</h2>${t!=null?`<input id="nm" maxlength="22" value="${Xe(t)}" aria-label="Name" autocomplete="off">`:"<p>The track and its times will be gone for good.</p>"}<button class="btn" id="ok">${t!=null?"Save name":"Delete"}</button><button class="btn alt" id="no" type="button">Cancel</button></form>`,rt.showModal(),t!=null&&H("#nm").select(),H("#ok").onclick=r=>{r.preventDefault();let a=t!=null?H("#nm").value.trim():1;rt.close(),a&&i(a)},H("#no").onclick=()=>rt.close()}function pr(e){let t=C.set,i=(r,a)=>`<div class="seg">${a.map(([n,s])=>`<button type="button" data-k="${r}" data-v='${JSON.stringify(n)}' aria-pressed="${t[r]===n}">${s}</button>`).join("")}</div>`;rt.innerHTML=`<h2>Settings</h2><p class="lb">Controls</p>${i("mode",[["tilt","Tilt"],["touch","Touch"]])}<p class="nt">${e||"Tilt the phone, drag anywhere, or use the arrow keys on a computer."}</p>${t.mode==="tilt"?`<p class="lb">Tilt sensitivity</p>${i("sens",[[0,"Low"],[1,"Medium"],[2,"High"]])}<button class="btn alt" id="tn">Set up tilt again</button>`:""}<p class="lb">Steering help</p>${i("help",[[!0,"On"],[!1,"Off"]])}<p class="lb">Sound</p><div class="seg"><button data-m="0" aria-pressed="${!C.mute}">On</button><button data-m="1" aria-pressed="${C.mute}">Off</button></div><button class="btn" id="ok">Done</button>`,rt.open||rt.showModal(),H("#ok").onclick=()=>rt.close(),H("#tn")&&(H("#tn").onclick=()=>ph(()=>pr())),rt.querySelectorAll(".seg button").forEach(r=>r.onclick=async()=>{if(r.dataset.m)return C.mute=r.dataset.m==="1",Pe.mute(C.mute),nt("mute",C.mute),pr();let a=r.dataset.k,n=JSON.parse(r.dataset.v);if(a==="mode"&&n==="tilt"){if(t.mode="tilt",nt("set",t),Lr(),pr("Asking your phone\u2026"),await gn.ask())return t.tuned?pr():ph(()=>pr());t.mode="touch",nt("set",t),Lr(),rt.open&&pr(rp);return}t[a]=n,a==="sens"&&(t.fwd=0),nt("set",t),Lr(),pr()})}var rp="To steer by tilting, use the Marblehorn app, or open this game in your phone\u2019s own browser. The Claude app doesn\u2019t let pages feel the phone move.";function ap(){Rn(),C.show=null,C.mode="gar",Ji("gar");let e=i=>{C.look=i,nt("look",i),t()},t=()=>{let i=C.look,r=H(".bench")?H(".bench").scrollTop:0,a=(o,l)=>`<p class="lb">${o}</p><div class="sw">${ii.map((h,c)=>`<button data-k="${l}" data-i="${c}" aria-pressed="${i[l]===c}" aria-label="${Fh[c]}"><i style="background:${h}"></i></button>`).join("")}</div>`;H("#gar").innerHTML=`<div id="turn"></div><button class="pill tl" id="gb">Done</button><button class="pill tr" id="gr">Surprise me</button><div class="bench"><p class="lb">Glass</p><div class="chips">${Xa.map((o,l)=>`<button data-k="kind" data-i="${l}" aria-pressed="${i.kind===l}">${o}</button>`).join("")}</div>${a("Main colour","a")}${a("Second colour","b")}${a("Tint and third colour","c")}</div>`,H(".bench").scrollTop=r,H("#gb").onclick=()=>{C.use="",nt("use",""),ea("")},H("#gr").onclick=()=>{Pe.init(),Pe.ping(.5),e(uo(Math.random))},H(".bench").onclick=o=>{let l=o.target.closest("[data-k]");l&&(Pe.init(),Pe.clack(.35),Ke(0),e(Object.assign({},C.look,{[l.dataset.k]:+l.dataset.i})))};let n=null,s=H("#turn");s.onpointerdown=o=>{n=[o.clientX,o.clientY];try{s.setPointerCapture(o.pointerId)}catch{}},s.onpointermove=o=>{n&&(wn.d=(wn.d||0)+(o.clientX-n[0])*.014,wn.e=(wn.e||0)+(o.clientY-n[1])*.014,n=[o.clientX,o.clientY])},s.onpointerup=s.onpointercancel=()=>{n=null}};t()}var np="On your side, the phone can\u2019t feel you tip it forward. Roll back a little, or switch to touch in Settings.";function ph(e){let t=0,i=0,r=0,a=1,n=0,s=0,o=!1;we.clear(),we.on(!0),rt.innerHTML='<h2 id="th"></h2><p id="tp"></p><div class="gauge"><i></i></div><button class="btn" id="ok"></button><button class="btn alt" id="no">Skip</button>',rt.open||rt.showModal();let l=rt.querySelector(".gauge i"),h=H("#ok"),c=(v,_,f)=>{H("#th").textContent=v,H("#tp").textContent=_,h.textContent=f||"",h.hidden=!f},d=()=>{o||(o=!0,cancelAnimationFrame(n),rt.removeEventListener("close",d),rt.open&&rt.close(),e&&e())},u=()=>{t=0,c("Set up tilt","Hold the phone the way you want to play, then press the button.","This is comfortable")};u();let p=v=>{n=requestAnimationFrame(p);let _=Math.min(.05,(v-s)/1e3||0);if(s=v,we.read(_),t!==1)return;let f=we.raw;l.style.width=Math.min(100,Math.abs(f)/12*100)+"%",Math.abs(f)>7?(Math.sign(f)!==a&&(a=Math.sign(f),i=r=0),i+=_,r=Math.max(r,Math.abs(f)),i>.6&&(t=2,C.set.flip=a<0,C.set.fwd=ue(r*.8,7,16),C.set.tuned=1,nt("set",C.set),Lr(),Ke(2),Pe.tick(1),c("Got it","That now makes you go faster. Tip the other way to slow down, and lean left or right to steer.","Ready to roll"),H("#no").textContent="Do it again")):i=0};n=requestAnimationFrame(p),h.onclick=()=>{if(t)return d();if(!we.live){H("#tp").textContent="No tilt reading yet. Give the phone a little move and try again.";return}if(we.level(we.v,null,!0),we.blind()){H("#tp").textContent=np;return}t=1,i=r=0,c("Now tip it forward","Tip the phone the way you want to go faster, and hold it there.")},H("#no").onclick=()=>{t===2?(H("#no").textContent="Skip",l.style.width="0",u()):(C.set.tuned=1,nt("set",C.set),d())},rt.addEventListener("close",d)}var q1=["M50 92V58Q50 34 78 20","M34 92V50Q34 30 56 30H80","M28 92V44Q28 16 52 16T76 44V60"],$1=["M60 16L82 17L74 38","M64 12L84 30L64 48","M58 46L76 66L94 46"];function er(e,t){if(t=t||{},Pe.init(),!C.asking){if(C.set.mode==="tilt"&&!we.has()){C.asking=!0,gn.ask().then(i=>{if(C.asking=!1,i||(C.set.mode="touch",nt("set",C.set),Lr(),!("ontouchstart"in window)))return er(e,t);rt.innerHTML=`<h2>Tilt isn\u2019t available here</h2><p>${rp}</p><button class="btn" id="ok">Play with touch</button>`,rt.showModal(),H("#ok").onclick=()=>{rt.close(),er(e,t)}});return}if(we.useTilt()&&!C.set.tuned)return ph(()=>er(e,t));clearTimeout(C.late),C.after=!1,C.mode="load",C.p=e,C.o=t,Mi(e.pal),Ji("run"),H("#hud").className="",H("#hud").innerHTML=`<div class="top"><div><b id="ps">6th</b><b id="sp"><span>0</span><small>km/h</small></b></div><button class="pill" id="quit">Leave</button><span></span></div><canvas id="mini" role="img" aria-label="Map of the marbles around you"></canvas><div id="bar">${[5,4,3,2,1,0].map(i=>`<i data-i="${i}"></i>`).join("")}</div><div id="note"><svg viewBox="0 0 100 100"><path id="na"/><path id="nh"/></svg><b></b></div><div id="msg" aria-live="polite"></div><canvas id="plan"></canvas><div id="intro"><h1>${Xe(e.name)}</h1>${t.league!=null?`<p>${si[t.league].name}, round ${ia(t.league).round+1}</p>`:""}${vn(Zl(vr(Us(e))))}</div><div id="tip"></div><button id="jar" aria-label="Splash ink"><i></i><svg viewBox="0 0 64 76" aria-hidden="true"><path d="M23 4h18v12c0 4 15 9 15 24v24c0 5-3 8-8 8H16c-5 0-8-3-8-8V40c0-15 15-20 15-24z"/></svg><b>Ink</b></button><div id="ball"><i></i></div><button class="pill" id="cen">Reset tilt</button><div id="rdy" hidden></div>`,C.began=!1,H("#jar").className=we.useTilt()?"mid":"",H("#jar").onpointerdown=i=>{i.preventDefault(),Ga()},H("#quit").onclick=()=>{An()||mh()},H("#cen").onclick=()=>{we.centre(),Ke(1),Qi("Tilt reset")},setTimeout(()=>{if(C.mode!=="load")return;(!C.M||C.Mid!==e.id)&&(C.M=Ih(Us(e),Is(e),{diff:e.diff,items:e.j,tune:e.m}),C.Mid=e.id);let i=e.l==null?C.lg.open:e.l,r=t.keep,a=r?At(r.stake):yn(),n,s;if(r){let o=At(r.id);n=[{name:r.name,skill:r.skill,st:o.st}],s=[o.look]}else t.ch?(n=[{name:t.ch.from,skill:1,gst:oh(t.ch.run,t.ch.time,C.M.start,C.M.finish)}],s=[t.ch.look]):(n=kh(i,e.l==null?-.01:0),s=zh(n.map(o=>o.name),a.look));if(Ie.load(C.M,bt[e.pal],[a.look,...s]),Ie.tint[1]===Ie.tint[0]){let o=ii[s[0].b];Ie.tint[1]=o===Ie.tint[0]?"#fbf3e2":o,Ie.dyes()}C.race=new Nn(C.M,n,Date.now()%9999,C.set.help?.5:.12,a.st),H("#hud").style.setProperty("--dye",Ie.tint[0]),C.r=C.race.me,C.over=0,C.lastPos=C.race.all.length,H("#ps").textContent=_i[C.lastPos],C.cal=!1,Os(!0),we.on(!0),we.clear(),we.touch.steer=0,we.touch.gas=.35,Ns.load(C.M,bt[e.pal],Ie.tint),document.querySelectorAll("#bar i").forEach(o=>{if(!C.race.all[o.dataset.i])return o.remove();o.style.background=Ie.tint[o.dataset.i]}),$s(),t.quick?(H("#intro").hidden=!0,Ie.u.front.value=1e6,gh()):(C.mode="map",Wt.t=0,Pe.drop())},40)}}var Zd=()=>{Pe.c&&Pe.c.resume(),C.o.league!=null?Ir(C.o.league):C.o.keep?Ur():C.o.ch?ta(C.o.ch):fr()},mh=()=>{if(C.o.keep&&C.began&&!C.r.done)return Xd(C.o.keep,rt,Zd);Zd()};function $s(){let e=C.r,t=H("#jar");if(!e||!t)return;let i=e.tank>=1;t.firstChild.style.transform=`scaleY(${ue(e.tank,0,1)})`,t.classList.toggle("full",i),t.lastChild.textContent=i?"Splash!":"Ink"}function Ga(){if(C.mode!=="ride")return;let e=[];if(C.race.fire(e))sp(e),C.shot=(C.shot||0)+1;else if(C.r.tank<1&&za("dry",600)){let t=H("#jar");t.classList.remove("dry"),t.offsetWidth,t.classList.add("dry")}}function An(){return C.mode==="ride"?(fh(),!0):C.mode==="count"?(C.mode="ride",fh(),!0):C.mode==="grid"?(gh(),!0):!1}function gh(){C.mode="ready",vh(!1)}function fh(){C.mode!=="ride"||C.r.done||(C.mode="pause",C.pn=performance.now(),Pe.c&&Pe.c.suspend(),vh(!0))}function vh(e){let t=H("#rdy"),i=we.useTilt();C.cs=0,H("#hud").classList.remove("go"),H("#quit").hidden=e,H("#quit").textContent="Leave",H("#cen").hidden=H("#ball").hidden=!0,H("#tip").textContent="",H("#msg").className="",H("#msg").textContent="",H("#note").className="",t.innerHTML=`<div class="rw">${i?'<div id="lvl"><i></i></div>':""}<div><h2>${e?"Paused":"Ready?"}</h2><p id="rm">${i?"Stand, sit or lie back. If you\u2019ve moved, hold the phone how you like it and calibrate.":e?"Take your time.":"Drag to steer. Drag up to roll faster, down to slow. Arrow keys work too."}</p></div></div><button class="btn" id="rg">${e?"Carry on":"Start race"}</button>${i?'<button class="btn alt" id="rc">Calibrate</button>':""}<div class="links">${e?'<button id="rl">Leave race</button>':""}</div>`,t.hidden=!1,H("#rg").onclick=()=>{C.cs||(t.hidden=!0,H("#quit").hidden=!1,H("#quit").textContent="Pause",H("#cen").hidden=H("#ball").hidden=!we.useTilt(),H("#hud").classList.add("go"),Pe.c&&Pe.c.resume(),C.mode=e?"count":"grid",Wt.t=0,Wt.n=4)},H("#rg").focus({preventScroll:!0}),i&&(H("#rc").onclick=()=>{if(!we.live){H("#rm").textContent="No tilt reading yet. Give the phone a little move and try again.";return}C.cs||(C.cs=1,C.ct=0,H("#rm").textContent="Hold still\u2026",H("#rc").disabled=H("#rg").disabled=!0)}),e&&(H("#rl").onclick=mh)}function Qd(e){if(!we.useTilt()||rt.open)return;we.read(e),H("#lvl i").style.transform=`translate(${we.steer*27}px,${-we.gas*27}px)`,H("#lvl").className=we.gas>.12?"go":we.gas<-.12?"br":"";let t=i=>{C.cs=0,Ke(2),H("#rm").textContent=i,H("#rc").disabled=H("#rg").disabled=!1};if(C.cs===2){let i=we.rawL,r=Math.sign(i);Math.abs(i)<8||r!==C.csn?(C.ct=0,C.csn=r):(C.ct+=e)>.45&&(C.set.over=r,nt("set",C.set),Lr(),C.cal=!0,t("Done. That now steers right. Bring it back to level to start."));return}if(C.cs&&(we.settle(C.ct===0,!0),C.ct+=e,C.ct>.8)){if(we.over){C.cs=2,C.ct=0,Ke(1),H("#rm").textContent="You\u2019re on your back. Now lean the phone to the right and hold it.";return}C.cal=!we.blind(),t(C.cal?"Done. This is now level. Tip and lean to try it.":np)}}function Qi(e){let t=H("#msg");t&&(t.textContent=e,t.className="",t.offsetWidth,t.className="pop"+(/^(\d|Go!)$/.test(e)?" cnt":""))}var za=(e,t)=>{let i=performance.now();return i-(C[e]||0)<t?!1:(C[e]=i,!0)};function sp(e){let t=C.r;for(let[i,r]of e){let a=i===t||r[0]==="clack"&&r[2]===t,n=Math.abs(i.s-t.s);if(!a){n<50&&(r[0]==="clack"&&za("ck",70)&&Pe.clack(r[1]*.35*(1-n/50)),r[0]==="splash"&&(Ie.splash(r[1],Ie.mb[i.id].u.a.value),Pe.splash(.35)),r[0]==="peg"&&Pe.ping(.2*r[1]),r[0]==="barrier"&&za("bk",120)&&Pe.bounce(r[1]*.3*(1-n/50)),r[0]==="fall"&&i.s>t.s&&i.name&&Qi(`${i.name} missed the jump!`),r[0]==="squirt"&&n<34&&Pe.squirt(.35)),r[0]==="inked"&&r[1]===t&&(Pe.squirt(.9),Ke(2),Ie.shake=Math.max(Ie.shake,.6),Ie.splat(t.p,i.id),Qi(`${i.name} inked you!`));continue}if(r[0]==="clack")za("ck",60)&&(Pe.clack(.3+.7*r[1]),r[1]>.25&&(Ke(1),Ie.shake=Math.max(Ie.shake,r[1]*.7),Ie.glint(t.p,Math.round(6+r[1]*18),.6+r[1])));else if(r[0]==="peg")Pe.ping(.4+.6*r[1]),Ke(1),Ie.shake=Math.max(Ie.shake,.3+r[1]*.5),Ie.glint(t.p,16,1);else if(r[0]==="barrier")Pe.bounce(r[1]),Ke(r[1]>.6?2:1),Ie.shake=Math.max(Ie.shake,.3+r[1]*.6),Ie.glint(t.p,Math.round(8+r[1]*14),.8);else if(r[0]==="touch")Pe.clack(ue(r[1]/14,.1,.4));else if(r[0]==="drop")Pe.drip(t.tank),Ke(0),Ie.take(r[1],!0),$s(),r[2]&&(Pe.tick(1),Ke(1),C.shot||Qi("Ink ready!"));else if(r[0]==="squirt")Pe.squirt(1),Ke(2),$s();else if(r[0]==="inked")za("ik",500)&&Qi(`You inked ${r[1].name}!`),Ie.splat(r[1].p,t.id);else if(r[0]==="chime")Pe.chime(r[1].n);else if(r[0]==="pad")Pe.boost(),Ke(1);else if(r[0]==="land")Pe.thud(ue(r[1]*.5,.15,.6)),Pe.clack(.3),Ke(1),Ie.shake=Math.max(Ie.shake,ue(r[1]*.5,0,.7));else if(r[0]==="fall")Pe.drop(),Ke(2),Qi("Too slow!");else if(r[0]==="splash")Pe.splash(1),Ie.splash(r[1],Ie.mb[0].u.a.value),Ke(3);else if(r[0]==="finish"){Pe.end(t.pos<4),Ke(3),Qi(t.pos===1?"You won!":_i[t.pos]+" place"),C.over=2.6,Pe.band=!1;for(let s=0;s<70;s++)Ie.puff([t.p[0]+(Math.random()-.5)*14,t.p[1]+4+Math.random()*6,t.p[2]+(Math.random()-.5)*14],[(Math.random()-.5)*6,Math.random()*4,(Math.random()-.5)*6],.16+Math.random()*.25,2+Math.random(),Ie.u.inks.value[s%5],4)}}t.pos!==C.lastPos&&!t.done&&(t.pos<C.lastPos&&t.t>3&&t.fell<=0&&za("ptm",1500)&&Qi(t.pos===1?"You lead!":"Up to "+_i[t.pos]),C.lastPos=t.pos,H("#ps").textContent=_i[t.pos])}function Y1(){let e=C.r,t=H("#note"),i=e.done||e.fell>0?null:Oh(C.M,e);if(!i){t.className="",C.nc=null;return}let{c:r,dist:a}=i,n=Math.sqrt(18.5/Math.max(r.k,1e-4)*1.05+2*7.5*Math.max(0,a+(r.apex-r.a)*.4-4)),s=r.level===0?"g":e.v>n?"r":e.v>n*.86||r.level===2?"a":"g";if(C.nc!==r){C.nc=r;let h=r.angle>1.75?2:r.angle>.85?1:0;H("#na").setAttribute("d",q1[h]),H("#nh").setAttribute("d",$1[h]),t.querySelector("svg").style.transform=r.dir<0?"scaleX(-1)":""}t.className="on "+s;let o=s==="r"?"Brake!":r.level===0?"Flat out":r.level===1?"Ease off":"Slow",l=t.querySelector("b");l.textContent!==o&&(l.textContent=o),s==="r"&&C.warn!==r&&(C.warn=r,Pe.tick(1),Ke(1))}function op(){Pe.hush(),we.on(!1),clearTimeout(C.late),C.late=setTimeout(()=>Os(!1),9e4);let e=C.race,t=C.r,i=C.p,r=C.o.league;t.steer=t.gas=0;for(let v=0;v<9e3&&e.all.some(_=>!_.done);v++)e.step(1/60);let a=e.order(),n=a[0].time,s=C.o.keep,o=C.o.ch,l=s||o,h=l?null:C.best[i.id],c=!h||t.time<h.t,d=Od(e.trk),u=qd(Ud(e,Ie.tint.slice(0,e.all.length),i.pal,Math.floor(t.time*1e3)%99991+1),i.name,t.pos,t.time);l||(C.best[i.id]={p:Math.min(t.pos,h?h.p:6),t:Math.min(t.time,h?h.t:1e9)},nt("times",C.best),$d(i.id,t.time,d));let p={pos:t.pos,time:t.time,record:c&&!!h,league:r,print:u,dare:!l&&r==null,table:a.map((v,_)=>({name:v.name,me:v===t,c:Ie.tint[v.id],t:r!=null?`+${ho[_]} pts`:v.done?_?"+"+(v.time-n).toFixed(1):ci(n):""}))};if(s){let v=t.pos===1,_=uh(s,v);C.show=null,p.head=v?"You won it!":`${Xe(s.name)} won`,p.extra=jd(s,v,_),p.go=v?"Play again":"Win something back",p.next=Ur}if(o){let v=o.time-t.time;(!o.mt||t.time<o.mt)&&(o.mt=t.time,o.mr=d),nt("challenges",C.ch),p.head=v>0?"You beat the ghost!":"Not this time",p.extra=`<p class="news ${v>0?"good":""}">${v>0?`You were ${v.toFixed(1)} s quicker than ${Xe(o.from)}.`:`${Xe(o.from)} was ${(-v).toFixed(1)} s quicker.`}</p>`,p.ch=o,p.dare=1}if(r!=null){let v=ia(r);if(a.forEach((_,f)=>{v.pts[_.name]=(v.pts[_.name]||0)+ho[f],f||(v.wins=v.wins||{},v.wins[_.name]=(v.wins[_.name]||0)+1)}),v.res[v.round]=t.pos,v.round++,v.round>=4){let _=tp(r).findIndex(m=>m.me)+1,f=_<=In&&C.lg.open===r;v.best=Math.min(_,v.best||6),f&&r<4&&(C.lg.open=r+1),p.news=`<p class="news ${_<=In?"good":""}">${_===1?"Champion!":_i[_]+" overall."} ${_<=In?r<4?f?`You\u2019re promoted to the ${si[r+1].name}.`:"Another podium.":"A World of Marbles medal.":"The top 3 go up. Have another go."}</p>`}ep()}Ys(i,p)}var K1=()=>we.useTilt()?"Tap anywhere":"Tap the bottle",J1=[[2,()=>"Roll through the ink drops to fill your bottle"],[9,()=>"Your own ink is fast. A rival\u2019s splash slows you down"],[16,()=>""]],Z1=[[1.5,()=>we.useTilt()?"Lean left and right to steer":"Drag left and right to steer"],[7,()=>we.useTilt()?"Tip it forward to roll faster":"Drag up to roll faster"],[13,()=>we.useTilt()?"Tip it back when the sign turns red":"Drag down when the sign turns red"],[20,()=>"Roll through the ink drops to fill your bottle"],[27,()=>"Your own ink is fast. A rival\u2019s splash slows you down"],[34,()=>"Too fast in a bend and you\u2019ll bounce off the barrier"],[41,()=>""]],Ks=["map","dive","ready","grid","ride","pause","count"];function lp(e){requestAnimationFrame(lp);let t=Math.min(.05,(e-qs)/1e3||.016);if(qs=e,C.hold||document.hidden)return;let i=C.mode;if(i==="draw")return Pd(e);if(C.after&&C.race)return Ie.frame(C.race,t,e,"end",.42);if(!Ks.includes(i)){i&&i!=="load"&&(i==="home"?H("#home").scrollTop:0)<innerHeight*.6&&Ie.desk(C.show||(i==="home"?yn().look:C.look),t,e,C.pal,wn,i==="home"||i==="gar"?.5:.44,i==="home"?1.75:1.5);return}let r=C.r,a=C.M,n=C.race;if(i==="ready")return Qd(t),Ie.frame(n,t,e,"ride",1);if(i==="pause")return Qd(t),Ie.frame(n,0,C.pn,"ride",1);if(we.read(t),we.useTilt()&&(H("#ball i").style.transform=`translate(${we.steer*21}px,${-we.gas*21}px)`,H("#ball").className=we.gas>.12?"go":we.gas<-.12?"br":""),i==="map"){Wt.t+=t,Ie.u.front.value=$t(0,3,Wt.t)*a.len+20,Ie.frame(n,t,e,"map",ue(Wt.t/4,0,1)),Ie.plan(H("#plan"),Ie.u.front.value,1),Wt.t>4&&(C.mode="dive",Wt.t=0,Ie.u.front.value=1e6,H("#intro").classList.add("off"));return}if(i==="dive"){Wt.t+=t;let l=Wt.t/2.2;Ie.frame(n,t,e,"dive",ue(l,0,1)),Ie.plan(H("#plan"),1e6,1-l*4),l>=1&&gh();return}if(i==="count"||i==="grid"){Wt.t+=t;let l=i==="count",h=3-Math.floor(Wt.t/(l?.6:.8));!C.cal&&Wt.t<1.6&&we.settle(Wt.t<=t),h<Wt.n&&(Wt.n=h,h>0?(Qi(String(h)),Pe.tick(0),Ke(1)):(C.mode="ride",C.cal=!1,Pe.tick(1),C.began=!0,!l&&!a.chimes.length&&Pe.startBand(),Qi("Go!"),Ke(2),En=0)),Ie.frame(n,l?0:t,l?C.pn:e,"ride",1),Ns.draw(H("#mini"),n,t);return}for(C.auto?(r.steer=lo(r,1.06,0),we.steer=r.steer):(r.steer=we.steer,r.gas=we.gas),En=Math.min(En+t,.1);En>=1/120;)sp(n.step(1/120)),En-=1/120;$s(),Pe.ride(a,r),Ie.frame(n,t,e,"ride",1),Ns.draw(H("#mini"),n,t);let s=Math.round(r.fell>0?0:r.v*2.1);C.kmh!==s&&(C.kmh=s,H("#sp span").textContent=s),document.querySelectorAll("#bar i").forEach(l=>{n.all[l.dataset.i]&&(l.style.left=ue(n.all[l.dataset.i].s/a.finish,0,1)*100+"%")}),Y1();let o=r.draft>.45&&!r.done?"Slipstream":"";if(C.seen<2){o="";for(let[l,h]of C.seen?J1:Z1)r.t>l&&(o=h());r.tank>=1&&!C.shot&&(o=K1()+" to splash"),r.done&&(C.shot&&(C.seen=2,nt("seen",2)),o="")}H("#tip").textContent!==o&&(H("#tip").textContent=o),C.over>0&&(C.over-=t,C.over<=0&&op())}var Js=H("#gl"),ui=null;Js.addEventListener("pointerdown",e=>{if(C.mode==="map"){Wt.t=99;return}if(C.mode==="ride"&&we.useTilt()||ui)return Ga();ui={id:e.pointerId,x:e.clientX,y:e.clientY,X:e.clientX,Y:e.clientY,t:performance.now()}});Js.addEventListener("pointermove",e=>{if(!ui||e.pointerId!==ui.id||we.useTilt())return;let t=Math.min(110,innerWidth*.25),i=e.clientX-ui.x;Math.abs(i)>t&&(ui.x=e.clientX-Math.sign(i)*t),we.touch.steer=ue((e.clientX-ui.x)/t,-1,1),we.touch.gas=ue(.35+(ui.y-e.clientY)/70,-1,1)});var hp=e=>{ui&&e.pointerId===ui.id&&(e.type==="pointerup"&&performance.now()-ui.t<200&&Math.hypot(e.clientX-ui.X,e.clientY-ui.Y)<10&&Ga(),ui=null,we.touch.steer=0,we.touch.gas=.35)};Js.addEventListener("pointerup",hp);Js.addEventListener("pointercancel",hp);var cp={ArrowLeft:"l",a:"l",ArrowRight:"r",d:"r",ArrowUp:"u",w:"u",ArrowDown:"d",s:"d"};addEventListener("keydown",e=>{let t=cp[e.key];if(e.key===" "&&C.mode==="ride"){e.preventDefault(),e.repeat||Ga();return}t&&Ks.includes(C.mode)&&(we.keys[t]=!0,e.preventDefault()),(e.key==="Escape"||e.key==="p")&&!rt.open&&!An()&&C.mode==="pause"&&H("#rg").click()});addEventListener("keyup",e=>{let t=cp[e.key];t&&(we.keys[t]=!1)});document.addEventListener("visibilitychange",()=>{document.hidden?(An(),we.keys={},Pe.c&&Pe.c.suspend()):(qs=performance.now(),Pe.c&&C.mode!=="pause"&&Pe.c.resume())});H("#home").addEventListener("click",e=>{let t=r=>e.target.closest(r),i=t("[data-locked]");if(i){i.classList.remove("no"),i.offsetWidth,i.classList.add("no");return}if(t("button")){if(Pe.init(),Pe.clack(.3),t("#gear"))return pr();if(t("#lgo")){let r=Math.min(C.lg.open,4),a=ia(r);return a.round>=4||a.round?Ir(r):er(Pi(xr(r,0)),{league:r})}if(t("#mine"))return ea();if(t("#keep"))return Ur();if(t("#chal"))return Ba();if(t("[data-pr]"))return js(C.prints[+t("[data-pr]").dataset.pr],rt);if(t("#draw"))return Td({home:fr,start:er,Snd:Pe});if(t("[data-l]"))return Ir(+t("[data-l]").dataset.l);t("[data-p]")&&Ys(pd(t("[data-p]").dataset.p))}});Gd({view:Ie,Snd:Pe,dlg:rt,leave:Rn,home:fr,start:er,workshop:ap});var _h=e=>{let t=Tn(e);if(t&&t!=="cut"){if(Ks.includes(C.mode)||C.mode==="load")return;ta(t)}else t==="cut"?Ba("Part of that message is missing. Copy the whole thing and try again."):Ba("There\u2019s no challenge in what you shared.")};window.MB={bagPage:ea,keepPage:Ur,challPage:Ba,viewer:js,receive:Tn,fire:Ga,incoming:_h,G:C,Ctl:we,view:Ie,start:er,home:fr,leaguePage:Ir,trackPage:Ys,trackOf:Pi,settings:pr,workshop:ap,LEAGUES:si,finish:op,pause:fh};window.HH={insets(e,t){let i=document.documentElement.style;i.setProperty("--top",e+"px"),i.setProperty("--bot",t+"px")},onPause(){An(),C.cs=0,C.hold=!0,Pe.c&&Pe.c.suspend()},onResume(){C.hold=!1,qs=performance.now(),Pe.c&&C.mode!=="pause"&&Pe.c.resume(),(C.mode==="ready"||C.mode==="pause")&&vh(C.mode==="pause")},shared(e){rt.open&&rt.close(),_h(e)},back(){return rt.open?(rt.close(),!0):C.mode==="home"?!1:An()?!0:Ks.includes(C.mode)||C.mode==="load"?(mh(),!0):C.mode==="draw"?(th(),!0):(fr(),!0)}};Pe.on=!C.mute;C.set.mode==="tilt"&&gn.start();(document.fonts?Promise.race([Promise.all([document.fonts.load("40px Shrikhand"),document.fonts.load("700 16px Figtree")]),new Promise(e=>setTimeout(e,2500))]):Promise.resolve()).then(()=>{if(fr(),window.Native){Native.ready();let e=Native.shared?Native.shared():"";e&&_h(e)}requestAnimationFrame(lp)});})();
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
