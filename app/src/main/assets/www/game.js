(()=>{var ve=(e,t,i)=>e<t?t:e>i?i:e,Oe=(e,t,i)=>e+(t-e)*i,At=(e,t,i)=>(i=ve((i-e)/(t-e),0,1),i*i*(3-2*i));function mr(e){return e=e>>>0||1,()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var wt=3;var vp=17,Xe=160,gr=1250,Fr=5;function Zs(e,t,i){for(let r=0;r<60;r++){let a=mr(e*97+r*7919),n=[],o=(v,f)=>{for(let d=0;d<v;d++)n.push(f(d/v))},s=0,l=a()<.5?1:-1,h=0;for(o(26,()=>0);n.length*wt<i-150;){let v=a(),f=v<.3+t*.22?"slow":v<.66?"mid":"fast",d=f==="slow"?Oe(30,20,t)+a()*6:f==="mid"?Oe(58,38,t)+a()*14:85+a()*50,w=f==="slow"?Oe(70,135,t):f==="mid"?70:42,U=f==="slow"?55:24;l=s*l>.5||a()<.82?-l:l;let A=(U+a()*(w-U))*Math.PI/180,E=1.75;if(Math.abs(s+l*A)>E&&(Math.sign(s)===l&&(l=-l),A=Math.min(A,Math.abs(l*E-s))),A<.2)continue;let b=Math.max(4,Math.round(A*d*1.35/wt)),m=T=>At(0,.3,T)*(1-At(.7,1,T)),y=0;for(let T=0;T<b;T++)y+=m(T/b);let N=l*A/(y*wt);o(b,T=>N*m(T)),s+=l*A,f==="slow"&&h++,o(Math.round((f==="fast"?14:Oe(46,22,t))/wt+a()*(a()<.3?40:12)),()=>0)}o(24,v=>-s/(24*wt)),o(26,()=>0);let c=[[0,0]],p=0;for(let v of n){p+=v*wt;let f=c[c.length-1];c.push([f[0]+Math.sin(p)*wt,f[1]+Math.cos(p)*wt])}let u=c.map(v=>v[0]);if(Math.max(...u)-Math.min(...u)>330||h<1+t*3||c[c.length-1][1]<i*.3)continue;let _=!0;for(let v=0;v<c.length&&_;v+=3)for(let f=v+24;f<c.length;f+=3)if(Math.hypot(c[v][0]-c[f][0],c[v][1]-c[f][1])<42){_=!1;break}if(_)return c}return Zs(e+1e3,Math.max(0,t-.15),i)}var _p=e=>e<.5?{A:Oe(190,270,e*2),R:84*Math.pow(23/84,e*2)}:{A:Oe(270,390,e*2-1),R:Oe(23,19.5,e*2-1)};function Cn(e,t){let i=t==null?.5:ve(t,0,1),r=t==null?0:55;if(i>.5){let s=Mp(e,.09),l=Math.pow(i*2-1,.75);e=Array.from(e,(h,c)=>Oe(h,s[c],l))}let{A:a,R:n}=_p(i),o=Ah(e,a,n,i,r);if(i<=.5)return o;for(let s=0;s<9&&(o.length*wt>4300*e.length/Xe||xp(o));s++)a*=.9,n=Math.min(26,n*1.05),o=Ah(e,a,n,i,r);return o}function Mp(e,t){let i=e.length,r=new Array(i),a=(n,o)=>{let s=0,l=-1;for(let h=n+1;h<o;h++){let c=Math.abs(e[h]-Oe(e[n],e[o],(h-n)/(o-n)));c>s&&(s=c,l=h)}if(s>t)a(n,l),a(l,o);else for(let h=n;h<=o;h++)r[h]=Oe(e[n],e[o],(h-n)/(o-n))};return a(0,i-1),r}function xp(e){for(let t=0;t<e.length;t+=3)for(let i=t+22;i<e.length;i+=3)if(Math.hypot(e[t][0]-e[i][0],e[t][1]-e[i][1])<34)return!0;return!1}function Ah(e,t,i,r,a){let n=e.length,o=r<.5?Math.round(Oe(240,14,Math.sqrt(r*2))):14,s=[];for(let h=-8;h<n+8;h++)s.push([(.5-e[ve(h,0,n-1)])*t,h*gr/Xe]);let l=h=>{let c=[h[0]],p=0;for(let u=1;u<h.length;u++){let g=Math.hypot(h[u][0]-h[u-1][0],h[u][1]-h[u-1][1]),_=wt-p;for(;_<=g;)c.push([Oe(h[u-1][0],h[u][0],_/g),Oe(h[u-1][1],h[u][1],_/g)]),_+=wt;p=g-(_-wt)}return c};s=l(s);for(let h=0;h<900;h++){let c=0,p=s.length,u=new Array(p);u[0]=s[0],u[p-1]=s[p-1];for(let g=1;g<p-1;g++){let _=Math.abs(Sp(s,g)),v=a&&(g<42||g>p-42)?Math.max(i,a):i;c=Math.max(c,_*v/i);let f=h<o||_>1/v?.5:_>1/(v*22/17)?.25:0;u[g]=f?[Oe(s[g][0],(s[g-1][0]+s[g+1][0])/2,f),Oe(s[g][1],(s[g-1][1]+s[g+1][1])/2,f)]:s[g]}if(s=u,h%25===24&&(s=l(s)),h>o&&c<17/(15*i))break}return l(s)}function Sp(e,t){let i=e[t-1],r=e[t],a=e[t+1],n=r[0]-i[0],o=r[1]-i[1],s=a[0]-r[0],l=a[1]-r[1],h=Math.hypot(n,o)||1;return Math.asin(ve((s*o-l*n)/(h*(Math.hypot(s,l)||1)),-1,1))/h}function vr(e){let t={},i=t.n=e.length;t.len=(i-1)*wt;let r=t.px=new Float64Array(i),a=t.pz=new Float64Array(i),n=t.th=new Float64Array(i),o=t.k=new Float64Array(i),s=1e9,l=-1e9,h=1e9,c=-1e9;e.forEach(([u,g],_)=>{r[_]=u,a[_]=g,s=Math.min(s,u),l=Math.max(l,u),h=Math.min(h,g),c=Math.max(c,g)});for(let u=0;u<i;u++){let g=Math.max(0,u-1),_=Math.min(i-1,u+1);n[u]=Math.atan2(r[_]-r[g],a[_]-a[g])}for(let u=1;u<i;u++){for(;n[u]-n[u-1]>Math.PI;)n[u]-=2*Math.PI;for(;n[u]-n[u-1]<-Math.PI;)n[u]+=2*Math.PI}let p=new Float64Array(i);for(let u=1;u<i-1;u++)p[u]=(n[u+1]-n[u-1])/(2*wt);for(let u=0;u<i;u++){let g=0,_=0;for(let v=-2;v<=2;v++){let f=ve(u+v,0,i-1),d=3-Math.abs(v);g+=p[f]*d,_+=d}o[u]=g/_}t.corners=[];for(let u=0;u<i;u++)if(Math.abs(o[u])>1/150){let g=Math.sign(o[u]),_=u,v=0,f=u,d=0;for(;u<i&&o[u]*g>1/170;)Math.abs(o[u])>v&&(v=Math.abs(o[u]),f=u),d+=Math.abs(o[u])*wt,u++;if(d>.22){let w=yp(v);t.corners.push({a:_*wt,b:u*wt,apex:f*wt,dir:g,k:v,angle:d,v:w,level:w>34?0:w>23?1:2})}}return Object.assign(t,{x0:s,x1:l,z0:h,z1:c}),t}function Rh(e,t,i,r){for(let a=Math.max(0,t/wt|0);a<=Math.min(e.n-1,i/wt);a++)if(Math.abs(e.k[a])>1/r)return!1;return!0}var _r=(e,t)=>{let i=t*gr,r=0,a=e.n-1;for(;r<a;){let n=r+a>>1;e.pz[n]<i?r=n+1:a=n}return r*wt},yp=e=>Math.min(46,Math.sqrt(vp*1.12/Math.max(e,1e-4)));var ni=.62,kt=12.5,Wa=kt-.34,vt=1.5,Qs=16,bp=.15,to=12,Tp=1.1,aa={over:3.4,out:.8,on:0,keep:.28,drop:2.6},tr=1.25,Lh=[3,3,3,3],Ep=2*Math.PI*to,eo=kt*2+2.6,Nh=3.5,Xa=e=>Nh*Math.pow(Math.min(1.15,Math.abs(e)/kt),3),Ch=e=>Math.sign(e)*Nh*3/kt*Math.pow(Math.min(1,Math.abs(e)/kt),2),wp=[0,7,13],Ap=[0,1.75,2.7];function Nn(e,t,i){return t<80?"start":t>e.len-(i===3?110:140)?"finish":Rh(e,t-(i===3?14:20),t+(i===3?16:i===2?70:48),i===3?90:75)?"":"bend"}function Mr(e,t){let i=[];for(let[r,a]of t.slice().sort((n,o)=>n[0]-o[0])){let n=_r(e,r);!Nn(e,n,a)&&(!i.length||n-i[i.length-1][0]>(i[i.length-1][1]===2?80:60))&&i.push([n,a])}return i}function ro(e,t,i){let r=[],a=0;for(let n=95;n<e.len-150;n+=8){if(n-a<Oe(165,105,i))continue;let o=t(),s=o<.36?3:o<.36+.34*i?2:1;!Nn(e,n,s)&&t()<.8&&(r.push([n,s]),a=n)}return r}function Dh(e,t,i){i=i||{};let r=vr(e),a=mr(t),n=i.diff==null?.4:i.diff,o=i.items?Mr(r,i.items):ro(r,a,n),s={seed:t,diff:n,plan:r,jumps:[],loops:[],open:[]},l=[],h=[],c=[],p=[],u=[],g=R=>{let k=ve(R/3,0,r.n-1.001),G=k|0;return[Oe(r.px[G],r.px[G+1],k-G),Oe(r.pz[G],r.pz[G+1],k-G),Oe(r.th[G],r.th[G+1],k-G),Oe(r.k[G],r.k[G+1],k-G)]},_=0,v=0,f=0,d=a()*6,w=R=>-bp*R-3.4*Math.sin(R*.021+d)-1.6*Math.sin(R*.047+d*2);for(let R=0;R<=r.len;R+=vt){for(;f<o.length&&R>=o[f][0];){let[,X]=o[f++],W=l.length*vt;if(X<3){s.jumps.push({s:W,kind:X,gap:wp[X]});continue}let[Y,oe,ue]=g(R),Z=Pn([-Math.sin(ue),w(R+1)-w(R),Math.cos(ue)]),te=[-Math.cos(ue),0,-Math.sin(ue)],ce=Va(te,Z),be=[-(Y+_),w(R),oe+v],xe=a()<.5?1:-1,se=Math.round(Ep/vt);s.loops.push({s:W,len:se*vt});for(let Be=0;Be<se;Be++){let qe=Be/se*Math.PI*2,Ce=xe*eo*At(.12,.88,Be/se);l.push([0,1,2].map(nt=>be[nt]+Z[nt]*Math.sin(qe)*to+ce[nt]*(1-Math.cos(qe))*to+te[nt]*Ce)),h.push([0,1,2].map(nt=>ce[nt]*Math.cos(qe)-Z[nt]*Math.sin(qe))),c.push(0),p.push(0)}_+=Math.cos(ue)*xe*eo,v-=Math.sin(ue)*xe*eo}let[k,G,,D]=g(R);u.push([R,l.length*vt]),l.push([-(k+_),w(R),G+v]),h.push(null),c.push(D),p.push(ve(D*8,-.62,.62))}let U=s.n=l.length;s.len=(U-1)*vt;for(let R of s.jumps)for(let k=0;k<U;k++){let G=k*vt-R.s;G>-15&&G<=0&&(l[k][1]+=Ap[R.kind]*Math.pow((G+15)/15,1.8))}let A=[],E=[];for(let R=0;R<U;R++){let k=s.jumps.some(oe=>R*vt<=oe.s&&(R+1)*vt>oe.s),G=l[Math.max(0,R-1)],D=l[Math.min(U-1,k?R:R+1)],X=Pn([D[0]-G[0],D[1]-G[1],D[2]-G[2]]),W=h[R];if(!W){let oe=Pn(Va(X,[0,1,0])),ue=Va(oe,X),Z=Math.cos(p[R]),te=Math.sin(p[R]);W=[0,1,2].map(ce=>ue[ce]*Z+oe[ce]*te)}let Y=Pn(Va(X,W));A.push(X),E.push(Y),h[R]=Va(Y,X)}Object.assign(s,{P:l,F:A,R:E,U:h,K:c,B:p}),s.toRun=R=>{let k=0,G=u.length-1;for(;k<G;){let D=k+G>>1;u[D][0]<R?k=D+1:G=D}return u[k][1]};let b=(R,k)=>{let G=ve(k/vt,0,U-1.001),D=G|0;return Oe(R[D],R[D+1],G-D)},m=(R,k)=>{let G=ve(k/vt,0,U-1.001),D=G|0,X=G-D,W=R[D],Y=R[D+1];return[Oe(W[0],Y[0],X),Oe(W[1],Y[1],X),Oe(W[2],Y[2],X)]};s.kap=R=>b(c,R),s.bank=R=>b(p,R),s.pos=R=>m(l,R),s.fwd=R=>m(A,R),s.right=R=>m(E,R),s.up=R=>m(h,R),s.loopAt=R=>s.loops.find(k=>R>=k.s-1&&R<=k.s+k.len+1),s.gapAt=R=>s.jumps.find(k=>R>k.s&&R<k.s+k.gap),s.openAt=R=>s.open.some(k=>R>k[0]&&R<k[1]),s.high=w,s.flat=R=>{let k=0;for(let[G,D]of s.open)k=Math.max(k,At(G-4,G,R)*(1-At(D,D+4,R)));return k},s.at=(R,k,G)=>{let D=s.pos(R),X=s.right(R),W=s.up(R),Y=Xa(k)*(1-s.flat(R))+(G||0);return[D[0]+X[0]*k+W[0]*Y,D[1]+X[1]*k+W[1]*Y,D[2]+X[2]*k+W[2]*Y]},s.corners=r.corners.map(R=>({...R,a:s.toRun(R.a),b:s.toRun(R.b),apex:s.toRun(R.apex)}));let y=new Float64Array(U);for(let R=0;R<U;R++){let k=0;for(let G=-4;G<=4;G++)k=Math.max(k,Math.abs(c[ve(R+G,0,U-1)]));y[R]=Math.min(46,Math.sqrt(18.5/Math.max(k,1e-4)))}s.vAt=R=>b(y,R);let N=(R,k)=>s.jumps.some(G=>R<G.s+G.gap+32&&k>G.s-24)||s.loops.some(G=>R<G.s+G.len+12&&k>G.s-34),T=(R,k)=>{for(let G=R;G<k;G+=3)if(Math.abs(s.kap(G))>1/170)return!1;return!N(R,k)},P=60;for(let R=90;R<s.len-120;R+=7){if(R-P<70)continue;a()<.14+.12*n&&T(R-6,R+48)&&(s.open.push([R,R+26+16*n]),P=R+40)}let I=l[0][2],F=l[U-1][2];s.gs=(l[U-1][1]-l[0][1])/Math.max(200,F-I),s.gb=1e9;for(let R of l)s.gb=Math.min(s.gb,R[1]-s.gs*(R[2]-I));if(s.gb-=34,s.sea=R=>s.gb+s.gs*(R-I),s.x0=Math.min(...l.map(R=>R[0])),s.x1=Math.max(...l.map(R=>R[0])),s.z0=Math.min(...l.map(R=>R[2])),s.z1=Math.max(...l.map(R=>R[2])),s.start=22,s.finish=s.len-60,s.chimes=[],i.tune&&i.tune.length){let k=i.tune[i.tune.length-1][0]+10;for(let G=0;G<60;G++){let D=!1;for(let[X,W]of i.tune){let Y=60+(X+G*k)*1.3;if(Y>s.finish-6)break;D=!0,!s.gapAt(Y)&&!s.gapAt(Y+.8)&&s.chimes.push({s:Y,n:W})}if(!D)break}}return s}var Va=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]];var Pn=e=>{let t=Math.hypot(...e)||1;return[e[0]/t,e[1]/t,e[2]/t]},io=class{constructor(t,i){this.T=t,Object.assign(this,{s:t.start,d:0,v:0,w:0,steer:0,gas:0,help:.5,f:1,y:0,vy:0,air:!1,airT:0,fell:0,ghost:0,t:0,draft:0,falls:0,top:0,done:"",st:Lh},i||{}),this.ci=0,this.place()}place(){this.fell>0||(this.p=this.T.at(this.s,this.d,ni),this.air&&(this.p[1]=this.y))}step(t){let i=this.T,r=[];if(this.t+=t,this.ghost=Math.max(0,this.ghost-t),this.fell>0){this.fell-=t;let u=this.p,g=this.fv,_=this.back;g[1]-=22*t;for(let f=0;f<3;f++)u[f]+=g[f]*t;!this.wet&&u[1]<i.sea(u[2])&&(this.wet=!0,r.push(["splash",u.slice()]));let v=1-ve(this.fell/aa.out,0,1);return this.s=Oe(_.s0,_.s,v),this.d=Oe(_.d0,_.d,At(0,1,v)),this.fell<=0&&(this.fell=0,this.s=_.s,this.d=_.d,this.w=0,this.v=_.v,this.air=!0,this.airT=0,this.y=i.at(this.s,this.d,ni)[1]+aa.drop,this.vy=i.fwd(this.s)[1]*this.v-3,this.ghost=.9,this.place(),r.push(["back"])),r}let a=this.done?-.9:ve(this.gas,-1,1),n=this.done?0:ve(this.steer,-1,1),o=i.fwd(this.s)[1],s=i.loopAt(this.s),l=i.openAt(this.s),h=this.v,c=this.w;if(!this.air){let[u,g,_,v]=this.st,f=1+.02*(u-3)+.013*(_-3),d=.0038/(this.f*this.f*f*f),w=-Qs*.72*o+(a>0?5.6*(1-.02*(_-3)):9.5*(1+.06*(v-3)))*a-n*n*Tp*h/25-d*h*h-.25+this.draft*3-Math.abs(Ch(this.d))*(l?0:.2);h<13&&a>-.3&&(w+=(13-h)*.5),h+=w*t;let U=this.done?0:s?11:6*Math.min(1,this.t);h=Math.max(U,h);let A=i.kap(this.s),E=A/ve(1-A*this.d,.6,1.5),b=n*13*(1+.05*(g-3))-E*h*h*(1-.03*(g-3))+Qs*Math.sin(i.bank(this.s))*.9-(l?0:Qs*Ch(this.d));b-=this.help*(this.d*.3+c*1)*(1-.6*Math.abs(n)),s&&(b-=this.d*6+c*3),c=(c+b*t)*Math.exp(-t*.55),this.done&&(c*=Math.exp(-t*2))}this.v=h,this.w=c,this.top=Math.max(this.top,h);let p=this.s;if(this.s+=h*t/ve(1-i.kap(this.s)*this.d,.6,1.5),this.d+=c*t,this.s>i.len-4&&(this.s=i.len-4,this.v=0),Math.abs(this.d)>Wa){let u=Math.sign(this.d),g=this.w*u;if(!s&&g>aa.over*(1+.12*(this.st[2]-3))&&!this.done)return this.fall(r,"side"),this.place(),r;this.d=u*Wa,g>0&&(this.w=-u*Math.min(1.6,g*.45),g>.9&&r.push(["touch",g]))}if(!this.air)for(let u of i.jumps)p<=u.s&&this.s>u.s&&(this.air=!0,this.airT=0,this.y=i.at(u.s,this.d,ni)[1],this.vy=i.fwd(u.s-.4)[1]*h,r.push(["jump",u]));if(this.air){this.airT+=t,this.vy-=20*t,this.y+=this.vy*t;let u=i.at(this.s,this.d,ni)[1],g=i.gapAt(this.s);this.y<u-(g?1.4:0)&&(g||this.y<u-1.25?this.fall(r,"gap"):(this.air=!1,r.push(["land",this.airT])))}else for(;this.ci<i.chimes.length&&i.chimes[this.ci].s<=this.s;this.ci++)i.chimes[this.ci].s>p-.01&&r.push(["chime",i.chimes[this.ci]]);return!this.done&&this.fell<=0&&this.s>=i.finish&&(this.done="finish",this.time=(this.t-(this.s-i.finish)/Math.max(1,this.v))/tr,r.push(["finish"])),this.place(),r}fall(t,i){let r=this.T,a=r.fwd(this.s),n=r.right(this.s);this.place(),this.fv=[0,1,2].map(c=>a[c]*this.v*.9+n[c]*this.w*1.3),this.fv[1]=this.air?Math.min(this.vy,0):this.fv[1]+4.5,this.fell=aa.out,this.wet=!1,this.falls++,this.air=!1;let o=this.s+this.v*aa.on,s=ve(this.v*aa.keep,12,22),l=r.jumps.find(c=>o>c.s-16&&this.s<c.s+c.gap+6),h=r.loops.find(c=>o>c.s-8&&this.s<c.s+c.len+2);l?o=l.s+l.gap+5:h?(o=Math.max(this.s,h.s-8),s=Math.max(s,24)):r.jumps.some(c=>c.s>o&&c.s-o<70)&&(s=Math.max(s,25)),o=Math.max(this.s,Math.min(o,r.finish-4)),this.back={s0:this.s,d0:this.d,s:o,d:ve(this.d*.35,-4,4),v:s},t.push(["fall",i])}};function ao(e,t,i){let r=e.T,a=e.v,n=99;for(let l=0;l<80;l+=5){let h=r.vAt(e.s+l)*Math.sqrt(e.f)/t,c=Math.sqrt(h*h+2*7.2*Math.max(0,l-4));c<n&&(n=c)}e.gas=ve((n-a)*.5,-1,1);let o=i||0;(r.openAt(e.s+10)||r.openAt(e.s))&&(o=ve(o,-7,7));for(let l of r.jumps)l.s>e.s-1&&l.s-e.s<40&&(o=ve(o,-7,7),l.s-e.s<32&&(e.gas=Math.max(e.gas,a<(l.kind>1?27:20)?1:-1)));let s=r.kap(e.s+a*.12);return ve(((o-e.d)*2.6-e.w*1.7+s*a*a*.35)/9,-1,1)}function Ph(e,t){let i=0,r=0;for(let a of e.corners){if(a.a>t+60)break;if(a.b<t-40)continue;let n=a.apex,o=Math.max(16,(a.b-a.a)/2),s=(t-n)/o,l=a.level?8:6,h=Math.exp(-Math.abs(s)*.7),c=a.dir*l*(Math.abs(s)<.55?1:Math.abs(s)<1.7?Oe(1,-.85,At(.55,1.5,Math.abs(s))):-.85*Math.max(0,1-(Math.abs(s)-1.7)/1.2));i+=c*h,r+=h}return r>0?ve(i/r,-8.6,8.6):0}var Ln=class{constructor(t,i,r,a,n){this.T=t,this.trk=[],this.rnd=mr(r||3),this.t=0;let o=[0,-5,5,-2.5,2.5,0],s=[0,3,3,6,6,9];i.length===1&&(o.length=2,o[0]=-2.4,o[1]=2.4,s[1]=0),this.all=o.map((l,h)=>new io(t,{s:t.start+s[h],d:l,id:h,ai:!!h,name:h?i[h-1].name:"You",skill:h?i[h-1].skill:1,lane:l,next:.5+h*.3,care:1,off:0,want:null,look:h*.03,keen:0,help:h?.5:a??.5,st:(h?i[h-1].st:n)||Lh,gst:h&&i[h-1].gst||null})),this.me=this.all[0],this.order()}order(){let t=this.all.slice().sort((i,r)=>i.done&&r.done?i.time-r.time:i.done?-1:r.done?1:r.s-i.s);return t.forEach((i,r)=>{i.pos=r+1}),t}step(t){let i=t*tr;this.t+=t;let r=[],a=this.all,n=this.me,o=this.T;!n.done&&this.t-t>=this.trk.length/5-1e-9&&this.trk.push([n.s,n.d,n.fell>0?0:n.air?Math.max(0,n.p[1]-this.T.at(n.s,n.d,ni)[1]):0]);for(let s of a){let l=0;if(!s.gst){for(let c of a)if(c!==s&&!c.gst&&!c.done&&c.fell<=0){let p=c.s-s.s;p>1.4&&p<20&&Math.abs(c.d-s.d)<1.7&&!s.air&&s.v>12&&(l=Math.max(l,1.15-Math.abs(p-4)/17))}}let h=ve(l,0,1);s.draft=Oe(s.draft,h,Math.min(1,i*(h>s.draft?3.5:.9)))}for(let s of a){if(s.gst){this.haunt(s,r);continue}if(s.ai){if(s.f=s.skill,(s.next-=i)<0&&(s.next=.8+this.rnd()*1.8,s.off=(this.rnd()-.5)*11*(1.25-s.skill),s.care=.8+(1-s.skill)*1.5+(this.rnd()<.05?-.2:(this.rnd()-.5)*.07)),(s.look-=i)<0){s.look=.18;let h=null;for(let c of a)if(c!==s&&!c.gst&&!c.done&&c.fell<=0){let p=c.s-s.s;p>.4&&p<3+s.v*.32&&Math.abs(c.d-s.d)<1.45&&(!h||p<h.s-s.s)&&(h=c)}if(h&&(s.f>h.f||s.v>h.v)){let c=g=>Math.abs(g)<Wa-1.4&&!a.some(_=>_!==s&&_!==h&&!_.gst&&_.fell<=0&&Math.abs(_.s-h.s)<5&&Math.abs(_.d-g)<1.35),p=Ph(o,s.s+12),u=[h.d-1.9,h.d+1.9].filter(c).sort((g,_)=>Math.abs(g-s.d)+Math.abs(g-p)*.5-Math.abs(_-s.d)-Math.abs(_-p)*.5);u.length&&(s.want=u[0],s.keen=.7)}else(s.keen-=.18)<0&&(s.want=null)}s.lane=Oe(s.lane,s.want==null?Ph(o,s.s+s.v*.35)*ve(s.skill*2.4-1.35,.2,1)+s.off:s.want,Math.min(1,i*(s.want==null?2.6:5)));let l=s.lane;for(let h of a)if(h!==s&&!h.gst&&!h.done&&h.fell<=0&&Math.abs(h.s-s.s)<2.6){let c=s.d-h.d,p=c<0?-1:1;Math.abs(c)<2.6&&(l-h.d)*p<1.65&&(l=ve(h.d+p*1.65,1.4-Wa,Wa-1.4))}s.steer=ao(s,s.care,l)}for(let l of s.step(i))r.push([s,l])}for(let s=0;s<a.length;s++)for(let l=s+1;l<a.length;l++){let h=a[s],c=a[l];if(h.gst||c.gst||h.fell>0||c.fell>0||h.ghost>0||c.ghost>0)continue;let p=h.s-c.s,u=h.d-c.d,g=Math.hypot(p,u);if(g>ni*2||Math.abs(h.p[1]-c.p[1])>1.6+Math.abs(p))continue;let _=g?p/g:1,v=g?u/g:0,f=(ni*2-g)/2;h.s+=_*f,c.s-=_*f,h.d+=v*f,c.d-=v*f;let d=(h.v-c.v)*_+(h.w-c.w)*v;if(d<0){let w=-d*Oe(.62,.9,_*_),U=1+.17*(h.st[2]-3),A=1+.17*(c.st[2]-3),E=2*A/(U+A),b=2*U/(U+A);h.v=Math.max(2,h.v+w*_*E),c.v=Math.max(2,c.v-w*_*b),h.w+=w*v*E,c.w-=w*v*b,d<-.5&&r.push([h,["clack",Math.min(1,-d/9),c]])}}return this.order(),r}haunt(t,i){let r=t.gst,a=this.t;if(t.done)return;if(a>=r.time){t.done="finish",t.time=r.time,t.v=0,t.s=this.T.finish,i.push([t,["finish"]]),t.p=this.T.at(t.s,t.d,ni);return}let[n,o,s,l]=r.at(a);t.w=0,t.s=n,t.d=o,t.v=l/tr,t.air=s>.3,t.p=this.T.at(n,o,ni),t.p[1]+=s}};function Uh(e,t){for(let i of e.corners){if(i.b<t.s+4)continue;let r=i.a-t.s;return r>20+t.v*3.6?null:{c:i,dist:Math.max(0,r)}}return null}var no=[10,8,6,4,2,1],Dn=3,Pt=(e,t,i,r,a)=>({name:e,seed:t,diff:i,len:r,pal:a}),Vt=[{name:"Pocket League",blurb:"Gentle chutes and friendly marbles",skill:.72,rivals:["Pip","Bubbles","Dottie","Plonk","Old Agate"],rounds:[Pt("Windowsill",211,0,1100,0),Pt("Teapot Drop",223,.08,1200,5),Pt("Banister Run",205,.14,1250,2),Pt("Biscuit Tin",231,.2,1300,7)]},{name:"Playground Cup",blurb:"Tighter bends and the first big gaps",skill:.775,rivals:["Alley","Taw","Cleo","Bosco","Mibs"],rounds:[Pt("Chalk Circle",241,.28,1400,3),Pt("Slide and Seek",252,.32,1450,1),Pt("Conker Lane",267,.36,1500,6),Pt("Dusty Knees",273,.42,1550,4)]},{name:"Glassworks Trophy",blurb:"Hot, fast and full of late braking",skill:.835,rivals:["Ember","Cobalt","Flint","Rosetta","Quench"],rounds:[Pt("Furnace Mouth",283,.48,1650,8),Pt("Blowpipe",297,.52,1700,2),Pt("Molten Mile",301,.56,1700,5),Pt("The Annealer",313,.62,1750,9)]},{name:"Masters League",blurb:"Long, fast runs with no room for error",skill:.905,rivals:["Ebru","Suma","Vellum","Indigo","Combs"],rounds:[Pt("Peacock Tail",327,.68,1850,1),Pt("Nonpareil",331,.72,1900,6),Pt("Stone and Vein",349,.76,1950,0),Pt("Oxgall Falls",357,.8,2e3,3)]},{name:"World of Marbles",blurb:"The finest glass on the hardest runs",skill:.94,rivals:["Galaxia","Onyx","Kintsugi","Mirage","The Shooter"],rounds:[Pt("Gravity Well",363,.86,2050,9),Pt("Loop the Moon",379,.9,2100,8),Pt("Shatterpoint",391,.95,2150,4),Pt("The Big Marble",399,1,2300,7)]}],xr=(e,t)=>`l${e}r${t}`,Ri=e=>{let t=/^l(\d)r(\d)$/.exec(e);return t?{id:e,l:+t[1],r:+t[2],...Vt[+t[1]].rounds[+t[2]]}:null},Ih=(e,t)=>Vt[e].rivals.map((i,r)=>({name:i,skill:Vt[e].skill+(t||0)+[.018,.004,-.014,-.034,-.058][r]}));var Bi=(e,t,i,r,a,n,o)=>({name:e,inks:t,sky:i,wood:r,rail:a,ink:n,style:o}),Ft=[Bi("Harbour",["#12385e","#f3e7cc","#2f7f9e","#e4a93c","#c9513f"],["#2b6f93","#cfe6e2"],["#edc793","#a86f3f"],"#c9513f","#0e2742",0),Bi("Peacock",["#0a4650","#17a08f","#f1ead2","#f08a35","#1d2050"],["#0f6d73","#bfe8d4"],["#f0cf9f","#93613b"],"#f08a35","#0b2d3a",1),Bi("Rhubarb",["#8c1f45","#ef7d95","#fbe6da","#f3b25f","#46306b"],["#d65f80","#fbdcd0"],["#f3d3a8","#9a5d43"],"#46306b","#3a1636",0),Bi("Meadow",["#1c5a43","#a9cf5c","#f6f0d6","#e86a3a","#3f9c79"],["#58a98a","#e6f0c4"],["#eccb95","#8f6238"],"#e86a3a","#143a30",2),Bi("Clay",["#7b2d1f","#e2855a","#f7e3c8","#2c6a73","#d9a23f"],["#cf7549","#f8dfba"],["#f1d2a6","#7c4a30"],"#2c6a73","#3b1b18",1),Bi("Sherbet",["#2f63c8","#ffd45c","#fff6e6","#ff7f6b","#62c3cf"],["#5ea5ee","#ffeec0"],["#f6d7a6","#a56a42"],"#ff7f6b","#1b2f66",2),Bi("Orchid",["#3b2a78","#b98bdc","#f8ebf4","#f2a03d","#d4588f"],["#8569c9","#f3d3e6"],["#efd0a8","#85563f"],"#f2a03d","#271a52",0),Bi("Mustard",["#5b3b12","#efb52e","#fdf2cf","#1f7a78","#d3602b"],["#e2a83a","#fdf0c0"],["#efca92","#855631"],"#1f7a78","#3a2510",1),Bi("Midnight",["#0c1440","#3656c4","#e9ecff","#f7c74b","#8b3fae"],["#10184a","#3f59a8"],["#c9a47c","#5e4032"],"#f7c74b","#070c2b",0),Bi("Ember",["#2a0f1c","#d8402b","#ffd98a","#f58a2c","#7a1f3a"],["#4a1528","#d9623a"],["#dba671","#5a3122"],"#ffd98a","#1f0a14",2)],Wt=["#e23d32","#ff8a34","#ffcf3d","#a6d14a","#27a567","#17b8b0","#3591ea","#2a43ad","#7d4cd6","#e64f9b","#fbf3e2","#a7b0b9","#4a5060","#16171d"],Oh=["Red","Orange","Yellow","Lime","Green","Teal","Blue","Navy","Purple","Pink","Cream","Silver","Slate","Black"],Br=["Cat\u2019s eye","Swirl","Galaxy","Inked","Steel","Ember","Bubbles","Beach ball"],Un={kind:0,a:0,b:2,c:6},oo=e=>{let t=a=>Math.floor(e()*a),i=t(14),r=(i+2+t(10))%14;return{kind:t(Br.length),a:i,b:r,c:(r+3+t(8))%14}},Rp=e=>[...e].reduce((t,i)=>t*33+i.charCodeAt(0)>>>0,5381),so=e=>[1,3,5].map(t=>parseInt(e.substr(t,2),16)),Cp=(e,t)=>Math.hypot(...so(e).map((i,r)=>i-so(t)[r]));function kh(e,t){let i=[Wt[t.a]];return e.map(r=>{let a=Rp(r),n=oo(()=>(a=Math.imul(a,1664525)+1013904223>>>0,a/4294967296));for(let o=0;o<14&&i.some(s=>Cp(s,Wt[n.a])<95);o++)n.a=(n.a+5)%13;return n.b===n.a&&(n.b=(n.b+4)%14),i.push(Wt[n.a]),n})}var Fh=e=>{let t=so(e);return(t[0]*.3+t[1]*.59+t[2]*.11)/255};var Pp=0,Bh=1,Lp=2,us=1,Np=2,Qa=3,Xr=0,Qt=1,pi=2,ba=0,tn=1,zh=2,Gh=3,Hh=4,Dp=5,Ma=100,Up=101,Ip=102,Op=103,kp=104,Fp=200,Bp=201,zp=202,Gp=203,Kc=204,Jc=205,Hp=206,Vp=207,Wp=208,Xp=209,jp=210,qp=211,$p=212,Yp=213,Kp=214,Fo=0,Bo=1,zo=2,rn=3,Go=4,Ho=5,Vo=6,Wo=7,Zc=0,Jp=1,Zp=2,cr=0,Qc=1,eu=2,tu=3,iu=4,ru=5,au=6,nu=7,su=300,Ar=301,jr=302,ds=303,ps=304,Xo=1e3,lr=1001,jo=1002,yt=1003,lo=1004,Vh=1005,si=1006,Qp=1007,Ea=1008,_i=1009,ou=1010,lu=1011,an=1012,Rl=1013,ji=1014,Mi=1015,qi=1016,Cl=1017,Pl=1018,wa=1020,hu=35902,cu=35899,uu=1021,du=1022,Wi=1023,dr=1026,or=1027,Ll=1028,Nl=1029,qr=1030,Dl=1031,Ul=1033,fs=33776,ms=33777,gs=33778,vs=33779,qo=35840,$o=35841,Yo=35842,Ko=35843,Jo=36196,Zo=37492,Qo=37496,el=37488,tl=37489,xs=37490,il=37491,rl=37808,al=37809,nl=37810,sl=37811,ol=37812,ll=37813,hl=37814,cl=37815,ul=37816,dl=37817,pl=37818,fl=37819,ml=37820,gl=37821,vl=36492,_l=36494,Ml=36495,xl=36283,Sl=36284,Ss=36285,yl=36286,ys=2300,bl=2301,ho=2302,Wh=2303,Xh=2400,jh=2401,qh=2402,ef=3200,$h=0,tf=1,wr="",vi="srgb",Aa="srgb-linear",bs="linear",st="srgb",co=7680,rf=519,af=512,nf=513,sf=514,pu=515,of=516,lf=517,fu=518,mu=519,hf=35044;var Yh="300 es",Di=2e3,Ts=2001;function cf(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var uf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(uf.Float16Array=Float16Array);function df(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Es(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function pf(){let e=Es("canvas");return e.style.display="block",e}var Kh={},Ra=null;function Jh(...e){let t="THREE."+e.shift();Ra?Ra("log",t,...e):console.log(t,...e)}function gu(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let i=e[1];i&&i.isStackTrace?e[0]+=" "+i.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Fe(...e){e=gu(e);let t="THREE."+e.shift();if(Ra)Ra("warn",t,...e);else{let i=e[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...e)}}function ke(...e){e=gu(e);let t="THREE."+e.shift();if(Ra)Ra("error",t,...e);else{let i=e[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...e)}}function hr(...e){let t=e.join(" ");t in Kh||(Kh[t]=!0,Fe(...e))}function ff(e,t,i){return new Promise(function(r,a){function n(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(n,i);break;default:r()}}setTimeout(n,i)})}var mf={[Fo]:Fo,[zo]:Vo,[Go]:Go,[rn]:Ho,[Bo]:Bo,[Vo]:zo,[Wo]:Wo,[Ho]:rn},$r=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,n=r.length;a<n;a++)r[a].call(this,e);e.target=null}}},Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],uo=Math.PI/180,Tl=180/Math.PI;function sn(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Jt[e&255]+Jt[e>>8&255]+Jt[e>>16&255]+Jt[e>>24&255]+"-"+Jt[t&255]+Jt[t>>8&255]+"-"+Jt[t>>16&15|64]+Jt[t>>24&255]+"-"+Jt[i&63|128]+Jt[i>>8&255]+"-"+Jt[i>>16&255]+Jt[i>>24&255]+Jt[r&255]+Jt[r>>8&255]+Jt[r>>16&255]+Jt[r>>24&255]).toLowerCase()}function Ke(e,t,i){return Math.max(t,Math.min(i,e))}function gf(e,t){return(e%t+t)%t}function po(e,t,i){return(1-i)*e+i*t}function El(e){return Math.pow(2,Math.floor(Math.log2(e)))}function Il(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function vf(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let i=Il(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/i,-1)}function _f(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let i=Il(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*i)}var vu=class{constructor(t=0,i=0){this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let i=this.x,r=this.y,a=t.elements;return this.x=a[0]*i+a[3]*r+a[6],this.y=a[1]*i+a[4]*r+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Ke(this.x,t.x,i.x),this.y=Ke(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=Ke(this.x,t,i),this.y=Ke(this.y,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Ke(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(Ke(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){let r=Math.cos(i),a=Math.sin(i),n=this.x-t.x,o=this.y-t.y;return this.x=n*r-o*a+t.x,this.y=n*a+o*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};vu.prototype.isVector2=!0;var et=vu,oi=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,n,o){let s=i[r+0],l=i[r+1],h=i[r+2],c=i[r+3],p=a[n+0],u=a[n+1],g=a[n+2],_=a[n+3];if(c!==_||s!==p||l!==u||h!==g){let v=s*p+l*u+h*g+c*_;v<0&&(p=-p,u=-u,g=-g,_=-_,v=-v);let f=1-o;if(v<.9995){let d=Math.acos(v),w=Math.sin(d);f=Math.sin(f*d)/w,o=Math.sin(o*d)/w,s=s*f+p*o,l=l*f+u*o,h=h*f+g*o,c=c*f+_*o}else{s=s*f+p*o,l=l*f+u*o,h=h*f+g*o,c=c*f+_*o;let d=1/Math.sqrt(s*s+l*l+h*h+c*c);s*=d,l*=d,h*=d,c*=d}}e[t]=s,e[t+1]=l,e[t+2]=h,e[t+3]=c}static multiplyQuaternionsFlat(e,t,i,r,a,n){let o=i[r],s=i[r+1],l=i[r+2],h=i[r+3],c=a[n],p=a[n+1],u=a[n+2],g=a[n+3];return e[t]=o*g+h*c+s*u-l*p,e[t+1]=s*g+h*p+l*c-o*u,e[t+2]=l*g+h*u+o*p-s*c,e[t+3]=h*g-o*c-s*p-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,n=e._order,o=Math.cos,s=Math.sin,l=o(i/2),h=o(r/2),c=o(a/2),p=s(i/2),u=s(r/2),g=s(a/2);switch(n){case"XYZ":this._x=p*h*c+l*u*g,this._y=l*u*c-p*h*g,this._z=l*h*g+p*u*c,this._w=l*h*c-p*u*g;break;case"YXZ":this._x=p*h*c+l*u*g,this._y=l*u*c-p*h*g,this._z=l*h*g-p*u*c,this._w=l*h*c+p*u*g;break;case"ZXY":this._x=p*h*c-l*u*g,this._y=l*u*c+p*h*g,this._z=l*h*g+p*u*c,this._w=l*h*c-p*u*g;break;case"ZYX":this._x=p*h*c-l*u*g,this._y=l*u*c+p*h*g,this._z=l*h*g-p*u*c,this._w=l*h*c+p*u*g;break;case"YZX":this._x=p*h*c+l*u*g,this._y=l*u*c+p*h*g,this._z=l*h*g-p*u*c,this._w=l*h*c-p*u*g;break;case"XZY":this._x=p*h*c-l*u*g,this._y=l*u*c-p*h*g,this._z=l*h*g+p*u*c,this._w=l*h*c+p*u*g;break;default:Fe("Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],n=t[1],o=t[5],s=t[9],l=t[2],h=t[6],c=t[10],p=i+o+c;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-s)*u,this._y=(a-l)*u,this._z=(n-r)*u}else if(i>o&&i>c){let u=2*Math.sqrt(1+i-o-c);this._w=(h-s)/u,this._x=.25*u,this._y=(r+n)/u,this._z=(a+l)/u}else if(o>c){let u=2*Math.sqrt(1+o-i-c);this._w=(a-l)/u,this._x=(r+n)/u,this._y=.25*u,this._z=(s+h)/u}else{let u=2*Math.sqrt(1+c-i-o);this._w=(n-r)/u,this._x=(a+l)/u,this._y=(s+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,o=t._x,s=t._y,l=t._z,h=t._w;return this._x=i*h+n*o+r*l-a*s,this._y=r*h+n*s+a*o-i*l,this._z=a*h+n*l+i*s-r*o,this._w=n*h-i*o-r*s-a*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,a=-a,n=-n,o=-o);let s=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);s=Math.sin(s*l)/h,t=Math.sin(t*l)/h,this._x=this._x*s+i*t,this._y=this._y*s+r*t,this._z=this._z*s+a*t,this._w=this._w*s+n*t,this._onChangeCallback()}else this._x=this._x*s+i*t,this._y=this._y*s+r*t,this._z=this._z*s+a*t,this._w=this._w*s+n*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},_u=class{constructor(t=0,i=0,r=0){this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(Zh.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(Zh.setFromAxisAngle(t,i))}applyMatrix3(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[3]*r+n[6]*a,this.y=n[1]*i+n[4]*r+n[7]*a,this.z=n[2]*i+n[5]*r+n[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=t.elements,o=1/(n[3]*i+n[7]*r+n[11]*a+n[15]);return this.x=(n[0]*i+n[4]*r+n[8]*a+n[12])*o,this.y=(n[1]*i+n[5]*r+n[9]*a+n[13])*o,this.z=(n[2]*i+n[6]*r+n[10]*a+n[14])*o,this}applyQuaternion(t){let i=this.x,r=this.y,a=this.z,n=t.x,o=t.y,s=t.z,l=t.w,h=2*(o*a-s*r),c=2*(s*i-n*a),p=2*(n*r-o*i);return this.x=i+l*h+o*p-s*c,this.y=r+l*c+s*h-n*p,this.z=a+l*p+n*c-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[4]*r+n[8]*a,this.y=n[1]*i+n[5]*r+n[9]*a,this.z=n[2]*i+n[6]*r+n[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Ke(this.x,t.x,i.x),this.y=Ke(this.y,t.y,i.y),this.z=Ke(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=Ke(this.x,t,i),this.y=Ke(this.y,t,i),this.z=Ke(this.z,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Ke(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){let r=t.x,a=t.y,n=t.z,o=i.x,s=i.y,l=i.z;return this.x=a*l-n*s,this.y=n*o-r*l,this.z=r*s-a*o,this}projectOnVector(t){let i=t.lengthSq();if(i===0)return this.set(0,0,0);let r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return fo.copy(this).projectOnVector(t),this.sub(fo)}reflect(t){return this.sub(fo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(Ke(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y,a=this.z-t.z;return i*i+r*r+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){let a=Math.sin(i)*t;return this.x=a*Math.sin(r),this.y=Math.cos(i)*t,this.z=a*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){let i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=a,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(t),this.y=i,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};_u.prototype.isVector3=!0;var K=_u,fo=new K,Zh=new oi,Mu=class{constructor(t,i,r,a,n,o,s,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,o,s,l,h)}set(t,i,r,a,n,o,s,l,h){let c=this.elements;return c[0]=t,c[1]=a,c[2]=s,c[3]=i,c[4]=n,c[5]=l,c[6]=r,c[7]=o,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,o=r[0],s=r[3],l=r[6],h=r[1],c=r[4],p=r[7],u=r[2],g=r[5],_=r[8],v=a[0],f=a[3],d=a[6],w=a[1],U=a[4],A=a[7],E=a[2],b=a[5],m=a[8];return n[0]=o*v+s*w+l*E,n[3]=o*f+s*U+l*b,n[6]=o*d+s*A+l*m,n[1]=h*v+c*w+p*E,n[4]=h*f+c*U+p*b,n[7]=h*d+c*A+p*m,n[2]=u*v+g*w+_*E,n[5]=u*f+g*U+_*b,n[8]=u*d+g*A+_*m,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],o=t[4],s=t[5],l=t[6],h=t[7],c=t[8];return i*o*c-i*s*h-r*n*c+r*s*l+a*n*h-a*o*l}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],o=t[4],s=t[5],l=t[6],h=t[7],c=t[8],p=c*o-s*h,u=s*l-c*n,g=h*n-o*l,_=i*p+r*u+a*g;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/_;return t[0]=p*v,t[1]=(a*h-c*r)*v,t[2]=(s*r-a*o)*v,t[3]=u*v,t[4]=(c*i-a*l)*v,t[5]=(a*n-s*i)*v,t[6]=g*v,t[7]=(r*l-h*i)*v,t[8]=(o*i-r*n)*v,this}transpose(){let t,i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,a,n,o,s){let l=Math.cos(n),h=Math.sin(n);return this.set(r*l,r*h,-r*(l*o+h*s)+o+t,-a*h,a*l,-a*(-h*o+l*s)+s+i,0,0,1),this}scale(t,i){return hr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(mo.makeScale(t,i)),this}rotate(t){return hr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(mo.makeRotation(-t)),this}translate(t,i){return hr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(mo.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<9;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Mu.prototype.isMatrix3=!0;var ze=Mu,mo=new ze,Qh=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ec=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mf(){let e={enabled:!0,workingColorSpace:Aa,spaces:{},convert:function(a,n,o){return this.enabled===!1||n===o||!n||!o||(this.spaces[n].transfer===st&&(a.r=ur(a.r),a.g=ur(a.g),a.b=ur(a.b)),this.spaces[n].primaries!==this.spaces[o].primaries&&(a.applyMatrix3(this.spaces[n].toXYZ),a.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===st&&(a.r=Ta(a.r),a.g=Ta(a.g),a.b=Ta(a.b))),a},workingToColorSpace:function(a,n){return this.convert(a,this.workingColorSpace,n)},colorSpaceToWorking:function(a,n){return this.convert(a,n,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===wr?bs:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,n=this.workingColorSpace){return a.fromArray(this.spaces[n].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,n,o){return a.copy(this.spaces[o].fromXYZ).multiply(this.spaces[n].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Aa]:{primaries:t,whitePoint:r,transfer:bs,toXYZ:Qh,fromXYZ:ec,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:vi},outputColorSpaceConfig:{drawingBufferColorSpace:vi}},[vi]:{primaries:t,whitePoint:r,transfer:st,toXYZ:Qh,fromXYZ:ec,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:vi}}}),e}var Qe=Mf();function ur(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Ta(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var na,xf=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{na===void 0&&(na=Es("canvas")),na.width=e.width,na.height=e.height;let r=na.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=na}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Es("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let n=0;n<a.length;n++)a[n]=ur(a[n]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ur(t[i]/255)*255):t[i]=ur(t[i]);return{data:t,width:e.width,height:e.height}}else return Fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Sf=0,Ol=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=sn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let n=0,o=r.length;n<o;n++)r[n].isDataTexture?a.push(go(r[n].image)):a.push(go(r[n]))}else a=go(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function go(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?xf.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Fe("Texture: Unable to serialize Texture."),{})}var yf=0,vo=new K,Ui=class _s extends $r{constructor(t=_s.DEFAULT_IMAGE,i=_s.DEFAULT_MAPPING,r=lr,a=lr,n=si,o=Ea,s=Wi,l=_i,h=_s.DEFAULT_ANISOTROPY,c=wr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=sn(),this.name="",this.source=new Ol(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=n,this.minFilter=o,this.anisotropy=h,this.format=s,this.internalFormat=null,this.type=l,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vo).x}get height(){return this.source.getSize(vo).y}get depth(){return this.source.getSize(vo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let r=t[i];if(r===void 0){Fe(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let a=this[i];if(a===void 0){Fe(`Texture.setValues(): property '${i}' does not exist.`);continue}a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[i]=r}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==su)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xo:t.x=t.x-Math.floor(t.x);break;case lr:t.x=t.x<0?0:1;break;case jo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xo:t.y=t.y-Math.floor(t.y);break;case lr:t.y=t.y<0?0:1;break;case jo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ui.DEFAULT_IMAGE=null;Ui.DEFAULT_MAPPING=su;Ui.DEFAULT_ANISOTROPY=1;var xu=class{constructor(t=0,i=0,r=0,a=1){this.x=t,this.y=i,this.z=r,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,a){return this.x=t,this.y=i,this.z=r,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=this.w,o=t.elements;return this.x=o[0]*i+o[4]*r+o[8]*a+o[12]*n,this.y=o[1]*i+o[5]*r+o[9]*a+o[13]*n,this.z=o[2]*i+o[6]*r+o[10]*a+o[14]*n,this.w=o[3]*i+o[7]*r+o[11]*a+o[15]*n,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let i=Ke(t.w,-1,1);this.w=2*Math.acos(i);let r=Math.sqrt(1-i*i);return r<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/r,this.y=t.y/r,this.z=t.z/r),this}setAxisAngleFromRotationMatrix(t){let i,r,a,n,o=t.elements,s=o[0],l=o[4],h=o[8],c=o[1],p=o[5],u=o[9],g=o[2],_=o[6],v=o[10];if(Math.abs(l-c)<.01&&Math.abs(h-g)<.01&&Math.abs(u-_)<.01){if(Math.abs(l+c)<.1&&Math.abs(h+g)<.1&&Math.abs(u+_)<.1&&Math.abs(s+p+v-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;let d=(s+1)/2,w=(p+1)/2,U=(v+1)/2,A=(l+c)/4,E=(h+g)/4,b=(u+_)/4;return d>w&&d>U?d<.01?(r=0,a=.707106781,n=.707106781):(r=Math.sqrt(d),a=A/r,n=E/r):w>U?w<.01?(r=.707106781,a=0,n=.707106781):(a=Math.sqrt(w),r=A/a,n=b/a):U<.01?(r=.707106781,a=.707106781,n=0):(n=Math.sqrt(U),r=E/n,a=b/n),this.set(r,a,n,i),this}let f=Math.sqrt((_-u)*(_-u)+(h-g)*(h-g)+(c-l)*(c-l));return Math.abs(f)<.001&&(f=1),this.x=(_-u)/f,this.y=(h-g)/f,this.z=(c-l)/f,this.w=Math.acos((s+p+v-1)/2),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Ke(this.x,t.x,i.x),this.y=Ke(this.y,t.y,i.y),this.z=Ke(this.z,t.z,i.z),this.w=Ke(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=Ke(this.x,t,i),this.y=Ke(this.y,t,i),this.z=Ke(this.z,t,i),this.w=Ke(this.w,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Ke(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};xu.prototype.isVector4=!0;var bt=xu,bf=class extends $r{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:si,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t),this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=new Ui({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:si,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,n=this.textures.length;a<n;a++){let o=this.textures[a],s=o.images?o.images[0]:o.image;s.width=e,s.height=t,s.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=s.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ol(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xi=class extends bf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Su=class extends Ui{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=yt,this.minFilter=yt,this.wrapR=lr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Tf=class extends Ui{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=yt,this.minFilter=yt,this.wrapR=lr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},yu=class bu{constructor(t,i,r,a,n,o,s,l,h,c,p,u,g,_,v,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,o,s,l,h,c,p,u,g,_,v,f)}set(t,i,r,a,n,o,s,l,h,c,p,u,g,_,v,f){let d=this.elements;return d[0]=t,d[4]=i,d[8]=r,d[12]=a,d[1]=n,d[5]=o,d[9]=s,d[13]=l,d[2]=h,d[6]=c,d[10]=p,d[14]=u,d[3]=g,d[7]=_,d[11]=v,d[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new bu().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let i=this.elements,r=t.elements,a=1/sa.setFromMatrixColumn(t,0).length(),n=1/sa.setFromMatrixColumn(t,1).length(),o=1/sa.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*n,i[5]=r[5]*n,i[6]=r[6]*n,i[7]=0,i[8]=r[8]*o,i[9]=r[9]*o,i[10]=r[10]*o,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,a=t.y,n=t.z,o=Math.cos(r),s=Math.sin(r),l=Math.cos(a),h=Math.sin(a),c=Math.cos(n),p=Math.sin(n);if(t.order==="XYZ"){let u=o*c,g=o*p,_=s*c,v=s*p;i[0]=l*c,i[4]=-l*p,i[8]=h,i[1]=g+_*h,i[5]=u-v*h,i[9]=-s*l,i[2]=v-u*h,i[6]=_+g*h,i[10]=o*l}else if(t.order==="YXZ"){let u=l*c,g=l*p,_=h*c,v=h*p;i[0]=u+v*s,i[4]=_*s-g,i[8]=o*h,i[1]=o*p,i[5]=o*c,i[9]=-s,i[2]=g*s-_,i[6]=v+u*s,i[10]=o*l}else if(t.order==="ZXY"){let u=l*c,g=l*p,_=h*c,v=h*p;i[0]=u-v*s,i[4]=-o*p,i[8]=_+g*s,i[1]=g+_*s,i[5]=o*c,i[9]=v-u*s,i[2]=-o*h,i[6]=s,i[10]=o*l}else if(t.order==="ZYX"){let u=o*c,g=o*p,_=s*c,v=s*p;i[0]=l*c,i[4]=_*h-g,i[8]=u*h+v,i[1]=l*p,i[5]=v*h+u,i[9]=g*h-_,i[2]=-h,i[6]=s*l,i[10]=o*l}else if(t.order==="YZX"){let u=o*l,g=o*h,_=s*l,v=s*h;i[0]=l*c,i[4]=v-u*p,i[8]=_*p+g,i[1]=p,i[5]=o*c,i[9]=-s*c,i[2]=-h*c,i[6]=g*p+_,i[10]=u-v*p}else if(t.order==="XZY"){let u=o*l,g=o*h,_=s*l,v=s*h;i[0]=l*c,i[4]=-p,i[8]=h*c,i[1]=u*p+v,i[5]=o*c,i[9]=g*p-_,i[2]=_*p-g,i[6]=s*c,i[10]=v*p+u}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ef,t,wf)}lookAt(t,i,r){let a=this.elements;return ci.subVectors(t,i),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),Sr.crossVectors(r,ci),Sr.lengthSq()===0&&(Math.abs(r.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),Sr.crossVectors(r,ci)),Sr.normalize(),In.crossVectors(ci,Sr),a[0]=Sr.x,a[4]=In.x,a[8]=ci.x,a[1]=Sr.y,a[5]=In.y,a[9]=ci.y,a[2]=Sr.z,a[6]=In.z,a[10]=ci.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,o=r[0],s=r[4],l=r[8],h=r[12],c=r[1],p=r[5],u=r[9],g=r[13],_=r[2],v=r[6],f=r[10],d=r[14],w=r[3],U=r[7],A=r[11],E=r[15],b=a[0],m=a[4],y=a[8],N=a[12],T=a[1],P=a[5],I=a[9],F=a[13],R=a[2],k=a[6],G=a[10],D=a[14],X=a[3],W=a[7],Y=a[11],oe=a[15];return n[0]=o*b+s*T+l*R+h*X,n[4]=o*m+s*P+l*k+h*W,n[8]=o*y+s*I+l*G+h*Y,n[12]=o*N+s*F+l*D+h*oe,n[1]=c*b+p*T+u*R+g*X,n[5]=c*m+p*P+u*k+g*W,n[9]=c*y+p*I+u*G+g*Y,n[13]=c*N+p*F+u*D+g*oe,n[2]=_*b+v*T+f*R+d*X,n[6]=_*m+v*P+f*k+d*W,n[10]=_*y+v*I+f*G+d*Y,n[14]=_*N+v*F+f*D+d*oe,n[3]=w*b+U*T+A*R+E*X,n[7]=w*m+U*P+A*k+E*W,n[11]=w*y+U*I+A*G+E*Y,n[15]=w*N+U*F+A*D+E*oe,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[12],o=t[1],s=t[5],l=t[9],h=t[13],c=t[2],p=t[6],u=t[10],g=t[14],_=t[3],v=t[7],f=t[11],d=t[15],w=l*g-h*u,U=s*g-h*p,A=s*u-l*p,E=o*g-h*c,b=o*u-l*c,m=o*p-s*c;return i*(v*w-f*U+d*A)-r*(_*w-f*E+d*b)+a*(_*U-v*E+d*m)-n*(_*A-v*b+f*m)}determinantAffine(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[1],o=t[5],s=t[9],l=t[2],h=t[6],c=t[10];return i*(o*c-s*h)-r*(n*c-s*l)+a*(n*h-o*l)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],o=t[4],s=t[5],l=t[6],h=t[7],c=t[8],p=t[9],u=t[10],g=t[11],_=t[12],v=t[13],f=t[14],d=t[15],w=i*s-r*o,U=i*l-a*o,A=i*h-n*o,E=r*l-a*s,b=r*h-n*s,m=a*h-n*l,y=c*v-p*_,N=c*f-u*_,T=c*d-g*_,P=p*f-u*v,I=p*d-g*v,F=u*d-g*f,R=w*F-U*I+A*P+E*T-b*N+m*y;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/R;return t[0]=(s*F-l*I+h*P)*k,t[1]=(a*I-r*F-n*P)*k,t[2]=(v*m-f*b+d*E)*k,t[3]=(u*b-p*m-g*E)*k,t[4]=(l*T-o*F-h*N)*k,t[5]=(i*F-a*T+n*N)*k,t[6]=(f*A-_*m-d*U)*k,t[7]=(c*m-u*A+g*U)*k,t[8]=(o*I-s*T+h*y)*k,t[9]=(r*T-i*I-n*y)*k,t[10]=(_*b-v*A+d*w)*k,t[11]=(p*A-c*b-g*w)*k,t[12]=(s*N-o*P-l*y)*k,t[13]=(i*P-r*N+a*y)*k,t[14]=(v*U-_*E-f*w)*k,t[15]=(c*E-p*U+u*w)*k,this}scale(t){let i=this.elements,r=t.x,a=t.y,n=t.z;return i[0]*=r,i[4]*=a,i[8]*=n,i[1]*=r,i[5]*=a,i[9]*=n,i[2]*=r,i[6]*=a,i[10]*=n,i[3]*=r,i[7]*=a,i[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),a=Math.sin(i),n=1-r,o=t.x,s=t.y,l=t.z,h=n*o,c=n*s;return this.set(h*o+r,h*s-a*l,h*l+a*s,0,h*s+a*l,c*s+r,c*l-a*o,0,h*l-a*s,c*l+a*o,n*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,n,o){return this.set(1,r,n,0,t,1,o,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){let a=this.elements,n=i._x,o=i._y,s=i._z,l=i._w,h=n+n,c=o+o,p=s+s,u=n*h,g=n*c,_=n*p,v=o*c,f=o*p,d=s*p,w=l*h,U=l*c,A=l*p,E=r.x,b=r.y,m=r.z;return a[0]=(1-(v+d))*E,a[1]=(g+A)*E,a[2]=(_-U)*E,a[3]=0,a[4]=(g-A)*b,a[5]=(1-(u+d))*b,a[6]=(f+w)*b,a[7]=0,a[8]=(_+U)*m,a[9]=(f-w)*m,a[10]=(1-(u+v))*m,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){let a=this.elements;t.x=a[12],t.y=a[13],t.z=a[14];let n=this.determinantAffine();if(n===0)return r.set(1,1,1),i.identity(),this;let o=sa.set(a[0],a[1],a[2]).length(),s=sa.set(a[4],a[5],a[6]).length(),l=sa.set(a[8],a[9],a[10]).length();n<0&&(o=-o),Ci.copy(this);let h=1/o,c=1/s,p=1/l;return Ci.elements[0]*=h,Ci.elements[1]*=h,Ci.elements[2]*=h,Ci.elements[4]*=c,Ci.elements[5]*=c,Ci.elements[6]*=c,Ci.elements[8]*=p,Ci.elements[9]*=p,Ci.elements[10]*=p,i.setFromRotationMatrix(Ci),r.x=o,r.y=s,r.z=l,this}makePerspective(t,i,r,a,n,o,s=Di,l=!1){let h=this.elements,c=2*n/(i-t),p=2*n/(r-a),u=(i+t)/(i-t),g=(r+a)/(r-a),_,v;if(l)_=n/(o-n),v=o*n/(o-n);else if(s===Di)_=-(o+n)/(o-n),v=-2*o*n/(o-n);else if(s===Ts)_=-o/(o-n),v=-o*n/(o-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+s);return h[0]=c,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=p,h[9]=g,h[13]=0,h[2]=0,h[6]=0,h[10]=_,h[14]=v,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,i,r,a,n,o,s=Di,l=!1){let h=this.elements,c=2/(i-t),p=2/(r-a),u=-(i+t)/(i-t),g=-(r+a)/(r-a),_,v;if(l)_=1/(o-n),v=o/(o-n);else if(s===Di)_=-2/(o-n),v=-(o+n)/(o-n);else if(s===Ts)_=-1/(o-n),v=-n/(o-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+s);return h[0]=c,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=p,h[9]=0,h[13]=g,h[2]=0,h[6]=0,h[10]=_,h[14]=v,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}};yu.prototype.isMatrix4=!0;var dt=yu,sa=new K,Ci=new dt,Ef=new K(0,0,0),wf=new K(1,1,1),Sr=new K,In=new K,ci=new K,tc=new dt,ic=new oi,nn=class Tu{constructor(t=0,i=0,r=0,a=Tu.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let a=t.elements,n=a[0],o=a[4],s=a[8],l=a[1],h=a[5],c=a[9],p=a[2],u=a[6],g=a[10];switch(i){case"XYZ":this._y=Math.asin(Ke(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-c,g),this._z=Math.atan2(-o,n)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(s,g),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-p,n),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,g),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-Ke(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-p,n)):(this._x=0,this._y=Math.atan2(s,g));break;case"XZY":this._z=Math.asin(-Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(s,n)):(this._x=Math.atan2(-c,g),this._y=0);break;default:Fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return tc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tc,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return ic.setFromEuler(this),this.setFromQuaternion(ic,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};nn.DEFAULT_ORDER="XYZ";var Eu=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Af=0,rc=new K,oa=new oi,ir=new dt,On=new K,ja=new K,Rf=new K,Cf=new oi,ac=new K(1,0,0),nc=new K(0,1,0),sc=new K(0,0,1),oc={type:"added"},Pf={type:"removed"},la={type:"childadded",child:null},_o={type:"childremoved",child:null},Mo=!0,xo=!0,$i=class wu extends $r{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=sn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=wu.DEFAULT_UP.clone();let t=new K,i=new nn,r=new oi,a=new K(1,1,1);function n(){r.setFromEuler(i,!1)}function o(){i.setFromQuaternion(r,void 0,!1)}i._onChange(n),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new dt},normalMatrix:{value:new ze}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=Mo,this.matrixWorldAutoUpdate=xo,this.matrixWorldNeedsUpdate=!1,this.layers=new Eu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return oa.setFromAxisAngle(t,i),this.quaternion.multiply(oa),this}rotateOnWorldAxis(t,i){return oa.setFromAxisAngle(t,i),this.quaternion.premultiply(oa),this}rotateX(t){return this.rotateOnAxis(ac,t)}rotateY(t){return this.rotateOnAxis(nc,t)}rotateZ(t){return this.rotateOnAxis(sc,t)}translateOnAxis(t,i){return rc.copy(t).applyQuaternion(this.quaternion),this.position.add(rc.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(ac,t)}translateY(t){return this.translateOnAxis(nc,t)}translateZ(t){return this.translateOnAxis(sc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ir.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?On.copy(t):On.set(t,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),ja.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ir.lookAt(ja,On,this.up):ir.lookAt(On,ja,this.up),this.quaternion.setFromRotationMatrix(ir),a&&(ir.extractRotation(a.matrixWorld),oa.setFromRotationMatrix(ir),this.quaternion.premultiply(oa.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(ke("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(oc),la.child=t,this.dispatchEvent(la),la.child=null):ke("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(Pf),_o.child=t,this.dispatchEvent(_o),_o.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ir.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ir.multiply(t.parent.matrixWorld)),t.applyMatrix4(ir),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(oc),la.child=t,this.dispatchEvent(la),la.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let n=this.children[r].getObjectByProperty(t,i);if(n!==void 0)return n}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let a=this.children;for(let n=0,o=a.length;n<o;n++)a[n].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ja,t,Rf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ja,Cf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let i=t.x,r=t.y,a=t.z,n=this.matrix.elements;n[12]+=i-n[0]*i-n[4]*r-n[8]*a,n[13]+=r-n[1]*i-n[5]*r-n[9]*a,n[14]+=a-n[2]*i-n[6]*r-n[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i,r=!1){let a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1)===!0&&(r=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){let n=this.children;for(let o=0,s=n.length;o<s;o++)n[o].updateWorldMatrix(!1,!0,r)}return r}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,a.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(a.count=this.count),this.isInstancedMesh&&(a.type="InstancedMesh",a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(a.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(s=>({...s,boundingBox:s.boundingBox?s.boundingBox.toJSON():void 0,boundingSphere:s.boundingSphere?s.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(s=>({...s})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function n(s,l){return s[l.uuid]===void 0&&(s[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);let s=this.geometry.parameters;if(s!==void 0&&s.shapes!==void 0){let l=s.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let p=l[h];n(t.shapes,p)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let s=[];for(let l=0,h=this.material.length;l<h;l++)s.push(n(t.materials,this.material[l]));a.material=s}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let s=0;s<this.children.length;s++)a.children.push(this.children[s].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let s=0;s<this.animations.length;s++){let l=this.animations[s];a.animations.push(n(t.animations,l))}}if(i){let s=o(t.geometries),l=o(t.materials),h=o(t.textures),c=o(t.images),p=o(t.shapes),u=o(t.skeletons),g=o(t.animations),_=o(t.nodes);s.length>0&&(r.geometries=s),l.length>0&&(r.materials=l),h.length>0&&(r.textures=h),c.length>0&&(r.images=c),p.length>0&&(r.shapes=p),u.length>0&&(r.skeletons=u),g.length>0&&(r.animations=g),_.length>0&&(r.nodes=_)}return r.object=a,r;function o(s){let l=[];for(let h in s){let c=s[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return hr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mo}static set DEFAULT_MATRIX_AUTO_UPDATE(t){hr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mo=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return hr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){hr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xo=t}};$i.DEFAULT_UP=new K(0,1,0);var ya=class extends $i{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lf={type:"move"},So=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ya,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ya,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ya,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,n=null,o=this._targetRay,s=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){n=!0;for(let _ of e.hand.values()){let v=t.getJointPose(_,i),f=this._getHandJoint(l,_);v!==null&&(f.matrix.fromArray(v.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=v.radius),f.visible=v!==null}let h=l.joints["index-finger-tip"],c=l.joints["thumb-tip"],p=h.position.distanceTo(c.position),u=.02,g=.005;l.inputState.pinching&&p>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(s.matrix.fromArray(a.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,a.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(a.linearVelocity)):s.hasLinearVelocity=!1,a.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(a.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Lf)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=a!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ya;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Au={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},zr={h:0,s:0,l:0};function yo(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}var De=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=i,Qe.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Qe.workingColorSpace){if(e=gf(e,1),t=Ke(t,0,1),i=Ke(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,n=2*i-a;this.r=yo(n,a,e+1/3),this.g=yo(n,a,e),this.b=yo(n,a,e-1/3)}return Qe.colorSpaceToWorking(this,r),this}setStyle(e,t=vi){function i(a){a!==void 0&&parseFloat(a)<1&&Fe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=r[1],o=r[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Fe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);Fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vi){let i=Au[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ur(e.r),this.g=ur(e.g),this.b=ur(e.b),this}copyLinearToSRGB(e){return this.r=Ta(e.r),this.g=Ta(e.g),this.b=Ta(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vi){return Qe.workingToColorSpace(Zt.copy(this),e),Math.round(Ke(Zt.r*255,0,255))*65536+Math.round(Ke(Zt.g*255,0,255))*256+Math.round(Ke(Zt.b*255,0,255))}getHexString(e=vi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace(Zt.copy(this),t);let i=Zt.r,r=Zt.g,a=Zt.b,n=Math.max(i,r,a),o=Math.min(i,r,a),s,l,h=(o+n)/2;if(o===n)s=0,l=0;else{let c=n-o;switch(l=h<=.5?c/(n+o):c/(2-n-o),n){case i:s=(r-a)/c+(r<a?6:0);break;case r:s=(a-i)/c+2;break;case a:s=(i-r)/c+4;break}s/=6}return e.h=s,e.s=l,e.l=h,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e=vi){Qe.workingToColorSpace(Zt.copy(this),e);let t=Zt.r,i=Zt.g,r=Zt.b;return e!==vi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Pi),this.setHSL(Pi.h+e,Pi.s+t,Pi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Pi),e.getHSL(zr),Pi.s===0&&(Pi.h=zr.h),zr.s===0&&(zr.h=Pi.h);let i=po(Pi.h,zr.h,t),r=po(Pi.s,zr.s,t),a=po(Pi.l,zr.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zt=new De;De.NAMES=Au;var kl=class extends $i{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nn,this.environmentIntensity=1,this.environmentRotation=new nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Li=new K,rr=new K,bo=new K,ar=new K,ha=new K,ca=new K,lc=new K,To=new K,Eo=new K,wo=new K,Ao=new bt,Ro=new bt,Co=new bt,hc=class xa{constructor(t=new K,i=new K,r=new K){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),Li.subVectors(t,i),a.cross(Li);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,i,r,a,n){Li.subVectors(a,i),rr.subVectors(r,i),bo.subVectors(t,i);let o=Li.dot(Li),s=Li.dot(rr),l=Li.dot(bo),h=rr.dot(rr),c=rr.dot(bo),p=o*h-s*s;if(p===0)return n.set(0,0,0),null;let u=1/p,g=(h*l-s*c)*u,_=(o*c-s*l)*u;return n.set(1-g-_,_,g)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,ar)===null?!1:ar.x>=0&&ar.y>=0&&ar.x+ar.y<=1}static getInterpolation(t,i,r,a,n,o,s,l){return this.getBarycoord(t,i,r,a,ar)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,ar.x),l.addScaledVector(o,ar.y),l.addScaledVector(s,ar.z),l)}static getInterpolatedAttribute(t,i,r,a,n,o){return Ao.setScalar(0),Ro.setScalar(0),Co.setScalar(0),Ao.fromBufferAttribute(t,i),Ro.fromBufferAttribute(t,r),Co.fromBufferAttribute(t,a),o.setScalar(0),o.addScaledVector(Ao,n.x),o.addScaledVector(Ro,n.y),o.addScaledVector(Co,n.z),o}static isFrontFacing(t,i,r,a){return Li.subVectors(r,i),rr.subVectors(t,i),Li.cross(rr).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Li.subVectors(this.c,this.b),rr.subVectors(this.a,this.b),Li.cross(rr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return xa.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return xa.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,a,n){return xa.getInterpolation(t,this.a,this.b,this.c,i,r,a,n)}containsPoint(t){return xa.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return xa.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,a=this.b,n=this.c,o,s;ha.subVectors(a,r),ca.subVectors(n,r),To.subVectors(t,r);let l=ha.dot(To),h=ca.dot(To);if(l<=0&&h<=0)return i.copy(r);Eo.subVectors(t,a);let c=ha.dot(Eo),p=ca.dot(Eo);if(c>=0&&p<=c)return i.copy(a);let u=l*p-c*h;if(u<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),i.copy(r).addScaledVector(ha,o);wo.subVectors(t,n);let g=ha.dot(wo),_=ca.dot(wo);if(_>=0&&g<=_)return i.copy(n);let v=g*h-l*_;if(v<=0&&h>=0&&_<=0)return s=h/(h-_),i.copy(r).addScaledVector(ca,s);let f=c*_-g*p;if(f<=0&&p-c>=0&&g-_>=0)return lc.subVectors(n,a),s=(p-c)/(p-c+(g-_)),i.copy(a).addScaledVector(lc,s);let d=1/(f+v+u);return o=v*d,s=u*d,i.copy(r).addScaledVector(ha,o).addScaledVector(ca,s)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yr=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let n=0,o=a.count;n<o;n++)e.isMesh===!0?e.getVertexPosition(n,Ni):Ni.fromBufferAttribute(a,n),Ni.applyMatrix4(e.matrixWorld),this.expandByPoint(Ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),kn.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),kn.copy(i.boundingBox)),kn.applyMatrix4(e.matrixWorld),this.union(kn)}let r=e.children;for(let a=0,n=r.length;a<n;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ni),Ni.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(qa),Fn.subVectors(this.max,qa),ua.subVectors(e.a,qa),da.subVectors(e.b,qa),pa.subVectors(e.c,qa),!Po(Nf,ua,da,pa,Fn)))return!1;yr.subVectors(da,ua),br.subVectors(pa,da),Gr.subVectors(ua,pa);let t=[0,-yr.z,yr.y,0,-br.z,br.y,0,-Gr.z,Gr.y,yr.z,0,-yr.x,br.z,0,-br.x,Gr.z,0,-Gr.x,-yr.y,yr.x,0,-br.y,br.x,0,-Gr.y,Gr.x,0];return Po(t,ua,da,pa,Fn)?(Bn.crossVectors(yr,br),t=[Bn.x,Bn.y,Bn.z],Po(t,ua,da,pa,Fn)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(nr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),nr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),nr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),nr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),nr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),nr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),nr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),nr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(nr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},nr=[new K,new K,new K,new K,new K,new K,new K,new K],Ni=new K,kn=new Yr,ua=new K,da=new K,pa=new K,yr=new K,br=new K,Gr=new K,qa=new K,Fn=new K,Bn=new K,Hr=new K,Nf=[1,0,0,0,1,0,0,0,1];function Po(e,t,i,r,a){for(let n=0,o=e.length-3;n<=o;n+=3){Hr.fromArray(e,n);let s=a.x*Math.abs(Hr.x)+a.y*Math.abs(Hr.y)+a.z*Math.abs(Hr.z),l=t.dot(Hr),h=i.dot(Hr),c=r.dot(Hr);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>s)return!1}return!0}var Lt=new K,zn=new et,Df=0,xi=class extends $r{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Df++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=hf,this.updateRanges=[],this.gpuType=Mi,this.version=0,this._normalizationScale=e!==void 0?Il(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)zn.fromBufferAttribute(this,t),zn.applyMatrix3(e),this.setXY(t,zn.x,zn.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):vf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):_f(e,this.array)}},Ru=class extends xi{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Cu=class extends xi{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Tt=class extends xi{constructor(e,t,i){super(new Float32Array(e),t,i)}},Uf=new Yr,$a=new K,Lo=new K,La=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Uf.setFromPoints(e).getCenter(i);let r=0;for(let a=0,n=e.length;a<n;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$a.subVectors(e,this.center);let t=$a.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector($a,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($a.copy(e.center).add(Lo)),this.expandByPoint($a.copy(e.center).sub(Lo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},If=0,gi=new dt,No=new $i,fa=new K,ui=new Yr,Ya=new Yr,zi=new K,Gn=new K,Hn=new K,Si=class Pu extends $r{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=sn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cf(t)?Cu:Ru)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let n=new ze().getNormalMatrix(t);r.applyNormalMatrix(n),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return gi.makeRotationFromQuaternion(t),this.applyMatrix4(gi),this}rotateX(t){return gi.makeRotationX(t),this.applyMatrix4(gi),this}rotateY(t){return gi.makeRotationY(t),this.applyMatrix4(gi),this}rotateZ(t){return gi.makeRotationZ(t),this.applyMatrix4(gi),this}translate(t,i,r){return gi.makeTranslation(t,i,r),this.applyMatrix4(gi),this}scale(t,i,r){return gi.makeScale(t,i,r),this.applyMatrix4(gi),this}lookAt(t){return No.lookAt(t),No.updateMatrix(),this.applyMatrix4(No.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fa).negate(),this.translate(fa.x,fa.y,fa.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,n=t.length;a<n;a++){let o=t[a];r.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Tt(r,3))}else{let r=Math.min(t.length,i.count);for(let a=0;a<r;a++){let n=t[a];i.setXYZ(a,n.x,n.y,n.z||0)}t.length>i.count&&Fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yr);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let n=i[r];ui.setFromBufferAttribute(n),this.morphTargetsRelative?(Gn.addVectors(this.boundingBox.min,ui.min),Hn.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(Gn),this.boundingBox.expandByPoint(Hn)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new La);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(t){let r=this.boundingSphere.center;if(ui.setFromBufferAttribute(t),i)for(let n=0,o=i.length;n<o;n++){let s=i[n];Ya.setFromBufferAttribute(s),this.morphTargetsRelative?(Gn.addVectors(ui.min,Ya.min),Hn.addVectors(ui.max,Ya.max),ui.expandByPoint(Gn),ui.expandByPoint(Hn)):(ui.expandByPoint(Ya.min),ui.expandByPoint(Ya.max))}ui.getCenter(r);let a=0;for(let n=0,o=t.count;n<o;n++)zi.fromBufferAttribute(t,n),a=Math.max(a,r.distanceToSquared(zi));if(i)for(let n=0,o=i.length;n<o;n++){let s=i[n],l=this.morphTargetsRelative;for(let h=0,c=s.count;h<c;h++)zi.fromBufferAttribute(s,h),l&&(fa.fromBufferAttribute(t,h),zi.add(fa)),a=Math.max(a,r.distanceToSquared(zi))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,n=i.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==r.count)&&(o=new xi(new Float32Array(4*r.count),4),this.setAttribute("tangent",o));let s=[],l=[],h=new Uint8Array(r.count);for(let N=0;N<r.count;N++)s[N]=new K,l[N]=new K;let c=new K,p=new K,u=new K,g=new et,_=new et,v=new et,f=new K,d=new K;function w(N,T,P){h[N]=h[T]=h[P]=1,c.fromBufferAttribute(r,N),p.fromBufferAttribute(r,T),u.fromBufferAttribute(r,P),g.fromBufferAttribute(n,N),_.fromBufferAttribute(n,T),v.fromBufferAttribute(n,P),p.sub(c),u.sub(c),_.sub(g),v.sub(g);let I=1/(_.x*v.y-v.x*_.y);isFinite(I)&&(f.copy(p).multiplyScalar(v.y).addScaledVector(u,-_.y).multiplyScalar(I),d.copy(u).multiplyScalar(_.x).addScaledVector(p,-v.x).multiplyScalar(I),s[N].add(f),s[T].add(f),s[P].add(f),l[N].add(d),l[T].add(d),l[P].add(d))}let U=this.groups;U.length===0&&(U=[{start:0,count:t.count}]);for(let N=0,T=U.length;N<T;++N){let P=U[N],I=P.start,F=P.count;for(let R=I,k=Math.min(t.count,I+F);R<k;R+=3)w(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let A=new K,E=new K,b=new K,m=new K;function y(N){b.fromBufferAttribute(a,N),m.copy(b);let T=s[N];A.copy(T),A.sub(b.multiplyScalar(b.dot(T))).normalize(),A.lengthSq()===0&&(Math.abs(m.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(m,A).normalize()),E.crossVectors(m,T);let P=E.dot(l[N])<0?-1:1;o.setXYZW(N,A.x,A.y,A.z,P)}for(let N=0,T=r.count;N<T;++N)h[N]&&y(N);this._transformed=!0}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new xi(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let u=0,g=r.count;u<g;u++)r.setXYZ(u,0,0,0);let a=new K,n=new K,o=new K,s=new K,l=new K,h=new K,c=new K,p=new K;if(t)for(let u=0,g=t.count;u<g;u+=3){let _=t.getX(u+0),v=t.getX(u+1),f=t.getX(u+2);a.fromBufferAttribute(i,_),n.fromBufferAttribute(i,v),o.fromBufferAttribute(i,f),c.subVectors(o,n),p.subVectors(a,n),c.cross(p),s.fromBufferAttribute(r,_),l.fromBufferAttribute(r,v),h.fromBufferAttribute(r,f),s.add(c),l.add(c),h.add(c),r.setXYZ(_,s.x,s.y,s.z),r.setXYZ(v,l.x,l.y,l.z),r.setXYZ(f,h.x,h.y,h.z)}else for(let u=0,g=i.count;u<g;u+=3)a.fromBufferAttribute(i,u+0),n.fromBufferAttribute(i,u+1),o.fromBufferAttribute(i,u+2),c.subVectors(o,n),p.subVectors(a,n),c.cross(p),r.setXYZ(u+0,c.x,c.y,c.z),r.setXYZ(u+1,c.x,c.y,c.z),r.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)zi.fromBufferAttribute(t,i),zi.normalize(),t.setXYZ(i,zi.x,zi.y,zi.z)}toNonIndexed(){function t(s,l){let h=s.array,c=s.itemSize,p=s.normalized,u=new h.constructor(l.length*c),g=0,_=0;for(let v=0,f=l.length;v<f;v++){s.isInterleavedBufferAttribute?g=l[v]*s.data.stride+s.offset:g=l[v]*c;for(let d=0;d<c;d++)u[_++]=h[g++]}return new xi(u,c,p)}if(this.index===null)return Fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new Pu,r=this.index.array,a=this.attributes;for(let s in a){let l=a[s],h=t(l,r);i.setAttribute(s,h)}let n=this.morphAttributes;for(let s in n){let l=[],h=n[s];for(let c=0,p=h.length;c<p;c++){let u=h[c],g=t(u,r);l.push(g)}i.morphAttributes[s]=l}i.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let s=0,l=o.length;s<l;s++){let h=o[s];i.addGroup(h.start,h.count,h.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let h=r[l];t.data.attributes[l]=h.toJSON(t.data)}let a={},n=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let p=0,u=h.length;p<u;p++){let g=h[p];c.push(g.toJSON(t.data))}c.length>0&&(a[l]=c,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let s=this.boundingSphere;return s!==null&&(t.data.boundingSphere=s.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let a=t.attributes;for(let h in a){let c=a[h];this.setAttribute(h,c.clone(i))}let n=t.morphAttributes;for(let h in n){let c=[],p=n[h];for(let u=0,g=p.length;u<g;u++)c.push(p[u].clone(i));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,c=o.length;h<c;h++){let p=o[h];this.addGroup(p.start,p.count,p.materialIndex)}let s=t.boundingBox;s!==null&&(this.boundingBox=s.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Do=new K,Of=new K,kf=new ze,Er=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Do.subVectors(i,t).cross(Of.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(Do),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let n=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(n<0||n>1)?null:t.copy(e.start).addScaledVector(r,n)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||kf.getNormalMatrix(e),r=this.coplanarPoint(Do).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ff=0,on=class extends $r{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=sn(),this.name="",this.type="Material",this.blending=tn,this.side=Xr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kc,this.blendDst=Jc,this.blendEquation=Ma,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=rn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=co,this.stencilZFail=co,this.stencilZPass=co,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Fe(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Fe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let n=[];for(let o in a){let s=a[o];delete s.metadata,n.push(s)}return n}if(t){let a=r(e.textures),n=r(e.images);a.length>0&&(i.textures=a),n.length>0&&(i.images=n)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new De().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Er().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new et().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new et().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},sr=new K,Uo=new K,Vn=new K,Wn=new K,Lu=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,sr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=sr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(sr.copy(this.origin).addScaledVector(this.direction,t),sr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Uo.copy(e).add(t).multiplyScalar(.5),Vn.copy(t).sub(e).normalize(),Wn.copy(this.origin).sub(Uo);let a=e.distanceTo(t)*.5,n=-this.direction.dot(Vn),o=Wn.dot(this.direction),s=-Wn.dot(Vn),l=Wn.lengthSq(),h=Math.abs(1-n*n),c,p,u,g;if(h>0)if(c=n*s-o,p=n*o-s,g=a*h,c>=0)if(p>=-g)if(p<=g){let _=1/h;c*=_,p*=_,u=c*(c+n*p+2*o)+p*(n*c+p+2*s)+l}else p=a,c=Math.max(0,-(n*p+o)),u=-c*c+p*(p+2*s)+l;else p=-a,c=Math.max(0,-(n*p+o)),u=-c*c+p*(p+2*s)+l;else p<=-g?(c=Math.max(0,-(-n*a+o)),p=c>0?-a:Math.min(Math.max(-a,-s),a),u=-c*c+p*(p+2*s)+l):p<=g?(c=0,p=Math.min(Math.max(-a,-s),a),u=p*(p+2*s)+l):(c=Math.max(0,-(n*a+o)),p=c>0?a:Math.min(Math.max(-a,-s),a),u=-c*c+p*(p+2*s)+l);else p=n>0?-a:a,c=Math.max(0,-(n*p+o)),u=-c*c+p*(p+2*s)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy(Uo).addScaledVector(Vn,p),u}intersectSphere(e,t){if(e.radius<0)return null;sr.subVectors(e.center,this.origin);let i=sr.dot(this.direction),r=sr.dot(sr)-i*i,a=e.radius*e.radius;if(r>a)return null;let n=Math.sqrt(a-r),o=i-n,s=i+n;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,n,o,s,l=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,p=this.origin;return l>=0?(i=(e.min.x-p.x)*l,r=(e.max.x-p.x)*l):(i=(e.max.x-p.x)*l,r=(e.min.x-p.x)*l),h>=0?(a=(e.min.y-p.y)*h,n=(e.max.y-p.y)*h):(a=(e.max.y-p.y)*h,n=(e.min.y-p.y)*h),i>n||a>r||((a>i||isNaN(i))&&(i=a),(n<r||isNaN(r))&&(r=n),c>=0?(o=(e.min.z-p.z)*c,s=(e.max.z-p.z)*c):(o=(e.max.z-p.z)*c,s=(e.min.z-p.z)*c),i>s||o>r)||((o>i||i!==i)&&(i=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,sr)!==null}intersectTriangle(e,t,i,r,a){let n=this.origin,o=this.direction,s=o.x,l=o.y,h=o.z,c=e.x-n.x,p=e.y-n.y,u=e.z-n.z,g=t.x-n.x,_=t.y-n.y,v=t.z-n.z,f=i.x-n.x,d=i.y-n.y,w=i.z-n.z,U=Math.abs(s),A=Math.abs(l),E=Math.abs(h),b,m,y,N,T,P,I,F,R,k,G,D;if(U>=A&&U>=E?(y=s,P=c,R=g,D=f,s>=0?(b=l,m=h,N=p,T=u,I=_,F=v,k=d,G=w):(b=h,m=l,N=u,T=p,I=v,F=_,k=w,G=d)):A>=E?(y=l,P=p,R=_,D=d,l>=0?(b=h,m=s,N=u,T=c,I=v,F=g,k=w,G=f):(b=s,m=h,N=c,T=u,I=g,F=v,k=f,G=w)):(y=h,P=u,R=v,D=w,h>=0?(b=s,m=l,N=c,T=p,I=g,F=_,k=f,G=d):(b=l,m=s,N=p,T=c,I=_,F=g,k=d,G=f)),y===0)return null;let X=b/y,W=m/y,Y=1/y,oe=N-X*P,ue=T-W*P,Z=I-X*R,te=F-W*R,ce=k-X*D,be=G-W*D,xe=ce*te-be*Z,se=oe*be-ue*ce,Be=Z*ue-te*oe;if(r){if(xe<0||se<0||Be<0)return null}else if((xe<0||se<0||Be<0)&&(xe>0||se>0||Be>0))return null;let qe=xe+se+Be;if(qe===0)return null;let Ce=Y*(xe*P+se*R+Be*D);return(qe>0?Ce<0:Ce>0)?null:this.at(Ce/qe,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bf=class extends on{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=Zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},cc=new dt,Vr=new Lu,Xn=new La,uc=new K,jn=new K,qn=new K,$n=new K,dc=new K,pc=new K,fc=new K,Yn=new et,Kn=new et,Jn=new et,Io=new bt,Zn=new bt,mc=new K,Qn=new K,Xt=class extends $i{constructor(e=new Si,t=new Bf){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,a=r.attributes[e],n=r.morphAttributes[e],o=r.morphTargetsRelative;i.fromBufferAttribute(a,t);let s=this.morphTargetInfluences;if(n&&s){Zn.setScalar(0);for(let l=0,h=n.length;l<h;l++){let c=s[l];c!==0&&(Io.fromBufferAttribute(n[l],t),o?Zn.addScaledVector(Io,c):Zn.addScaledVector(Io.sub(i),c))}i.add(Zn)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xn.copy(i.boundingSphere),Xn.applyMatrix4(a),Vr.copy(e.ray).recast(e.near),!(Xn.containsPoint(Vr.origin)===!1&&(Vr.intersectSphere(Xn,uc)===null||Vr.origin.distanceToSquared(uc)>(e.far-e.near)**2))&&(cc.copy(a).invert(),Vr.copy(e.ray).applyMatrix4(cc),!(i.boundingBox!==null&&Vr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Vr)))}_computeIntersections(e,t,i){let r,a=this.geometry,n=this.material,o=a.index,s=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,c=a.attributes.normal,p=a.groups,u=a.drawRange;if(o!==null)if(Array.isArray(n))for(let g=0,_=p.length;g<_;g++){let v=p[g],f=n[v.materialIndex],d=Math.max(v.start,u.start),w=Math.min(o.count,Math.min(v.start+v.count,u.start+u.count));for(let U=d,A=w;U<A;U+=3){let E=o.getX(U),b=o.getX(U+1),m=o.getX(U+2);r=es(this,f,e,i,l,h,c,E,b,m),r&&(r.faceIndex=Math.floor(U/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let g=Math.max(0,u.start),_=Math.min(o.count,u.start+u.count);for(let v=g,f=_;v<f;v+=3){let d=o.getX(v),w=o.getX(v+1),U=o.getX(v+2);r=es(this,n,e,i,l,h,c,d,w,U),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(s!==void 0)if(Array.isArray(n))for(let g=0,_=p.length;g<_;g++){let v=p[g],f=n[v.materialIndex],d=Math.max(v.start,u.start),w=Math.min(s.count,Math.min(v.start+v.count,u.start+u.count));for(let U=d,A=w;U<A;U+=3){let E=U,b=U+1,m=U+2;r=es(this,f,e,i,l,h,c,E,b,m),r&&(r.faceIndex=Math.floor(U/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let g=Math.max(0,u.start),_=Math.min(s.count,u.start+u.count);for(let v=g,f=_;v<f;v+=3){let d=v,w=v+1,U=v+2;r=es(this,n,e,i,l,h,c,d,w,U),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}};function zf(e,t,i,r,a,n,o,s){let l;if(t.side===Qt?l=r.intersectTriangle(o,n,a,!0,s):l=r.intersectTriangle(a,n,o,t.side===Xr,s),l===null)return null;Qn.copy(s),Qn.applyMatrix4(e.matrixWorld);let h=i.ray.origin.distanceTo(Qn);return h<i.near||h>i.far?null:{distance:h,point:Qn.clone(),object:e}}function es(e,t,i,r,a,n,o,s,l,h){e.getVertexAttribute("position",s,jn),e.getVertexAttribute("position",l,qn),e.getVertexAttribute("position",h,$n);let c=zf(e,t,i,r,jn,qn,$n,mc);if(c){let p=new K;hc.getBarycoord(mc,jn,qn,$n,p),a&&(e.getVertexAttribute("uv",s,Yn),e.getVertexAttribute("uv",l,Kn),e.getVertexAttribute("uv",h,Jn),c.uv=new et().addScaledVector(Yn,p.x).addScaledVector(Kn,p.y).addScaledVector(Jn,p.z)),n&&(e.getVertexAttribute("uv1",s,Yn),e.getVertexAttribute("uv1",l,Kn),e.getVertexAttribute("uv1",h,Jn),c.uv1=new et().addScaledVector(Yn,p.x).addScaledVector(Kn,p.y).addScaledVector(Jn,p.z)),o&&(e.getVertexAttribute("normal",s,dc),e.getVertexAttribute("normal",l,pc),e.getVertexAttribute("normal",h,fc),c.normal=new K().addScaledVector(dc,p.x).addScaledVector(pc,p.y).addScaledVector(fc,p.z),c.normal.dot(r.direction)>0&&c.normal.multiplyScalar(-1));let u={a:s,b:l,c:h,normal:new K,materialIndex:0};hc.getNormal(jn,qn,$n,u.normal),c.face=u,c.barycoord=p}return c}var Nu=class extends Ui{constructor(e=null,t=1,i=1,r,a,n,o,s,l=yt,h=yt,c,p){super(null,n,o,s,l,h,r,a,c,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gc=class extends xi{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ma=new dt,vc=new dt,ts=[],_c=new Yr,Gf=new dt,Ka=new Xt,Ja=new La,Fl=class extends Xt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Gf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Yr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ma),_c.copy(e.boundingBox).applyMatrix4(ma),this.boundingBox.union(_c)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new La),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ma),Ja.copy(e.boundingSphere).applyMatrix4(ma),this.boundingSphere.union(Ja)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,n=e*a+1;for(let o=0;o<i.length;o++)i[o]=r[n+o]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Ka.geometry=this.geometry,Ka.material=this.material,Ka.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ja.copy(this.boundingSphere),Ja.applyMatrix4(i),e.ray.intersectsSphere(Ja)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,ma),vc.multiplyMatrices(i,ma),Ka.matrixWorld=vc,Ka.raycast(e,ts);for(let n=0,o=ts.length;n<o;n++){let s=ts[n];s.instanceId=a,s.object=this,t.push(s)}ts.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new gc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Nu(new Float32Array(r*this.count),r,this.count,Ll,Mi));let a=this.morphTexture.source.data.data,n=0;for(let l=0;l<i.length;l++)n+=i[l];let o=this.geometry.morphTargetsRelative?1:1-n,s=r*e;return a[s]=o,a.set(i,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Wr=new La,Hf=new et(.5,.5),is=new K,ws=class{constructor(e=new Er,t=new Er,i=new Er,r=new Er,a=new Er,n=new Er){this.planes=[e,t,i,r,a,n]}set(e,t,i,r,a,n){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(n),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Di,i=!1){let r=this.planes,a=e.elements,n=a[0],o=a[1],s=a[2],l=a[3],h=a[4],c=a[5],p=a[6],u=a[7],g=a[8],_=a[9],v=a[10],f=a[11],d=a[12],w=a[13],U=a[14],A=a[15];if(r[0].setComponents(l-n,u-h,f-g,A-d).normalize(),r[1].setComponents(l+n,u+h,f+g,A+d).normalize(),r[2].setComponents(l+o,u+c,f+_,A+w).normalize(),r[3].setComponents(l-o,u-c,f-_,A-w).normalize(),i)r[4].setComponents(s,p,v,U).normalize(),r[5].setComponents(l-s,u-p,f-v,A-U).normalize();else if(r[4].setComponents(l-s,u-p,f-v,A-U).normalize(),t===Di)r[5].setComponents(l+s,u+p,f+v,A+U).normalize();else if(t===Ts)r[5].setComponents(s,p,v,U).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Wr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wr)}intersectsSprite(e){Wr.center.set(0,0,0);let t=Hf.distanceTo(e.center);return Wr.radius=.7071067811865476+t,Wr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(is.x=r.normal.x>0?e.max.x:e.min.x,is.y=r.normal.y>0?e.max.y:e.min.y,is.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(is)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Mc=new dt,Vf=class Du{constructor(){this.coordinateSystem=Di,this._frustums=[],this._count=0}setFromArrayCamera(t){let i=t.cameras,r=this._frustums;for(let a=0;a<i.length;a++){let n=i[a];Mc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),r[a]===void 0&&(r[a]=new ws),r[a].setFromProjectionMatrix(Mc,n.coordinateSystem,n.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsObject(t))return!0;return!1}intersectsSprite(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSphere(t))return!0;return!1}intersectsBox(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsBox(t))return!0;return!1}containsPoint(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let i=this._frustums,r=t._frustums;for(let a=0;a<t._count;a++)i[a]===void 0&&(i[a]=new ws),i[a].copy(r[a]);return this._count=t._count,this}clone(){return new Du().copy(this)}},Wf=class extends on{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},xc=new dt,wl=new Lu,rs=new La,as=new K,Uu=class extends $i{constructor(e=new Si,t=new Wf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),rs.copy(i.boundingSphere),rs.applyMatrix4(r),rs.radius+=a,e.ray.intersectsSphere(rs)===!1)return;xc.copy(r).invert(),wl.copy(e.ray).applyMatrix4(xc);let o=a/r.getMaxScaleOnAxis(),s=o*o,l=i.index,h=i.attributes.position;if(l!==null){let c=Math.max(0,n.start),p=Math.min(l.count,n.start+n.count);for(let u=c,g=p;u<g;u++){let _=l.getX(u);as.fromBufferAttribute(h,_),Sc(as,_,s,r,e,t,this)}}else{let c=Math.max(0,n.start),p=Math.min(h.count,n.start+n.count);for(let u=c,g=p;u<g;u++)as.fromBufferAttribute(h,u),Sc(as,u,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}};function Sc(e,t,i,r,a,n,o){let s=wl.distanceSqToPoint(e);if(s<i){let l=new K;wl.closestPointToPoint(e,l),l.applyMatrix4(r);let h=a.ray.origin.distanceTo(l);if(h<a.near||h>a.far)return;n.push({distance:h,distanceToRay:Math.sqrt(s),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Iu=class extends Ui{constructor(e=[],t=Ar,i,r,a,n,o,s,l,h){super(e,t,i,r,a,n,o,s,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ca=class extends Ui{constructor(e,t,i=ji,r,a,n,o=yt,s=yt,l,h=dr,c=1){if(h!==dr&&h!==or)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:c};super(p,r,a,n,o,s,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ol(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ou=class extends Ca{constructor(e,t=ji,i=Ar,r,a,n=yt,o=yt,s,l=dr){let h={width:e,height:e,depth:1},c=[h,h,h,h,h,h];super(e,e,t,i,r,a,n,o,s,l),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ku=class extends Ui{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Bl=class Fu extends Si{constructor(t=1,i=1,r=1,a=1,n=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:n,depthSegments:o};let s=this;a=Math.floor(a),n=Math.floor(n),o=Math.floor(o);let l=[],h=[],c=[],p=[],u=0,g=0;_("z","y","x",-1,-1,r,i,t,o,n,0),_("z","y","x",1,-1,r,i,-t,o,n,1),_("x","z","y",1,1,t,r,i,a,o,2),_("x","z","y",1,-1,t,r,-i,a,o,3),_("x","y","z",1,-1,t,i,r,a,n,4),_("x","y","z",-1,-1,t,i,-r,a,n,5),this.setIndex(l),this.setAttribute("position",new Tt(h,3)),this.setAttribute("normal",new Tt(c,3)),this.setAttribute("uv",new Tt(p,2));function _(v,f,d,w,U,A,E,b,m,y,N){let T=A/m,P=E/y,I=A/2,F=E/2,R=b/2,k=m+1,G=y+1,D=0,X=0,W=new K;for(let Y=0;Y<G;Y++){let oe=Y*P-F;for(let ue=0;ue<k;ue++){let Z=ue*T-I;W[v]=Z*w,W[f]=oe*U,W[d]=R,h.push(W.x,W.y,W.z),W[v]=0,W[f]=0,W[d]=b>0?1:-1,c.push(W.x,W.y,W.z),p.push(ue/m),p.push(1-Y/y),D+=1}}for(let Y=0;Y<y;Y++)for(let oe=0;oe<m;oe++){let ue=u+oe+k*Y,Z=u+oe+k*(Y+1),te=u+(oe+1)+k*(Y+1),ce=u+(oe+1)+k*Y;l.push(ue,Z,ce),l.push(Z,te,ce),X+=6}s.addGroup(g,X,N),g+=X,u+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fu(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},zl=class Bu extends Si{constructor(t=1,i=1,r=1,a=32,n=1,o=!1,s=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:a,heightSegments:n,openEnded:o,thetaStart:s,thetaLength:l};let h=this;a=Math.floor(a),n=Math.floor(n);let c=[],p=[],u=[],g=[],_=0,v=[],f=r/2,d=0;w(),o===!1&&(t>0&&U(!0),i>0&&U(!1)),this.setIndex(c),this.setAttribute("position",new Tt(p,3)),this.setAttribute("normal",new Tt(u,3)),this.setAttribute("uv",new Tt(g,2));function w(){let A=new K,E=new K,b=0,m=(i-t)/r;for(let y=0;y<=n;y++){let N=[],T=y/n,P=T*(i-t)+t;for(let I=0;I<=a;I++){let F=I/a,R=F*l+s,k=Math.sin(R),G=Math.cos(R);E.x=P*k,E.y=-T*r+f,E.z=P*G,p.push(E.x,E.y,E.z),A.set(k,m,G).normalize(),u.push(A.x,A.y,A.z),g.push(F,1-T),N.push(_++)}v.push(N)}for(let y=0;y<a;y++)for(let N=0;N<n;N++){let T=v[N][y],P=v[N+1][y],I=v[N+1][y+1],F=v[N][y+1];(t>0||N!==0)&&(c.push(T,P,F),b+=3),(i>0||N!==n-1)&&(c.push(P,I,F),b+=3)}h.addGroup(d,b,0),d+=b}function U(A){let E=_,b=new et,m=new K,y=0,N=A===!0?t:i,T=A===!0?1:-1;for(let I=1;I<=a;I++)p.push(0,f*T,0),u.push(0,T,0),g.push(.5,.5),_++;let P=_;for(let I=0;I<=a;I++){let F=I/a*l+s,R=Math.cos(F),k=Math.sin(F);m.x=N*k,m.y=f*T,m.z=N*R,p.push(m.x,m.y,m.z),u.push(0,T,0),b.x=R*.5+.5,b.y=k*.5*T+.5,g.push(b.x,b.y),_++}for(let I=0;I<a;I++){let F=E+I,R=P+I;A===!0?c.push(R,R+1,F):c.push(R+1,R,F),y+=3}h.addGroup(d,y,A===!0?1:2),d+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bu(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Na=class zu extends Si{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};let n=t/2,o=i/2,s=Math.floor(r),l=Math.floor(a),h=s+1,c=l+1,p=t/s,u=i/l,g=[],_=[],v=[],f=[];for(let d=0;d<c;d++){let w=d*u-o;for(let U=0;U<h;U++){let A=U*p-n;_.push(A,-w,0),v.push(0,0,1),f.push(U/s),f.push(1-d/l)}}for(let d=0;d<l;d++)for(let w=0;w<s;w++){let U=w+h*d,A=w+h*(d+1),E=w+1+h*(d+1),b=w+1+h*d;g.push(U,A,b),g.push(A,E,b)}this.setIndex(g),this.setAttribute("position",new Tt(_,3)),this.setAttribute("normal",new Tt(v,3)),this.setAttribute("uv",new Tt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zu(t.width,t.height,t.widthSegments,t.heightSegments)}},Gl=class Gu extends Si{constructor(t=1,i=32,r=16,a=0,n=Math.PI*2,o=0,s=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:a,phiLength:n,thetaStart:o,thetaLength:s},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let l=Math.min(o+s,Math.PI),h=0,c=[],p=new K,u=new K,g=[],_=[],v=[],f=[];for(let d=0;d<=r;d++){let w=[],U=d/r,A=o+U*s,E=t*Math.cos(A),b=Math.sqrt(t*t-E*E),m=0;d===0&&o===0?m=.5/i:d===r&&l===Math.PI&&(m=-.5/i);for(let y=0;y<=i;y++){let N=y/i,T=a+N*n;p.x=-b*Math.cos(T),p.y=E,p.z=b*Math.sin(T),_.push(p.x,p.y,p.z),u.copy(p).normalize(),v.push(u.x,u.y,u.z),f.push(N+m,1-U),w.push(h++)}c.push(w)}for(let d=0;d<r;d++)for(let w=0;w<i;w++){let U=c[d][w+1],A=c[d][w],E=c[d+1][w],b=c[d+1][w+1];(d!==0||o>0)&&g.push(U,A,b),(d!==r-1||l<Math.PI)&&g.push(A,E,b)}this.setIndex(g),this.setAttribute("position",new Tt(_,3)),this.setAttribute("normal",new Tt(v,3)),this.setAttribute("uv",new Tt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gu(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Pa(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let a=e[i][r];if(yc(a))a.isRenderTargetTexture?(Fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone();else if(Array.isArray(a))if(yc(a[0])){let n=[];for(let o=0,s=a.length;o<s;o++)n[o]=a[o].clone();t[i][r]=n}else t[i][r]=a.slice();else t[i][r]=a}}return t}function ri(e){let t={};for(let i=0;i<e.length;i++){let r=Pa(e[i]);for(let a in r)t[a]=r[a]}return t}function yc(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Xf(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function Hu(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qe.workingColorSpace}var jf={clone:Pa,merge:ri},qf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$f=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bt=class extends on{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qf,this.fragmentShader=$f,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Pa(e.uniforms),this.uniformsGroups=Xf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new De().setHex(r.value);break;case"v2":this.uniforms[i].value=new et().fromArray(r.value);break;case"v3":this.uniforms[i].value=new K().fromArray(r.value);break;case"v4":this.uniforms[i].value=new bt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new ze().fromArray(r.value);break;case"m4":this.uniforms[i].value=new dt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Yf=class extends Bt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Kf=class extends on{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ef,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Jf=class extends on{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ga(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function ns(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ln=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];i:{e:{let n;t:{r:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=t[++i],e<r)break e}n=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(i=2,a=o);for(let s=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===s)break;if(r=a,a=t[--i-1],e>=a)break e}n=i,i=0;break t}break i}for(;i<n;){let o=i+n>>>1;e<t[o]?n=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let n=0;n!==r;++n)t[n]=i[a+n];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Zf=class extends ln{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xh,endingEnd:Xh}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,n=e+1,o=r[a],s=r[n];if(o===void 0)switch(this.getSettings_().endingStart){case jh:a=e,o=2*t-i;break;case qh:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(s===void 0)switch(this.getSettings_().endingEnd){case jh:n=e,s=2*i-t;break;case qh:n=1,s=i+r[1]-r[0];break;default:n=e-1,s=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(s-i),this._offsetPrev=a*h,this._offsetNext=n*h}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,o=this.valueSize,s=e*o,l=s-o,h=this._offsetPrev,c=this._offsetNext,p=this._weightPrev,u=this._weightNext,g=(i-t)/(r-t),_=g*g,v=_*g,f=-p*v+2*p*_-p*g,d=(1+p)*v+(-1.5-2*p)*_+(-.5+p)*g+1,w=(-1-u)*v+(1.5+u)*_+.5*g,U=u*v-u*_;for(let A=0;A!==o;++A)a[A]=f*n[h+A]+d*n[l+A]+w*n[s+A]+U*n[c+A];return a}},Qf=class extends ln{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,o=this.valueSize,s=e*o,l=s-o,h=(i-t)/(r-t),c=1-h;for(let p=0;p!==o;++p)a[p]=n[l+p]*c+n[s+p]*h;return a}},em=class extends ln{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},tm=class extends ln{interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,o=this.valueSize,s=e*o,l=s-o,h=this.inTangents,c=this.outTangents;if(!h||!c){let g=(i-t)/(r-t),_=1-g;for(let v=0;v!==o;++v)a[v]=n[l+v]*_+n[s+v]*g;return a}let p=o*2,u=e-1;for(let g=0;g!==o;++g){let _=n[l+g],v=n[s+g],f=u*p+g*2,d=c[f],w=c[f+1],U=e*p+g*2,A=h[U],E=h[U+1],b=rm(i,t,d,A,r);a[g]=Vu(b,_,w,E,v)}return a}};function Vu(e,t,i,r,a){let n=1-e;return n*n*n*t+3*n*n*e*i+3*n*e*e*r+e*e*e*a}function im(e,t,i,r,a){let n=1-e;return 3*n*n*(i-t)+6*n*e*(r-i)+3*e*e*(a-r)}function rm(e,t,i,r,a){let n=(e-t)/(a-t);for(let o=0;o<8;o++){let s=Vu(n,t,i,r,a)-e;if(Math.abs(s)<1e-10)break;let l=im(n,t,i,r,a);if(Math.abs(l)<1e-10)break;n=Math.max(0,Math.min(1,n-s/l))}return n}var Yi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ga(t,this.TimeBufferType),this.values=ga(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ga(e.times,Array),values:ga(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),ns(e.settings)&&(i.settings={inTangents:ga(e.settings.inTangents,Array),outTangents:ga(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new em(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Qf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new tm(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ys:t=this.InterpolantFactoryMethodDiscrete;break;case bl:t=this.InterpolantFactoryMethodLinear;break;case ho:t=this.InterpolantFactoryMethodSmooth;break;case Wh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Fe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ys;case this.InterpolantFactoryMethodLinear:return bl;case this.InterpolantFactoryMethodSmooth:return ho;case this.InterpolantFactoryMethodBezier:return Wh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;ns(this.settings)&&(bc(this.settings.inTangents,e),bc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;ns(this.settings)&&(Tc(this.settings.inTangents,e),Tc(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,a=0,n=r-1;for(;a!==r&&i[a]<e;)++a;for(;n!==-1&&i[n]>t;)--n;if(++n,a!==0||n!==r){a>=n&&(n=Math.max(n,1),a=n-1);let o=this.getValueSize();this.times=i.slice(a,n),this.values=this.values.slice(a*o,n*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(ke("KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let o=0;o!==a;o++){let s=i[o];if(typeof s=="number"&&isNaN(s)){ke("KeyframeTrack: Time is not a valid number.",this,o,s),e=!1;break}if(n!==null&&n>s){ke("KeyframeTrack: Out of order keys.",this,o,s,n),e=!1;break}n=s}if(r!==void 0&&df(r))for(let o=0,s=r.length;o!==s;++o){let l=r[o];if(isNaN(l)){ke("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===ho,a=e.length-1,n=1;for(let o=1;o<a;++o){let s=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(r)s=!0;else{let c=o*i,p=c-i,u=c+i;for(let g=0;g!==i;++g){let _=t[c+g];if(_!==t[p+g]||_!==t[u+g]){s=!0;break}}}if(s){if(o!==n){e[n]=e[o];let c=o*i,p=n*i;for(let u=0;u!==i;++u)t[p+u]=t[c+u]}++n}}if(a>0){e[n]=e[a];for(let o=a*i,s=n*i,l=0;l!==i;++l)t[s+l]=t[o+l];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,ns(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function bc(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]+=t}function Tc(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]*=t}Yi.prototype.ValueTypeName="";Yi.prototype.TimeBufferType=Float32Array;Yi.prototype.ValueBufferType=Float32Array;Yi.prototype.DefaultInterpolation=bl;var hn=class extends Yi{constructor(e,t,i){super(e,t,i)}};hn.prototype.ValueTypeName="bool";hn.prototype.ValueBufferType=Array;hn.prototype.DefaultInterpolation=ys;hn.prototype.InterpolantFactoryMethodLinear=void 0;hn.prototype.InterpolantFactoryMethodSmooth=void 0;var am=class extends Yi{constructor(e,t,i,r){super(e,t,i,r)}};am.prototype.ValueTypeName="color";var nm=class extends Yi{constructor(e,t,i,r){super(e,t,i,r)}};nm.prototype.ValueTypeName="number";var sm=class extends ln{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,o=this.valueSize,s=(i-t)/(r-t),l=e*o;for(let h=l+o;l!==h;l+=4)oi.slerpFlat(a,0,n,l-o,n,l,s);return a}},Wu=class extends Yi{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new sm(this.times,this.values,this.getValueSize(),e)}};Wu.prototype.ValueTypeName="quaternion";Wu.prototype.InterpolantFactoryMethodSmooth=void 0;var cn=class extends Yi{constructor(e,t,i){super(e,t,i)}};cn.prototype.ValueTypeName="string";cn.prototype.ValueBufferType=Array;cn.prototype.DefaultInterpolation=ys;cn.prototype.InterpolantFactoryMethodLinear=void 0;cn.prototype.InterpolantFactoryMethodSmooth=void 0;var om=class extends Yi{constructor(e,t,i,r){super(e,t,i,r)}};om.prototype.ValueTypeName="vector";var lm=class{constructor(e,t,i){let r=this,a=!1,n=0,o=0,s,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,a===!1&&r.onStart!==void 0&&r.onStart(h,n,o),a=!0},this.itemEnd=function(h){n++,r.onProgress!==void 0&&r.onProgress(h,n,o),n===o&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,c){return l.push(h,c),this},this.removeHandler=function(h){let c=l.indexOf(h);return c!==-1&&l.splice(c,2),this},this.getHandler=function(h){for(let c=0,p=l.length;c<p;c+=2){let u=l[c],g=l[c+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},hm=new lm,cm=class{constructor(e){this.manager=e!==void 0?e:hm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};cm.DEFAULT_MATERIAL_NAME="__DEFAULT";var ss=new K,os=new oi,Gi=new K,Xu=class extends $i{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=Di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ss,os,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ss,os,Gi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(ss,os,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ss,os,Gi.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Tr=new K,Ec=new et,wc=new et,di=class extends Xu{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Tl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(uo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tl*2*Math.atan(Math.tan(uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Tr.x,Tr.y).multiplyScalar(-e/Tr.z),Tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Tr.x,Tr.y).multiplyScalar(-e/Tr.z)}getViewSize(e,t){return this.getViewBounds(e,Ec,wc),t.subVectors(wc,Ec)}setViewOffset(e,t,i,r,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(uo*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,n=this.view;if(this.view!==null&&this.view.enabled){let s=n.fullWidth,l=n.fullHeight;a+=n.offsetX*r/s,t-=n.offsetY*i/l,r*=n.width/s,i*=n.height/l}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},um=class extends Xu{constructor(e=-1,t=1,i=1,r=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,n=i+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,o-=h*this.view.offsetY,s=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,n,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},va=-90,_a=1,Hl=class extends $i{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new di(va,_a,e,t);r.layers=this.layers,this.add(r);let a=new di(va,_a,e,t);a.layers=this.layers,this.add(a);let n=new di(va,_a,e,t);n.layers=this.layers,this.add(n);let o=new di(va,_a,e,t);o.layers=this.layers,this.add(o);let s=new di(va,_a,e,t);s.layers=this.layers,this.add(s);let l=new di(va,_a,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,n,o,s]=t;for(let l of t)this.remove(l);if(e===Di)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===Ts)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,o,s,l,h]=this.children,c=e.getRenderTarget(),p=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(c,p,u),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},dm=class extends di{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Vl="\\[\\]\\.:\\/",pm=new RegExp("["+Vl+"]","g"),Wl="[^"+Vl+"]",fm="[^"+Vl.replace("\\.","")+"]",mm=/((?:WC+[\/:])*)/.source.replace("WC",Wl),gm=/(WCOD+)?/.source.replace("WCOD",fm),vm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wl),_m=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wl),Mm=new RegExp("^"+mm+gm+vm+_m+"$"),xm=["material","materials","bones","map"],ls=["__proto__","constructor","prototype"],Sm=class{constructor(e,t,i){let r=i||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},St=class Sa{constructor(t,i,r){this.path=i,this.parsedPath=r||Sa.parseTrackName(i),this.node=Sa.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new Sa.Composite(t,i,r):new Sa(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(pm,"")}static parseTrackName(t){let i=Mm.exec(t);if(i===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=r.nodeName.substring(a+1);xm.indexOf(n)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=n)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(n){for(let o=0;o<n.length;o++){let s=n[o];if(s.name===i||s.uuid===i)return s;let l=r(s.children);if(l)return l}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)t[i++]=r[a]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,n=i.propertyIndex;if(t||(t=Sa.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Fe("PropertyBinding: No target node found for track: "+this.path+".");return}if(ls.includes(r)||ls.includes(i.objectIndex)||ls.includes(a)||ls.includes(n)){ke("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(r){let h=i.objectIndex;switch(r){case"materials":if(!t.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(h!==void 0){if(t[h]===void 0){ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[a];if(o===void 0){let h=i.nodeName;ke("PropertyBinding: Trying to update property for track: "+h+"."+a+" but it wasn't found.",t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}if(o[n]===void 0){ke("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=n}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=Sm;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lM=new Float32Array(1),ym=class{constructor(t,i,r,a){this.elements=[1,0,0,1],t!==void 0&&this.set(t,i,r,a)}identity(){return this.set(1,0,0,1),this}fromArray(t,i=0){for(let r=0;r<4;r++)this.elements[r]=t[r+i];return this}set(t,i,r,a){let n=this.elements;return n[0]=t,n[2]=i,n[1]=r,n[3]=a,this}};ym.prototype.isMatrix2=!0;function Ac(e,t,i,r){let a=bm(r);switch(i){case uu:return e*t;case Ll:return e*t/a.components*a.byteLength;case Nl:return e*t/a.components*a.byteLength;case qr:return e*t*2/a.components*a.byteLength;case Dl:return e*t*2/a.components*a.byteLength;case du:return e*t*3/a.components*a.byteLength;case Wi:return e*t*4/a.components*a.byteLength;case Ul:return e*t*4/a.components*a.byteLength;case fs:case ms:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case gs:case vs:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case $o:case Ko:return Math.max(e,16)*Math.max(t,8)/4;case qo:case Yo:return Math.max(e,8)*Math.max(t,8)/2;case Jo:case Zo:case el:case tl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Qo:case xs:case il:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case rl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case al:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case nl:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case sl:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ol:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ll:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case hl:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case cl:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ul:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case dl:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case pl:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case fl:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ml:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case gl:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case vl:case _l:case Ml:return Math.ceil(e/4)*Math.ceil(t/4)*16;case xl:case Sl:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ss:case yl:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function bm(e){switch(e){case _i:case ou:return{byteLength:1,components:1};case an:case lu:case qi:return{byteLength:2,components:1};case Cl:case Pl:return{byteLength:2,components:4};case ji:case Rl:case Mi:return{byteLength:4,components:1};case hu:case cu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ju(){let e=null,t=!1,i=null,r=null;function a(n,o){r=e.requestAnimationFrame(a),i(n,o)}return{start:function(){t!==!0&&i!==null&&e!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(n){i=n},setContext:function(n){e=n}}}function Tm(e){let t=new WeakMap;function i(l,h){let c=l.array,p=l.usage,u=c.byteLength,g=e.createBuffer();e.bindBuffer(h,g),e.bufferData(h,c,p),l.onUploadCallback();let _;if(c instanceof Float32Array)_=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)_=e.HALF_FLOAT;else if(c instanceof Uint16Array)_=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)_=e.SHORT;else if(c instanceof Uint32Array)_=e.UNSIGNED_INT;else if(c instanceof Int32Array)_=e.INT;else if(c instanceof Int8Array)_=e.BYTE;else if(c instanceof Uint8Array)_=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)_=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:g,type:_,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:u}}function r(l,h,c){let p=h.array,u=h.updateRanges;if(e.bindBuffer(c,l),u.length===0)e.bufferSubData(c,0,p);else{u.sort(a);let g=0;for(let _=1;_<u.length;_++){let v=u[g],f=u[_];f.start<=v.start+v.count+1?v.count=Math.max(v.count,f.start+f.count-v.start):(++g,u[g]=f)}u.length=g+1;for(let _=0,v=u.length;_<v;_++){let f=u[_];e.bufferSubData(c,f.start*p.BYTES_PER_ELEMENT,p,f.start,f.count)}h.clearUpdateRanges()}h.onUploadCallback()}function a(l,h){return l.start-h.start}function n(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(e.deleteBuffer(h.buffer),t.delete(l))}function s(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=t.get(l);(!p||p.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,i(l,h));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(c.buffer,l,h),c.version=l.version}}return{get:n,remove:o,update:s}}var Em=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wm=`#ifdef USE_ALPHAHASH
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
#endif`,Am=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lm=`#ifdef USE_AOMAP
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
#endif`,Dm=`#ifdef USE_BATCHING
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
#endif`,Um=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Im=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Om=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,km=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fm=`#ifdef USE_IRIDESCENCE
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
#endif`,Bm=`#ifdef USE_BUMPMAP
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
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$m=`#define PI 3.141592653589793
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
} // validated`,Ym=`vec3 transformedNormal = objectNormal;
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
#endif`,Km=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,eg="gl_FragColor = linearToOutputTexel( gl_FragColor );",tg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ig=`#ifdef USE_ENVMAP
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
#endif`,rg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ag=`#ifdef USE_ENVMAP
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
#endif`,ng=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sg=`#ifdef USE_ENVMAP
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
#endif`,og=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ug=`#ifdef USE_GRADIENTMAP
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
}`,dg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,gg=`#ifdef USE_ANISOTROPY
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
#endif`,vg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sg=`PhysicalMaterial material;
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
#endif`,yg=`uniform sampler2D dfgLUT;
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
}`,bg=`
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
#endif`,Tg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Eg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ag=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ng=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ug=`#if defined( USE_POINTS_UV )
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
#endif`,Ig=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Og=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Bg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zg=`#ifdef USE_MORPHTARGETS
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
#endif`,Gg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wg=`#ifndef FLAT_SHADED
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
#endif`,jg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qg=`#ifdef USE_NORMALMAP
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
#endif`,$g=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,e0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,t0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,i0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,r0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,a0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,n0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,s0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,h0=`float getShadowMask() {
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
}`,c0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,u0=`#ifdef USE_SKINNING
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
#endif`,d0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,p0=`#ifdef USE_SKINNING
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
#endif`,f0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,m0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,g0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,v0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_0=`#ifdef USE_TRANSMISSION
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
#endif`,M0=`#ifdef USE_TRANSMISSION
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
#endif`,x0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,T0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,E0=`uniform sampler2D t2D;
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
}`,w0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A0=`uniform float backgroundBlurriness;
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
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P0=`#include <common>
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
}`,L0=`#if DEPTH_PACKING == 3200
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
}`,D0=`#define DISTANCE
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
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,I0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`uniform float scale;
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
}`,k0=`uniform vec3 diffuse;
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
}`,F0=`#include <common>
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
}`,B0=`uniform vec3 diffuse;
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
}`,z0=`#define LAMBERT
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
}`,G0=`#define LAMBERT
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
}`,H0=`#define MATCAP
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
}`,V0=`#define MATCAP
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
}`,W0=`#define NORMAL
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
}`,j0=`#define PHONG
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
}`,q0=`#define PHONG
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
}`,$0=`#define STANDARD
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
}`,Y0=`#define STANDARD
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
}`,K0=`#define TOON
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
}`,J0=`#define TOON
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
}`,Z0=`uniform float size;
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
}`,Q0=`uniform vec3 diffuse;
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
}`,ev=`#include <common>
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
}`,tv=`uniform vec3 color;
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
}`,iv=`uniform float rotation;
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
}`,rv=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:Em,alphahash_pars_fragment:wm,alphamap_fragment:Am,alphamap_pars_fragment:Rm,alphatest_fragment:Cm,alphatest_pars_fragment:Pm,aomap_fragment:Lm,aomap_pars_fragment:Nm,batching_pars_vertex:Dm,batching_vertex:Um,begin_vertex:Im,beginnormal_vertex:Om,bsdfs:km,iridescence_fragment:Fm,bumpmap_pars_fragment:Bm,clipping_planes_fragment:zm,clipping_planes_pars_fragment:Gm,clipping_planes_pars_vertex:Hm,clipping_planes_vertex:Vm,color_fragment:Wm,color_pars_fragment:Xm,color_pars_vertex:jm,color_vertex:qm,common:$m,defaultnormal_vertex:Ym,displacementmap_pars_vertex:Km,displacementmap_vertex:Jm,emissivemap_fragment:Zm,emissivemap_pars_fragment:Qm,colorspace_fragment:eg,colorspace_pars_fragment:tg,envmap_fragment:ig,envmap_common_pars_fragment:rg,envmap_pars_fragment:ag,envmap_pars_vertex:ng,envmap_physical_pars_fragment:gg,envmap_vertex:sg,fog_vertex:og,fog_pars_vertex:lg,fog_fragment:hg,fog_pars_fragment:cg,gradientmap_pars_fragment:ug,lightmap_pars_fragment:dg,lights_lambert_fragment:pg,lights_lambert_pars_fragment:fg,lights_pars_begin:mg,lights_toon_fragment:vg,lights_toon_pars_fragment:_g,lights_phong_fragment:Mg,lights_phong_pars_fragment:xg,lights_physical_fragment:Sg,lights_physical_pars_fragment:yg,lights_fragment_begin:bg,lights_fragment_maps:Tg,lights_fragment_end:Eg,lightprobes_pars_fragment:wg,logdepthbuf_fragment:Ag,logdepthbuf_pars_fragment:Rg,logdepthbuf_pars_vertex:Cg,logdepthbuf_vertex:Pg,map_fragment:Lg,map_pars_fragment:Ng,map_particle_fragment:Dg,map_particle_pars_fragment:Ug,metalnessmap_fragment:Ig,metalnessmap_pars_fragment:Og,morphinstance_vertex:kg,morphcolor_vertex:Fg,morphnormal_vertex:Bg,morphtarget_pars_vertex:zg,morphtarget_vertex:Gg,normal_fragment_begin:Hg,normal_fragment_maps:Vg,normal_pars_fragment:Wg,normal_pars_vertex:Xg,normal_vertex:jg,normalmap_pars_fragment:qg,clearcoat_normal_fragment_begin:$g,clearcoat_normal_fragment_maps:Yg,clearcoat_pars_fragment:Kg,iridescence_pars_fragment:Jg,opaque_fragment:Zg,packing:Qg,premultiplied_alpha_fragment:e0,project_vertex:t0,dithering_fragment:i0,dithering_pars_fragment:r0,roughnessmap_fragment:a0,roughnessmap_pars_fragment:n0,shadowmap_pars_fragment:s0,shadowmap_pars_vertex:o0,shadowmap_vertex:l0,shadowmask_pars_fragment:h0,skinbase_vertex:c0,skinning_pars_vertex:u0,skinning_vertex:d0,skinnormal_vertex:p0,specularmap_fragment:f0,specularmap_pars_fragment:m0,tonemapping_fragment:g0,tonemapping_pars_fragment:v0,transmission_fragment:_0,transmission_pars_fragment:M0,uv_pars_fragment:x0,uv_pars_vertex:S0,uv_vertex:y0,worldpos_vertex:b0,background_vert:T0,background_frag:E0,backgroundCube_vert:w0,backgroundCube_frag:A0,cube_vert:R0,cube_frag:C0,depth_vert:P0,depth_frag:L0,distance_vert:N0,distance_frag:D0,equirect_vert:U0,equirect_frag:I0,linedashed_vert:O0,linedashed_frag:k0,meshbasic_vert:F0,meshbasic_frag:B0,meshlambert_vert:z0,meshlambert_frag:G0,meshmatcap_vert:H0,meshmatcap_frag:V0,meshnormal_vert:W0,meshnormal_frag:X0,meshphong_vert:j0,meshphong_frag:q0,meshphysical_vert:$0,meshphysical_frag:Y0,meshtoon_vert:K0,meshtoon_frag:J0,points_vert:Z0,points_frag:Q0,shadow_vert:ev,shadow_frag:tv,sprite_vert:iv,sprite_frag:rv},Xl=class extends Xi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Iu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Bl(5,5,5),a=new Bt({name:"CubemapFromEquirect",uniforms:Pa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Qt,blending:ba});a.uniforms.tEquirect.value=t;let n=new Xt(r,a),o=t.minFilter;return t.minFilter===Ea&&(t.minFilter=si),new Hl(1,10,this).update(e,n),t.minFilter=o,n.geometry.dispose(),n.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,i,r);e.setRenderTarget(a)}},qu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Hl(1,10,null),this._boxMesh=new Xt(new Bl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Ar||e.mapping===jr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cc(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Rc(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,a=this._cubeCamera;r.material=i,a.renderTarget=e,a.activeMipmapLevel=t;let n=e.width>>t;e.viewport.set(0,0,n,n),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function As(e,t,i){return new Xl(e,{minFilter:Ea,generateMipmaps:t,type:qi,colorSpace:Aa,depthBuffer:i})}function Da(e,t,i){return new Bt({name:e,uniforms:t,vertexShader:je.cube_vert,fragmentShader:i,side:Qt,blending:ba,depthTest:!1,depthWrite:!1})}function Rc(e){return Da(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Cc(e){return Da(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var av=256,Pc=256,nv=512,sv=class{constructor(e){this._cubeMapGenerator=new qu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,a=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,n=Math.min(Math.max(El(6/a),16),av),o=Math.min(2*n,Pc),s=2/o,l=2/n,h=Math.max(Math.sqrt(Math.max(a*a-l*l/3-s*s/6,0)),.25*l);i!==null&&i.width!==n&&(i.dispose(),i=null),i===null&&(i=As(n,!1,!1),i.texture.minFilter=si);let c=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ov());let p=this._blurMaterial.uniforms;return p.envMap.value=c.texture,p.falloff.value=-.5/(h*h),p.level.value=Math.log2(c.width/o),p.sourceSize.value=o,p.radius.value=n>16?Math.ceil(4*h/s):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Ar||e.mapping===jr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(El(i),Pc),nv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=As(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function ov(){return Da("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var _e={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},Vi={basic:{uniforms:ri([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:ri([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new De(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:ri([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:ri([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:ri([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new De(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:ri([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:ri([_e.points,_e.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:ri([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:ri([_e.common,_e.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:ri([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:ri([_e.sprite,_e.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:ri([_e.common,_e.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:ri([_e.lights,_e.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Vi.physical={uniforms:ri([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var hs={r:0,b:0,g:0},lv=new dt,$u=new ze;$u.set(-1,0,0,0,1,0,0,0,1);function hv(e,t,i,r,a,n){let o=new De(0),s=a===!0?0:1,l,h,c=null,p=0,u=null,g=new WeakMap,_=null;function v(E){let b=E.isScene===!0?E.background:null;if(b&&b.isTexture){let m=b.mapping;(m===Ar||m===jr||m===ds||m===ps)&&E.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=f(E):b=t.get(b)}return b}function f(E){let b=E.background,m=g.get(E);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},g.set(E,m));let y=E.backgroundBlurriness;if(m.texture!==b||m.version!==b.pmremVersion||m.blurriness!==y){let N=b.image;if(!(N&&(b.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;_===null&&(_=new sv(e)),m.renderTarget=_.fromTexture(b,y,m.renderTarget),m.texture!==b&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),b.addEventListener("dispose",m.onTextureDispose),m.texture=b),m.version=b.pmremVersion,m.blurriness=y}return m.renderTarget.texture}function d(E){let b=!1,m=v(E);m===null?U(o,s):m&&m.isColor&&(U(m,1),b=!0);let y=e.xr.getEnvironmentBlendMode();y==="additive"?i.buffers.color.setClear(0,0,0,1,n):y==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,n),(e.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function w(E,b){let m=v(b);m&&m.isCubeTexture?(h===void 0&&(h=new Xt(new Bl(1,1,1),new Bt({name:"BackgroundCubeMaterial",uniforms:Pa(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(y,N,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),h.material.uniforms.envMap.value=m,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(lv.makeRotationFromEuler(b.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply($u),h.material.toneMapped=Qe.getTransfer(m.colorSpace)!==st,(c!==m||p!==m.version||u!==e.toneMapping)&&(h.material.needsUpdate=!0,c=m,p=m.version,u=e.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new Xt(new Na(2,2),new Bt({name:"BackgroundMaterial",uniforms:Pa(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:Xr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Qe.getTransfer(m.colorSpace)!==st,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(c!==m||p!==m.version||u!==e.toneMapping)&&(l.material.needsUpdate=!0,c=m,p=m.version,u=e.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function U(E,b){E.getRGB(hs,Hu(e)),i.buffers.color.setClear(hs.r,hs.g,hs.b,b,n)}function A(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return o},setClearColor:function(E,b=1){o.set(E),s=b,U(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(E){s=E,U(o,s)},render:d,addToRenderList:w,dispose:A}}function cv(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},a=u(null),n=a,o=!1;function s(P,I,F,R,k){let G=!1,D=p(P,R,F,I);n!==D&&(n=D,h(n.object)),G=g(P,R,F,k),G&&_(P,R,F,k),k!==null&&t.update(k,e.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,A(P,I,F,R),k!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return e.createVertexArray()}function h(P){return e.bindVertexArray(P)}function c(P){return e.deleteVertexArray(P)}function p(P,I,F,R){let k=R.wireframe===!0,G=r[I.id];G===void 0&&(G={},r[I.id]=G);let D=P.isInstancedMesh===!0?P.id:0,X=G[D];X===void 0&&(X={},G[D]=X);let W=X[F.id];W===void 0&&(W={},X[F.id]=W);let Y=W[k];return Y===void 0&&(Y=u(l()),W[k]=Y),Y}function u(P){let I=[],F=[],R=[];for(let k=0;k<i;k++)I[k]=0,F[k]=0,R[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:F,attributeDivisors:R,object:P,attributes:{},index:null}}function g(P,I,F,R){let k=n.attributes,G=I.attributes,D=0,X=F.getAttributes();for(let W in X)if(X[W].location>=0){let Y=k[W],oe=G[W];if(oe===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(oe=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(oe=P.instanceColor)),Y===void 0||Y.attribute!==oe||oe&&Y.data!==oe.data)return!0;D++}return n.attributesNum!==D||n.index!==R}function _(P,I,F,R){let k={},G=I.attributes,D=0,X=F.getAttributes();for(let W in X)if(X[W].location>=0){let Y=G[W];Y===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(Y=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(Y=P.instanceColor));let oe={};oe.attribute=Y,Y&&Y.data&&(oe.data=Y.data),k[W]=oe,D++}n.attributes=k,n.attributesNum=D,n.index=R}function v(){let P=n.newAttributes;for(let I=0,F=P.length;I<F;I++)P[I]=0}function f(P){d(P,0)}function d(P,I){let F=n.newAttributes,R=n.enabledAttributes,k=n.attributeDivisors;F[P]=1,R[P]===0&&(e.enableVertexAttribArray(P),R[P]=1),k[P]!==I&&(e.vertexAttribDivisor(P,I),k[P]=I)}function w(){let P=n.newAttributes,I=n.enabledAttributes;for(let F=0,R=I.length;F<R;F++)I[F]!==P[F]&&(e.disableVertexAttribArray(F),I[F]=0)}function U(P,I,F,R,k,G,D){D===!0?e.vertexAttribIPointer(P,I,F,k,G):e.vertexAttribPointer(P,I,F,R,k,G)}function A(P,I,F,R){v();let k=R.attributes,G=F.getAttributes(),D=I.defaultAttributeValues;for(let X in G){let W=G[X];if(W.location>=0){let Y=k[X];if(Y===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(Y=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(Y=P.instanceColor)),Y!==void 0){let oe=Y.normalized,ue=Y.itemSize,Z=t.get(Y);if(Z===void 0)continue;let te=Z.buffer,ce=Z.type,be=Z.bytesPerElement,xe=ce===e.INT||ce===e.UNSIGNED_INT||Y.gpuType===Rl;if(Y.isInterleavedBufferAttribute){let se=Y.data,Be=se.isInterleavedBuffer===!0?se.stride:se.itemSize,qe=Y.offset;if(se.isInstancedInterleavedBuffer||se.isInstancedBufferAttribute){for(let Ce=0;Ce<W.locationSize;Ce++)d(W.location+Ce,se.meshPerAttribute);P.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Ce=0;Ce<W.locationSize;Ce++)f(W.location+Ce);e.bindBuffer(e.ARRAY_BUFFER,te);for(let Ce=0;Ce<W.locationSize;Ce++)U(W.location+Ce,ue/W.locationSize,ce,oe,Be*be,(qe+ue/W.locationSize*Ce)*be,xe)}else{if(Y.isInstancedBufferAttribute){for(let se=0;se<W.locationSize;se++)d(W.location+se,Y.meshPerAttribute);P.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let se=0;se<W.locationSize;se++)f(W.location+se);e.bindBuffer(e.ARRAY_BUFFER,te);for(let se=0;se<W.locationSize;se++)U(W.location+se,ue/W.locationSize,ce,oe,ue*be,ue/W.locationSize*se*be,xe)}}else if(D!==void 0){let oe=D[X];if(oe!==void 0)switch(oe.length){case 2:e.vertexAttrib2fv(W.location,oe);break;case 3:e.vertexAttrib3fv(W.location,oe);break;case 4:e.vertexAttrib4fv(W.location,oe);break;default:e.vertexAttrib1fv(W.location,oe)}}}}w()}function E(){N();for(let P in r){let I=r[P];for(let F in I){let R=I[F];for(let k in R){let G=R[k];for(let D in G)c(G[D].object),delete G[D];delete R[k]}}delete r[P]}}function b(P){if(r[P.id]===void 0)return;let I=r[P.id];for(let F in I){let R=I[F];for(let k in R){let G=R[k];for(let D in G)c(G[D].object),delete G[D];delete R[k]}}delete r[P.id]}function m(P){for(let I in r){let F=r[I];for(let R in F){let k=F[R];if(k[P.id]===void 0)continue;let G=k[P.id];for(let D in G)c(G[D].object),delete G[D];delete k[P.id]}}}function y(P){for(let I in r){let F=r[I],R=P.isInstancedMesh===!0?P.id:0,k=F[R];if(k!==void 0){for(let G in k){let D=k[G];for(let X in D)c(D[X].object),delete D[X];delete k[G]}delete F[R],Object.keys(F).length===0&&delete r[I]}}}function N(){T(),o=!0,n!==a&&(n=a,h(n.object))}function T(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:s,reset:N,resetDefaultState:T,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:y,releaseStatesOfProgram:m,initAttributes:v,enableAttribute:f,disableUnusedAttributes:w}}function uv(e,t,i){let r;function a(l){r=l}function n(l,h){e.drawArrays(r,l,h),i.update(h,r,1)}function o(l,h,c){c!==0&&(e.drawArraysInstanced(r,l,h,c),i.update(h,r,c))}function s(l,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,l,0,h,0,c);let p=0;for(let u=0;u<c;u++)p+=h[u];i.update(p,r,1)}this.setMode=a,this.render=n,this.renderInstances=o,this.renderMultiDraw=s}function dv(e,t,i,r){let a;function n(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function o(m){return!(m!==Wi&&r.convert(m)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(m){let y=m===qi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==_i&&m!==Mi&&!y&&r.convert(m)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=i.precision!==void 0?i.precision:"highp",c=l(h);c!==h&&(Fe("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let p=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.logarithmicDepthBuffer===!0&&p===!1;i.reversedDepthBuffer===!0&&p===!1&&Fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&p===!0&&Fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_TEXTURE_SIZE),f=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),d=e.getParameter(e.MAX_VERTEX_ATTRIBS),w=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),U=e.getParameter(e.MAX_VARYING_VECTORS),A=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),E=e.getParameter(e.MAX_SAMPLES),b=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:s,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:g,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:f,maxAttributes:d,maxVertexUniforms:w,maxVaryings:U,maxFragmentUniforms:A,maxSamples:E,samples:b}}function pv(e){let t=this,i=null,r=0,a=!1,n=!1,o=new Er,s=new ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let g=p.length!==0||u||r!==0||a;return a=u,r=p.length,g},this.beginShadows=function(){n=!0,c(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(p,u){i=c(p,u,0)},this.setState=function(p,u,g){let _=p.clippingPlanes,v=p.clipIntersection,f=p.clipShadows,d=e.get(p);if(!a||_===null||_.length===0||n&&!f)n?c(null):h();else{let w=n?0:r,U=w*4,A=d.clippingState||null;l.value=A,A=c(_,u,U,g);for(let E=0;E!==U;++E)A[E]=i[E];d.clippingState=A,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function h(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function c(p,u,g,_){let v=p!==null?p.length:0,f=null;if(v!==0){if(f=l.value,_!==!0||f===null){let d=g+v*4,w=u.matrixWorldInverse;s.getNormalMatrix(w),(f===null||f.length<d)&&(f=new Float32Array(d));for(let U=0,A=g;U!==v;++U,A+=4)o.copy(p[U]).applyMatrix4(w,s),o.normal.toArray(f,A),f[A+3]=o.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,f}}var Lc=256,fv=3,mv=20,Yu=256,Ku=16,gv=3,vv=new K,_v=new De,Nc=class Ju{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new qu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,r=.1,a=100,n={}){let{size:o=256,position:s=vv}=n,l=this._renderer;this._setSize(o);let h=this._allocateTarget(),c=this._getSourceTarget(!0);i>0&&(c.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,u=l.autoClearColor,g=l.autoClearDepth,_=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(_v));let f=new Hl(r,a,c);return f.position.copy(s),f.update(l,t),l.autoClear=p,l.autoClearColor=u,l.autoClearDepth=g,l.autoClearStencil=_,t.background=v,i>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,i)),this._applyPMREM(h),h}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(Lc,El(t))}_fromTexture(t,i){t.mapping===Ar||t.mapping===jr?this._setSize(t.image.length===0?Lc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let r=i||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(r),r}_allocateTarget(){let t=this._cubeSize,i=As(t,!1,!1),r=Math.log2(t)-fv;for(let a=0;a<=r;a++)i.texture.mipmaps.push({width:t>>a,height:t>>a});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){let i=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==i||t&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=As(i,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Mv(),this._integrationMaterial=xv());let i=this._cubeSize,r=t.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let n=this._integrationMaterial.uniforms;n.envMap.value=this._sourceTarget.texture,n.sourceLod.value=Math.log2(i/Ku);for(let o=0;o<=r;o++){let s=Ju.lodToRoughness(o,r);if(o>r-gv)n.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=s>0?Math.log2(i)+.5*Math.log2(6/(Yu*Math.pow(s,4)))+.5:0;a.roughness.value=s,a.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=Sv());let r=this._blurMaterial,a=r.uniforms,n=this._sourceTarget;a.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,a.envMap.value=n.texture,this._cubeMapGenerator.render(t,0,r),a.envMap.value=t.texture,this._cubeMapGenerator.render(n,0,r)}};function Mv(){return Da("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Yu}u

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
	`)}function xv(){return Da("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ku}},`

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
	`)}function Sv(){return Da("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${mv}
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
	`)}function yv(e){let t=new WeakMap,i=new WeakMap,r=null;function a(u,g=!1){return u==null?null:g?o(u):n(u)}function n(u){if(u&&u.isTexture){let g=u.mapping;if(g===ds||g===ps)if(t.has(u)){let _=t.get(u).texture;return s(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let v=new Xl(_.height);return v.fromEquirectangularTexture(e,u),t.set(u,v),u.addEventListener("dispose",h),s(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let g=u.mapping,_=g===ds||g===ps,v=g===Ar||g===jr;if(_||v){let f=i.get(u),d=f!==void 0?f.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return r===null&&(r=new Nc(e)),f=_?r.fromEquirectangular(u,f):r.fromCubemap(u,f),f.texture.pmremVersion=u.pmremVersion,i.set(u,f),f.texture;if(f!==void 0)return f.texture;{let w=u.image;return _&&w&&w.height>0||v&&w&&l(w)?(r===null&&(r=new Nc(e)),f=_?r.fromEquirectangular(u):r.fromCubemap(u),f.texture.pmremVersion=u.pmremVersion,i.set(u,f),u.addEventListener("dispose",c),f.texture):null}}}return u}function s(u,g){return g===ds?u.mapping=Ar:g===ps&&(u.mapping=jr),u}function l(u){let g=0,_=6;for(let v=0;v<_;v++)u[v]!==void 0&&g++;return g===_}function h(u){let g=u.target;g.removeEventListener("dispose",h);let _=t.get(g);_!==void 0&&(t.delete(g),_.dispose())}function c(u){let g=u.target;g.removeEventListener("dispose",c);let _=i.get(g);_!==void 0&&(i.delete(g),_.dispose())}function p(){t=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:a,dispose:p}}function bv(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let a=e.getExtension(r);return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&hr("WebGLRenderer: "+r+" extension not supported."),a}}}function Tv(e,t,i,r){let a={},n=new WeakMap,o=new FinalizationRegistry(_=>delete a[_]);function s(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let f in _.attributes)t.remove(_.attributes[f]);_.removeEventListener("dispose",s),delete a[_.id],o.unregister(_);let v=n.get(_);v&&(t.remove(v),n.delete(_)),r.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,i.memory.geometries--}function h(_,v){return a[v.id]!==void 0||(v.addEventListener("dispose",s),a[v.id]=new WeakRef(v),o.register(v,v.id,v),i.memory.geometries++),v}function c(_){let v=_.attributes;for(let f in v)t.update(v[f],e.ARRAY_BUFFER)}function p(_){let v=_.index,f=_.attributes.position,d=0;if(f===void 0)return;let w=v!==null?v.count:f.count-1,U=f.count>=65535?Cu:Ru,A=new U(Math.ceil(w/3)*6,1),E=A.array;if(v!==null){let m=v.array;d=v.version;for(let y=0,N=0;y<w;y+=3){let T=m[y+0],P=m[y+1],I=m[y+2];E[N++]=T,E[N++]=P,E[N++]=P,E[N++]=I,E[N++]=I,E[N++]=T}}else{d=f.version;for(let m=0,y=0;m<w;m+=3){let N=m+0,T=m+1,P=m+2;E[y++]=N,E[y++]=T,E[y++]=T,E[y++]=P,E[y++]=P,E[y++]=N}}A.version=d;let b=n.get(_);b&&t.remove(b),n.set(_,A)}function u(_){let v=n.get(_);if(v){let f=_.index;f!==null&&v.version<f.version&&p(_)}else p(_);return n.get(_)}function g(){for(let _ in a){let v=a[_].deref();v!==void 0&&l(v)}}return{get:h,update:c,getWireframeAttribute:u,dispose:g}}function Ev(e,t,i){let r;function a(p){r=p}let n,o;function s(p){n=p.type,o=p.bytesPerElement}function l(p,u){e.drawElements(r,u,n,p*o),i.update(u,r,1)}function h(p,u,g){g!==0&&(e.drawElementsInstanced(r,u,n,p*o,g),i.update(u,r,g))}function c(p,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,u,0,n,p,0,g);let _=0;for(let v=0;v<g;v++)_+=u[v];i.update(_,r,1)}this.setMode=a,this.setIndex=s,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function wv(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(n,o,s){switch(i.calls++,o){case e.TRIANGLES:i.triangles+=s*(n/3);break;case e.LINES:i.lines+=s*(n/2);break;case e.LINE_STRIP:i.lines+=s*(n-1);break;case e.LINE_LOOP:i.lines+=s*n;break;case e.POINTS:i.points+=s*n;break;default:ke("WebGLInfo: Unknown draw mode:",o);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:a,update:r}}function Av(e,t,i){let r=new WeakMap,a=new bt;function n(o,s,l){let h=o.morphTargetInfluences,c=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,p=c!==void 0?c.length:0,u=r.get(s);if(u===void 0||u.count!==p){let g=function(){y.dispose(),r.delete(s),s.removeEventListener("dispose",g)};u!==void 0&&u.texture.dispose();let _=s.morphAttributes.position!==void 0,v=s.morphAttributes.normal!==void 0,f=s.morphAttributes.color!==void 0,d=s.morphAttributes.position||[],w=s.morphAttributes.normal||[],U=s.morphAttributes.color||[],A=0;_===!0&&(A=1),v===!0&&(A=2),f===!0&&(A=3);let E=s.attributes.position.count*A,b=1;E>t.maxTextureSize&&(b=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let m=new Float32Array(E*b*4*p),y=new Su(m,E,b,p);y.type=Mi,y.needsUpdate=!0;let N=A*4;for(let T=0;T<p;T++){let P=d[T],I=w[T],F=U[T],R=E*b*4*T;for(let k=0;k<P.count;k++){let G=k*N;_===!0&&(a.fromBufferAttribute(P,k),m[R+G+0]=a.x,m[R+G+1]=a.y,m[R+G+2]=a.z,m[R+G+3]=0),v===!0&&(a.fromBufferAttribute(I,k),m[R+G+4]=a.x,m[R+G+5]=a.y,m[R+G+6]=a.z,m[R+G+7]=0),f===!0&&(a.fromBufferAttribute(F,k),m[R+G+8]=a.x,m[R+G+9]=a.y,m[R+G+10]=a.z,m[R+G+11]=F.itemSize===4?a.w:1)}}u={count:p,texture:y,size:new et(E,b)},r.set(s,u),s.addEventListener("dispose",g)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",o.morphTexture,i);else{let g=0;for(let v=0;v<h.length;v++)g+=h[v];let _=s.morphTargetsRelative?1:1-g;l.getUniforms().setValue(e,"morphTargetBaseInfluence",_),l.getUniforms().setValue(e,"morphTargetInfluences",h)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,i),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:n}}function Rv(e,t,i,r,a){let n=new WeakMap;function o(h){let c=a.render.frame,p=h.geometry,u=t.get(h,p);if(n.get(u)!==c&&(t.update(u),n.set(u,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),n.get(h)!==c&&(i.update(h.instanceMatrix,e.ARRAY_BUFFER),h.instanceColor!==null&&i.update(h.instanceColor,e.ARRAY_BUFFER),n.set(h,c))),h.isSkinnedMesh){let g=h.skeleton;n.get(g)!==c&&(g.update(),n.set(g,c))}return u}function s(){n=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),r.releaseStatesOfObject(c),i.remove(c.instanceMatrix),c.instanceColor!==null&&i.remove(c.instanceColor)}return{update:o,dispose:s}}var Cv={[Qc]:"LINEAR_TONE_MAPPING",[eu]:"REINHARD_TONE_MAPPING",[tu]:"CINEON_TONE_MAPPING",[iu]:"ACES_FILMIC_TONE_MAPPING",[au]:"AGX_TONE_MAPPING",[nu]:"NEUTRAL_TONE_MAPPING",[ru]:"CUSTOM_TONE_MAPPING"};function Pv(e,t,i,r,a,n){let o=new Xi(t,i,{type:e,depthBuffer:a,stencilBuffer:n,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,l=null,h=null,c=new Si;c.setAttribute("position",new Tt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Tt([0,2,0,0,2,0],2));let p=new Yf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Xt(c,p),g=new um(-1,1,1,-1,0,1),_=null,v=null,f=!1,d,w=null,U=[],A=!1,E=performance.now();this.setSize=function(b,m){o.setSize(b,m),s!==null&&s.setSize(b,m),l!==null&&l.setSize(b,m);for(let y=0;y<U.length;y++){let N=U[y];N.setSize&&N.setSize(b,m)}},this.setEffects=function(b){U=b,A=U.length>0&&U[0].isRenderPass===!0;let m=o.width,y=o.height;U.length>0&&s===null&&(s=new Xi(m,y,{type:qi,depthBuffer:!1,stencilBuffer:!1}),l=new Xi(m,y,{type:qi,depthBuffer:!1,stencilBuffer:!1}));let N=a===!0&&U.some(T=>T.needsDepthTexture===!0);N!==(o.depthTexture!==null)&&(N===!0&&h===null&&(h=new Ca(m,y),n===!0&&(h.format=or,h.type=wa)),o.dispose(),o.depthTexture=N?h:null,o.resolveDepthBuffer=N,o.storeMultisampledDepthBuffer=N);for(let T=0;T<U.length;T++){let P=U[T];P.setSize&&P.setSize(m,y),N&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(h)}},this.begin=function(b,m){if(f||b.toneMapping===cr&&U.length===0)return!1;if(w=m,m!==null){let y=m.width,N=m.height;(o.width!==y||o.height!==N)&&this.setSize(y,N)}return A===!1&&b.setRenderTarget(o),d=b.toneMapping,b.toneMapping=cr,!0},this.hasRenderPass=function(){return A},this.end=function(b){b.toneMapping=d,f=!0;let m=performance.now(),y=(m-E)/1e3;E=m;let N=o,T=s;for(let P=0;P<U.length;P++){let I=U[P];I.enabled!==!1&&(I.render(b,T,N,y),I.needsSwap!==!1&&(N=T,T=T===s?l:s))}if(_!==b.outputColorSpace||v!==b.toneMapping){_=b.outputColorSpace,v=b.toneMapping,p.defines={},Qe.getTransfer(_)===st&&(p.defines.SRGB_TRANSFER="");let P=Cv[v];P&&(p.defines[P]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=N.texture,b.setRenderTarget(w),b.render(u,g),w=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),c.dispose(),p.dispose()}}var Zu=new Ui,Qu=new Ca(1,1),ed=new Ou(1),td=new Su,id=new Tf,rd=new Iu,Dc=[],Uc=[],Ic=new Float32Array(16),Oc=new Float32Array(9),kc=new Float32Array(4);function Ua(e,t,i){let r=e[0];if(r<=0||r>0)return e;let a=t*i,n=Dc[a];if(n===void 0&&(n=new Float32Array(a),Dc[a]=n),t!==0){r.toArray(n,0);for(let o=1,s=0;o!==t;++o)s+=i,e[o].toArray(n,s)}return n}function Dt(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function Ut(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function Rs(e,t){let i=Uc[t];i===void 0&&(i=new Int32Array(t),Uc[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function Lv(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function Nv(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Dt(i,t))return;e.uniform2fv(this.addr,t),Ut(i,t)}}function Dv(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(Dt(i,t))return;e.uniform3fv(this.addr,t),Ut(i,t)}}function Uv(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Dt(i,t))return;e.uniform4fv(this.addr,t),Ut(i,t)}}function Iv(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Dt(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ut(i,t)}else{if(Dt(i,r))return;kc.set(r),e.uniformMatrix2fv(this.addr,!1,kc),Ut(i,r)}}function Ov(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Dt(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ut(i,t)}else{if(Dt(i,r))return;Oc.set(r),e.uniformMatrix3fv(this.addr,!1,Oc),Ut(i,r)}}function kv(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Dt(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ut(i,t)}else{if(Dt(i,r))return;Ic.set(r),e.uniformMatrix4fv(this.addr,!1,Ic),Ut(i,r)}}function Fv(e,t){let i=this.cache;t=Number(t),i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function Bv(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Dt(i,t))return;e.uniform2iv(this.addr,t),Ut(i,t)}}function zv(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Dt(i,t))return;e.uniform3iv(this.addr,t),Ut(i,t)}}function Gv(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Dt(i,t))return;e.uniform4iv(this.addr,t),Ut(i,t)}}function Hv(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function Vv(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Dt(i,t))return;e.uniform2uiv(this.addr,t),Ut(i,t)}}function Wv(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Dt(i,t))return;e.uniform3uiv(this.addr,t),Ut(i,t)}}function Xv(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Dt(i,t))return;e.uniform4uiv(this.addr,t),Ut(i,t)}}function Cs(e){return e.version===0&&(e.compareFunction=mu,e.needsUpdate=!0),e}function jv(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_2D_SHADOW?n=Cs(Qu):n=Zu,i.setTexture2D(t||n,a)}function qv(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||id,a)}function $v(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_CUBE_SHADOW?n=Cs(ed):n=rd,i.setTextureCube(t||n,a)}function Yv(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||td,a)}function Kv(e){switch(e){case 5126:return Lv;case 35664:return Nv;case 35665:return Dv;case 35666:return Uv;case 35674:return Iv;case 35675:return Ov;case 35676:return kv;case 5124:case 35670:return Fv;case 35667:case 35671:return Bv;case 35668:case 35672:return zv;case 35669:case 35673:return Gv;case 5125:return Hv;case 36294:return Vv;case 36295:return Wv;case 36296:return Xv;case 35678:case 36198:case 36298:case 36306:case 35682:return jv;case 35679:case 36299:case 36307:return qv;case 35680:case 36300:case 36308:case 36293:return $v;case 36289:case 36303:case 36311:case 36292:return Yv}}function Jv(e,t){e.uniform1fv(this.addr,t)}function Zv(e,t){let i=Ua(t,this.size,2);e.uniform2fv(this.addr,i)}function Qv(e,t){let i=Ua(t,this.size,3);e.uniform3fv(this.addr,i)}function e_(e,t){let i=Ua(t,this.size,4);e.uniform4fv(this.addr,i)}function t_(e,t){let i=Ua(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function i_(e,t){let i=Ua(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function r_(e,t){let i=Ua(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function a_(e,t){e.uniform1iv(this.addr,t)}function n_(e,t){e.uniform2iv(this.addr,t)}function s_(e,t){e.uniform3iv(this.addr,t)}function o_(e,t){e.uniform4iv(this.addr,t)}function l_(e,t){e.uniform1uiv(this.addr,t)}function h_(e,t){e.uniform2uiv(this.addr,t)}function c_(e,t){e.uniform3uiv(this.addr,t)}function u_(e,t){e.uniform4uiv(this.addr,t)}function d_(e,t,i){let r=this.cache,a=t.length,n=Rs(i,a);Dt(r,n)||(e.uniform1iv(this.addr,n),Ut(r,n));let o;this.type===e.SAMPLER_2D_SHADOW?o=Cs(Qu):o=Zu;for(let s=0;s!==a;++s)i.setTexture2D(t[s]||o,n[s])}function p_(e,t,i){let r=this.cache,a=t.length,n=Rs(i,a);Dt(r,n)||(e.uniform1iv(this.addr,n),Ut(r,n));for(let o=0;o!==a;++o)i.setTexture3D(t[o]||id,n[o])}function f_(e,t,i){let r=this.cache,a=t.length,n=Rs(i,a);Dt(r,n)||(e.uniform1iv(this.addr,n),Ut(r,n));let o;this.type===e.SAMPLER_CUBE_SHADOW?o=Cs(ed):o=rd;for(let s=0;s!==a;++s)i.setTextureCube(t[s]||o,n[s])}function m_(e,t,i){let r=this.cache,a=t.length,n=Rs(i,a);Dt(r,n)||(e.uniform1iv(this.addr,n),Ut(r,n));for(let o=0;o!==a;++o)i.setTexture2DArray(t[o]||td,n[o])}function g_(e){switch(e){case 5126:return Jv;case 35664:return Zv;case 35665:return Qv;case 35666:return e_;case 35674:return t_;case 35675:return i_;case 35676:return r_;case 5124:case 35670:return a_;case 35667:case 35671:return n_;case 35668:case 35672:return s_;case 35669:case 35673:return o_;case 5125:return l_;case 36294:return h_;case 36295:return c_;case 36296:return u_;case 35678:case 36198:case 36298:case 36306:case 35682:return d_;case 35679:case 36299:case 36307:return p_;case 35680:case 36300:case 36308:case 36293:return f_;case 36289:case 36303:case 36311:case 36292:return m_}}var v_=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Kv(t.type)}},__=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=g_(t.type)}},M_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,n=r.length;a!==n;++a){let o=r[a];o.setValue(e,t[o.id],i)}}},Oo=/(\w+)(\])?(\[|\.)?/g;function Fc(e,t){e.seq.push(t),e.map[t.id]=t}function x_(e,t,i){let r=e.name,a=r.length;for(Oo.lastIndex=0;;){let n=Oo.exec(r),o=Oo.lastIndex,s=n[1],l=n[2]==="]",h=n[3];if(l&&(s=s|0),h===void 0||h==="["&&o+2===a){Fc(i,h===void 0?new v_(s,e,t):new __(s,e,t));break}else{let c=i.map[s];c===void 0&&(c=new M_(s),Fc(i,c)),i=c}}}var Ms=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let o=e.getActiveUniform(t,n),s=e.getUniformLocation(t,o.name);x_(o,s,this)}let r=[],a=[];for(let n of this.seq)n.type===e.SAMPLER_2D_SHADOW||n.type===e.SAMPLER_CUBE_SHADOW||n.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(n):a.push(n);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,n=t.length;a!==n;++a){let o=t[a],s=i[o.id];s.needsUpdate!==!1&&o.setValue(e,s.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let n=e[r];n.id in t&&i.push(n)}return i}};function Bc(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}var S_=37297,y_=0;function b_(e,t){let i=e.split(`
`),r=[],a=Math.max(t-6,0),n=Math.min(t+6,i.length);for(let o=a;o<n;o++){let s=o+1;r.push(`${s===t?">":" "} ${s}: ${i[o]}`)}return r.join(`
`)}var zc=new ze;function T_(e){Qe._getMatrix(zc,Qe.workingColorSpace,e);let t=`mat3( ${zc.elements.map(i=>i.toFixed(4))} )`;switch(Qe.getTransfer(e)){case bs:return[t,"LinearTransferOETF"];case st:return[t,"sRGBTransferOETF"];default:return Fe("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Gc(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(r&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let o=parseInt(n[1]);return i.toUpperCase()+`

`+a+`

`+b_(e.getShaderSource(t),o)}else return a}function E_(e,t){let i=T_(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var w_={[Qc]:"Linear",[eu]:"Reinhard",[tu]:"Cineon",[iu]:"ACESFilmic",[au]:"AgX",[nu]:"Neutral",[ru]:"Custom"};function A_(e,t){let i=w_[t];return i===void 0?(Fe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var cs=new K;function R_(){Qe.getLuminanceCoefficients(cs);let e=cs.x.toFixed(4),t=cs.y.toFixed(4),i=cs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function C_(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(en).join(`
`)}function P_(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function L_(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let n=e.getActiveAttrib(t,a),o=n.name,s=1;n.type===e.FLOAT_MAT2&&(s=2),n.type===e.FLOAT_MAT3&&(s=3),n.type===e.FLOAT_MAT4&&(s=4),i[o]={type:n.type,location:e.getAttribLocation(t,o),locationSize:s}}return i}function en(e){return e!==""}function Hc(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Vc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var N_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Al(e){return e.replace(N_,D_)}function D_(e,t){let i=je[t];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Al(i)}var U_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wc(e){return e.replace(U_,I_)}function I_(e,t,i,r){let a="";for(let n=parseInt(t);n<parseInt(i);n++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function Xc(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var O_={[us]:"SHADOWMAP_TYPE_PCF",[Qa]:"SHADOWMAP_TYPE_VSM"};function k_(e){return O_[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var F_={[jr]:"ENVMAP_MODE_REFRACTION"};function B_(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":F_[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var z_={[Zc]:"ENVMAP_BLENDING_MULTIPLY",[Jp]:"ENVMAP_BLENDING_MIX",[Zp]:"ENVMAP_BLENDING_ADD"};function G_(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":z_[e.combine]||"ENVMAP_BLENDING_NONE"}function H_(e,t,i,r){let a=e.getContext(),n=i.defines,o=i.vertexShader,s=i.fragmentShader,l=k_(i),h=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=B_(i),p=G_(i),u=C_(i),g=P_(n),_=a.createProgram(),v,f,d=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(v=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g].filter(en).join(`
`),v.length>0&&(v+=`
`),f=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g].filter(en).join(`
`),f.length>0&&(f+=`
`)):(v=[Xc(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(en).join(`
`),f=[Xc(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.envMap?"#define "+c:"",i.envMap?"#define "+p:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==cr?"#define TONE_MAPPING":"",i.toneMapping!==cr?je.tonemapping_pars_fragment:"",i.toneMapping!==cr?A_("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,E_("linearToOutputTexel",i.outputColorSpace),R_(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(en).join(`
`)),o=Al(o),o=Hc(o,i),o=Vc(o,i),s=Al(s),s=Hc(s,i),s=Vc(s,i),o=Wc(o),s=Wc(s),i.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,f=["#define varying in",i.glslVersion===Yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let w=d+v+o,U=d+f+s,A=Bc(a,a.VERTEX_SHADER,w),E=Bc(a,a.FRAGMENT_SHADER,U);a.attachShader(_,A),a.attachShader(_,E),i.index0AttributeName!==void 0?a.bindAttribLocation(_,0,i.index0AttributeName):i.hasPositionAttribute===!0&&a.bindAttribLocation(_,0,"position"),a.linkProgram(_);function b(T){if(e.debug.checkShaderErrors){let P=a.getProgramInfoLog(_)||"",I=a.getShaderInfoLog(A)||"",F=a.getShaderInfoLog(E)||"",R=P.trim(),k=I.trim(),G=F.trim(),D=!0,X=!0;if(a.getProgramParameter(_,a.LINK_STATUS)===!1)if(D=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,_,A,E);else{let W=Gc(a,A,"vertex"),Y=Gc(a,E,"fragment");ke("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(_,a.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+R+`
`+W+`
`+Y)}else R!==""?Fe("WebGLProgram: Program Info Log:",R):(k===""||G==="")&&(X=!1);X&&(T.diagnostics={runnable:D,programLog:R,vertexShader:{log:k,prefix:v},fragmentShader:{log:G,prefix:f}})}a.deleteShader(A),a.deleteShader(E),m=new Ms(a,_),y=L_(a,_)}let m;this.getUniforms=function(){return m===void 0&&b(this),m};let y;this.getAttributes=function(){return y===void 0&&b(this),y};let N=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=a.getProgramParameter(_,S_)),N},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(_),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=y_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=E,this}var V_=0,W_=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new X_(e),t.set(e,i)),i}},X_=class{constructor(e){this.id=V_++,this.code=e,this.usedTimes=0}};function j_(e){return e===qr||e===xs||e===Ss}function q_(e,t,i,r,a,n){let o=new Eu,s=new W_,l=new Set,h=[],c=new Map,p=r.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){return l.add(m),m===0?"uv":`uv${m}`}function _(m,y,N,T,P,I){let F=T.fog,R=P.geometry,k=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?T.environment:null,G=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,D=t.get(m.envMap||k,G),X=u[m.type],W=r.precision;m.precision!==null&&(W=r.getMaxPrecision(m.precision),W!==m.precision&&Fe("WebGLProgram.getParameters:",m.precision,"not supported, using",W,"instead."));let Y=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,oe=Y!==void 0?Y.length:0,ue=0;R.morphAttributes.position!==void 0&&(ue=1),R.morphAttributes.normal!==void 0&&(ue=2),R.morphAttributes.color!==void 0&&(ue=3);let Z,te,ce,be;if(X){let ye=Vi[X];Z=ye.vertexShader,te=ye.fragmentShader}else{Z=m.vertexShader,te=m.fragmentShader;let ye=s.getVertexShaderStage(m),tt=s.getFragmentShaderStage(m);s.update(m,ye,tt),ce=ye.id,be=tt.id}let xe=e.getRenderTarget(),se=e.state.buffers.depth.getReversed(),Be=P.isInstancedMesh===!0,qe=P.isBatchedMesh===!0,Ce=!!m.map,nt=!!m.matcap,qt=!!D,Rt=qt&&D.isPMREMTexture===!0,Ct=!!m.aoMap,Gt=!!m.lightMap,Ti=!!m.bumpMap&&m.wireframe===!1,Et=!!m.normalMap,Ht=!!m.displacementMap,hi=!!m.emissiveMap,ti=!!m.metalnessMap,Ei=!!m.roughnessMap,V=m.anisotropy>0,wi=m.clearcoat>0,lt=m.diffuseRoughness>0,It=m.dispersion>0,de=m.retroreflectivity>0,pt=m.iridescence>0,Ue=m.sheen>0,He=m.transmission>0,$t=V&&!!m.anisotropyMap,L=wi&&!!m.clearcoatMap,M=wi&&!!m.clearcoatNormalMap,q=wi&&!!m.clearcoatRoughnessMap,re=lt&&!!m.diffuseRoughnessMap,Q=pt&&!!m.iridescenceMap,fe=pt&&!!m.iridescenceThicknessMap,pe=Ue&&!!m.sheenColorMap,z=Ue&&!!m.sheenRoughnessMap,ae=!!m.specularMap,Se=!!m.specularColorMap,Pe=!!m.specularIntensityMap,O=He&&!!m.transmissionMap,ne=He&&!!m.thicknessMap,ee=!!m.gradientMap,he=!!m.alphaMap,Te=m.alphaTest>0,Me=!!m.alphaHash,ie=!!m.extensions,Le=cr;m.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(Le=e.toneMapping);let $e=Rt?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,Ne={shaderID:X,shaderType:m.type,shaderName:m.name,vertexShader:Z,fragmentShader:te,defines:m.defines,customVertexShaderID:ce,customFragmentShaderID:be,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:W,batching:qe,batchingColor:qe&&P._colorsTexture!==null,instancing:Be,instancingColor:Be&&P.instanceColor!==null,instancingMorph:Be&&P.morphTexture!==null,outputColorSpace:xe===null?e.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:Qe.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Ce,matcap:nt,envMap:qt,envMapMode:qt&&D.mapping,envMapPMREM:Rt,envMapMaxLod:Rt?$e.length-1:null,envMapSize:Rt?$e[0].width:null,aoMap:Ct,lightMap:Gt,bumpMap:Ti,normalMap:Et,displacementMap:Ht,emissiveMap:hi,normalMapObjectSpace:Et&&m.normalMapType===tf,normalMapTangentSpace:Et&&m.normalMapType===$h,packedNormalMap:Et&&m.normalMapType===$h&&j_(m.normalMap.format),metalnessMap:ti,roughnessMap:Ei,anisotropy:V,anisotropyMap:$t,clearcoat:wi,clearcoatMap:L,clearcoatNormalMap:M,clearcoatRoughnessMap:q,diffuseRoughness:lt,diffuseRoughnessMap:re,dispersion:It,retroreflection:de,iridescence:pt,iridescenceMap:Q,iridescenceThicknessMap:fe,sheen:Ue,sheenColorMap:pe,sheenRoughnessMap:z,specularMap:ae,specularColorMap:Se,specularIntensityMap:Pe,transmission:He,transmissionMap:O,thicknessMap:ne,gradientMap:ee,opaque:m.transparent===!1&&m.blending===tn&&m.alphaToCoverage===!1,alphaMap:he,alphaTest:Te,alphaHash:Me,combine:m.combine,mapUv:Ce&&g(m.map.channel),aoMapUv:Ct&&g(m.aoMap.channel),lightMapUv:Gt&&g(m.lightMap.channel),bumpMapUv:Ti&&g(m.bumpMap.channel),normalMapUv:Et&&g(m.normalMap.channel),displacementMapUv:Ht&&g(m.displacementMap.channel),emissiveMapUv:hi&&g(m.emissiveMap.channel),metalnessMapUv:ti&&g(m.metalnessMap.channel),roughnessMapUv:Ei&&g(m.roughnessMap.channel),anisotropyMapUv:$t&&g(m.anisotropyMap.channel),clearcoatMapUv:L&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:M&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&g(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&g(m.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:z&&g(m.sheenRoughnessMap.channel),specularMapUv:ae&&g(m.specularMap.channel),specularColorMapUv:Se&&g(m.specularColorMap.channel),specularIntensityMapUv:Pe&&g(m.specularIntensityMap.channel),transmissionMapUv:O&&g(m.transmissionMap.channel),thicknessMapUv:ne&&g(m.thicknessMap.channel),alphaMapUv:he&&g(m.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(Et||V),vertexNormals:!!R.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!R.attributes.uv&&(Ce||he),fog:!!F,useFog:m.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||R.attributes.normal===void 0&&Et===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:se,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:ue,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(ye=>ye.texture!==null).length,numClippingPlanes:n.numPlanes,numClipIntersection:n.numIntersection,dithering:m.dithering,shadowMapEnabled:e.shadowMap.enabled&&N.length>0,shadowMapType:e.shadowMap.type,toneMapping:Le,decodeVideoTexture:Ce&&m.map.isVideoTexture===!0&&Qe.getTransfer(m.map.colorSpace)===st,decodeVideoTextureEmissive:hi&&m.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(m.emissiveMap.colorSpace)===st,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===pi,flipSided:m.side===Qt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:ie&&m.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&m.extensions.multiDraw===!0||qe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Ne.vertexUv1s=l.has(1),Ne.vertexUv2s=l.has(2),Ne.vertexUv3s=l.has(3),l.clear(),Ne}function v(m){let y=[];if(m.shaderID?y.push(m.shaderID):(y.push(m.customVertexShaderID),y.push(m.customFragmentShaderID)),m.defines!==void 0)for(let N in m.defines)y.push(N),y.push(m.defines[N]);return m.isRawShaderMaterial===!1&&(f(y,m),d(y,m)),y.push(m.customProgramCacheKey),y.join()}function f(m,y){m.push(y.precision),m.push(y.outputColorSpace),m.push(y.envMapMode),m.push(y.envMapPMREM),m.push(y.envMapMaxLod),m.push(y.envMapSize),m.push(y.mapUv),m.push(y.alphaMapUv),m.push(y.lightMapUv),m.push(y.aoMapUv),m.push(y.bumpMapUv),m.push(y.normalMapUv),m.push(y.displacementMapUv),m.push(y.emissiveMapUv),m.push(y.metalnessMapUv),m.push(y.roughnessMapUv),m.push(y.anisotropyMapUv),m.push(y.clearcoatMapUv),m.push(y.clearcoatNormalMapUv),m.push(y.clearcoatRoughnessMapUv),m.push(y.diffuseRoughnessMapUv),m.push(y.iridescenceMapUv),m.push(y.iridescenceThicknessMapUv),m.push(y.sheenColorMapUv),m.push(y.sheenRoughnessMapUv),m.push(y.specularMapUv),m.push(y.specularColorMapUv),m.push(y.specularIntensityMapUv),m.push(y.transmissionMapUv),m.push(y.thicknessMapUv),m.push(y.combine),m.push(y.fogExp2),m.push(y.sizeAttenuation),m.push(y.morphTargetsCount),m.push(y.numSunLights),m.push(y.numDirLights),m.push(y.numPointLights),m.push(y.numSpotLights),m.push(y.numSpotLightMaps),m.push(y.numHemiLights),m.push(y.numRectAreaLights),m.push(y.numSunLightShadows),m.push(y.numDirLightShadows),m.push(y.numPointLightShadows),m.push(y.numSpotLightShadows),m.push(y.numSpotLightShadowsWithMaps),m.push(y.numLightProbeGrids),m.push(y.shadowMapType),m.push(y.toneMapping),m.push(y.numClippingPlanes),m.push(y.numClipIntersection),m.push(y.depthPacking)}function d(m,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function w(m){let y=u[m.type],N;if(y){let T=Vi[y];N=jf.clone(T.uniforms)}else N=m.uniforms;return N}function U(m,y){let N=c.get(y);return N!==void 0?++N.usedTimes:(N=new H_(e,y,m,a),h.push(N),c.set(y,N)),N}function A(m){if(--m.usedTimes===0){let y=h.indexOf(m);h[y]=h[h.length-1],h.pop(),c.delete(m.cacheKey),m.destroy()}}function E(m){s.remove(m)}function b(){s.dispose()}return{getParameters:_,getProgramCacheKey:v,getUniforms:w,acquireProgram:U,releaseProgram:A,releaseShaderCache:E,programs:h,dispose:b}}function $_(){let e=new WeakMap;function t(o){return e.has(o)}function i(o){let s=e.get(o);return s===void 0&&(s={},e.set(o,s)),s}function r(o){e.delete(o)}function a(o,s,l){e.get(o)[s]=l}function n(){e=new WeakMap}return{has:t,get:i,remove:r,update:a,dispose:n}}function Y_(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function jc(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function qc(){let e=[],t=0,i=[],r=[],a=[];function n(){t=0,i.length=0,r.length=0,a.length=0}function o(u){let g=0;return u.isInstancedMesh&&(g+=2),u.isSkinnedMesh&&(g+=1),g}function s(u,g,_,v,f,d){let w=e[t];return w===void 0?(w={id:u.id,object:u,geometry:g,material:_,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:f,group:d},e[t]=w):(w.id=u.id,w.object=u,w.geometry=g,w.material=_,w.materialVariant=o(u),w.groupOrder=v,w.renderOrder=u.renderOrder,w.z=f,w.group=d),t++,w}function l(u,g,_,v,f,d,w){w.reversedDepth===!0&&(f=-f);let U=s(u,g,_,v,f,d);_.transmission>0?r.push(U):_.transparent===!0?a.push(U):i.push(U)}function h(u,g,_,v,f,d){let w=s(u,g,_,v,f,d);_.transmission>0?r.unshift(w):_.transparent===!0?a.unshift(w):i.unshift(w)}function c(u,g){i.length>1&&i.sort(u||Y_),r.length>1&&r.sort(g||jc),a.length>1&&a.sort(g||jc)}function p(){for(let u=t,g=e.length;u<g;u++){let _=e[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:i,transmissive:r,transparent:a,init:n,push:l,unshift:h,finish:p,sort:c}}function K_(){let e=new WeakMap;function t(r,a){let n=e.get(r),o;return n===void 0?(o=new qc,e.set(r,[o])):a>=n.length?(o=new qc,n.push(o)):o=n[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}function J_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new K,color:new De};break;case"SpotLight":i={position:new K,direction:new K,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new K,color:new De,distance:0,decay:0};break;case"HemisphereLight":i={direction:new K,skyColor:new De,groundColor:new De};break;case"RectAreaLight":i={color:new De,position:new K,halfWidth:new K,halfHeight:new K};break}return e[t.id]=i,i}}}function Z_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}var Q_=0;function e1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function t1(e){let t=new J_,i=Z_(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},a=new K,n=new dt,o=new dt;function s(h){let c=0,p=0,u=0,g=0,_=0,v=0,f=0,d=0,w=0,U=0,A=0,E=0,b=0,m=0,y=0,N=0;h.sort(e1);for(let P=0,I=h.length;P<I;P++){let F=h[P],R=F.color,k=F.intensity,G=F.distance,D=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===qr?D=F.shadow.map.texture:D=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)c+=R.r*k,p+=R.g*k,u+=R.b*k;else if(F.isSunLight){let X=t.get(F);if(X.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let W=F.shadow,Y=i.get(F);Y.shadowIntensity=W.intensity,Y.shadowBias=W.bias,Y.shadowNormalBias=W.normalBias,Y.shadowRadius=W.radius,Y.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),r.sunShadow[_]=Y,r.sunShadowMap[_]=D;let oe=W.getViewportCount();for(let ue=0;ue<oe;ue++)r.sunShadowMatrix[v+ue]=W.getMatrix(ue),r.sunShadowCascade[v+ue]=W._cascadeData[ue];v+=oe,_++}r.sun[g]=X,g++}else if(F.isDirectionalLight){let X=t.get(F);if(X.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let W=F.shadow,Y=i.get(F);Y.shadowIntensity=W.intensity,Y.shadowBias=W.bias,Y.shadowNormalBias=W.normalBias,Y.shadowRadius=W.radius,Y.shadowMapSize=W.mapSize,r.directionalShadow[f]=Y,r.directionalShadowMap[f]=D,r.directionalShadowMatrix[f]=F.shadow.matrix,E++}r.directional[f]=X,f++}else if(F.isSpotLight){let X=t.get(F);X.position.setFromMatrixPosition(F.matrixWorld),X.color.copy(R).multiplyScalar(k),X.distance=G,X.coneCos=Math.cos(F.angle),X.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),X.decay=F.decay,r.spot[w]=X;let W=F.shadow;if(F.map&&(r.spotLightMap[y]=F.map,y++,W.updateMatrices(F),F.castShadow&&N++),r.spotLightMatrix[w]=W.matrix,F.castShadow){let Y=i.get(F);Y.shadowIntensity=W.intensity,Y.shadowBias=W.bias,Y.shadowNormalBias=W.normalBias,Y.shadowRadius=W.radius,Y.shadowMapSize=W.mapSize,r.spotShadow[w]=Y,r.spotShadowMap[w]=D,m++}w++}else if(F.isRectAreaLight){let X=t.get(F);X.color.copy(R).multiplyScalar(k),X.halfWidth.set(F.width*.5,0,0),X.halfHeight.set(0,F.height*.5,0),r.rectArea[U]=X,U++}else if(F.isPointLight){let X=t.get(F);if(X.color.copy(F.color).multiplyScalar(F.intensity),X.distance=F.distance,X.decay=F.decay,F.castShadow){let W=F.shadow,Y=i.get(F);Y.shadowIntensity=W.intensity,Y.shadowBias=W.bias,Y.shadowNormalBias=W.normalBias,Y.shadowRadius=W.radius,Y.shadowMapSize=W.mapSize,Y.shadowCameraNear=W.camera.near,Y.shadowCameraFar=W.camera.far,r.pointShadow[d]=Y,r.pointShadowMap[d]=D,r.pointShadowMatrix[d]=F.shadow.matrix,b++}r.point[d]=X,d++}else if(F.isHemisphereLight){let X=t.get(F);X.skyColor.copy(F.color).multiplyScalar(k),X.groundColor.copy(F.groundColor).multiplyScalar(k),r.hemi[A]=X,A++}}U>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=_e.LTC_FLOAT_1,r.rectAreaLTC2=_e.LTC_FLOAT_2):(r.rectAreaLTC1=_e.LTC_HALF_1,r.rectAreaLTC2=_e.LTC_HALF_2)),r.ambient[0]=c,r.ambient[1]=p,r.ambient[2]=u;let T=r.hash;(T.sunLength!==g||T.directionalLength!==f||T.pointLength!==d||T.spotLength!==w||T.rectAreaLength!==U||T.hemiLength!==A||T.numSunShadows!==_||T.numDirectionalShadows!==E||T.numPointShadows!==b||T.numSpotShadows!==m||T.numSpotMaps!==y)&&(r.sun.length=g,r.directional.length=f,r.spot.length=w,r.rectArea.length=U,r.point.length=d,r.hemi.length=A,r.sunShadow.length=_,r.sunShadowMap.length=_,r.sunShadowMatrix.length=v,r.sunShadowCascade.length=v,r.directionalShadow.length=E,r.directionalShadowMap.length=E,r.directionalShadowMatrix.length=E,r.pointShadow.length=b,r.pointShadowMap.length=b,r.pointShadowMatrix.length=b,r.spotShadow.length=m,r.spotShadowMap.length=m,r.spotLightMatrix.length=m+y-N,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=N,T.sunLength=g,T.directionalLength=f,T.pointLength=d,T.spotLength=w,T.rectAreaLength=U,T.hemiLength=A,T.numSunShadows=_,T.numDirectionalShadows=E,T.numPointShadows=b,T.numSpotShadows=m,T.numSpotMaps=y,r.version=Q_++)}function l(h,c){let p=0,u=0,g=0,_=0,v=0,f=0,d=c.matrixWorldInverse;for(let w=0,U=h.length;w<U;w++){let A=h[w];if(A.isSunLight){let E=r.sun[p];E.direction.setFromMatrixPosition(A.matrixWorld),E.direction.transformDirection(d),p++}else if(A.isDirectionalLight){let E=r.directional[u];E.direction.setFromMatrixPosition(A.matrixWorld),a.setFromMatrixPosition(A.target.matrixWorld),E.direction.sub(a),E.direction.transformDirection(d),u++}else if(A.isSpotLight){let E=r.spot[_];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(d),E.direction.setFromMatrixPosition(A.matrixWorld),a.setFromMatrixPosition(A.target.matrixWorld),E.direction.sub(a),E.direction.transformDirection(d),_++}else if(A.isRectAreaLight){let E=r.rectArea[v];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(d),o.identity(),n.copy(A.matrixWorld),n.premultiply(d),o.extractRotation(n),E.halfWidth.set(A.width*.5,0,0),E.halfHeight.set(0,A.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),v++}else if(A.isPointLight){let E=r.point[g];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(d),g++}else if(A.isHemisphereLight){let E=r.hemi[f];E.direction.setFromMatrixPosition(A.matrixWorld),E.direction.transformDirection(d),f++}}}return{setup:s,setupView:l,state:r}}function $c(e){let t=new t1(e),i=[],r=[],a=[];function n(p){c.camera=p,i.length=0,r.length=0,a.length=0}function o(p){p.isLightProbeGrid?a.push(p):i.push(p)}function s(p){r.push(p)}function l(){t.setup(i),a.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function h(p){t.setupView(i,p)}let c={lightsArray:i,shadowsArray:r,lightProbeGridArray:a,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:n,state:c,setupLights:l,setupLightsView:h,pushLight:o,pushShadow:s}}function i1(e){let t=new WeakMap;function i(a,n=0){let o=t.get(a),s;return o===void 0?(s=new $c(e),t.set(a,[s])):n>=o.length?(s=new $c(e),o.push(s)):s=o[n],s}function r(){t=new WeakMap}return{get:i,dispose:r}}var r1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a1=`uniform sampler2D shadow_pass;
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
}`,n1=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],s1=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],Yc=new dt,Za=new K,ko=new K;function o1(e,t,i){let r=new ws,a=new et,n=new et,o=new bt,s=new Kf,l=new Jf,h={},c=i.maxTextureSize,p={[Xr]:Qt,[Qt]:Xr,[pi]:pi},u=new Bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:r1,fragmentShader:a1}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let _=new Si;_.setAttribute("position",new xi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Xt(_,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=us;let d=this.type;this.render=function(b,m,y){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||b.length===0)return;this.type===Np&&(Fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=us);let N=e.getRenderTarget(),T=e.getActiveCubeFace(),P=e.getActiveMipmapLevel(),I=e.state;I.setBlending(ba),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let F=d!==this.type;F&&m.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(k=>k.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,k=b.length;R<k;R++){let G=b[R],D=G.shadow;if(D===void 0){Fe("WebGLShadowMap:",G,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;a.copy(D.mapSize);let X=D.getFrameExtents();a.multiply(X),n.copy(D.mapSize),(a.x>c||a.y>c)&&(a.x>c&&(n.x=Math.floor(c/X.x),a.x=n.x*X.x,D.mapSize.x=n.x),a.y>c&&(n.y=Math.floor(c/X.y),a.y=n.y*X.y,D.mapSize.y=n.y));let W=e.state.buffers.depth.getReversed();if(D.camera._reversedDepth=W,D.map===null||F===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===Qa){if(G.isPointLight){Fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new Xi(a.x,a.y,{format:qr,type:qi,minFilter:si,magFilter:si,generateMipmaps:!1}),D.map.texture.name=G.name+".shadowMap",D.map.depthTexture=new Ca(a.x,a.y,Mi),D.map.depthTexture.name=G.name+".shadowMapDepth",D.map.depthTexture.format=dr,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=yt,D.map.depthTexture.magFilter=yt}else G.isPointLight?(D.map=new Xl(a.x),D.map.depthTexture=new Ou(a.x,ji)):(D.map=new Xi(a.x,a.y),D.map.depthTexture=new Ca(a.x,a.y,ji)),D.map.depthTexture.name=G.name+".shadowMap",D.map.depthTexture.format=dr,this.type===us?(D.map.depthTexture.compareFunction=W?fu:pu,D.map.depthTexture.minFilter=si,D.map.depthTexture.magFilter=si):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=yt,D.map.depthTexture.magFilter=yt);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==a.x||D.map.height!==a.y)&&D.map.setSize(a.x,a.y);let Y=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();G.isPointLight!==!0&&D.updateMatrices(G,y);let oe=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:y.layers;for(let ue=0;ue<Y;ue++){let Z=D.getCamera(ue);if(G.isPointLight){let te=D.camera,ce=D.matrix,be=G.distance||te.far;be!==te.far&&(te.far=be,te.updateProjectionMatrix()),Za.setFromMatrixPosition(G.matrixWorld),te.position.copy(Za),ko.copy(te.position),ko.add(n1[ue]),te.up.copy(s1[ue]),te.lookAt(ko),te.updateMatrixWorld(),ce.makeTranslation(-Za.x,-Za.y,-Za.z),Yc.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),D._frustum.setFromProjectionMatrix(Yc,te.coordinateSystem,te.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)e.setRenderTarget(D.map,ue),e.clear();else{ue===0&&(e.setRenderTarget(D.map),e.clear());let te=D.getViewport(ue);o.set(n.x*te.x,n.y*te.y,n.x*te.z,n.y*te.w),I.viewport(o)}r=D.getFrustum(ue),A(m,y,Z,G,oe,this.type)}D.isPointLightShadow!==!0&&this.type===Qa&&w(D,y),D.needsUpdate=!1}d=this.type,f.needsUpdate=!1,e.setRenderTarget(N,T,P)};function w(b,m){let y=t.update(v);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,g.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),b.mapPass===null?b.mapPass=new Xi(a.x,a.y,{format:qr,type:qi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,e.setRenderTarget(b.mapPass),e.clear(),e.renderBufferDirect(m,null,y,u,v,null),g.uniforms.shadow_pass.value=b.mapPass.texture,g.uniforms.resolution.value.set(b.map.width,b.map.height),g.uniforms.radius.value=b.radius,e.setRenderTarget(b.map),e.clear(),e.renderBufferDirect(m,null,y,g,v,null)}function U(b,m,y,N){let T=null,P=y.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)T=P;else if(T=y.isPointLight===!0?l:s,e.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let I=T.uuid,F=m.uuid,R=h[I];R===void 0&&(R={},h[I]=R);let k=R[F];k===void 0&&(k=T.clone(),R[F]=k,m.addEventListener("dispose",E)),T=k}if(T.visible=m.visible,T.wireframe=m.wireframe,N===Qa?T.side=m.shadowSide!==null?m.shadowSide:m.side:T.side=m.shadowSide!==null?m.shadowSide:p[m.side],T.alphaMap=m.alphaMap,T.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,T.map=m.map,T.clipShadows=m.clipShadows,T.clippingPlanes=m.clippingPlanes,T.clipIntersection=m.clipIntersection,T.displacementMap=m.displacementMap,T.displacementScale=m.displacementScale,T.displacementBias=m.displacementBias,T.wireframeLinewidth=m.wireframeLinewidth,T.linewidth=m.linewidth,y.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let I=e.properties.get(T);I.light=y}return T}function A(b,m,y,N,T,P){if(b.visible===!1)return;if(b.layers.test(T)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&P===Qa)&&(!b.frustumCulled||b.intersectsFrustum(r))){b.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,b.matrixWorld);let F=t.update(b),R=b.material;if(Array.isArray(R)){let k=F.groups;for(let G=0,D=k.length;G<D;G++){let X=k[G],W=R[X.materialIndex];if(W&&W.visible){let Y=U(b,W,N,P);b.onBeforeShadow(e,b,m,y,F,Y,X),e.renderBufferDirect(y,null,F,Y,b,X),b.onAfterShadow(e,b,m,y,F,Y,X)}}}else if(R.visible){let k=U(b,R,N,P);b.onBeforeShadow(e,b,m,y,F,k,null),e.renderBufferDirect(y,null,F,k,b,null),b.onAfterShadow(e,b,m,y,F,k,null)}}let I=b.children;for(let F=0,R=I.length;F<R;F++)A(I[F],m,y,N,T,P)}function E(b){b.target.removeEventListener("dispose",E);for(let m in h){let y=h[m],N=b.target.uuid;N in y&&(y[N].dispose(),delete y[N])}}}function l1(e,t){function i(){let O=!1,ne=new bt,ee=null,he=new bt(0,0,0,0);return{setMask:function(Te){ee!==Te&&!O&&(e.colorMask(Te,Te,Te,Te),ee=Te)},setLocked:function(Te){O=Te},setClear:function(Te,Me,ie,Le,$e){$e===!0&&(Te*=Le,Me*=Le,ie*=Le),ne.set(Te,Me,ie,Le),he.equals(ne)===!1&&(e.clearColor(Te,Me,ie,Le),he.copy(ne))},reset:function(){O=!1,ee=null,he.set(-1,0,0,0)}}}function r(){let O=!1,ne=!1,ee=null,he=null,Te=null;return{setReversed:function(Me){if(ne!==Me){let ie=t.get("EXT_clip_control");Me?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT),ne=Me;let Le=Te;Te=null,this.setClear(Le)}},getReversed:function(){return ne},setTest:function(Me){Me?se(e.DEPTH_TEST):Be(e.DEPTH_TEST)},setMask:function(Me){ee!==Me&&!O&&(e.depthMask(Me),ee=Me)},setFunc:function(Me){if(ne&&(Me=mf[Me]),he!==Me){switch(Me){case Fo:e.depthFunc(e.NEVER);break;case Bo:e.depthFunc(e.ALWAYS);break;case zo:e.depthFunc(e.LESS);break;case rn:e.depthFunc(e.LEQUAL);break;case Go:e.depthFunc(e.EQUAL);break;case Ho:e.depthFunc(e.GEQUAL);break;case Vo:e.depthFunc(e.GREATER);break;case Wo:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}he=Me}},setLocked:function(Me){O=Me},setClear:function(Me){Te!==Me&&(Te=Me,ne&&(Me=1-Me),e.clearDepth(Me))},reset:function(){O=!1,ee=null,he=null,Te=null,ne=!1}}}function a(){let O=!1,ne=null,ee=null,he=null,Te=null,Me=null,ie=null,Le=null,$e=null;return{setTest:function(Ne){O||(Ne?se(e.STENCIL_TEST):Be(e.STENCIL_TEST))},setMask:function(Ne){ne!==Ne&&!O&&(e.stencilMask(Ne),ne=Ne)},setFunc:function(Ne,ye,tt){(ee!==Ne||he!==ye||Te!==tt)&&(e.stencilFunc(Ne,ye,tt),ee=Ne,he=ye,Te=tt)},setOp:function(Ne,ye,tt){(Me!==Ne||ie!==ye||Le!==tt)&&(e.stencilOp(Ne,ye,tt),Me=Ne,ie=ye,Le=tt)},setLocked:function(Ne){O=Ne},setClear:function(Ne){$e!==Ne&&(e.clearStencil(Ne),$e=Ne)},reset:function(){O=!1,ne=null,ee=null,he=null,Te=null,Me=null,ie=null,Le=null,$e=null}}}let n=new i,o=new r,s=new a,l={},h=new WeakMap,c={},p={},u={},g=new WeakMap,_=[],v=null,f=!1,d=null,w=null,U=null,A=null,E=null,b=null,m=null,y=new De(0,0,0),N=0,T=!1,P=null,I=null,F=null,R=null,k=null,G=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,X=0,W=e.getParameter(e.VERSION);W.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(W)[1]),D=X>=1):W.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),D=X>=2);let Y=null,oe={},ue=e.getParameter(e.SCISSOR_BOX),Z=e.getParameter(e.VIEWPORT),te=new bt().fromArray(ue),ce=new bt().fromArray(Z);function be(O,ne,ee,he){let Te=new Uint8Array(4),Me=e.createTexture();e.bindTexture(O,Me),e.texParameteri(O,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(O,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let ie=0;ie<ee;ie++)O===e.TEXTURE_3D||O===e.TEXTURE_2D_ARRAY?e.texImage3D(ne,0,e.RGBA,1,1,he,0,e.RGBA,e.UNSIGNED_BYTE,Te):e.texImage2D(ne+ie,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Te);return Me}let xe={};xe[e.TEXTURE_2D]=be(e.TEXTURE_2D,e.TEXTURE_2D,1),xe[e.TEXTURE_CUBE_MAP]=be(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[e.TEXTURE_2D_ARRAY]=be(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),xe[e.TEXTURE_3D]=be(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),o.setClear(1),s.setClear(0),se(e.DEPTH_TEST),o.setFunc(rn),Et(!1),Ht(Bh),se(e.CULL_FACE),Gt(ba);function se(O){c[O]!==!0&&(e.enable(O),c[O]=!0)}function Be(O){c[O]!==!1&&(e.disable(O),c[O]=!1)}function qe(O,ne){return O===e.FRAMEBUFFER?u[e.DRAW_FRAMEBUFFER]===ne&&u[e.READ_FRAMEBUFFER]===ne?!1:(e.bindFramebuffer(e.FRAMEBUFFER,ne),u[e.DRAW_FRAMEBUFFER]=ne,u[e.READ_FRAMEBUFFER]=ne,!0):u[O]===ne?!1:(e.bindFramebuffer(O,ne),u[O]=ne,!0)}function Ce(O){return O===e.FRAMEBUFFER&&(O=e.DRAW_FRAMEBUFFER),u[O]||null}function nt(O,ne){let ee=_,he=!1;if(O){ee=g.get(ne),ee===void 0&&(ee=[],g.set(ne,ee));let Te=O.textures;if(ee.length!==Te.length||ee[0]!==e.COLOR_ATTACHMENT0){for(let Me=0,ie=Te.length;Me<ie;Me++)ee[Me]=e.COLOR_ATTACHMENT0+Me;ee.length=Te.length,he=!0}}else ee[0]!==e.BACK&&(ee[0]=e.BACK,he=!0);he&&e.drawBuffers(ee)}function qt(O){return v!==O?(e.useProgram(O),v=O,!0):!1}let Rt={[Ma]:e.FUNC_ADD,[Up]:e.FUNC_SUBTRACT,[Ip]:e.FUNC_REVERSE_SUBTRACT};Rt[Op]=e.MIN,Rt[kp]=e.MAX;let Ct={[Fp]:e.ZERO,[Bp]:e.ONE,[zp]:e.SRC_COLOR,[Kc]:e.SRC_ALPHA,[jp]:e.SRC_ALPHA_SATURATE,[Wp]:e.DST_COLOR,[Hp]:e.DST_ALPHA,[Gp]:e.ONE_MINUS_SRC_COLOR,[Jc]:e.ONE_MINUS_SRC_ALPHA,[Xp]:e.ONE_MINUS_DST_COLOR,[Vp]:e.ONE_MINUS_DST_ALPHA,[qp]:e.CONSTANT_COLOR,[$p]:e.ONE_MINUS_CONSTANT_COLOR,[Yp]:e.CONSTANT_ALPHA,[Kp]:e.ONE_MINUS_CONSTANT_ALPHA};function Gt(O,ne,ee,he,Te,Me,ie,Le,$e,Ne){if(O===ba){f===!0&&(Be(e.BLEND),f=!1);return}if(f===!1&&(se(e.BLEND),f=!0),O!==Dp){if(O!==d||Ne!==T){if((w!==Ma||E!==Ma)&&(e.blendEquation(e.FUNC_ADD),w=Ma,E=Ma),Ne)switch(O){case tn:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case zh:e.blendFunc(e.ONE,e.ONE);break;case Gh:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Hh:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ke("WebGLState: Invalid blending: ",O);break}else switch(O){case tn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case zh:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Gh:ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hh:ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ke("WebGLState: Invalid blending: ",O);break}U=null,A=null,b=null,m=null,y.set(0,0,0),N=0,d=O,T=Ne}return}Te=Te||ne,Me=Me||ee,ie=ie||he,(ne!==w||Te!==E)&&(e.blendEquationSeparate(Rt[ne],Rt[Te]),w=ne,E=Te),(ee!==U||he!==A||Me!==b||ie!==m)&&(e.blendFuncSeparate(Ct[ee],Ct[he],Ct[Me],Ct[ie]),U=ee,A=he,b=Me,m=ie),(Le.equals(y)===!1||$e!==N)&&(e.blendColor(Le.r,Le.g,Le.b,$e),y.copy(Le),N=$e),d=O,T=!1}function Ti(O,ne){O.side===pi?Be(e.CULL_FACE):se(e.CULL_FACE);let ee=O.side===Qt;ne&&(ee=!ee),Et(ee),O.blending===tn&&O.transparent===!1?Gt(ba):Gt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),n.setMask(O.colorWrite);let he=O.stencilWrite;s.setTest(he),he&&(s.setMask(O.stencilWriteMask),s.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),s.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ti(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):Be(e.SAMPLE_ALPHA_TO_COVERAGE)}function Et(O){P!==O&&(O?e.frontFace(e.CW):e.frontFace(e.CCW),P=O)}function Ht(O){O!==Pp?(se(e.CULL_FACE),O!==I&&(O===Bh?e.cullFace(e.BACK):O===Lp?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Be(e.CULL_FACE),I=O}function hi(O){O!==F&&(D&&e.lineWidth(O),F=O)}function ti(O,ne,ee){O?(se(e.POLYGON_OFFSET_FILL),(R!==ne||k!==ee)&&(R=ne,k=ee,o.getReversed()&&(ne=-ne,ee=-ee),e.polygonOffset(ne,ee))):Be(e.POLYGON_OFFSET_FILL)}function Ei(O){O?se(e.SCISSOR_TEST):Be(e.SCISSOR_TEST)}function V(O){O===void 0&&(O=e.TEXTURE0+G-1),Y!==O&&(e.activeTexture(O),Y=O)}function wi(O,ne,ee){ee===void 0&&(Y===null?ee=e.TEXTURE0+G-1:ee=Y);let he=oe[ee];he===void 0&&(he={type:void 0,texture:void 0},oe[ee]=he),(he.type!==O||he.texture!==ne)&&(Y!==ee&&(e.activeTexture(ee),Y=ee),e.bindTexture(O,ne||xe[O]),he.type=O,he.texture=ne)}function lt(){let O=oe[Y];O!==void 0&&O.type!==void 0&&(e.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function It(){try{e.compressedTexImage2D(...arguments)}catch(O){ke("WebGLState:",O)}}function de(){try{e.compressedTexImage3D(...arguments)}catch(O){ke("WebGLState:",O)}}function pt(){try{e.texSubImage2D(...arguments)}catch(O){ke("WebGLState:",O)}}function Ue(){try{e.texSubImage3D(...arguments)}catch(O){ke("WebGLState:",O)}}function He(){try{e.compressedTexSubImage2D(...arguments)}catch(O){ke("WebGLState:",O)}}function $t(){try{e.compressedTexSubImage3D(...arguments)}catch(O){ke("WebGLState:",O)}}function L(){try{e.texStorage2D(...arguments)}catch(O){ke("WebGLState:",O)}}function M(){try{e.texStorage3D(...arguments)}catch(O){ke("WebGLState:",O)}}function q(){try{e.texImage2D(...arguments)}catch(O){ke("WebGLState:",O)}}function re(){try{e.texImage3D(...arguments)}catch(O){ke("WebGLState:",O)}}function Q(O){return p[O]!==void 0?p[O]:e.getParameter(O)}function fe(O,ne){p[O]!==ne&&(e.pixelStorei(O,ne),p[O]=ne)}function pe(O){te.equals(O)===!1&&(e.scissor(O.x,O.y,O.z,O.w),te.copy(O))}function z(O){ce.equals(O)===!1&&(e.viewport(O.x,O.y,O.z,O.w),ce.copy(O))}function ae(O,ne){let ee=h.get(ne);ee===void 0&&(ee=new WeakMap,h.set(ne,ee));let he=ee.get(O);he===void 0&&(he=e.getUniformBlockIndex(ne,O.name),e.uniformBlockBinding(ne,he,he),ee.set(O,he))}function Se(O,ne,ee){let he=h.get(ne).get(O);l[he]!==ee&&(e.bindBufferBase(e.UNIFORM_BUFFER,he,ee),l[he]=ee)}function Pe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),c={},p={},Y=null,oe={},u={},l={},g=new WeakMap,_=[],v=null,f=!1,d=null,w=null,U=null,A=null,E=null,b=null,m=null,y=new De(0,0,0),N=0,T=!1,P=null,I=null,F=null,R=null,k=null,te.set(0,0,e.canvas.width,e.canvas.height),ce.set(0,0,e.canvas.width,e.canvas.height),n.reset(),o.reset(),s.reset()}return{buffers:{color:n,depth:o,stencil:s},enable:se,disable:Be,bindFramebuffer:qe,getBoundFramebuffer:Ce,drawBuffers:nt,useProgram:qt,setBlending:Gt,setMaterial:Ti,setFlipSided:Et,setCullFace:Ht,setLineWidth:hi,setPolygonOffset:ti,setScissorTest:Ei,activeTexture:V,bindTexture:wi,unbindTexture:lt,compressedTexImage2D:It,compressedTexImage3D:de,texImage2D:q,texImage3D:re,pixelStorei:fe,getParameter:Q,updateUBOMapping:ae,uniformBlockBinding:Se,texStorage2D:L,texStorage3D:M,texSubImage2D:pt,texSubImage3D:Ue,compressedTexSubImage2D:He,compressedTexSubImage3D:$t,scissor:pe,viewport:z,reset:Pe}}function h1(e,t,i,r,a,n,o){let s=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new et,c=new WeakMap,p=new Set,u,g=new WeakMap,_=new Set,v=new FinalizationRegistry(L=>_.delete(L)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(L,M){return f?new OffscreenCanvas(L,M):Es("canvas")}function w(L,M,q){let re=1,Q=$t(L);if((Q.width>q||Q.height>q)&&(re=q/Math.max(Q.width,Q.height)),re<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let fe=Math.floor(re*Q.width),pe=Math.floor(re*Q.height);u===void 0&&(u=d(fe,pe));let z=M?d(fe,pe):u;return z.width=fe,z.height=pe,z.getContext("2d").drawImage(L,0,0,fe,pe),Fe("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+fe+"x"+pe+")."),z}else return"data"in L&&Fe("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),L;return L}function U(L){return L.type===Mi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function A(L){e.generateMipmap(L)}function E(L){return L.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?e.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function b(L,M,q,re,Q,fe=!1){if(L!==null){if(e[L]!==void 0)return e[L];Fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let pe;re&&(pe=t.get("EXT_texture_norm16"),pe||Fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let z=M;if(M===e.RED&&(q===e.FLOAT&&(z=e.R32F),q===e.HALF_FLOAT&&(z=e.R16F),q===e.UNSIGNED_BYTE&&(z=e.R8),q===e.UNSIGNED_SHORT&&pe&&(z=pe.R16_EXT),q===e.SHORT&&pe&&(z=pe.R16_SNORM_EXT)),M===e.RED_INTEGER&&(q===e.UNSIGNED_BYTE&&(z=e.R8UI),q===e.UNSIGNED_SHORT&&(z=e.R16UI),q===e.UNSIGNED_INT&&(z=e.R32UI),q===e.BYTE&&(z=e.R8I),q===e.SHORT&&(z=e.R16I),q===e.INT&&(z=e.R32I)),M===e.RG&&(q===e.FLOAT&&(z=e.RG32F),q===e.HALF_FLOAT&&(z=e.RG16F),q===e.UNSIGNED_BYTE&&(z=e.RG8),q===e.UNSIGNED_SHORT&&pe&&(z=pe.RG16_EXT),q===e.SHORT&&pe&&(z=pe.RG16_SNORM_EXT)),M===e.RG_INTEGER&&(q===e.UNSIGNED_BYTE&&(z=e.RG8UI),q===e.UNSIGNED_SHORT&&(z=e.RG16UI),q===e.UNSIGNED_INT&&(z=e.RG32UI),q===e.BYTE&&(z=e.RG8I),q===e.SHORT&&(z=e.RG16I),q===e.INT&&(z=e.RG32I)),M===e.RGB_INTEGER&&(q===e.UNSIGNED_BYTE&&(z=e.RGB8UI),q===e.UNSIGNED_SHORT&&(z=e.RGB16UI),q===e.UNSIGNED_INT&&(z=e.RGB32UI),q===e.BYTE&&(z=e.RGB8I),q===e.SHORT&&(z=e.RGB16I),q===e.INT&&(z=e.RGB32I)),M===e.RGBA_INTEGER&&(q===e.UNSIGNED_BYTE&&(z=e.RGBA8UI),q===e.UNSIGNED_SHORT&&(z=e.RGBA16UI),q===e.UNSIGNED_INT&&(z=e.RGBA32UI),q===e.BYTE&&(z=e.RGBA8I),q===e.SHORT&&(z=e.RGBA16I),q===e.INT&&(z=e.RGBA32I)),M===e.RGB&&(q===e.UNSIGNED_SHORT&&pe&&(z=pe.RGB16_EXT),q===e.SHORT&&pe&&(z=pe.RGB16_SNORM_EXT),q===e.UNSIGNED_INT_5_9_9_9_REV&&(z=e.RGB9_E5),q===e.UNSIGNED_INT_10F_11F_11F_REV&&(z=e.R11F_G11F_B10F)),M===e.RGBA){let ae=fe?bs:Qe.getTransfer(Q);q===e.FLOAT&&(z=e.RGBA32F),q===e.HALF_FLOAT&&(z=e.RGBA16F),q===e.UNSIGNED_BYTE&&(z=ae===st?e.SRGB8_ALPHA8:e.RGBA8),q===e.UNSIGNED_SHORT&&pe&&(z=pe.RGBA16_EXT),q===e.SHORT&&pe&&(z=pe.RGBA16_SNORM_EXT),q===e.UNSIGNED_SHORT_4_4_4_4&&(z=e.RGBA4),q===e.UNSIGNED_SHORT_5_5_5_1&&(z=e.RGB5_A1)}return(z===e.R16F||z===e.R32F||z===e.RG16F||z===e.RG32F||z===e.RGBA16F||z===e.RGBA32F)&&t.get("EXT_color_buffer_float"),z}function m(L,M){let q;return L?M===null||M===ji||M===wa?q=e.DEPTH24_STENCIL8:M===Mi?q=e.DEPTH32F_STENCIL8:M===an&&(q=e.DEPTH24_STENCIL8,Fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ji||M===wa?q=e.DEPTH_COMPONENT24:M===Mi?q=e.DEPTH_COMPONENT32F:M===an&&(q=e.DEPTH_COMPONENT16),q}function y(L,M){return U(L)===!0||L.isFramebufferTexture&&L.minFilter!==yt&&L.minFilter!==si?Math.log2(Math.max(M.width,M.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?M.mipmaps.length:1}function N(L){let M=new WeakRef(L);r.get(L).__ref=M,_.add(M),v.register(L,M,M)}function T(L){let M=r.get(L).__ref;M!==void 0&&(_.delete(M),v.unregister(M))}function P(L){F(L.target)}function I(L){R(L.target)}function F(L){L.removeEventListener("dispose",P),T(L),G(L),L.isVideoTexture&&c.delete(L),L.isHTMLTexture&&p.delete(L)}function R(L){L.removeEventListener("dispose",I),T(L),X(L)}function k(){for(let L of _){let M=L.deref();M!==void 0&&(M.isRenderTarget===!0?R(M):F(M))}_.clear(),p.clear()}function G(L){let M=r.get(L);if(M.__webglInit===void 0)return;let q=L.source,re=g.get(q);if(re){let Q=re[M.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&D(L),Object.keys(re).length===0&&g.delete(q)}r.remove(L)}function D(L){let M=r.get(L);e.deleteTexture(M.__webglTexture);let q=L.source,re=g.get(q);delete re[M.__cacheKey],o.memory.textures--}function X(L){let M=r.get(L);M.__depthDisposeCallback&&M.__depthDisposeCallback();let q=L.depthTexture;if(q&&q.renderTarget===L&&F(q),L.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(M.__webglFramebuffer[Q]))for(let fe=0;fe<M.__webglFramebuffer[Q].length;fe++)e.deleteFramebuffer(M.__webglFramebuffer[Q][fe]);else e.deleteFramebuffer(M.__webglFramebuffer[Q]);M.__webglDepthbuffer&&e.deleteRenderbuffer(M.__webglDepthbuffer[Q])}else{if(Array.isArray(M.__webglFramebuffer))for(let Q=0;Q<M.__webglFramebuffer.length;Q++)e.deleteFramebuffer(M.__webglFramebuffer[Q]);else e.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&e.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&e.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Q=0;Q<M.__webglColorRenderbuffer.length;Q++)M.__webglColorRenderbuffer[Q]&&e.deleteRenderbuffer(M.__webglColorRenderbuffer[Q]);M.__webglDepthRenderbuffer&&e.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let re=L.textures;for(let Q=0,fe=re.length;Q<fe;Q++){let pe=r.get(re[Q]);pe.__webglTexture&&(e.deleteTexture(pe.__webglTexture),o.memory.textures--),r.remove(re[Q])}r.remove(L)}let W=0;function Y(){W=0}function oe(){return W}function ue(L){W=L}function Z(){let L=W;return L>=a.maxTextures&&Fe("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+a.maxTextures),W+=1,L}function te(L){let M=[];return M.push(L.wrapS),M.push(L.wrapT),M.push(L.wrapR||0),M.push(L.magFilter),M.push(L.minFilter),M.push(L.anisotropy),M.push(L.internalFormat),M.push(L.format),M.push(L.type),M.push(L.generateMipmaps),M.push(L.mipmapsAutoUpdate),M.push(L.premultiplyAlpha),M.push(L.flipY),M.push(L.unpackAlignment),M.push(L.colorSpace),M.join()}function ce(L,M){let q=r.get(L);if(L.isVideoTexture&&Ue(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&q.__version!==L.version){let re=L.image;if(re===null)Fe("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Fe("WebGLRenderer: Texture marked for update but image is incomplete");else{Gt(q,L,M);return}}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,q.__webglTexture,e.TEXTURE0+M)}function be(L,M){let q=r.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){Gt(q,L,M);return}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);i.bindTexture(e.TEXTURE_2D_ARRAY,q.__webglTexture,e.TEXTURE0+M)}function xe(L,M){let q=r.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){Gt(q,L,M);return}i.bindTexture(e.TEXTURE_3D,q.__webglTexture,e.TEXTURE0+M)}function se(L,M){let q=r.get(L);if(L.version>0&&q.__version!==L.version){Ti(q,L,M);return}i.bindTexture(e.TEXTURE_CUBE_MAP,q.__webglTexture,e.TEXTURE0+M)}let Be={[Xo]:e.REPEAT,[lr]:e.CLAMP_TO_EDGE,[jo]:e.MIRRORED_REPEAT},qe={[yt]:e.NEAREST,[lo]:e.NEAREST_MIPMAP_NEAREST,[Vh]:e.NEAREST_MIPMAP_LINEAR,[si]:e.LINEAR,[Qp]:e.LINEAR_MIPMAP_NEAREST,[Ea]:e.LINEAR_MIPMAP_LINEAR},Ce={[af]:e.NEVER,[mu]:e.ALWAYS,[nf]:e.LESS,[pu]:e.LEQUAL,[sf]:e.EQUAL,[fu]:e.GEQUAL,[of]:e.GREATER,[lf]:e.NOTEQUAL};function nt(L,M){let q=M.magFilter,re=M.minFilter;if(M.type===Mi&&M.format!==dr&&M.format!==or&&t.has("OES_texture_float_linear")===!1&&((q!==yt||re!==yt&&re!==lo)&&hr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=yt,re=re!==yt&&re!==si&&M.mipmaps.length>0?lo:yt),e.texParameteri(L,e.TEXTURE_WRAP_S,Be[M.wrapS]),e.texParameteri(L,e.TEXTURE_WRAP_T,Be[M.wrapT]),(L===e.TEXTURE_3D||L===e.TEXTURE_2D_ARRAY)&&e.texParameteri(L,e.TEXTURE_WRAP_R,Be[M.wrapR]),e.texParameteri(L,e.TEXTURE_MAG_FILTER,qe[q]),e.texParameteri(L,e.TEXTURE_MIN_FILTER,qe[re]),M.compareFunction&&(e.texParameteri(L,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(L,e.TEXTURE_COMPARE_FUNC,Ce[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===yt||M.minFilter!==Vh&&M.minFilter!==Ea||M.type===Mi&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||r.get(M).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");e.texParameterf(L,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,a.getMaxAnisotropy())),r.get(M).__currentAnisotropy=M.anisotropy}}}function qt(L,M){let q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,M.addEventListener("dispose",P),N(M));let re=M.source,Q=g.get(re);Q===void 0&&(Q={},g.set(re,Q));let fe=te(M);if(fe!==L.__cacheKey){Q[fe]===void 0&&(Q[fe]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,q=!0),Q[fe].usedTimes++;let pe=Q[L.__cacheKey];pe!==void 0&&(Q[L.__cacheKey].usedTimes--,pe.usedTimes===0&&D(M)),L.__cacheKey=fe,L.__webglTexture=Q[fe].texture}return q}function Rt(L,M,q){return Math.floor(Math.floor(L/q)/M)}function Ct(L,M,q,re){let Q=L.updateRanges;if(Q.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,M.width,M.height,q,re,M.data);else{Q.sort((Se,Pe)=>Se.start-Pe.start);let fe=0;for(let Se=1;Se<Q.length;Se++){let Pe=Q[fe],O=Q[Se],ne=Pe.start+Pe.count,ee=Rt(O.start,M.width,4),he=Rt(Pe.start,M.width,4);O.start<=ne+1&&ee===he&&Rt(O.start+O.count-1,M.width,4)===ee?Pe.count=Math.max(Pe.count,O.start+O.count-Pe.start):(++fe,Q[fe]=O)}Q.length=fe+1;let pe=i.getParameter(e.UNPACK_ROW_LENGTH),z=i.getParameter(e.UNPACK_SKIP_PIXELS),ae=i.getParameter(e.UNPACK_SKIP_ROWS);i.pixelStorei(e.UNPACK_ROW_LENGTH,M.width);for(let Se=0,Pe=Q.length;Se<Pe;Se++){let O=Q[Se],ne=Math.floor(O.start/4),ee=Math.ceil(O.count/4),he=ne%M.width,Te=Math.floor(ne/M.width),Me=ee;i.pixelStorei(e.UNPACK_SKIP_PIXELS,he),i.pixelStorei(e.UNPACK_SKIP_ROWS,Te),i.texSubImage2D(e.TEXTURE_2D,0,he,Te,Me,1,q,re,M.data)}L.clearUpdateRanges(),i.pixelStorei(e.UNPACK_ROW_LENGTH,pe),i.pixelStorei(e.UNPACK_SKIP_PIXELS,z),i.pixelStorei(e.UNPACK_SKIP_ROWS,ae)}}function Gt(L,M,q){let re=e.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(re=e.TEXTURE_2D_ARRAY),M.isData3DTexture&&(re=e.TEXTURE_3D);let Q=qt(L,M),fe=M.source;i.bindTexture(re,L.__webglTexture,e.TEXTURE0+q);let pe=r.get(fe);if(fe.version!==pe.__version||Q===!0){if(i.activeTexture(e.TEXTURE0+q),!(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)){let ie=Qe.getPrimaries(Qe.workingColorSpace),Le=M.colorSpace===wr?null:Qe.getPrimaries(M.colorSpace),$e=M.colorSpace===wr||ie===Le?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e)}i.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment);let z=w(M.image,!1,a.maxTextureSize);z=He(M,z);let ae=n.convert(M.format,M.colorSpace),Se=n.convert(M.type),Pe=b(M.internalFormat,ae,Se,M.normalized,M.colorSpace,M.isVideoTexture);nt(re,M);let O,ne=M.mipmaps,ee=M.isVideoTexture!==!0,he=pe.__version===void 0||Q===!0,Te=fe.dataReady,Me=y(M,z);if(M.isDepthTexture)Pe=m(M.format===or,M.type),he&&(ee?i.texStorage2D(e.TEXTURE_2D,1,Pe,z.width,z.height):i.texImage2D(e.TEXTURE_2D,0,Pe,z.width,z.height,0,ae,Se,null));else if(M.isDataTexture)if(ne.length>0){ee&&he&&i.texStorage2D(e.TEXTURE_2D,Me,Pe,ne[0].width,ne[0].height);for(let ie=0,Le=ne.length;ie<Le;ie++)O=ne[ie],ee?Te&&i.texSubImage2D(e.TEXTURE_2D,ie,0,0,O.width,O.height,ae,Se,O.data):i.texImage2D(e.TEXTURE_2D,ie,Pe,O.width,O.height,0,ae,Se,O.data);M.generateMipmaps=!1}else ee?(he&&i.texStorage2D(e.TEXTURE_2D,Me,Pe,z.width,z.height),Te&&Ct(M,z,ae,Se)):i.texImage2D(e.TEXTURE_2D,0,Pe,z.width,z.height,0,ae,Se,z.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ee&&he&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Me,Pe,ne[0].width,ne[0].height,z.depth);for(let ie=0,Le=ne.length;ie<Le;ie++)if(O=ne[ie],M.format!==Wi)if(ae!==null)if(ee){if(Te)if(M.layerUpdates.size>0){let $e=Ac(O.width,O.height,M.format,M.type);for(let Ne of M.layerUpdates){let ye=O.data.subarray(Ne*$e/O.data.BYTES_PER_ELEMENT,(Ne+1)*$e/O.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ie,0,0,Ne,O.width,O.height,1,ae,ye)}}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ie,0,0,0,O.width,O.height,z.depth,ae,O.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ie,Pe,O.width,O.height,z.depth,0,O.data,0,0);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ee?Te&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,ie,0,0,0,O.width,O.height,z.depth,ae,Se,O.data):i.texImage3D(e.TEXTURE_2D_ARRAY,ie,Pe,O.width,O.height,z.depth,0,ae,Se,O.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ee&&he&&i.texStorage2D(e.TEXTURE_2D,Me,Pe,ne[0].width,ne[0].height);for(let ie=0,Le=ne.length;ie<Le;ie++)O=ne[ie],M.format!==Wi?ae!==null?ee?Te&&i.compressedTexSubImage2D(e.TEXTURE_2D,ie,0,0,O.width,O.height,ae,O.data):i.compressedTexImage2D(e.TEXTURE_2D,ie,Pe,O.width,O.height,0,O.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?Te&&i.texSubImage2D(e.TEXTURE_2D,ie,0,0,O.width,O.height,ae,Se,O.data):i.texImage2D(e.TEXTURE_2D,ie,Pe,O.width,O.height,0,ae,Se,O.data)}else if(M.isDataArrayTexture)if(ee){if(he&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Me,Pe,z.width,z.height,z.depth),Te)if(M.layerUpdates.size>0){let ie=Ac(z.width,z.height,M.format,M.type);for(let Le of M.layerUpdates){let $e=z.data.subarray(Le*ie/z.data.BYTES_PER_ELEMENT,(Le+1)*ie/z.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Le,z.width,z.height,1,ae,Se,$e)}M.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,z.width,z.height,z.depth,ae,Se,z.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,Pe,z.width,z.height,z.depth,0,ae,Se,z.data);else if(M.isData3DTexture)ee?(he&&i.texStorage3D(e.TEXTURE_3D,Me,Pe,z.width,z.height,z.depth),Te&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,z.width,z.height,z.depth,ae,Se,z.data)):i.texImage3D(e.TEXTURE_3D,0,Pe,z.width,z.height,z.depth,0,ae,Se,z.data);else if(M.isFramebufferTexture){if(he)if(ee)i.texStorage2D(e.TEXTURE_2D,Me,Pe,z.width,z.height);else{let ie=z.width,Le=z.height;for(let $e=0;$e<Me;$e++)i.texImage2D(e.TEXTURE_2D,$e,Pe,ie,Le,0,ae,Se,null),ie>>=1,Le>>=1}}else if(M.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){let ie=e.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),z.hasAttribute("drawable")||z.setAttribute("drawable",""),z.parentNode!==ie){ie.appendChild(z),p.add(M),ie.onpaint=ye=>{let tt=ye.changedElements;for(let ht of p)tt.includes(ht.image)&&(ht.needsUpdate=!0)},ie.requestPaint();return}let Le;try{Le=ie.getElementImageDefaultSize(z)}catch(ye){if(ye.name!=="InvalidStateError")throw ye;ie.requestPaint();return}let $e=Math.ceil(Le.width),Ne=Math.ceil(Le.height);if($e===0||Ne===0)return;(he||L.__width!==$e||L.__height!==Ne)&&(i.texImage2D(e.TEXTURE_2D,0,e.RGBA8,$e,Ne,0,e.RGBA,e.UNSIGNED_BYTE,null),L.__width=$e,L.__height=Ne),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,z,{width:$e,height:Ne}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ne.length>0){if(ee&&he){let ie=$t(ne[0]);i.texStorage2D(e.TEXTURE_2D,Me,Pe,ie.width,ie.height)}for(let ie=0,Le=ne.length;ie<Le;ie++)O=ne[ie],ee?Te&&i.texSubImage2D(e.TEXTURE_2D,ie,0,0,ae,Se,O):i.texImage2D(e.TEXTURE_2D,ie,Pe,ae,Se,O);M.generateMipmaps=!1}else if(ee){if(he){let ie=$t(z);i.texStorage2D(e.TEXTURE_2D,Me,Pe,ie.width,ie.height)}Te&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,ae,Se,z)}else i.texImage2D(e.TEXTURE_2D,0,Pe,ae,Se,z);U(M)&&M.mipmapsAutoUpdate===!0&&A(re),pe.__version=fe.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function Ti(L,M,q){if(M.image.length!==6)return;let re=qt(L,M),Q=M.source;i.bindTexture(e.TEXTURE_CUBE_MAP,L.__webglTexture,e.TEXTURE0+q);let fe=r.get(Q);if(Q.version!==fe.__version||re===!0){i.activeTexture(e.TEXTURE0+q);let pe=Qe.getPrimaries(Qe.workingColorSpace),z=M.colorSpace===wr?null:Qe.getPrimaries(M.colorSpace),ae=M.colorSpace===wr||pe===z?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let Se=M.isCompressedTexture||M.image[0].isCompressedTexture,Pe=M.image[0]&&M.image[0].isDataTexture,O=[];for(let ye=0;ye<6;ye++)!Se&&!Pe?O[ye]=w(M.image[ye],!0,a.maxCubemapSize):O[ye]=Pe?M.image[ye].image:M.image[ye],O[ye]=He(M,O[ye]);let ne=O[0],ee=n.convert(M.format,M.colorSpace),he=n.convert(M.type),Te=b(M.internalFormat,ee,he,M.normalized,M.colorSpace),Me=M.isVideoTexture!==!0,ie=fe.__version===void 0||re===!0,Le=Q.dataReady,$e=y(M,ne);nt(e.TEXTURE_CUBE_MAP,M);let Ne;if(M.isDepthTexture){if(Te=m(M.format===or,M.type),ie)if(Me)i.texStorage2D(e.TEXTURE_CUBE_MAP,1,Te,ne.width,ne.height);else for(let ye=0;ye<6;ye++)i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Te,ne.width,ne.height,0,ee,he,null)}else if(Se){Me&&ie&&i.texStorage2D(e.TEXTURE_CUBE_MAP,$e,Te,ne.width,ne.height);for(let ye=0;ye<6;ye++){Ne=O[ye].mipmaps;for(let tt=0;tt<Ne.length;tt++){let ht=Ne[tt];M.format!==Wi?ee!==null?Me?Le&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,tt,0,0,ht.width,ht.height,ee,ht.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,tt,Te,ht.width,ht.height,0,ht.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?Le&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,tt,0,0,ht.width,ht.height,ee,he,ht.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,tt,Te,ht.width,ht.height,0,ee,he,ht.data)}}}else{if(Ne=M.mipmaps,Me&&ie){Ne.length>0&&$e++;let ye=$t(O[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,$e,Te,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(Pe){Me?Le&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,O[ye].width,O[ye].height,ee,he,O[ye].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Te,O[ye].width,O[ye].height,0,ee,he,O[ye].data);for(let tt=0;tt<Ne.length;tt++){let ht=Ne[tt].image[ye].image;Me?Le&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,tt+1,0,0,ht.width,ht.height,ee,he,ht.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,tt+1,Te,ht.width,ht.height,0,ee,he,ht.data)}}else{Me?Le&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,ee,he,O[ye]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Te,ee,he,O[ye]);for(let tt=0;tt<Ne.length;tt++){let ht=Ne[tt];Me?Le&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,tt+1,0,0,ee,he,ht.image[ye]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,tt+1,Te,ee,he,ht.image[ye])}}}U(M)&&M.mipmapsAutoUpdate===!0&&A(e.TEXTURE_CUBE_MAP),fe.__version=Q.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function Et(L,M,q,re,Q,fe){let pe=n.convert(q.format,q.colorSpace),z=n.convert(q.type),ae=b(q.internalFormat,pe,z,q.normalized,q.colorSpace),Se=r.get(M),Pe=r.get(q);if(Pe.__renderTarget=M,!Se.__hasExternalTextures){let O=Math.max(1,M.width>>fe),ne=Math.max(1,M.height>>fe);Q===e.TEXTURE_3D||Q===e.TEXTURE_2D_ARRAY?i.texImage3D(Q,fe,ae,O,ne,M.depth,0,pe,z,null):i.texImage2D(Q,fe,ae,O,ne,0,pe,z,null)}i.bindFramebuffer(e.FRAMEBUFFER,L),pt(M)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,re,Q,Pe.__webglTexture,0,de(M)):(Q===e.TEXTURE_2D||Q>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,re,Q,Pe.__webglTexture,fe),i.bindFramebuffer(e.FRAMEBUFFER,null)}function Ht(L,M,q){if(e.bindRenderbuffer(e.RENDERBUFFER,L),M.depthBuffer){let re=M.depthTexture,Q=re&&re.isDepthTexture?re.type:null,fe=m(M.stencilBuffer,Q),pe=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;pt(M)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,de(M),fe,M.width,M.height):q?e.renderbufferStorageMultisample(e.RENDERBUFFER,de(M),fe,M.width,M.height):e.renderbufferStorage(e.RENDERBUFFER,fe,M.width,M.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,pe,e.RENDERBUFFER,L)}else{let re=M.textures;for(let Q=0;Q<re.length;Q++){let fe=re[Q],pe=n.convert(fe.format,fe.colorSpace),z=n.convert(fe.type),ae=b(fe.internalFormat,pe,z,fe.normalized,fe.colorSpace);pt(M)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,de(M),ae,M.width,M.height):q?e.renderbufferStorageMultisample(e.RENDERBUFFER,de(M),ae,M.width,M.height):e.renderbufferStorage(e.RENDERBUFFER,ae,M.width,M.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function hi(L,M,q){let re=M.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(e.FRAMEBUFFER,L),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=r.get(M.depthTexture);Q.__renderTarget=M;let fe=re?M.depthTexture.image[0]:M.depthTexture.image;(!Q.__webglTexture||fe.width!==M.width||fe.height!==M.height)&&(fe.width=M.width,fe.height=M.height,M.depthTexture.needsUpdate=!0),re?se(M.depthTexture,0):ce(M.depthTexture,0);let pe=Q.__webglTexture,z=de(M),ae=re?e.TEXTURE_CUBE_MAP_POSITIVE_X+q:e.TEXTURE_2D,Se=M.depthTexture.format===or?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(M.depthTexture.format===dr)pt(M)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Se,ae,pe,0,z):e.framebufferTexture2D(e.FRAMEBUFFER,Se,ae,pe,0);else if(M.depthTexture.format===or)pt(M)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Se,ae,pe,0,z):e.framebufferTexture2D(e.FRAMEBUFFER,Se,ae,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ti(L){let M=r.get(L),q=L.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==L.depthTexture){let re=L.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),re){let Q=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,re.removeEventListener("dispose",Q)};re.addEventListener("dispose",Q),M.__depthDisposeCallback=Q}M.__boundDepthTexture=re}if(L.depthTexture&&!M.__autoAllocateDepthBuffer)if(q)for(let re=0;re<6;re++)hi(M.__webglFramebuffer[re],L,re);else L.texture.mipmaps.length>0?hi(M.__webglFramebuffer[0],L,0):hi(M.__webglFramebuffer,L,0);else if(q){M.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(i.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[re]),M.__webglDepthbuffer[re]===void 0)M.__webglDepthbuffer[re]=e.createRenderbuffer(),Ht(M.__webglDepthbuffer[re],L,!1);else{let Q=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,fe=M.__webglDepthbuffer[re];e.bindRenderbuffer(e.RENDERBUFFER,fe),e.framebufferRenderbuffer(e.FRAMEBUFFER,Q,e.RENDERBUFFER,fe)}}else if(L.texture.mipmaps.length>0?i.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=e.createRenderbuffer(),Ht(M.__webglDepthbuffer,L,!1);else{let re=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Q=M.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Q),e.framebufferRenderbuffer(e.FRAMEBUFFER,re,e.RENDERBUFFER,Q)}i.bindFramebuffer(e.FRAMEBUFFER,null)}function Ei(L,M,q){let re=r.get(L);M!==void 0&&Et(re.__webglFramebuffer,L,L.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),q!==void 0&&ti(L)}function V(L){let M=L.texture,q=r.get(L),re=r.get(M);L.addEventListener("dispose",I),N(L);let Q=L.textures,fe=L.isWebGLCubeRenderTarget===!0,pe=Q.length>1;if(pe||(re.__webglTexture===void 0&&(re.__webglTexture=e.createTexture()),re.__version=M.version,o.memory.textures++),fe){q.__webglFramebuffer=[];for(let z=0;z<6;z++)if(M.mipmaps.length>0){q.__webglFramebuffer[z]=[];for(let ae=0;ae<M.mipmaps.length;ae++)q.__webglFramebuffer[z][ae]=e.createFramebuffer()}else q.__webglFramebuffer[z]=e.createFramebuffer()}else{if(M.mipmaps.length>0){q.__webglFramebuffer=[];for(let z=0;z<M.mipmaps.length;z++)q.__webglFramebuffer[z]=e.createFramebuffer()}else q.__webglFramebuffer=e.createFramebuffer();if(pe)for(let z=0,ae=Q.length;z<ae;z++){let Se=r.get(Q[z]);Se.__webglTexture===void 0&&(Se.__webglTexture=e.createTexture(),o.memory.textures++)}if(L.samples>0&&pt(L)===!1){q.__webglMultisampledFramebuffer=e.createFramebuffer(),q.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let z=0;z<Q.length;z++){let ae=Q[z];q.__webglColorRenderbuffer[z]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,q.__webglColorRenderbuffer[z]);let Se=n.convert(ae.format,ae.colorSpace),Pe=n.convert(ae.type),O=b(ae.internalFormat,Se,Pe,ae.normalized,ae.colorSpace,L.isXRRenderTarget===!0),ne=de(L);e.renderbufferStorageMultisample(e.RENDERBUFFER,ne,O,L.width,L.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+z,e.RENDERBUFFER,q.__webglColorRenderbuffer[z])}e.bindRenderbuffer(e.RENDERBUFFER,null),L.depthBuffer&&(q.__webglDepthRenderbuffer=e.createRenderbuffer(),Ht(q.__webglDepthRenderbuffer,L,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(fe){i.bindTexture(e.TEXTURE_CUBE_MAP,re.__webglTexture),nt(e.TEXTURE_CUBE_MAP,M);for(let z=0;z<6;z++)if(M.mipmaps.length>0)for(let ae=0;ae<M.mipmaps.length;ae++)Et(q.__webglFramebuffer[z][ae],L,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+z,ae);else Et(q.__webglFramebuffer[z],L,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+z,0);U(M)?A(e.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),i.unbindTexture()}else if(pe){for(let z=0,ae=Q.length;z<ae;z++){let Se=Q[z],Pe=r.get(Se),O=e.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(O=L.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(O,Pe.__webglTexture),nt(O,Se),Et(q.__webglFramebuffer,L,Se,e.COLOR_ATTACHMENT0+z,O,0),U(Se)&&A(O)}i.unbindTexture()}else{let z=e.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(z=L.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(z,re.__webglTexture),nt(z,M),M.mipmaps.length>0)for(let ae=0;ae<M.mipmaps.length;ae++)Et(q.__webglFramebuffer[ae],L,M,e.COLOR_ATTACHMENT0,z,ae);else Et(q.__webglFramebuffer,L,M,e.COLOR_ATTACHMENT0,z,0);U(M)?A(z):M.mipmaps.length>0&&e.texParameteri(z,e.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),i.unbindTexture()}L.depthBuffer&&ti(L)}function wi(L){let M=L.textures;for(let q=0,re=M.length;q<re;q++){let Q=M[q];if(U(Q)&&Q.mipmapsAutoUpdate===!0){let fe=E(L),pe=r.get(Q).__webglTexture;i.bindTexture(fe,pe),A(fe),i.unbindTexture()}}}let lt=[];function It(L){if(L.samples>0){if(pt(L)===!1){let M=L.textures,q=L.width,re=L.height,Q=e.COLOR_BUFFER_BIT,fe=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,pe=r.get(L),z=M.length>1;if(z)for(let ae=0;ae<M.length;ae++)i.bindFramebuffer(e.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ae,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,pe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ae,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let ae=0;ae<M.length;ae++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Q|=e.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Q|=e.STENCIL_BUFFER_BIT)),z){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,pe.__webglColorRenderbuffer[ae]);let Se=r.get(M[ae]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Se,0)}e.blitFramebuffer(0,0,q,re,0,0,q,re,Q,e.NEAREST),l===!0&&(lt.length=0,lt.push(e.COLOR_ATTACHMENT0+ae),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&lt.push(fe),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,lt))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),z)for(let ae=0;ae<M.length;ae++){i.bindFramebuffer(e.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ae,e.RENDERBUFFER,pe.__webglColorRenderbuffer[ae]);let Se=r.get(M[ae]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,pe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ae,e.TEXTURE_2D,Se,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let M=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[M])}}}function de(L){return Math.min(a.maxSamples,L.samples)}function pt(L){let M=r.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ue(L){let M=o.render.frame;c.get(L)!==M&&(c.set(L,M),L.update())}function He(L,M){let q=L.colorSpace,re=L.format,Q=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||q!==Aa&&q!==wr&&(Qe.getTransfer(q)===st?(re!==Wi||Q!==_i)&&Fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ke("WebGLTextures: Unsupported texture color space:",q)),M}function $t(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(h.width=L.naturalWidth||L.width,h.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(h.width=L.displayWidth,h.height=L.displayHeight):(h.width=L.width,h.height=L.height),h}this.allocateTextureUnit=Z,this.resetTextureUnits=Y,this.getTextureUnits=oe,this.setTextureUnits=ue,this.setTexture2D=ce,this.setTexture2DArray=be,this.setTexture3D=xe,this.setTextureCube=se,this.rebindTextures=Ei,this.setupRenderTarget=V,this.updateRenderTargetMipmap=wi,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=ti,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=pt,this.dispose=k}function c1(e,t){function i(r,a=wr){let n,o=Qe.getTransfer(a);if(r===_i)return e.UNSIGNED_BYTE;if(r===Cl)return e.UNSIGNED_SHORT_4_4_4_4;if(r===Pl)return e.UNSIGNED_SHORT_5_5_5_1;if(r===hu)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===cu)return e.UNSIGNED_INT_10F_11F_11F_REV;if(r===ou)return e.BYTE;if(r===lu)return e.SHORT;if(r===an)return e.UNSIGNED_SHORT;if(r===Rl)return e.INT;if(r===ji)return e.UNSIGNED_INT;if(r===Mi)return e.FLOAT;if(r===qi)return e.HALF_FLOAT;if(r===uu)return e.ALPHA;if(r===du)return e.RGB;if(r===Wi)return e.RGBA;if(r===dr)return e.DEPTH_COMPONENT;if(r===or)return e.DEPTH_STENCIL;if(r===Ll)return e.RED;if(r===Nl)return e.RED_INTEGER;if(r===qr)return e.RG;if(r===Dl)return e.RG_INTEGER;if(r===Ul)return e.RGBA_INTEGER;if(r===fs||r===ms||r===gs||r===vs)if(o===st)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(r===fs)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===ms)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===gs)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===vs)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(r===fs)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===ms)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===gs)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===vs)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===qo||r===$o||r===Yo||r===Ko)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(r===qo)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===$o)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Yo)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Ko)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Jo||r===Zo||r===Qo||r===el||r===tl||r===xs||r===il)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(r===Jo||r===Zo)return o===st?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(r===Qo)return o===st?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC;if(r===el)return n.COMPRESSED_R11_EAC;if(r===tl)return n.COMPRESSED_SIGNED_R11_EAC;if(r===xs)return n.COMPRESSED_RG11_EAC;if(r===il)return n.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===rl||r===al||r===nl||r===sl||r===ol||r===ll||r===hl||r===cl||r===ul||r===dl||r===pl||r===fl||r===ml||r===gl)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(r===rl)return o===st?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===al)return o===st?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===nl)return o===st?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===sl)return o===st?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===ol)return o===st?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===ll)return o===st?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===hl)return o===st?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===cl)return o===st?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===ul)return o===st?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===dl)return o===st?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===pl)return o===st?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===fl)return o===st?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===ml)return o===st?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===gl)return o===st?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===vl||r===_l||r===Ml)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(r===vl)return o===st?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===_l)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Ml)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===xl||r===Sl||r===Ss||r===yl)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(r===xl)return n.COMPRESSED_RED_RGTC1_EXT;if(r===Sl)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Ss)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===yl)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===wa?e.UNSIGNED_INT_24_8:e[r]!==void 0?e[r]:null}return{convert:i}}var u1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,d1=`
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

}`,p1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ku(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Bt({vertexShader:u1,fragmentShader:d1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xt(new Na(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},f1=class extends $r{constructor(e,t){super();let i=this,r=null,a=1,n=null,o="local-floor",s=1,l=null,h=null,c=null,p=null,u=null,g=null,_=typeof XRWebGLBinding<"u",v=new p1,f={},d=t.getContextAttributes(),w=null,U=null,A=[],E=[],b=new et,m=null,y=null,N=new di;N.viewport=new bt;let T=new di;T.viewport=new bt;let P=[N,T],I=new dm,F=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let te=A[Z];return te===void 0&&(te=new So,A[Z]=te),te.getTargetRaySpace()},this.getControllerGrip=function(Z){let te=A[Z];return te===void 0&&(te=new So,A[Z]=te),te.getGripSpace()},this.getHand=function(Z){let te=A[Z];return te===void 0&&(te=new So,A[Z]=te),te.getHandSpace()};function k(Z){let te=E.indexOf(Z.inputSource);if(te===-1)return;let ce=A[te];ce!==void 0&&(ce.update(Z.inputSource,Z.frame,l||n),ce.dispatchEvent({type:Z.type,data:Z.inputSource}))}function G(){r.removeEventListener("select",k),r.removeEventListener("selectstart",k),r.removeEventListener("selectend",k),r.removeEventListener("squeeze",k),r.removeEventListener("squeezestart",k),r.removeEventListener("squeezeend",k),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",D);for(let Z=0;Z<A.length;Z++){let te=E[Z];te!==null&&(E[Z]=null,A[Z].disconnect(te))}F=null,R=null,v.reset();for(let Z in f)delete f[Z];if(e.setRenderTarget(w),u=null,p=null,c=null,r=null,U=null,ue.stop(),i.isPresenting=!1,e.setPixelRatio(m),e.setSize(b.width,b.height,!1),y!==null){let Z=y.camera;Z.fov=y.fov,Z.zoom=y.zoom,Z.updateProjectionMatrix(),y=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){a=Z,i.isPresenting===!0&&Fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return c===null&&_&&(c=new XRWebGLBinding(r,t)),c},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(w=e.getRenderTarget(),r.addEventListener("select",k),r.addEventListener("selectstart",k),r.addEventListener("selectend",k),r.addEventListener("squeeze",k),r.addEventListener("squeezestart",k),r.addEventListener("squeezeend",k),r.addEventListener("end",G),r.addEventListener("inputsourceschange",D),d.xrCompatible!==!0&&await t.makeXRCompatible(),m=e.getPixelRatio(),e.getSize(b),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let te=null,ce=null,be=null;d.depth&&(be=d.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=d.stencil?or:dr,ce=d.stencil?wa:ji);let xe={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:a};c=this.getBinding(),p=c.createProjectionLayer(xe),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),U=new Xi(p.textureWidth,p.textureHeight,{format:Wi,type:_i,depthTexture:new Ca(p.textureWidth,p.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:d.stencil,colorSpace:e.outputColorSpace,samples:d.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let te={antialias:d.antialias,alpha:!0,depth:d.depth,stencil:d.stencil,framebufferScaleFactor:a};u=new XRWebGLLayer(r,t,te),r.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),U=new Xi(u.framebufferWidth,u.framebufferHeight,{format:Wi,type:_i,colorSpace:e.outputColorSpace,stencilBuffer:d.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}U.isXRRenderTarget=!0,this.setFoveation(s),l=null,n=await r.requestReferenceSpace(o),ue.setContext(r),ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function D(Z){for(let te=0;te<Z.removed.length;te++){let ce=Z.removed[te],be=E.indexOf(ce);be>=0&&(E[be]=null,A[be].disconnect(ce))}for(let te=0;te<Z.added.length;te++){let ce=Z.added[te],be=E.indexOf(ce);if(be===-1){for(let se=0;se<A.length;se++)if(se>=E.length){E.push(ce),be=se;break}else if(E[se]===null){E[se]=ce,be=se;break}if(be===-1)break}let xe=A[be];xe&&xe.connect(ce)}}function X(Z,te){te===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(te.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let te=Z.near,ce=Z.far;v.texture!==null&&(v.depthNear>0&&(te=v.depthNear),v.depthFar>0&&(ce=v.depthFar)),I.near=T.near=N.near=te,I.far=T.far=N.far=ce,(F!==I.near||R!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),F=I.near,R=I.far),I.layers.mask=Z.layers.mask|6,N.layers.mask=I.layers.mask&-5,T.layers.mask=I.layers.mask&-3;let be=Z.parent,xe=I.cameras;X(I,be);for(let se=0;se<xe.length;se++)X(xe[se],be);I.projectionMatrix.copy(N.projectionMatrix),I.projectionMatrixInverse.copy(N.projectionMatrixInverse),y===null&&Z.isPerspectiveCamera&&(y={camera:Z,fov:Z.fov,zoom:Z.zoom}),W(Z,I,be)};function W(Z,te,ce){ce===null?Z.matrix.copy(te.matrixWorld):(Z.matrix.copy(ce.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(te.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(te.projectionMatrix),Z.projectionMatrixInverse.copy(te.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Tl*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(p===null&&u===null))return s},this.setFoveation=function(Z){s=Z,p!==null&&(p.fixedFoveation=Z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(I)},this.getCameraTexture=function(Z){return f[Z]};let Y=null;function oe(Z,te){if(h=te.getViewerPose(l||n),g=te,h!==null){let ce=h.views;u!==null&&(e.setRenderTargetFramebuffer(U,u.framebuffer),e.setRenderTarget(U));let be=!1;ce.length!==I.cameras.length&&(I.cameras.length=0,be=!0);for(let se=0;se<ce.length;se++){let Be=ce[se],qe=null;if(u!==null)qe=u.getViewport(Be);else{let nt=c.getViewSubImage(p,Be);qe=nt.viewport,se===0&&(e.setRenderTargetTextures(U,nt.colorTexture,nt.depthStencilTexture),e.setRenderTarget(U))}let Ce=P[se];Ce===void 0&&(Ce=new di,Ce.layers.enable(se),Ce.viewport=new bt,P[se]=Ce),Ce.matrix.fromArray(Be.transform.matrix),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.projectionMatrix.fromArray(Be.projectionMatrix),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert(),Ce.viewport.set(qe.x,qe.y,qe.width,qe.height),se===0&&(I.matrix.copy(Ce.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),be===!0&&I.cameras.push(Ce)}let xe=r.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){c=i.getBinding();let se=c.getDepthInformation(ce[0]);se&&se.isValid&&se.texture&&v.init(se,r.renderState)}if(xe&&xe.includes("camera-access")&&_){e.state.unbindTexture(),c=i.getBinding();for(let se=0;se<ce.length;se++){let Be=ce[se].camera;if(Be){let qe=f[Be];qe||(qe=new ku,f[Be]=qe);let Ce=c.getCameraImage(Be);qe.sourceTexture=Ce}}}}for(let ce=0;ce<A.length;ce++){let be=E[ce],xe=A[ce];be!==null&&xe!==void 0&&xe.update(be,te,l||n)}Y&&Y(Z,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),g=null}let ue=new ju;ue.setAnimationLoop(oe),this.setAnimationLoop=function(Z){Y=Z},this.dispose=function(){}}},m1=new dt,ad=new ze;ad.set(-1,0,0,0,1,0,0,0,1);function g1(e,t){function i(f,d){f.matrixAutoUpdate===!0&&f.updateMatrix(),d.value.copy(f.matrix)}function r(f,d){d.color.getRGB(f.fogColor.value,Hu(e)),d.isFog?(f.fogNear.value=d.near,f.fogFar.value=d.far):d.isFogExp2&&(f.fogDensity.value=d.density)}function a(f,d,w,U,A){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?n(f,d):d.isMeshLambertMaterial?(n(f,d),d.envMap&&(f.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(n(f,d),p(f,d)):d.isMeshPhongMaterial?(n(f,d),c(f,d),d.envMap&&(f.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(n(f,d),u(f,d),d.isMeshPhysicalMaterial&&g(f,d,A)):d.isMeshMatcapMaterial?(n(f,d),_(f,d)):d.isMeshDepthMaterial?n(f,d):d.isMeshDistanceMaterial?(n(f,d),v(f,d)):d.isMeshNormalMaterial?n(f,d):d.isLineBasicMaterial?(o(f,d),d.isLineDashedMaterial&&s(f,d)):d.isPointsMaterial?l(f,d,w,U):d.isSpriteMaterial?h(f,d):d.isShadowMaterial?(f.color.value.copy(d.color),f.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function n(f,d){f.opacity.value=d.opacity,d.color&&f.diffuse.value.copy(d.color),d.emissive&&f.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(f.map.value=d.map,i(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,i(d.alphaMap,f.alphaMapTransform)),d.bumpMap&&(f.bumpMap.value=d.bumpMap,i(d.bumpMap,f.bumpMapTransform),f.bumpScale.value=d.bumpScale,d.side===Qt&&(f.bumpScale.value*=-1)),d.normalMap&&(f.normalMap.value=d.normalMap,i(d.normalMap,f.normalMapTransform),f.normalScale.value.copy(d.normalScale),d.side===Qt&&f.normalScale.value.negate()),d.displacementMap&&(f.displacementMap.value=d.displacementMap,i(d.displacementMap,f.displacementMapTransform),f.displacementScale.value=d.displacementScale,f.displacementBias.value=d.displacementBias),d.emissiveMap&&(f.emissiveMap.value=d.emissiveMap,i(d.emissiveMap,f.emissiveMapTransform)),d.specularMap&&(f.specularMap.value=d.specularMap,i(d.specularMap,f.specularMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest);let w=t.get(d),U=w.envMap,A=w.envMapRotation;U&&(f.envMap.value=U,f.envMapRotation.value.setFromMatrix4(m1.makeRotationFromEuler(A)).transpose(),U.isCubeTexture&&U.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(ad),f.reflectivity.value=d.reflectivity,f.ior.value=d.ior,f.refractionRatio.value=d.refractionRatio),d.lightMap&&(f.lightMap.value=d.lightMap,f.lightMapIntensity.value=d.lightMapIntensity,i(d.lightMap,f.lightMapTransform)),d.aoMap&&(f.aoMap.value=d.aoMap,f.aoMapIntensity.value=d.aoMapIntensity,i(d.aoMap,f.aoMapTransform))}function o(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,d.map&&(f.map.value=d.map,i(d.map,f.mapTransform))}function s(f,d){f.dashSize.value=d.dashSize,f.totalSize.value=d.dashSize+d.gapSize,f.scale.value=d.scale}function l(f,d,w,U){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.size.value=d.size*w,f.scale.value=U*.5,d.map&&(f.map.value=d.map,i(d.map,f.uvTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,i(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function h(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.rotation.value=d.rotation,d.map&&(f.map.value=d.map,i(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,i(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function c(f,d){f.specular.value.copy(d.specular),f.shininess.value=Math.max(d.shininess,1e-4)}function p(f,d){d.gradientMap&&(f.gradientMap.value=d.gradientMap)}function u(f,d){f.metalness.value=d.metalness,d.metalnessMap&&(f.metalnessMap.value=d.metalnessMap,i(d.metalnessMap,f.metalnessMapTransform)),f.roughness.value=d.roughness,d.roughnessMap&&(f.roughnessMap.value=d.roughnessMap,i(d.roughnessMap,f.roughnessMapTransform)),d.envMap&&(f.envMapIntensity.value=d.envMapIntensity)}function g(f,d,w){f.ior.value=d.ior,d.diffuseRoughness>0&&(f.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=d.diffuseRoughnessMap,i(d.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),d.sheen>0&&(f.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),f.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(f.sheenColorMap.value=d.sheenColorMap,i(d.sheenColorMap,f.sheenColorMapTransform)),d.sheenRoughnessMap&&(f.sheenRoughnessMap.value=d.sheenRoughnessMap,i(d.sheenRoughnessMap,f.sheenRoughnessMapTransform))),d.clearcoat>0&&(f.clearcoat.value=d.clearcoat,f.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(f.clearcoatMap.value=d.clearcoatMap,i(d.clearcoatMap,f.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,i(d.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(f.clearcoatNormalMap.value=d.clearcoatNormalMap,i(d.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Qt&&f.clearcoatNormalScale.value.negate())),d.dispersion>0&&(f.dispersion.value=d.dispersion),d.retroreflectivity>0&&(f.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(f.iridescence.value=d.iridescence,f.iridescenceIOR.value=d.iridescenceIOR,f.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(f.iridescenceMap.value=d.iridescenceMap,i(d.iridescenceMap,f.iridescenceMapTransform)),d.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=d.iridescenceThicknessMap,i(d.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),d.transmission>0&&(f.transmission.value=d.transmission,f.transmissionSamplerMap.value=w.texture,f.transmissionSamplerSize.value.set(w.width,w.height),d.transmissionMap&&(f.transmissionMap.value=d.transmissionMap,i(d.transmissionMap,f.transmissionMapTransform)),f.thickness.value=d.thickness,d.thicknessMap&&(f.thicknessMap.value=d.thicknessMap,i(d.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=d.attenuationDistance,f.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(f.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(f.anisotropyMap.value=d.anisotropyMap,i(d.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=d.specularIntensity,f.specularColor.value.copy(d.specularColor),d.specularColorMap&&(f.specularColorMap.value=d.specularColorMap,i(d.specularColorMap,f.specularColorMapTransform)),d.specularIntensityMap&&(f.specularIntensityMap.value=d.specularIntensityMap,i(d.specularIntensityMap,f.specularIntensityMapTransform))}function _(f,d){d.matcap&&(f.matcap.value=d.matcap)}function v(f,d){let w=t.get(d).light;f.referencePosition.value.setFromMatrixPosition(w.matrixWorld),f.nearDistance.value=w.shadow.camera.near,f.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function v1(e,t,i,r){let a={},n={};function o(w,U){let A=U.program;r.uniformBlockBinding(w,A,a[w.id])}function s(w,U){let A=a[w.id];A===void 0&&(_(w),A=l(w),a[w.id]=A,w.addEventListener("dispose",f));let E=U.program;r.updateUBOMapping(w,E);let b=t.render.frame;n[w.id]!==b&&(h(w),n[w.id]=b)}function l(w){let U=e.createBuffer(),A=w.__size,E=w.usage;return e.bindBuffer(e.UNIFORM_BUFFER,U),e.bufferData(e.UNIFORM_BUFFER,A,E),e.bindBuffer(e.UNIFORM_BUFFER,null),U}function h(w){let U=a[w.id],A=w.uniforms,E=w.__cache;e.bindBuffer(e.UNIFORM_BUFFER,U);for(let b=0,m=A.length;b<m;b++){let y=A[b];if(Array.isArray(y))for(let N=0,T=y.length;N<T;N++)c(y[N],b,N,E);else c(y,b,0,E)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function c(w,U,A,E){if(u(w,U,A,E)===!0){let b=w.__offset,m=w.value;if(Array.isArray(m)){let y=0;for(let N=0;N<m.length;N++){let T=m[N],P=v(T,!0);p(T,w.__data,y),y+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else p(m,w.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,b,w.__data)}}function p(w,U,A){typeof w=="number"||typeof w=="boolean"?U[A]=w:w.isMatrix3?(U[A]=w.elements[0],U[A+1]=w.elements[1],U[A+2]=w.elements[2],U[A+3]=0,U[A+4]=w.elements[3],U[A+5]=w.elements[4],U[A+6]=w.elements[5],U[A+7]=0,U[A+8]=w.elements[6],U[A+9]=w.elements[7],U[A+10]=w.elements[8],U[A+11]=0):ArrayBuffer.isView(w)?U.set(w.subarray(0,U.length-A),A):w.toArray(U,A)}function u(w,U,A,E){let b=w.value,m=U+"_"+A;if(Array.isArray(b)){E[m]===void 0&&(E[m]=[]);let y=E[m],N=!1;for(let T=0;T<b.length;T++)g(b[T],y,T)===!0&&(N=!0);return N}return g(b,E,m)}function g(w,U,A){if(U[A]===void 0)return typeof w=="number"||typeof w=="boolean"?U[A]=w:ArrayBuffer.isView(w)?U[A]=w.slice():U[A]=w.clone(),!0;{let E=U[A];if(typeof w=="number"||typeof w=="boolean"){if(E!==w)return U[A]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(E.equals(w)===!1)return E.copy(w),!0}}return!1}function _(w){let U=w.uniforms,A=0,E=16;for(let m=0,y=U.length;m<y;m++){let N=Array.isArray(U[m])?U[m]:[U[m]];for(let T=0,P=N.length;T<P;T++){let I=N[T],F=Array.isArray(I.value)?I.value:[I.value],R=Array.isArray(U[m])||Array.isArray(I.value),k=A;for(let D=0,X=F.length;D<X;D++){let W=F[D],Y=v(W,R),oe=A%E,ue=oe%Y.boundary,Z=oe+ue;A+=ue,Z!==0&&E-Z<Y.storage&&(A+=E-Z),D===0&&(k=A),A+=Y.storage}let G=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new G((A-k)/Float32Array.BYTES_PER_ELEMENT),I.__offset=k}}let b=A%E;return b>0&&(A+=E-b),w.__size=A,w.__cache={},this}function v(w,U){let A={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(A.boundary=4,A.storage=4):w.isVector2?(A.boundary=8,A.storage=8):w.isVector3||w.isColor?(A.boundary=16,A.storage=12):w.isVector4?(A.boundary=16,A.storage=16):w.isMatrix3?(A.boundary=16,A.storage=48):w.isMatrix4?(A.boundary=16,A.storage=64):w.isTexture?Fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(A.boundary=16,A.storage=w.byteLength):Fe("WebGLRenderer: Unsupported uniform value type.",w),U===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function f(w){let U=w.target;U.removeEventListener("dispose",f),e.deleteBuffer(a[U.id]),delete a[U.id],delete n[U.id]}function d(){for(let w in a)e.deleteBuffer(a[w]);a={},n={}}return{bind:o,update:s,dispose:d}}var _1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hi=null;function M1(){return Hi===null&&(Hi=new Nu(_1,16,16,qr,qi),Hi.name="DFG_LUT",Hi.minFilter=si,Hi.magFilter=si,Hi.wrapS=lr,Hi.wrapT=lr,Hi.generateMipmaps=!1,Hi.needsUpdate=!0),Hi}var nd=class{constructor(e={}){let{canvas:t=pf(),context:i=null,depth:r=!0,stencil:a=!1,alpha:n=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:p=!1,outputBufferType:u=_i}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=n;let _=u,v=new Set([Ul,Dl,Nl]),f=new Set([_i,ji,an,wa,Cl,Pl]),d=new Uint32Array(4),w=new Int32Array(4),U={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,E=null,b=[],m=[],y=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,T=!1,P=null,I=null,F=null,R=null;this._outputColorSpace=vi;let k=0,G=0,D=null,X=-1,W=null,Y=new bt,oe=new bt,ue=null,Z=new De(0),te=0,ce=t.width,be=t.height,xe=1,se=null,Be=null,qe=new bt(0,0,ce,be),Ce=new bt(0,0,ce,be),nt=!1,qt=new ws,Rt=new Vf,Ct=!1,Gt=!1,Ti=new dt,Et=new K,Ht=new bt,hi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ti=!1;function Ei(){return D===null?xe:1}let V=i;function wi(x,B){return t.getContext(x,B)}let lt,It,de,pt,Ue,He,$t,L,M,q,re,Q,fe,pe,z,ae,Se,Pe,O,ne,ee,he,Te;try{let x={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r188"),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",$e,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),V===null){let B="webgl2";if(V=wi(B,x),V===null)throw wi(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Me()}catch(x){throw t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),ke("WebGLRenderer: "+x.message),x}function Me(){lt=new bv(V),lt.init(),ee=new c1(V,lt),It=new dv(V,lt,e,ee),de=new l1(V,lt),It.reversedDepthBuffer&&p&&de.buffers.depth.setReversed(!0),I=V.createFramebuffer(),F=V.createFramebuffer(),R=V.createFramebuffer(),pt=new wv(V),Ue=new $_,He=new h1(V,lt,de,Ue,It,ee,pt),$t=new yv(N),L=new Tm(V),he=new cv(V,L),M=new Tv(V,L,pt,he),q=new Rv(V,M,L,he,pt),Pe=new Av(V,It,He),z=new pv(Ue),re=new q_(N,$t,lt,It,he,z),Q=new g1(N,Ue),fe=new K_,pe=new i1(lt),Se=new hv(N,$t,de,q,g,s),ae=new o1(N,q,It),Te=new v1(V,pt,It,de),O=new uv(V,lt,pt),ne=new Ev(V,lt,pt),pt.programs=re.programs,N.capabilities=It,N.extensions=lt,N.properties=Ue,N.renderLists=fe,N.shadowMap=ae,N.state=de,N.info=pt}_!==_i&&(y=new Pv(_,t.width,t.height,o,r,a));let ie=new f1(N,V);this.xr=ie,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let x=lt.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=lt.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(x){x===void 0||x===xe||(xe=x,this.setSize(ce,be,!1))},this.getSize=function(x){return x.set(ce,be)},this.setSize=function(x,B,J=!0){if(ie.isPresenting){Fe("WebGLRenderer: Can't change size while VR device is presenting.");return}ce=x,be=B,t.width=Math.floor(x*xe),t.height=Math.floor(B*xe),J===!0&&(t.style.width=x+"px",t.style.height=B+"px"),y!==null&&y.setSize(t.width,t.height),this.setViewport(0,0,x,B)},this.getDrawingBufferSize=function(x){return x.set(ce*xe,be*xe).floor()},this.setDrawingBufferSize=function(x,B,J){ce=x,be=B,xe=J,t.width=Math.floor(x*J),t.height=Math.floor(B*J),y!==null&&y.setSize(t.width,t.height),this.setViewport(0,0,x,B)},this.setEffects=function(x){if(_===_i){ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let B=0;B<x.length;B++)if(x[B].isOutputPass===!0){Fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(Y)},this.getViewport=function(x){return x.copy(qe)},this.setViewport=function(x,B,J,$){x.isVector4?qe.set(x.x,x.y,x.z,x.w):qe.set(x,B,J,$),de.viewport(Y.copy(qe).multiplyScalar(Ei()).round())},this.getScissor=function(x){return x.copy(Ce)},this.setScissor=function(x,B,J,$){x.isVector4?Ce.set(x.x,x.y,x.z,x.w):Ce.set(x,B,J,$),de.scissor(oe.copy(Ce).multiplyScalar(Ei()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(x){de.setScissorTest(nt=x)},this.setOpaqueSort=function(x){se=x},this.setTransparentSort=function(x){Be=x},this.getClearColor=function(x){return x.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(x=!0,B=!0,J=!0){let $=0;if(x){let j=!1;if(D!==null){let le=D.texture.format;j=v.has(le)}if(j){let le=D.texture.type,ge=f.has(le),me=Se.getClearColor(),Ee=Se.getClearAlpha(),Ie=me.r,We=me.g,it=me.b;ge?(d[0]=Ie,d[1]=We,d[2]=it,d[3]=Ee,V.clearBufferuiv(V.COLOR,0,d)):(w[0]=Ie,w[1]=We,w[2]=it,w[3]=Ee,V.clearBufferiv(V.COLOR,0,w))}else $|=V.COLOR_BUFFER_BIT}B&&($|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&($|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&V.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),P=x},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),y!==null&&y.dispose(),Se.dispose(),fe.dispose(),pe.dispose(),He.dispose(),Ue.dispose(),$t.dispose(),q.dispose(),M.dispose(),he.dispose(),Te.dispose(),re.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",vh),ie.removeEventListener("sessionend",_h),Ur.stop()};function Le(x){x.preventDefault(),Jh("WebGLRenderer: Context Lost."),T=!0}function $e(){Jh("WebGLRenderer: Context Restored."),T=!1;let x=pt.autoReset,B=ae.enabled,J=ae.autoUpdate,$=ae.needsUpdate,j=ae.type;Me(),pt.autoReset=x,ae.enabled=B,ae.autoUpdate=J,ae.needsUpdate=$,ae.type=j}function Ne(x){ke("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function ye(x){let B=x.target;B.removeEventListener("dispose",ye),tt(B)}function tt(x){ht(x),Ue.remove(x)}function ht(x){let B=Ue.get(x).programs;B!==void 0&&(B.forEach(function(J){re.releaseProgram(J)}),(x.isShaderMaterial||x.isNodeMaterial)&&re.releaseShaderCache(x))}this.renderBufferDirect=function(x,B,J,$,j,le){B===null&&(B=hi);let ge=j.isMesh&&j.matrixWorld.determinantAffine()<0,me=fp(x,B,J,$,j);de.setMaterial($,ge);let Ee=J.index,Ie=1;if($.wireframe===!0){if(Ee=M.getWireframeAttribute(J),Ee===void 0)return;Ie=2}let We=J.drawRange,it=J.attributes.position,Ae=We.start*Ie,at=(We.start+We.count)*Ie;le!==null&&(Ae=Math.max(Ae,le.start*Ie),at=Math.min(at,(le.start+le.count)*Ie)),Ee!==null?(Ae=Math.max(Ae,0),at=Math.min(at,Ee.count)):it!=null&&(Ae=Math.max(Ae,0),at=Math.min(at,it.count));let Mt=at-Ae;if(Mt<0||Mt===1/0)return;he.setup(j,$,me,J,Ee);let ct,ft=O;if(Ee!==null&&(ct=L.get(Ee),ft=ne,ft.setIndex(ct)),j.isMesh)$.wireframe===!0?(de.setLineWidth($.wireframeLinewidth*Ei()),ft.setMode(V.LINES)):ft.setMode(V.TRIANGLES);else if(j.isLine){let xt=$.linewidth;xt===void 0&&(xt=1),de.setLineWidth(xt*Ei()),j.isLineSegments?ft.setMode(V.LINES):j.isLineLoop?ft.setMode(V.LINE_LOOP):ft.setMode(V.LINE_STRIP)}else j.isPoints?ft.setMode(V.POINTS):j.isSprite&&ft.setMode(V.TRIANGLES);if(j.isBatchedMesh)if(lt.get("WEBGL_multi_draw"))ft.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let xt=j._multiDrawStarts,Re=j._multiDrawCounts,ii=j._multiDrawCount,Ir=Ee?L.get(Ee).bytesPerElement:1,Or=Ue.get($).currentProgram.getUniforms();for(let Yt=0;Yt<ii;Yt++)Or.setValue(V,"_gl_DrawID",Yt),ft.render(xt[Yt]/Ir,Re[Yt])}else if(j.isInstancedMesh)ft.renderInstances(Ae,Mt,j.count);else if(J.isInstancedBufferGeometry){let xt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Re=Math.min(J.instanceCount,xt);ft.renderInstances(Ae,Mt,Re)}else ft.render(Ae,Mt)};function gh(x,B,J,$){P!==null&&x.isNodeMaterial&&P.setObject($,x),Ct===!0&&z.setState(x,J,!1),x.transparent===!0&&x.side===pi&&x.forceSinglePass===!1?(x.side=Qt,x.needsUpdate=!0,Ha(x,B,$),x.side=Xr,x.needsUpdate=!0,Ha(x,B,$),x.side=pi):Ha(x,B,$)}this.compile=function(x,B,J=null){J===null&&(J=x),P!==null&&P.renderStart(x,B,J),E=pe.get(J),E.init(B),m.push(E),J.traverseVisible(function(j){j.isLight&&j.layers.test(B.layers)&&(E.pushLight(j),j.castShadow&&E.pushShadow(j))}),x!==J&&x.traverseVisible(function(j){j.isLight&&j.layers.test(B.layers)&&(E.pushLight(j),j.castShadow&&E.pushShadow(j))}),E.setupLights(),P!==null&&P.updateLights(E.state.lightsArray),Gt=this.localClippingEnabled,Ct=z.init(this.clippingPlanes,Gt),Ct===!0&&z.setGlobalState(this.clippingPlanes,B),P!==null&&ae.render(E.state.shadowsArray,J,B);let $=new Set;return x.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let le=j.material;if(le)if(Array.isArray(le))for(let ge=0;ge<le.length;ge++){let me=le[ge];gh(me,J,B,j),$.add(me)}else gh(le,J,B,j),$.add(le)}),E=m.pop(),P!==null&&P.renderEnd(),$},this.compileAsync=function(x,B,J=null){let $=this.compile(x,B,J);return new Promise(j=>{function le(){if($.forEach(function(ge){let me=Ue.get(ge).currentProgram;(me===void 0||me.isReady())&&$.delete(ge)}),$.size===0){j(x);return}setTimeout(le,10)}lt.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let Ks=null;function dp(x){Ks&&Ks(x)}function vh(){Ur.stop()}function _h(){Ur.start()}let Ur=new ju;Ur.setAnimationLoop(dp),typeof self<"u"&&Ur.setContext(self),this.setAnimationLoop=function(x){Ks=x,ie.setAnimationLoop(x),x===null?Ur.stop():Ur.start()},ie.addEventListener("sessionstart",vh),ie.addEventListener("sessionend",_h),this.render=function(x,B){if(B!==void 0&&B.isCamera!==!0){ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;P!==null&&P.renderStart(x,B);let J=ie.enabled===!0&&ie.isPresenting===!0,$=y!==null&&(D===null||J)&&y.begin(N,D);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(y===null||y.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(B),B=ie.getCamera()),x.isScene===!0&&x.onBeforeRender(N,x,B,D),E=pe.get(x,m.length),E.init(B),E.state.textureUnits=He.getTextureUnits(),m.push(E),Ti.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?Rt.setFromArrayCamera(B):qt.setFromProjectionMatrix(Ti,Di,B.reversedDepth),Gt=this.localClippingEnabled,Ct=z.init(this.clippingPlanes,Gt),A=fe.get(x,b.length),A.init(),b.push(A),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let le=N.xr.getDepthSensingMesh();le!==null&&Js(le,B,-1/0,N.sortObjects)}Js(x,B,0,N.sortObjects),A.finish(),P!==null&&P.updateLights(E.state.lightsArray),N.sortObjects===!0&&A.sort(se,Be),ti=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,ti&&Se.addToRenderList(A,x),this.info.autoReset===!0&&this.info.reset(),Ct===!0&&z.beginShadows();let j=E.state.shadowsArray;if(ae.render(j,x,B),Ct===!0&&z.endShadows(),($&&y.hasRenderPass())===!1){let le=A.opaque,ge=A.transmissive;if(E.setupLights(),B.isArrayCamera){let me=B.cameras;if(ge.length>0)for(let Ee=0,Ie=me.length;Ee<Ie;Ee++){let We=me[Ee];xh(le,ge,x,We)}ti&&Se.render(x);for(let Ee=0,Ie=me.length;Ee<Ie;Ee++){let We=me[Ee];Mh(A,x,We,We.viewport)}}else ge.length>0&&xh(le,ge,x,B),ti&&Se.render(x),Mh(A,x,B)}D!==null&&G===0&&(He.updateMultisampleRenderTarget(D),He.updateRenderTargetMipmap(D)),$&&y.end(N),x.isScene===!0&&x.onAfterRender(N,x,B),he.resetDefaultState(),X=-1,W=null,m.pop(),m.length>0?(E=m[m.length-1],He.setTextureUnits(E.state.textureUnits),Ct===!0&&z.setGlobalState(N.clippingPlanes,E.state.camera)):E=null,b.pop(),b.length>0?A=b[b.length-1]:A=null,P!==null&&P.renderEnd()};function Js(x,B,J,$){if(x.visible===!1)return;if(x.layers.test(B.layers)){if(x.isGroup)J=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(B);else if(x.isLight)E.pushLight(x),x.castShadow&&E.pushShadow(x);else if(x.isSprite){let le=B.isArrayCamera?Rt:qt;if(!x.frustumCulled||x.intersectsFrustum(le)){$&&Ht.setFromMatrixPosition(x.matrixWorld).applyMatrix4(Ti);let ge=q.update(x),me=x.material;me.visible&&A.push(x,ge,me,J,Ht.z,null,B)}}else if(x.isMesh||x.isLine||x.isPoints){let le=B.isArrayCamera?Rt:qt;if(!x.frustumCulled||x.intersectsFrustum(le)){let ge=q.update(x),me=x.material;if($&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Ht.copy(x.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Ht.copy(ge.boundingSphere.center)),Ht.applyMatrix4(x.matrixWorld).applyMatrix4(Ti)),Array.isArray(me)){let Ee=ge.groups;for(let Ie=0,We=Ee.length;Ie<We;Ie++){let it=Ee[Ie],Ae=me[it.materialIndex];Ae&&Ae.visible&&A.push(x,ge,Ae,J,Ht.z,it,B)}}else me.visible&&A.push(x,ge,me,J,Ht.z,null,B)}}}let j=x.children;for(let le=0,ge=j.length;le<ge;le++)Js(j[le],B,J,$)}function Mh(x,B,J,$){let{opaque:j,transmissive:le,transparent:ge}=x;E.setupLightsView(J),Ct===!0&&z.setGlobalState(N.clippingPlanes,J),$&&de.viewport(Y.copy($)),j.length>0&&An(j,B,J),le.length>0&&An(le,B,J),ge.length>0&&An(ge,B,J),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function xh(x,B,J,$){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[$.id]===void 0){let it=lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[$.id]=new Xi(1,1,{generateMipmaps:!0,type:it?qi:_i,minFilter:Ea,samples:Math.max(4,It.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qe.workingColorSpace})}let j=E.state.transmissionRenderTarget[$.id],le=$.viewport||Y;j.setSize(le.z*N.transmissionResolutionScale,le.w*N.transmissionResolutionScale);let ge=N.getRenderTarget(),me=N.getActiveCubeFace(),Ee=N.getActiveMipmapLevel();N.setRenderTarget(j),N.getClearColor(Z),te=N.getClearAlpha(),te<1&&N.setClearColor(16777215,.5),N.clear(),ti&&Se.render(J);let Ie=N.toneMapping;N.toneMapping=cr;let We=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),E.setupLightsView($),Ct===!0&&z.setGlobalState(N.clippingPlanes,$),An(x,J,$),He.updateMultisampleRenderTarget(j),He.updateRenderTargetMipmap(j),lt.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let Ae=0,at=B.length;Ae<at;Ae++){let Mt=B[Ae],{object:ct,geometry:ft,material:xt,group:Re}=Mt;if(xt.side===pi&&ct.layers.test($.layers)){let ii=xt.side;xt.side=Qt,xt.needsUpdate=!0,Sh(ct,J,$,ft,xt,Re),xt.side=ii,xt.needsUpdate=!0,it=!0}}it===!0&&(He.updateMultisampleRenderTarget(j),He.updateRenderTargetMipmap(j))}N.setRenderTarget(ge,me,Ee),N.setClearColor(Z,te),We!==void 0&&($.viewport=We),N.toneMapping=Ie}function An(x,B,J){let $=B.isScene===!0?B.overrideMaterial:null;for(let j=0,le=x.length;j<le;j++){let ge=x[j],{object:me,geometry:Ee,group:Ie}=ge,We=ge.material;We.allowOverride===!0&&$!==null&&(We=$),me.layers.test(J.layers)&&Sh(me,B,J,Ee,We,Ie)}}function Sh(x,B,J,$,j,le){P!==null&&j.isNodeMaterial&&P.setObject(x,j),x.onBeforeRender(N,B,J,$,j,le),x.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),j.onBeforeRender(N,B,J,$,x,le),j.transparent===!0&&j.side===pi&&j.forceSinglePass===!1?(j.side=Qt,j.needsUpdate=!0,N.renderBufferDirect(J,B,$,j,x,le),j.side=Xr,j.needsUpdate=!0,N.renderBufferDirect(J,B,$,j,x,le),j.side=pi):N.renderBufferDirect(J,B,$,j,x,le),x.onAfterRender(N,B,J,$,j,le)}function yh(x){let B=0;for(let J of x)J.texture!==null&&B++;return B}function Ha(x,B,J){B.isScene!==!0&&(B=hi);let $=Ue.get(x),j=E.state.lights,le=E.state.shadowsArray,ge=j.state.version,me=re.getParameters(x,j.state,le,B,J,E.state.lightProbeGridArray),Ee=re.getProgramCacheKey(me),Ie=$.programs;$.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?B.environment:null,$.fog=B.fog;let We=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;$.envMap=$t.get(x.envMap||$.environment,We),$.envMapRotation=$.environment!==null&&x.envMap===null?B.environmentRotation:x.envMapRotation,Ie===void 0&&(x.addEventListener("dispose",ye),Ie=new Map,$.programs=Ie,$.programVariants=new Map);let it=Ie.get(Ee);if(it!==void 0){if($.currentProgram===it&&$.lightsStateVersion===ge)return Th(x,me),it}else me.uniforms=re.getUniforms(x),P!==null&&x.isNodeMaterial&&P.build(x,J,me),x.onBeforeCompile(me,N),it=re.acquireProgram(me,Ee),Ie.set(Ee,it),$.uniforms=me.uniforms;let Ae=$.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Ae.clippingPlanes=z.uniform),Th(x,me),$.needsLights=gp(x),$.lightsStateVersion=ge,$.needsLights&&(Ae.ambientLightColor.value=j.state.ambient,Ae.sunLights.value=j.state.sun,Ae.sunLightShadows.value=j.state.sunShadow,Ae.directionalLights.value=j.state.directional,Ae.directionalLightShadows.value=j.state.directionalShadow,Ae.spotLights.value=j.state.spot,Ae.spotLightShadows.value=j.state.spotShadow,Ae.rectAreaLights.value=j.state.rectArea,Ae.ltc_1.value=j.state.rectAreaLTC1,Ae.ltc_2.value=j.state.rectAreaLTC2,Ae.pointLights.value=j.state.point,Ae.pointLightShadows.value=j.state.pointShadow,Ae.hemisphereLights.value=j.state.hemi,Ae.sunShadowMatrix.value=j.state.sunShadowMatrix,Ae.sunShadowCascade.value=j.state.sunShadowCascade,Ae.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ae.spotLightMatrix.value=j.state.spotLightMatrix,Ae.spotLightMap.value=j.state.spotLightMap,Ae.pointShadowMatrix.value=j.state.pointShadowMatrix),$.numLightProbeGrids=yh(E.state.lightProbeGridArray),$.currentProgram=it,$.uniformsList=null,it}function pp(x,B,J,$,j){let le=Ue.get(x),ge=le.currentProgram.id+","+$+","+j,me=le.programVariants.get(ge);return me===void 0?(me=Ha(x,B,J),le.programVariants.set(ge,me)):(le.currentProgram=me,le.uniformsList=null,le.outputColorSpace=$,le.toneMapping=j),me}function bh(x){if(x.uniformsList===null){let B=x.currentProgram.getUniforms();x.uniformsList=Ms.seqWithValue(B.seq,x.uniforms)}return x.uniformsList}function Th(x,B){let J=Ue.get(x);J.outputColorSpace=B.outputColorSpace,J.batching=B.batching,J.batchingColor=B.batchingColor,J.instancing=B.instancing,J.instancingColor=B.instancingColor,J.instancingMorph=B.instancingMorph,J.skinning=B.skinning,J.morphTargets=B.morphTargets,J.morphNormals=B.morphNormals,J.morphColors=B.morphColors,J.morphTargetsCount=B.morphTargetsCount,J.numClippingPlanes=B.numClippingPlanes,J.numIntersection=B.numClipIntersection,J.vertexAlphas=B.vertexAlphas,J.vertexTangents=B.vertexTangents,J.toneMapping=B.toneMapping}function fp(x,B,J,$,j){B.isScene!==!0&&(B=hi),He.resetTextureUnits();let le=B.fog,ge=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?B.environment:null,me=D===null?N.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Qe.workingColorSpace,Ee=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Ie=$t.get($.envMap||ge,Ee),We=$.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,it=!!J.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ae=!!J.morphAttributes.position,at=!!J.morphAttributes.normal,Mt=!!J.morphAttributes.color,ct=cr;$.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(ct=N.toneMapping);let ft=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,xt=ft!==void 0?ft.length:0,Re=Ue.get($),ii=E.state.lights;if(Ct===!0&&(Gt===!0||x!==W)){let ut=x===W&&$.id===X;z.setState($,x,ut)}let Ir=!1,Or=!1;$.version===Re.__version?Re.needsLights&&Re.lightsStateVersion!==ii.state.version||j.isBatchedMesh&&Re.batching===!1||!j.isBatchedMesh&&Re.batching===!0||j.isBatchedMesh&&Re.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Re.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Re.instancing===!1||!j.isInstancedMesh&&Re.instancing===!0||j.isSkinnedMesh&&Re.skinning===!1||!j.isSkinnedMesh&&Re.skinning===!0||j.isInstancedMesh&&Re.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Re.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Re.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Re.instancingMorph===!1&&j.morphTexture!==null||Re.envMap!==Ie||$.fog===!0&&Re.fog!==le||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==z.numPlanes||Re.numIntersection!==z.numIntersection)||Re.vertexAlphas!==We||Re.vertexTangents!==it||Re.morphTargets!==Ae||Re.morphNormals!==at||Re.morphColors!==Mt||Re.morphTargetsCount!==xt||Re.numLightProbeGrids!==yh(E.state.lightProbeGridArray)?Ir=!0:(Re.outputColorSpace!==me||Re.toneMapping!==ct)&&(Or=!0):(Ir=!0,Re.__version=$.version);let Yt=Re.currentProgram;(Ir===!0||Or===!0)&&(Yt=Or===!0?pp($,B,j,me,ct):Ha($,B,j),P&&$.isNodeMaterial&&P.onUpdateProgram($,Yt,Re));let Rn=!1,fr=!1,kr=!1,rt=Yt.getUniforms(),Ot=Re.uniforms;if(de.useProgram(Yt.program)&&(Rn=!0,fr=!0,kr=!0),$.id!==X&&(X=$.id,fr=!0),Rn||W!==x){de.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),rt.setValue(V,"projectionMatrix",x.projectionMatrix),rt.setValue(V,"viewMatrix",x.matrixWorldInverse);let ut=rt.map.cameraPosition;ut!==void 0&&ut.setValue(V,Et.setFromMatrixPosition(x.matrixWorld)),It.logarithmicDepthBuffer&&rt.setValue(V,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&rt.setValue(V,"isOrthographic",x.isOrthographicCamera===!0),W!==x&&(W=x,fr=!0,kr=!0)}if(Re.needsLights&&(ii.state.sunShadowMap.length>0&&rt.setValue(V,"sunShadowMap",ii.state.sunShadowMap,He),ii.state.directionalShadowMap.length>0&&rt.setValue(V,"directionalShadowMap",ii.state.directionalShadowMap,He),ii.state.spotShadowMap.length>0&&rt.setValue(V,"spotShadowMap",ii.state.spotShadowMap,He),ii.state.pointShadowMap.length>0&&rt.setValue(V,"pointShadowMap",ii.state.pointShadowMap,He)),j.isSkinnedMesh){rt.setOptional(V,j,"bindMatrix"),rt.setOptional(V,j,"bindMatrixInverse");let ut=j.skeleton;ut&&(ut.boneTexture===null&&ut.computeBoneTexture(),rt.setValue(V,"boneTexture",ut.boneTexture,He))}j.isBatchedMesh&&(rt.setOptional(V,j,"batchingTexture"),rt.setValue(V,"batchingTexture",j._matricesTexture,He),rt.setOptional(V,j,"batchingIdTexture"),rt.setValue(V,"batchingIdTexture",j._indirectTexture,He),rt.setOptional(V,j,"batchingColorTexture"),j._colorsTexture!==null&&rt.setValue(V,"batchingColorTexture",j._colorsTexture,He));let Ai=J.morphAttributes;if((Ai.position!==void 0||Ai.normal!==void 0||Ai.color!==void 0)&&Pe.update(j,J,Yt),(fr||Re.receiveShadow!==j.receiveShadow)&&(Re.receiveShadow=j.receiveShadow,rt.setValue(V,"receiveShadow",j.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&B.environment!==null&&(Ot.envMapIntensity.value=B.environmentIntensity),Ot.dfgLUT!==void 0&&(Ot.dfgLUT.value=M1()),fr){if(rt.setValue(V,"toneMappingExposure",N.toneMappingExposure),Re.needsLights&&mp(Ot,kr),le&&$.fog===!0&&Q.refreshFogUniforms(Ot,le),Q.refreshMaterialUniforms(Ot,$,xe,be,E.state.transmissionRenderTarget[x.id]),Re.needsLights&&Re.numLightProbeGrids>0){let ut=U,Kt=0;for(let Fi of E.state.lightProbeGridArray)Fi.texture!==null&&(ut.textures[Kt]=Fi.texture,ut.min[Kt]=Fi.boundingBox.min,ut.max[Kt]=Fi.boundingBox.max,ut.resolution[Kt]=Fi.resolution,ut.intensity[Kt]=Fi.intensity,Kt++);for(let Fi in ut)ut[Fi].length=Kt;Ot.probesSH.value=ut.textures,Ot.probesMin.value=ut.min,Ot.probesMax.value=ut.max,Ot.probesResolution.value=ut.resolution,Ot.probesIntensity.value=ut.intensity}Ms.upload(V,bh(Re),Ot,He)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Ms.upload(V,bh(Re),Ot,He),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&rt.setValue(V,"center",j.center),rt.setValue(V,"modelViewMatrix",j.modelViewMatrix),rt.setValue(V,"normalMatrix",j.normalMatrix),rt.setValue(V,"modelMatrix",j.matrixWorld),$.uniformsGroups!==void 0){let ut=$.uniformsGroups;for(let Kt=0,Fi=ut.length;Kt<Fi;Kt++){let wh=ut[Kt];Te.update(wh,Yt),Te.bind(wh,Yt)}}return Yt}function mp(x,B){x.ambientLightColor.needsUpdate=B,x.sunLights.needsUpdate=B,x.sunLightShadows.needsUpdate=B,x.directionalLights.needsUpdate=B,x.directionalLightShadows.needsUpdate=B,x.pointLights.needsUpdate=B,x.pointLightShadows.needsUpdate=B,x.spotLights.needsUpdate=B,x.spotLightShadows.needsUpdate=B,x.rectAreaLights.needsUpdate=B,x.hemisphereLights.needsUpdate=B}function gp(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(x,B,J){let $=Ue.get(x);$.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Ue.get(x.texture).__webglTexture=B,Ue.get(x.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:J,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,B){let J=Ue.get(x);J.__webglFramebuffer=B,J.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(x,B=0,J=0){D=x,k=B,G=J;let $=null,j=!1,le=!1;if(x){let ge=Ue.get(x);if(ge.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(V.FRAMEBUFFER,ge.__webglFramebuffer),Y.copy(x.viewport),oe.copy(x.scissor),ue=x.scissorTest,de.viewport(Y),de.scissor(oe),de.setScissorTest(ue),X=-1;return}else if(ge.__webglFramebuffer===void 0)He.setupRenderTarget(x);else if(ge.__hasExternalTextures)He.rebindTextures(x,Ue.get(x.texture).__webglTexture,Ue.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let Ie=x.depthTexture;if(ge.__boundDepthTexture!==Ie){if(Ie!==null&&Ue.has(Ie)&&(x.width!==Ie.image.width||x.height!==Ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(x)}}let me=x.texture;(me.isData3DTexture||me.isDataArrayTexture||me.isCompressedArrayTexture)&&(le=!0);let Ee=Ue.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Ee[B])?$=Ee[B][J]:$=Ee[B],j=!0):x.samples>0&&He.useMultisampledRTT(x)===!1?$=Ue.get(x).__webglMultisampledFramebuffer:Array.isArray(Ee)?$=Ee[J]:$=Ee,Y.copy(x.viewport),oe.copy(x.scissor),ue=x.scissorTest}else Y.copy(qe).multiplyScalar(xe).round(),oe.copy(Ce).multiplyScalar(xe).round(),ue=nt;if(J!==0&&($=I),de.bindFramebuffer(V.FRAMEBUFFER,$)&&de.drawBuffers(x,$),de.viewport(Y),de.scissor(oe),de.setScissorTest(ue),j){let ge=Ue.get(x.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+B,ge.__webglTexture,J)}else if(le){let ge=B;for(let me=0;me<x.textures.length;me++){let Ee=Ue.get(x.textures[me]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+me,Ee.__webglTexture,J,ge)}}else if(x!==null&&J!==0){let ge=Ue.get(x.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ge.__webglTexture,J)}X=-1};function Eh(x){let B=Ue.get(x);return(B.__readFormat!==x.format||B.__readType!==x.type)&&(B.__readFormat=x.format,B.__readType=x.type,B.__formatReadable=It.textureFormatReadable(x.format),B.__typeReadable=It.textureTypeReadable(x.type)),B}this.readRenderTargetPixels=function(x,B,J,$,j,le,ge,me=0){if(!(x&&x.isWebGLRenderTarget)){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Ue.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ge!==void 0&&(Ee=Ee[ge]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee){let Ie=de.getBoundFramebuffer(V.READ_FRAMEBUFFER);de.bindFramebuffer(V.READ_FRAMEBUFFER,Ee);try{let We=x.textures[me],it=We.format,Ae=We.type;x.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+me);let at=Eh(We);if(at.__formatReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(at.__typeReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=x.width-$&&J>=0&&J<=x.height-j&&V.readPixels(B,J,$,j,ee.convert(it),ee.convert(Ae),le)}finally{de.bindFramebuffer(V.READ_FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(x,B,J,$,j,le,ge,me=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Ue.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ge!==void 0&&(Ee=Ee[ge]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee)if(B>=0&&B<=x.width-$&&J>=0&&J<=x.height-j){let Ie=de.getBoundFramebuffer(V.READ_FRAMEBUFFER);de.bindFramebuffer(V.READ_FRAMEBUFFER,Ee);let We=x.textures[me],it=We.format,Ae=We.type;x.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+me);let at=Eh(We);if(at.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(at.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Mt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Mt),V.bufferData(V.PIXEL_PACK_BUFFER,le.byteLength,V.STREAM_READ),V.readPixels(B,J,$,j,ee.convert(it),ee.convert(Ae),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),de.bindFramebuffer(V.READ_FRAMEBUFFER,Ie);let ct=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await ff(V,ct,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Mt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,le),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Mt),V.deleteSync(ct),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,B=null,J=0){let $=Math.pow(2,-J),j=Math.floor(x.image.width*$),le=Math.floor(x.image.height*$),ge=B!==null?B.x:0,me=B!==null?B.y:0;He.setTexture2D(x,0),de.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,J,0,0,ge,me,j,le),de.unbindTexture()},this.copyTextureToTexture=function(x,B,J=null,$=null,j=0,le=0){let ge,me,Ee,Ie,We,it,Ae,at,Mt,ct=x.isCompressedTexture?x.mipmaps[le]:x.image;if(J!==null)ge=J.max.x-J.min.x,me=J.max.y-J.min.y,Ee=J.isBox3?J.max.z-J.min.z:1,Ie=J.min.x,We=J.min.y,it=J.isBox3?J.min.z:0;else{let rt=Math.pow(2,-j);ge=Math.floor(x.width*rt),me=Math.floor(x.height*rt),x.isDataArrayTexture?Ee=ct.depth:x.isData3DTexture?Ee=Math.floor(ct.depth*rt):Ee=1,Ie=0,We=0,it=0}$!==null?(Ae=$.x,at=$.y,Mt=$.z):(Ae=0,at=0,Mt=0);let ft=ee.convert(B.format),xt=ee.convert(B.type),Re;B.isData3DTexture?(He.setTexture3D(B,0),Re=V.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(He.setTexture2DArray(B,0),Re=V.TEXTURE_2D_ARRAY):(He.setTexture2D(B,0),Re=V.TEXTURE_2D),de.activeTexture(V.TEXTURE0),de.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,B.flipY),de.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),de.pixelStorei(V.UNPACK_ALIGNMENT,B.unpackAlignment);let ii=de.getParameter(V.UNPACK_ROW_LENGTH),Ir=de.getParameter(V.UNPACK_IMAGE_HEIGHT),Or=de.getParameter(V.UNPACK_SKIP_PIXELS),Yt=de.getParameter(V.UNPACK_SKIP_ROWS),Rn=de.getParameter(V.UNPACK_SKIP_IMAGES);de.pixelStorei(V.UNPACK_ROW_LENGTH,ct.width),de.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ct.height),de.pixelStorei(V.UNPACK_SKIP_PIXELS,Ie),de.pixelStorei(V.UNPACK_SKIP_ROWS,We),de.pixelStorei(V.UNPACK_SKIP_IMAGES,it);let fr=x.isDataArrayTexture||x.isData3DTexture,kr=B.isDataArrayTexture||B.isData3DTexture;if(x.isDepthTexture){let rt=Ue.get(x),Ot=Ue.get(B),Ai=Ue.get(rt.__renderTarget),ut=Ue.get(Ot.__renderTarget);de.bindFramebuffer(V.READ_FRAMEBUFFER,Ai.__webglFramebuffer),de.bindFramebuffer(V.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let Kt=0;Kt<Ee;Kt++)fr&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ue.get(x).__webglTexture,j,it+Kt),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ue.get(B).__webglTexture,le,Mt+Kt)),V.blitFramebuffer(Ie,We,Ie+ge,We+me,Ae,at,Ae+ge,at+me,V.DEPTH_BUFFER_BIT,V.NEAREST);de.bindFramebuffer(V.READ_FRAMEBUFFER,null),de.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(j!==0||x.isRenderTargetTexture||Ue.has(x)){let rt=Ue.get(x),Ot=Ue.get(B);de.bindFramebuffer(V.READ_FRAMEBUFFER,F),de.bindFramebuffer(V.DRAW_FRAMEBUFFER,R);for(let Ai=0;Ai<Ee;Ai++)fr?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,rt.__webglTexture,j,it+Ai):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,rt.__webglTexture,j),kr?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ot.__webglTexture,le,Mt+Ai):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ot.__webglTexture,le),j!==0?V.blitFramebuffer(Ie,We,Ie+ge,We+me,Ae,at,Ae+ge,at+me,V.COLOR_BUFFER_BIT,V.NEAREST):kr?V.copyTexSubImage3D(Re,le,Ae,at,Mt+Ai,Ie,We,ge,me):V.copyTexSubImage2D(Re,le,Ae,at,Ie,We,ge,me);de.bindFramebuffer(V.READ_FRAMEBUFFER,null),de.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else kr?x.isDataTexture||x.isData3DTexture?V.texSubImage3D(Re,le,Ae,at,Mt,ge,me,Ee,ft,xt,ct.data):B.isCompressedArrayTexture?V.compressedTexSubImage3D(Re,le,Ae,at,Mt,ct.width,ct.height,Ee,ft,ct.data):V.texSubImage3D(Re,le,Ae,at,Mt,ge,me,Ee,ft,xt,ct):x.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,le,Ae,at,ge,me,ft,xt,ct.data):x.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,le,Ae,at,ct.width,ct.height,ft,ct.data):V.texSubImage2D(V.TEXTURE_2D,le,Ae,at,ge,me,ft,xt,ct);de.pixelStorei(V.UNPACK_ROW_LENGTH,ii),de.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ir),de.pixelStorei(V.UNPACK_SKIP_PIXELS,Or),de.pixelStorei(V.UNPACK_SKIP_ROWS,Yt),de.pixelStorei(V.UNPACK_SKIP_IMAGES,Rn),le===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&V.generateMipmap(Re),de.unbindTexture()},this.initRenderTarget=function(x){Ue.get(x).__webglFramebuffer===void 0&&He.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?He.setTextureCube(x,0):x.isData3DTexture?He.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?He.setTexture2DArray(x,0):He.setTexture2D(x,0),de.unbindTexture()},this.resetState=function(){k=0,G=0,D=null,de.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}};var Nt=(e,t,i)=>new K(e,t,i),Ii=e=>new De(e).convertLinearToSRGB(),sd=Nt(-.5,.72,.48).normalize(),ei=e=>Nt(e[0],e[1],e[2]),S1=[0,1,2,3,5,6,8,9],jl=`uniform vec3 inks[5]; uniform float style; uniform float tm;
vec2 stir(vec2 p){ for(int i=0;i<4;i++){ float f=float(i); p+=vec2(sin(p.y*(1.25+f*.42)+tm*.10+f*2.1),cos(p.x*(1.1+f*.38)-tm*.08+f*1.3))*(.52/(1.+f*.42)); } return p; }
vec3 paper(vec2 p){ vec2 q=stir(p); if(style>.5&&style<1.5){ q.x+=.55*abs(fract(q.y*.62)*2.-1.); q.y+=.20*sin(q.x*3.2); } float v=q.x*1.15+.55*sin(q.y*1.3); if(style>1.5) v=length(fract(q*.62)-.5)*2.9+floor(q.x*.62)*1.7+floor(q.y*.62)*2.3+.12*q.x;
  float b=v*1.9, w=fwidth(b), f=fract(b); int i=int(mod(floor(b),5.)), j=int(mod(floor(b)+4.,5.)); float th=.5; vec3 c=mix(inks[j],inks[i],smoothstep(0.,clamp(w*1.3,.015,1.),f)); float vein=smoothstep(.055+w,.055-w*.3,abs(f-.32)); c=mix(c,inks[2],vein*.75); vec3 avg=(inks[0]+inks[1]+inks[2]+inks[3]+inks[4])*.2; return mix(c,avg,smoothstep(.35,1.3,w)); }`,Ps="uniform vec3 sky1,sky2,sun; vec3 env(vec3 d){ vec3 c=mix(sky2,sky1,smoothstep(-.05,.85,d.y)); c=mix(c,sky2*.62,smoothstep(.0,-.7,d.y)); float s=max(dot(d,sun),0.); c+=vec3(1.,.96,.86)*(smoothstep(.93,.97,s)*1.15+pow(s,6.)*.22); vec2 w=d.xz/max(.12,d.y+.35); float win=smoothstep(.62,.56,abs(w.x-.75))*smoothstep(.62,.56,abs(w.y+.35))*step(0.,d.y); c+=win*vec3(.5,.52,.55); return c; }",y1="float h2(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); } float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }",b1=`precision highp float; varying vec3 wp; uniform vec3 ctr,a,b,c; uniform float al; uniform mat3 inv; uniform int kind; uniform float tm; ${Ps}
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
  float sp=max(dot(Rf,sun),0.); res+=vec3(1.,.98,.92)*(smoothstep(.985,.993,sp)*.95+pow(sp,30.)*.25); gl_FragColor=vec4(al<1.?mix(res,vec3(1.),.12+.4*fr):res,min(1.,al+fr*.6)); }`,T1="varying vec3 wp; void main(){ vec4 p=modelMatrix*vec4(position,1.); wp=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",Ls=class{constructor(t){this.c=t;let i=this.r=new nd({canvas:t,antialias:!0,powerPreference:"high-performance"});i.outputColorSpace=Aa,this.pr=Math.min(devicePixelRatio||1,1.75),i.setPixelRatio(this.pr),this.s=new kl,this.cam=new di(62,1,.2,4e3),this.cp=Nt(0,0,0),this.ct=Nt(0,0,0),this.cu=Nt(0,1,0),this.shake=0,this.slow=0;let r=this.u={inks:{value:Array.from({length:5},()=>new De)},style:{value:0},tm:{value:0},sky1:{value:new De},sky2:{value:new De},sun:{value:sd},w0:{value:new De},w1:{value:new De},rail:{value:new De},dark:{value:new De},front:{value:1e6},map:{value:0},fin:{value:0},sta:{value:0},fog:{value:new et(150,620)},rip:{value:Array.from({length:6},()=>Nt(0,0,99))},ps:{value:-99}},a=(l,h,c)=>{let p=new Xt(l,h);return p.frustumCulled=!1,p.renderOrder=c||0,this.s.add(p),p};this.sky=a(new Gl(900,24,16),new Bt({uniforms:r,side:Qt,depthWrite:!1,vertexShader:"varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position.z=gl_Position.w*.99999; }",fragmentShader:`precision highp float; varying vec3 d; ${jl} ${Ps} void main(){ vec3 n=normalize(d); vec3 c=mix(sky2,sky1,smoothstep(.0,.62,n.y)); vec2 p=n.xz/(n.y+.42)*2.1+7.; vec2 q=stir(p); float v=q.x*1.3+.6*sin(q.y*1.2), f=fract(v), w=fwidth(v); float band=smoothstep(0.,w+.02,f)*smoothstep(.55+w,.55,f); c=mix(c,mix(sky1,vec3(1.),.30),band*.34*smoothstep(.02,.22,n.y)); float s=max(dot(n,sun),0.); c=mix(c,vec3(1.,.98,.9),smoothstep(.9915,.993,s)*.95); c+=vec3(1.,.9,.7)*pow(s,9.)*.16; gl_FragColor=vec4(c,1.); }`}),-5),this.sheet=a(new Na(2,2,1,1),new Bt({uniforms:r,vertexShader:"varying vec3 w; void main(){ vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:`precision highp float; varying vec3 w; ${jl} uniform vec3 sky1,sky2,sun; uniform float map; uniform vec2 fog; uniform vec3 rip[6]; void main(){ vec2 p=w.xz*.021; float gl=0.; for(int i=0;i<6;i++){ float t=rip[i].z; if(t<3.){ vec2 e=w.xz-rip[i].xy; float l=length(e), k=sin((l-t*13.)*.9)*exp(-abs(l-t*13.)*.16)*(1.-t/3.); p+=normalize(e+.001)*k*.10; gl+=k; } } vec3 c=paper(p); float dist=length(cameraPosition-w); vec3 V=normalize(cameraPosition-w); c+=max(0.,gl)*.12; c=mix(c,sky1,.18*pow(1.-max(V.y,0.),3.)); c=mix(c,inks[1],map*.72); c=mix(c,sky2,smoothstep(fog.x,fog.y,dist)*.92*(1.-map)); gl_FragColor=vec4(c,1.); }`}),-4),this.wood=new Bt({uniforms:r,side:pi,vertexShader:"attribute vec4 q; varying vec3 n,w; varying vec4 v; void main(){ n=normal; w=position; v=q; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`precision highp float; varying vec3 n,w; varying vec4 v; uniform vec3 w0,w1,rail,dark; uniform float front,map,fin,sta,tm; uniform vec2 fog; ${y1} ${Ps}
      void main(){ if(v.x>front) discard; vec3 N=normalize(n), I=normalize(w-cameraPosition); if(dot(N,I)>0.) N=-N; float dist=length(w-cameraPosition), near=smoothstep(110.,12.,dist); vec3 c; float gloss=.25;
        if(v.z<.5){ float g=vn(vec2(v.y*3.2+sin(v.x*.05)*1.5,v.x*.10)), g2=vn(vec2(v.y*15.,v.x*.35)); c=mix(w0,w1,.10+.26*smoothstep(.45,.8,g)*near+.16*(g2-.5)*near); float pl=fract(v.x/12.); c=mix(c,w1*.55,smoothstep(.012,.006,abs(pl-.5))*near*.8); float side=abs(v.y); c*=1.-.16*smoothstep(5.,12.5,side);
          if(abs(v.x-fin-1.8)<1.8) c=mix(dark,vec3(1.,.98,.92),step(.5,fract(floor((v.x-fin)/.9)*.5+floor(v.y/.9)*.5))); if(abs(v.x-sta)<.3) c=vec3(1.,.98,.92);
          }
        else if(v.z<1.5){ float lv=v.w; c=mix(rail,vec3(1.,.98,.92),.72*step(.86,fract(v.x/9.))); gloss=.5; if(lv>.5){ vec3 k=lv<1.5?vec3(1.,.76,.2):vec3(.93,.2,.16); c=mix(k,vec3(1.,.98,.92),step(.5,fract(v.x*.28))); } }
        else { c=w1*mix(.62,.8,vn(vec2(v.y*4.,v.x*.12))); gloss=.08; }
        float d=dot(N,sun); c*=.72+.13*N.y+.33*smoothstep(-.1,.75,d); vec3 R=reflect(I,N); float fr=.03+.6*pow(1.-max(dot(-I,N),0.),5.); c+=env(R)*fr*gloss*1.6; c+=vec3(1.,.96,.86)*pow(max(dot(R,sun),0.),38.)*gloss*1.1;
        if(map>0.&&v.z<1.5){ vec3 m=v.w<.5?vec3(1.,.98,.92):v.w<1.5?vec3(1.,.76,.2):vec3(.93,.2,.16); c=mix(c,v.z>.5?dark:m,map); } c=mix(c,sky2,smoothstep(fog.x,fog.y,dist)*.92*(1.-map)); gl_FragColor=vec4(c,1.); }`}),this.brass=new Bt({uniforms:Object.assign({tint:{value:Ii("#e0a83e")}},r),vertexShader:`varying vec3 n,w; void main(){ mat4 m=modelMatrix;
#ifdef USE_INSTANCING
m=m*instanceMatrix;
#endif
vec4 p=m*vec4(position,1.); w=p.xyz; n=normalize(mat3(m)*normal); gl_Position=projectionMatrix*viewMatrix*p; }`,fragmentShader:`precision highp float; varying vec3 n,w; uniform vec3 tint; uniform vec2 fog; ${Ps} void main(){ vec3 N=normalize(n), I=normalize(w-cameraPosition), R=reflect(I,N); vec3 c=tint*(.38+.3*N.y+.4*max(dot(N,sun),0.))+env(R)*tint*.55; c+=pow(max(dot(R,sun),0.),40.); c=mix(c,sky2,smoothstep(fog.x,fog.y,length(w-cameraPosition))*.92); gl_FragColor=vec4(c,1.); }`}),this.ball=new Gl(1,44,30),this.mb=Array.from({length:6},()=>this.marble(this.s,r)),this.orbM=this.marbleMat(r),this.orbs=Array.from({length:9},()=>{let l=this.orbM.clone();l.uniforms=Object.assign({},this.orbM.uniforms,{ctr:{value:Nt(0,0,0)},inv:{value:new ze},a:{value:new De},b:{value:new De},c:{value:new De},kind:{value:0}});let h=new Xt(this.ball,l);return this.s.add(h),h}),this.barM=new Bt({uniforms:r,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:pi,vertexShader:"attribute vec3 bar; attribute vec3 co; varying vec3 b,c; void main(){ b=bar; c=co; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:"precision highp float; varying vec3 b,c; uniform float ps; void main(){ float g=ps-b.z, lit=step(0.,g)*exp(-max(g,0.)*.22); float e=max(smoothstep(.72,.95,abs(b.x)),smoothstep(.62,.95,abs(b.y))); vec3 q=mix(c,vec3(1.,.99,.94),lit*.75); q=mix(q,c*.62,e*(1.-lit)); q+=.16*smoothstep(.5,.1,abs(b.y+.25)); if(length(vec2((abs(b.x)-.88)*9.,b.y*1.1))<.5) q=vec3(1.,.96,.86); gl_FragColor=vec4(q+lit*.12,1.); }"}),this.airM=new Bt({transparent:!0,depthWrite:!1,uniforms:{k:{value:0}},vertexShader:"varying float e; void main(){ e=position.z+.5; gl_Position=projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(position,1.); }",fragmentShader:"precision highp float; varying float e; uniform float k; void main(){ gl_FragColor=vec4(1.,1.,1.,k*smoothstep(0.,.5,e)*smoothstep(1.,.5,e)); }"}),this.air=new Fl(new zl(.035,.035,1,5,6,!0).rotateX(Math.PI/2),this.airM,34),this.air.frustumCulled=!1,this.s.add(this.air),this.gust=Array.from({length:34},()=>[-99,0,0]),this.sh=this.mb.map(()=>{let l=new Xt(new Na(2,2),new Bt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,side:pi,uniforms:{c:{value:new De},k:{value:1},g:{value:1}},vertexShader:"varying vec2 u; void main(){ u=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 u; uniform vec3 c; uniform float k,g; void main(){ float r=length(u), s=smoothstep(1.,.35,r), l=smoothstep(.42,.0,length(u-vec2(.16,.12)))*g; gl_FragColor=vec4(mix(vec3(.05,.03,.06),mix(c,vec3(1.),.45),l),(s*.5+l*.35)*k); }"}));return l.frustumCulled=!1,this.s.add(l),l});let n=420,o=this.fx={n,i:0,p:new Float32Array(n*3),v:new Float32Array(n*3),l:new Float32Array(n),L:new Float32Array(n).fill(1),z:new Float32Array(n),b:new Float32Array(n),c:new Float32Array(n*3),g:new Float32Array(n)},s=new Si;s.setAttribute("position",new xi(o.p,3)),s.setAttribute("sz",new xi(o.z,1)),s.setAttribute("co",new xi(o.c,3)),o.m=new Bt({uniforms:{k:{value:1}},vertexShader:"attribute float sz; attribute vec3 co; varying vec3 c; uniform float k; void main(){ c=co; vec4 p=viewMatrix*vec4(position,1.); gl_PointSize=min(k*.06,sz*k/max(.6,-p.z)); gl_Position=projectionMatrix*p; }",fragmentShader:"varying vec3 c; void main(){ vec2 u=gl_PointCoord-.5; if(length(u)>.5) discard; gl_FragColor=vec4(c+smoothstep(.2,.05,length(u+vec2(.15,.15)))*.5,1.); }"}),this.pt=new Uu(s,o.m),this.pt.frustumCulled=!1,this.s.add(this.pt)}marbleMat(t,i){return new Bt({defines:{STEPS:i?44:16},uniforms:{sky1:t.sky1,sky2:t.sky2,sun:t.sun,tm:t.tm,al:{value:1},ctr:{value:Nt(0,0,0)},inv:{value:new ze},a:{value:new De},b:{value:new De},c:{value:new De},kind:{value:0}},vertexShader:T1,fragmentShader:b1})}marble(t,i,r){let a=new Xt(this.ball,this.marbleMat(i,r));return a.frustumCulled=!1,a.scale.setScalar(ni),t.add(a),{m:a,u:a.material.uniforms,q:new oi().setFromAxisAngle(Nt(.4,.8,.45).normalize(),Math.random()*6)}}dress(t,i){t.u.kind.value=i.kind;for(let r of"abc")t.u[r].value.copy(Ii(Wt[i[r]]))}turn(t){t.m.quaternion.copy(t.q),t.u.ctr.value.copy(t.m.position),t.u.inv.value.setFromMatrix4(new dt().makeRotationFromQuaternion(t.q)).transpose()}size(){let t=this.c.clientWidth,i=this.c.clientHeight;t&&(t!==this.w||i!==this.h)&&(this.w=t,this.h=i,this.r.setSize(t,i,!1))}paint(t,i){let r=i||this.u;t.inks.forEach((a,n)=>r.inks.value[n].copy(Ii(a))),r.style.value=t.style,r.sky1.value.copy(Ii(t.sky[0])),r.sky2.value.copy(Ii(t.sky[1])),r.w0&&(r.w0.value.copy(Ii(t.wood[0])),r.w1.value.copy(Ii(t.wood[1])),r.rail.value.copy(Ii(t.rail)),r.dark.value.copy(Ii(t.ink)))}pics(t,i,r){let a=this.r,n=[];this.w=this.h=r,a.setPixelRatio(1),a.setSize(r,r,!1);let o=this.size;this.size=()=>{};let s=document.createElement("canvas");s.width=s.height=r;let l=s.getContext("2d");return t.forEach((h,c)=>{this.db&&this.db.q.set(.31,.45,.12,.83).normalize(),this.dl=null,this.desk(h,0,4e3+c*7e3,i,{},1,1.32),l.drawImage(this.c,0,0),n.push(s.toDataURL("image/jpeg",.86))}),this.size=o,a.setPixelRatio(this.pr),this.w=0,this.h=0,this.dl=null,this.size(),n}load(t,i,r){this.M=t,this.pal=i,this.paint(i),this.looks=r,this.tint=r.map(T=>Wt[T.a]);let a=this.u,n=this.s;a.fin.value=t.finish,a.sta.value=t.start+16,this.g&&(n.remove(this.g),this.g.traverse(T=>{T.geometry&&T.geometry!==this.ball&&T.geometry.dispose(),T.isInstancedMesh&&T.dispose()}));let o=this.g=new ya;n.add(o),n.background=a.sky2.value,r.forEach((T,P)=>{this.dress(this.mb[P],T);let I=Ii(Wt[T.a]);this.sh[P].material.uniforms.c.value.copy(I),this.sh[P].material.uniforms.g.value=[3,4,7].includes(T.kind)?0:1}),a.rip.value.forEach(T=>{T.z=99}),a.ps.value=-99;let s=T=>{let P=[],I=1-T;for(let k=0;k<=26;k++){let G=Oe(-kt,kt,k/26);P.push([G,Xa(G)*I,0])}let F=Xa(kt)*I,R=k=>[[0,.02],[.03,.2],[.16,.34],[.36,.32],[.5,.02]].map(([G,D])=>[k*(kt+G),F+D,1]);P.push(...R(1));for(let k=0;k<=8;k++){let G=Oe(kt+.5,-kt-.5,k/8);P.push([G,Xa(G*.93)*I-.55+.35*Math.pow(Math.abs(G)/(kt+.5),6),2])}return P.push(...R(-1).reverse()),P},l=s(0),h=l.length,c=T=>T.map((P,I)=>{let F=T[(I+h-1)%h],R=T[(I+1)%h];F[2]!==P[2]&&(F=P),R[2]!==P[2]&&(R=P);let k=R[0]-F[0],G=R[1]-F[1],D=Math.hypot(k,G)||1;return[-G/D,k/D]}),p=c(l),u=T=>{for(let P of t.corners)if(T>=P.a-14&&T<=P.b)return P.level;return 0},g=[],_=[],v=[],f=[],d=0,w=()=>{if(d>1){let T=new Si;T.setAttribute("position",new Tt(g,3)),T.setAttribute("normal",new Tt(_,3)),T.setAttribute("q",new Tt(v,4)),T.setIndex(f),o.add(new Xt(T,this.wood))}g=[],_=[],v=[],f=[],d=0},U=T=>{let P=t.flat(T),I=P>0?s(P):l,F=P>0?c(I):p,R=t.pos(T),k=t.right(T),G=t.up(T),D=u(T);if(I.forEach(([X,W,Y],oe)=>{g.push(R[0]+k[0]*X+G[0]*W,R[1]+k[1]*X+G[1]*W,R[2]+k[2]*X+G[2]*W);let[ue,Z]=F[oe];_.push(k[0]*ue+G[0]*Z,k[1]*ue+G[1]*Z,k[2]*ue+G[2]*Z),v.push(T,X,Y,D)}),d)for(let X=0;X<h;X++){let W=(d-1)*h+X,Y=(d-1)*h+(X+1)%h;f.push(W,W+h,Y,Y,W+h,Y+h)}d++},A=()=>{let T=(d-1)*h,P=I=>T+40-Math.round(I*8/26);for(let I=0;I<26;I++)f.push(T+I,T+I+1,P(I),T+I+1,P(I+1),P(I))};for(let T=0;T<=t.len+.01;T+=vt){if(t.jumps.find(I=>T>I.s+.01&&T<I.s+I.gap-.01)){d&&(A(),w());continue}U(Math.min(T,t.len-.01)),d===1&&A(),d>34&&(w(),U(T))}A(),w();let E=new $i,b=(T,P,I)=>{if(!P.length)return;let F=new Fl(T,this.brass,P.length);return F.frustumCulled=!1,P.forEach((R,k)=>{I(R),E.updateMatrix(),F.setMatrixAt(k,E.matrix)}),o.add(F),F};if(t.chimes.length){let T=new Si,P=[],I=[],F=[],R=[],k=new Map;for(let D of t.chimes){let X=Math.round(D.s*20);k.set(X,[...k.get(X)||[],D.n])}for(let[D,X]of k){let W=D/20;X.sort((Y,oe)=>Y-oe),X.forEach((Y,oe)=>{let ue=Oe(-11.4,11.4,oe/X.length),Z=Oe(-11.4,11.4,(oe+1)/X.length)-(oe<X.length-1?.15:0),te=Ii(Wt[S1[Y]]),ce=Math.max(4,Math.round(14/X.length)),be=P.length/3;for(let xe=0;xe<=ce;xe++)for(let se=0;se<2;se++)P.push(...t.at(W-.62+se*1.24,Oe(ue,Z,xe/ce),.05)),I.push(xe/ce*2-1,se*2-1,W),F.push(te.r,te.g,te.b);for(let xe=0;xe<ce;xe++)R.push(be+xe*2,be+xe*2+1,be+xe*2+2,be+xe*2+1,be+xe*2+3,be+xe*2+2)})}T.setAttribute("position",new Tt(P,3)),T.setAttribute("bar",new Tt(I,3)),T.setAttribute("co",new Tt(F,3)),T.setIndex(R);let G=new Xt(T,this.barM);G.frustumCulled=!1,o.add(G)}let m=[];for(let T=8;T<t.len;T+=27)!t.gapAt(T)&&!t.loopAt(T)&&m.push(T);let y=T=>{let P=t.pos(T);for(let I=0;I<t.n;I+=3){let F=t.P[I];if(Math.abs(I*vt-T)>24&&F[1]<P[1]-3&&Math.hypot(P[0]-F[0],P[2]-F[2])<15.2)return!1}return!0};b(new zl(.28,.4,1,9),m.filter(y),T=>{let P=t.at(T,0,-.6),I=t.sea(P[2]);E.position.set(P[0],(P[1]+I)/2,P[2]),E.quaternion.identity(),E.scale.set(1,P[1]-I,1)});let N=mr(t.seed+5);this.orbs.forEach((T,P)=>{let I=(P+.3+N()*.5)/9*t.len,F=P&1?1:-1,R=t.pos(I),k=t.right(I),G=4+N()*9,D=F*(34+N()*60);T.position.set(R[0]+k[0]*D,R[1]+(N()-.35)*26,R[2]+k[2]*D),T.scale.setScalar(G),T.userData={y:T.position.y,p:N()*6,q:new oi().setFromAxisAngle(Nt(N()-.5,1,N()-.5).normalize(),N()*6)};let X=T.material.uniforms;X.kind.value=[0,1,6,2,0,1,6,0,1][P],X.a.value.copy(a.inks.value[1]),X.b.value.copy(a.inks.value[3]),X.c.value.copy(a.inks.value[4])}),this.first=!0,this.fx.l.fill(0),this.fx.z.fill(0)}plan(t,i,r){let a=this.w,n=this.h,o=Math.min(devicePixelRatio||1,2),s=this.M;t.width!==Math.round(a*o)&&(t.width=Math.round(a*o),t.height=Math.round(n*o));let l=t.getContext("2d");if(l.setTransform(o,0,0,o,0,0),l.clearRect(0,0,a,n),r<=0)return;l.globalAlpha=r,this.cam.updateMatrixWorld();let h=Nt(0,0,0),c=g=>(h.set(...s.P[g]).project(this.cam),[(h.x+1)/2*a,(1-h.y)/2*n]),p=ve(Math.floor(i/vt),2,s.n-1),u=(g,_,v,f)=>{l.beginPath();for(let d=g;d<=_;d+=2){let w=c(d);d===g?l.moveTo(...w):l.lineTo(...w)}l.lineWidth=v,l.strokeStyle=f,l.stroke()};l.lineJoin=l.lineCap="round",u(0,p,13,this.pal.ink),u(0,p,8,"#fff8ea"),l.lineCap="butt";for(let g of s.corners)g.level&&g.a/vt<p&&u(Math.floor(g.a/vt),Math.min(p,Math.ceil(g.b/vt)),8,g.level===2?"#ff5a48":"#ffc23c");for(let g of s.loops)if(g.s/vt<p){let _=c(Math.round((g.s+g.len/2)/vt));l.beginPath(),l.arc(_[0],_[1],7.5,0,7),l.fillStyle=this.pal.rail,l.fill(),l.lineWidth=3,l.strokeStyle=this.pal.ink,l.stroke()}l.globalAlpha=1}puff(t,i,r,a,n,o){let s=this.fx,l=s.i=(s.i+1)%s.n;s.p.set(t,l*3),s.v.set(i,l*3),s.l[l]=s.L[l]=a,s.b[l]=s.z[l]=r,s.g[l]=o??18,s.c.set([n.r,n.g,n.b],l*3)}splash(t,i){this.u.rip.value.reduce((n,o)=>n.z>o.z?n:o).set(t[0],t[2],0);for(let n=0;n<46;n++){let o=Math.random()*6.28,s=3+Math.random()*7;this.puff([t[0],t[1]+.3,t[2]],[Math.cos(o)*s,8+Math.random()*13,Math.sin(o)*s],.3+Math.random()*.7,.9+Math.random()*.7,n%3?this.u.inks.value[n%5]:i)}}glint(t,i,r){let a=new De(1,1,.95);for(let n=0;n<i;n++)this.puff([t[0],t[1]+.3,t[2]],[(Math.random()-.5)*12*r,2+Math.random()*6*r,(Math.random()-.5)*12*r],.07+Math.random()*.12,.25+Math.random()*.3,n&1?a:this.u.rail.value)}frame(t,i,r,a,n){this.size();let o=this.M;if(!o||!this.w)return;let s=t.me,l=this.u,h=this.w<this.h,c=a==="map"?1:a==="dive"?1-At(0,.5,n):0;l.tm.value=r*.001,l.map.value=c,l.fog.value.set(150+c*4e3,620+c*9e3),l.rip.value.forEach(D=>{D.z+=i}),l.ps.value=s.s;for(let D=t.all.length;D<6;D++)this.mb[D].m.visible=this.sh[D].visible=!1;t.all.forEach((D,X)=>{let W=this.mb[X],Y=ei(D.p),oe=ei(o.up(D.s)),ue=ei(o.fwd(D.s)),Z=ei(o.right(D.s)),te=D.fell>0?ei(D.fv||[0,0,0]):ue.clone().multiplyScalar(D.v).addScaledVector(Z,D.w),ce=oe.clone().cross(te),be=ce.length();be>.01&&i&&W.q.premultiply(new oi().setFromAxisAngle(ce.divideScalar(be),be*i*tr/ni*.8)).normalize(),W.m.position.copy(Y),this.turn(W);let xe=c<.7&&Math.abs(D.s-s.s)<420&&!(D.fell>0&&D.wet)&&!(X&&D.ghost>0&&Math.floor(D.ghost*9)&1);W.m.visible=xe,W.gh!==!!D.gst&&(W.gh=!!D.gst,W.m.material.transparent=W.gh,W.u.al.value=W.gh?.42:1,W.m.renderOrder=W.gh?3:0,W.m.material.needsUpdate=!0);let se=this.sh[X],Be=o.at(D.s,D.d,.04),qe=o.gapAt(D.s);if(se.visible=xe&&D.fell<=0&&!qe,se.visible){let Ce=Math.max(0,D.p[1]-Be[1]-ni),nt=ve(D.d/kt,-1,1),qt=oe.clone().addScaledVector(Z,-nt*nt*Math.sign(nt)*.84*(1-o.flat(D.s))).normalize();se.position.set(...Be);let Rt=ue.clone().cross(qt).normalize();se.quaternion.setFromRotationMatrix(new dt().makeBasis(Rt,qt.clone().cross(Rt),qt)),se.scale.setScalar(1.05+Ce*.12),se.material.uniforms.k.value=1/(1+Ce*.35)}});let p=c||a==="end"||s.fell>0?0:At(26,42,s.v);if(this.air.visible=p>.01,this.airM.uniforms.k.value=p*.55,this.air.visible){let D=new dt;this.gust.forEach((X,W)=>{(X[0]<s.s-9||X[0]>s.s+95)&&(X[0]=s.s+18+Math.random()*70,X[1]=(Math.random()<.5?-1:1)*(7+Math.random()*8),X[2]=1.6+Math.random()*6.5);let Y=ve(X[0],1,o.len-2),oe=ei(o.fwd(Y)),ue=ei(o.right(Y)),Z=ei(o.up(Y)),te=ei(o.pos(Y)).addScaledVector(ue,X[1]).addScaledVector(Z,X[2]);D.makeBasis(ue,Z,oe.multiplyScalar(2+s.v*.11)).setPosition(te),this.air.setMatrixAt(W,D)}),this.air.instanceMatrix.needsUpdate=!0}this.orbs.forEach(D=>{let X=D.userData;D.visible=c<.4,D.position.y=X.y+Math.sin(r*5e-4+X.p)*2;let W={m:D,u:D.material.uniforms,q:X.q};X.q.premultiply(new oi().setFromAxisAngle(Nt(.2,1,.1).normalize(),i*.12)),this.turn(W)});let u=this.fx;for(let D=0;D<u.n;D++)if(u.l[D]>0){u.l[D]-=i,u.v[D*3+1]-=u.g[D]*i;for(let X=0;X<3;X++)u.p[D*3+X]+=u.v[D*3+X]*i;u.z[D]=u.l[D]<=0?0:u.b[D]*Math.min(1,u.l[D]/u.L[D]*1.8)}let g=this.pt.geometry.attributes;g.position.needsUpdate=g.sz.needsUpdate=g.co.needsUpdate=!0,u.m.uniforms.k.value=this.h*this.pr*.6;let _=Nt(0,0,0),v=Nt(0,0,0),f=Nt(0,1,0),d=62,w=()=>{let D=o.loopAt(s.s)||o.loopAt(s.s+7)||o.loopAt(s.s-6),X=(h?8.4:7.6)+s.v*.02+s.draft*.3,W=Math.max(1,s.s-X),Y=this.fl=s.fell>0?Math.min(1,(this.fl||0)+i*6):Math.max(0,(this.fl||0)-i*4),oe=ei(o.up(W)),ue=D?3.4:4.6;_.copy(ei(o.at(W,s.d*(.7+Y*.25),0))).addScaledVector(oe,ue);let Z=s.s+7+s.v*.12,te=ei(o.at(Math.min(o.len-2,Z),s.d*.5,.9));if(v.copy(te).lerp(ei(s.p),Oe(D?.62:.35,.8,Y)),s.air){let ce=o.at(s.s,s.d,ni)[1],be=ve(s.p[1]-ce,-2,6);_.y+=be*.7,v.y+=be*.5}f.copy(ei(o.up(s.s))).lerp(Nt(0,1,0),D?0:.35).normalize(),d=(h?66:54)+At(10,42,s.v)*24,s.fell<=0&&!s.air&&(this.shake=Math.max(this.shake,At(30,43,s.v)*.17))},U=(o.x0+o.x1)/2,A=(o.z0+o.z1)/2,E=o.pos(o.len/2)[1],b=Math.tan(30*Math.PI/180),m=o.z1-o.z0+60,y=o.x1-o.x0+60,N=this.w/this.h,T=h?Math.max(m/2/b/.7,y/2/b/N):Math.max(m/2/b/N,y/2/b),P=D=>{_.set(U,E+T*D,A+(h?T*.115:0)),v.set(U,E,A+(h?T*.115:0)),f.set(h?0:1,0,h?-1:0)};this.cam.far=Math.max(2600,T*1.6);let I=1;if(a==="map")P(Oe(1,.94,n)),d=60;else if(a==="dive"){w();let D=_.clone(),X=v.clone(),W=f.clone(),Y=d;P(.94);let oe=At(0,1,n);v.lerp(X,At(0,.6,n)),f.lerp(W,At(.1,.7,n)).normalize(),_.lerp(D,Math.pow(oe,.85)),d=Oe(60,Y,oe)}else if(a==="end"){let D=ei(o.up(s.s)),X=r*3e-4;v.set(...s.p),_.copy(ei(o.at(ve(s.s+Math.cos(X)*5,1,o.len-1),ve(s.d+Math.sin(X)*4.4,-10,10),2.9))),v.addScaledVector(D,.1),f.copy(D),d=44,s.pos<4&&Math.random()<i*24&&this.puff([v.x+(Math.random()-.5)*6,v.y+5,v.z+(Math.random()-.5)*6],[(Math.random()-.5)*2,-.5,(Math.random()-.5)*2],.1+Math.random()*.14,3,l.inks.value[Math.floor(Math.random()*5)],1.6)}else w(),I=0;this.first||I?(this.cp.copy(_),this.ct.copy(v),this.cu.copy(f)):(this.cp.lerp(_,1-Math.exp(-i*15)),this.ct.lerp(v,1-Math.exp(-i*13)),this.cu.lerp(f,1-Math.exp(-i*9)).normalize(),this.cp.distanceTo(_)>5&&this.cp.lerp(_,.35)),this.shake=Math.max(0,this.shake-i*2.8);let F=this.shake*this.shake*.4;this.cam.position.copy(this.cp).add(Nt((Math.random()-.5)*F,(Math.random()-.5)*F,0)),this.cam.up.copy(this.cu),this.cam.lookAt(this.ct),this.fov=I||this.first?d:Oe(this.fov||d,d,Math.min(1,i*5)),this.cam.fov=this.fov,this.first=!1,a==="end"?this.cam.setViewOffset(this.w,this.h*n,0,0,this.w,this.h):(this.cam.clearViewOffset(),this.cam.aspect=N),this.cam.updateProjectionMatrix();let R=1500+c*T*3,k=c>.5?U:this.cp.x,G=c>.5?A:this.cp.z+300;this.sheet.position.set(k,o.sea(G),G),this.sheet.rotation.set(-Math.PI/2-Math.atan(o.gs),0,0),this.sheet.scale.set(R,R,1),this.sky.position.copy(this.cam.position),this.r.render(this.s,this.cam),i>.024&&i<.2?this.slow++:this.slow=Math.max(0,this.slow-.5),this.slow>40&&this.pr>.8&&!this.lock&&(this.pr=Math.max(.8,this.pr-.2),this.r.setPixelRatio(this.pr),this.w=0,this.slow=0)}desk(t,i,r,a,n,o,s){if(this.size(),!this.w)return;if(!this.ds){let v=this.ds=new kl,f=this.du={inks:{value:Array.from({length:5},()=>new De)},style:{value:0},tm:{value:0},sky1:{value:new De},sky2:{value:new De},sun:{value:sd},asp:{value:1},sh:{value:Nt(0,0,0)}};this.db=this.marble(v,f,!0),this.db.m.scale.setScalar(1),this.db.m.renderOrder=2;let d=new Xt(new Na(2,2),new Bt({uniforms:f,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u; void main(){ u=position.xy; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`precision highp float; varying vec2 u; uniform float asp; uniform vec3 sh; ${jl} void main(){ vec2 p=u*vec2(asp,1.); vec3 c=paper(p*1.5+3.); vec2 e=p-sh.xy; float r=sh.z; if(r>0.){ vec2 s=e-vec2(.20,-.30)*r; c*=1.-.52*smoothstep(1.35,.55,length(s*vec2(1.,1.08))/r); } gl_FragColor=vec4(c,1.); }`}));d.frustumCulled=!1,d.renderOrder=-1,v.add(d),this.dc=new di(26,1,.1,60)}this.dp!==a&&(this.dp=a,this.paint(a,this.du));let l=this.db;this.dl!==t&&(this.dl=t,t&&this.dress(l,t)),l.m.visible=!!t;let h=this.du,c=this.dc;h.tm.value=r*.001,h.asp.value=this.w/this.h,l.q.premultiply(new oi().setFromAxisAngle(Nt(.25,.9,.3).normalize(),i*.7+(n.d||0))),n.e&&l.q.premultiply(new oi().setFromAxisAngle(Nt(1,0,0),n.e)),n.d=n.e=0,l.m.position.set(0,0,0),this.turn(l);let p=this.h*o,u=this.w/p,g=Math.max(1/Math.tan(.2269),1/Math.tan(.2269)/u)*(s||1.45);c.position.set(0,.35*g*.2,g),c.lookAt(0,0,0),c.setViewOffset(this.w,p,0,0,this.w,this.h),c.updateProjectionMatrix();let _=1/(g*Math.tan(.2269))*o;h.sh.value.set(0,1-o,t?_:0),this.r.render(this.ds,c)}swatch(t,i,r,a){this.desk(null,0,i*9100,t,{},1);let n=document.createElement("canvas"),o=this.c.width;n.width=r,n.height=a;let s=Math.min(o,this.c.height*r/a),l=s*a/r;return n.getContext("2d").drawImage(this.c,0,i*137%Math.max(1,this.c.height-l),s,l,0,0,r,a),n.toDataURL("image/jpeg",.82)}};var Ns={load(e,t,i){let r=(o,s)=>{let l=new Path2D;for(let h=Math.round(o/vt),c=0;h<=Math.min(e.n-1,s/vt);h+=2,c++)c?l.lineTo(e.P[h][0],e.P[h][2]):l.moveTo(e.P[h][0],e.P[h][2]);return l};this.M=e,this.tint=i,this.col={land:t.inks[1],ink:t.ink,way:"#fff8ea"},this.all=r(2,e.len-2),this.cor=e.corners.filter(o=>o.level).map(o=>[r(o.a,o.b),o.level]);let a=e.at(e.finish,-kt-2),n=e.at(e.finish,kt+2);this.fin=new Path2D,this.fin.moveTo(a[0],a[2]),this.fin.lineTo(n[0],n[2]),this.R=30,this.t=0,this.f=null},draw(e,t,i){let r=t.me,a=t.all.slice(1).map(P=>Math.abs(P.s-r.s)).sort((P,I)=>P-I),n=a[Math.min(2,a.length-1)];if(this.R=Oe(this.R,ve(11+n*1.25,16,105),Math.min(1,i*1.1)),this.t+=i,this.t<.03&&this.done===t)return;this.t=0,this.done=t;let o=e.clientWidth,s=e.clientHeight;if(!o)return;let l=Math.min(devicePixelRatio||1,2);e.width!==Math.round(o*l)&&(e.width=Math.round(o*l),e.height=Math.round(s*l));let h=this.M.right(r.s),c=Math.hypot(h[0],h[2])||1,p=h[2]/c,u=-h[0]/c;this.f=this.f?[Oe(this.f[0],p,.25),Oe(this.f[1],u,.25)]:[p,u];let g=Math.hypot(...this.f)||1,_=this.f[0]/g,v=this.f[1]/g,f=e.getContext("2d"),d=this.col,w=s*.6/this.R,U=o/2,A=s*.64,E=r.p[0],b=r.p[2],m=P=>{let I=P[0]-E,F=P[2]-b;return[U+w*(-I*v+F*_),A-w*(I*_+F*v)]};f.setTransform(l,0,0,l,0,0),f.fillStyle=d.land,f.fillRect(0,0,o,s),f.lineJoin=f.lineCap="round",f.setTransform(-l*w*v,-l*w*_,l*w*_,-l*w*v,l*(U-w*(-E*v+b*_)),l*(A+w*(E*_+b*v)));let y=Math.max(kt*2,12/w),N=(P,I,F)=>{f.strokeStyle=I,f.lineWidth=F,f.stroke(P)};N(this.all,d.ink,y+5/w),N(this.all,d.way,y),f.lineCap="butt";for(let[P,I]of this.cor)N(P,I===2?"#ff6a58":"#ffcf5c",y);N(this.fin,d.ink,4.5),f.setLineDash([2.4,2.4]),N(this.fin,"#fff",4.5),f.setLineDash([]),f.setTransform(l,0,0,l,0,0);let T=(P,I,F,R,k)=>{f.beginPath(),f.arc(P,I,F,0,7),f.fillStyle=R,f.fill(),f.lineWidth=k,f.strokeStyle=d.ink,f.stroke()};for(let P of t.all.slice(1)){let[I,F]=m(P.p),R=ve(I,8,o-8),k=ve(F,8,s-8),G=Math.abs(R-I)+Math.abs(k-F)>2;T(R,k,G?4:5.2,this.tint[P.id],G?1.5:2)}T(U,A,8.5,d.ink,1),f.beginPath(),f.arc(U,A,6.2,0,7),f.fillStyle=this.tint[0],f.fill(),f.lineWidth=2,f.strokeStyle="#fff",f.stroke()}};var E1=[0,2,4,7,9],od=e=>{let t=Math.round(ve(e,0,1)*13);return 196*Math.pow(2,(E1[t%5]+12*Math.floor(t/5))/12)},Ge={c:null,on:!0,init(){if(this.c){this.c.state==="suspended"&&this.c.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.c=new e;this.out=t.createGain(),this.out.gain.value=this.on?.9:0;let i=t.createDynamicsCompressor();this.out.connect(i),i.connect(t.destination);let r=t.sampleRate*1.8,a=t.createBuffer(2,r,t.sampleRate);for(let h=0;h<2;h++){let c=a.getChannelData(h);for(let p=0;p<r;p++)c[p]=(Math.random()*2-1)*Math.pow(1-p/r,2.6)}this.rv=t.createConvolver(),this.rv.buffer=a;let n=t.createGain();n.gain.value=.3,this.rv.connect(n),n.connect(this.out);let o=t.createBuffer(1,t.sampleRate*2,t.sampleRate),s=o.getChannelData(0);for(let h=0;h<s.length;h++)s[h]=Math.random()*2-1;this.nb=o;let l=(h,c,p)=>{let u=t.createBufferSource();u.buffer=o,u.loop=!0;let g=t.createBiquadFilter();g.type=h,g.frequency.value=c,g.Q.value=p;let _=t.createGain();return _.gain.value=0,u.connect(g),g.connect(_),_.connect(this.out),u.start(),{fl:g,g:_}};this.wind=l("bandpass",500,.8),this.roll=l("bandpass",260,1.3),this.hum=l("lowpass",150,1.1),this.jet=l("bandpass",900,1.6)},mute(e){this.on=!e,this.c&&this.out.gain.setTargetAtTime(e?0:.9,this.c.currentTime,.05)},hush(){for(let e of["wind","roll","hum","jet"])this[e]&&this[e].g.gain.setTargetAtTime(0,this.c.currentTime,.12);this.band=!1},ride(e,t){let i=this.c;if(!i)return;let r=i.currentTime,a=ve(t.v/44,0,1),n=!t.air&&t.fell<=0,o=(l,h,c)=>this[l].g.gain.setTargetAtTime(h,r,c||.06),s=e.loopAt(t.s)?1.5:1;o("wind",a*a*(t.air||t.fell>0?.36:.21)),this.wind.fl.frequency.setTargetAtTime(320+1100*a,r,.1),o("roll",n?(.1+.5*a)*s:0,.03),this.roll.fl.frequency.setTargetAtTime((190+620*a)*(1+Math.abs(t.d)*.09),r,.06),o("hum",n?.75*a*s:0,.04),this.hum.fl.frequency.setTargetAtTime(90+190*a,r,.1),o("jet",t.draft*.16,.09),this.jet.fl.frequency.setTargetAtTime(700+500*t.draft,r,.25),this.music(r)},tone(e,t,i,r,a,n){let o=this.c;if(!o)return;let s=o.createOscillator(),l=o.createGain();return s.type=a||"sine",s.frequency.value=e,l.gain.setValueAtTime(0,t),l.gain.linearRampToValueAtTime(r,t+.006),l.gain.exponentialRampToValueAtTime(8e-4,t+i),s.connect(l),l.connect(this.out),n&&l.connect(this.rv),s.start(t),s.stop(t+i+.02),s},hit(e,t,i,r){let a=this.c;if(!a)return;let n=a.createBufferSource(),o=a.createGain(),s=a.createBiquadFilter();n.buffer=this.nb,s.type="highpass",s.frequency.value=r,o.gain.setValueAtTime(i,e),o.gain.exponentialRampToValueAtTime(8e-4,e+t),n.connect(s),s.connect(o),o.connect(this.out),n.start(e,Math.random()),n.stop(e+t)},startBand(){this.band=!0,this.beat=0,this.bt=this.c?this.c.currentTime+.05:0},bell(e,t,i,r){this.tone(e,t,r||.5,i,"sine",1),this.tone(e*3.98,t,.09,i*.35,"sine")},music(e){if(!this.band)return;this.bt<e-.2&&(this.bt=e+.02);let t=60/138/4;for(;this.bt<e+.12;){let i=this.beat%256,r=i%16,a=(i>>4)%8,n=this.bt+(r&1?t*.14:0),o=[98,98,130.8,110,98,98,146.8,130.8][a];if(r===0||r===6||r===10){let c=this.tone(128,n,.2,r?.24:.42);c&&c.frequency.exponentialRampToValueAtTime(46,n+.1)}(r===4||r===12)&&(this.hit(n,.09,.13,1900),this.tone(620,n,.05,.07,"triangle")),r%2===0&&this.hit(n,.022,r%4===2?.055:.02,8200),[0,3,6,8,11,14].includes(r)&&this.tone(o,n,.17,.16,"triangle");let s=[0,-1,7,4,-1,9,7,-1,12,-1,9,7,4,-1,7,2],l=[7,4,-1,12,9,-1,7,14,-1,12,9,7,-1,4,2,-1],h=i>>6&1?l[r]:s[(r+(a&1)*5)%16];h>=0&&this.bell(o*4*Math.pow(2,h/12),n,.045+(r%4===0?.02:0)),this.beat++,this.bt+=t}},clack(e){if(!this.c)return;let t=this.c.currentTime,i=2300+Math.random()*700;this.tone(i,t,.07,.2*e),this.tone(i*1.71,t,.045,.14*e),this.tone(i*2.63,t,.03,.08*e),this.hit(t,.012,.3*e,4200)},ping(e){if(!this.c)return;let t=this.c.currentTime;[1318,2637,3520].forEach((i,r)=>this.tone(i,t,.5-r*.12,.12*e/(r+1),"sine",1)),this.hit(t,.02,.2*e,3e3)},bounce(e){if(!this.c)return;let t=this.c.currentTime,i=this.tone(150,t,.26,.42*e,"triangle");i&&(i.frequency.setValueAtTime(110,t),i.frequency.exponentialRampToValueAtTime(330,t+.14)),this.clack(.5*e),this.hit(t,.06,.25*e,700)},thud(e){if(!this.c)return;let t=this.c.currentTime,i=this.tone(170,t,.16,e);i&&i.frequency.exponentialRampToValueAtTime(70,t+.12),this.hit(t,.07,e*.4,1200)},splash(e){if(!this.c)return;let t=this.c.currentTime;this.hit(t,.5,.3*e,700),this.hit(t+.04,.35,.2*e,2400);for(let i=0;i<5;i++){let r=this.tone(420+Math.random()*500,t+.12+i*.07,.1,.09*e);r&&r.frequency.exponentialRampToValueAtTime(1100+Math.random()*600,t+.2+i*.07)}},drop(){if(!this.c)return;let e=this.tone(900,this.c.currentTime,.9,.09,"sine",1);e&&e.frequency.exponentialRampToValueAtTime(190,this.c.currentTime+.85)},end(e){this.c&&(e?[523,659,784,1047,1319]:[392,349,311,196]).forEach((t,i)=>this.tone(t,this.c.currentTime+i*.11,.8,.13,"triangle",1))},chime(e,t){if(!this.c)return;let i=523.25*Math.pow(2,[0,2,4,5,7,9,11,12][e]/12),r=t||this.c.currentTime;this.tone(i,r,1.1,.26,"sine",1),this.tone(i*2.76,r,.32,.07,"sine",1),this.tone(i*5.4,r,.1,.035,"sine")},tick(e){this.c&&this.tone(e?880:440,this.c.currentTime,.25,.2,"triangle",1)}};var dn=window.Native||null,ql=/iP(hone|ad|od)/.test(navigator.userAgent)?-1:1,Ki=null,ld=e=>{let t=e.accelerationIncludingGravity;if(!t||t.x==null)return;let i=Ki?.28:1,r=[t.x*ql,t.y*ql,t.z*ql];Ki=Ki?Ki.map((a,n)=>a+(r[n]-a)*i):r},hd=!dn&&window.claude&&window.claude.use?window.claude.use("permissions").catch(()=>null):null,pn={on:!1,start(){!dn&&!this.on&&window.DeviceMotionEvent&&(this.on=!0,addEventListener("devicemotion",ld))},stop(){removeEventListener("devicemotion",ld),this.on=!1,Ki=null},async ask(){if(dn)return dn.hasTilt();if(!("ontouchstart"in window)||!window.DeviceMotionEvent)return!1;try{let e=hd?await Promise.race([hd,new Promise(t=>setTimeout(t,9e3))]):null;e&&e.request&&await e.request(["motion"])}catch{}try{window.DeviceMotionEvent&&DeviceMotionEvent.requestPermission&&await DeviceMotionEvent.requestPermission()}catch{}this.start();for(let e=0;e<12&&!Ki;e++)await new Promise(t=>setTimeout(t,120));return!!Ki}},un=dn||{hasTilt:()=>!!Ki,tiltOn(e){e&&pn.start()},tilt:()=>Ki?Ki.join(","):""},Rr=180/Math.PI,$l=e=>(e%360+540)%360-180,we={mode:"tilt",sens:1,flip:!1,steer:0,gas:0,fwd:0,n:0,live:!1,raw:0,p0:null,r0:0,w0:0,side:!1,over:!1,lf:1,rawL:0,q0:null,touch:{steer:0,gas:.35},keys:{},has:()=>!!(un&&un.hasTilt&&un.hasTilt()),on(e){this.has()&&un.tiltOn(!!e),this.live=!1,this.v=null},useTilt(){return this.mode==="tilt"&&this.has()},clear(){this.p0=null,this.n=0},level(e,t,i){let[r,a,n]=e,o=Math.hypot(r,a,n)||1,s=Math.asin(ve(-r/o,-1,1))*Rr;this.side=Math.abs(s)>(t?28:46),this.over=!this.side&&n/o<-.3,this.p0=Math.atan2(n,a)*Rr,this.w0=Math.atan2(-r,a)*Rr,this.r0=i||Math.abs(s)>12?s:0,this.q0=t||null},blind(){return this.side&&!this.q0},read(e){if(!this.useTilt()){let f=this.touch,d=this.keys,w=Math.min(1,e*14),U=d.l||d.r||d.u||d.d;this.steer=Oe(this.steer,U?(d.r?1:0)-(d.l?1:0):f.steer,U?w*.6:w),this.gas=Oe(this.gas,d.d?-1:d.u?1:f.gas,w);return}let t=un.tilt();if(!t)return;let i=t.split(",").map(Number),r=i.slice(0,3),a=i.length>6&&i.slice(3,7).every(Number.isFinite)&&Math.hypot(...i.slice(3,7))>.5?i.slice(3,7):null,[n,o,s]=r,l=Math.hypot(n,o,s);if(!(l>4))return;this.v=r.map(f=>f/l),this.q=a,this.live=!0,this.p0==null&&this.level(r,a);let h,c;if(this.side){if(h=$l(Math.atan2(-n,o)*Rr-this.w0),c=0,a&&this.q0){let[f,d,w,U]=this.q0,[A,E,b,m]=a,y=U*A-f*m-d*b+w*E,N=U*m+f*A+d*E+w*b;c=-$l(2*Math.atan2(y,N)*Rr)}}else h=this.rawL=Math.asin(ve(-n/l,-1,1))*Rr-this.r0,this.over&&(h*=this.lf),c=$l(Math.atan2(s,o)*Rr-this.p0);this.raw=c;let p=[32,24,17][this.sens],u=(f,d)=>Math.sign(f)*Math.max(0,Math.abs(f)-d),g=ve(u(h,1.5)/p,-1,1),_=u(c*(this.flip?-1:1),2),v=this.fwd||[14,11,8][this.sens];this.steer=Math.sign(g)*Math.pow(Math.abs(g),1.18),this.gas=ve(_/(_>0?v:[15,12,9][this.sens]),-1,1)},settle(e,t){if(e&&(this.n=0),!this.useTilt()||!this.live||!this.v)return;if(this.n||(this.sv=[0,0,0],this.sq=this.q?[0,0,0,0]:null),this.n++,this.v.forEach((r,a)=>{this.sv[a]+=r}),this.sq&&this.q){let r=this.sq.reduce((a,n,o)=>a+n*this.q[o],0)<0?-1:1;this.q.forEach((a,n)=>{this.sq[n]+=a*r})}let i=this.sq?Math.hypot(...this.sq):0;this.level(this.sv,i>0?this.sq.map(r=>r/i):null,t)},centre(){if(!(!this.useTilt()||!this.v))if(this.side){let e=this.w0;this.level(this.v,this.q,!0),this.w0=e,this.side=!0}else this.p0=Math.atan2(this.v[2],this.v[1])*Rr}};var gt=(e,t,i,r,a,n,o,s,l)=>({id:e,name:t,look:{kind:i,a:r,b:a,c:n},st:o.split("").map(Number),tier:s,say:l}),fn=["","Common","Uncommon","Rare","Legend"],cd=["Speed","Grip","Weight","Brakes"],Ia=[gt("clay","Old Clay",3,1,11,10,"2343",1,"Dug up in somebody\u2019s garden."),gt("pepper","Peppermint",7,0,10,0,"3333",1,"Smells faintly of sweets."),gt("bee","Bumblebee",1,2,13,2,"3423",1,"Buzzes on fast straights."),gt("puddle","Puddle",6,6,5,10,"3324",1,"Leaves everything a bit damp."),gt("lime","Limeade",0,3,10,4,"4323",1,"Fizzy, and a bit light."),gt("brick","Brick End",3,0,1,12,"2352",1,"You don\u2019t bump it. It bumps you."),gt("ink","Inkling",3,7,6,10,"3225",1,"Not the quickest, but it brakes later than anyone."),gt("cats","Alley Cat",0,4,2,11,"3432",1,"Always lands on its feet."),gt("ox","Oxblood",1,0,13,10,"4342",2,"Deep red and in no hurry to share."),gt("sea","Sea Glass",6,5,4,10,"3514",2,"Smoothed by a thousand tides."),gt("plum","Sugar Plum",2,8,9,10,"4333",2,"Sparkly, and knows it."),gt("ball","Ball Bearing",4,11,6,11,"4153",2,"Escaped from a digger."),gt("jelly","Jellyfish",5,9,8,6,"3424",2,"Glows when it\u2019s cross."),gt("humbug","Humbug",7,13,10,13,"4432",2,"Bah."),gt("lagoon","Lagoon",1,5,6,2,"3335",3,"You can hear the sea in it."),gt("lava","Lava Lamp",5,1,0,2,"5324",3,"Mesmerising. Watch the road."),gt("cannon","Cannonball",4,13,1,12,"4253",3,"Clears its own path."),gt("tiger","Tiger Eye",0,1,13,2,"4523",3,"Corners like it\u2019s hunting."),gt("frost","Frostbite",6,10,6,5,"5432",3,"Cold, quick and quiet."),gt("squid","Giant Squid",3,13,9,7,"3425",3,"Ten arms, and every one of them is a brake."),gt("milky","Milky Way",2,7,8,10,"5424",4,"There\u2019s a whole sky in there."),gt("gold","King\u2019s Gold",4,2,0,1,"4353",4,"Heavier than it looks. Worth it."),gt("phoenix","Phoenix",5,0,2,1,"5334",4,"Lose it and it always comes back. For someone else."),gt("doodle","The Marblehorn",3,9,5,2,"4434",4,"The one the whole playground talks about.")],mt=e=>Ia.find(t=>t.id===e)||null,ud=["clay","pepper","puddle"],w1=["Pip","Bosco","Cleo","Taw","Mibs","Dottie","Flint","Rosetta","Ember","Suma","Indigo","Onyx","Mirage","Kintsugi"];function dd(e,t,i){let r=Math.max(1,...e.map(h=>mt(h).tier)),a=w1.slice(),n=Ia.filter(h=>!e.includes(h.id)),o=[],s=h=>h.splice(Math.floor(i()*h.length),1)[0],l=Math.min(4,r+1);for(let h of[Math.max(1,l-1),l,1+Math.floor(i()*l)]){let c=n.filter(u=>u.tier===h);for(let u=l;!c.length&&u>0;u--)c=n.filter(g=>g.tier===u);if(c.length||(c=n.slice()),!c.length)break;let p=c[Math.floor(i()*c.length)];n.splice(n.indexOf(p),1),o.push({name:s(a),id:p.id,need:Math.max(1,p.tier-1),skill:[0,.7,.755,.845,.925][p.tier]+Math.min(.02,t*.0015)+(i()-.5)*.02,l:Math.min(4,Math.floor(i()*2)+p.tier-1),r:Math.floor(i()*4)})}return o}var H=e=>document.querySelector(e),Ve=e=>String(e).replace(/[&<>"']/g,t=>"&#"+t.charCodeAt(0)+";"),ki=["","1st","2nd","3rd","4th","5th","6th"],fi=e=>e>=60?Math.floor(e/60)+":"+(e%60).toFixed(1).padStart(4,"0"):e.toFixed(1)+" s",Pr=window.Native||null,li=(e,t)=>{try{let i=Pr?Pr.load(e):localStorage.getItem("marblehorn_"+e),r=i?JSON.parse(i):t;return r==null||typeof r!=typeof t||Array.isArray(r)!==Array.isArray(t)?t:r}catch{return t}},Je=(e,t)=>{try{Pr?Pr.save(e,JSON.stringify(t)):localStorage.setItem("marblehorn_"+e,JSON.stringify(t))}catch{}},Oi=e=>!!e&&typeof e=="object"&&!Array.isArray(e),Cr=Number.isFinite,yi=(e,t,i)=>Number.isInteger(e)&&e>=t&&e<=i,pd=(e,t)=>Object.fromEntries(Object.entries(e).filter(([,i])=>t(i))),fd=e=>{let t=Object.assign({},Un,Oi(e)?e:{});yi(t.kind,0,Br.length-1)||(t.kind=Un.kind);for(let i of"abc")yi(t[i],0,Wt.length-1)||(t[i]=Un[i]);return t},md=e=>{if(!Oi(e)||typeof e.id!="string"||!Array.isArray(e.prof)||e.prof.length<20||!e.prof.every(Cr))return!1;(typeof e.name!="string"||!e.name)&&(e.name="A track"),yi(e.pal,0,Ft.length-1)||(e.pal=0),e.t!=null&&!Cr(e.t)&&(e.t=.5);for(let t of["j","m"])e[t]!=null&&(Array.isArray(e[t])?e[t]=e[t].filter(i=>Array.isArray(i)&&Cr(i[0])&&Cr(i[1])):delete e[t]);return!0},A1=e=>!Oi(e)||typeof e.id!="string"||typeof e.run!="string"||!(e.time>0)||!Oi(e.track)||(e.track.prof?!md(e.track):!(yi(e.track.l,0,4)&&yi(e.track.r,0,3)))?!1:(e.from=String(e.from||"A friend"),e.look=fd(e.look),!0),R1=e=>{let t={open:yi(e.open,0,Vt.length-1)?e.open:0,s:{}};for(let[i,r]of Object.entries(Oi(e.s)?e.s:{}))Vt[i]&&Oi(r)&&yi(r.round,0,4)&&(t.s[i]={...r,pts:Oi(r.pts)?r.pts:{},res:Array.isArray(r.res)?r.res:[],best:yi(r.best,1,6)?r.best:0,wins:Oi(r.wins)?r.wins:{}});return t},C1=e=>{let t={mode:"tilt",sens:1,flip:!1,help:!0,fwd:0,tuned:0,over:1,...e};return t.mode!=="touch"&&(t.mode="tilt"),yi(t.sens,0,2)||(t.sens=1),(!Cr(t.fwd)||t.fwd<0||t.fwd>40)&&(t.fwd=0),t.over!==-1&&(t.over=1),t.name!=null&&typeof t.name!="string"&&delete t.name,t},P1=e=>{let t={wins:0,n:0,of:null,...e};t.m=Array.isArray(t.m)?[...new Set(t.m)].filter(mt):[],t.m.length||(t.m=ud.slice());for(let i of["wins","n"])Cr(t[i])||(t[i]=0);return(!Array.isArray(t.of)||!t.of.every(i=>Oi(i)&&mt(i.id)&&Cr(i.skill)&&Cr(i.need)&&yi(i.l,0,4)&&yi(i.r,0,3)))&&(t.of=null),t},gd=e=>pd(e,t=>Oi(t)&&t.t>0&&typeof t.run=="string"&&t.run),C={best:pd(li("times",{}),e=>Oi(e)&&yi(e.p,1,6)),own:li("own",[]).filter(md),mute:li("mute",!1),lg:R1(li("league",{})),set:C1(li("set",{})),look:fd(li("look",{})),seen:li("seen",0),use:li("use",""),bag:P1(li("bag",{})),fast:li("fastest",0),ch:li("challenges",[]).filter(A1),mode:"",M:null,r:null};if(li("pace",0)<6){for(let e in C.best)C.best[e]={p:C.best[e].p};Je("times",C.best),Je("ghosts",{}),C.ch=[],Je("challenges",[]),C.seen>1&&(C.seen=1,Je("seen",1)),Je("pace",6)}var Lr=()=>{we.mode=C.set.mode,we.sens=C.set.sens,we.flip=C.set.flip,we.fwd=C.set.fwd,we.lf=C.set.over};Lr();var Yl=new Map,Ds=e=>(Yl.has(e.id)||Yl.set(e.id,e.prof?Cn(e.prof,e.t):Zs(e.seed,e.diff,e.len)),Yl.get(e.id)),vd=e=>Ri(e)||C.own.find(t=>t.id===e),Us=e=>e.seed||Math.abs([...e.id].reduce((t,i)=>t*31+i.charCodeAt(0)|0,7))%9973+1,Ji=e=>{document.body.className=e},ot=e=>{try{if(Pr)return Pr.haptic(e);navigator.vibrate&&navigator.vibrate(e>=3?[45,60,45]:[8,18,35][e])}catch{}};function mi(e){let t=Ft[e%Ft.length],i=document.documentElement.style,r=(a,n)=>"#"+[1,3,5].map(o=>Math.round(parseInt(a.substr(o,2),16)*(1-n)+255*n).toString(16).padStart(2,"0")).join("");i.setProperty("--ink",t.ink),i.setProperty("--mid",r(t.ink,.17)),i.setProperty("--hot",t.rail),i.setProperty("--on",Fh(t.rail)>.52?"#1a1410":"#fff"),i.setProperty("--pale",t.inks[2]),C.pal=t}var Oa=null;async function Is(e){try{if(Pr)return Pr.keepOn(e);e&&!Oa&&navigator.wakeLock?Oa=await navigator.wakeLock.request("screen"):!e&&Oa&&(Oa.release(),Oa=null)}catch{Oa=null}}var mn=(e,t)=>`<p class="cor"><span><i></i>${e[0]} flat out</span><span><i class="a"></i>${e[1]} ease off</span><span><i class="r"></i>${e[2]} brake</span>${t||""}</p>`,Kl=e=>e.corners.reduce((t,i)=>(t[i.level]++,t),[0,0,0]);var Sd,yd,ai,_d=["The Wobbler","Swirl Drop","Pocketful","Rattle and Roll","Glass Half Full","Lost My Marbles","The Clacker","Round the Twist","Speed Merchant","Taw and Order"],bd=(e,t)=>e.pz[ve(Math.round(t/3),0,e.n-1)]/gr,S={prof:null,t:.5},ka=e=>.5+.34*Math.sin(e*9.2+.4)*At(0,.16,e)*(1-At(.86,1,e)),Td=["Sweeping","Gentle","Natural","Tight","Hairpins"],Jl=()=>{let e=H("#live"),t=e.clientWidth,i=e.clientHeight,r=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--top"))||0,a=26,n=r+90,o=i-30;return{w:t,h:i,m:a,y0:n,y1:o,X:s=>a+s*(t-2*a),Y:s=>n+s*(o-n)}},Ba=e=>{let t=0;for(let i=0;i<Xe;i++)t+=S.prof[e*Xe+i]>=0;return t>Xe*.6},Md=e=>(e/1e3).toFixed(1)+" km",Ed=()=>[...Array(S.n).keys()].find(e=>!Ba(e)),Kr=["","jump","big jump","loop"],Bs=e=>e[0].toUpperCase()+e.slice(1),wd=e=>`<svg viewBox="-20 -20 40 40" aria-hidden="true"><circle r="17" fill="#fff" stroke="var(--ink)" stroke-width="3"/>${e===3?'<circle cy="-1" r="7" fill="none" stroke="var(--hot)" stroke-width="4.4"/><path d="M-10 6.5H10" stroke="var(--hot)" stroke-width="4"/>':`<path transform="scale(${e===2?1.12:.72})" d="M-10 6.5H9V-8.5Z" fill="var(--hot)" stroke="var(--ink)" stroke-width="1.6"/>`}</svg>`,Ad=[0,1,2,3,5,6,8,9].map(e=>Wt[e]),Fs=20,L1=64;function Rd(e){({home:Sd,start:yd,Snd:ai}=e),clearTimeout(S.late),S.late=0,C.mode="draw",Ji("rec"),C.after=!1,S.prof=new Float32Array(Xe*Fr).fill(-1),S.n=1,S.k=0,S.step=0,S.id="d"+Date.now().toString(36),S.j=[],S.fit=[],S.m=0,S.tn=[],S.say="",S.any=!1,S.dirty=!0,S.sh=null,S.drag=null,S.pick=0,S.sel=null,S.t=.5,S.t0=performance.now(),S.pal=S.pal==null?Math.floor(Math.random()*Ft.length):(S.pal+1)%Ft.length,mi(S.pal),H("#rec").innerHTML=`<canvas id="live"></canvas><button class="pill tl" id="rb">Back</button><div class="seg steps" id="st">${["Draw","Bends","Jumps","Tune"].map((s,l)=>`<button data-i="${l}">${l+1} ${s}</button>`).join("")}</div><div class="deck"><div class="parts" id="ps2"></div><h2 id="dh"></h2><div id="rt" aria-live="polite"></div><div id="ct"></div><div class="two"><button class="btn alt" id="cl"></button><button class="btn" id="up"></button></div></div><div id="gst"></div>`,ks(0),H("#rb").onclick=Ql,H("#st").onclick=s=>{let l=s.target.closest("button");l&&!l.disabled&&ks(+l.dataset.i)},H("#ps2").onclick=s=>{let l=s.target.closest("button");l&&Os(+l.dataset.k)},H("#cl").onclick=()=>{S.step===0?(S.prof.fill(-1,S.k*Xe,(S.k+1)*Xe),S.t0=performance.now(),S.prof.every(s=>s<0)&&(S.j=[]),Fa()):S.step===1?(S.pal=(S.pal+1)%Ft.length,mi(S.pal),S.dirty=!0):S.step===3?(S.tn=[],S.say="",Jr(),S.dirty=!0):(Zi(),S.j.length?(S.j=[],S.say="All cleared."):(S.j=ro(S.sh,mr(Math.random()*1e9),.4).map(([s,l])=>[Zl(s),l]),S.say=S.j.length?"Done. Drag any of them to move it.":"There\u2019s no straight bit long enough. Try gentler bends.",ot(1)),S.fit=Mr(S.sh,S.j),S.dirty=!0),zt()},H("#up").onclick=()=>{let s=Ed();if(s!=null)return Os(s);S.step<3?ks(S.step+1):B1()},H("#ct").onclick=s=>{let l=s.target.closest("button");if(l){if(l.id==="lp"&&S.n<Fr){let h=Ba(S.n-1);S.n++,Fa(),Os(h?S.n-1:S.k)}if(l.id==="lm"&&S.n>1&&(S.n--,S.prof.fill(-1,S.n*Xe,(S.n+1)*Xe),S.j=S.j.filter(h=>h[0]<S.n),Fa(),Os(Math.min(S.k,S.n-1))),l.id==="rm"&&(S.j=S.j.filter(h=>h!==S.sel),S.say=`${Bs(Kr[S.sel[1]])} removed.`,Zi(),S.fit=Mr(S.sh,S.j),ot(0),zt()),l.id==="kp"&&(Zi(),S.say="",zt()),l.dataset.t&&!S.was){let h=+l.dataset.t,c=S.pick===h;Zi(),S.say="",c||(S.pick=h,S.ok=Cd(h),S.say=S.ok.length?"":Pd(h),S.ok.length||(S.pick=0)),zt()}S.was=0}},H("#rt").onclick=s=>{s.target.closest("#hear")&&D1()},H("#ct").onpointerdown=s=>{let l=s.target.closest("[data-n]");if(l)return s.preventDefault(),N1(+l.dataset.n);let h=s.target.closest("[data-t]");S.was=0,h&&(ai.init(),h.setPointerCapture(s.pointerId),Nd(+h.dataset.t,null,s))},H("#ct").oninput=s=>{S.t=s.target.value/100,S.say="",H("#tn").textContent=Td[Math.min(4,Math.floor(S.t*5))],S.late||(S.late=setTimeout(()=>{S.late=0,C.mode==="draw"&&S.any&&(Fa(),zt())},80))},H("#rec").onpointermove=s=>{S.drag&&s.pointerId===S.drag.id&&I1(s)},H("#rec").onpointerup=s=>{S.drag&&s.pointerId===S.drag.id&&xd()},H("#rec").onpointercancel=s=>{S.drag&&s.pointerId===S.drag.id&&(S.drag.s=-1,S.drag.bin=!1,S.drag.far=99,xd())};let t=H("#live"),i=null,r=-1,a=s=>{let l=t.getBoundingClientRect(),h=Jl();return[S.k*Xe+ve((s.clientY-l.top-h.y0)/(h.y1-h.y0),0,1)*(Xe-1),ve((s.clientX-l.left-h.m)/(h.w-2*h.m),0,1)]},n=(s,l)=>{let h=Math.max(1,Math.ceil(Math.abs(l[0]-s[0])));for(let c=0;c<=h;c++)S.prof[ve(Math.round(s[0]+(l[0]-s[0])*c/h),S.k*Xe,(S.k+1)*Xe-1)]=s[1]+(l[1]-s[1])*c/h},o=s=>{let l=od(s[1]),h=performance.now();l===r&&h-S.st<260||h-(S.st||0)<55||(r=l,S.st=h,ai.c&&(ai.tone(l,ai.c.currentTime,.5,.16,"sine",1),ai.tone(l*2,ai.c.currentTime,.2,.05,"triangle")),ot(0))};t.onpointerdown=s=>{if(ai.init(),!(S.step===1||S.step===3)){if(S.step===2)return O1(s);if(!i){try{t.setPointerCapture(s.pointerId)}catch{}i=a(s),i.id=s.pointerId,Ba(S.k)&&i[0]-S.k*Xe<Xe*.12&&S.prof.fill(-1,S.k*Xe,(S.k+1)*Xe),S.any=!0,S.sh=null,S.say="",n(i,i),S.dirty=!0,o(i)}}},t.onpointermove=s=>{if(!i||S.step||s.pointerId!==i.id)return;let l=s.getCoalescedEvents?s.getCoalescedEvents():[];for(let h of l.length?l:[s]){let c=a(h);c.id=i.id,n(i,c),i=c}S.dirty=!0,o(i)},t.onpointerup=t.onpointercancel=s=>{!i||s.pointerId!==i.id||(i=null,r=-1,Fa(),zt())}}function N1(e){ai.init(),Jr(),ai.chime(e),ot(0);let t=H(`[data-n="${e}"]`);if(t.classList.remove("hit"),t.offsetWidth,t.classList.add("hit"),S.tn.length>=L1)return S.say="That\u2019s as long as a tune can be.",zt();let i=performance.now(),r=S.tn[S.tn.length-1],a=r?Math.min(1.2,(i-S.tt)/1e3):0,n=r&&a<.05?0:Math.max(r?2:0,Math.round(a*Fs));S.tt=i;let o=r?r[0]+n:0;S.tn.some(s=>s[0]===o&&s[1]===e)||S.tn.push([o,e]),S.say="",S.dirty=!0,zt()}function Jr(){(S.play||[]).forEach(clearTimeout),S.play=null,S.ph=-1,S.dirty=!0}function D1(){ai.init();let e=S.play;if(Jr(),e)return zt();let t=S.tn[S.tn.length-1][0];S.play=S.tn.map(([i,r],a)=>setTimeout(()=>{if(C.mode!=="draw"||S.step!==3)return Jr();ai.chime(r),S.ph=a,S.dirty=!0;let n=H(`[data-n="${r}"]`);n&&(n.classList.remove("hit"),n.offsetWidth,n.classList.add("hit"))},i*1e3/Fs+60)),S.play.push(setTimeout(()=>{Jr(),zt()},t*1e3/Fs+700)),zt()}var Zi=()=>{S.pick=0,S.sel=null,S.ok=null,S.dirty=!0},Zl=e=>+bd(S.sh,e).toFixed(5),ks=e=>{Jr(),e&&(!S.sh||S.m!==S.n)&&(Fa(),(!S.sh||S.m!==S.n)&&(e=0)),S.step=e,S.say="",Zi(),e&&S.k&&(S.k=0),zt()},Os=e=>{S.k=ve(e,0,S.n-1),S.say="",Zi(),S.t0=performance.now(),zt()};function Ql(){S.step?ks(S.step-1):Sd()}function Fa(){S.dirty=!0,S.sh=null,S.any=S.prof.some(i=>i>=0);let e=0;for(;e<S.n&&Ba(e);)e++;if(S.m=e,S.fit=[],!e)return;let t=Id(S.prof.subarray(0,e*Xe));S.prof.set(t),S.pts=Cn(t,S.t),S.sh=vr(S.pts),S.fit=Mr(S.sh,S.j)}function eh(){let e=S.sh,t=Jl(),i=.01;for(let a=0;a<e.n;a+=2)i=Math.max(i,Math.abs(e.px[a])/270);let r=Math.min(1,.5/i)/270;return a=>{let n=ve(Math.round(a/3),0,e.n-1);return[t.X(.5-e.px[n]*r),t.Y(e.pz[n]/gr-S.k)]}}function Cd(e){let t=S.sh,i=[],r=S.j.map(n=>[_r(t,n[0]),n[1]]),a=-1;for(let n=0;n<t.n;n++){let o=t.pz[n]/gr-S.k;if(o<0||o>=1)continue;let s=_r(t,Zl(n*3));s===a||Nn(t,s,e)||r.some(([l,h])=>l<s?s-l<=(h===2?80:60):l-s<=(e===2?80:60))||(a=s,i.push(s))}return i}var Pd=e=>`No room here for another ${Kr[e]}. ${S.j.length?"Move something, or try gentler bends.":"It needs a straight bit, so try gentler bends."}`,Ld=(e,t,i)=>{let r=eh(),a=-1,n=i;for(let o of S.ok||[]){let s=r(o),l=Math.hypot(s[0]-e,s[1]-t);l<n&&(n=l,a=o)}return a},U1=40;function Nd(e,t,i){S.sel=null,S.pick=0,S.drag={kind:e,from:t,id:i.pointerId,x0:i.clientX,y0:i.clientY,far:0,s:-1},t&&(S.j=S.j.filter(r=>r!==t)),S.ok=Cd(e),S.dirty=!0}function I1(e){let t=S.drag,i=H("#gst"),r=H("#live").getBoundingClientRect(),a=t.s;if(t.far=Math.max(t.far,Math.hypot(e.clientX-t.x0,e.clientY-t.y0)),t.far<9)return;t.on||(t.on=1,i.innerHTML=wd(t.kind),ot(0),S.say="",zt());let n=e.clientX-r.left,o=e.clientY-r.top-U1;t.bin=!!t.from&&e.clientY>r.bottom+6,t.s=e.clientY>r.bottom+34||t.bin?-1:Ld(n,o,95);let s=H("#ct .bin");s&&s.classList.toggle("on",t.bin),t.s>=0&&t.s!==a&&a<0&&(ot(0),ai.clack(.2)),i.style.transform=`translate(${n}px,${o}px)`,i.className=t.s<0?"on":"",S.dirty=!0}function xd(){let e=S.drag;if(S.drag=null,H("#gst").className="",e.far<9){Zi(),e.from&&(S.j.push(e.from),S.sel=e.from,S.fit=Mr(S.sh,S.j),S.say="",zt());return}S.was=1,setTimeout(()=>{S.was=0},60),e.s>=0?Dd(e.kind,e.s,e.from):e.bin?(S.say=`${Bs(Kr[e.kind])} removed.`,ot(1)):(e.from&&S.j.push(e.from),S.say=S.ok.length?e.from?"Put back where it was.":"Let go over the green bits of the track.":Pd(e.kind)),Zi(),S.fit=Mr(S.sh,S.j),zt()}function Dd(e,t,i){S.j.push([Zl(t),e]),S.say=i?"Moved.":`${Bs(Kr[e])} added.`,ot(2),ai.c&&ai.bounce(.45)}function O1(e){let t=H("#live").getBoundingClientRect(),i=e.clientX-t.left,r=e.clientY-t.top,a=eh();if(S.drag)return;if(S.pick){let s=Ld(i,r,60),l=S.pick;return s>=0?(Dd(l,s),Zi(),S.fit=Mr(S.sh,S.j)):S.say="Tap one of the green bits of the track.",zt()}let n=null,o=34;for(let s of S.j){if(s[0]<S.k-.03||s[0]>S.k+1.03)continue;let l=a(_r(S.sh,s[0])),h=Math.hypot(l[0]-i,l[1]-r);h<o&&(o=h,n=s)}if(n){try{H("#live").setPointerCapture(e.pointerId)}catch{}Nd(n[1],n,e)}else Zi(),S.say="",zt()}function zt(){let e=S.sh&&S.m===S.n,t=S.step,i=Ed(),r=Ba(S.k),a=S.drag,n=S.sh?S.j.length-S.fit.length:0,o=(c,p)=>{c._h!==p&&(c._h=p,c.innerHTML=p)};H("#rec").classList.toggle("multi",S.n>1),H("#live").style.cursor=t?"default":"crosshair",document.querySelectorAll("#st button").forEach((c,p)=>{c.setAttribute("aria-pressed",p===t),c.disabled=p>0&&!e}),o(H("#ps2"),S.n>1?Array.from({length:S.n},(c,p)=>`<button data-k="${p}" aria-pressed="${p===S.k}" class="${Ba(p)?"ok":""}">Part ${p+1}</button>`).join(""):""),H("#dh").textContent=t===0?S.n>1?`Draw part ${S.k+1}`:"Draw your track":t===1?"Choose your bends":t===2?"Add jumps and loops":"Tap out a tune";let s;S.say?s=Ve(S.say):t===0?s=r?"Looks good. To change it, start again from the top.":S.prof.subarray(S.k*Xe,(S.k+1)*Xe).some(c=>c>=0)?"Keep going, right down to the bottom.":S.k?"Carry on from the top, down to the bottom.":"Put your finger on Start and draw down to Finish.":t===3?s=S.tn.length?`<span>${S.tn.length} note${S.tn.length>1?"s":""}, repeated to the finish. <button id="hear">${S.play?"Stop":"Hear it"}</button></span>`:"It plays as you roll over the chimes. Skip this if you like.":t===1?s=mn(S.sh.corners.reduce((c,p)=>(c[p.level]++,c),[0,0,0])):s=a?a.from?"Drop it on a green bit, or in the bin.":"Let go over the green bits of the track.":S.pick?`Now tap where you want the ${Kr[S.pick]}.`:S.sel?`Drag this ${Kr[S.sel[1]]} to move it.`:n>0?`${n} ${n>1?"pieces don\u2019t":"piece doesn\u2019t"} fit any more. Drag ${n>1?"them":"it"} somewhere straighter.`:S.j.length?"Drag on more, or carry on.":"Drag these onto the track, or leave it plain.",o(H("#rt"),s),o(H("#ct"),t===0?`<div class="bend len"><button id="lm"${S.n<2?" disabled":""}>Shorter</button><b>${e?Md(S.sh.len):"about "+Md(S.n*1400)}</b><button id="lp"${S.n>=Fr?" disabled":""}>Longer</button></div>`:t===3?`<div class="keys">${Ad.map((c,p)=>`<button data-n="${p}" style="--k:${c}" aria-label="${["C","D","E","F","G","A","B","High C"][p]}"></button>`).join("")}</div>`:t===1?'<label class="bend"><input type="range" id="tw" aria-label="How tight the bends are" min="0" max="100" step="5"><b id="tn"></b></label>':a&&a.from?'<div class="tray"><div class="bin">Drop here to remove it</div></div>':S.sel?'<div class="tray"><button class="ask" id="rm">Remove it</button><button class="ask" id="kp">Leave it</button></div>':`<div class="tray">${[1,2,3].map(c=>`<button data-t="${c}" aria-pressed="${S.pick===c}">${wd(c)}<span>${Bs(Kr[c])}</span></button>`).join("")}</div>`),t===1&&(H("#tw").value=S.t*100,H("#tn").textContent=Td[Math.min(4,Math.floor(S.t*5))]);let l=H("#cl"),h=H("#up");l.textContent=t===0?"Rub out":t===1?"Change colours":t===3?"Clear":S.j.length?"Clear all":"Fill it for me",l.disabled=t===3&&!S.tn.length||t===0&&!S.prof.subarray(S.k*Xe,(S.k+1)*Xe).some(c=>c>=0),h.textContent=i!=null&&r?`Draw part ${i+1}`:t===3?"Race it":"Next",h.disabled=i!=null&&!r,S.dirty=!0}var k1=["#35d07f","#ffc23c","#ff4b3a"];function Ud(e){let t=H("#live"),i=Jl(),{w:r,h:a,X:n,Y:o}=i,s=Math.min(devicePixelRatio||1,2);if(!r||!S.dirty&&(S.any||S.k))return;(t.width!==Math.round(r*s)||t.height!==Math.round(a*s))&&(t.width=Math.round(r*s),t.height=Math.round(a*s)),S.dirty=!1;let l=t.getContext("2d"),h=Ft[S.pal];l.setTransform(s,0,0,s,0,0),l.lineCap=l.lineJoin="round";let c=S.pal+":"+S.k+":"+t.width+"x"+t.height;if(S.key!==c){S.key=c;let E=S.bg=document.createElement("canvas");E.width=Math.ceil(r),E.height=Math.ceil(a);let b=E.getContext("2d");b.fillStyle=h.inks[1],b.fillRect(0,0,r,a);for(let m=0;m<15;m++){b.fillStyle=h.inks[[0,1,4,1,3][m%5]],b.globalAlpha=m%5===4?.75:.9,b.beginPath();let y=a*(m+.2)/14,N=(T,P)=>y+P+Math.sin(T*.013+m*1.7+S.k)*20+Math.sin(T*.034+m*.8)*9+Math.abs((T*.02+m*.3)%1*2-1)*(h.style===1?26:0);for(let T=0;T<=r+6;T+=6)T?b.lineTo(T,N(T,0)):b.moveTo(T,N(T,0));for(let T=r+6;T>=0;T-=6)b.lineTo(T,N(T,a/27+Math.sin(T*.021+m)*10));b.fill(),b.globalAlpha=.8,b.strokeStyle=h.inks[2],b.lineWidth=1.6,b.beginPath();for(let T=0;T<=r+6;T+=6)T?b.lineTo(T,N(T,-3)):b.moveTo(T,N(T,-3));b.stroke()}}l.drawImage(S.bg,0,0,r,a);let p=E=>{let b=S.prof[S.k*Xe+ve(Math.round(E*(Xe-1)),0,Xe-1)];return b<0?null:b},u=S.k===0,g=S.k===S.n-1,_=null,v=null,f=!1;for(let E=0;E<Xe&&!f;E++)f=S.prof[S.k*Xe+E]>=0;if(S.sh&&S.k<S.m){let E=S.sh,b=eh();v=P=>b(P*3);let m=0,y=E.n-1,N=u?0:S.k-.12,T=g?S.n-.001:Math.min(S.m,S.k+1.12);for(;m<E.n-2&&E.pz[m]/gr<N;)m++;for(;y>m+1&&E.pz[y]/gr>T;)y--;_=[m,y]}let d=(E,b,m,y,N)=>{l.strokeStyle=N,l.lineWidth=y,l.beginPath();let T=!1;for(let P=0;P<=160;P++){let I=F1(b,m,P/160),F=E(I);if(F==null){T=!1;continue}T?l.lineTo(n(F),o(I)):l.moveTo(n(F),o(I)),T=!0}l.stroke()},w=(E,b,m)=>{l.fillStyle=h.ink,l.fillRect(E-24,b-5,48,10);for(let y=0;y<12;y++)for(let N=0;N<2;N++)y+N&1&&(l.fillStyle="#fff",l.fillRect(E-22+y*3.7,b-3.6+N*3.6,3.7,3.6));m&&(l.font="17px Shrikhand,serif",l.textAlign="center",l.lineWidth=4,l.strokeStyle=h.inks[2],l.strokeText(m,E,b+(m==="Start"?-11:21)),l.fillStyle=h.ink,l.fillText(m,E,b+(m==="Start"?-11:21)))},U=(E,b,m)=>{l.fillStyle=h.rail,l.strokeStyle=h.ink,l.lineWidth=3,l.beginPath(),l.arc(E,b,13,0,7),l.fill(),l.stroke(),l.font="18px Shrikhand,serif",l.textAlign="center",l.lineWidth=4,l.strokeStyle=h.inks[2],l.strokeText(m,ve(E,90,r-90),b+36),l.fillStyle=h.ink,l.fillText(m,ve(E,90,r-90),b+36)},A=(E,b,m,y)=>{let N=m===2?17:m===3?15:12.5;if(l.globalAlpha=y?1:.45,l.fillStyle=y?"#fff":"#b9bec9",l.strokeStyle=h.ink,l.lineWidth=3,l.beginPath(),l.arc(E,b,N,0,7),l.fill(),l.stroke(),m===3){l.strokeStyle=h.rail,l.lineWidth=4,l.beginPath(),l.arc(E,b-1,6.5,0,7),l.stroke(),l.beginPath(),l.moveTo(E-9,b+6),l.lineTo(E+9,b+6),l.stroke(),l.globalAlpha=1;return}l.fillStyle=h.rail,l.beginPath(),l.moveTo(E-N*.58,b+N*.38),l.lineTo(E+N*.5,b+N*.38),l.lineTo(E+N*.5,b-N*.5),l.closePath(),l.fill(),l.lineWidth=1.8,l.stroke(),l.globalAlpha=1};if(v){let E=(T,P,I,F)=>{l.strokeStyle=F,l.lineWidth=I,l.beginPath();for(let R=T;R<=P;R++){let k=v(R);R===T?l.moveTo(...k):l.lineTo(...k)}l.stroke()},[b,m]=_;if(E(b,m,17,h.ink),E(b,m,12,h.wood[0]),l.lineCap="butt",S.step===1)for(let T of S.sh.corners){if(T.b/3<b||T.a/3>m)continue;let P=ve(Math.round(T.a/3),b,m),I=ve(Math.round(T.b/3),b,m);I>P&&E(P,I,12,k1[T.level])}if(l.lineCap="round",u&&w(...v(b),"Start"),g&&w(...v(m),"Finish"),S.ok){let T=[];for(let P of S.ok){let I=Math.round(P/3),F=T[T.length-1];F&&I-F[1]<=2?F[1]=I:T.push([I,I])}l.lineCap="round";for(let[P,I]of[[23,"#fff"],[15,"#1fb866"]])for(let[F,R]of T)E(F,Math.max(R,F+1),P,I)}let y=new Set(S.fit.map(T=>Math.round(T[0]))),N=S.step===2?S.j:S.step===3?S.j.filter(T=>y.has(Math.round(_r(S.sh,T[0])))):[];if(S.step===3&&S.tn.length){let T=S.tn[S.tn.length-1][0]+Fs/2;for(let P=0,I=1;I&&P<60;P++)I=0,S.tn.forEach(([F,R],k)=>{let G=60+(F+P*T)*1.3;if(G>S.sh.len-60)return;I=1;let D=bd(S.sh,G)-S.k;if(D<0||D>1)return;let X=v(Math.round(G/3)),W=!P&&S.ph===k;l.beginPath(),l.arc(X[0],X[1],W?12:P?4:6.5,0,7),l.fillStyle=Ad[R],l.fill(),l.lineWidth=W?3:P?1:2,l.strokeStyle=W?"#fff":h.ink,l.stroke()})}for(let[T,P]of N){if(T<S.k-.05||T>S.k+1.05||T>S.m)continue;let I=_r(S.sh,T),F=Math.round(I/3),R=v(F);S.sel&&S.sel[0]===T&&(l.fillStyle="#ffd45c",l.beginPath(),l.arc(R[0],R[1],25,0,7),l.fill()),A(R[0],R[1],P,!!S.drag||y.has(Math.round(I)))}if(S.drag&&S.drag.s>=0){let T=v(Math.round(S.drag.s/3));l.fillStyle="#ffd45c",l.strokeStyle=h.ink,l.lineWidth=3,l.beginPath(),l.arc(T[0],T[1],27,0,7),l.fill(),l.stroke(),A(T[0],T[1],S.drag.kind,!0)}}else if(f){d(p,0,1,17,h.ink),d(p,0,1,12,h.wood[0]),u&&w(n(p(0)==null?.5:p(0)),o(0),"Start");let E=Xe-1;for(;E&&S.prof[S.k*Xe+E]<0;)E--;E<Xe*.97&&U(n(S.prof[S.k*Xe+E]),o(E/(Xe-1)),"Keep going"),g&&w(r/2,o(1),"Finish")}else if(S.k){let E=S.prof[S.k*Xe-1];U(n(E<0?.5:E),o(0),"Carry on from here"),g&&w(r/2,o(1),"Finish")}else{let E=Math.min(1,(e-S.t0)/2600%1.35),b=.02+.96*E;l.setLineDash([1,13]),d(ka,.02,.98,5,h.ink),l.setLineDash([]),d(ka,.02,b,11,h.ink),d(ka,.02,b,7,h.wood[0]),w(n(ka(0)),o(0),"Start"),w(n(ka(1)),o(1),"Finish"),l.fillStyle=h.rail,l.strokeStyle=h.ink,l.lineWidth=3,l.beginPath(),l.arc(n(ka(b)),o(b),13,0,7),l.fill(),l.stroke()}}var F1=(e,t,i)=>e+(t-e)*i;function Id(e){let t=e.length,i=Float32Array.from(e),r=-1;for(let a=0;a<t;a++)if(e[a]>=0){if(r<0)i.fill(e[a],0,a);else for(let n=r+1;n<a;n++)i[n]=e[r]+(e[a]-e[r])*(n-r)/(a-r);r=a}return r>=0&&i.fill(e[r],r),Array.from(i,(a,n)=>+((i[Math.max(0,n-1)]+2*a+i[Math.min(t-1,n+1)])/4).toFixed(3))}function B1(){let e={id:S.id,name:"",pal:S.pal,prof:Id(S.prof.subarray(0,S.n*Xe)),t:S.t};Jr(),e.j=S.j.filter(t=>t[0]<S.n),S.tn.length&&(e.m=S.tn.map(t=>t.slice()));for(let t=0;t<20&&(!e.name||C.own.some(i=>i.name===e.name));t++)e.name=_d[Math.floor(Math.random()*_d.length)];ot(2),C.own.unshift(e),C.own.length>60&&(C.own.length=60),Je("own",C.own),yd(e,{})}var gn="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",zs=5,vn=3e3,ih=e=>{let t="";for(let i=0;i<e.length;i+=3){let r=e[i]<<16|(e[i+1]||0)<<8|(e[i+2]||0);t+=gn[r>>18]+gn[r>>12&63]+(i+1<e.length?gn[r>>6&63]:"")+(i+2<e.length?gn[r&63]:"")}return t},rh=e=>{let t=[],i=0,r=0;for(let a of e){let n=gn.indexOf(a);if(n<0)throw 0;i=i<<6|n,r+=6,r>=8&&(r-=8,t.push(i>>r&255),i&=(1<<r)-1)}return t},Gs=class{constructor(){this.b=[]}u8(t){this.b.push(ve(Math.round(t),0,255))}n(t){for(t=Math.max(0,Math.round(t));t>127;)this.b.push(t&127|128),t=Math.floor(t/128);this.b.push(t)}z(t){t=Math.round(t),this.n(t<0?-t*2-1:t*2)}s(t){let i=[...new TextEncoder().encode(t)].slice(0,90);this.n(i.length),this.b.push(...i)}},Hs=class{constructor(t){this.b=t,this.i=0}u8(){if(this.i>=this.b.length)throw 0;return this.b[this.i++]}n(t){let i=0,r=1,a;do a=this.u8(),i+=(a&127)*r,r*=128;while(a>127&&r<1e12);if(i>t)throw 0;return i}z(t){let i=this.n(t*2+1);return i&1?-(i+1)/2:i/2}s(){let t=this.n(90),i=[];for(let r=0;r<t;r++)i.push(this.u8());return new TextDecoder().decode(new Uint8Array(i)).replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\ufffd]/g,"").trim()}},th=e=>e.reduce((t,i,r)=>t+i*(r%7+1)&65535,42);function Od(e){let t=new Gs;t.n(e.length);let i=0;for(let[n,o]of e){let s=ve(Math.round((n-i)*10),0,255);t.u8(s),i+=s/10,t.u8((o+12.7)*10)}let r=e.map((n,o)=>[o,n[2]]).filter(n=>n[1]>.15);t.n(r.length);let a=0;for(let[n,o]of r)t.n(n-a),t.u8(o*10),a=n;return ih(t.b)}function ah(e,t,i,r){let a=new Hs(rh(e)),n=a.n(vn),o=[],s=[],l=new Array(n).fill(0),h=0;for(let v=0;v<n;v++)h+=a.u8()/10,o.push(h),s.push(a.u8()/10-12.7);let c=0;for(let v=a.n(vn);v>0;v--)c+=a.n(vn),l[c]=a.u8()/10;if(n<2)throw 0;let p=v=>v<n&&v/zs<t?[v/zs,o[v],s[v],l[v]]:[t,r,s[n-1],0],u=Math.ceil(t*zs-1e-6),g=v=>p(ve(v,0,u)),_=v=>{let f=g(v-1),d=g(v+1);return d[0]>f[0]?[(d[1]-f[1])/(d[0]-f[0]),(d[2]-f[2])/(d[0]-f[0])]:[0,0]};return{time:t,at(v){let f=ve(Math.floor(v*zs),0,u-1),d=g(f),w=g(f+1),U=Math.max(.001,w[0]-d[0]),A=ve((v-d[0])/U,0,1),E=_(f),b=_(f+1),m=(y,N,T,P)=>{let I=A*A,F=I*A;return(2*F-3*I+1)*y+(F-2*I+A)*T*U+(3*I-2*F)*N+(F-I)*P*U};return[ve(m(d[1],w[1],E[0],b[0]),0,r),ve(m(d[2],w[2],E[1],b[1]),-12.3,12.3),Math.max(0,d[3]+(w[3]-d[3])*A),E[0]+(b[0]-E[0])*A]}}}function kd(e){let t=new Gs,i=e.track;t.u8(6),t.s(e.from);for(let n of["kind","a","b","c"])t.u8(e.look[n]);if(t.n(e.time*1e3),i.prof){t.u8(Math.round(i.prof.length/Xe)),t.s(i.name),t.u8(i.pal),t.n(i.sd),t.n((i.t==null?.5:i.t)*100);let n=0;for(let l of i.prof){let h=Math.round(l*1e3);t.z(h-n),n=h}if(t.u8(i.j?1:0),i.j){t.n(i.j.length);for(let[l,h]of i.j)t.n(l*1e5),t.u8(h)}let o=i.m||[];t.n(o.length);let s=0;for(let[l,h]of o)t.n(l-s),t.u8(h),s=l}else t.u8(0),t.u8(i.l),t.u8(i.r);let r=rh(e.run);t.n(r.length),t.b.push(...r);let a=th(t.b);return t.b.push(a>>8,a&255),"MH6."+ih(t.b)}function nh(e){let t=/MH6\.([A-Za-z0-9_-]{20,60000})/.exec(String(e||""));if(!t)return/MH[2345]\.[A-Za-z0-9_-]{20}/.test(String(e||""))?"old":null;try{let i=rh(t[1]),r=i.splice(-2);if(th(i)!==(r[0]<<8|r[1]))return"cut";let a=new Hs(i);if(a.u8()!==6)return"cut";let n={from:a.s().slice(0,16)||"A friend",look:{}};for(let h of["kind","a","b","c"])n.look[h]=a.u8()%(h==="kind"?Br.length:Wt.length);if(n.time=a.n(36e5)/1e3,n.time<5)return"cut";let o=a.u8();if(o>Fr)return"cut";let s;if(o){s={name:a.s().slice(0,22)||"A track",pal:a.u8()%Ft.length,seed:a.n(99999)+0||1,t:a.n(100)/100,prof:[]};let h=0;for(let u=0;u<o*Xe;u++){if(h+=a.z(1e3),h<0||h>1e3)return"cut";s.prof.push(h/1e3)}if(a.u8()){s.j=[];for(let u=a.n(400);u>0;u--){let g=a.n(Fr*1e5)/1e5,_=a.u8();if(_<1||_>3)return"cut";s.j.push([g,_])}}let c=a.n(200),p=0;c&&(s.m=[]);for(let u=0;u<c;u++){p+=a.n(2e3);let g=a.u8();if(g>7)return"cut";s.m.push([p,g])}}else{let h=a.u8(),c=a.u8();if(h>4||c>3)return"cut";s={l:h,r:c}}let l=[];for(let h=a.n(2e4);h>0;h--)l.push(a.u8());return n.run=ih(l),ah(n.run,n.time,0,1e5).at(1),n.track=s,n.id="c"+th(i).toString(36)+i.length.toString(36)+Math.round(n.time*1e3).toString(36),o&&(s.id=n.id),n}catch{return"cut"}}var za=window.Native||null,z1="https://github.com/theboyjones-oss/marblehorn/releases/latest/download/Marblehorn.apk",_t={},Hd=e=>{_t=e},sh={};function oh(e){let t=e.filter(i=>!sh[i]);return t.length&&_t.view.pics(t.map(i=>mt(i).look),Ft[8],132).forEach((i,r)=>{sh[t[r]]=i}),e.map(i=>sh[i])}var Fd=null,Bd="",G1=()=>{let e=JSON.stringify(C.look);return e!==Bd&&(Bd=e,Fd=_t.view.pics([C.look],Ft[8],132)[0]),Fd},Vs=()=>C.use&&C.bag.m.includes(C.use)?mt(C.use):null,Mn=()=>{let e=Vs();return e?{look:e.look,st:e.st,name:e.name}:{look:C.look,st:[3,3,3,3],name:"Your own"}},Vd=()=>Je("bag",C.bag),Wd=e=>`<div class="st">${cd.map((t,i)=>`<span>${t}</span><i class="v${e[i]}" role="img" aria-label="${e[i]} out of 5">${"<u></u>".repeat(5)}</i>`).join("")}</div>`,xn=(e,t)=>{C.after=!1,C.mode="page",C.show=t||null,Ji("page"),H("#page").innerHTML=`<div class="card">${e}</div>`,H("#page").scrollTop=0},Zr=e=>{e.open&&e.close()};function Qr(e){_t.leave(),mi(8),e===void 0&&(e=C.use&&Vs()?C.use:"");let t=e?mt(e):null,i=t&&C.bag.m.includes(e),r=(Vs()||{id:""}).id===e,a=oh(C.bag.m),n=Ia.filter(s=>!C.bag.m.includes(s.id)),o=H("#page").scrollTop;xn(`<h1>${t?Ve(t.name):"Your own marble"}</h1><p class="sub">${t?`${fn[t.tier]}. ${Ve(t.say)}`:"Yours for good. You can\u2019t lose it at keepsies."}</p>${Wd(t?t.st:[3,3,3,3])}
  ${r?'<p class="on">You\u2019re racing with this one</p>':i||!t?'<button class="btn" id="us">Race with this one</button>':""}${t?"":'<button class="btn alt" id="ed">Change how it looks</button>'}
  <h2>Your bag</h2><div class="mbs"><button data-m="" aria-pressed="${!e}"><img alt="" src="${G1()}"><span>Your own</span></button>${C.bag.m.map((s,l)=>`<button data-m="${s}" aria-pressed="${s===e}"><img alt="" src="${a[l]}"><span>${Ve(mt(s).name)}</span></button>`).join("")}</div>
  <p class="sub">${n.length?`${C.bag.m.length} of ${Ia.length} collected. Win the rest at keepsies.`:"You have every marble there is."}</p><button class="btn alt" id="kp">Play keepsies</button><div class="links"><button id="hm">Home</button></div>`,t?t.look:C.look),e!==void 0&&C.bagAt&&(H("#page").scrollTop=o),C.bagAt=1,H("#page").querySelector(".mbs").onclick=s=>{let l=s.target.closest("button");l&&(_t.Snd.init(),_t.Snd.clack(.35),ot(0),Qr(l.dataset.m))},H("#us")&&(H("#us").onclick=()=>{C.use=e,Je("use",e),ot(1),Qr(e)}),H("#ed")&&(H("#ed").onclick=_t.workshop),H("#kp").onclick=()=>Nr(),H("#hm").onclick=_t.home}var zd=()=>{C.bag.of=dd(C.bag.m,C.bag.wins,Math.random),Vd()};function Nr(){_t.leave(),mi(6),(!C.bag.of||C.bag.of.some(i=>C.bag.m.includes(i.id)||!mt(i.id))||!C.bag.of.length&&C.bag.m.length<Ia.length)&&zd();let e=C.bag.of,t=oh(e.map(i=>i.id));xn(`<h1>Keepsies</h1><p class="sub">You each put in a marble. Win the race and you keep both.</p>${e.length?`<div class="list">${e.map((i,r)=>{let a=mt(i.id);return`<button class="row lite" data-o="${r}"><img alt="" src="${t[r]}"><span><b>${Ve(a.name)}</b>${Ve(i.name)} is playing for this. ${fn[a.tier]}</span></button>`}).join("")}</div><button class="btn alt" id="ot">Find other players</button>`:'<p class="news good">You\u2019ve won every marble in the playground. Nobody will play you now.</p>'}<div class="links"><button id="bg">Your bag</button><button id="hm">Home</button></div>`,e.length?mt(e[0].id).look:C.look),H("#page").onclick=i=>{let r=i.target.closest("[data-o]");r&&C.mode==="page"&&(_t.Snd.init(),_t.Snd.clack(.35),Xd(+r.dataset.o))},H("#ot")&&(H("#ot").onclick=()=>{_t.Snd.init(),_t.Snd.clack(.2),zd(),Nr()}),H("#bg").onclick=()=>Qr(),H("#hm").onclick=_t.home}function Xd(e,t){let i=C.bag.of[e],r=mt(i.id),a=C.bag.m.filter(l=>mt(l).tier>=i.need),n=oh(a);a.includes(t)||(t=a.slice().sort((l,h)=>mt(l).tier-mt(h).tier)[0]);let o=H("#page").scrollTop,s=C.stk===i.id;C.stk=i.id,xn(`<h1>${Ve(r.name)}</h1><p class="sub">${fn[r.tier]}. ${Ve(r.say)}</p>${Wd(r.st)}${a.length?`<h2>What will you put in?</h2><div class="mbs">${a.map((l,h)=>`<button data-m="${l}" aria-pressed="${l===t}"><img alt="" src="${n[h]}"><span>${Ve(mt(l).name)}</span></button>`).join("")}</div><p class="sub">You\u2019ll race with it. If you lose, ${Ve(i.name)} keeps ${Ve(mt(t).name)}.</p><button class="btn" id="go">Play ${Ve(i.name)}</button>`:`<p class="news">${Ve(i.name)} wants something ${fn[i.need].toLowerCase()} or better. Win one of those first.</p>`}<div class="links"><button id="bk">Back</button></div>`,r.look),s&&(H("#page").scrollTop=o),a.length&&(H("#page").querySelector(".mbs").onclick=l=>{let h=l.target.closest("button");h&&(l.stopPropagation(),_t.Snd.clack(.3),Xd(e,h.dataset.m))},H("#go").onclick=()=>_t.start(Ri(xr(i.l,i.r)),{keep:{...i,stake:t}})),H("#bk").onclick=l=>{l.stopPropagation(),Nr()}}function lh(e,t){let i=C.bag;i.n++,i.of=null,t?(i.wins++,i.m.includes(e.id)||i.m.push(e.id)):(i.m=i.m.filter(a=>a!==e.stake),i.m.length||(i.m.push("clay"),i.gift=1)),Vs()||(C.use="",Je("use","")),Vd();let r=i.gift;return delete i.gift,r}var jd=(e,t,i)=>t?`<p class="news good">${Ve(mt(e.id).name)} is yours, and you keep ${Ve(mt(e.stake).name)}.</p>`:`<p class="news">${Ve(e.name)} keeps your ${Ve(mt(e.stake).name)}.${i?" You find an Old Clay down the back of the sofa, so you\u2019re not out yet.":""}</p>`;function qd(e,t,i,r){t.innerHTML=`<h2>Give up?</h2><p>If you leave now, ${Ve(e.name)} keeps your ${Ve(mt(e.stake).name)}.</p><button class="btn" id="ok">Keep racing</button><button class="btn alt" id="no">Give it up</button>`,t.showModal(),H("#ok").onclick=()=>{Zr(t),r&&r()},H("#no").onclick=()=>{Zr(t),lh(e,!1),i()}}var Ga=gd(li("ghosts",{})),Ws=e=>Ga[e],$d=(e,t,i)=>{let r=Ga[e];r&&r.t<=t||(Ga[e]={t,run:i},Je("ghosts",Ga))},Yd=e=>{delete Ga[e],Je("ghosts",Ga)},_n="That challenge is from an older Marblehorn, before the tracks got wider. Ask your friend to update and send a new one.",H1=e=>e.track.prof?e.track.name:Ri(xr(e.track.l,e.track.r)).name,V1=e=>e.track.prof?e.track:Ri(xr(e.track.l,e.track.r));function W1(e,t){if(C.set.name)return t();e.innerHTML='<form method="dialog"><h2>Who\u2019s the challenge from?</h2><p>Your friend will see this name on your ghost.</p><input id="nm" maxlength="16" aria-label="Your name" autocomplete="off"><button class="btn" id="ok">Next</button><button class="btn alt" id="no" type="button">Cancel</button></form>',e.showModal(),H("#nm").focus(),H("#ok").onclick=i=>{i.preventDefault();let r=H("#nm").value.trim();r&&(C.set.name=r,Je("set",C.set),Zr(e),t())},H("#no").onclick=()=>Zr(e)}function Xs(e,t,i){W1(i,async()=>{let r=kd({from:C.set.name,look:Mn().look,time:t.t,run:t.run,track:e.prof?{...e,sd:Us(e)}:e}),a=`I rolled ${e.name} in ${fi(t.t)} on Marblehorn. Can you beat my ghost?

Copy this whole message, open Marblehorn, tap Challenges, then Paste a challenge.

Get the game: ${z1}

${r}`;if(za&&za.shareText)return za.shareText(a);if(navigator.share)try{return await navigator.share({text:a})}catch(o){if(o&&o.name==="AbortError")return}let n=!1;try{await navigator.clipboard.writeText(a),n=!0}catch{}i.innerHTML=`<h2>${n?"Copied":"Copy this message"}</h2><p>${n?"Paste it into a message to your friend.":"Press and hold the box, choose Select all, then Copy, and send it to your friend."}</p>${n?"":'<textarea id="tx" readonly rows="6"></textarea>'}<button class="btn" id="ok">Done</button>`,n||(H("#tx").value=a,H("#tx").onfocus=()=>H("#tx").select()),i.showModal(),H("#ok").onclick=()=>Zr(i)})}function Sn(e){let t=nh(e);if(!t||!t.id)return t;let i=C.ch.findIndex(r=>r.id===t.id);return i>=0?C.ch[i]:(C.ch.unshift(t),C.ch.length>20&&(C.ch.length=20),Je("challenges",C.ch),t)}function ta(e){_t.leave(),mi(1),xn(`<h1>Challenges</h1><p class="sub">Race a friend\u2019s ghost, on their track or one of the game\u2019s.</p>${e?`<p class="news">${Ve(e)}</p>`:""}<button class="btn" id="pt">Paste a challenge</button>${C.ch.length?`<h2>Waiting for you</h2><div class="list">${C.ch.map(t=>`<button class="row lite plain" data-c="${Ve(t.id)}"><span><b>${Ve(t.from)}</b>${Ve(H1(t))}, ${fi(t.time)}${t.mt?t.mt<t.time?`. Beaten: ${fi(t.mt)}`:`. Your best: ${fi(t.mt)}`:""}</span></button>`).join("")}</div>`:""}<h2>Send one</h2><p>Race any track, then tap Challenge a friend on its page. Your best run goes with it as a ghost.</p><div class="links"><button id="hm">Home</button></div>`,C.look),H("#page").onclick=t=>{let i=t.target.closest("[data-c]");i&&ea(C.ch.find(r=>r.id===i.dataset.c))},H("#hm").onclick=_t.home,H("#pt").onclick=async()=>{let t="";za&&za.paste&&(t=za.paste()||"");let i=nh(t);if(i&&i.id)return ea(Sn(t));X1(i)}}var Gd="Part of that message is missing. Copy the whole thing and try again.";function X1(e){let t=_t.dlg;t.innerHTML=`<h2>Paste a challenge</h2><p id="bx">${e==="cut"?Gd:e==="old"?_n:"Copy the whole message from your friend, then press and hold in the box and choose Paste."}</p><textarea id="tx" rows="5" aria-label="Challenge message"></textarea><button class="btn" id="ok">Open it</button><button class="btn alt" id="no">Cancel</button>`,t.showModal(),H("#no").onclick=()=>Zr(t),H("#ok").onclick=()=>{let i=Sn(H("#tx").value);if(i&&i.id)return Zr(t),ea(i);H("#bx").textContent=i==="cut"?Gd:i==="old"?_n:"There\u2019s no challenge in that. It should have a long line starting MH6.",ot(1)}}function ea(e){_t.leave();let t=V1(e);mi(t.pal),xn(`<h1>${Ve(e.from)}\u2019s challenge</h1><p class="sub">Roll ${Ve(t.name)} in under ${fi(e.time)}.</p>${e.mt?`<p class="news ${e.mt<e.time?"good":""}">${e.mt<e.time?`You did it in ${fi(e.mt)}.`:`Your best so far is ${fi(e.mt)}.`}</p>`:""}<button class="btn" id="go">Race the ghost</button>${e.mr?'<button class="btn alt" id="sb">Send your ghost back</button>':""}<div class="links">${t.prof?'<button id="kt">Keep this track</button>':""}<button id="dl">Delete</button><button id="hm">Home</button></div>`,e.look),H("#go").onclick=()=>_t.start(t,{ch:e}),H("#sb")&&(H("#sb").onclick=()=>Xs(t,{t:e.mt,run:e.mr},_t.dlg)),H("#kt")&&(C.own.some(r=>r.id==="k"+e.id)?H("#kt").hidden=!0:H("#kt").onclick=()=>{C.own.unshift({...t,id:"k"+e.id}),C.own.length>60&&(C.own.length=60),Je("own",C.own),ot(1),H("#kt").textContent="Kept in your tracks",H("#kt").disabled=!0}),H("#dl").onclick=()=>{C.ch=C.ch.filter(i=>i!==e),Je("challenges",C.ch),ta()},H("#hm").onclick=_t.home}var Ye=new Ls(H("#gl")),Ze=H("#ask"),bn={},jt={t:0,n:0},qs=0,yn=0,ra=e=>C.lg.s[e]||(C.lg.s[e]={round:0,pts:{},res:[],best:0}),tp=()=>Je("league",C.lg);function ip(e){let t=ra(e);return["You",...Vt[e].rivals].map((r,a)=>({name:r,me:!a,p:t.pts[r]||0,w:(t.wins||{})[r]||0,i:a})).sort((r,a)=>a.p-r.p||a.w-r.w||a.me-r.me||r.i-a.i)}var rp=(e,t)=>`<ol class="table">${e.map(i=>`<li class="${i.me?"me":""}">${i.c?`<i style="background:${i.c}"></i>`:""}<b>${Ve(i.name)}</b><span>${t(i)}</span></li>`).join("")}</ol>`,Kd={},j1=e=>Kd[e]||(Kd[e]=Ye.swatch(Ft[e],e+1,150,130)),wn=()=>{C.after=!1,C.show=null,H("#page").onclick=null,clearTimeout(C.late),Is(!1),Ge.hush(),we.on(!1)};function er(e){let t=e===!0?H("#home").scrollTop:0;wn(),C.mode="home";let i=Math.min(C.lg.open,4),r=ra(i),a=Vt[i],n=r.round>=4;mi(a.rounds[Math.min(3,r.round)].pal),Ji("home");let o=s=>{let l=C.best[s.id];return`<button class="row" data-p="${s.id}"><img alt="" src="${j1(s.pal)}"><span><b>${Ve(s.name)}</b>${l?`${ki[l.p]}${l.t?`, best ${fi(l.t)}`:""}`:"Not raced yet"}</span></button>`};H("#home").innerHTML=`<h1 class="logo">Marblehorn</h1><div class="sheet"><button class="pill gear" id="gear">Settings</button>
  <button class="big" id="lgo"><b>${a.name}</b>${n?"Season finished. See the table":`Race round ${r.round+1} of 4: ${Ve(a.rounds[r.round].name)}`}</button>
  <div class="two"><button class="tile" id="mine"><b>Your marbles</b>Racing: ${Ve(Mn().name)}</button><button class="tile" id="draw"><b>Draw a track</b>With jumps, loops and a tune</button></div>
  <div class="two"><button class="tile" id="keep"><b>Keepsies</b>Win your rivals\u2019 marbles</button><button class="tile" id="chal"><b>Challenges</b>${C.ch.some(s=>!s.mt)?`${Ve(C.ch.find(s=>!s.mt).from)} is waiting`:"Race a friend\u2019s ghost"}</button></div>
  ${C.own.length?`<h2>Your tracks</h2><div class="list">${C.own.map(o).join("")}</div>`:""}
  <h2>Leagues</h2><div class="list">${Vt.map((s,l)=>{let h=ra(l),c=l>C.lg.open;return`<button class="row plain" data-l="${l}" ${c?'data-locked="1"':""}><span><b>${s.name}</b>${c?`Finish in the top 3 of the ${Vt[l-1].name}`:h.best?`Best season: ${ki[h.best]}`:s.blurb}</span></button>`}).join("")}</div>
  <h2>Single race</h2><div class="list">${Vt.map((s,l)=>l<=C.lg.open?s.rounds.map((h,c)=>o(Ri(xr(l,c)))).join(""):"").join("")}</div></div>`,H("#home").scrollTop=t}function Dr(e,t,i){i||wn(),C.after=!!i,C.mode="league";let r=Vt[e],a=ra(e),n=a.round>=4;i||mi(r.rounds[Math.min(3,a.round)].pal),Ji("page"),H("#page").innerHTML=`<div class="card">${t||""}<h1>${r.name}</h1><p class="sub">${n?"Season finished":a.round?`After ${a.round} of 4 rounds`:`Four rounds. Finish in the top 3 to ${e<4?"move up":"take a medal"}.`}</p>${rp(ip(e),o=>o.p+" pts")}
  ${n?`${e<4&&C.lg.open>e?`<button class="btn" id="up">Go to the ${Vt[e+1].name}</button>`:""}<button class="btn ${e<4&&C.lg.open>e?"alt":""}" id="re">Start a new season</button>`:`<button class="btn" id="go">Race round ${a.round+1}</button>`}<div class="links"><button id="hm">Home</button></div>
  <ul class="rounds">${r.rounds.map((o,s)=>`<li class="${s===a.round?"now":""}"><span>${Ve(o.name)}</span><span>${a.res[s]?ki[a.res[s]]:s===a.round?"Next":""}</span></li>`).join("")}</ul></div>`,H("#page").scrollTop=0,H("#go")&&(H("#go").onclick=()=>Qi(Ri(xr(e,a.round)),{league:e})),H("#re")&&(H("#re").onclick=()=>{C.lg.s[e]={round:0,pts:{},res:[],best:a.best},tp(),Dr(e,"",i)}),H("#up")&&(H("#up").onclick=()=>Dr(e+1,"",i)),H("#hm").onclick=er}function $s(e,t){if(!t&&String(e.id)[0]==="c"&&!e.own){let n=C.ch.find(o=>o.id===e.id);if(n)return ea(n)}t||(wn(),mi(e.pal)),C.after=!!t,C.mode="page",Ji("page");let i=C.best[e.id],r=!!e.prof,a=vr(Ds(e));H("#page").innerHTML=`<div class="card">${t&&t.head?`<h1>${t.head}</h1>`:`<h1>${t?t.pos===1?"You won!":ki[t.pos]+" place":Ve(e.name)}</h1>`}<p class="sub">${t?fi(t.time)+(t.record?", your fastest yet":"")+`. Top speed ${t.top} km/h${t.fast?", a new record":""}`:i?`Best: ${ki[i.p]}${i.t?` in ${fi(i.t)}`:""}`:`${(a.len/1e3).toFixed(1)} km`}</p>${t&&t.extra?t.extra:""}${t?rp(t.table,n=>n.t):`<div style="margin-top:12px">${mn(Kl(a))}</div>`}
  ${t&&t.league!=null?'<button class="btn" id="tb">See the league table</button>':`<button class="btn" id="go">${t&&t.go?t.go:t?"Race again":"Race it"}</button>`}${(t?t.dare:Ws(e.id))?`<button class="btn alt" id="df">${t&&t.ch?"Send your ghost back":"Challenge a friend"}</button>`:""}<div class="links">${r&&!t?'<button id="rn">Rename</button><button id="dl">Delete</button>':""}<button id="hm">Home</button></div></div>`,H("#page").scrollTop=0,H("#tb")&&(H("#tb").onclick=()=>Dr(t.league,t.news,!0)),H("#go")&&(H("#go").onclick=()=>t&&t.next?t.next():Qi(e,{quick:!!t,ch:t&&t.ch})),H("#hm").onclick=er,H("#df")&&(H("#df").onclick=()=>t&&t.ch?Xs(e,{t:t.ch.mt,run:t.ch.mr},Ze):Xs(e,Ws(e.id),Ze)),r&&!t&&(H("#rn").onclick=()=>Jd("Name your track",e.name,n=>{e.name=n,Je("own",C.own),$s(e)}),H("#dl").onclick=()=>Jd(`Delete ${e.name}?`,null,()=>{C.own=C.own.filter(n=>n!==e),Je("own",C.own),delete C.best[e.id],Je("times",C.best),Yd(e.id),er()}))}function Jd(e,t,i){Ze.innerHTML=`<form method="dialog"><h2>${Ve(e)}</h2>${t!=null?`<input id="nm" maxlength="22" value="${Ve(t)}" aria-label="Name" autocomplete="off">`:"<p>The track and its times will be gone for good.</p>"}<button class="btn" id="ok">${t!=null?"Save name":"Delete"}</button><button class="btn alt" id="no" type="button">Cancel</button></form>`,Ze.showModal(),t!=null&&H("#nm").select(),H("#ok").onclick=r=>{r.preventDefault();let a=t!=null?H("#nm").value.trim():1;Ze.close(),a&&i(a)},H("#no").onclick=()=>Ze.close()}function pr(e){let t=C.set,i=(r,a)=>`<div class="seg">${a.map(([n,o])=>`<button type="button" data-k="${r}" data-v='${JSON.stringify(n)}' aria-pressed="${t[r]===n}">${o}</button>`).join("")}</div>`;Ze.innerHTML=`<h2>Settings</h2><p class="lb">Controls</p>${i("mode",[["tilt","Tilt"],["touch","Touch"]])}<p class="nt">${e||"Tilt the phone, drag anywhere, or use the arrow keys on a computer."}</p>${t.mode==="tilt"?`<p class="lb">Tilt sensitivity</p>${i("sens",[[0,"Low"],[1,"Medium"],[2,"High"]])}<button class="btn alt" id="tn">Set up tilt again</button>`:""}<p class="lb">Steering help</p>${i("help",[[!0,"On"],[!1,"Off"]])}<p class="lb">Sound</p><div class="seg"><button data-m="0" aria-pressed="${!C.mute}">On</button><button data-m="1" aria-pressed="${C.mute}">Off</button></div><button class="btn" id="ok">Done</button>`,Ze.open||Ze.showModal(),H("#ok").onclick=()=>Ze.close(),H("#tn")&&(H("#tn").onclick=()=>hh(()=>pr())),Ze.querySelectorAll(".seg button").forEach(r=>r.onclick=async()=>{if(r.dataset.m)return C.mute=r.dataset.m==="1",Ge.mute(C.mute),Je("mute",C.mute),pr();let a=r.dataset.k,n=JSON.parse(r.dataset.v);if(a==="mode"&&n==="tilt"){if(t.mode="tilt",Je("set",t),Lr(),pr("Asking your phone\u2026"),await pn.ask())return Ze.open?t.tuned?pr():hh(()=>pr()):void 0;t.mode="touch",Je("set",t),Lr(),Ze.open&&pr(ap);return}t[a]=n,a==="sens"&&(t.fwd=0),Je("set",t),Lr(),pr()})}var ap="To steer by tilting, use the Marblehorn app, or open this game in your phone\u2019s own browser. The Claude app doesn\u2019t let pages feel the phone move.";function np(){wn(),C.show=null,C.mode="gar",Ji("gar");let e=i=>{C.look=i,Je("look",i),t()},t=()=>{let i=C.look,r=H(".bench")?H(".bench").scrollTop:0,a=(s,l)=>`<p class="lb">${s}</p><div class="sw">${Wt.map((h,c)=>`<button data-k="${l}" data-i="${c}" aria-pressed="${i[l]===c}" aria-label="${Oh[c]}"><i style="background:${h}"></i></button>`).join("")}</div>`;H("#gar").innerHTML=`<div id="turn"></div><button class="pill tl" id="gb">Done</button><button class="pill tr" id="gr">Surprise me</button><div class="bench"><p class="lb">Glass</p><div class="chips">${Br.map((s,l)=>`<button data-k="kind" data-i="${l}" aria-pressed="${i.kind===l}">${s}</button>`).join("")}</div>${a("Main colour","a")}${a("Second colour","b")}${a("Tint and third colour","c")}</div>`,H(".bench").scrollTop=r,H("#gb").onclick=()=>{C.use="",Je("use",""),Qr("")},H("#gr").onclick=()=>{Ge.init(),Ge.ping(.5),e(oo(Math.random))},H(".bench").onclick=s=>{let l=s.target.closest("[data-k]");l&&(Ge.init(),Ge.clack(.35),ot(0),e(Object.assign({},C.look,{[l.dataset.k]:+l.dataset.i})))};let n=null,o=H("#turn");o.onpointerdown=s=>{n=[s.clientX,s.clientY];try{o.setPointerCapture(s.pointerId)}catch{}},o.onpointermove=s=>{n&&(bn.d=(bn.d||0)+(s.clientX-n[0])*.014,bn.e=(bn.e||0)+(s.clientY-n[1])*.014,n=[s.clientX,s.clientY])},o.onpointerup=o.onpointercancel=()=>{n=null}};t()}var sp="On your side, the phone can\u2019t feel you tip it forward. Roll back a little, or switch to touch in Settings.";function hh(e){let t=0,i=0,r=0,a=1,n=0,o=0,s=!1;we.clear(),we.on(!0),Ze.innerHTML='<h2 id="th"></h2><p id="tp"></p><div class="gauge"><i></i></div><button class="btn" id="ok"></button><button class="btn alt" id="no">Skip</button>',Ze.open||Ze.showModal();let l=Ze.querySelector(".gauge i"),h=H("#ok"),c=(v,f,d)=>{H("#th").textContent=v,H("#tp").textContent=f,h.textContent=d||"",h.hidden=!d},p=v=>{s||(s=!0,cancelAnimationFrame(n),Ze.removeEventListener("close",u),we.on(!1),Ze.open&&Ze.close(),v&&e())},u=()=>p(!1),g=()=>{t=0,c("Set up tilt","Hold the phone the way you want to play, then press the button.","This is comfortable")};g();let _=v=>{n=requestAnimationFrame(_);let f=Math.min(.05,(v-o)/1e3||0);if(o=v,we.read(f),t!==1)return;let d=we.raw;l.style.width=Math.min(100,Math.abs(d)/12*100)+"%",Math.abs(d)>7?(Math.sign(d)!==a&&(a=Math.sign(d),i=r=0),i+=f,r=Math.max(r,Math.abs(d)),i>.6&&(t=2,C.set.flip=a<0,C.set.fwd=ve(r*.8,7,16),C.set.tuned=1,Je("set",C.set),Lr(),ot(2),Ge.tick(1),c("Got it","That now makes you go faster. Tip the other way to slow down, and lean left or right to steer.","Ready to roll"),H("#no").textContent="Do it again")):i=0};n=requestAnimationFrame(_),h.onclick=()=>{if(t)return p(!0);if(!we.live){H("#tp").textContent="No tilt reading yet. Give the phone a little move and try again.";return}if(we.level(we.v,null,!0),we.blind()){H("#tp").textContent=sp;return}t=1,i=r=0,c("Now tip it forward","Tip the phone the way you want to go faster, and hold it there.")},H("#no").onclick=()=>{t===2?(H("#no").textContent="Skip",l.style.width="0",g()):(C.set.tuned=1,Je("set",C.set),p(!0))},Ze.addEventListener("close",u)}var q1=["M50 92V58Q50 34 78 20","M34 92V50Q34 30 56 30H80","M28 92V44Q28 16 52 16T76 44V60"],$1=["M60 16L82 17L74 38","M64 12L84 30L64 48","M58 46L76 66L94 46"];function Qi(e,t){if(t=t||{},Ge.init(),!C.asking){if(C.set.mode==="tilt"&&!we.has()){C.asking=!0,pn.ask().then(i=>{if(C.asking=!1,i||(C.set.mode="touch",Je("set",C.set),Lr(),!("ontouchstart"in window)))return Qi(e,t);Ze.innerHTML=`<h2>Tilt isn\u2019t available here</h2><p>${ap}</p><button class="btn" id="ok">Play with touch</button>`,Ze.showModal(),H("#ok").onclick=()=>{Ze.close(),Qi(e,t)}});return}if(we.useTilt()&&!C.set.tuned)return hh(()=>Qi(e,t));clearTimeout(C.late),C.after=!1,C.mode="load",C.p=e,C.o=t,mi(e.pal),Ji("run"),H("#hud").className="",H("#hud").innerHTML=`<div class="top"><div><b id="ps">6th</b><b id="sp"><span>0</span><small>km/h</small></b><b id="gp"></b></div><button class="pill" id="quit">Leave</button><span></span></div><canvas id="mini" role="img" aria-label="Map of the marbles around you"></canvas><div id="bar">${[5,4,3,2,1,0].map(i=>`<i data-i="${i}"></i>`).join("")}</div><div id="note"><svg viewBox="0 0 100 100"><path id="na"/><path id="nh"/></svg><b></b></div><div id="msg" aria-live="polite"></div><canvas id="plan"></canvas><div id="intro"><h1>${Ve(e.name)}</h1>${t.league!=null?`<p>${Vt[t.league].name}, round ${ra(t.league).round+1}</p>`:""}${mn(Kl(vr(Ds(e))))}</div><div id="tip"></div><div id="ball"><i></i></div><button class="pill" id="cen">Reset tilt</button><div id="rdy" hidden></div>`,C.began=!1,H("#quit").onclick=()=>{Tn()||dh()},H("#cen").onclick=()=>{we.centre(),ot(1),ia("Tilt reset")},setTimeout(()=>{if(!(C.mode!=="load"||C.o!==t))try{(!C.M||C.Mid!==e.id)&&(C.M=Dh(Ds(e),Us(e),{diff:e.diff,items:e.j,tune:e.m}),C.Mid=e.id);let i=e.l==null?C.lg.open:e.l,r=t.keep,a=r?mt(r.stake):Mn(),n,o;if(r){let s=mt(r.id);n=[{name:r.name,skill:r.skill,st:s.st}],o=[s.look]}else t.ch?(n=[{name:t.ch.from,skill:1,gst:ah(t.ch.run,t.ch.time,C.M.start,C.M.finish)}],o=[t.ch.look]):(n=Ih(i,e.l==null?-.01:0),o=kh(n.map(s=>s.name),a.look));if(Ye.load(C.M,Ft[e.pal],[a.look,...o]),Ye.tint[1]===Ye.tint[0]){let s=Wt[o[0].b];Ye.tint[1]=s===Ye.tint[0]?"#fbf3e2":s}C.race=new Ln(C.M,n,Date.now()%9999,C.set.help?.5:.12,a.st),C.r=C.race.me,C.over=0,C.lastPos=C.race.all.length,H("#ps").textContent=ki[C.lastPos],C.cal=!1,Is(!0),we.on(!0),we.clear(),we.touch.steer=0,we.touch.gas=.35,Ns.load(C.M,Ft[e.pal],Ye.tint),document.querySelectorAll("#bar i").forEach(s=>{if(!C.race.all[s.dataset.i])return s.remove();s.style.background=Ye.tint[s.dataset.i]}),t.quick?(H("#intro").hidden=!0,Ye.u.front.value=1e6,ph()):(C.mode="map",jt.t=0,Ge.drop())}catch(i){console.error(i),C.Mid=null,er(),uh("That track wouldn\u2019t open","Something in it is damaged. Try another one, or draw it again.")}},40)}}var Zd=()=>{Ge.c&&Ge.c.resume(),C.o.league!=null?Dr(C.o.league):C.o.keep?Nr():C.o.ch?ea(C.o.ch):er()},dh=()=>{if(C.o.keep&&C.began&&!C.r.done)return qd(C.o.keep,Ze,Zd);Zd()};function Tn(){return C.mode==="ride"?(ch(),!0):C.mode==="count"?(C.mode="ride",ch(),!0):C.mode==="grid"?(ph(),!0):!1}function ph(){C.mode="ready",fh(!1)}function ch(){C.mode!=="ride"||C.r.done||(C.mode="pause",C.pn=performance.now(),Ge.c&&Ge.c.suspend(),fh(!0))}function fh(e){let t=H("#rdy"),i=we.useTilt();C.cs=0,H("#hud").classList.remove("go"),H("#quit").hidden=e,H("#quit").textContent="Leave",H("#cen").hidden=H("#ball").hidden=!0,H("#tip").textContent="",H("#msg").className="",H("#msg").textContent="",H("#note").className="",t.innerHTML=`<div class="rw">${i?'<div id="lvl"><i></i></div>':""}<div><h2>${e?"Paused":"Ready?"}</h2><p id="rm">${i?"Stand, sit or lie back. If you\u2019ve moved, hold the phone how you like it and calibrate.":e?"Take your time.":"Drag to steer. Drag up to roll faster, down to slow. Arrow keys work too."}</p></div></div><button class="btn" id="rg">${e?"Carry on":"Start race"}</button>${i?'<button class="btn alt" id="rc">Calibrate</button>':""}<div class="links">${e?'<button id="rl">Leave race</button>':""}</div>`,t.hidden=!1,H("#rg").onclick=()=>{C.cs||(t.hidden=!0,H("#quit").hidden=!1,H("#quit").textContent="Pause",H("#cen").hidden=H("#ball").hidden=!we.useTilt(),H("#hud").classList.add("go"),Ge.c&&Ge.c.resume(),C.mode=e?"count":"grid",jt.t=0,jt.n=4)},H("#rg").focus({preventScroll:!0}),i&&(H("#rc").onclick=()=>{if(!we.live){H("#rm").textContent="No tilt reading yet. Give the phone a little move and try again.";return}C.cs||(C.cs=1,C.ct=0,H("#rm").textContent="Hold still\u2026",H("#rc").disabled=H("#rg").disabled=!0)}),e&&(H("#rl").onclick=dh)}function Qd(e){if(!we.useTilt()||Ze.open)return;we.read(e),H("#lvl i").style.transform=`translate(${we.steer*27}px,${-we.gas*27}px)`,H("#lvl").className=we.gas>.12?"go":we.gas<-.12?"br":"";let t=i=>{C.cs=0,ot(2),H("#rm").textContent=i,H("#rc").disabled=H("#rg").disabled=!1};if(C.cs===2){let i=we.rawL,r=Math.sign(i);Math.abs(i)<8||r!==C.csn?(C.ct=0,C.csn=r):(C.ct+=e)>.45&&(C.set.over=r,Je("set",C.set),Lr(),C.cal=!0,t("Done. That now steers right. Bring it back to level to start."));return}if(C.cs&&(we.settle(C.ct===0,!0),C.ct+=e,C.ct>.8)){if(we.over){C.cs=2,C.ct=0,ot(1),H("#rm").textContent="You\u2019re on your back. Now lean the phone to the right and hold it.";return}C.cal=!we.blind(),t(C.cal?"Done. This is now level. Tip and lean to try it.":sp)}}function ia(e){let t=H("#msg");t&&(t.textContent=e,t.className="",t.offsetWidth,t.className="pop"+(/^(\d|Go!)$/.test(e)?" cnt":""))}var js=(e,t)=>{let i=performance.now();return i-(C[e]||0)<t?!1:(C[e]=i,!0)};function Y1(e){let t=C.r;for(let[i,r]of e){let a=i===t||r[0]==="clack"&&r[2]===t,n=Math.abs(i.s-t.s);if(!a){n<50&&(r[0]==="clack"&&js("ck",70)&&Ge.clack(r[1]*.35*(1-n/50)),r[0]==="splash"&&(Ye.splash(r[1],Ye.mb[i.id].u.a.value),Ge.splash(.35)),r[0]==="fall"&&i.s>t.s&&i.name&&ia(r[1]==="gap"?`${i.name} missed the jump!`:`${i.name} went over!`));continue}if(r[0]==="clack")js("ck",60)&&(Ge.clack(.3+.7*r[1]),r[1]>.25&&(ot(1),Ye.shake=Math.max(Ye.shake,r[1]*.7),Ye.glint(t.p,Math.round(6+r[1]*18),.6+r[1])));else if(r[0]==="touch")Ge.clack(ve(r[1]/14,.1,.4));else if(r[0]==="chime")Ge.chime(r[1].n);else if(r[0]==="land")Ge.thud(ve(r[1]*.5,.15,.6)),Ge.clack(.3),ot(1),Ye.shake=Math.max(Ye.shake,ve(r[1]*.5,0,.7));else if(r[0]==="fall")Ge.drop(),ot(2),js("fl",1200)&&ia(r[1]==="gap"?"Too slow!":"Over the side!");else if(r[0]==="back")Ye.glint(t.p,12,.8),C.lastPos=t.pos;else if(r[0]==="splash")Ge.splash(1),Ye.splash(r[1],Ye.mb[0].u.a.value),ot(3);else if(r[0]==="finish"){Ge.end(t.pos<4),ot(3),ia(t.pos===1?"You won!":ki[t.pos]+" place"),C.over=2.6,Ge.band=!1;for(let o=0;o<70;o++)Ye.puff([t.p[0]+(Math.random()-.5)*14,t.p[1]+4+Math.random()*6,t.p[2]+(Math.random()-.5)*14],[(Math.random()-.5)*6,Math.random()*4,(Math.random()-.5)*6],.16+Math.random()*.25,2+Math.random(),Ye.u.inks.value[o%5],4)}}t.pos!==C.lastPos&&!t.done&&(t.pos<C.lastPos&&t.t>4&&t.fell<=0&&js("ptm",1500)&&ia(t.pos===1?"You lead!":"Up to "+ki[t.pos]),C.lastPos=t.pos,H("#ps").textContent=ki[t.pos])}function K1(){let e=C.r,t=H("#note"),i=e.done||e.fell>0?null:Uh(C.M,e);if(!i){t.className="",C.nc=null;return}let{c:r,dist:a}=i,n=Math.sqrt(18.5/Math.max(r.k,1e-4)*1.22+16*Math.max(0,a+(r.apex-r.a)*.4-4)),o=r.level===0?"g":e.v>n?"r":e.v>n*.86||r.level===2?"a":"g";if(C.nc!==r){C.nc=r;let h=r.angle>1.75?2:r.angle>.85?1:0;H("#na").setAttribute("d",q1[h]),H("#nh").setAttribute("d",$1[h]),t.querySelector("svg").style.transform=r.dir<0?"scaleX(-1)":""}t.className="on "+o;let s=o==="r"?"Brake!":r.level===0?"Flat out":r.level===1?"Ease off":"Slow",l=t.querySelector("b");l.textContent!==s&&(l.textContent=s),o==="r"&&C.warn!==r&&(C.warn=r,Ge.tick(1),ot(1))}var op=e=>Math.round(e*tr*2.1),ep=(e,t)=>Math.max(0,(e.s-t.s)/Math.max(6,t.v)/tr);function J1(){let e=C.r,t=C.race.all;if(e.done||e.fell>0||e.t<4||t.length<2)return"";let i=C.race.order(),r=e.pos-1;if(!r){let n=i[1];return n?`${ep(e,n).toFixed(1)} s ahead of ${n.name}`:""}let a=i[r-1];return a.done?"":`${ep(a,e).toFixed(1)} s behind ${a.name}`}function lp(){Ge.hush(),we.on(!1),clearTimeout(C.late),C.late=setTimeout(()=>Is(!1),9e4);let e=C.race,t=C.r,i=C.p,r=C.o.league;t.steer=t.gas=0;for(let v=0;v<9e3&&e.all.some(f=>!f.done);v++)e.step(1/60);let a=e.order(),n=a[0].time,o=C.o.keep,s=C.o.ch,l=o||s,h=l?null:C.best[i.id],c=!h||!h.t||t.time<h.t,p=op(t.top),u=p>C.fast,g=e.trk.length<=vn?Od(e.trk):"";l||(C.best[i.id]={p:Math.min(t.pos,h?h.p:6),t:Math.min(t.time,h&&h.t||1e9)},Je("times",C.best),g&&$d(i.id,t.time,g));let _={pos:t.pos,time:t.time,top:p,fast:u&&C.fast>0,record:c&&!!(h&&h.t),league:r,dare:!l&&r==null&&!!Ws(i.id),table:a.map((v,f)=>({name:v.name,me:v===t,c:Ye.tint[v.id],t:r!=null?`+${no[f]} pts`:v.done?f?"+"+(v.time-n).toFixed(1):fi(n):"Still rolling"}))};if(u&&(C.fast=p,Je("fastest",p)),o){let v=t.pos===1,f=lh(o,v);C.show=null,_.head=v?"You won it!":`${Ve(o.name)} won`,_.extra=jd(o,v,f),_.go=v?"Play again":"Win something back",_.next=Nr}if(s){let v=s.time-t.time;(!s.mt||t.time<s.mt)&&(s.mt=t.time,s.mr=g),Je("challenges",C.ch),_.head=v>0?"You beat the ghost!":"Not this time",_.extra=`<p class="news ${v>0?"good":""}">${v>0?`You were ${v.toFixed(1)} s quicker than ${Ve(s.from)}.`:`${Ve(s.from)} was ${(-v).toFixed(1)} s quicker.`}</p>`,_.ch=s,_.dare=!!s.mr}if(r!=null){let v=ra(r);if(a.forEach((f,d)=>{v.pts[f.name]=(v.pts[f.name]||0)+no[d],d||(v.wins=v.wins||{},v.wins[f.name]=(v.wins[f.name]||0)+1)}),v.res[v.round]=t.pos,v.round++,v.round>=4){let f=ip(r).findIndex(w=>w.me)+1,d=f<=Dn&&C.lg.open===r;v.best=Math.min(f,v.best||6),d&&r<4&&(C.lg.open=r+1),_.news=`<p class="news ${f<=Dn?"good":""}">${f===1?"Champion!":ki[f]+" overall."} ${f<=Dn?r<4?d?`You\u2019re promoted to the ${Vt[r+1].name}.`:"Another podium.":"A World of Marbles medal.":"The top 3 go up. Have another go."}</p>`}tp()}$s(i,_)}var Z1=[[1.5,()=>we.useTilt()?"Lean left and right to steer":"Drag left and right to steer"],[7,()=>we.useTilt()?"Tip it forward to roll faster":"Drag up to roll faster"],[13,()=>we.useTilt()?"Tip it back when the sign turns red":"Drag down when the sign turns red"],[20,()=>"Go into bends wide, then cut to the inside"],[28,()=>"Slide into the edge too hard and you\u2019ll go over"],[35,()=>"Tuck in behind a rival to slipstream past"],[42,()=>""]],Ys=["map","dive","ready","grid","ride","pause","count"];function hp(e){requestAnimationFrame(hp);let t=Math.min(.05,(e-qs)/1e3||.016);if(qs=e,C.hold||document.hidden)return;let i=C.mode;if(i==="draw")return Ud(e);if(C.after&&C.race)return Ye.frame(C.race,t,e,"end",.42);if(!Ys.includes(i)){i&&i!=="load"&&(i==="home"?H("#home").scrollTop:0)<innerHeight*.6&&Ye.desk(C.show||(i==="home"?Mn().look:C.look),t,e,C.pal,bn,i==="home"||i==="gar"?.5:.44,i==="home"?1.75:1.5);return}let r=C.r,a=C.M,n=C.race;if(i==="ready")return Qd(t),Ye.frame(n,t,e,"ride",1);if(i==="pause")return Qd(t),Ye.frame(n,0,C.pn,"ride",1);if(we.read(t),we.useTilt()&&(H("#ball i").style.transform=`translate(${we.steer*21}px,${-we.gas*21}px)`,H("#ball").className=we.gas>.12?"go":we.gas<-.12?"br":""),i==="map"){jt.t+=t,Ye.u.front.value=At(0,3,jt.t)*a.len+20,Ye.frame(n,t,e,"map",ve(jt.t/4,0,1)),Ye.plan(H("#plan"),Ye.u.front.value,1),jt.t>4&&(C.mode="dive",jt.t=0,Ye.u.front.value=1e6,H("#intro").classList.add("off"));return}if(i==="dive"){jt.t+=t;let l=jt.t/2.2;Ye.frame(n,t,e,"dive",ve(l,0,1)),Ye.plan(H("#plan"),1e6,1-l*4),l>=1&&ph();return}if(i==="count"||i==="grid"){jt.t+=t;let l=i==="count",h=3-Math.floor(jt.t/(l?.6:.8));!C.cal&&jt.t<1.6&&we.settle(jt.t<=t),h<jt.n&&(jt.n=h,h>0?(ia(String(h)),Ge.tick(0),ot(1)):(C.mode="ride",C.cal=!1,Ge.tick(1),C.began=!0,!l&&!a.chimes.length&&Ge.startBand(),ia("Go!"),ot(2),yn=0)),Ye.frame(n,l?0:t,l?C.pn:e,"ride",1),Ns.draw(H("#mini"),n,t);return}for(C.auto?(r.steer=ao(r,1.06,0),we.steer=r.steer):(r.steer=we.steer,r.gas=we.gas),yn=Math.min(yn+t,.1);yn>=1/120;)Y1(n.step(1/120)),yn-=1/120;Ge.ride(a,r),Ye.frame(n,t,e,"ride",1),Ns.draw(H("#mini"),n,t);let o=r.fell>0?0:op(r.v);if(C.kmh!==o&&(C.kmh=o,H("#sp span").textContent=o),e-(C.gt||0)>220){C.gt=e;let l=J1();H("#gp").textContent!==l&&(H("#gp").textContent=l)}document.querySelectorAll("#bar i").forEach(l=>{n.all[l.dataset.i]&&(l.style.left=ve(n.all[l.dataset.i].s/a.finish,0,1)*100+"%")}),K1();let s=r.draft>.45&&!r.done?"Slipstream":"";if(!C.seen){s="";for(let[l,h]of Z1)r.t/tr>l&&(s=h());r.done&&(C.seen=1,Je("seen",1),s="")}H("#tip").textContent!==s&&(H("#tip").textContent=s),C.over>0&&(C.over-=t,C.over<=0&&lp())}var En=H("#gl"),bi=null;En.addEventListener("pointerdown",e=>{if(C.mode==="map"){jt.t=99;return}if(!bi){bi={id:e.pointerId,x:e.clientX,y:e.clientY};try{En.setPointerCapture(e.pointerId)}catch{}}});En.addEventListener("pointermove",e=>{if(!bi||e.pointerId!==bi.id||we.useTilt())return;let t=Math.min(110,innerWidth*.25),i=e.clientX-bi.x;Math.abs(i)>t&&(bi.x=e.clientX-Math.sign(i)*t),we.touch.steer=ve((e.clientX-bi.x)/t,-1,1),we.touch.gas=ve(.35+(bi.y-e.clientY)/70,-1,1)});var cp=e=>{bi&&e.pointerId===bi.id&&(bi=null,we.touch.steer=0,we.touch.gas=.35)};En.addEventListener("pointerup",cp);En.addEventListener("pointercancel",cp);var up={ArrowLeft:"l",a:"l",ArrowRight:"r",d:"r",ArrowUp:"u",w:"u",ArrowDown:"d",s:"d"};addEventListener("keydown",e=>{let t=up[e.key];t&&Ys.includes(C.mode)&&(we.keys[t]=!0,e.preventDefault()),(e.key==="Escape"||e.key==="p")&&!Ze.open&&!Tn()&&C.mode==="pause"&&H("#rg").click()});addEventListener("keyup",e=>{let t=up[e.key];t&&(we.keys[t]=!1)});document.addEventListener("visibilitychange",()=>{document.hidden?(Tn(),we.keys={},bi=null,we.touch.steer=0,we.touch.gas=.35,Ge.c&&Ge.c.suspend()):(qs=performance.now(),Ge.c&&C.mode!=="pause"&&Ge.c.resume())});H("#home").addEventListener("click",e=>{let t=r=>e.target.closest(r),i=t("[data-locked]");if(i){i.classList.remove("no"),i.offsetWidth,i.classList.add("no");return}if(t("button")){if(Ge.init(),Ge.clack(.3),t("#gear"))return pr();if(t("#lgo")){let r=Math.min(C.lg.open,4),a=ra(r);return a.round>=4||a.round?Dr(r):Qi(Ri(xr(r,0)),{league:r})}if(t("#mine"))return Qr();if(t("#keep"))return Nr();if(t("#chal"))return ta();if(t("#draw"))return Rd({home:er,start:Qi,Snd:Ge});if(t("[data-l]"))return Dr(+t("[data-l]").dataset.l);t("[data-p]")&&$s(vd(t("[data-p]").dataset.p))}});Hd({view:Ye,Snd:Ge,dlg:Ze,leave:wn,home:er,start:Qi,workshop:np});var uh=(e,t)=>{Ze.innerHTML=`<h2>${Ve(e)}</h2><p>${Ve(t)}</p><button class="btn" id="ok">OK</button>`,Ze.open||Ze.showModal(),H("#ok").onclick=()=>Ze.close()},mh=e=>{let t=Sn(e);if(Ys.includes(C.mode)||C.mode==="load"||C.mode==="draw")return t&&t.id?uh("Challenge saved",`${t.from}\u2019s challenge is waiting for you under Challenges.`):uh("No challenge there",t==="cut"?"Part of that message is missing. Copy the whole thing and try again.":t==="old"?_n:"There\u2019s no challenge in what you shared.");t&&t.id?ea(t):t==="cut"?ta("Part of that message is missing. Copy the whole thing and try again."):t==="old"?ta(_n):ta("There\u2019s no challenge in what you shared.")};window.MB={bagPage:Qr,keepPage:Nr,challPage:ta,receive:Sn,incoming:mh,G:C,Ctl:we,view:Ye,start:Qi,home:er,leaguePage:Dr,trackPage:$s,trackOf:Ri,settings:pr,workshop:np,LEAGUES:Vt,finish:lp,pause:ch};window.HH={insets(e,t){let i=document.documentElement.style;i.setProperty("--top",e+"px"),i.setProperty("--bot",t+"px")},onPause(){Tn(),C.cs=0,C.hold=!0,Ge.c&&Ge.c.suspend()},onResume(){C.hold=!1,qs=performance.now(),Ge.c&&C.mode!=="pause"&&Ge.c.resume(),(C.mode==="ready"||C.mode==="pause")&&fh(C.mode==="pause")},shared(e){Ze.open&&Ze.close(),mh(e)},back(){return Ze.open?(Ze.close(),!0):C.mode==="home"?!1:Tn()?!0:Ys.includes(C.mode)||C.mode==="load"?(dh(),!0):C.mode==="draw"?(Ql(),!0):(er(),!0)}};Ge.on=!C.mute;C.set.mode==="tilt"&&pn.start();(document.fonts?Promise.race([Promise.all([document.fonts.load("40px Shrikhand"),document.fonts.load("700 16px Figtree")]),new Promise(e=>setTimeout(e,2500))]):Promise.resolve()).then(()=>{if(er(),window.Native){Native.ready();let e=Native.shared?Native.shared():"";e&&mh(e)}requestAnimationFrame(hp)});})();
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
