(()=>{var rl=["top","left","right","bottom"],Zn=[{kind:"sofa",label:"Sofa",w:220,d:90,h:85,shape:"sofa",tone:"fabric",place:"wall",walls:["bottom","left","right","top"],centered:!0},{kind:"armchair",label:"Armchair",w:85,d:85,h:85,shape:"sofa",tone:"fabric",place:"wall",walls:["left","right","top"]},{kind:"coffeeTable",label:"Coffee table",w:110,d:60,h:45,shape:"table",tone:"wood",place:"free"},{kind:"tvStand",label:"TV stand",w:160,d:40,h:55,shape:"box",tone:"dark",place:"wall",walls:["top","right","left"],centered:!0},{kind:"bookshelf",label:"Bookshelf",w:100,d:35,h:190,shape:"shelf",tone:"wood",place:"wall",walls:["left","right","top","bottom"]},{kind:"rug",label:"Rug",w:200,d:140,h:1,shape:"rug",tone:"rug",place:"free"},{kind:"plant",label:"Plant",w:45,d:45,h:120,shape:"plant",tone:"plant",place:"wall",walls:rl},{kind:"doubleBed",label:"Double bed",w:160,d:200,h:55,shape:"bed",tone:"white",place:"wall",walls:["top","left","right"],centered:!0},{kind:"singleBed",label:"Single bed",w:90,d:200,h:55,shape:"bed",tone:"white",place:"wall",walls:["top","left","right"]},{kind:"nightstand",label:"Nightstand",w:45,d:40,h:55,shape:"box",tone:"wood",place:"wall",walls:rl},{kind:"wardrobe",label:"Wardrobe",w:180,d:60,h:210,shape:"shelf",tone:"wood",place:"wall",walls:["left","right","bottom","top"]},{kind:"desk",label:"Desk",w:140,d:70,h:75,shape:"table",tone:"wood",place:"wall",walls:["right","left","top","bottom"]},{kind:"officeChair",label:"Desk chair",w:55,d:55,h:95,shape:"chair",tone:"dark",place:"free"},{kind:"diningTable",label:"Dining table",w:180,d:90,h:75,shape:"table",tone:"wood",place:"free"},{kind:"diningChair",label:"Dining chair",w:45,d:45,h:90,shape:"chair",tone:"wood",place:"free"},{kind:"counter",label:"Kitchen counter",w:240,d:60,h:90,shape:"counter",tone:"white",place:"wall",walls:["top","left","right"]},{kind:"fridge",label:"Fridge",w:70,d:70,h:190,shape:"box",tone:"metal",place:"wall",walls:["top","left","right"]},{kind:"stove",label:"Stove",w:60,d:60,h:90,shape:"stove",tone:"metal",place:"wall",walls:["top","left","right"]},{kind:"island",label:"Kitchen island",w:180,d:90,h:90,shape:"counter",tone:"white",place:"free"},{kind:"toilet",label:"Toilet",w:40,d:70,h:75,shape:"toilet",tone:"white",place:"wall",walls:["left","right","top"]},{kind:"sink",label:"Sink",w:60,d:45,h:85,shape:"sink",tone:"white",place:"wall",walls:["top","left","right"]},{kind:"bathtub",label:"Bathtub",w:170,d:75,h:55,shape:"bath",tone:"white",place:"wall",walls:["top","right","left","bottom"]},{kind:"shower",label:"Shower",w:90,d:90,h:200,shape:"shower",tone:"metal",place:"wall",walls:rl}],xt=Object.fromEntries(Zn.map(i=>[i.kind,i]));function da(i,e){return Math.round((e%360+360)%360)%180===90?{w:i.d,h:i.w}:{w:i.w,h:i.d}}function rt(i){let e=xt[i.kind];if(e)return{...e,w:i.w??e.w,d:i.d??e.d,tone:i.tone??e.tone}}var al=[{key:"wood",label:"Wood"},{key:"tile",label:"Tile"},{key:"stone",label:"Stone"},{key:"carpet",label:"Carpet"},{key:"deck",label:"Deck"},{key:"grass",label:"Grass"}],ol=["Living Room","Bedroom","Kitchen","Bathroom","Dining Room","Office","Hallway","Guest Room","Kids Room","Laundry","Closet","Storage"],mi=i=>`var(--floor-${i})`,Kn=()=>({walls:[],rooms:[],openings:[],furniture:[]}),Rn=i=>i.walls.length===0&&i.openings.length===0&&i.furniture.length===0,Ip=0,ft=(i="id")=>`${i}_${Date.now().toString(36)}${(Ip++).toString(36)}${Math.random().toString(36).slice(2,6)}`,it=(i,e=10)=>Math.round(i/e)*e,bs=i=>Math.round(i*10)/10,Ms=i=>`${bs(i.x)},${bs(i.y)}`,zi=(i,e,t=.5)=>Math.abs(i.x-e.x)<=t&&Math.abs(i.y-e.y)<=t;function An(i){let e=0;for(let t=0;t<i.length;t++){let n=i[t],s=i[(t+1)%i.length];e+=n.x*s.y-s.x*n.y}return e/2}var ws=i=>Math.round(Math.abs(An(i.points))/1e3)/10,Jn=i=>Math.round(i.rooms.reduce((e,t)=>e+Math.abs(An(t.points))/1e4,0)*10)/10,wr=i=>Math.hypot(i.x2-i.x1,i.y2-i.y1),Cn=i=>`${Math.round(i/10)/10} m`;function Dp(i,e,t,n){return[{id:ft("wall"),x1:i,y1:e,x2:i+t,y2:e},{id:ft("wall"),x1:i+t,y1:e,x2:i+t,y2:e+n},{id:ft("wall"),x1:i+t,y1:e+n,x2:i,y2:e+n},{id:ft("wall"),x1:i,y1:e+n,x2:i,y2:e}]}function Bh(i,e){let t=e.x-i.x,n=e.y-i.y;return Math.abs(n)<Math.abs(t)*.2?{x:it(e.x),y:i.y}:Math.abs(t)<Math.abs(n)*.2?{x:i.x,y:it(e.y)}:{x:it(e.x),y:it(e.y)}}function Hi(i,e,t){let n=t.x-e.x,s=t.y-e.y,r=n*n+s*s||1,o=Math.max(0,Math.min(1,((i.x-e.x)*n+(i.y-e.y)*s)/r)),a={x:e.x+o*n,y:e.y+o*s};return{pt:a,t:o,dist:Math.hypot(i.x-a.x,i.y-a.y)}}function Vi(i,e){let t=!1;for(let n=0,s=e.length-1;n<e.length;s=n++){let r=e[n],o=e[s];r.y>i.y!=o.y>i.y&&i.x<(o.x-r.x)*(i.y-r.y)/(o.y-r.y)+r.x&&(t=!t)}return t}function Ss(i){let e=An(i);if(Math.abs(e)>1e-6){let r=0,o=0;for(let l=0;l<i.length;l++){let c=i[l],h=i[(l+1)%i.length],d=c.x*h.y-h.x*c.y;r+=(c.x+h.x)*d,o+=(c.y+h.y)*d}let a={x:r/(6*e),y:o/(6*e)};if(Vi(a,i))return a}let t=i.map(r=>r.y),n=(Math.min(...t)+Math.max(...t))/2+.37,s=[];for(let r=0;r<i.length;r++){let o=i[r],a=i[(r+1)%i.length];o.y>n!=a.y>n&&s.push(o.x+(n-o.y)*(a.x-o.x)/(a.y-o.y))}return s.sort((r,o)=>r-o),{x:((s[0]??0)+(s[1]??0))/2,y:n}}function kp(i,e,t,n){let s=(e.x-i.x)*(n.y-t.y)-(e.y-i.y)*(n.x-t.x);if(Math.abs(s)<1e-9)return null;let r=((t.x-i.x)*(n.y-t.y)-(t.y-i.y)*(n.x-t.x))/s,o=((t.x-i.x)*(e.y-i.y)-(t.y-i.y)*(e.x-i.x))/s;return r<=1e-6||r>=1-1e-6||o<=1e-6||o>=1-1e-6?null:{x:i.x+r*(e.x-i.x),y:i.y+r*(e.y-i.y)}}function ll(i){let e=i.filter(r=>wr(r)>.5),t=e.map(()=>[]);for(let r=0;r<e.length;r++){let o={x:e[r].x1,y:e[r].y1},a={x:e[r].x2,y:e[r].y2};for(let l=0;l<e.length;l++){if(r===l)continue;let c=e[l];for(let d of[{x:c.x1,y:c.y1},{x:c.x2,y:c.y2}]){let u=Hi(d,o,a);u.dist<.5&&u.t>1e-6&&u.t<1-1e-6&&t[r].push({x:bs(d.x),y:bs(d.y)})}let h=kp(o,a,{x:c.x1,y:c.y1},{x:c.x2,y:c.y2});h&&t[r].push({x:bs(h.x),y:bs(h.y)})}}let n=[],s=new Set;return e.forEach((r,o)=>{let a={x:r.x1,y:r.y1},l={x:r.x2,y:r.y2},c=[a,...t[o],l].map(h=>({p:h,t:Hi(h,a,l).t})).sort((h,d)=>h.t-d.t).map(h=>h.p).filter((h,d,u)=>d===0||!zi(h,u[d-1]));for(let h=0;h<c.length-1;h++){let d=c[h],u=c[h+1],f=Ms(d),g=Ms(u),y=f<g?`${f}|${g}`:`${g}|${f}`;s.has(y)||(s.add(y),n.push({id:c.length===2?r.id:ft("wall"),x1:d.x,y1:d.y,x2:u.x,y2:u.y}))}}),n}function Up(i){let e=ll(i),t=new Map,n=new Map,s=(c,h)=>{let d=Ms(c),u=Ms(h);d!==u&&(t.set(d,c),t.set(u,h),n.has(d)||n.set(d,new Set),n.has(u)||n.set(u,new Set),n.get(d).add(u),n.get(u).add(d))};for(let c of e)s({x:c.x1,y:c.y1},{x:c.x2,y:c.y2});let r=!0;for(;r;){r=!1;for(let[c,h]of n)if(h.size<=1){for(let d of h)n.get(d)?.delete(c);n.delete(c),r=!0}}let o=new Map;for(let[c,h]of n){let d=t.get(c);o.set(c,[...h].sort((u,f)=>{let g=t.get(u),y=t.get(f);return Math.atan2(g.y-d.y,g.x-d.x)-Math.atan2(y.y-d.y,y.x-d.x)}))}let a=new Set,l=[];for(let[c,h]of o)for(let d of h){if(a.has(`${c}>${d}`))continue;let u=[],f=c,g=d,y=0;for(;!a.has(`${f}>${g}`)&&y++<1e4;){a.add(`${f}>${g}`),u.push(f);let p=o.get(g),b=p.indexOf(f),x=p[(b-1+p.length)%p.length];f=g,g=x}let m=u.map(p=>t.get(p));m.length>=3&&l.push(m)}return l.filter(c=>An(c)>1)}function zh(i,e){let t=Up(i).map(o=>({points:o,area:Math.abs(An(o)),ip:Ss(o)})).sort((o,a)=>a.area-o.area),n=new Set,s=[],r=[];for(let o of t){let a=e.filter(l=>Vi(o.ip,l.points)).sort((l,c)=>Math.abs(An(l.points))-Math.abs(An(c.points)))[0];a&&!n.has(a.id)?(n.add(a.id),s.push({...a,points:o.points})):r.push({points:o.points,floor:a?.floor??"wood"})}for(let o of r){let a=new Set(s.map(c=>c.name)),l=ol.find(c=>!a.has(c))??`Room ${s.length+1}`;s.push({id:ft("room"),points:o.points,name:l,floor:o.floor})}return s}function gi(i,e){let t=ll(e);return{...i,walls:t,rooms:zh(t,i.rooms)}}function cl(i){let e=new Map;for(let t of i)e.set(Ms({x:t.x1,y:t.y1}),{x:t.x1,y:t.y1}),e.set(Ms({x:t.x2,y:t.y2}),{x:t.x2,y:t.y2});return[...e.values()]}function Hh(i,e,t){let n=null,s=t;for(let r of cl(e)){let o=Math.hypot(r.x-i.x,r.y-i.y);o<=s&&(n=r,s=o)}if(n)return{...n,onWall:!0};for(let r of e){let o=Hi(i,{x:r.x1,y:r.y1},{x:r.x2,y:r.y2});if(o.dist<=s){s=o.dist;let a=Math.abs(r.y1-r.y2)<.5,l=Math.abs(r.x1-r.x2)<.5;n=a?{x:it(o.pt.x),y:r.y1}:l?{x:r.x1,y:it(o.pt.y)}:o.pt}}return n?{...n,onWall:!0}:{x:it(i.x),y:it(i.y),onWall:!1}}function hl(i,e,t,n=40){let s=null;for(let r of i){let o=Hi({x:e,y:t},{x:r.x1,y:r.y1},{x:r.x2,y:r.y2});if(o.dist<=n&&(!s||o.dist<s.d)){let a=Math.abs(r.y1-r.y2)<.5,l=Math.abs(r.x1-r.x2)<.5,c=a?{x:it(o.pt.x),y:r.y1}:l?{x:r.x1,y:it(o.pt.y)}:o.pt,h=Math.round(Math.atan2(r.y2-r.y1,r.x2-r.x1)*180/Math.PI);s={...c,rot:(h%180+180)%180,d:o.dist}}}return s?{x:s.x,y:s.y,rot:s.rot}:null}function ua(i,e,t){return i.map(n=>{let s=n;return zi({x:n.x1,y:n.y1},e)&&(s={...s,x1:t.x,y1:t.y}),zi({x:n.x2,y:n.y2},e)&&(s={...s,x2:t.x,y2:t.y}),s})}function Vh(i,e){let t=i.rooms.find(a=>a.id===e);if(!t)return i;let n=i.rooms.filter(a=>a.id!==e),s=(a,l)=>l.some((c,h)=>Hi(a,c,l[(h+1)%l.length]).dist<.5),r=i.walls.filter(a=>{let l={x:(a.x1+a.x2)/2,y:(a.y1+a.y2)/2};return!(s(l,t.points)&&!n.some(c=>s(l,c.points)))}),o=i.furniture.filter(a=>!Vi(a,t.points));return gi({...i,rooms:n,furniture:o},r)}function Pn(i){let e=[],t=[];for(let n of i.walls)e.push(n.x1,n.x2),t.push(n.y1,n.y2);for(let n of i.openings)e.push(n.x),t.push(n.y);for(let n of i.furniture)e.push(n.x),t.push(n.y);return e.length?{minX:Math.min(...e),minY:Math.min(...t),maxX:Math.max(...e),maxY:Math.max(...t)}:null}function dl(i){return{walls:i.walls.map(e=>({...e,id:ft("wall")})),rooms:i.rooms.map(e=>({...e,points:e.points.map(t=>({...t})),id:ft("room")})),openings:i.openings.map(e=>({...e,id:ft(e.type)})),furniture:i.furniture.map(e=>({...e,id:ft("item")})),measures:(i.measures??[]).map(e=>({...e,id:ft("ruler")}))}}function Gi(i,e=[],t=[]){return Es(Kn(),i,e,t)}function Es(i,e,t=[],n=[]){let s=e.map(o=>({id:ft("room"),name:o.name,floor:o.floor,points:[{x:o.x,y:o.y},{x:o.x+o.w,y:o.y},{x:o.x+o.w,y:o.y+o.h},{x:o.x,y:o.y+o.h}]})),r=ll([...i.walls,...e.flatMap(o=>Dp(o.x,o.y,o.w,o.h)),...n]);return{...i,walls:r,rooms:zh(r,[...s,...i.rooms]),openings:[...i.openings,...t]}}function ul(i){if(!i||typeof i!="object")return null;let e=i;if(!Array.isArray(e.walls)||!Array.isArray(e.rooms))return null;let t=e.rooms[0];return t&&!("points"in t)?null:{walls:e.walls,rooms:e.rooms,openings:Array.isArray(e.openings)?e.openings:[],furniture:Array.isArray(e.furniture)?e.furniture:[],measures:Array.isArray(e.measures)?e.measures:[]}}var $i=[{type:"living",label:"Living Room",width:500,length:420,floor:"wood",items:[{kind:"sofa",count:1,max:2},{kind:"tvStand",count:1,max:1},{kind:"coffeeTable",count:1,max:1},{kind:"rug",count:1,max:1},{kind:"armchair",count:1,max:2},{kind:"bookshelf",count:0,max:2},{kind:"plant",count:1,max:4}]},{type:"bedroom",label:"Bedroom",width:400,length:400,floor:"carpet",items:[{kind:"doubleBed",count:1,max:1},{kind:"singleBed",count:0,max:2},{kind:"nightstand",count:2,max:2},{kind:"wardrobe",count:1,max:2},{kind:"desk",count:0,max:1},{kind:"officeChair",count:0,max:1},{kind:"rug",count:0,max:1},{kind:"plant",count:0,max:3}]},{type:"kitchen",label:"Kitchen",width:420,length:360,floor:"tile",items:[{kind:"counter",count:1,max:2},{kind:"stove",count:1,max:1},{kind:"fridge",count:1,max:1},{kind:"island",count:0,max:1},{kind:"diningTable",count:0,max:1},{kind:"diningChair",count:0,max:6},{kind:"plant",count:0,max:2}]},{type:"bathroom",label:"Bathroom",width:280,length:250,floor:"tile",items:[{kind:"toilet",count:1,max:1},{kind:"sink",count:1,max:2},{kind:"bathtub",count:1,max:1},{kind:"shower",count:0,max:1},{kind:"plant",count:0,max:1}]},{type:"dining",label:"Dining Room",width:420,length:360,floor:"wood",items:[{kind:"diningTable",count:1,max:1},{kind:"diningChair",count:6,max:8},{kind:"rug",count:0,max:1},{kind:"bookshelf",count:0,max:2},{kind:"plant",count:2,max:4}]},{type:"office",label:"Office",width:360,length:320,floor:"wood",items:[{kind:"desk",count:1,max:2},{kind:"officeChair",count:1,max:2},{kind:"bookshelf",count:1,max:3},{kind:"armchair",count:0,max:1},{kind:"plant",count:1,max:3}]}],As=150,Rs=1500;function Cs(i){let e=$i.find(t=>t.type===i);return{type:i,name:e.label,width:e.width,length:e.length,floor:e.floor,items:Object.fromEntries(e.items.map(t=>[t.kind,t.count])),door:!0,window:!0}}var Np=(i,e)=>i.x-i.w/2<e.x+e.w/2&&i.x+i.w/2>e.x-e.w/2&&i.y-i.h/2<e.y+e.h/2&&i.y+i.h/2>e.y-e.h/2,Op={top:0,right:90,bottom:180,left:270},Ts=i=>{let e=(i%360+360)%360;return e===0?{x:0,y:1}:e===90?{x:-1,y:0}:e===180?{x:0,y:-1}:{x:1,y:0}};function Fp(i,e,t=[]){let n=15/2+2,s=i.x+n,r=i.y+n,o=i.x+i.w-n,a=i.y+i.h-n,l=[],c=[],h=()=>[...t,...l.filter(_=>_.def.shape!=="rug").map(_=>_.box)],d=(_,E)=>_.x-_.w/2>=s-.01&&_.x+_.w/2<=o+.01&&_.y-_.h/2>=r-.01&&_.y+_.h/2<=a+.01&&(E.shape==="rug"||!h().some(R=>Np({..._,w:_.w-.5,h:_.h-.5},R))),u=(_,E,R,w)=>{let D=da(_,w),M={x:E,y:R,w:D.w,h:D.h};return d(M,_)?(l.push({id:ft("item"),kind:_.kind,x:E,y:R,rot:w,box:M,def:_}),!0):!1},f=(_,E,R,w)=>{let D=[];for(let M=_+R/2;M<=E-R/2+.01;M+=10)D.push(M);if(w){let M=(_+E)/2;D.push(M),D.sort((T,N)=>Math.abs(T-M)-Math.abs(N-M))}return D},g=(_,E,R)=>{for(let w of E){let D=Op[w],M=da(_,D);if(w==="top"||w==="bottom"){let T=w==="top"?r+M.h/2:a-M.h/2;for(let N of f(s,o,M.w,R))if(u(_,N,T,D))return!0}else{let T=w==="left"?s+M.w/2:o-M.w/2;for(let N of f(r,a,M.h,R))if(u(_,T,N,D))return!0}}return!1},y=(_,E=0)=>{let R=(s+o)/2,w=(r+a)/2,D=[];for(let M=r;M<=a;M+=10)for(let T=s;T<=o;T+=10)D.push({x:T,y:M});if(D.sort((M,T)=>Math.hypot(M.x-R,M.y-w)-Math.hypot(T.x-R,T.y-w)),u(_,R,w,E))return!0;for(let M of D)if(u(_,M.x,M.y,E))return!0;return!1},m=_=>l.find(E=>E.kind===_),p=(..._)=>l.find(E=>_.includes(E.kind)),b=["doubleBed","singleBed","sofa","counter","stove","fridge","bathtub","shower","toilet","sink","wardrobe","desk","tvStand","diningTable","island","coffeeTable","rug","nightstand","officeChair","diningChair","armchair","bookshelf","plant"],x=Object.entries(e).filter(([_,E])=>E>0&&xt[_]).sort(([_],[E])=>b.indexOf(_)-b.indexOf(E)).flatMap(([_,E])=>Array.from({length:E},()=>_));for(let _ of x){let E=xt[_],R=!1;if(_==="tvStand"){let w=m("sofa");R=w?g(E,[{0:"bottom",90:"left",180:"top",270:"right"}[w.rot]],!0):!1}else if(_==="coffeeTable"){let w=m("sofa");if(w){let D=Ts(w.rot),T=w.def.d/2+45+E.d/2;R=u(E,w.x+D.x*T,w.y+D.y*T,w.rot)}}else if(_==="rug"){let w=p("coffeeTable","diningTable","doubleBed","singleBed");w&&(R=u(E,w.x,w.y,w.def.shape==="bed"?w.rot+90:w.rot))}else if(_==="nightstand"){let w=p("doubleBed","singleBed");if(w){let D={x:-Ts(w.rot).y,y:Ts(w.rot).x},M={x:-Ts(w.rot).x,y:-Ts(w.rot).y},T=w.def.w/2+E.w/2+2,N=w.def.d/2-E.d/2;for(let W of[1,-1])if(u(E,w.x+D.x*T*W+M.x*N,w.y+D.y*T*W+M.y*N,w.rot)){R=!0;break}}}else if(_==="officeChair"){let w=m("desk");if(w){let D=Ts(w.rot),M=w.def.d/2+E.d/2-10;R=u(E,w.x+D.x*M,w.y+D.y*M,w.rot+180)}}else if(_==="diningChair"){let w=p("diningTable","island");if(w){let D=w.box.w,M=w.box.h,T=[],N=Math.max(1,Math.floor(D/60));for(let W=0;W<N;W++){let K=w.x-D/2+D/N*(W+.5);T.push({x:K,y:w.y-M/2-E.d/2+8,rot:0}),T.push({x:K,y:w.y+M/2+E.d/2-8,rot:180})}T.push({x:w.x-D/2-E.d/2+8,y:w.y,rot:270}),T.push({x:w.x+D/2+E.d/2-8,y:w.y,rot:90});for(let W of T)if(u(E,W.x,W.y,W.rot)){R=!0;break}}}R||(R=E.place==="wall"?g(E,E.walls??["top"],!!E.centered):y(E)),R||c.push(E.label)}return{furniture:l.map(({id:_,kind:E,x:R,y:w,rot:D})=>({id:_,kind:E,x:R,y:w,rot:(D%360+360)%360})),skipped:c}}function Sr(i){let e=Pn(i);return e?{x:it(e.maxX+150),y:it(e.minY)}:{x:0,y:0}}function Gh(i,e,t){let n=Math.max(As,Math.min(Rs,it(e.width))),s=Math.max(As,Math.min(Rs,it(e.length))),r=t?t(n,s):Sr(i);if(!r)return null;let{x:o,y:a}=r,l=[],c=[];if(e.door){let y=o+Math.min(n/2,85);l.push({id:ft("door"),type:"door",x:y,y:a+s,w:90,rot:0}),c.push({x:y,y:a+s-90/2,w:100,h:100})}e.window&&l.push({id:ft("window"),type:"window",x:o+n/2,y:a,w:Math.min(160,n-60),rot:0});let h=e.name.trim()||$i.find(g=>g.type===e.type).label,d=Es(i,[{name:h,x:o,y:a,w:n,h:s,floor:e.floor}],l),{furniture:u,skipped:f}=Fp({x:o,y:a,w:n,h:s},e.items,c);return{plan:{...d,furniture:[...d.furniture,...u]},skipped:f,bounds:{x:o,y:a,w:n,h:s}}}var Bp=`
armchairRed|Red armchair|75|80|85|sofa|red
lounge|Lounge chair|80|90|90|sofa|wood
wingChair|Wing chair|78|82|105|sofa|beige
sofa2|Two-seat sofa|160|85|82|sofa|fabric
sofaCorner|Corner sofa|260|170|82|sofa|gray
sofaGrey|Grey sofa|200|90|80|sofa|gray
pouf|Knitted pouf|50|50|40|round|yellow
ottoman|Ottoman|80|50|42|table|fabric
ottomanRound|Round ottoman|60|60|42|round|beige
cubeShelf|Cube storage|140|38|80|shelf|wood
sideboard|Sideboard|160|42|80|cabinet|wood
display|Display cabinet|90|40|190|cabinet|white
floorLamp|Floor lamp|35|35|165|lamp|metal
arcLamp|Arc lamp|40|40|190|lamp|dark
pendant|Pendant lamp|45|45|40|lamp|yellow|200
tableLamp|Table lamp|30|30|50|lamp|white|75
coffeeRound|Round coffee table|80|80|42|round|wood
coffeeNest|Nesting tables|90|60|45|table|dark
diningRound|Round table|110|110|75|round|wood
diningLong|Long table|220|95|75|table|wood
chairCane|Cane chair|45|50|88|chair|wood
chairModern|Modern chair|48|50|85|chair|dark
stool|Stool|38|38|45|round|wood
wallCab60|Wall cabinet 60|60|35|70|cabinet|white|140
wallCab90|Wall cabinet 90|90|35|70|cabinet|wood|140
hood|Cooker hood|60|50|40|appliance|metal|160
base60|Base cabinet 60|60|60|90|cabinet|white
base120|Base cabinet 120|120|60|90|counter|white
cornerCab|Corner cabinet|90|90|90|cabinet|white
kitchenRow|Kitchen row 300|300|60|90|counter|wood
kitchenSmall|Compact kitchen 180|180|60|90|counter|white
dishwasher|Dishwasher|60|60|85|appliance|metal
oven|Built-in oven|60|58|60|appliance|dark
washer|Washing machine|60|60|85|appliance|white
hob|Hob|60|52|5|stove|dark|90
dryer|Dryer|60|60|85|appliance|white
potSet|Cooking pots|40|40|20|round|metal|90
cuttingBoard|Cutting board|45|30|3|table|wood|90
dishStack|Dish stack|30|30|20|round|white|90
toaster|Toaster|30|20|20|box|white|90
kettle|Kettle|20|20|25|round|white|90
microwave|Microwave|50|40|30|appliance|dark|90
coffeeMachine|Coffee machine|25|35|35|appliance|dark|90
barCart|Bar cart|60|40|85|table|red
barCounter|Bar counter|180|50|105|counter|wood
wineRack|Wine rack|60|30|90|shelf|wood
islandL|Island with seats|220|100|90|counter|white
islandSmall|Small island|120|70|90|counter|wood
kingBed|King bed|180|210|55|bed|white
queenBed|Queen bed|150|205|55|bed|fabric
daybed|Daybed|90|200|45|bed|fabric
dresser|Dresser|110|45|80|cabinet|white
dresser3|Chest of drawers|90|42|110|cabinet|wood
vanity|Vanity table|100|45|75|table|white
nightstand2|Rattan nightstand|45|40|50|box|wood
floatingStand|Floating nightstand|40|32|25|box|white|40
mirrorFloor|Floor mirror|60|6|170|mirror|metal
mirrorRound|Round mirror|60|4|60|mirror|metal|120
mirrorDress|Dressing mirror|50|5|140|mirror|wood
wardrobe2|Sliding wardrobe|240|65|230|cabinet|white
wardrobeSmall|Small wardrobe|100|55|200|cabinet|wood
kidBed|Montessori bed|90|190|60|bed|wood
houseBed|House bed|100|200|140|bed|white
bunk|Bunk bed|100|205|165|bed|wood
bunkHouse|Bunk house bed|130|210|200|bed|white
toyBunny|Plush bunny|35|35|50|round|pink
toyBox|Toy box|60|40|40|box|blue
toyBlocks|Play blocks|40|40|30|box|yellow
playMat|Play mat|140|140|2|rug|green
kidShelf|Kids shelf|90|32|90|shelf|white
kidCabinet|Kids cabinet|80|38|80|cabinet|blue
kidDesk|Kids desk|100|55|58|table|white
crib|Baby crib|70|130|95|bed|white
cradle|Cradle|60|90|80|bed|beige
toiletWall|Wall-hung toilet|36|52|40|toilet|white
bidet|Bidet|36|55|40|toilet|white
basinVanity|Vanity basin|90|50|85|sink|wood
basinDouble|Double basin|150|50|85|sink|white
basinRound|Vessel basin|50|50|90|sink|white
bathFree|Freestanding bath|170|80|60|bath|white
bathCorner|Corner bath|140|140|55|bath|white
showerLong|Walk-in shower|120|90|200|shower|metal
showerCorner|Shower cabin|100|100|210|shower|metal
bathCab|Bathroom cabinet|60|20|70|cabinet|wood|120
mirrorCab|Mirror cabinet|60|15|75|mirror|white|110
bathShelf|Bath shelving|60|30|140|shelf|wood
bathLadder|Ladder shelf|50|30|170|shelf|wood
soap|Soap dispenser|10|10|18|round|dark|90
towelRack|Towel rack|60|12|90|shelf|metal
bathMat|Bath mat|70|50|2|rug|beige
laundryBasket|Laundry basket|40|40|60|round|wood
barStool|Bar stool|40|40|75|round|dark
barStoolBack|Bar chair|45|45|105|chair|wood
coatRack|Coat rack|60|40|180|shelf|metal
wallHooks|Wall hooks|80|12|20|shelf|wood|150
hallCloset|Hall closet|120|50|220|cabinet|white
shoeRack|Shoe rack|80|30|90|shelf|dark
shoeBench|Shoe bench|100|35|50|table|wood
wallShelf|Wall shelf|80|22|20|shelf|wood|140
consoleTable|Console table|110|35|80|table|wood
deskL|Corner desk|160|140|75|table|white
deskStanding|Standing desk|140|70|110|table|dark
chairMesh|Mesh chair|60|60|105|chair|dark
chairExec|Executive chair|65|65|115|chair|dark
officeSet|Office desk set|240|70|75|table|white
meetingTable|Meeting table|260|110|75|table|wood
filingCab|Filing cabinet|45|60|130|cabinet|metal
exBike|Exercise bike|50|110|120|appliance|dark
treadmill|Treadmill|85|180|140|appliance|dark
weightBench|Weight bench|55|140|45|bed|dark
casinoTable|Casino table|260|130|85|table|green
slot|Slot machine|60|60|180|appliance|red
salonChair|Salon chair|65|65|100|chair|pink
salonWash|Hair wash unit|60|80|100|sink|white
reception|Reception desk|200|70|110|counter|white
books|Books|25|20|25|box|red|75
stackBooks|Stack of books|22|28|20|box|beige|75
baskets|Woven baskets|50|50|45|round|wood
candles|Candle tray|45|20|12|table|dark|75
mossWall|Moss wall|120|5|140|box|green|60
painting|Wall painting|90|4|70|screen|gray|130
wallArt|Metal wall art|80|4|80|screen|metal|130
sculpture|Sculpture|30|30|90|lamp|dark
storageBox|Storage box|35|28|25|box|beige
vase|Vase with flowers|25|25|80|round|green
wallPlates|Wall plates|90|5|90|screen|yellow|130
lantern|Lantern|30|30|60|lamp|wood
planterBox|Planter box|90|25|50|box|wood
pampas|Pampas vase|25|25|100|round|beige
roses|Roses in a pot|30|30|40|round|red
slippers|Slippers|25|28|8|box|red
cushion|Floor cushion|50|50|10|table|beige
throwBlanket|Throw blanket|60|40|3|rug|beige
basket|Basket|35|30|40|round|metal
mirrorFlower|Flower mirror|35|5|50|mirror|wood|100
tpHolder|Toilet paper holder|20|12|20|box|dark|60
fruitBowl|Fruit bowl|30|30|15|round|green|75
ceilingLight|Ceiling light|40|40|10|lamp|white|250
wallLamp|Wall lamp|20|20|30|lamp|metal|150
socket|Socket|8|3|8|box|white|30
switch|Light switch|8|3|8|box|white|110
robotVac|Robot vacuum|35|35|10|round|dark
printer|Printer|40|35|30|appliance|white|75
computer|Desktop computer|50|20|45|screen|dark|75
laptop|Laptop|35|25|2|screen|metal|75
tv|TV on the wall|120|8|70|screen|dark|90
speaker|Floor speaker|25|25|90|box|dark
soundbar|Soundbar|90|10|8|screen|dark|40
ac|Air conditioner|90|20|30|appliance|white|210
radiator|Radiator|80|10|60|appliance|white
fan|Standing fan|40|40|120|lamp|white
humidifier|Humidifier|25|25|40|round|white
curtain|Curtains|160|12|240|shelf|beige
blinds|Roller blinds|120|6|150|shelf|white|60
rugRound|Round rug|160|160|1|rug|beige
runner|Runner rug|70|240|1|rug|blue
rugLarge|Large rug|300|200|1|rug|gray
plantBig|Large plant|70|70|170|tree|plant
cactus|Cactus|30|30|60|plant|green
fern|Fern|50|50|90|plant|plant
hangingPlant|Hanging plant|30|30|50|plant|plant|180
bonsai|Bonsai|35|35|45|plant|plant|75
man|Standing man|50|30|175|person|fabric
woman|Standing woman|45|30|165|person|pink
child|Child|35|25|120|person|blue
piano|Upright piano|150|60|120|cabinet|dark
grandPiano|Grand piano|150|180|100|table|dark
drums|Drum kit|120|120|100|round|red
yogaMat|Yoga mat|60|180|1|rug|green
dumbbells|Dumbbell rack|80|30|60|shelf|dark
pingPong|Ping-pong table|275|152|76|table|blue
punchBag|Punching bag|40|40|150|round|red
xmasTree|Christmas tree|90|90|210|tree|green
gifts|Gift boxes|50|40|30|box|red
wreath|Wreath|45|4|45|round|green|150
pumpkin|Pumpkin|30|30|28|round|orange
dogBed|Dog bed|70|50|20|round|beige
catTree|Cat tree|50|50|150|column|beige
dog|Dog|25|60|50|pet|wood
cat|Cat|20|40|25|pet|gray
aquarium|Aquarium|100|40|50|box|blue|75
tree|Tree|150|150|450|tree|plant
palm|Palm tree|120|120|500|tree|green
pine|Pine tree|130|130|600|tree|dark
bush|Bush|80|80|90|tree|plant
hedge|Hedge|200|50|120|box|plant
bench|Garden bench|140|45|45|table|wood
sunLounger|Sun lounger|65|190|35|bed|white
gardenTable|Garden table|150|90|74|table|metal
gardenChair|Garden chair|55|55|85|chair|metal
parasol|Parasol|250|250|250|round|beige
bbq|BBQ grill|90|55|95|appliance|dark
firepit|Fire pit|90|90|40|round|dark
pool|Swimming pool|800|500|30|pool|blue
poolSmall|Plunge pool|500|350|30|pool|blue
lawn|Grass lawn|500|500|2|ground|grass
grassStrip|Grass strip|100|500|2|ground|grass
pavingPath|Paving block path|120|500|4|ground|paving
pavingArea|Paving block area|400|400|4|ground|paving
carPorch|Car porch (paving)|550|600|4|ground|paving
gravelPath|Gravel path|100|500|3|ground|gravel
steppingStones|Stepping stones|60|350|3|stones|gray
sedan|Sedan|180|470|145|car|white
hatchback|Hatchback|170|400|150|car|red
mpv|MPV (7-seater)|185|490|180|car|gray
suv|SUV|190|480|175|car|dark
sportsCar|Sports car|195|450|120|car|yellow
pickup|Pickup truck|190|530|185|car|blue
vanCar|Van|190|520|200|car|white
motorcycle|Motorcycle|80|210|110|moto|dark
scooter|Scooter|70|180|110|moto|red
bicycle|Bicycle|60|175|100|moto|green
treeSmall|Small tree|100|100|300|tree|green
frangipani|Frangipani tree|180|180|350|tree|plant
jacuzzi|Hot tub|200|200|90|round|white
pond|Pond|200|150|2|round|blue
fountain|Fountain|100|100|120|round|gray
stairsStraight|Straight stairs|100|300|270|stairs|wood
stairsWide|Wide stairs|140|320|270|stairs|white
stairsL|L-shaped stairs|200|200|270|stairs|wood
stairsSpiral|Spiral stairs|150|150|270|column|metal
arch|Arch|120|18|230|arch|white
archWide|Wide arch|200|18|240|arch|beige
partition|Partition screen|120|8|180|shelf|wood
partitionGlass|Glass partition|150|6|220|box|glass
roofGable|Gable roof|600|500|120|roof|red|250
roofFlat|Flat roof|600|500|20|roof|gray|260
column|Round column|35|35|260|column|white
columnSq|Square column|40|40|260|box|white
beanbag|Beanbag|80|80|70|round|beige
sideTable|Side table|50|50|55|round|wood
waterHeater|Water heater|80|45|45|appliance|white|175
airPurifier|Air purifier|40|30|72|appliance|white
floorAC|Floor air conditioner|50|38|180|appliance|white
ovenTower|Oven tower|60|60|210|cabinet|beige
bayCushion|Bay window cushion|52|180|55|bed|beige
shoeCabinet|Shoe cabinet|100|35|100|cabinet|white
terrace|Wooden terrace|300|200|10|terrace|deck
terraceBig|Large terrace|500|300|10|terrace|deck
fence|White fence|200|8|100|fence|white
fenceWood|Wooden fence|200|8|110|fence|wood
gate|Gate|120|8|110|fence|dark
`;for(let i of Bp.trim().split(`
`)){let[e,t,n,s,r,o,a,l]=i.split("|");if(xt[e])continue;let c={kind:e,label:t,w:+n,d:+s,h:+r,shape:o,tone:a,place:"free"};l&&(c.z=+l),Zn.push(c),xt[e]=c}var zp=`
armchairs|Armchairs|armchair armchairRed lounge wingChair
sofas|Sofas|sofa sofa2 sofaCorner sofaGrey
ottoman|Ottoman|pouf ottoman ottomanRound beanbag bayCushion
storage|Storage|bookshelf cubeShelf sideboard display shoeCabinet
lighting|Lighting|floorLamp arcLamp pendant tableLamp ceilingLight wallLamp
coffee|Coffee tables|coffeeTable coffeeRound coffeeNest sideTable
dining|Dining tables|diningTable diningRound diningLong
chairs|Chairs|diningChair chairCane chairModern stool
hanging|Hanging cabinets|wallCab60 wallCab90 hood
cabinets|Cabinets|base60 base120 counter cornerCab
sets|Sets|kitchenRow kitchenSmall counter
appliances|Appliances|stove fridge dishwasher oven ovenTower washer hob
kitchenware|Kitchenware|potSet cuttingBoard dishStack
small|Small appliances|toaster kettle microwave coffeeMachine
bar|Bar|barCart barCounter wineRack
islands|Islands|island islandL islandSmall
dbeds|Double beds|doubleBed kingBed queenBed
sbeds|Single beds|singleBed daybed
dressers|Dressers|dresser dresser3 vanity
stands|Stands|nightstand nightstand2 floatingStand
mirrors|Mirrors|mirrorFloor mirrorRound mirrorDress mirrorCab
wardrobes|Wardrobe|wardrobe wardrobe2 wardrobeSmall
kidbeds|Children's beds|kidBed houseBed
bunks|Bunk beds|bunk bunkHouse
toys|Toys|toyBunny toyBox toyBlocks playMat
kidstorage|Kids storage|kidShelf kidCabinet kidDesk
babybeds|Baby beds|crib cradle
toilets|Toilets|toilet toiletWall bidet
basins|Wash-basins|sink basinVanity basinDouble basinRound
baths|Baths|bathtub bathFree bathCorner
showers|Showers|shower showerLong showerCorner
bathcabs|Cabinets|bathCab mirrorCab
bathshelves|Shelvings|bathShelf bathLadder
bathacc|Accessories|soap towelRack bathMat laundryBasket tpHolder
dtables|Tables|diningTable diningRound diningLong
dchairs|Chairs|diningChair chairCane chairModern
barstools|Bar chairs|barStool barStoolBack
hangers|Hangers|coatRack wallHooks
closets|Closets and wardrobes|hallCloset wardrobe wardrobeSmall
shoes|Shoe storage|shoeRack shoeBench shoeCabinet
shelves|Shelves|wallShelf bookshelf consoleTable
desks|Desks|desk deskL deskStanding
ochairs|Office chairs|officeChair chairMesh chairExec
osets|Office sets|officeSet meetingTable filingCab
gym|Gym|exBike treadmill weightBench
casino|Casino|casinoTable slot
salon|Beauty salon|salonChair salonWash reception
decor|Decor|books stackBooks baskets candles mossWall painting wallArt sculpture storageBox vase wallPlates lantern planterBox pampas roses slippers cushion throwBlanket basket mirrorFlower fruitBowl
sockets|Sockets, switches|socket switch
household|Household appliances|washer dryer robotVac fridge waterHeater airPurifier
kappl|Kitchen appliances|fridge stove dishwasher oven ovenTower microwave hood
equipment|Equipment|printer computer laptop
av|Audio, video and TV|tv tvStand speaker soundbar
climate|Climate|ac floorAC airPurifier radiator fan humidifier waterHeater
curtains|Curtains, blinds|curtain blinds
rugs|Rugs|rug rugRound runner rugLarge
plants|Plants|plant plantBig cactus fern hangingPlant bonsai
people|People|man woman child
music|Musical instruments|piano grandPiano drums
sport|Sport|yogaMat dumbbells pingPong punchBag exBike
holidays|Holidays|xmasTree gifts wreath pumpkin
pets|Pets|dogBed catTree dog cat aquarium
trees|Trees and bushes|tree treeSmall frangipani palm pine bush hedge
vehicles|Cars and bikes|sedan hatchback mpv suv sportsCar pickup vanCar motorcycle scooter bicycle
paths|Paths and lawns|pavingPath lawn grassStrip pavingArea carPorch gravelPath steppingStones
garden|Garden furniture|bench sunLounger gardenTable gardenChair parasol bbq firepit
water|Pools and water|pool poolSmall jacuzzi pond fountain
stairs|Stairs|stairsStraight stairsWide stairsL stairsSpiral
arches|Arches|arch archWide
partitions|Partitions|partition partitionGlass
columns|Columns|column columnSq
terraces|Terraces|terrace terraceBig
fences|Fences and gates|fence fenceWood gate
`,Ln={};for(let i of zp.trim().split(`
`)){let[e,t,n]=i.split("|");Ln[e]={key:e,label:t,items:n.split(" ")}}var Wi=(i,e,t)=>Ln[i]={key:i,label:e,items:[...new Set(t.flatMap(n=>Ln[n].items))]};Wi("beds","Beds",["dbeds","sbeds","kidbeds","bunks"]);Wi("tablechairs","Tables, chairs",["coffee","dining","chairs"]);Wi("officef","Office furniture",["desks","ochairs","osets"]);Wi("kidsf","Children's furniture",["kidbeds","bunks","kidstorage","babybeds"]);Wi("kitchenf","Kitchen",["cabinets","sets","islands","hanging"]);Wi("bathf","Bathroom",["toilets","basins","baths","showers"]);Wi("publicf","Furniture for public spaces",["gym","casino","salon"]);var Ps=[{key:"living",label:"Living room",pic:"sofa",cats:["armchairs","sofas","ottoman","storage","lighting","coffee","dining","chairs"]},{key:"kitchen",label:"Kitchen",pic:"counter",cats:["hanging","cabinets","sets","appliances","kitchenware","small","bar","islands"]},{key:"bedroom",label:"Bedroom",pic:"doubleBed",cats:["dbeds","sbeds","dressers","stands","lighting","mirrors","wardrobes"]},{key:"kids",label:"Kids room",pic:"bunk",cats:["kidbeds","bunks","toys","kidstorage","babybeds"]},{key:"bathroom",label:"Bathroom",pic:"bathtub",cats:["toilets","basins","baths","showers","bathcabs","bathshelves","bathacc"]},{key:"dining",label:"Dining room",pic:"diningTable",cats:["dtables","dchairs","bar","barstools"]},{key:"hallway",label:"Hallway",pic:"coatRack",cats:["hangers","closets","dressers","shoes","shelves"]},{key:"office",label:"Office",pic:"desk",cats:["desks","ochairs","osets"]},{key:"public",label:"Public space",pic:"exBike",cats:["gym","casino","salon"]},{key:"decorRoom",label:"Decor",pic:"vase",cat:"decor"}],$h=[{label:"Furniture",cats:["armchairs","sofas","ottoman","beds","storage","tablechairs","officef","kidsf","kitchenf","bathf","publicf"]},{label:"Electrical appliances",cats:["lighting","sockets","household","kappl","equipment","av","climate"]},{label:"Misc",cats:["decor","curtains","rugs","kitchenware","plants","people","music","sport","holidays","pets"]}],Wh=["water","paths","vehicles","trees","plants","garden","terraces","fences","pets"],Xh=[{key:"doors",label:"Doors",pic:"assets/icon-door.png"},{key:"windows",label:"Windows",pic:"assets/icon-window.png"},{key:"stairs",label:"Stairs",cat:"stairs",pic:"stairsStraight"},{key:"arches",label:"Arches",cat:"arches",pic:"arch"},{key:"partitions",label:"Partitions",cat:"partitions",pic:"partition"},{key:"columns",label:"Columns",cat:"columns",pic:"column"},{key:"terraces",label:"Terraces",cat:"terraces",pic:"terrace"},{key:"fences",label:"Fences and gates",cat:"fences",pic:"fence"}],Yh=[["Single door",90],["Narrow door",80],["Double door",160],["Sliding door",180],["Garage door",240]],qh=[["Small window",80],["Standard window",140],["Wide window",200],["Panoramic window",300]],fa=["fabric","wood","white","metal","plant","rug","dark","red","yellow","green","blue","pink","beige","gray","orange"],fl=i=>{let e=i.trim().toLowerCase();return e?Zn.filter(t=>t.label.toLowerCase().includes(e)||t.kind.toLowerCase().includes(e)).map(t=>t.kind):[]},Zh="floorly:myitems",pl=()=>Zn.filter(i=>i.kind.startsWith("my_"));function Kh({label:i,w:e,d:t,h:n,shape:s,tone:r}){let o={kind:"my_"+Date.now().toString(36),label:i||"My item",w:e,d:t,h:n,shape:s,tone:r,place:"free"};return Zn.push(o),xt[o.kind]=o,jh(),o}function Jh(i){let e=Zn.findIndex(t=>t.kind===i);e>=0&&Zn.splice(e,1),jh()}function jh(){try{localStorage.setItem(Zh,JSON.stringify(pl()))}catch{}}try{for(let i of JSON.parse(localStorage.getItem(Zh)||"[]"))xt[i.kind]||(Zn.push(i),xt[i.kind]=i)}catch{}var Qh=0,mt=(i,e,t,n,s,r)=>({name:i,x:e,y:t,w:n,h:s,floor:r}),bt=(i,e,t=0,n=90)=>({id:`t${Qh++}`,type:"door",x:i,y:e,w:n,rot:t}),nn=(i,e,t=0,n=140)=>({id:`t${Qh++}`,type:"window",x:i,y:e,w:n,rot:t}),Er=[{id:"studio",name:"Studio Apartment",category:"Apartment",description:"Open living and sleeping area with a compact kitchen.",plan:Gi([mt("Living & Bed",0,0,450,500,"wood"),mt("Kitchen",450,0,200,300,"tile"),mt("Bathroom",450,300,200,200,"tile")],[bt(120,500),bt(450,400,90,80),bt(450,150,90,90),nn(225,0,0,180),nn(550,0,0,100)])},{id:"one-bed",name:"One-Bedroom Flat",category:"Apartment",description:"Separate bedroom, walk-in closet and a bright living room.",plan:Gi([mt("Living Room",0,0,550,450,"wood"),mt("Kitchen",0,450,300,250,"tile"),mt("Hallway",300,450,250,250,"stone"),mt("Bedroom",550,0,450,400,"carpet"),mt("Bathroom",550,400,250,300,"tile"),mt("Closet",800,400,200,300,"wood")],[bt(425,700),bt(150,450,0,90),bt(425,450,0,90),bt(550,300,90),bt(550,550,90,80),bt(900,400,0,80),nn(275,0,0,200),nn(775,0,0,180),nn(0,225,90,160)])},{id:"family",name:"Family House",category:"House",description:"Two bedrooms, a big kitchen and an open living space.",plan:Gi([mt("Living Room",0,0,600,500,"wood"),mt("Kitchen & Dining",600,0,400,500,"tile"),mt("Bedroom",0,500,400,400,"carpet"),mt("Bathroom",400,500,200,250,"tile"),mt("Hall",400,750,200,150,"stone"),mt("Kids Room",600,500,400,400,"carpet"),mt("Terrace",0,-250,1e3,250,"deck")],[bt(500,900),bt(300,0,0,160),bt(600,250,90,120),bt(400,820,90),bt(600,820,90),bt(500,750,0,80),nn(1e3,250,90,200),nn(200,900,0,160),nn(800,900,0,160),nn(0,250,90,180)])},{id:"loft",name:"Open Loft",category:"Apartment",description:"One large open-plan space with a tucked-away bedroom.",plan:Gi([mt("Loft",0,0,800,600,"wood"),mt("Bathroom",800,0,300,250,"tile"),mt("Bedroom",800,250,300,350,"carpet")],[bt(150,600),bt(800,120,90,80),bt(800,420,90),nn(200,0,0,220),nn(560,0,0,220),nn(1100,420,90,160)],[{id:"tw1",x1:300,y1:600,x2:300,y2:380}])},{id:"cabin",name:"Tiny Cabin",category:"House",description:"A cosy cabin with a storage nook and a front deck.",plan:Gi([mt("Main Room",0,0,350,400,"wood"),mt("Shower",350,0,150,200,"tile"),mt("Storage",350,200,150,200,"stone"),mt("Deck",0,400,500,160,"deck")],[bt(175,400),bt(350,100,90,70),bt(350,300,90,70),nn(175,0,0,160)])},{id:"office",name:"Home Office",category:"Office",description:"Work area, a small meeting room and a WC.",plan:Gi([mt("Workspace",0,0,450,500,"carpet"),mt("Meeting Room",450,0,250,300,"wood"),mt("WC",450,300,250,200,"tile")],[bt(200,500),bt(450,150,90),bt(450,400,90,80),nn(225,0,0,220),nn(700,150,90,140)])}],ed=["All","Apartment","House","Office"];var Hp={undo:'<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>',redo:'<path d="m15 14 5-5-5-5"/><path d="M20 9H10a6 6 0 0 0 0 12h3"/>',check:'<path d="M20 6 9 17l-5-5"/>',filePlus:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M12 18v-6M9 15h6"/>',template:'<rect x="3" y="3" width="18" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',rotateCw:'<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',rotateCcw:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',copy:'<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/>',trash:'<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6"/>',flip:'<path d="M8 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3M16 3h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-3M12 20v2M12 14v2M12 8v2M12 2v2"/>',plus:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>',maximize:'<path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/>',arrowLeft:'<path d="m12 19-7-7 7-7M19 12H5"/>',arrowRight:'<path d="M5 12h14m-7-7 7 7-7 7"/>',box:'<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>',pointer:'<path d="m4 4 7 17 2.5-7.5L21 11z"/>',chevronRight:'<path d="m9 18 6-6-6-6"/>',squareDashed:'<path d="M5 3a2 2 0 0 0-2 2M19 3a2 2 0 0 1 2 2M21 19a2 2 0 0 1-2 2M5 21a2 2 0 0 1-2-2M9 3h1M9 21h1M14 3h1M14 21h1M3 9v1M21 9v1M3 14v1M21 14v1"/>',home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',key:'<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9m-3 3 3 3"/>',palette:'<circle cx="12" cy="12" r="9"/><circle cx="8" cy="10" r="1"/><circle cx="12" cy="7" r="1"/><circle cx="16" cy="10" r="1"/>',grad:'<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>',building:'<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"/>',store:'<path d="M4 9 5 4h14l1 5M4 9v11h16V9M4 9a3 3 0 0 0 5 0 3 3 0 0 0 6 0 3 3 0 0 0 5 0M10 20v-6h4v6"/>',pen:'<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',ruler:'<rect x="2" y="9" width="20" height="6" rx="1"/><path d="M6 9v3M10 9v2M14 9v3M18 9v2"/>',sofa:'<path d="M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3"/><path d="M3 13a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3z"/><path d="M5 18v2M19 18v2"/>',tree:'<path d="M12 22v-6"/><path d="M7 16a4 4 0 0 1-1-7 5 5 0 0 1 9-2 4.5 4.5 0 0 1 3 8 4 4 0 0 1-3 1z"/>',sparkle:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>',door:'<path d="M14 21V4l-9 2v13M14 21h6M14 12h1M3 21h11"/>'},gt=(i,e=16,t="")=>`<svg class="ic ${t}" width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Hp[i]||""}</svg>`;var ds={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},us={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Vp=0,td=1,Gp=2;var ku=1,Kr=2,ii=3,Ri=0,cn=1,wt=2;var Si=0,Js=1,nd=2,id=3,sd=4,$p=5,Ji=100,Wp=101,Xp=102,rd=103,ad=104,Yp=200,qp=201,Zp=202,Kp=203,Kl=204,Jl=205,Jp=206,jp=207,Qp=208,em=209,tm=210,nm=211,im=212,sm=213,rm=214,am=0,om=1,lm=2,$a=3,cm=4,hm=5,dm=6,um=7,Uu=0,fm=1,pm=2,Ei=0,mm=1,gm=2,xm=3,Jr=4,ym=5,vm=6;var Nu=300,tr=301,nr=302,jl=303,Ql=304,Ro=306,Ur=1e3,Nn=1001,ec=1002,an=1003,od=1004;var ml=1005;var yn=1006,_m=1007;var Nr=1008;var Ti=1009,bm=1010,Mm=1011,Oc=1012,Ou=1013,Mi=1014,wi=1015,Or=1016,Fu=1017,Bu=1018,es=1020,wm=1021,On=1023,Sm=1024,Em=1025,ts=1026,ir=1027,Tm=1028,zu=1029,Am=1030,Hu=1031,Vu=1033,gl=33776,xl=33777,yl=33778,vl=33779,ld=35840,cd=35841,hd=35842,dd=35843,Gu=36196,ud=37492,fd=37496,pd=37808,md=37809,gd=37810,xd=37811,yd=37812,vd=37813,_d=37814,bd=37815,Md=37816,wd=37817,Sd=37818,Ed=37819,Td=37820,Ad=37821,_l=36492,Rd=36494,Cd=36495,Rm=36283,Pd=36284,Ld=36285,Id=36286;var Wa=2300,Xa=2301,bl=2302,Dd=2400,kd=2401,Ud=2402;var $u=3e3,ns=3001,Cm=3200,Pm=3201,Wu=0,Lm=1,vn="",Et="srgb",ri="srgb-linear",Fc="display-p3",Co="display-p3-linear",Ya="linear",yt="srgb",qa="rec709",Za="p3";var Ls=7680;var Nd=519,Im=512,Dm=513,km=514,Xu=515,Um=516,Nm=517,Om=518,Fm=519,Od=35044;var Fd="300 es",tc=1035,si=2e3,Ka=2001,Gn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bd=1234567,js=Math.PI/180,Fr=180/Math.PI;function fs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kt[i&255]+Kt[i>>8&255]+Kt[i>>16&255]+Kt[i>>24&255]+"-"+Kt[e&255]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[t&63|128]+Kt[t>>8&255]+"-"+Kt[t>>16&255]+Kt[t>>24&255]+Kt[n&255]+Kt[n>>8&255]+Kt[n>>16&255]+Kt[n>>24&255]).toLowerCase()}function Dt(i,e,t){return Math.max(e,Math.min(t,i))}function Bc(i,e){return(i%e+e)%e}function Bm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function zm(i,e,t){return i!==e?(t-i)/(e-i):0}function Pr(i,e,t){return(1-t)*i+t*e}function Hm(i,e,t,n){return Pr(i,e,1-Math.exp(-t*n))}function Vm(i,e=1){return e-Math.abs(Bc(i,e*2)-e)}function Gm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function $m(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Wm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Xm(i,e){return i+Math.random()*(e-i)}function Ym(i){return i*(.5-Math.random())}function qm(i){i!==void 0&&(Bd=i);let e=Bd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Zm(i){return i*js}function Km(i){return i*Fr}function nc(i){return(i&i-1)===0&&i!==0}function Jm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ja(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function jm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),d=r((e-n)/2),u=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*d,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ys(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function sn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Yu={DEG2RAD:js,RAD2DEG:Fr,generateUUID:fs,clamp:Dt,euclideanModulo:Bc,mapLinear:Bm,inverseLerp:zm,lerp:Pr,damp:Hm,pingpong:Vm,smoothstep:Gm,smootherstep:$m,randInt:Wm,randFloat:Xm,randFloatSpread:Ym,seededRandom:qm,degToRad:Zm,radToDeg:Km,isPowerOfTwo:nc,ceilPowerOfTwo:Jm,floorPowerOfTwo:Ja,setQuaternionFromProperEuler:jm,normalize:sn,denormalize:Ys},he=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},et=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],y=s[0],m=s[3],p=s[6],b=s[1],x=s[4],_=s[7],E=s[2],R=s[5],w=s[8];return r[0]=o*y+a*b+l*E,r[3]=o*m+a*x+l*R,r[6]=o*p+a*_+l*w,r[1]=c*y+h*b+d*E,r[4]=c*m+h*x+d*R,r[7]=c*p+h*_+d*w,r[2]=u*y+f*b+g*E,r[5]=u*m+f*x+g*R,r[8]=u*p+f*_+g*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,g=t*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=d*y,e[1]=(s*c-h*n)*y,e[2]=(a*n-s*o)*y,e[3]=u*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=f*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ml.makeScale(e,t)),this}rotate(e){return this.premultiply(Ml.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ml.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ml=new et;function qu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ja(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Qm(){let i=ja("canvas");return i.style.display="block",i}var zd={};function Lr(i){i in zd||(zd[i]=!0,console.warn(i))}var Hd=new et().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Vd=new et().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),pa={[ri]:{transfer:Ya,primaries:qa,toReference:i=>i,fromReference:i=>i},[Et]:{transfer:yt,primaries:qa,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Co]:{transfer:Ya,primaries:Za,toReference:i=>i.applyMatrix3(Vd),fromReference:i=>i.applyMatrix3(Hd)},[Fc]:{transfer:yt,primaries:Za,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Vd),fromReference:i=>i.applyMatrix3(Hd).convertLinearToSRGB()}},e0=new Set([ri,Co]),ut={enabled:!0,_workingColorSpace:ri,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!e0.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=pa[e].toReference,s=pa[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return pa[i].primaries},getTransfer:function(i){return i===vn?Ya:pa[i].transfer}};function Qs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function wl(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Is,Qa=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Is===void 0&&(Is=ja("canvas")),Is.width=e.width,Is.height=e.height;let n=Is.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Is}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ja("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Qs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Qs(t[n]/255)*255):t[n]=Qs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},t0=0,eo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=fs(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Sl(s[o].image)):r.push(Sl(s[o]))}else r=Sl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Sl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var n0=0,bn=class i extends Gn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Nn,s=Nn,r=yn,o=Nr,a=On,l=Ti,c=i.DEFAULT_ANISOTROPY,h=vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=fs(),this.name="",this.source=new eo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Lr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===ns?Et:vn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Nu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ur:e.x=e.x-Math.floor(e.x);break;case Nn:e.x=e.x<0?0:1;break;case ec:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ur:e.y=e.y-Math.floor(e.y);break;case Nn:e.y=e.y<0?0:1;break;case ec:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Lr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Et?ns:$u}set encoding(e){Lr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===ns?Et:vn}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=Nu;bn.DEFAULT_ANISOTROPY=1;var $t=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,_=(f+1)/2,E=(p+1)/2,R=(h+u)/4,w=(d+y)/4,D=(g+m)/4;return x>_&&x>E?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=R/n,r=w/n):_>E?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=R/s,r=D/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=w/r,s=D/r),this.set(n,s,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(d-y)/b,this.z=(u-h)/b,this.w=Math.acos((c+f+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ic=class extends Gn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new $t(0,0,e,t),this.scissorTest=!1,this.viewport=new $t(0,0,e,t);let s={width:e,height:t,depth:1};n.encoding!==void 0&&(Lr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===ns?Et:vn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new bn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new eo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ai=class extends ic{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},to=class extends bn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sc=class extends bn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],f=r[o+1],g=r[o+2],y=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(a===1){e[t+0]=u,e[t+1]=f,e[t+2]=g,e[t+3]=y;return}if(d!==y||l!==u||c!==f||h!==g){let m=1-a,p=l*u+c*f+h*g+d*y,b=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let E=Math.sqrt(x),R=Math.atan2(E,p*b);m=Math.sin(m*R)/E,a=Math.sin(a*R)/E}let _=a*b;if(l=l*m+u*_,c=c*m+f*_,h=h*m+g*_,d=d*m+y*_,m===1-a){let E=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=E,c*=E,h*=E,d*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*d+l*f-c*u,e[t+1]=l*g+h*u+c*d-a*f,e[t+2]=c*g+h*f+a*u-l*d,e[t+3]=h*g-a*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),n*Math.sin(r),n*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return El.copy(this).projectOnVector(e),this.sub(El)}reflect(e){return this.sub(El.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},El=new I,Gd=new Fn,oi=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(In.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(In.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=In.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,In):In.fromBufferAttribute(r,o),In.applyMatrix4(e.matrixWorld),this.expandByPoint(In);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ma.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ma.copy(n.boundingBox)),ma.applyMatrix4(e.matrixWorld),this.union(ma)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,In),In.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Tr),ga.subVectors(this.max,Tr),Ds.subVectors(e.a,Tr),ks.subVectors(e.b,Tr),Us.subVectors(e.c,Tr),xi.subVectors(ks,Ds),yi.subVectors(Us,ks),Xi.subVectors(Ds,Us);let t=[0,-xi.z,xi.y,0,-yi.z,yi.y,0,-Xi.z,Xi.y,xi.z,0,-xi.x,yi.z,0,-yi.x,Xi.z,0,-Xi.x,-xi.y,xi.x,0,-yi.y,yi.x,0,-Xi.y,Xi.x,0];return!Tl(t,Ds,ks,Us,ga)||(t=[1,0,0,0,1,0,0,0,1],!Tl(t,Ds,ks,Us,ga))?!1:(xa.crossVectors(xi,yi),t=[xa.x,xa.y,xa.z],Tl(t,Ds,ks,Us,ga))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,In).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(In).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(jn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},jn=[new I,new I,new I,new I,new I,new I,new I,new I],In=new I,ma=new oi,Ds=new I,ks=new I,Us=new I,xi=new I,yi=new I,Xi=new I,Tr=new I,ga=new I,xa=new I,Yi=new I;function Tl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Yi.fromArray(i,r);let a=s.x*Math.abs(Yi.x)+s.y*Math.abs(Yi.y)+s.z*Math.abs(Yi.z),l=e.dot(Yi),c=t.dot(Yi),h=n.dot(Yi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var i0=new oi,Ar=new I,Al=new I,sr=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):i0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ar.subVectors(e,this.center);let t=Ar.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ar,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Al.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ar.copy(e.center).add(Al)),this.expandByPoint(Ar.copy(e.center).sub(Al))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Qn=new I,Rl=new I,ya=new I,vi=new I,Cl=new I,va=new I,Pl=new I,rr=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qn.copy(this.origin).addScaledVector(this.direction,t),Qn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Rl.copy(e).add(t).multiplyScalar(.5),ya.copy(t).sub(e).normalize(),vi.copy(this.origin).sub(Rl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ya),a=vi.dot(this.direction),l=-vi.dot(ya),c=vi.lengthSq(),h=Math.abs(1-o*o),d,u,f,g;if(h>0)if(d=o*l-a,u=o*a-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let y=1/h;d*=y,u*=y,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Rl).addScaledVector(ya,u),f}intersectSphere(e,t){Qn.subVectors(e.center,this.origin);let n=Qn.dot(this.direction),s=Qn.dot(Qn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Qn)!==null}intersectTriangle(e,t,n,s,r){Cl.subVectors(t,e),va.subVectors(n,e),Pl.crossVectors(Cl,va);let o=this.direction.dot(Pl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;vi.subVectors(this.origin,e);let l=a*this.direction.dot(va.crossVectors(vi,va));if(l<0)return null;let c=a*this.direction.dot(Cl.cross(vi));if(c<0||l+c>o)return null;let h=-a*vi.dot(Pl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},kt=class i{constructor(e,t,n,s,r,o,a,l,c,h,d,u,f,g,y,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,d,u,f,g,y,m)}set(e,t,n,s,r,o,a,l,c,h,d,u,f,g,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ns.setFromMatrixColumn(e,0).length(),r=1/Ns.setFromMatrixColumn(e,1).length(),o=1/Ns.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=o*h,f=o*d,g=a*h,y=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=u-y*c,t[9]=-a*l,t[2]=y-u*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,g=c*h,y=c*d;t[0]=u+y*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=y+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,g=c*h,y=c*d;t[0]=u-y*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=y-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,f=o*d,g=a*h,y=a*d;t[0]=l*h,t[4]=g*c-f,t[8]=u*c+y,t[1]=l*d,t[5]=y*c+u,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,f=o*c,g=a*l,y=a*c;t[0]=l*h,t[4]=y-u*d,t[8]=g*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*d+g,t[10]=u-y*d}else if(e.order==="XZY"){let u=o*l,f=o*c,g=a*l,y=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+y,t[5]=o*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*h,t[10]=y*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(s0,e,r0)}lookAt(e,t,n){let s=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),_i.crossVectors(n,un),_i.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),_i.crossVectors(n,un)),_i.normalize(),_a.crossVectors(un,_i),s[0]=_i.x,s[4]=_a.x,s[8]=un.x,s[1]=_i.y,s[5]=_a.y,s[9]=un.y,s[2]=_i.z,s[6]=_a.z,s[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],y=n[6],m=n[10],p=n[14],b=n[3],x=n[7],_=n[11],E=n[15],R=s[0],w=s[4],D=s[8],M=s[12],T=s[1],N=s[5],W=s[9],K=s[13],k=s[2],B=s[6],X=s[10],ee=s[14],Q=s[3],j=s[7],ie=s[11],ae=s[15];return r[0]=o*R+a*T+l*k+c*Q,r[4]=o*w+a*N+l*B+c*j,r[8]=o*D+a*W+l*X+c*ie,r[12]=o*M+a*K+l*ee+c*ae,r[1]=h*R+d*T+u*k+f*Q,r[5]=h*w+d*N+u*B+f*j,r[9]=h*D+d*W+u*X+f*ie,r[13]=h*M+d*K+u*ee+f*ae,r[2]=g*R+y*T+m*k+p*Q,r[6]=g*w+y*N+m*B+p*j,r[10]=g*D+y*W+m*X+p*ie,r[14]=g*M+y*K+m*ee+p*ae,r[3]=b*R+x*T+_*k+E*Q,r[7]=b*w+x*N+_*B+E*j,r[11]=b*D+x*W+_*X+E*ie,r[15]=b*M+x*K+_*ee+E*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],y=e[7],m=e[11],p=e[15];return g*(+r*l*d-s*c*d-r*a*u+n*c*u+s*a*f-n*l*f)+y*(+t*l*f-t*c*u+r*o*u-s*o*f+s*c*h-r*l*h)+m*(+t*c*d-t*a*f-r*o*d+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-t*l*d+t*a*u+s*o*d-n*o*u+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],y=e[13],m=e[14],p=e[15],b=d*m*c-y*u*c+y*l*f-a*m*f-d*l*p+a*u*p,x=g*u*c-h*m*c-g*l*f+o*m*f+h*l*p-o*u*p,_=h*y*c-g*d*c+g*a*f-o*y*f-h*a*p+o*d*p,E=g*d*l-h*y*l-g*a*u+o*y*u+h*a*m-o*d*m,R=t*b+n*x+s*_+r*E;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/R;return e[0]=b*w,e[1]=(y*u*r-d*m*r-y*s*f+n*m*f+d*s*p-n*u*p)*w,e[2]=(a*m*r-y*l*r+y*s*c-n*m*c-a*s*p+n*l*p)*w,e[3]=(d*l*r-a*u*r-d*s*c+n*u*c+a*s*f-n*l*f)*w,e[4]=x*w,e[5]=(h*m*r-g*u*r+g*s*f-t*m*f-h*s*p+t*u*p)*w,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*w,e[7]=(o*u*r-h*l*r+h*s*c-t*u*c-o*s*f+t*l*f)*w,e[8]=_*w,e[9]=(g*d*r-h*y*r-g*n*f+t*y*f+h*n*p-t*d*p)*w,e[10]=(o*y*r-g*a*r+g*n*c-t*y*c-o*n*p+t*a*p)*w,e[11]=(h*a*r-o*d*r-h*n*c+t*d*c+o*n*f-t*a*f)*w,e[12]=E*w,e[13]=(h*y*s-g*d*s+g*n*u-t*y*u-h*n*m+t*d*m)*w,e[14]=(g*a*s-o*y*s-g*n*l+t*y*l+o*n*m-t*a*m)*w,e[15]=(o*d*s-h*a*s+h*n*l-t*d*l-o*n*u+t*a*u)*w,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,g=r*d,y=o*h,m=o*d,p=a*d,b=l*c,x=l*h,_=l*d,E=n.x,R=n.y,w=n.z;return s[0]=(1-(y+p))*E,s[1]=(f+_)*E,s[2]=(g-x)*E,s[3]=0,s[4]=(f-_)*R,s[5]=(1-(u+p))*R,s[6]=(m+b)*R,s[7]=0,s[8]=(g+x)*w,s[9]=(m-b)*w,s[10]=(1-(u+y))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ns.set(s[0],s[1],s[2]).length(),o=Ns.set(s[4],s[5],s[6]).length(),a=Ns.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Dn.copy(this);let c=1/r,h=1/o,d=1/a;return Dn.elements[0]*=c,Dn.elements[1]*=c,Dn.elements[2]*=c,Dn.elements[4]*=h,Dn.elements[5]*=h,Dn.elements[6]*=h,Dn.elements[8]*=d,Dn.elements[9]*=d,Dn.elements[10]*=d,t.setFromRotationMatrix(Dn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=si){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),u=(n+s)/(n-s),f,g;if(a===si)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ka)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=si){let l=this.elements,c=1/(t-e),h=1/(n-s),d=1/(o-r),u=(t+e)*c,f=(n+s)*h,g,y;if(a===si)g=(o+r)*d,y=-2*d;else if(a===Ka)g=r*d,y=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ns=new I,Dn=new kt,s0=new I(0,0,0),r0=new I(1,1,1),_i=new I,_a=new I,un=new I,$d=new kt,Wd=new Fn,no=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Dt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return $d.makeRotationFromQuaternion(e),this.setFromRotationMatrix($d,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wd.setFromEuler(this),this.setFromQuaternion(Wd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};no.DEFAULT_ORDER="XYZ";var io=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},a0=0,Xd=new I,Os=new Fn,ei=new kt,ba=new I,Rr=new I,o0=new I,l0=new Fn,Yd=new I(1,0,0),qd=new I(0,1,0),Zd=new I(0,0,1),c0={type:"added"},h0={type:"removed"},jt=class i extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new no,n=new Fn,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new kt},normalMatrix:{value:new et}}),this.matrix=new kt,this.matrixWorld=new kt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new io,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Os.setFromAxisAngle(e,t),this.quaternion.multiply(Os),this}rotateOnWorldAxis(e,t){return Os.setFromAxisAngle(e,t),this.quaternion.premultiply(Os),this}rotateX(e){return this.rotateOnAxis(Yd,e)}rotateY(e){return this.rotateOnAxis(qd,e)}rotateZ(e){return this.rotateOnAxis(Zd,e)}translateOnAxis(e,t){return Xd.copy(e).applyQuaternion(this.quaternion),this.position.add(Xd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Yd,e)}translateY(e){return this.translateOnAxis(qd,e)}translateZ(e){return this.translateOnAxis(Zd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ba.copy(e):ba.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(Rr,ba,this.up):ei.lookAt(ba,Rr,this.up),this.quaternion.setFromRotationMatrix(ei),s&&(ei.extractRotation(s.matrixWorld),Os.setFromRotationMatrix(ei),this.quaternion.premultiply(Os.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(c0)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(h0)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(ei),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,e,o0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,l0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};jt.DEFAULT_UP=new I(0,1,0);jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var kn=new I,ti=new I,Ll=new I,ni=new I,Fs=new I,Bs=new I,Kd=new I,Il=new I,Dl=new I,kl=new I,Ma=!1,Qi=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),kn.subVectors(e,t),s.cross(kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){kn.subVectors(s,t),ti.subVectors(n,t),Ll.subVectors(e,t);let o=kn.dot(kn),a=kn.dot(ti),l=kn.dot(Ll),c=ti.dot(ti),h=ti.dot(Ll),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getUV(e,t,n,s,r,o,a,l){return Ma===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ma=!0),this.getInterpolation(e,t,n,s,r,o,a,l)}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ni.x),l.addScaledVector(o,ni.y),l.addScaledVector(a,ni.z),l)}static isFrontFacing(e,t,n,s){return kn.subVectors(n,t),ti.subVectors(e,t),kn.cross(ti).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return kn.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),kn.cross(ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,s,r){return Ma===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ma=!0),i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Fs.subVectors(s,n),Bs.subVectors(r,n),Il.subVectors(e,n);let l=Fs.dot(Il),c=Bs.dot(Il);if(l<=0&&c<=0)return t.copy(n);Dl.subVectors(e,s);let h=Fs.dot(Dl),d=Bs.dot(Dl);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Fs,o);kl.subVectors(e,r);let f=Fs.dot(kl),g=Bs.dot(kl);if(g>=0&&f<=g)return t.copy(r);let y=f*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Bs,a);let m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return Kd.subVectors(r,s),a=(d-h)/(d-h+(f-g)),t.copy(s).addScaledVector(Kd,a);let p=1/(m+y+u);return o=y*p,a=u*p,t.copy(n).addScaledVector(Fs,o).addScaledVector(Bs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Zu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},wa={h:0,s:0,l:0};function Ul(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=ut.workingColorSpace){if(e=Bc(e,1),t=Dt(t,0,1),n=Dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ul(o,r,e+1/3),this.g=Ul(o,r,e),this.b=Ul(o,r,e-1/3)}return ut.toWorkingColorSpace(this,s),this}setStyle(e,t=Et){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Et){let n=Zu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qs(e.r),this.g=Qs(e.g),this.b=Qs(e.b),this}copyLinearToSRGB(e){return this.r=wl(e.r),this.g=wl(e.g),this.b=wl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Et){return ut.fromWorkingColorSpace(Jt.copy(this),e),Math.round(Dt(Jt.r*255,0,255))*65536+Math.round(Dt(Jt.g*255,0,255))*256+Math.round(Dt(Jt.b*255,0,255))}getHexString(e=Et){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.fromWorkingColorSpace(Jt.copy(this),t);let n=Jt.r,s=Jt.g,r=Jt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.fromWorkingColorSpace(Jt.copy(this),t),e.r=Jt.r,e.g=Jt.g,e.b=Jt.b,e}getStyle(e=Et){ut.fromWorkingColorSpace(Jt.copy(this),e);let t=Jt.r,n=Jt.g,s=Jt.b;return e!==Et?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(bi),this.setHSL(bi.h+e,bi.s+t,bi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(bi),e.getHSL(wa);let n=Pr(bi.h,wa.h,t),s=Pr(bi.s,wa.s,t),r=Pr(bi.l,wa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jt=new Be;Be.NAMES=Zu;var d0=0,li=class extends Gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=fs(),this.name="",this.type="Material",this.blending=Js,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kl,this.blendDst=Jl,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=$a,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ls,this.stencilZFail=Ls,this.stencilZPass=Ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Js&&(n.blending=this.blending),this.side!==Ri&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Kl&&(n.blendSrc=this.blendSrc),this.blendDst!==Jl&&(n.blendDst=this.blendDst),this.blendEquation!==Ji&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$a&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ls&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ls&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ls&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},so=class extends li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Uu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var It=new I,Sa=new he,_n=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Od,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=wi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.applyMatrix3(e),this.setXY(t,Sa.x,Sa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ys(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=sn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ys(t,this.array)),t}setX(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ys(t,this.array)),t}setY(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ys(t,this.array)),t}setZ(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ys(t,this.array)),t}setW(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=sn(t,this.array),n=sn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=sn(t,this.array),n=sn(n,this.array),s=sn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=sn(t,this.array),n=sn(n,this.array),s=sn(s,this.array),r=sn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Od&&(e.usage=this.usage),e}};var ro=class extends _n{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ao=class extends _n{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ke=class extends _n{constructor(e,t,n){super(new Float32Array(e),t,n)}};var u0=0,xn=new kt,Nl=new jt,zs=new I,fn=new oi,Cr=new oi,Gt=new I,Ut=class i extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=fs(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qu(e)?ao:ro)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return xn.makeRotationFromQuaternion(e),this.applyMatrix4(xn),this}rotateX(e){return xn.makeRotationX(e),this.applyMatrix4(xn),this}rotateY(e){return xn.makeRotationY(e),this.applyMatrix4(xn),this}rotateZ(e){return xn.makeRotationZ(e),this.applyMatrix4(xn),this}translate(e,t,n){return xn.makeTranslation(e,t,n),this.applyMatrix4(xn),this}scale(e,t,n){return xn.makeScale(e,t,n),this.applyMatrix4(xn),this}lookAt(e){return Nl.lookAt(e),Nl.updateMatrix(),this.applyMatrix4(Nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Ke(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Cr.setFromBufferAttribute(a),this.morphTargetsRelative?(Gt.addVectors(fn.min,Cr.min),fn.expandByPoint(Gt),Gt.addVectors(fn.max,Cr.max),fn.expandByPoint(Gt)):(fn.expandByPoint(Cr.min),fn.expandByPoint(Cr.max))}fn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Gt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Gt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Gt.fromBufferAttribute(a,c),l&&(zs.fromBufferAttribute(e,c),Gt.add(zs)),s=Math.max(s,n.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,s=t.position.array,r=t.normal.array,o=t.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _n(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let T=0;T<a;T++)c[T]=new I,h[T]=new I;let d=new I,u=new I,f=new I,g=new he,y=new he,m=new he,p=new I,b=new I;function x(T,N,W){d.fromArray(s,T*3),u.fromArray(s,N*3),f.fromArray(s,W*3),g.fromArray(o,T*2),y.fromArray(o,N*2),m.fromArray(o,W*2),u.sub(d),f.sub(d),y.sub(g),m.sub(g);let K=1/(y.x*m.y-m.x*y.y);isFinite(K)&&(p.copy(u).multiplyScalar(m.y).addScaledVector(f,-y.y).multiplyScalar(K),b.copy(f).multiplyScalar(y.x).addScaledVector(u,-m.x).multiplyScalar(K),c[T].add(p),c[N].add(p),c[W].add(p),h[T].add(b),h[N].add(b),h[W].add(b))}let _=this.groups;_.length===0&&(_=[{start:0,count:n.length}]);for(let T=0,N=_.length;T<N;++T){let W=_[T],K=W.start,k=W.count;for(let B=K,X=K+k;B<X;B+=3)x(n[B+0],n[B+1],n[B+2])}let E=new I,R=new I,w=new I,D=new I;function M(T){w.fromArray(r,T*3),D.copy(w);let N=c[T];E.copy(N),E.sub(w.multiplyScalar(w.dot(N))).normalize(),R.crossVectors(D,N);let K=R.dot(h[T])<0?-1:1;l[T*4]=E.x,l[T*4+1]=E.y,l[T*4+2]=E.z,l[T*4+3]=K}for(let T=0,N=_.length;T<N;++T){let W=_[T],K=W.start,k=W.count;for(let B=K,X=K+k;B<X;B+=3)M(n[B+0]),M(n[B+1]),M(n[B+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _n(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new I,r=new I,o=new I,a=new I,l=new I,c=new I,h=new I,d=new I;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),y=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Gt.fromBufferAttribute(e,t),Gt.normalize(),e.setXYZ(t,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?f=l[y]*a.data.stride+a.offset:f=l[y]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new _n(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jd=new kt,qi=new rr,Ea=new sr,jd=new I,Hs=new I,Vs=new I,Gs=new I,Ol=new I,Ta=new I,Aa=new he,Ra=new he,Ca=new he,Qd=new I,eu=new I,tu=new I,Pa=new I,La=new I,lt=class extends jt{constructor(e=new Ut,t=new so){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ta.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(Ol.fromBufferAttribute(d,e),o?Ta.addScaledVector(Ol,h):Ta.addScaledVector(Ol.sub(t),h))}t.add(Ta)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(r),qi.copy(e.ray).recast(e.near),!(Ea.containsPoint(qi.origin)===!1&&(qi.intersectSphere(Ea,jd)===null||qi.origin.distanceToSquared(jd)>(e.far-e.near)**2))&&(Jd.copy(r).invert(),qi.copy(e.ray).applyMatrix4(Jd),!(n.boundingBox!==null&&qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,qi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=u.length;g<y;g++){let m=u[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),x=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=b,E=x;_<E;_+=3){let R=a.getX(_),w=a.getX(_+1),D=a.getX(_+2);s=Ia(this,p,e,n,c,h,d,R,w,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let b=a.getX(m),x=a.getX(m+1),_=a.getX(m+2);s=Ia(this,o,e,n,c,h,d,b,x,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=u.length;g<y;g++){let m=u[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=b,E=x;_<E;_+=3){let R=_,w=_+1,D=_+2;s=Ia(this,p,e,n,c,h,d,R,w,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let b=m,x=m+1,_=m+2;s=Ia(this,o,e,n,c,h,d,b,x,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function f0(i,e,t,n,s,r,o,a){let l;if(e.side===cn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Ri,a),l===null)return null;La.copy(a),La.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(La);return c<t.near||c>t.far?null:{distance:c,point:La.clone(),object:i}}function Ia(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Hs),i.getVertexPosition(l,Vs),i.getVertexPosition(c,Gs);let h=f0(i,e,t,n,Hs,Vs,Gs,Pa);if(h){s&&(Aa.fromBufferAttribute(s,a),Ra.fromBufferAttribute(s,l),Ca.fromBufferAttribute(s,c),h.uv=Qi.getInterpolation(Pa,Hs,Vs,Gs,Aa,Ra,Ca,new he)),r&&(Aa.fromBufferAttribute(r,a),Ra.fromBufferAttribute(r,l),Ca.fromBufferAttribute(r,c),h.uv1=Qi.getInterpolation(Pa,Hs,Vs,Gs,Aa,Ra,Ca,new he),h.uv2=h.uv1),o&&(Qd.fromBufferAttribute(o,a),eu.fromBufferAttribute(o,l),tu.fromBufferAttribute(o,c),h.normal=Qi.getInterpolation(Pa,Hs,Vs,Gs,Qd,eu,tu,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new I,materialIndex:0};Qi.getNormal(Hs,Vs,Gs,d.normal),h.face=d}return h}var pn=class i extends Ut{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(d,2));function g(y,m,p,b,x,_,E,R,w,D,M){let T=_/w,N=E/D,W=_/2,K=E/2,k=R/2,B=w+1,X=D+1,ee=0,Q=0,j=new I;for(let ie=0;ie<X;ie++){let ae=ie*N-K;for(let Me=0;Me<B;Me++){let Z=Me*T-W;j[y]=Z*b,j[m]=ae*x,j[p]=k,c.push(j.x,j.y,j.z),j[y]=0,j[m]=0,j[p]=R>0?1:-1,h.push(j.x,j.y,j.z),d.push(Me/w),d.push(1-ie/D),ee+=1}}for(let ie=0;ie<D;ie++)for(let ae=0;ae<w;ae++){let Me=u+ae+B*ie,Z=u+ae+B*(ie+1),re=u+(ae+1)+B*(ie+1),Te=u+(ae+1)+B*ie;l.push(Me,Z,Te),l.push(Z,re,Te),Q+=6}a.addGroup(f,Q,M),f+=Q,u+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ar(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function rn(i){let e={};for(let t=0;t<i.length;t++){let n=ar(i[t]);for(let s in n)e[s]=n[s]}return e}function p0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ku(i){return i.getRenderTarget()===null?i.outputColorSpace:ut.workingColorSpace}var m0={clone:ar,merge:rn},g0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,x0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ci=class extends li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=g0,this.fragmentShader=x0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ar(e.uniforms),this.uniformsGroups=p0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},oo=class extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new kt,this.projectionMatrix=new kt,this.projectionMatrixInverse=new kt,this.coordinateSystem=si}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Xt=class extends oo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Fr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(js*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fr*2*Math.atan(Math.tan(js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(js*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},$s=-90,Ws=1,rc=class extends jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xt($s,Ws,e,t);s.layers=this.layers,this.add(s);let r=new Xt($s,Ws,e,t);r.layers=this.layers,this.add(r);let o=new Xt($s,Ws,e,t);o.layers=this.layers,this.add(o);let a=new Xt($s,Ws,e,t);a.layers=this.layers,this.add(a);let l=new Xt($s,Ws,e,t);l.layers=this.layers,this.add(l);let c=new Xt($s,Ws,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ka)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},lo=class extends bn{constructor(e,t,n,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:tr,super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ac=class extends ai{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];t.encoding!==void 0&&(Lr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===ns?Et:vn),this.texture=new lo(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:yn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new pn(5,5,5),r=new ci({name:"CubemapFromEquirect",uniforms:ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:Si});r.uniforms.tEquirect.value=t;let o=new lt(s,r),a=t.minFilter;return t.minFilter===Nr&&(t.minFilter=yn),new rc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Fl=new I,y0=new I,v0=new et,Un=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Fl.subVectors(n,t).cross(y0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Fl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||v0.getNormalMatrix(e),s=this.coplanarPoint(Fl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zi=new sr,Da=new I,Br=class{constructor(e=new Un,t=new Un,n=new Un,s=new Un,r=new Un,o=new Un){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=si){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],f=s[8],g=s[9],y=s[10],m=s[11],p=s[12],b=s[13],x=s[14],_=s[15];if(n[0].setComponents(l-r,u-c,m-f,_-p).normalize(),n[1].setComponents(l+r,u+c,m+f,_+p).normalize(),n[2].setComponents(l+o,u+h,m+g,_+b).normalize(),n[3].setComponents(l-o,u-h,m-g,_-b).normalize(),n[4].setComponents(l-a,u-d,m-y,_-x).normalize(),t===si)n[5].setComponents(l+a,u+d,m+y,_+x).normalize();else if(t===Ka)n[5].setComponents(a,d,y,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(e){return Zi.center.set(0,0,0),Zi.radius=.7071067811865476,Zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Da.x=s.normal.x>0?e.max.x:e.min.x,Da.y=s.normal.y>0?e.max.y:e.min.y,Da.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Da)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ju(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function _0(i,e){let t=e.isWebGL2,n=new WeakMap;function s(c,h){let d=c.array,u=c.usage,f=d.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,d,u),c.onUploadCallback();let y;if(d instanceof Float32Array)y=i.FLOAT;else if(d instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)y=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else y=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)y=i.SHORT;else if(d instanceof Uint32Array)y=i.UNSIGNED_INT;else if(d instanceof Int32Array)y=i.INT;else if(d instanceof Int8Array)y=i.BYTE;else if(d instanceof Uint8Array)y=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)y=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:y,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:f}}function r(c,h,d){let u=h.array,f=h._updateRange,g=h.updateRanges;if(i.bindBuffer(d,c),f.count===-1&&g.length===0&&i.bufferSubData(d,0,u),g.length!==0){for(let y=0,m=g.length;y<m;y++){let p=g[y];t?i.bufferSubData(d,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count):i.bufferSubData(d,p.start*u.BYTES_PER_ELEMENT,u.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}f.count!==-1&&(t?i.bufferSubData(d,f.offset*u.BYTES_PER_ELEMENT,u,f.offset,f.count):i.bufferSubData(d,f.offset*u.BYTES_PER_ELEMENT,u.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let u=n.get(c);(!u||u.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let d=n.get(c);if(d===void 0)n.set(c,s(c,h));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,c,h),d.version=c.version}}return{get:o,remove:a,update:l}}var Ci=class i extends Ut{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=e/a,u=t/l,f=[],g=[],y=[],m=[];for(let p=0;p<h;p++){let b=p*u-o;for(let x=0;x<c;x++){let _=x*d-r;g.push(_,-b,0),y.push(0,0,1),m.push(x/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let x=b+c*p,_=b+c*(p+1),E=b+1+c*(p+1),R=b+1+c*p;f.push(x,_,R),f.push(_,E,R)}this.setIndex(f),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(y,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},b0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,M0=`#ifdef USE_ALPHAHASH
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
#endif`,w0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,S0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,E0=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,T0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,A0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,R0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,C0=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,P0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,L0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,I0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,D0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,k0=`#ifdef USE_IRIDESCENCE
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
#endif`,U0=`#ifdef USE_BUMPMAP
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
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,z0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,H0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,V0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,G0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,$0=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,W0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,X0=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Y0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,q0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Z0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,K0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,J0="gl_FragColor = linearToOutputTexel( gl_FragColor );",j0=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Q0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,eg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,tg=`#ifdef USE_ENVMAP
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
#endif`,ig=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,sg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ag=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,og=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,cg=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,hg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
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
#endif`,pg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,mg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gg=`varying vec3 vViewPosition;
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
material.specularStrength = specularStrength;`,yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,_g=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Mg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,wg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Eg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Ag=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Rg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lg=`#if defined( USE_POINTS_UV )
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
#endif`,Dg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kg=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ug=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Ng=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Og=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Fg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Bg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gg=`#ifdef USE_NORMALMAP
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
#endif`,Wg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Kg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ex=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,ix=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,sx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,rx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ax=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ox=`#ifdef USE_SKINNING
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
#endif`,lx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cx=`#ifdef USE_SKINNING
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
#endif`,hx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ux=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fx=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,px=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,mx=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_x=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bx=`uniform sampler2D t2D;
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
}`,Mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ex=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tx=`#include <common>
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
}`,Ax=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,Rx=`#define DISTANCE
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
}`,Cx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ix=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Dx=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,kx=`#include <common>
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
}`,Ux=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Nx=`#define LAMBERT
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
}`,Ox=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Fx=`#define MATCAP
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
}`,Bx=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,zx=`#define NORMAL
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
}`,Hx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Vx=`#define PHONG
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
}`,Gx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,$x=`#define STANDARD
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
}`,Wx=`#define STANDARD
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Xx=`#define TOON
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
}`,Yx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,qx=`uniform float size;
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
}`,Zx=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Kx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,Jx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,jx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,Qx=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Ye={alphahash_fragment:b0,alphahash_pars_fragment:M0,alphamap_fragment:w0,alphamap_pars_fragment:S0,alphatest_fragment:E0,alphatest_pars_fragment:T0,aomap_fragment:A0,aomap_pars_fragment:R0,batching_pars_vertex:C0,batching_vertex:P0,begin_vertex:L0,beginnormal_vertex:I0,bsdfs:D0,iridescence_fragment:k0,bumpmap_pars_fragment:U0,clipping_planes_fragment:N0,clipping_planes_pars_fragment:O0,clipping_planes_pars_vertex:F0,clipping_planes_vertex:B0,color_fragment:z0,color_pars_fragment:H0,color_pars_vertex:V0,color_vertex:G0,common:$0,cube_uv_reflection_fragment:W0,defaultnormal_vertex:X0,displacementmap_pars_vertex:Y0,displacementmap_vertex:q0,emissivemap_fragment:Z0,emissivemap_pars_fragment:K0,colorspace_fragment:J0,colorspace_pars_fragment:j0,envmap_fragment:Q0,envmap_common_pars_fragment:eg,envmap_pars_fragment:tg,envmap_pars_vertex:ng,envmap_physical_pars_fragment:pg,envmap_vertex:ig,fog_vertex:sg,fog_pars_vertex:rg,fog_fragment:ag,fog_pars_fragment:og,gradientmap_pars_fragment:lg,lightmap_fragment:cg,lightmap_pars_fragment:hg,lights_lambert_fragment:dg,lights_lambert_pars_fragment:ug,lights_pars_begin:fg,lights_toon_fragment:mg,lights_toon_pars_fragment:gg,lights_phong_fragment:xg,lights_phong_pars_fragment:yg,lights_physical_fragment:vg,lights_physical_pars_fragment:_g,lights_fragment_begin:bg,lights_fragment_maps:Mg,lights_fragment_end:wg,logdepthbuf_fragment:Sg,logdepthbuf_pars_fragment:Eg,logdepthbuf_pars_vertex:Tg,logdepthbuf_vertex:Ag,map_fragment:Rg,map_pars_fragment:Cg,map_particle_fragment:Pg,map_particle_pars_fragment:Lg,metalnessmap_fragment:Ig,metalnessmap_pars_fragment:Dg,morphcolor_vertex:kg,morphnormal_vertex:Ug,morphtarget_pars_vertex:Ng,morphtarget_vertex:Og,normal_fragment_begin:Fg,normal_fragment_maps:Bg,normal_pars_fragment:zg,normal_pars_vertex:Hg,normal_vertex:Vg,normalmap_pars_fragment:Gg,clearcoat_normal_fragment_begin:$g,clearcoat_normal_fragment_maps:Wg,clearcoat_pars_fragment:Xg,iridescence_pars_fragment:Yg,opaque_fragment:qg,packing:Zg,premultiplied_alpha_fragment:Kg,project_vertex:Jg,dithering_fragment:jg,dithering_pars_fragment:Qg,roughnessmap_fragment:ex,roughnessmap_pars_fragment:tx,shadowmap_pars_fragment:nx,shadowmap_pars_vertex:ix,shadowmap_vertex:sx,shadowmask_pars_fragment:rx,skinbase_vertex:ax,skinning_pars_vertex:ox,skinning_vertex:lx,skinnormal_vertex:cx,specularmap_fragment:hx,specularmap_pars_fragment:dx,tonemapping_fragment:ux,tonemapping_pars_fragment:fx,transmission_fragment:px,transmission_pars_fragment:mx,uv_pars_fragment:gx,uv_pars_vertex:xx,uv_vertex:yx,worldpos_vertex:vx,background_vert:_x,background_frag:bx,backgroundCube_vert:Mx,backgroundCube_frag:wx,cube_vert:Sx,cube_frag:Ex,depth_vert:Tx,depth_frag:Ax,distanceRGBA_vert:Rx,distanceRGBA_frag:Cx,equirect_vert:Px,equirect_frag:Lx,linedashed_vert:Ix,linedashed_frag:Dx,meshbasic_vert:kx,meshbasic_frag:Ux,meshlambert_vert:Nx,meshlambert_frag:Ox,meshmatcap_vert:Fx,meshmatcap_frag:Bx,meshnormal_vert:zx,meshnormal_frag:Hx,meshphong_vert:Vx,meshphong_frag:Gx,meshphysical_vert:$x,meshphysical_frag:Wx,meshtoon_vert:Xx,meshtoon_frag:Yx,points_vert:qx,points_frag:Zx,shadow_vert:Kx,shadow_frag:Jx,sprite_vert:jx,sprite_frag:Qx},Se={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Vn={basic:{uniforms:rn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:rn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Be(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:rn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:rn([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:rn([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Be(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:rn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:rn([Se.points,Se.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:rn([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:rn([Se.common,Se.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:rn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:rn([Se.sprite,Se.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:rn([Se.common,Se.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:rn([Se.lights,Se.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};Vn.physical={uniforms:rn([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var ka={r:0,b:0,g:0};function ey(i,e,t,n,s,r,o){let a=new Be(0),l=r===!0?0:1,c,h,d=null,u=0,f=null;function g(m,p){let b=!1,x=p.isScene===!0?p.background:null;x&&x.isTexture&&(x=(p.backgroundBlurriness>0?t:e).get(x)),x===null?y(a,l):x&&x.isColor&&(y(x,1),b=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,o):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),x&&(x.isCubeTexture||x.mapping===Ro)?(h===void 0&&(h=new lt(new pn(1,1,1),new ci({name:"BackgroundCubeMaterial",uniforms:ar(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,R,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=ut.getTransfer(x.colorSpace)!==yt,(d!==x||u!==x.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=x,u=x.version,f=i.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new lt(new Ci(2,2),new ci({name:"BackgroundMaterial",uniforms:ar(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=ut.getTransfer(x.colorSpace)!==yt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||u!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=x,u=x.version,f=i.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function y(m,p){m.getRGB(ka,Ku(i)),n.buffers.color.setClear(ka.r,ka.g,ka.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(m,p=1){a.set(m),l=p,y(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,y(a,l)},render:g}}function ty(i,e,t,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=m(null),c=l,h=!1;function d(k,B,X,ee,Q){let j=!1;if(o){let ie=y(ee,X,B);c!==ie&&(c=ie,f(c.object)),j=p(k,ee,X,Q),j&&b(k,ee,X,Q)}else{let ie=B.wireframe===!0;(c.geometry!==ee.id||c.program!==X.id||c.wireframe!==ie)&&(c.geometry=ee.id,c.program=X.id,c.wireframe=ie,j=!0)}Q!==null&&t.update(Q,i.ELEMENT_ARRAY_BUFFER),(j||h)&&(h=!1,D(k,B,X,ee),Q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Q).buffer))}function u(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function f(k){return n.isWebGL2?i.bindVertexArray(k):r.bindVertexArrayOES(k)}function g(k){return n.isWebGL2?i.deleteVertexArray(k):r.deleteVertexArrayOES(k)}function y(k,B,X){let ee=X.wireframe===!0,Q=a[k.id];Q===void 0&&(Q={},a[k.id]=Q);let j=Q[B.id];j===void 0&&(j={},Q[B.id]=j);let ie=j[ee];return ie===void 0&&(ie=m(u()),j[ee]=ie),ie}function m(k){let B=[],X=[],ee=[];for(let Q=0;Q<s;Q++)B[Q]=0,X[Q]=0,ee[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:X,attributeDivisors:ee,object:k,attributes:{},index:null}}function p(k,B,X,ee){let Q=c.attributes,j=B.attributes,ie=0,ae=X.getAttributes();for(let Me in ae)if(ae[Me].location>=0){let re=Q[Me],Te=j[Me];if(Te===void 0&&(Me==="instanceMatrix"&&k.instanceMatrix&&(Te=k.instanceMatrix),Me==="instanceColor"&&k.instanceColor&&(Te=k.instanceColor)),re===void 0||re.attribute!==Te||Te&&re.data!==Te.data)return!0;ie++}return c.attributesNum!==ie||c.index!==ee}function b(k,B,X,ee){let Q={},j=B.attributes,ie=0,ae=X.getAttributes();for(let Me in ae)if(ae[Me].location>=0){let re=j[Me];re===void 0&&(Me==="instanceMatrix"&&k.instanceMatrix&&(re=k.instanceMatrix),Me==="instanceColor"&&k.instanceColor&&(re=k.instanceColor));let Te={};Te.attribute=re,re&&re.data&&(Te.data=re.data),Q[Me]=Te,ie++}c.attributes=Q,c.attributesNum=ie,c.index=ee}function x(){let k=c.newAttributes;for(let B=0,X=k.length;B<X;B++)k[B]=0}function _(k){E(k,0)}function E(k,B){let X=c.newAttributes,ee=c.enabledAttributes,Q=c.attributeDivisors;X[k]=1,ee[k]===0&&(i.enableVertexAttribArray(k),ee[k]=1),Q[k]!==B&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](k,B),Q[k]=B)}function R(){let k=c.newAttributes,B=c.enabledAttributes;for(let X=0,ee=B.length;X<ee;X++)B[X]!==k[X]&&(i.disableVertexAttribArray(X),B[X]=0)}function w(k,B,X,ee,Q,j,ie){ie===!0?i.vertexAttribIPointer(k,B,X,Q,j):i.vertexAttribPointer(k,B,X,ee,Q,j)}function D(k,B,X,ee){if(n.isWebGL2===!1&&(k.isInstancedMesh||ee.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;x();let Q=ee.attributes,j=X.getAttributes(),ie=B.defaultAttributeValues;for(let ae in j){let Me=j[ae];if(Me.location>=0){let Z=Q[ae];if(Z===void 0&&(ae==="instanceMatrix"&&k.instanceMatrix&&(Z=k.instanceMatrix),ae==="instanceColor"&&k.instanceColor&&(Z=k.instanceColor)),Z!==void 0){let re=Z.normalized,Te=Z.itemSize,Y=t.get(Z);if(Y===void 0)continue;let ne=Y.buffer,Ee=Y.type,_e=Y.bytesPerElement,pe=n.isWebGL2===!0&&(Ee===i.INT||Ee===i.UNSIGNED_INT||Z.gpuType===Ou);if(Z.isInterleavedBufferAttribute){let Ce=Z.data,P=Ce.stride,ue=Z.offset;if(Ce.isInstancedInterleavedBuffer){for(let H=0;H<Me.locationSize;H++)E(Me.location+H,Ce.meshPerAttribute);k.isInstancedMesh!==!0&&ee._maxInstanceCount===void 0&&(ee._maxInstanceCount=Ce.meshPerAttribute*Ce.count)}else for(let H=0;H<Me.locationSize;H++)_(Me.location+H);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let H=0;H<Me.locationSize;H++)w(Me.location+H,Te/Me.locationSize,Ee,re,P*_e,(ue+Te/Me.locationSize*H)*_e,pe)}else{if(Z.isInstancedBufferAttribute){for(let Ce=0;Ce<Me.locationSize;Ce++)E(Me.location+Ce,Z.meshPerAttribute);k.isInstancedMesh!==!0&&ee._maxInstanceCount===void 0&&(ee._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Ce=0;Ce<Me.locationSize;Ce++)_(Me.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let Ce=0;Ce<Me.locationSize;Ce++)w(Me.location+Ce,Te/Me.locationSize,Ee,re,Te*_e,Te/Me.locationSize*Ce*_e,pe)}}else if(ie!==void 0){let re=ie[ae];if(re!==void 0)switch(re.length){case 2:i.vertexAttrib2fv(Me.location,re);break;case 3:i.vertexAttrib3fv(Me.location,re);break;case 4:i.vertexAttrib4fv(Me.location,re);break;default:i.vertexAttrib1fv(Me.location,re)}}}}R()}function M(){W();for(let k in a){let B=a[k];for(let X in B){let ee=B[X];for(let Q in ee)g(ee[Q].object),delete ee[Q];delete B[X]}delete a[k]}}function T(k){if(a[k.id]===void 0)return;let B=a[k.id];for(let X in B){let ee=B[X];for(let Q in ee)g(ee[Q].object),delete ee[Q];delete B[X]}delete a[k.id]}function N(k){for(let B in a){let X=a[B];if(X[k.id]===void 0)continue;let ee=X[k.id];for(let Q in ee)g(ee[Q].object),delete ee[Q];delete X[k.id]}}function W(){K(),h=!0,c!==l&&(c=l,f(c.object))}function K(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:W,resetDefaultState:K,dispose:M,releaseStatesOfGeometry:T,releaseStatesOfProgram:N,initAttributes:x,enableAttribute:_,disableUnusedAttributes:R}}function ny(i,e,t,n){let s=n.isWebGL2,r;function o(h){r=h}function a(h,d){i.drawArrays(r,h,d),t.update(d,r,1)}function l(h,d,u){if(u===0)return;let f,g;if(s)f=i,g="drawArraysInstanced";else if(f=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](r,h,d,u),t.update(d,r,u)}function c(h,d,u){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<u;g++)this.render(h[g],d[g]);else{f.multiDrawArraysWEBGL(r,h,0,d,0,u);let g=0;for(let y=0;y<u;y++)g+=d[y];t.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function iy(i,e,t){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),p=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),x=u>0,_=o||e.has("OES_texture_float"),E=x&&_,R=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:d,maxVertexTextures:u,maxTextureSize:f,maxCubemapSize:g,maxAttributes:y,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:b,vertexTextures:x,floatFragmentTextures:_,floatVertexTextures:E,maxSamples:R}}function sy(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Un,a=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let b=r?0:n,x=b*4,_=p.clippingState||null;l.value=_,_=h(g,u,x,f);for(let E=0;E!==x;++E)_[E]=t[E];p.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,g){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let p=f+y*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,_=f;x!==y;++x,_+=4)o.copy(d[x]).applyMatrix4(b,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function ry(i){let e=new WeakMap;function t(o,a){return a===jl?o.mapping=tr:a===Ql&&(o.mapping=nr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===jl||a===Ql)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ac(l.height/2);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var co=class extends oo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},qs=4,nu=[.125,.215,.35,.446,.526,.582],ji=20,Bl=new co,iu=new Be,zl=null,Hl=0,Vl=0,Ki=(1+Math.sqrt(5))/2,Xs=1/Ki,su=[new I(1,1,1),new I(-1,1,1),new I(1,1,-1),new I(-1,1,-1),new I(0,Ki,Xs),new I(0,Ki,-Xs),new I(Xs,0,Ki),new I(-Xs,0,Ki),new I(Ki,Xs,0),new I(-Ki,Xs,0)],ho=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){zl=this._renderer.getRenderTarget(),Hl=this._renderer.getActiveCubeFace(),Vl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ou(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=au(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(zl,Hl,Vl),e.scissorTest=!1,Ua(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===tr||e.mapping===nr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),zl=this._renderer.getRenderTarget(),Hl=this._renderer.getActiveCubeFace(),Vl=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:Or,format:On,colorSpace:ri,depthBuffer:!1},s=ru(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ru(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ay(r)),this._blurMaterial=oy(r,e,t)}return s}_compileMaterial(e){let t=new lt(this._lodPlanes[0],e);this._renderer.compile(t,Bl)}_sceneToCubeUV(e,t,n,s){let a=new Xt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(iu),h.toneMapping=Ei,h.autoClear=!1;let f=new so({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),g=new lt(new pn,f),y=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,y=!0):(f.color.copy(iu),y=!0);for(let p=0;p<6;p++){let b=p%3;b===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):b===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let x=this._cubeSize;Ua(s,b*x,p>2?x:0,x,x),h.setRenderTarget(s),y&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===tr||e.mapping===nr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ou()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=au());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new lt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Ua(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Bl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=su[(s-1)%su.length];this._blur(e,s-1,s,r,o)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new lt(this._lodPlanes[s],c),u=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ji-1),y=r/g,m=isFinite(r)?1+Math.floor(h*y):ji;m>ji&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ji}`);let p=[],b=0;for(let w=0;w<ji;++w){let D=w/y,M=Math.exp(-D*D/2);p.push(M),w===0?b+=M:w<m&&(b+=2*M)}for(let w=0;w<p.length;w++)p[w]=p[w]/b;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:x}=this;u.dTheta.value=g,u.mipInt.value=x-n;let _=this._sizeLods[s],E=3*_*(s>x-qs?s-x+qs:0),R=4*(this._cubeSize-_);Ua(t,E,R,3*_,2*_),l.setRenderTarget(t),l.render(d,Bl)}};function ay(i){let e=[],t=[],n=[],s=i,r=i-qs+1+nu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-qs?l=nu[o-i+qs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,y=3,m=2,p=1,b=new Float32Array(y*g*f),x=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let R=0;R<f;R++){let w=R%3*2/3-1,D=R>2?0:-1,M=[w,D,0,w+2/3,D,0,w+2/3,D+1,0,w,D,0,w+2/3,D+1,0,w,D+1,0];b.set(M,y*g*R),x.set(u,m*g*R);let T=[R,R,R,R,R,R];_.set(T,p*g*R)}let E=new Ut;E.setAttribute("position",new _n(b,y)),E.setAttribute("uv",new _n(x,m)),E.setAttribute("faceIndex",new _n(_,p)),e.push(E),s>qs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ru(i,e,t){let n=new ai(i,e,t);return n.texture.mapping=Ro,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ua(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function oy(i,e,t){let n=new Float32Array(ji),s=new I(0,1,0);return new ci({name:"SphericalGaussianBlur",defines:{n:ji,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function au(){return new ci({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function ou(){return new ci({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function zc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function ly(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===jl||l===Ql,h=l===tr||l===nr;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let d=e.get(a);return t===null&&(t=new ho(i)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),e.set(a,d),d.texture}else{if(e.has(a))return e.get(a).texture;{let d=a.image;if(c&&d&&d.height>0||h&&d&&s(d)){t===null&&(t=new ho(i));let u=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,u),a.addEventListener("dispose",r),u.texture}else return null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function cy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let s=t(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function hy(i,e,t,n){let s={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);for(let g in u.morphAttributes){let y=u.morphAttributes[g];for(let m=0,p=y.length;m<p;m++)e.remove(y[m])}u.removeEventListener("dispose",o),delete s[u.id];let f=r.get(u);f&&(e.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function l(d){let u=d.attributes;for(let g in u)e.update(u[g],i.ARRAY_BUFFER);let f=d.morphAttributes;for(let g in f){let y=f[g];for(let m=0,p=y.length;m<p;m++)e.update(y[m],i.ARRAY_BUFFER)}}function c(d){let u=[],f=d.index,g=d.attributes.position,y=0;if(f!==null){let b=f.array;y=f.version;for(let x=0,_=b.length;x<_;x+=3){let E=b[x+0],R=b[x+1],w=b[x+2];u.push(E,R,R,w,w,E)}}else if(g!==void 0){let b=g.array;y=g.version;for(let x=0,_=b.length/3-1;x<_;x+=3){let E=x+0,R=x+1,w=x+2;u.push(E,R,R,w,w,E)}}else return;let m=new(qu(u)?ao:ro)(u,1);m.version=y;let p=r.get(d);p&&e.remove(p),r.set(d,m)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function dy(i,e,t,n){let s=n.isWebGL2,r;function o(f){r=f}let a,l;function c(f){a=f.type,l=f.bytesPerElement}function h(f,g){i.drawElements(r,g,a,f*l),t.update(g,r,1)}function d(f,g,y){if(y===0)return;let m,p;if(s)m=i,p="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,g,a,f*l,y),t.update(g,r,y)}function u(f,g,y){if(y===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<y;p++)this.render(f[p]/l,g[p]);else{m.multiDrawElementsWEBGL(r,g,0,a,f,0,y);let p=0;for(let b=0;b<y;b++)p+=g[b];t.update(p,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=d,this.renderMultiDraw=u}function uy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function fy(i,e){return i[0]-e[0]}function py(i,e){return Math.abs(e[1])-Math.abs(i[1])}function my(i,e,t){let n={},s=new Float32Array(8),r=new WeakMap,o=new $t,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,d){let u=c.morphTargetInfluences;if(e.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=f!==void 0?f.length:0,y=r.get(h);if(y===void 0||y.count!==g){let k=function(){W.dispose(),r.delete(h),h.removeEventListener("dispose",k)};y!==void 0&&y.texture.dispose();let b=h.morphAttributes.position!==void 0,x=h.morphAttributes.normal!==void 0,_=h.morphAttributes.color!==void 0,E=h.morphAttributes.position||[],R=h.morphAttributes.normal||[],w=h.morphAttributes.color||[],D=0;b===!0&&(D=1),x===!0&&(D=2),_===!0&&(D=3);let M=h.attributes.position.count*D,T=1;M>e.maxTextureSize&&(T=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let N=new Float32Array(M*T*4*g),W=new to(N,M,T,g);W.type=wi,W.needsUpdate=!0;let K=D*4;for(let B=0;B<g;B++){let X=E[B],ee=R[B],Q=w[B],j=M*T*4*B;for(let ie=0;ie<X.count;ie++){let ae=ie*K;b===!0&&(o.fromBufferAttribute(X,ie),N[j+ae+0]=o.x,N[j+ae+1]=o.y,N[j+ae+2]=o.z,N[j+ae+3]=0),x===!0&&(o.fromBufferAttribute(ee,ie),N[j+ae+4]=o.x,N[j+ae+5]=o.y,N[j+ae+6]=o.z,N[j+ae+7]=0),_===!0&&(o.fromBufferAttribute(Q,ie),N[j+ae+8]=o.x,N[j+ae+9]=o.y,N[j+ae+10]=o.z,N[j+ae+11]=Q.itemSize===4?o.w:1)}}y={count:g,texture:W,size:new he(M,T)},r.set(h,y),h.addEventListener("dispose",k)}let m=0;for(let b=0;b<u.length;b++)m+=u[b];let p=h.morphTargetsRelative?1:1-m;d.getUniforms().setValue(i,"morphTargetBaseInfluence",p),d.getUniforms().setValue(i,"morphTargetInfluences",u),d.getUniforms().setValue(i,"morphTargetsTexture",y.texture,t),d.getUniforms().setValue(i,"morphTargetsTextureSize",y.size)}else{let f=u===void 0?0:u.length,g=n[h.id];if(g===void 0||g.length!==f){g=[];for(let x=0;x<f;x++)g[x]=[x,0];n[h.id]=g}for(let x=0;x<f;x++){let _=g[x];_[0]=x,_[1]=u[x]}g.sort(py);for(let x=0;x<8;x++)x<f&&g[x][1]?(a[x][0]=g[x][0],a[x][1]=g[x][1]):(a[x][0]=Number.MAX_SAFE_INTEGER,a[x][1]=0);a.sort(fy);let y=h.morphAttributes.position,m=h.morphAttributes.normal,p=0;for(let x=0;x<8;x++){let _=a[x],E=_[0],R=_[1];E!==Number.MAX_SAFE_INTEGER&&R?(y&&h.getAttribute("morphTarget"+x)!==y[E]&&h.setAttribute("morphTarget"+x,y[E]),m&&h.getAttribute("morphNormal"+x)!==m[E]&&h.setAttribute("morphNormal"+x,m[E]),s[x]=R,p+=R):(y&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),m&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),s[x]=0)}let b=h.morphTargetsRelative?1:1-p;d.getUniforms().setValue(i,"morphTargetBaseInfluence",b),d.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function gy(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=e.get(l,h);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var uo=class extends bn{constructor(e,t,n,s,r,o,a,l,c,h){if(h=h!==void 0?h:ts,h!==ts&&h!==ir)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ts&&(n=Mi),n===void 0&&h===ir&&(n=es),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:an,this.minFilter=l!==void 0?l:an,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ju=new bn,Qu=new uo(1,1);Qu.compareFunction=Xu;var ef=new to,tf=new sc,nf=new lo,lu=[],cu=[],hu=new Float32Array(16),du=new Float32Array(9),uu=new Float32Array(4);function dr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=lu[s];if(r===void 0&&(r=new Float32Array(s),lu[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Ft(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Bt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Po(i,e){let t=cu[e];t===void 0&&(t=new Int32Array(e),cu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function xy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function yy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2fv(this.addr,e),Bt(t,e)}}function vy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;i.uniform3fv(this.addr,e),Bt(t,e)}}function _y(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4fv(this.addr,e),Bt(t,e)}}function by(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Ft(t,n))return;uu.set(n),i.uniformMatrix2fv(this.addr,!1,uu),Bt(t,n)}}function My(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Ft(t,n))return;du.set(n),i.uniformMatrix3fv(this.addr,!1,du),Bt(t,n)}}function wy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Ft(t,n))return;hu.set(n),i.uniformMatrix4fv(this.addr,!1,hu),Bt(t,n)}}function Sy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2iv(this.addr,e),Bt(t,e)}}function Ty(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3iv(this.addr,e),Bt(t,e)}}function Ay(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4iv(this.addr,e),Bt(t,e)}}function Ry(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Cy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2uiv(this.addr,e),Bt(t,e)}}function Py(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3uiv(this.addr,e),Bt(t,e)}}function Ly(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4uiv(this.addr,e),Bt(t,e)}}function Iy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?Qu:ju;t.setTexture2D(e||r,s)}function Dy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||tf,s)}function ky(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||nf,s)}function Uy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ef,s)}function Ny(i){switch(i){case 5126:return xy;case 35664:return yy;case 35665:return vy;case 35666:return _y;case 35674:return by;case 35675:return My;case 35676:return wy;case 5124:case 35670:return Sy;case 35667:case 35671:return Ey;case 35668:case 35672:return Ty;case 35669:case 35673:return Ay;case 5125:return Ry;case 36294:return Cy;case 36295:return Py;case 36296:return Ly;case 35678:case 36198:case 36298:case 36306:case 35682:return Iy;case 35679:case 36299:case 36307:return Dy;case 35680:case 36300:case 36308:case 36293:return ky;case 36289:case 36303:case 36311:case 36292:return Uy}}function Oy(i,e){i.uniform1fv(this.addr,e)}function Fy(i,e){let t=dr(e,this.size,2);i.uniform2fv(this.addr,t)}function By(i,e){let t=dr(e,this.size,3);i.uniform3fv(this.addr,t)}function zy(i,e){let t=dr(e,this.size,4);i.uniform4fv(this.addr,t)}function Hy(i,e){let t=dr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Vy(i,e){let t=dr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Gy(i,e){let t=dr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function $y(i,e){i.uniform1iv(this.addr,e)}function Wy(i,e){i.uniform2iv(this.addr,e)}function Xy(i,e){i.uniform3iv(this.addr,e)}function Yy(i,e){i.uniform4iv(this.addr,e)}function qy(i,e){i.uniform1uiv(this.addr,e)}function Zy(i,e){i.uniform2uiv(this.addr,e)}function Ky(i,e){i.uniform3uiv(this.addr,e)}function Jy(i,e){i.uniform4uiv(this.addr,e)}function jy(i,e,t){let n=this.cache,s=e.length,r=Po(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||ju,r[o])}function Qy(i,e,t){let n=this.cache,s=e.length,r=Po(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||tf,r[o])}function ev(i,e,t){let n=this.cache,s=e.length,r=Po(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||nf,r[o])}function tv(i,e,t){let n=this.cache,s=e.length,r=Po(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||ef,r[o])}function nv(i){switch(i){case 5126:return Oy;case 35664:return Fy;case 35665:return By;case 35666:return zy;case 35674:return Hy;case 35675:return Vy;case 35676:return Gy;case 5124:case 35670:return $y;case 35667:case 35671:return Wy;case 35668:case 35672:return Xy;case 35669:case 35673:return Yy;case 5125:return qy;case 36294:return Zy;case 36295:return Ky;case 36296:return Jy;case 35678:case 36198:case 36298:case 36306:case 35682:return jy;case 35679:case 36299:case 36307:return Qy;case 35680:case 36300:case 36308:case 36293:return ev;case 36289:case 36303:case 36311:case 36292:return tv}}var oc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ny(t.type)}},lc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=nv(t.type)}},cc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Gl=/(\w+)(\])?(\[|\.)?/g;function fu(i,e){i.seq.push(e),i.map[e.id]=e}function iv(i,e,t){let n=i.name,s=n.length;for(Gl.lastIndex=0;;){let r=Gl.exec(n),o=Gl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){fu(t,c===void 0?new oc(a,i,e):new lc(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new cc(a),fu(t,d)),t=d}}}var er=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);iv(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function pu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var sv=37297,rv=0;function av(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function ov(i){let e=ut.getPrimaries(ut.workingColorSpace),t=ut.getPrimaries(i),n;switch(e===t?n="":e===Za&&t===qa?n="LinearDisplayP3ToLinearSRGB":e===qa&&t===Za&&(n="LinearSRGBToLinearDisplayP3"),i){case ri:case Co:return[n,"LinearTransferOETF"];case Et:case Fc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function mu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+av(i.getShaderSource(e),o)}else return s}function lv(i,e){let t=ov(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function cv(i,e){let t;switch(e){case mm:t="Linear";break;case gm:t="Reinhard";break;case xm:t="OptimizedCineon";break;case Jr:t="ACESFilmic";break;case vm:t="AgX";break;case ym:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function hv(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Zs).join(`
`)}function dv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Zs).join(`
`)}function uv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function fv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Zs(i){return i!==""}function gu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var pv=/^[ \t]*#include +<([\w\d./]+)>/gm;function hc(i){return i.replace(pv,gv)}var mv=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function gv(i,e){let t=Ye[e];if(t===void 0){let n=mv.get(e);if(n!==void 0)t=Ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return hc(t)}var xv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yu(i){return i.replace(xv,yv)}function yv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vu(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function vv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ku?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Kr?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ii&&(e="SHADOWMAP_TYPE_VSM"),e}function _v(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case tr:case nr:e="ENVMAP_TYPE_CUBE";break;case Ro:e="ENVMAP_TYPE_CUBE_UV";break}return e}function bv(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===nr&&(e="ENVMAP_MODE_REFRACTION"),e}function Mv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Uu:e="ENVMAP_BLENDING_MULTIPLY";break;case fm:e="ENVMAP_BLENDING_MIX";break;case pm:e="ENVMAP_BLENDING_ADD";break}return e}function wv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Sv(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=vv(t),c=_v(t),h=bv(t),d=Mv(t),u=wv(t),f=t.isWebGL2?"":hv(t),g=dv(t),y=uv(r),m=s.createProgram(),p,b,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Zs).join(`
`),p.length>0&&(p+=`
`),b=[f,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Zs).join(`
`),b.length>0&&(b+=`
`)):(p=[vu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zs).join(`
`),b=[f,vu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ei?"#define TONE_MAPPING":"",t.toneMapping!==Ei?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Ei?cv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,lv("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Zs).join(`
`)),o=hc(o),o=gu(o,t),o=xu(o,t),a=hc(a),a=gu(a,t),a=xu(a,t),o=yu(o),a=yu(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,b=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Fd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);let _=x+p+o,E=x+b+a,R=pu(s,s.VERTEX_SHADER,_),w=pu(s,s.FRAGMENT_SHADER,E);s.attachShader(m,R),s.attachShader(m,w),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function D(W){if(i.debug.checkShaderErrors){let K=s.getProgramInfoLog(m).trim(),k=s.getShaderInfoLog(R).trim(),B=s.getShaderInfoLog(w).trim(),X=!0,ee=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,R,w);else{let Q=mu(s,R,"vertex"),j=mu(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+K+`
`+Q+`
`+j)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(k===""||B==="")&&(ee=!1);ee&&(W.diagnostics={runnable:X,programLog:K,vertexShader:{log:k,prefix:p},fragmentShader:{log:B,prefix:b}})}s.deleteShader(R),s.deleteShader(w),M=new er(s,m),T=fv(s,m)}let M;this.getUniforms=function(){return M===void 0&&D(this),M};let T;this.getAttributes=function(){return T===void 0&&D(this),T};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(m,sv)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=rv++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=R,this.fragmentShader=w,this}var Ev=0,dc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new uc(e),t.set(e,n)),n}},uc=class{constructor(e){this.id=Ev++,this.code=e,this.usedTimes=0}};function Tv(i,e,t,n,s,r,o){let a=new io,l=new dc,c=[],h=s.isWebGL2,d=s.logarithmicDepthBuffer,u=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(M){return M===0?"uv":`uv${M}`}function m(M,T,N,W,K){let k=W.fog,B=K.geometry,X=M.isMeshStandardMaterial?W.environment:null,ee=(M.isMeshStandardMaterial?t:e).get(M.envMap||X),Q=ee&&ee.mapping===Ro?ee.image.height:null,j=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let ie=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ae=ie!==void 0?ie.length:0,Me=0;B.morphAttributes.position!==void 0&&(Me=1),B.morphAttributes.normal!==void 0&&(Me=2),B.morphAttributes.color!==void 0&&(Me=3);let Z,re,Te,Y;if(j){let Qt=Vn[j];Z=Qt.vertexShader,re=Qt.fragmentShader}else Z=M.vertexShader,re=M.fragmentShader,l.update(M),Te=l.getVertexShaderID(M),Y=l.getFragmentShaderID(M);let ne=i.getRenderTarget(),Ee=K.isInstancedMesh===!0,_e=K.isBatchedMesh===!0,pe=!!M.map,Ce=!!M.matcap,P=!!ee,ue=!!M.aoMap,H=!!M.lightMap,V=!!M.bumpMap,z=!!M.normalMap,xe=!!M.displacementMap,fe=!!M.emissiveMap,A=!!M.metalnessMap,S=!!M.roughnessMap,O=M.anisotropy>0,de=M.clearcoat>0,oe=M.iridescence>0,se=M.sheen>0,De=M.transmission>0,Ae=O&&!!M.anisotropyMap,Pe=de&&!!M.clearcoatMap,Oe=de&&!!M.clearcoatNormalMap,Ge=de&&!!M.clearcoatRoughnessMap,le=oe&&!!M.iridescenceMap,Je=oe&&!!M.iridescenceThicknessMap,L=se&&!!M.sheenColorMap,ce=se&&!!M.sheenRoughnessMap,we=!!M.specularMap,me=!!M.specularColorMap,ke=!!M.specularIntensityMap,je=De&&!!M.transmissionMap,nt=De&&!!M.thicknessMap,qe=!!M.gradientMap,be=!!M.alphaMap,U=M.alphaTest>0,ye=!!M.alphaHash,ve=!!M.extensions,Fe=!!B.attributes.uv1,Ue=!!B.attributes.uv2,st=!!B.attributes.uv3,ot=Ei;return M.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(ot=i.toneMapping),{isWebGL2:h,shaderID:j,shaderType:M.type,shaderName:M.name,vertexShader:Z,fragmentShader:re,defines:M.defines,customVertexShaderID:Te,customFragmentShaderID:Y,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:_e,instancing:Ee,instancingColor:Ee&&K.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:ne===null?i.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:ri,map:pe,matcap:Ce,envMap:P,envMapMode:P&&ee.mapping,envMapCubeUVHeight:Q,aoMap:ue,lightMap:H,bumpMap:V,normalMap:z,displacementMap:u&&xe,emissiveMap:fe,normalMapObjectSpace:z&&M.normalMapType===Lm,normalMapTangentSpace:z&&M.normalMapType===Wu,metalnessMap:A,roughnessMap:S,anisotropy:O,anisotropyMap:Ae,clearcoat:de,clearcoatMap:Pe,clearcoatNormalMap:Oe,clearcoatRoughnessMap:Ge,iridescence:oe,iridescenceMap:le,iridescenceThicknessMap:Je,sheen:se,sheenColorMap:L,sheenRoughnessMap:ce,specularMap:we,specularColorMap:me,specularIntensityMap:ke,transmission:De,transmissionMap:je,thicknessMap:nt,gradientMap:qe,opaque:M.transparent===!1&&M.blending===Js,alphaMap:be,alphaTest:U,alphaHash:ye,combine:M.combine,mapUv:pe&&y(M.map.channel),aoMapUv:ue&&y(M.aoMap.channel),lightMapUv:H&&y(M.lightMap.channel),bumpMapUv:V&&y(M.bumpMap.channel),normalMapUv:z&&y(M.normalMap.channel),displacementMapUv:xe&&y(M.displacementMap.channel),emissiveMapUv:fe&&y(M.emissiveMap.channel),metalnessMapUv:A&&y(M.metalnessMap.channel),roughnessMapUv:S&&y(M.roughnessMap.channel),anisotropyMapUv:Ae&&y(M.anisotropyMap.channel),clearcoatMapUv:Pe&&y(M.clearcoatMap.channel),clearcoatNormalMapUv:Oe&&y(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ge&&y(M.clearcoatRoughnessMap.channel),iridescenceMapUv:le&&y(M.iridescenceMap.channel),iridescenceThicknessMapUv:Je&&y(M.iridescenceThicknessMap.channel),sheenColorMapUv:L&&y(M.sheenColorMap.channel),sheenRoughnessMapUv:ce&&y(M.sheenRoughnessMap.channel),specularMapUv:we&&y(M.specularMap.channel),specularColorMapUv:me&&y(M.specularColorMap.channel),specularIntensityMapUv:ke&&y(M.specularIntensityMap.channel),transmissionMapUv:je&&y(M.transmissionMap.channel),thicknessMapUv:nt&&y(M.thicknessMap.channel),alphaMapUv:be&&y(M.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(z||O),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,vertexUv1s:Fe,vertexUv2s:Ue,vertexUv3s:st,pointsUvs:K.isPoints===!0&&!!B.attributes.uv&&(pe||be),fog:!!k,useFog:M.fog===!0,fogExp2:k&&k.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:K.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:Me,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:ot,useLegacyLights:i._useLegacyLights,decodeVideoTexture:pe&&M.map.isVideoTexture===!0&&ut.getTransfer(M.map.colorSpace)===yt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===wt,flipSided:M.side===cn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:ve&&M.extensions.derivatives===!0,extensionFragDepth:ve&&M.extensions.fragDepth===!0,extensionDrawBuffers:ve&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:ve&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ve&&M.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function p(M){let T=[];if(M.shaderID?T.push(M.shaderID):(T.push(M.customVertexShaderID),T.push(M.customFragmentShaderID)),M.defines!==void 0)for(let N in M.defines)T.push(N),T.push(M.defines[N]);return M.isRawShaderMaterial===!1&&(b(T,M),x(T,M),T.push(i.outputColorSpace)),T.push(M.customProgramCacheKey),T.join()}function b(M,T){M.push(T.precision),M.push(T.outputColorSpace),M.push(T.envMapMode),M.push(T.envMapCubeUVHeight),M.push(T.mapUv),M.push(T.alphaMapUv),M.push(T.lightMapUv),M.push(T.aoMapUv),M.push(T.bumpMapUv),M.push(T.normalMapUv),M.push(T.displacementMapUv),M.push(T.emissiveMapUv),M.push(T.metalnessMapUv),M.push(T.roughnessMapUv),M.push(T.anisotropyMapUv),M.push(T.clearcoatMapUv),M.push(T.clearcoatNormalMapUv),M.push(T.clearcoatRoughnessMapUv),M.push(T.iridescenceMapUv),M.push(T.iridescenceThicknessMapUv),M.push(T.sheenColorMapUv),M.push(T.sheenRoughnessMapUv),M.push(T.specularMapUv),M.push(T.specularColorMapUv),M.push(T.specularIntensityMapUv),M.push(T.transmissionMapUv),M.push(T.thicknessMapUv),M.push(T.combine),M.push(T.fogExp2),M.push(T.sizeAttenuation),M.push(T.morphTargetsCount),M.push(T.morphAttributeCount),M.push(T.numDirLights),M.push(T.numPointLights),M.push(T.numSpotLights),M.push(T.numSpotLightMaps),M.push(T.numHemiLights),M.push(T.numRectAreaLights),M.push(T.numDirLightShadows),M.push(T.numPointLightShadows),M.push(T.numSpotLightShadows),M.push(T.numSpotLightShadowsWithMaps),M.push(T.numLightProbes),M.push(T.shadowMapType),M.push(T.toneMapping),M.push(T.numClippingPlanes),M.push(T.numClipIntersection),M.push(T.depthPacking)}function x(M,T){a.disableAll(),T.isWebGL2&&a.enable(0),T.supportsVertexTextures&&a.enable(1),T.instancing&&a.enable(2),T.instancingColor&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),M.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.skinning&&a.enable(4),T.morphTargets&&a.enable(5),T.morphNormals&&a.enable(6),T.morphColors&&a.enable(7),T.premultipliedAlpha&&a.enable(8),T.shadowMapEnabled&&a.enable(9),T.useLegacyLights&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),M.push(a.mask)}function _(M){let T=g[M.type],N;if(T){let W=Vn[T];N=m0.clone(W.uniforms)}else N=M.uniforms;return N}function E(M,T){let N;for(let W=0,K=c.length;W<K;W++){let k=c[W];if(k.cacheKey===T){N=k,++N.usedTimes;break}}return N===void 0&&(N=new Sv(i,T,M,r),c.push(N)),N}function R(M){if(--M.usedTimes===0){let T=c.indexOf(M);c[T]=c[c.length-1],c.pop(),M.destroy()}}function w(M){l.remove(M)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:E,releaseProgram:R,releaseShaderCache:w,programs:c,dispose:D}}function Av(){let i=new WeakMap;function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function t(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:s}}function Rv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function _u(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function bu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d,u,f,g,y,m){let p=i[e];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:y,group:m},i[e]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=y,p.group=m),e++,p}function a(d,u,f,g,y,m){let p=o(d,u,f,g,y,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(d,u,f,g,y,m){let p=o(d,u,f,g,y,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(d,u){t.length>1&&t.sort(d||Rv),n.length>1&&n.sort(u||_u),s.length>1&&s.sort(u||_u)}function h(){for(let d=e,u=i.length;d<u;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Cv(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new bu,i.set(n,[o])):s>=r.length?(o=new bu,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Pv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Be};break;case"SpotLight":t={position:new I,direction:new I,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function Lv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Iv=0;function Dv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function kv(i,e){let t=new Pv,n=Lv(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new I);let r=new I,o=new kt,a=new kt;function l(h,d){let u=0,f=0,g=0;for(let W=0;W<9;W++)s.probe[W].set(0,0,0);let y=0,m=0,p=0,b=0,x=0,_=0,E=0,R=0,w=0,D=0,M=0;h.sort(Dv);let T=d===!0?Math.PI:1;for(let W=0,K=h.length;W<K;W++){let k=h[W],B=k.color,X=k.intensity,ee=k.distance,Q=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)u+=B.r*X*T,f+=B.g*X*T,g+=B.b*X*T;else if(k.isLightProbe){for(let j=0;j<9;j++)s.probe[j].addScaledVector(k.sh.coefficients[j],X);M++}else if(k.isDirectionalLight){let j=t.get(k);if(j.color.copy(k.color).multiplyScalar(k.intensity*T),k.castShadow){let ie=k.shadow,ae=n.get(k);ae.shadowBias=ie.bias,ae.shadowNormalBias=ie.normalBias,ae.shadowRadius=ie.radius,ae.shadowMapSize=ie.mapSize,s.directionalShadow[y]=ae,s.directionalShadowMap[y]=Q,s.directionalShadowMatrix[y]=k.shadow.matrix,_++}s.directional[y]=j,y++}else if(k.isSpotLight){let j=t.get(k);j.position.setFromMatrixPosition(k.matrixWorld),j.color.copy(B).multiplyScalar(X*T),j.distance=ee,j.coneCos=Math.cos(k.angle),j.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),j.decay=k.decay,s.spot[p]=j;let ie=k.shadow;if(k.map&&(s.spotLightMap[w]=k.map,w++,ie.updateMatrices(k),k.castShadow&&D++),s.spotLightMatrix[p]=ie.matrix,k.castShadow){let ae=n.get(k);ae.shadowBias=ie.bias,ae.shadowNormalBias=ie.normalBias,ae.shadowRadius=ie.radius,ae.shadowMapSize=ie.mapSize,s.spotShadow[p]=ae,s.spotShadowMap[p]=Q,R++}p++}else if(k.isRectAreaLight){let j=t.get(k);j.color.copy(B).multiplyScalar(X),j.halfWidth.set(k.width*.5,0,0),j.halfHeight.set(0,k.height*.5,0),s.rectArea[b]=j,b++}else if(k.isPointLight){let j=t.get(k);if(j.color.copy(k.color).multiplyScalar(k.intensity*T),j.distance=k.distance,j.decay=k.decay,k.castShadow){let ie=k.shadow,ae=n.get(k);ae.shadowBias=ie.bias,ae.shadowNormalBias=ie.normalBias,ae.shadowRadius=ie.radius,ae.shadowMapSize=ie.mapSize,ae.shadowCameraNear=ie.camera.near,ae.shadowCameraFar=ie.camera.far,s.pointShadow[m]=ae,s.pointShadowMap[m]=Q,s.pointShadowMatrix[m]=k.shadow.matrix,E++}s.point[m]=j,m++}else if(k.isHemisphereLight){let j=t.get(k);j.skyColor.copy(k.color).multiplyScalar(X*T),j.groundColor.copy(k.groundColor).multiplyScalar(X*T),s.hemi[x]=j,x++}}b>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Se.LTC_FLOAT_1,s.rectAreaLTC2=Se.LTC_FLOAT_2):(s.rectAreaLTC1=Se.LTC_HALF_1,s.rectAreaLTC2=Se.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Se.LTC_FLOAT_1,s.rectAreaLTC2=Se.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Se.LTC_HALF_1,s.rectAreaLTC2=Se.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=u,s.ambient[1]=f,s.ambient[2]=g;let N=s.hash;(N.directionalLength!==y||N.pointLength!==m||N.spotLength!==p||N.rectAreaLength!==b||N.hemiLength!==x||N.numDirectionalShadows!==_||N.numPointShadows!==E||N.numSpotShadows!==R||N.numSpotMaps!==w||N.numLightProbes!==M)&&(s.directional.length=y,s.spot.length=p,s.rectArea.length=b,s.point.length=m,s.hemi.length=x,s.directionalShadow.length=_,s.directionalShadowMap.length=_,s.pointShadow.length=E,s.pointShadowMap.length=E,s.spotShadow.length=R,s.spotShadowMap.length=R,s.directionalShadowMatrix.length=_,s.pointShadowMatrix.length=E,s.spotLightMatrix.length=R+w-D,s.spotLightMap.length=w,s.numSpotLightShadowsWithMaps=D,s.numLightProbes=M,N.directionalLength=y,N.pointLength=m,N.spotLength=p,N.rectAreaLength=b,N.hemiLength=x,N.numDirectionalShadows=_,N.numPointShadows=E,N.numSpotShadows=R,N.numSpotMaps=w,N.numLightProbes=M,s.version=Iv++)}function c(h,d){let u=0,f=0,g=0,y=0,m=0,p=d.matrixWorldInverse;for(let b=0,x=h.length;b<x;b++){let _=h[b];if(_.isDirectionalLight){let E=s.directional[u];E.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),u++}else if(_.isSpotLight){let E=s.spot[g];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),g++}else if(_.isRectAreaLight){let E=s.rectArea[y];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(p),a.identity(),o.copy(_.matrixWorld),o.premultiply(p),a.extractRotation(o),E.halfWidth.set(_.width*.5,0,0),E.halfHeight.set(0,_.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),y++}else if(_.isPointLight){let E=s.point[f];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(p),f++}else if(_.isHemisphereLight){let E=s.hemi[m];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(p),m++}}}return{setup:l,setupView:c,state:s}}function Mu(i,e){let t=new kv(i,e),n=[],s=[];function r(){n.length=0,s.length=0}function o(d){n.push(d)}function a(d){s.push(d)}function l(d){t.setup(n,d)}function c(d){t.setupView(n,d)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Uv(i,e){let t=new WeakMap;function n(r,o=0){let a=t.get(r),l;return a===void 0?(l=new Mu(i,e),t.set(r,[l])):o>=a.length?(l=new Mu(i,e),a.push(l)):l=a[o],l}function s(){t=new WeakMap}return{get:n,dispose:s}}var fc=class extends li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pc=class extends li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Nv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ov=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Fv(i,e,t){let n=new Br,s=new he,r=new he,o=new $t,a=new fc({depthPacking:Pm}),l=new pc,c={},h=t.maxTextureSize,d={[Ri]:cn,[cn]:Ri,[wt]:wt},u=new ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:Nv,fragmentShader:Ov}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ut;g.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new lt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ku;let p=this.type;this.render=function(R,w,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let M=i.getRenderTarget(),T=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),W=i.state;W.setBlending(Si),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let K=p!==ii&&this.type===ii,k=p===ii&&this.type!==ii;for(let B=0,X=R.length;B<X;B++){let ee=R[B],Q=ee.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let j=Q.getFrameExtents();if(s.multiply(j),r.copy(Q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,Q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,Q.mapSize.y=r.y)),Q.map===null||K===!0||k===!0){let ae=this.type!==ii?{minFilter:an,magFilter:an}:{};Q.map!==null&&Q.map.dispose(),Q.map=new ai(s.x,s.y,ae),Q.map.texture.name=ee.name+".shadowMap",Q.camera.updateProjectionMatrix()}i.setRenderTarget(Q.map),i.clear();let ie=Q.getViewportCount();for(let ae=0;ae<ie;ae++){let Me=Q.getViewport(ae);o.set(r.x*Me.x,r.y*Me.y,r.x*Me.z,r.y*Me.w),W.viewport(o),Q.updateMatrices(ee,ae),n=Q.getFrustum(),_(w,D,Q.camera,ee,this.type)}Q.isPointLightShadow!==!0&&this.type===ii&&b(Q,D),Q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,T,N)};function b(R,w){let D=e.update(y);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new ai(s.x,s.y)),u.uniforms.shadow_pass.value=R.map.texture,u.uniforms.resolution.value=R.mapSize,u.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(w,null,D,u,y,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(w,null,D,f,y,null)}function x(R,w,D,M){let T=null,N=D.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(N!==void 0)T=N;else if(T=D.isPointLight===!0?l:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let W=T.uuid,K=w.uuid,k=c[W];k===void 0&&(k={},c[W]=k);let B=k[K];B===void 0&&(B=T.clone(),k[K]=B,w.addEventListener("dispose",E)),T=B}if(T.visible=w.visible,T.wireframe=w.wireframe,M===ii?T.side=w.shadowSide!==null?w.shadowSide:w.side:T.side=w.shadowSide!==null?w.shadowSide:d[w.side],T.alphaMap=w.alphaMap,T.alphaTest=w.alphaTest,T.map=w.map,T.clipShadows=w.clipShadows,T.clippingPlanes=w.clippingPlanes,T.clipIntersection=w.clipIntersection,T.displacementMap=w.displacementMap,T.displacementScale=w.displacementScale,T.displacementBias=w.displacementBias,T.wireframeLinewidth=w.wireframeLinewidth,T.linewidth=w.linewidth,D.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let W=i.properties.get(T);W.light=D}return T}function _(R,w,D,M,T){if(R.visible===!1)return;if(R.layers.test(w.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&T===ii)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,R.matrixWorld);let K=e.update(R),k=R.material;if(Array.isArray(k)){let B=K.groups;for(let X=0,ee=B.length;X<ee;X++){let Q=B[X],j=k[Q.materialIndex];if(j&&j.visible){let ie=x(R,j,M,T);R.onBeforeShadow(i,R,w,D,K,ie,Q),i.renderBufferDirect(D,null,K,ie,R,Q),R.onAfterShadow(i,R,w,D,K,ie,Q)}}}else if(k.visible){let B=x(R,k,M,T);R.onBeforeShadow(i,R,w,D,K,B,null),i.renderBufferDirect(D,null,K,B,R,null),R.onAfterShadow(i,R,w,D,K,B,null)}}let W=R.children;for(let K=0,k=W.length;K<k;K++)_(W[K],w,D,M,T)}function E(R){R.target.removeEventListener("dispose",E);for(let D in c){let M=c[D],T=R.target.uuid;T in M&&(M[T].dispose(),delete M[T])}}}function Bv(i,e,t){let n=t.isWebGL2;function s(){let U=!1,ye=new $t,ve=null,Fe=new $t(0,0,0,0);return{setMask:function(Ue){ve!==Ue&&!U&&(i.colorMask(Ue,Ue,Ue,Ue),ve=Ue)},setLocked:function(Ue){U=Ue},setClear:function(Ue,st,ot,Ht,Qt){Qt===!0&&(Ue*=Ht,st*=Ht,ot*=Ht),ye.set(Ue,st,ot,Ht),Fe.equals(ye)===!1&&(i.clearColor(Ue,st,ot,Ht),Fe.copy(ye))},reset:function(){U=!1,ve=null,Fe.set(-1,0,0,0)}}}function r(){let U=!1,ye=null,ve=null,Fe=null;return{setTest:function(Ue){Ue?_e(i.DEPTH_TEST):pe(i.DEPTH_TEST)},setMask:function(Ue){ye!==Ue&&!U&&(i.depthMask(Ue),ye=Ue)},setFunc:function(Ue){if(ve!==Ue){switch(Ue){case am:i.depthFunc(i.NEVER);break;case om:i.depthFunc(i.ALWAYS);break;case lm:i.depthFunc(i.LESS);break;case $a:i.depthFunc(i.LEQUAL);break;case cm:i.depthFunc(i.EQUAL);break;case hm:i.depthFunc(i.GEQUAL);break;case dm:i.depthFunc(i.GREATER);break;case um:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ve=Ue}},setLocked:function(Ue){U=Ue},setClear:function(Ue){Fe!==Ue&&(i.clearDepth(Ue),Fe=Ue)},reset:function(){U=!1,ye=null,ve=null,Fe=null}}}function o(){let U=!1,ye=null,ve=null,Fe=null,Ue=null,st=null,ot=null,Ht=null,Qt=null;return{setTest:function(pt){U||(pt?_e(i.STENCIL_TEST):pe(i.STENCIL_TEST))},setMask:function(pt){ye!==pt&&!U&&(i.stencilMask(pt),ye=pt)},setFunc:function(pt,en,Hn){(ve!==pt||Fe!==en||Ue!==Hn)&&(i.stencilFunc(pt,en,Hn),ve=pt,Fe=en,Ue=Hn)},setOp:function(pt,en,Hn){(st!==pt||ot!==en||Ht!==Hn)&&(i.stencilOp(pt,en,Hn),st=pt,ot=en,Ht=Hn)},setLocked:function(pt){U=pt},setClear:function(pt){Qt!==pt&&(i.clearStencil(pt),Qt=pt)},reset:function(){U=!1,ye=null,ve=null,Fe=null,Ue=null,st=null,ot=null,Ht=null,Qt=null}}}let a=new s,l=new r,c=new o,h=new WeakMap,d=new WeakMap,u={},f={},g=new WeakMap,y=[],m=null,p=!1,b=null,x=null,_=null,E=null,R=null,w=null,D=null,M=new Be(0,0,0),T=0,N=!1,W=null,K=null,k=null,B=null,X=null,ee=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,j=0,ie=i.getParameter(i.VERSION);ie.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(ie)[1]),Q=j>=1):ie.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),Q=j>=2);let ae=null,Me={},Z=i.getParameter(i.SCISSOR_BOX),re=i.getParameter(i.VIEWPORT),Te=new $t().fromArray(Z),Y=new $t().fromArray(re);function ne(U,ye,ve,Fe){let Ue=new Uint8Array(4),st=i.createTexture();i.bindTexture(U,st),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ot=0;ot<ve;ot++)n&&(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)?i.texImage3D(ye,0,i.RGBA,1,1,Fe,0,i.RGBA,i.UNSIGNED_BYTE,Ue):i.texImage2D(ye+ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ue);return st}let Ee={};Ee[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),Ee[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Ee[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ee[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),_e(i.DEPTH_TEST),l.setFunc($a),fe(!1),A(td),_e(i.CULL_FACE),z(Si);function _e(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function pe(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function Ce(U,ye){return f[U]!==ye?(i.bindFramebuffer(U,ye),f[U]=ye,n&&(U===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ye),U===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ye)),!0):!1}function P(U,ye){let ve=y,Fe=!1;if(U)if(ve=g.get(ye),ve===void 0&&(ve=[],g.set(ye,ve)),U.isWebGLMultipleRenderTargets){let Ue=U.texture;if(ve.length!==Ue.length||ve[0]!==i.COLOR_ATTACHMENT0){for(let st=0,ot=Ue.length;st<ot;st++)ve[st]=i.COLOR_ATTACHMENT0+st;ve.length=Ue.length,Fe=!0}}else ve[0]!==i.COLOR_ATTACHMENT0&&(ve[0]=i.COLOR_ATTACHMENT0,Fe=!0);else ve[0]!==i.BACK&&(ve[0]=i.BACK,Fe=!0);Fe&&(t.isWebGL2?i.drawBuffers(ve):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(ve))}function ue(U){return m!==U?(i.useProgram(U),m=U,!0):!1}let H={[Ji]:i.FUNC_ADD,[Wp]:i.FUNC_SUBTRACT,[Xp]:i.FUNC_REVERSE_SUBTRACT};if(n)H[rd]=i.MIN,H[ad]=i.MAX;else{let U=e.get("EXT_blend_minmax");U!==null&&(H[rd]=U.MIN_EXT,H[ad]=U.MAX_EXT)}let V={[Yp]:i.ZERO,[qp]:i.ONE,[Zp]:i.SRC_COLOR,[Kl]:i.SRC_ALPHA,[tm]:i.SRC_ALPHA_SATURATE,[Qp]:i.DST_COLOR,[Jp]:i.DST_ALPHA,[Kp]:i.ONE_MINUS_SRC_COLOR,[Jl]:i.ONE_MINUS_SRC_ALPHA,[em]:i.ONE_MINUS_DST_COLOR,[jp]:i.ONE_MINUS_DST_ALPHA,[nm]:i.CONSTANT_COLOR,[im]:i.ONE_MINUS_CONSTANT_COLOR,[sm]:i.CONSTANT_ALPHA,[rm]:i.ONE_MINUS_CONSTANT_ALPHA};function z(U,ye,ve,Fe,Ue,st,ot,Ht,Qt,pt){if(U===Si){p===!0&&(pe(i.BLEND),p=!1);return}if(p===!1&&(_e(i.BLEND),p=!0),U!==$p){if(U!==b||pt!==N){if((x!==Ji||R!==Ji)&&(i.blendEquation(i.FUNC_ADD),x=Ji,R=Ji),pt)switch(U){case Js:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nd:i.blendFunc(i.ONE,i.ONE);break;case id:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sd:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nd:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case id:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sd:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}_=null,E=null,w=null,D=null,M.set(0,0,0),T=0,b=U,N=pt}return}Ue=Ue||ye,st=st||ve,ot=ot||Fe,(ye!==x||Ue!==R)&&(i.blendEquationSeparate(H[ye],H[Ue]),x=ye,R=Ue),(ve!==_||Fe!==E||st!==w||ot!==D)&&(i.blendFuncSeparate(V[ve],V[Fe],V[st],V[ot]),_=ve,E=Fe,w=st,D=ot),(Ht.equals(M)===!1||Qt!==T)&&(i.blendColor(Ht.r,Ht.g,Ht.b,Qt),M.copy(Ht),T=Qt),b=U,N=!1}function xe(U,ye){U.side===wt?pe(i.CULL_FACE):_e(i.CULL_FACE);let ve=U.side===cn;ye&&(ve=!ve),fe(ve),U.blending===Js&&U.transparent===!1?z(Si):z(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),l.setFunc(U.depthFunc),l.setTest(U.depthTest),l.setMask(U.depthWrite),a.setMask(U.colorWrite);let Fe=U.stencilWrite;c.setTest(Fe),Fe&&(c.setMask(U.stencilWriteMask),c.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),c.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),O(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?_e(i.SAMPLE_ALPHA_TO_COVERAGE):pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function fe(U){W!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),W=U)}function A(U){U!==Vp?(_e(i.CULL_FACE),U!==K&&(U===td?i.cullFace(i.BACK):U===Gp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pe(i.CULL_FACE),K=U}function S(U){U!==k&&(Q&&i.lineWidth(U),k=U)}function O(U,ye,ve){U?(_e(i.POLYGON_OFFSET_FILL),(B!==ye||X!==ve)&&(i.polygonOffset(ye,ve),B=ye,X=ve)):pe(i.POLYGON_OFFSET_FILL)}function de(U){U?_e(i.SCISSOR_TEST):pe(i.SCISSOR_TEST)}function oe(U){U===void 0&&(U=i.TEXTURE0+ee-1),ae!==U&&(i.activeTexture(U),ae=U)}function se(U,ye,ve){ve===void 0&&(ae===null?ve=i.TEXTURE0+ee-1:ve=ae);let Fe=Me[ve];Fe===void 0&&(Fe={type:void 0,texture:void 0},Me[ve]=Fe),(Fe.type!==U||Fe.texture!==ye)&&(ae!==ve&&(i.activeTexture(ve),ae=ve),i.bindTexture(U,ye||Ee[U]),Fe.type=U,Fe.texture=ye)}function De(){let U=Me[ae];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Ae(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pe(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Oe(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ge(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function le(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Je(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function L(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ce(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function we(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function me(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ke(U){Te.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Te.copy(U))}function je(U){Y.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Y.copy(U))}function nt(U,ye){let ve=d.get(ye);ve===void 0&&(ve=new WeakMap,d.set(ye,ve));let Fe=ve.get(U);Fe===void 0&&(Fe=i.getUniformBlockIndex(ye,U.name),ve.set(U,Fe))}function qe(U,ye){let Fe=d.get(ye).get(U);h.get(ye)!==Fe&&(i.uniformBlockBinding(ye,Fe,U.__bindingPointIndex),h.set(ye,Fe))}function be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ae=null,Me={},f={},g=new WeakMap,y=[],m=null,p=!1,b=null,x=null,_=null,E=null,R=null,w=null,D=null,M=new Be(0,0,0),T=0,N=!1,W=null,K=null,k=null,B=null,X=null,Te.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:_e,disable:pe,bindFramebuffer:Ce,drawBuffers:P,useProgram:ue,setBlending:z,setMaterial:xe,setFlipSided:fe,setCullFace:A,setLineWidth:S,setPolygonOffset:O,setScissorTest:de,activeTexture:oe,bindTexture:se,unbindTexture:De,compressedTexImage2D:Ae,compressedTexImage3D:Pe,texImage2D:we,texImage3D:me,updateUBOMapping:nt,uniformBlockBinding:qe,texStorage2D:L,texStorage3D:ce,texSubImage2D:Oe,texSubImage3D:Ge,compressedTexSubImage2D:le,compressedTexSubImage3D:Je,scissor:ke,viewport:je,reset:be}}function zv(i,e,t,n,s,r,o){let a=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,S){return f?new OffscreenCanvas(A,S):ja("canvas")}function y(A,S,O,de){let oe=1;if((A.width>de||A.height>de)&&(oe=de/Math.max(A.width,A.height)),oe<1||S===!0)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){let se=S?Ja:Math.floor,De=se(oe*A.width),Ae=se(oe*A.height);d===void 0&&(d=g(De,Ae));let Pe=O?g(De,Ae):d;return Pe.width=De,Pe.height=Ae,Pe.getContext("2d").drawImage(A,0,0,De,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+A.width+"x"+A.height+") to ("+De+"x"+Ae+")."),Pe}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+A.width+"x"+A.height+")."),A;return A}function m(A){return nc(A.width)&&nc(A.height)}function p(A){return a?!1:A.wrapS!==Nn||A.wrapT!==Nn||A.minFilter!==an&&A.minFilter!==yn}function b(A,S){return A.generateMipmaps&&S&&A.minFilter!==an&&A.minFilter!==yn}function x(A){i.generateMipmap(A)}function _(A,S,O,de,oe=!1){if(a===!1)return S;if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let se=S;if(S===i.RED&&(O===i.FLOAT&&(se=i.R32F),O===i.HALF_FLOAT&&(se=i.R16F),O===i.UNSIGNED_BYTE&&(se=i.R8)),S===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(se=i.R8UI),O===i.UNSIGNED_SHORT&&(se=i.R16UI),O===i.UNSIGNED_INT&&(se=i.R32UI),O===i.BYTE&&(se=i.R8I),O===i.SHORT&&(se=i.R16I),O===i.INT&&(se=i.R32I)),S===i.RG&&(O===i.FLOAT&&(se=i.RG32F),O===i.HALF_FLOAT&&(se=i.RG16F),O===i.UNSIGNED_BYTE&&(se=i.RG8)),S===i.RGBA){let De=oe?Ya:ut.getTransfer(de);O===i.FLOAT&&(se=i.RGBA32F),O===i.HALF_FLOAT&&(se=i.RGBA16F),O===i.UNSIGNED_BYTE&&(se=De===yt?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function E(A,S,O){return b(A,O)===!0||A.isFramebufferTexture&&A.minFilter!==an&&A.minFilter!==yn?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function R(A){return A===an||A===od||A===ml?i.NEAREST:i.LINEAR}function w(A){let S=A.target;S.removeEventListener("dispose",w),M(S),S.isVideoTexture&&h.delete(S)}function D(A){let S=A.target;S.removeEventListener("dispose",D),N(S)}function M(A){let S=n.get(A);if(S.__webglInit===void 0)return;let O=A.source,de=u.get(O);if(de){let oe=de[S.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&T(A),Object.keys(de).length===0&&u.delete(O)}n.remove(A)}function T(A){let S=n.get(A);i.deleteTexture(S.__webglTexture);let O=A.source,de=u.get(O);delete de[S.__cacheKey],o.memory.textures--}function N(A){let S=A.texture,O=n.get(A),de=n.get(S);if(de.__webglTexture!==void 0&&(i.deleteTexture(de.__webglTexture),o.memory.textures--),A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(O.__webglFramebuffer[oe]))for(let se=0;se<O.__webglFramebuffer[oe].length;se++)i.deleteFramebuffer(O.__webglFramebuffer[oe][se]);else i.deleteFramebuffer(O.__webglFramebuffer[oe]);O.__webglDepthbuffer&&i.deleteRenderbuffer(O.__webglDepthbuffer[oe])}else{if(Array.isArray(O.__webglFramebuffer))for(let oe=0;oe<O.__webglFramebuffer.length;oe++)i.deleteFramebuffer(O.__webglFramebuffer[oe]);else i.deleteFramebuffer(O.__webglFramebuffer);if(O.__webglDepthbuffer&&i.deleteRenderbuffer(O.__webglDepthbuffer),O.__webglMultisampledFramebuffer&&i.deleteFramebuffer(O.__webglMultisampledFramebuffer),O.__webglColorRenderbuffer)for(let oe=0;oe<O.__webglColorRenderbuffer.length;oe++)O.__webglColorRenderbuffer[oe]&&i.deleteRenderbuffer(O.__webglColorRenderbuffer[oe]);O.__webglDepthRenderbuffer&&i.deleteRenderbuffer(O.__webglDepthRenderbuffer)}if(A.isWebGLMultipleRenderTargets)for(let oe=0,se=S.length;oe<se;oe++){let De=n.get(S[oe]);De.__webglTexture&&(i.deleteTexture(De.__webglTexture),o.memory.textures--),n.remove(S[oe])}n.remove(S),n.remove(A)}let W=0;function K(){W=0}function k(){let A=W;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),W+=1,A}function B(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function X(A,S){let O=n.get(A);if(A.isVideoTexture&&xe(A),A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){let de=A.image;if(de===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Te(O,A,S);return}}t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+S)}function ee(A,S){let O=n.get(A);if(A.version>0&&O.__version!==A.version){Te(O,A,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+S)}function Q(A,S){let O=n.get(A);if(A.version>0&&O.__version!==A.version){Te(O,A,S);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+S)}function j(A,S){let O=n.get(A);if(A.version>0&&O.__version!==A.version){Y(O,A,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+S)}let ie={[Ur]:i.REPEAT,[Nn]:i.CLAMP_TO_EDGE,[ec]:i.MIRRORED_REPEAT},ae={[an]:i.NEAREST,[od]:i.NEAREST_MIPMAP_NEAREST,[ml]:i.NEAREST_MIPMAP_LINEAR,[yn]:i.LINEAR,[_m]:i.LINEAR_MIPMAP_NEAREST,[Nr]:i.LINEAR_MIPMAP_LINEAR},Me={[Im]:i.NEVER,[Fm]:i.ALWAYS,[Dm]:i.LESS,[Xu]:i.LEQUAL,[km]:i.EQUAL,[Om]:i.GEQUAL,[Um]:i.GREATER,[Nm]:i.NOTEQUAL};function Z(A,S,O){if(O?(i.texParameteri(A,i.TEXTURE_WRAP_S,ie[S.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,ie[S.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,ie[S.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,ae[S.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,ae[S.minFilter])):(i.texParameteri(A,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(A,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(S.wrapS!==Nn||S.wrapT!==Nn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(A,i.TEXTURE_MAG_FILTER,R(S.magFilter)),i.texParameteri(A,i.TEXTURE_MIN_FILTER,R(S.minFilter)),S.minFilter!==an&&S.minFilter!==yn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),S.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Me[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let de=e.get("EXT_texture_filter_anisotropic");if(S.magFilter===an||S.minFilter!==ml&&S.minFilter!==Nr||S.type===wi&&e.has("OES_texture_float_linear")===!1||a===!1&&S.type===Or&&e.has("OES_texture_half_float_linear")===!1)return;(S.anisotropy>1||n.get(S).__currentAnisotropy)&&(i.texParameterf(A,de.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy)}}function re(A,S){let O=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",w));let de=S.source,oe=u.get(de);oe===void 0&&(oe={},u.set(de,oe));let se=B(S);if(se!==A.__cacheKey){oe[se]===void 0&&(oe[se]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),oe[se].usedTimes++;let De=oe[A.__cacheKey];De!==void 0&&(oe[A.__cacheKey].usedTimes--,De.usedTimes===0&&T(S)),A.__cacheKey=se,A.__webglTexture=oe[se].texture}return O}function Te(A,S,O){let de=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(de=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(de=i.TEXTURE_3D);let oe=re(A,S),se=S.source;t.bindTexture(de,A.__webglTexture,i.TEXTURE0+O);let De=n.get(se);if(se.version!==De.__version||oe===!0){t.activeTexture(i.TEXTURE0+O);let Ae=ut.getPrimaries(ut.workingColorSpace),Pe=S.colorSpace===vn?null:ut.getPrimaries(S.colorSpace),Oe=S.colorSpace===vn||Ae===Pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let Ge=p(S)&&m(S.image)===!1,le=y(S.image,Ge,!1,s.maxTextureSize);le=fe(S,le);let Je=m(le)||a,L=r.convert(S.format,S.colorSpace),ce=r.convert(S.type),we=_(S.internalFormat,L,ce,S.colorSpace,S.isVideoTexture);Z(de,S,Je);let me,ke=S.mipmaps,je=a&&S.isVideoTexture!==!0&&we!==Gu,nt=De.__version===void 0||oe===!0,qe=E(S,le,Je);if(S.isDepthTexture)we=i.DEPTH_COMPONENT,a?S.type===wi?we=i.DEPTH_COMPONENT32F:S.type===Mi?we=i.DEPTH_COMPONENT24:S.type===es?we=i.DEPTH24_STENCIL8:we=i.DEPTH_COMPONENT16:S.type===wi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),S.format===ts&&we===i.DEPTH_COMPONENT&&S.type!==Oc&&S.type!==Mi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),S.type=Mi,ce=r.convert(S.type)),S.format===ir&&we===i.DEPTH_COMPONENT&&(we=i.DEPTH_STENCIL,S.type!==es&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),S.type=es,ce=r.convert(S.type))),nt&&(je?t.texStorage2D(i.TEXTURE_2D,1,we,le.width,le.height):t.texImage2D(i.TEXTURE_2D,0,we,le.width,le.height,0,L,ce,null));else if(S.isDataTexture)if(ke.length>0&&Je){je&&nt&&t.texStorage2D(i.TEXTURE_2D,qe,we,ke[0].width,ke[0].height);for(let be=0,U=ke.length;be<U;be++)me=ke[be],je?t.texSubImage2D(i.TEXTURE_2D,be,0,0,me.width,me.height,L,ce,me.data):t.texImage2D(i.TEXTURE_2D,be,we,me.width,me.height,0,L,ce,me.data);S.generateMipmaps=!1}else je?(nt&&t.texStorage2D(i.TEXTURE_2D,qe,we,le.width,le.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,le.width,le.height,L,ce,le.data)):t.texImage2D(i.TEXTURE_2D,0,we,le.width,le.height,0,L,ce,le.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){je&&nt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,we,ke[0].width,ke[0].height,le.depth);for(let be=0,U=ke.length;be<U;be++)me=ke[be],S.format!==On?L!==null?je?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,0,me.width,me.height,le.depth,L,me.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,be,we,me.width,me.height,le.depth,0,me.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?t.texSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,0,me.width,me.height,le.depth,L,ce,me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,be,we,me.width,me.height,le.depth,0,L,ce,me.data)}else{je&&nt&&t.texStorage2D(i.TEXTURE_2D,qe,we,ke[0].width,ke[0].height);for(let be=0,U=ke.length;be<U;be++)me=ke[be],S.format!==On?L!==null?je?t.compressedTexSubImage2D(i.TEXTURE_2D,be,0,0,me.width,me.height,L,me.data):t.compressedTexImage2D(i.TEXTURE_2D,be,we,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?t.texSubImage2D(i.TEXTURE_2D,be,0,0,me.width,me.height,L,ce,me.data):t.texImage2D(i.TEXTURE_2D,be,we,me.width,me.height,0,L,ce,me.data)}else if(S.isDataArrayTexture)je?(nt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,we,le.width,le.height,le.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,L,ce,le.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,we,le.width,le.height,le.depth,0,L,ce,le.data);else if(S.isData3DTexture)je?(nt&&t.texStorage3D(i.TEXTURE_3D,qe,we,le.width,le.height,le.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,L,ce,le.data)):t.texImage3D(i.TEXTURE_3D,0,we,le.width,le.height,le.depth,0,L,ce,le.data);else if(S.isFramebufferTexture){if(nt)if(je)t.texStorage2D(i.TEXTURE_2D,qe,we,le.width,le.height);else{let be=le.width,U=le.height;for(let ye=0;ye<qe;ye++)t.texImage2D(i.TEXTURE_2D,ye,we,be,U,0,L,ce,null),be>>=1,U>>=1}}else if(ke.length>0&&Je){je&&nt&&t.texStorage2D(i.TEXTURE_2D,qe,we,ke[0].width,ke[0].height);for(let be=0,U=ke.length;be<U;be++)me=ke[be],je?t.texSubImage2D(i.TEXTURE_2D,be,0,0,L,ce,me):t.texImage2D(i.TEXTURE_2D,be,we,L,ce,me);S.generateMipmaps=!1}else je?(nt&&t.texStorage2D(i.TEXTURE_2D,qe,we,le.width,le.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,L,ce,le)):t.texImage2D(i.TEXTURE_2D,0,we,L,ce,le);b(S,Je)&&x(de),De.__version=se.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function Y(A,S,O){if(S.image.length!==6)return;let de=re(A,S),oe=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+O);let se=n.get(oe);if(oe.version!==se.__version||de===!0){t.activeTexture(i.TEXTURE0+O);let De=ut.getPrimaries(ut.workingColorSpace),Ae=S.colorSpace===vn?null:ut.getPrimaries(S.colorSpace),Pe=S.colorSpace===vn||De===Ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let Oe=S.isCompressedTexture||S.image[0].isCompressedTexture,Ge=S.image[0]&&S.image[0].isDataTexture,le=[];for(let be=0;be<6;be++)!Oe&&!Ge?le[be]=y(S.image[be],!1,!0,s.maxCubemapSize):le[be]=Ge?S.image[be].image:S.image[be],le[be]=fe(S,le[be]);let Je=le[0],L=m(Je)||a,ce=r.convert(S.format,S.colorSpace),we=r.convert(S.type),me=_(S.internalFormat,ce,we,S.colorSpace),ke=a&&S.isVideoTexture!==!0,je=se.__version===void 0||de===!0,nt=E(S,Je,L);Z(i.TEXTURE_CUBE_MAP,S,L);let qe;if(Oe){ke&&je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,nt,me,Je.width,Je.height);for(let be=0;be<6;be++){qe=le[be].mipmaps;for(let U=0;U<qe.length;U++){let ye=qe[U];S.format!==On?ce!==null?ke?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,U,0,0,ye.width,ye.height,ce,ye.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,U,me,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,U,0,0,ye.width,ye.height,ce,we,ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,U,me,ye.width,ye.height,0,ce,we,ye.data)}}}else{qe=S.mipmaps,ke&&je&&(qe.length>0&&nt++,t.texStorage2D(i.TEXTURE_CUBE_MAP,nt,me,le[0].width,le[0].height));for(let be=0;be<6;be++)if(Ge){ke?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,le[be].width,le[be].height,ce,we,le[be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,me,le[be].width,le[be].height,0,ce,we,le[be].data);for(let U=0;U<qe.length;U++){let ve=qe[U].image[be].image;ke?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,U+1,0,0,ve.width,ve.height,ce,we,ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,U+1,me,ve.width,ve.height,0,ce,we,ve.data)}}else{ke?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,ce,we,le[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,me,ce,we,le[be]);for(let U=0;U<qe.length;U++){let ye=qe[U];ke?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,U+1,0,0,ce,we,ye.image[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,U+1,me,ce,we,ye.image[be])}}}b(S,L)&&x(i.TEXTURE_CUBE_MAP),se.__version=oe.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function ne(A,S,O,de,oe,se){let De=r.convert(O.format,O.colorSpace),Ae=r.convert(O.type),Pe=_(O.internalFormat,De,Ae,O.colorSpace);if(!n.get(S).__hasExternalTextures){let Ge=Math.max(1,S.width>>se),le=Math.max(1,S.height>>se);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,se,Pe,Ge,le,S.depth,0,De,Ae,null):t.texImage2D(oe,se,Pe,Ge,le,0,De,Ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),z(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,oe,n.get(O).__webglTexture,0,V(S)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,de,oe,n.get(O).__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ee(A,S,O){if(i.bindRenderbuffer(i.RENDERBUFFER,A),S.depthBuffer&&!S.stencilBuffer){let de=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(O||z(S)){let oe=S.depthTexture;oe&&oe.isDepthTexture&&(oe.type===wi?de=i.DEPTH_COMPONENT32F:oe.type===Mi&&(de=i.DEPTH_COMPONENT24));let se=V(S);z(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se,de,S.width,S.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,se,de,S.width,S.height)}else i.renderbufferStorage(i.RENDERBUFFER,de,S.width,S.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,A)}else if(S.depthBuffer&&S.stencilBuffer){let de=V(S);O&&z(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,de,i.DEPTH24_STENCIL8,S.width,S.height):z(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de,i.DEPTH24_STENCIL8,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,A)}else{let de=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let oe=0;oe<de.length;oe++){let se=de[oe],De=r.convert(se.format,se.colorSpace),Ae=r.convert(se.type),Pe=_(se.internalFormat,De,Ae,se.colorSpace),Oe=V(S);O&&z(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,Pe,S.width,S.height):z(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Oe,Pe,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Pe,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _e(A,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),X(S.depthTexture,0);let de=n.get(S.depthTexture).__webglTexture,oe=V(S);if(S.depthTexture.format===ts)z(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,de,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,de,0);else if(S.depthTexture.format===ir)z(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,de,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,de,0);else throw new Error("Unknown depthTexture format")}function pe(A){let S=n.get(A),O=A.isWebGLCubeRenderTarget===!0;if(A.depthTexture&&!S.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");_e(S.__webglFramebuffer,A)}else if(O){S.__webglDepthbuffer=[];for(let de=0;de<6;de++)t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[de]),S.__webglDepthbuffer[de]=i.createRenderbuffer(),Ee(S.__webglDepthbuffer[de],A,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=i.createRenderbuffer(),Ee(S.__webglDepthbuffer,A,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(A,S,O){let de=n.get(A);S!==void 0&&ne(de.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&pe(A)}function P(A){let S=A.texture,O=n.get(A),de=n.get(S);A.addEventListener("dispose",D),A.isWebGLMultipleRenderTargets!==!0&&(de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture()),de.__version=S.version,o.memory.textures++);let oe=A.isWebGLCubeRenderTarget===!0,se=A.isWebGLMultipleRenderTargets===!0,De=m(A)||a;if(oe){O.__webglFramebuffer=[];for(let Ae=0;Ae<6;Ae++)if(a&&S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer[Ae]=[];for(let Pe=0;Pe<S.mipmaps.length;Pe++)O.__webglFramebuffer[Ae][Pe]=i.createFramebuffer()}else O.__webglFramebuffer[Ae]=i.createFramebuffer()}else{if(a&&S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer=[];for(let Ae=0;Ae<S.mipmaps.length;Ae++)O.__webglFramebuffer[Ae]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(se)if(s.drawBuffers){let Ae=A.texture;for(let Pe=0,Oe=Ae.length;Pe<Oe;Pe++){let Ge=n.get(Ae[Pe]);Ge.__webglTexture===void 0&&(Ge.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&A.samples>0&&z(A)===!1){let Ae=se?S:[S];O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let Pe=0;Pe<Ae.length;Pe++){let Oe=Ae[Pe];O.__webglColorRenderbuffer[Pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[Pe]);let Ge=r.convert(Oe.format,Oe.colorSpace),le=r.convert(Oe.type),Je=_(Oe.internalFormat,Ge,le,Oe.colorSpace,A.isXRRenderTarget===!0),L=V(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,L,Je,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,O.__webglColorRenderbuffer[Pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),Ee(O.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(oe){t.bindTexture(i.TEXTURE_CUBE_MAP,de.__webglTexture),Z(i.TEXTURE_CUBE_MAP,S,De);for(let Ae=0;Ae<6;Ae++)if(a&&S.mipmaps&&S.mipmaps.length>0)for(let Pe=0;Pe<S.mipmaps.length;Pe++)ne(O.__webglFramebuffer[Ae][Pe],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Pe);else ne(O.__webglFramebuffer[Ae],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0);b(S,De)&&x(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(se){let Ae=A.texture;for(let Pe=0,Oe=Ae.length;Pe<Oe;Pe++){let Ge=Ae[Pe],le=n.get(Ge);t.bindTexture(i.TEXTURE_2D,le.__webglTexture),Z(i.TEXTURE_2D,Ge,De),ne(O.__webglFramebuffer,A,Ge,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,0),b(Ge,De)&&x(i.TEXTURE_2D)}t.unbindTexture()}else{let Ae=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(a?Ae=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(Ae,de.__webglTexture),Z(Ae,S,De),a&&S.mipmaps&&S.mipmaps.length>0)for(let Pe=0;Pe<S.mipmaps.length;Pe++)ne(O.__webglFramebuffer[Pe],A,S,i.COLOR_ATTACHMENT0,Ae,Pe);else ne(O.__webglFramebuffer,A,S,i.COLOR_ATTACHMENT0,Ae,0);b(S,De)&&x(Ae),t.unbindTexture()}A.depthBuffer&&pe(A)}function ue(A){let S=m(A)||a,O=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let de=0,oe=O.length;de<oe;de++){let se=O[de];if(b(se,S)){let De=A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Ae=n.get(se).__webglTexture;t.bindTexture(De,Ae),x(De),t.unbindTexture()}}}function H(A){if(a&&A.samples>0&&z(A)===!1){let S=A.isWebGLMultipleRenderTargets?A.texture:[A.texture],O=A.width,de=A.height,oe=i.COLOR_BUFFER_BIT,se=[],De=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=n.get(A),Pe=A.isWebGLMultipleRenderTargets===!0;if(Pe)for(let Oe=0;Oe<S.length;Oe++)t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Oe=0;Oe<S.length;Oe++){se.push(i.COLOR_ATTACHMENT0+Oe),A.depthBuffer&&se.push(De);let Ge=Ae.__ignoreDepthValues!==void 0?Ae.__ignoreDepthValues:!1;if(Ge===!1&&(A.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),Pe&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Oe]),Ge===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[De]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[De])),Pe){let le=n.get(S[Oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,le,0)}i.blitFramebuffer(0,0,O,de,0,0,O,de,oe,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,se)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Pe)for(let Oe=0;Oe<S.length;Oe++){t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Oe]);let Ge=n.get(S[Oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.TEXTURE_2D,Ge,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}}function V(A){return Math.min(s.maxSamples,A.samples)}function z(A){let S=n.get(A);return a&&A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function xe(A){let S=o.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function fe(A,S){let O=A.colorSpace,de=A.format,oe=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||A.format===tc||O!==ri&&O!==vn&&(ut.getTransfer(O)===yt?a===!1?e.has("EXT_sRGB")===!0&&de===On?(A.format=tc,A.minFilter=yn,A.generateMipmaps=!1):S=Qa.sRGBToLinear(S):(de!==On||oe!==Ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),S}this.allocateTextureUnit=k,this.resetTextureUnits=K,this.setTexture2D=X,this.setTexture2DArray=ee,this.setTexture3D=Q,this.setTextureCube=j,this.rebindTextures=Ce,this.setupRenderTarget=P,this.updateRenderTargetMipmap=ue,this.updateMultisampleRenderTarget=H,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=z}function Hv(i,e,t){let n=t.isWebGL2;function s(r,o=vn){let a,l=ut.getTransfer(o);if(r===Ti)return i.UNSIGNED_BYTE;if(r===Fu)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Bu)return i.UNSIGNED_SHORT_5_5_5_1;if(r===bm)return i.BYTE;if(r===Mm)return i.SHORT;if(r===Oc)return i.UNSIGNED_SHORT;if(r===Ou)return i.INT;if(r===Mi)return i.UNSIGNED_INT;if(r===wi)return i.FLOAT;if(r===Or)return n?i.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===wm)return i.ALPHA;if(r===On)return i.RGBA;if(r===Sm)return i.LUMINANCE;if(r===Em)return i.LUMINANCE_ALPHA;if(r===ts)return i.DEPTH_COMPONENT;if(r===ir)return i.DEPTH_STENCIL;if(r===tc)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Tm)return i.RED;if(r===zu)return i.RED_INTEGER;if(r===Am)return i.RG;if(r===Hu)return i.RG_INTEGER;if(r===Vu)return i.RGBA_INTEGER;if(r===gl||r===xl||r===yl||r===vl)if(l===yt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===gl)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===xl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===yl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===vl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===gl)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===xl)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===yl)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===vl)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===ld||r===cd||r===hd||r===dd)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===ld)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===cd)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===hd)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===dd)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Gu)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===ud||r===fd)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===ud)return l===yt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===fd)return l===yt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===pd||r===md||r===gd||r===xd||r===yd||r===vd||r===_d||r===bd||r===Md||r===wd||r===Sd||r===Ed||r===Td||r===Ad)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===pd)return l===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===md)return l===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===gd)return l===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===xd)return l===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===yd)return l===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===vd)return l===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===_d)return l===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===bd)return l===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Md)return l===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===wd)return l===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Sd)return l===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Ed)return l===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Td)return l===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Ad)return l===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===_l||r===Rd||r===Cd)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===_l)return l===yt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Rd)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Cd)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Rm||r===Pd||r===Ld||r===Id)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===_l)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Pd)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Ld)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Id)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===es?n?i.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var mc=class extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ot=class extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vv={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Vv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ot;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},gc=class extends Gn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,y=t.getContextAttributes(),m=null,p=null,b=[],x=[],_=new he,E=null,R=new Xt;R.layers.enable(1),R.viewport=new $t;let w=new Xt;w.layers.enable(2),w.viewport=new $t;let D=[R,w],M=new mc;M.layers.enable(1),M.layers.enable(2);let T=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let re=b[Z];return re===void 0&&(re=new Ir,b[Z]=re),re.getTargetRaySpace()},this.getControllerGrip=function(Z){let re=b[Z];return re===void 0&&(re=new Ir,b[Z]=re),re.getGripSpace()},this.getHand=function(Z){let re=b[Z];return re===void 0&&(re=new Ir,b[Z]=re),re.getHandSpace()};function W(Z){let re=x.indexOf(Z.inputSource);if(re===-1)return;let Te=b[re];Te!==void 0&&(Te.update(Z.inputSource,Z.frame,c||o),Te.dispatchEvent({type:Z.type,data:Z.inputSource}))}function K(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",k);for(let Z=0;Z<b.length;Z++){let re=x[Z];re!==null&&(x[Z]=null,b[Z].disconnect(re))}T=null,N=null,e.setRenderTarget(m),f=null,u=null,d=null,s=null,p=null,Me.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(_.width,_.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",K),s.addEventListener("inputsourceschange",k),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(_),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let re={antialias:s.renderState.layers===void 0?y.antialias:!0,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),p=new ai(f.framebufferWidth,f.framebufferHeight,{format:On,type:Ti,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let re=null,Te=null,Y=null;y.depth&&(Y=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=y.stencil?ir:ts,Te=y.stencil?es:Mi);let ne={colorFormat:t.RGBA8,depthFormat:Y,scaleFactor:r};d=new XRWebGLBinding(s,t),u=d.createProjectionLayer(ne),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),p=new ai(u.textureWidth,u.textureHeight,{format:On,type:Ti,depthTexture:new uo(u.textureWidth,u.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0});let Ee=e.properties.get(p);Ee.__ignoreDepthValues=u.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Me.setContext(s),Me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function k(Z){for(let re=0;re<Z.removed.length;re++){let Te=Z.removed[re],Y=x.indexOf(Te);Y>=0&&(x[Y]=null,b[Y].disconnect(Te))}for(let re=0;re<Z.added.length;re++){let Te=Z.added[re],Y=x.indexOf(Te);if(Y===-1){for(let Ee=0;Ee<b.length;Ee++)if(Ee>=x.length){x.push(Te),Y=Ee;break}else if(x[Ee]===null){x[Ee]=Te,Y=Ee;break}if(Y===-1)break}let ne=b[Y];ne&&ne.connect(Te)}}let B=new I,X=new I;function ee(Z,re,Te){B.setFromMatrixPosition(re.matrixWorld),X.setFromMatrixPosition(Te.matrixWorld);let Y=B.distanceTo(X),ne=re.projectionMatrix.elements,Ee=Te.projectionMatrix.elements,_e=ne[14]/(ne[10]-1),pe=ne[14]/(ne[10]+1),Ce=(ne[9]+1)/ne[5],P=(ne[9]-1)/ne[5],ue=(ne[8]-1)/ne[0],H=(Ee[8]+1)/Ee[0],V=_e*ue,z=_e*H,xe=Y/(-ue+H),fe=xe*-ue;re.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(fe),Z.translateZ(xe),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert();let A=_e+xe,S=pe+xe,O=V-fe,de=z+(Y-fe),oe=Ce*pe/S*A,se=P*pe/S*A;Z.projectionMatrix.makePerspective(O,de,oe,se,A,S),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}function Q(Z,re){re===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(re.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;M.near=w.near=R.near=Z.near,M.far=w.far=R.far=Z.far,(T!==M.near||N!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),T=M.near,N=M.far);let re=Z.parent,Te=M.cameras;Q(M,re);for(let Y=0;Y<Te.length;Y++)Q(Te[Y],re);Te.length===2?ee(M,R,w):M.projectionMatrix.copy(R.projectionMatrix),j(Z,M,re)};function j(Z,re,Te){Te===null?Z.matrix.copy(re.matrixWorld):(Z.matrix.copy(Te.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(re.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(re.projectionMatrix),Z.projectionMatrixInverse.copy(re.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Fr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)};let ie=null;function ae(Z,re){if(h=re.getViewerPose(c||o),g=re,h!==null){let Te=h.views;f!==null&&(e.setRenderTargetFramebuffer(p,f.framebuffer),e.setRenderTarget(p));let Y=!1;Te.length!==M.cameras.length&&(M.cameras.length=0,Y=!0);for(let ne=0;ne<Te.length;ne++){let Ee=Te[ne],_e=null;if(f!==null)_e=f.getViewport(Ee);else{let Ce=d.getViewSubImage(u,Ee);_e=Ce.viewport,ne===0&&(e.setRenderTargetTextures(p,Ce.colorTexture,u.ignoreDepthValues?void 0:Ce.depthStencilTexture),e.setRenderTarget(p))}let pe=D[ne];pe===void 0&&(pe=new Xt,pe.layers.enable(ne),pe.viewport=new $t,D[ne]=pe),pe.matrix.fromArray(Ee.transform.matrix),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.projectionMatrix.fromArray(Ee.projectionMatrix),pe.projectionMatrixInverse.copy(pe.projectionMatrix).invert(),pe.viewport.set(_e.x,_e.y,_e.width,_e.height),ne===0&&(M.matrix.copy(pe.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Y===!0&&M.cameras.push(pe)}}for(let Te=0;Te<b.length;Te++){let Y=x[Te],ne=b[Te];Y!==null&&ne!==void 0&&ne.update(Y,re,c||o)}ie&&ie(Z,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),g=null}let Me=new Ju;Me.setAnimationLoop(ae),this.setAnimationLoop=function(Z){ie=Z},this.dispose=function(){}}};function Gv(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ku(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,x,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,b,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===cn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===cn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p).envMap;if(b&&(m.envMap.value=b,m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let x=i._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*x,t(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),e.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===cn&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $v(i,e,t,n){let s={},r={},o=[],a=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(b,x){let _=x.program;n.uniformBlockBinding(b,_)}function c(b,x){let _=s[b.id];_===void 0&&(g(b),_=h(b),s[b.id]=_,b.addEventListener("dispose",m));let E=x.program;n.updateUBOMapping(b,E);let R=e.render.frame;r[b.id]!==R&&(u(b),r[b.id]=R)}function h(b){let x=d();b.__bindingPointIndex=x;let _=i.createBuffer(),E=b.__size,R=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,E,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,_),_}function d(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let x=s[b.id],_=b.uniforms,E=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let R=0,w=_.length;R<w;R++){let D=Array.isArray(_[R])?_[R]:[_[R]];for(let M=0,T=D.length;M<T;M++){let N=D[M];if(f(N,R,M,E)===!0){let W=N.__offset,K=Array.isArray(N.value)?N.value:[N.value],k=0;for(let B=0;B<K.length;B++){let X=K[B],ee=y(X);typeof X=="number"||typeof X=="boolean"?(N.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,W+k,N.__data)):X.isMatrix3?(N.__data[0]=X.elements[0],N.__data[1]=X.elements[1],N.__data[2]=X.elements[2],N.__data[3]=0,N.__data[4]=X.elements[3],N.__data[5]=X.elements[4],N.__data[6]=X.elements[5],N.__data[7]=0,N.__data[8]=X.elements[6],N.__data[9]=X.elements[7],N.__data[10]=X.elements[8],N.__data[11]=0):(X.toArray(N.__data,k),k+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,x,_,E){let R=b.value,w=x+"_"+_;if(E[w]===void 0)return typeof R=="number"||typeof R=="boolean"?E[w]=R:E[w]=R.clone(),!0;{let D=E[w];if(typeof R=="number"||typeof R=="boolean"){if(D!==R)return E[w]=R,!0}else if(D.equals(R)===!1)return D.copy(R),!0}return!1}function g(b){let x=b.uniforms,_=0,E=16;for(let w=0,D=x.length;w<D;w++){let M=Array.isArray(x[w])?x[w]:[x[w]];for(let T=0,N=M.length;T<N;T++){let W=M[T],K=Array.isArray(W.value)?W.value:[W.value];for(let k=0,B=K.length;k<B;k++){let X=K[k],ee=y(X),Q=_%E;Q!==0&&E-Q<ee.boundary&&(_+=E-Q),W.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=_,_+=ee.storage}}}let R=_%E;return R>0&&(_+=E-R),b.__size=_,b.__cache={},this}function y(b){let x={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(x.boundary=4,x.storage=4):b.isVector2?(x.boundary=8,x.storage=8):b.isVector3||b.isColor?(x.boundary=16,x.storage=12):b.isVector4?(x.boundary=16,x.storage=16):b.isMatrix3?(x.boundary=48,x.storage=48):b.isMatrix4?(x.boundary=64,x.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),x}function m(b){let x=b.target;x.removeEventListener("dispose",m);let _=o.indexOf(x.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var is=class{constructor(e={}){let{canvas:t=Qm(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let u;n!==null?u=n.getContextAttributes().alpha:u=o;let f=new Uint32Array(4),g=new Int32Array(4),y=null,m=null,p=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Et,this._useLegacyLights=!1,this.toneMapping=Ei,this.toneMappingExposure=1;let x=this,_=!1,E=0,R=0,w=null,D=-1,M=null,T=new $t,N=new $t,W=null,K=new Be(0),k=0,B=t.width,X=t.height,ee=1,Q=null,j=null,ie=new $t(0,0,B,X),ae=new $t(0,0,B,X),Me=!1,Z=new Br,re=!1,Te=!1,Y=null,ne=new kt,Ee=new he,_e=new I,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ce(){return w===null?ee:1}let P=n;function ue(C,F){for(let $=0;$<C.length;$++){let q=C[$],G=t.getContext(q,F);if(G!==null)return G}return null}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",U,!1),t.addEventListener("webglcontextcreationerror",ye,!1),P===null){let F=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&F.shift(),P=ue(F,C),P===null)throw ue(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&P instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),P.getShaderPrecisionFormat===void 0&&(P.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let H,V,z,xe,fe,A,S,O,de,oe,se,De,Ae,Pe,Oe,Ge,le,Je,L,ce,we,me,ke,je;function nt(){H=new cy(P),V=new iy(P,H,e),H.init(V),me=new Hv(P,H,V),z=new Bv(P,H,V),xe=new uy(P),fe=new Av,A=new zv(P,H,z,fe,V,me,xe),S=new ry(x),O=new ly(x),de=new _0(P,V),ke=new ty(P,H,de,V),oe=new hy(P,de,xe,ke),se=new gy(P,oe,de,xe),L=new my(P,V,A),Ge=new sy(fe),De=new Tv(x,S,O,H,V,ke,Ge),Ae=new Gv(x,fe),Pe=new Cv,Oe=new Uv(H,V),Je=new ey(x,S,O,z,se,u,l),le=new Fv(x,se,V),je=new $v(P,xe,V,z),ce=new ny(P,H,xe,V),we=new dy(P,H,xe,V),xe.programs=De.programs,x.capabilities=V,x.extensions=H,x.properties=fe,x.renderLists=Pe,x.shadowMap=le,x.state=z,x.info=xe}nt();let qe=new gc(x,P);this.xr=qe,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let C=H.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=H.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(C){C!==void 0&&(ee=C,this.setSize(B,X,!1))},this.getSize=function(C){return C.set(B,X)},this.setSize=function(C,F,$=!0){if(qe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=C,X=F,t.width=Math.floor(C*ee),t.height=Math.floor(F*ee),$===!0&&(t.style.width=C+"px",t.style.height=F+"px"),this.setViewport(0,0,C,F)},this.getDrawingBufferSize=function(C){return C.set(B*ee,X*ee).floor()},this.setDrawingBufferSize=function(C,F,$){B=C,X=F,ee=$,t.width=Math.floor(C*$),t.height=Math.floor(F*$),this.setViewport(0,0,C,F)},this.getCurrentViewport=function(C){return C.copy(T)},this.getViewport=function(C){return C.copy(ie)},this.setViewport=function(C,F,$,q){C.isVector4?ie.set(C.x,C.y,C.z,C.w):ie.set(C,F,$,q),z.viewport(T.copy(ie).multiplyScalar(ee).floor())},this.getScissor=function(C){return C.copy(ae)},this.setScissor=function(C,F,$,q){C.isVector4?ae.set(C.x,C.y,C.z,C.w):ae.set(C,F,$,q),z.scissor(N.copy(ae).multiplyScalar(ee).floor())},this.getScissorTest=function(){return Me},this.setScissorTest=function(C){z.setScissorTest(Me=C)},this.setOpaqueSort=function(C){Q=C},this.setTransparentSort=function(C){j=C},this.getClearColor=function(C){return C.copy(Je.getClearColor())},this.setClearColor=function(){Je.setClearColor.apply(Je,arguments)},this.getClearAlpha=function(){return Je.getClearAlpha()},this.setClearAlpha=function(){Je.setClearAlpha.apply(Je,arguments)},this.clear=function(C=!0,F=!0,$=!0){let q=0;if(C){let G=!1;if(w!==null){let Le=w.texture.format;G=Le===Vu||Le===Hu||Le===zu}if(G){let Le=w.texture.type,Ne=Le===Ti||Le===Mi||Le===Oc||Le===es||Le===Fu||Le===Bu,ze=Je.getClearColor(),Ve=Je.getClearAlpha(),Ze=ze.r,$e=ze.g,We=ze.b;Ne?(f[0]=Ze,f[1]=$e,f[2]=We,f[3]=Ve,P.clearBufferuiv(P.COLOR,0,f)):(g[0]=Ze,g[1]=$e,g[2]=We,g[3]=Ve,P.clearBufferiv(P.COLOR,0,g))}else q|=P.COLOR_BUFFER_BIT}F&&(q|=P.DEPTH_BUFFER_BIT),$&&(q|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",U,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Pe.dispose(),Oe.dispose(),fe.dispose(),S.dispose(),O.dispose(),se.dispose(),ke.dispose(),je.dispose(),De.dispose(),qe.dispose(),qe.removeEventListener("sessionstart",Qt),qe.removeEventListener("sessionend",pt),Y&&(Y.dispose(),Y=null),en.stop()};function be(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function U(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let C=xe.autoReset,F=le.enabled,$=le.autoUpdate,q=le.needsUpdate,G=le.type;nt(),xe.autoReset=C,le.enabled=F,le.autoUpdate=$,le.needsUpdate=q,le.type=G}function ye(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ve(C){let F=C.target;F.removeEventListener("dispose",ve),Fe(F)}function Fe(C){Ue(C),fe.remove(C)}function Ue(C){let F=fe.get(C).programs;F!==void 0&&(F.forEach(function($){De.releaseProgram($)}),C.isShaderMaterial&&De.releaseShaderCache(C))}this.renderBufferDirect=function(C,F,$,q,G,Le){F===null&&(F=pe);let Ne=G.isMesh&&G.matrixWorld.determinant()<0,ze=Rp(C,F,$,q,G);z.setMaterial(q,Ne);let Ve=$.index,Ze=1;if(q.wireframe===!0){if(Ve=oe.getWireframeAttribute($),Ve===void 0)return;Ze=2}let $e=$.drawRange,We=$.attributes.position,Pt=$e.start*Ze,dn=($e.start+$e.count)*Ze;Le!==null&&(Pt=Math.max(Pt,Le.start*Ze),dn=Math.min(dn,(Le.start+Le.count)*Ze)),Ve!==null?(Pt=Math.max(Pt,0),dn=Math.min(dn,Ve.count)):We!=null&&(Pt=Math.max(Pt,0),dn=Math.min(dn,We.count));let Vt=dn-Pt;if(Vt<0||Vt===1/0)return;ke.setup(G,q,ze,$,Ve);let qn,St=ce;if(Ve!==null&&(qn=de.get(Ve),St=we,St.setIndex(qn)),G.isMesh)q.wireframe===!0?(z.setLineWidth(q.wireframeLinewidth*Ce()),St.setMode(P.LINES)):St.setMode(P.TRIANGLES);else if(G.isLine){let Qe=q.linewidth;Qe===void 0&&(Qe=1),z.setLineWidth(Qe*Ce()),G.isLineSegments?St.setMode(P.LINES):G.isLineLoop?St.setMode(P.LINE_LOOP):St.setMode(P.LINE_STRIP)}else G.isPoints?St.setMode(P.POINTS):G.isSprite&&St.setMode(P.TRIANGLES);if(G.isBatchedMesh)St.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else if(G.isInstancedMesh)St.renderInstances(Pt,Vt,G.count);else if($.isInstancedBufferGeometry){let Qe=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,tl=Math.min($.instanceCount,Qe);St.renderInstances(Pt,Vt,tl)}else St.render(Pt,Vt)};function st(C,F,$){C.transparent===!0&&C.side===wt&&C.forceSinglePass===!1?(C.side=cn,C.needsUpdate=!0,ha(C,F,$),C.side=Ri,C.needsUpdate=!0,ha(C,F,$),C.side=wt):ha(C,F,$)}this.compile=function(C,F,$=null){$===null&&($=C),m=Oe.get($),m.init(),b.push(m),$.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),C!==$&&C.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),m.setupLights(x._useLegacyLights);let q=new Set;return C.traverse(function(G){let Le=G.material;if(Le)if(Array.isArray(Le))for(let Ne=0;Ne<Le.length;Ne++){let ze=Le[Ne];st(ze,$,G),q.add(ze)}else st(Le,$,G),q.add(Le)}),b.pop(),m=null,q},this.compileAsync=function(C,F,$=null){let q=this.compile(C,F,$);return new Promise(G=>{function Le(){if(q.forEach(function(Ne){fe.get(Ne).currentProgram.isReady()&&q.delete(Ne)}),q.size===0){G(C);return}setTimeout(Le,10)}H.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let ot=null;function Ht(C){ot&&ot(C)}function Qt(){en.stop()}function pt(){en.start()}let en=new Ju;en.setAnimationLoop(Ht),typeof self<"u"&&en.setContext(self),this.setAnimationLoop=function(C){ot=C,qe.setAnimationLoop(C),C===null?en.stop():en.start()},qe.addEventListener("sessionstart",Qt),qe.addEventListener("sessionend",pt),this.render=function(C,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),qe.enabled===!0&&qe.isPresenting===!0&&(qe.cameraAutoUpdate===!0&&qe.updateCamera(F),F=qe.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,F,w),m=Oe.get(C,b.length),m.init(),b.push(m),ne.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Z.setFromProjectionMatrix(ne),Te=this.localClippingEnabled,re=Ge.init(this.clippingPlanes,Te),y=Pe.get(C,p.length),y.init(),p.push(y),Hn(C,F,0,x.sortObjects),y.finish(),x.sortObjects===!0&&y.sort(Q,j),this.info.render.frame++,re===!0&&Ge.beginShadows();let $=m.state.shadowsArray;if(le.render($,C,F),re===!0&&Ge.endShadows(),this.info.autoReset===!0&&this.info.reset(),Je.render(y,C),m.setupLights(x._useLegacyLights),F.isArrayCamera){let q=F.cameras;for(let G=0,Le=q.length;G<Le;G++){let Ne=q[G];Dh(y,C,Ne,Ne.viewport)}}else Dh(y,C,F);w!==null&&(A.updateMultisampleRenderTarget(w),A.updateRenderTargetMipmap(w)),C.isScene===!0&&C.onAfterRender(x,C,F),ke.resetDefaultState(),D=-1,M=null,b.pop(),b.length>0?m=b[b.length-1]:m=null,p.pop(),p.length>0?y=p[p.length-1]:y=null};function Hn(C,F,$,q){if(C.visible===!1)return;if(C.layers.test(F.layers)){if(C.isGroup)$=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(F);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Z.intersectsSprite(C)){q&&_e.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ne);let Ne=se.update(C),ze=C.material;ze.visible&&y.push(C,Ne,ze,$,_e.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Z.intersectsObject(C))){let Ne=se.update(C),ze=C.material;if(q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),_e.copy(C.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),_e.copy(Ne.boundingSphere.center)),_e.applyMatrix4(C.matrixWorld).applyMatrix4(ne)),Array.isArray(ze)){let Ve=Ne.groups;for(let Ze=0,$e=Ve.length;Ze<$e;Ze++){let We=Ve[Ze],Pt=ze[We.materialIndex];Pt&&Pt.visible&&y.push(C,Ne,Pt,$,_e.z,We)}}else ze.visible&&y.push(C,Ne,ze,$,_e.z,null)}}let Le=C.children;for(let Ne=0,ze=Le.length;Ne<ze;Ne++)Hn(Le[Ne],F,$,q)}function Dh(C,F,$,q){let G=C.opaque,Le=C.transmissive,Ne=C.transparent;m.setupLightsView($),re===!0&&Ge.setGlobalState(x.clippingPlanes,$),Le.length>0&&Ap(G,Le,F,$),q&&z.viewport(T.copy(q)),G.length>0&&ca(G,F,$),Le.length>0&&ca(Le,F,$),Ne.length>0&&ca(Ne,F,$),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function Ap(C,F,$,q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;let Le=V.isWebGL2;Y===null&&(Y=new ai(1,1,{generateMipmaps:!0,type:H.has("EXT_color_buffer_half_float")?Or:Ti,minFilter:Nr,samples:Le?4:0})),x.getDrawingBufferSize(Ee),Le?Y.setSize(Ee.x,Ee.y):Y.setSize(Ja(Ee.x),Ja(Ee.y));let Ne=x.getRenderTarget();x.setRenderTarget(Y),x.getClearColor(K),k=x.getClearAlpha(),k<1&&x.setClearColor(16777215,.5),x.clear();let ze=x.toneMapping;x.toneMapping=Ei,ca(C,$,q),A.updateMultisampleRenderTarget(Y),A.updateRenderTargetMipmap(Y);let Ve=!1;for(let Ze=0,$e=F.length;Ze<$e;Ze++){let We=F[Ze],Pt=We.object,dn=We.geometry,Vt=We.material,qn=We.group;if(Vt.side===wt&&Pt.layers.test(q.layers)){let St=Vt.side;Vt.side=cn,Vt.needsUpdate=!0,kh(Pt,$,q,dn,Vt,qn),Vt.side=St,Vt.needsUpdate=!0,Ve=!0}}Ve===!0&&(A.updateMultisampleRenderTarget(Y),A.updateRenderTargetMipmap(Y)),x.setRenderTarget(Ne),x.setClearColor(K,k),x.toneMapping=ze}function ca(C,F,$){let q=F.isScene===!0?F.overrideMaterial:null;for(let G=0,Le=C.length;G<Le;G++){let Ne=C[G],ze=Ne.object,Ve=Ne.geometry,Ze=q===null?Ne.material:q,$e=Ne.group;ze.layers.test($.layers)&&kh(ze,F,$,Ve,Ze,$e)}}function kh(C,F,$,q,G,Le){C.onBeforeRender(x,F,$,q,G,Le),C.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),G.onBeforeRender(x,F,$,q,C,Le),G.transparent===!0&&G.side===wt&&G.forceSinglePass===!1?(G.side=cn,G.needsUpdate=!0,x.renderBufferDirect($,F,q,G,C,Le),G.side=Ri,G.needsUpdate=!0,x.renderBufferDirect($,F,q,G,C,Le),G.side=wt):x.renderBufferDirect($,F,q,G,C,Le),C.onAfterRender(x,F,$,q,G,Le)}function ha(C,F,$){F.isScene!==!0&&(F=pe);let q=fe.get(C),G=m.state.lights,Le=m.state.shadowsArray,Ne=G.state.version,ze=De.getParameters(C,G.state,Le,F,$),Ve=De.getProgramCacheKey(ze),Ze=q.programs;q.environment=C.isMeshStandardMaterial?F.environment:null,q.fog=F.fog,q.envMap=(C.isMeshStandardMaterial?O:S).get(C.envMap||q.environment),Ze===void 0&&(C.addEventListener("dispose",ve),Ze=new Map,q.programs=Ze);let $e=Ze.get(Ve);if($e!==void 0){if(q.currentProgram===$e&&q.lightsStateVersion===Ne)return Nh(C,ze),$e}else ze.uniforms=De.getUniforms(C),C.onBuild($,ze,x),C.onBeforeCompile(ze,x),$e=De.acquireProgram(ze,Ve),Ze.set(Ve,$e),q.uniforms=ze.uniforms;let We=q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(We.clippingPlanes=Ge.uniform),Nh(C,ze),q.needsLights=Pp(C),q.lightsStateVersion=Ne,q.needsLights&&(We.ambientLightColor.value=G.state.ambient,We.lightProbe.value=G.state.probe,We.directionalLights.value=G.state.directional,We.directionalLightShadows.value=G.state.directionalShadow,We.spotLights.value=G.state.spot,We.spotLightShadows.value=G.state.spotShadow,We.rectAreaLights.value=G.state.rectArea,We.ltc_1.value=G.state.rectAreaLTC1,We.ltc_2.value=G.state.rectAreaLTC2,We.pointLights.value=G.state.point,We.pointLightShadows.value=G.state.pointShadow,We.hemisphereLights.value=G.state.hemi,We.directionalShadowMap.value=G.state.directionalShadowMap,We.directionalShadowMatrix.value=G.state.directionalShadowMatrix,We.spotShadowMap.value=G.state.spotShadowMap,We.spotLightMatrix.value=G.state.spotLightMatrix,We.spotLightMap.value=G.state.spotLightMap,We.pointShadowMap.value=G.state.pointShadowMap,We.pointShadowMatrix.value=G.state.pointShadowMatrix),q.currentProgram=$e,q.uniformsList=null,$e}function Uh(C){if(C.uniformsList===null){let F=C.currentProgram.getUniforms();C.uniformsList=er.seqWithValue(F.seq,C.uniforms)}return C.uniformsList}function Nh(C,F){let $=fe.get(C);$.outputColorSpace=F.outputColorSpace,$.batching=F.batching,$.instancing=F.instancing,$.instancingColor=F.instancingColor,$.skinning=F.skinning,$.morphTargets=F.morphTargets,$.morphNormals=F.morphNormals,$.morphColors=F.morphColors,$.morphTargetsCount=F.morphTargetsCount,$.numClippingPlanes=F.numClippingPlanes,$.numIntersection=F.numClipIntersection,$.vertexAlphas=F.vertexAlphas,$.vertexTangents=F.vertexTangents,$.toneMapping=F.toneMapping}function Rp(C,F,$,q,G){F.isScene!==!0&&(F=pe),A.resetTextureUnits();let Le=F.fog,Ne=q.isMeshStandardMaterial?F.environment:null,ze=w===null?x.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:ri,Ve=(q.isMeshStandardMaterial?O:S).get(q.envMap||Ne),Ze=q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,$e=!!$.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),We=!!$.morphAttributes.position,Pt=!!$.morphAttributes.normal,dn=!!$.morphAttributes.color,Vt=Ei;q.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Vt=x.toneMapping);let qn=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,St=qn!==void 0?qn.length:0,Qe=fe.get(q),tl=m.state.lights;if(re===!0&&(Te===!0||C!==M)){let gn=C===M&&q.id===D;Ge.setState(q,C,gn)}let At=!1;q.version===Qe.__version?(Qe.needsLights&&Qe.lightsStateVersion!==tl.state.version||Qe.outputColorSpace!==ze||G.isBatchedMesh&&Qe.batching===!1||!G.isBatchedMesh&&Qe.batching===!0||G.isInstancedMesh&&Qe.instancing===!1||!G.isInstancedMesh&&Qe.instancing===!0||G.isSkinnedMesh&&Qe.skinning===!1||!G.isSkinnedMesh&&Qe.skinning===!0||G.isInstancedMesh&&Qe.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Qe.instancingColor===!1&&G.instanceColor!==null||Qe.envMap!==Ve||q.fog===!0&&Qe.fog!==Le||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==Ge.numPlanes||Qe.numIntersection!==Ge.numIntersection)||Qe.vertexAlphas!==Ze||Qe.vertexTangents!==$e||Qe.morphTargets!==We||Qe.morphNormals!==Pt||Qe.morphColors!==dn||Qe.toneMapping!==Vt||V.isWebGL2===!0&&Qe.morphTargetsCount!==St)&&(At=!0):(At=!0,Qe.__version=q.version);let Fi=Qe.currentProgram;At===!0&&(Fi=ha(q,F,G));let Oh=!1,Mr=!1,nl=!1,Zt=Fi.getUniforms(),Bi=Qe.uniforms;if(z.useProgram(Fi.program)&&(Oh=!0,Mr=!0,nl=!0),q.id!==D&&(D=q.id,Mr=!0),Oh||M!==C){Zt.setValue(P,"projectionMatrix",C.projectionMatrix),Zt.setValue(P,"viewMatrix",C.matrixWorldInverse);let gn=Zt.map.cameraPosition;gn!==void 0&&gn.setValue(P,_e.setFromMatrixPosition(C.matrixWorld)),V.logarithmicDepthBuffer&&Zt.setValue(P,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Zt.setValue(P,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,Mr=!0,nl=!0)}if(G.isSkinnedMesh){Zt.setOptional(P,G,"bindMatrix"),Zt.setOptional(P,G,"bindMatrixInverse");let gn=G.skeleton;gn&&(V.floatVertexTextures?(gn.boneTexture===null&&gn.computeBoneTexture(),Zt.setValue(P,"boneTexture",gn.boneTexture,A)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}G.isBatchedMesh&&(Zt.setOptional(P,G,"batchingTexture"),Zt.setValue(P,"batchingTexture",G._matricesTexture,A));let il=$.morphAttributes;if((il.position!==void 0||il.normal!==void 0||il.color!==void 0&&V.isWebGL2===!0)&&L.update(G,$,Fi),(Mr||Qe.receiveShadow!==G.receiveShadow)&&(Qe.receiveShadow=G.receiveShadow,Zt.setValue(P,"receiveShadow",G.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Bi.envMap.value=Ve,Bi.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1),Mr&&(Zt.setValue(P,"toneMappingExposure",x.toneMappingExposure),Qe.needsLights&&Cp(Bi,nl),Le&&q.fog===!0&&Ae.refreshFogUniforms(Bi,Le),Ae.refreshMaterialUniforms(Bi,q,ee,X,Y),er.upload(P,Uh(Qe),Bi,A)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(er.upload(P,Uh(Qe),Bi,A),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Zt.setValue(P,"center",G.center),Zt.setValue(P,"modelViewMatrix",G.modelViewMatrix),Zt.setValue(P,"normalMatrix",G.normalMatrix),Zt.setValue(P,"modelMatrix",G.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let gn=q.uniformsGroups;for(let sl=0,Lp=gn.length;sl<Lp;sl++)if(V.isWebGL2){let Fh=gn[sl];je.update(Fh,Fi),je.bind(Fh,Fi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Fi}function Cp(C,F){C.ambientLightColor.needsUpdate=F,C.lightProbe.needsUpdate=F,C.directionalLights.needsUpdate=F,C.directionalLightShadows.needsUpdate=F,C.pointLights.needsUpdate=F,C.pointLightShadows.needsUpdate=F,C.spotLights.needsUpdate=F,C.spotLightShadows.needsUpdate=F,C.rectAreaLights.needsUpdate=F,C.hemisphereLights.needsUpdate=F}function Pp(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(C,F,$){fe.get(C.texture).__webglTexture=F,fe.get(C.depthTexture).__webglTexture=$;let q=fe.get(C);q.__hasExternalTextures=!0,q.__hasExternalTextures&&(q.__autoAllocateDepthBuffer=$===void 0,q.__autoAllocateDepthBuffer||H.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(C,F){let $=fe.get(C);$.__webglFramebuffer=F,$.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(C,F=0,$=0){w=C,E=F,R=$;let q=!0,G=null,Le=!1,Ne=!1;if(C){let Ve=fe.get(C);Ve.__useDefaultFramebuffer!==void 0?(z.bindFramebuffer(P.FRAMEBUFFER,null),q=!1):Ve.__webglFramebuffer===void 0?A.setupRenderTarget(C):Ve.__hasExternalTextures&&A.rebindTextures(C,fe.get(C.texture).__webglTexture,fe.get(C.depthTexture).__webglTexture);let Ze=C.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Ne=!0);let $e=fe.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray($e[F])?G=$e[F][$]:G=$e[F],Le=!0):V.isWebGL2&&C.samples>0&&A.useMultisampledRTT(C)===!1?G=fe.get(C).__webglMultisampledFramebuffer:Array.isArray($e)?G=$e[$]:G=$e,T.copy(C.viewport),N.copy(C.scissor),W=C.scissorTest}else T.copy(ie).multiplyScalar(ee).floor(),N.copy(ae).multiplyScalar(ee).floor(),W=Me;if(z.bindFramebuffer(P.FRAMEBUFFER,G)&&V.drawBuffers&&q&&z.drawBuffers(C,G),z.viewport(T),z.scissor(N),z.setScissorTest(W),Le){let Ve=fe.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ve.__webglTexture,$)}else if(Ne){let Ve=fe.get(C.texture),Ze=F||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ve.__webglTexture,$||0,Ze)}D=-1},this.readRenderTargetPixels=function(C,F,$,q,G,Le,Ne){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=fe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ne!==void 0&&(ze=ze[Ne]),ze){z.bindFramebuffer(P.FRAMEBUFFER,ze);try{let Ve=C.texture,Ze=Ve.format,$e=Ve.type;if(Ze!==On&&me.convert(Ze)!==P.getParameter(P.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let We=$e===Or&&(H.has("EXT_color_buffer_half_float")||V.isWebGL2&&H.has("EXT_color_buffer_float"));if($e!==Ti&&me.convert($e)!==P.getParameter(P.IMPLEMENTATION_COLOR_READ_TYPE)&&!($e===wi&&(V.isWebGL2||H.has("OES_texture_float")||H.has("WEBGL_color_buffer_float")))&&!We){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=C.width-q&&$>=0&&$<=C.height-G&&P.readPixels(F,$,q,G,me.convert(Ze),me.convert($e),Le)}finally{let Ve=w!==null?fe.get(w).__webglFramebuffer:null;z.bindFramebuffer(P.FRAMEBUFFER,Ve)}}},this.copyFramebufferToTexture=function(C,F,$=0){let q=Math.pow(2,-$),G=Math.floor(F.image.width*q),Le=Math.floor(F.image.height*q);A.setTexture2D(F,0),P.copyTexSubImage2D(P.TEXTURE_2D,$,0,0,C.x,C.y,G,Le),z.unbindTexture()},this.copyTextureToTexture=function(C,F,$,q=0){let G=F.image.width,Le=F.image.height,Ne=me.convert($.format),ze=me.convert($.type);A.setTexture2D($,0),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,$.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,$.unpackAlignment),F.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,q,C.x,C.y,G,Le,Ne,ze,F.image.data):F.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,q,C.x,C.y,F.mipmaps[0].width,F.mipmaps[0].height,Ne,F.mipmaps[0].data):P.texSubImage2D(P.TEXTURE_2D,q,C.x,C.y,Ne,ze,F.image),q===0&&$.generateMipmaps&&P.generateMipmap(P.TEXTURE_2D),z.unbindTexture()},this.copyTextureToTexture3D=function(C,F,$,q,G=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Le=C.max.x-C.min.x+1,Ne=C.max.y-C.min.y+1,ze=C.max.z-C.min.z+1,Ve=me.convert(q.format),Ze=me.convert(q.type),$e;if(q.isData3DTexture)A.setTexture3D(q,0),$e=P.TEXTURE_3D;else if(q.isDataArrayTexture||q.isCompressedArrayTexture)A.setTexture2DArray(q,0),$e=P.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,q.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,q.unpackAlignment);let We=P.getParameter(P.UNPACK_ROW_LENGTH),Pt=P.getParameter(P.UNPACK_IMAGE_HEIGHT),dn=P.getParameter(P.UNPACK_SKIP_PIXELS),Vt=P.getParameter(P.UNPACK_SKIP_ROWS),qn=P.getParameter(P.UNPACK_SKIP_IMAGES),St=$.isCompressedTexture?$.mipmaps[G]:$.image;P.pixelStorei(P.UNPACK_ROW_LENGTH,St.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,St.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,C.min.x),P.pixelStorei(P.UNPACK_SKIP_ROWS,C.min.y),P.pixelStorei(P.UNPACK_SKIP_IMAGES,C.min.z),$.isDataTexture||$.isData3DTexture?P.texSubImage3D($e,G,F.x,F.y,F.z,Le,Ne,ze,Ve,Ze,St.data):$.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),P.compressedTexSubImage3D($e,G,F.x,F.y,F.z,Le,Ne,ze,Ve,St.data)):P.texSubImage3D($e,G,F.x,F.y,F.z,Le,Ne,ze,Ve,Ze,St),P.pixelStorei(P.UNPACK_ROW_LENGTH,We),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Pt),P.pixelStorei(P.UNPACK_SKIP_PIXELS,dn),P.pixelStorei(P.UNPACK_SKIP_ROWS,Vt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,qn),G===0&&q.generateMipmaps&&P.generateMipmap($e),z.unbindTexture()},this.initTexture=function(C){C.isCubeTexture?A.setTextureCube(C,0):C.isData3DTexture?A.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?A.setTexture2DArray(C,0):A.setTexture2D(C,0),z.unbindTexture()},this.resetState=function(){E=0,R=0,w=null,z.reset(),ke.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Fc?"display-p3":"srgb",t.unpackColorSpace=ut.workingColorSpace===Co?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Et?ns:$u}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===ns?Et:ri}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},xc=class extends is{};xc.prototype.isWebGL1Renderer=!0;var or=class extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var lr=class extends li{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},wu=new I,Su=new I,Eu=new kt,$l=new rr,Na=new sr,yc=class extends jt{constructor(e=new Ut,t=new lr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)wu.fromBufferAttribute(t,s-1),Su.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=wu.distanceTo(Su);e.setAttribute("lineDistance",new Ke(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Na.copy(n.boundingSphere),Na.applyMatrix4(s),Na.radius+=r,e.ray.intersectsSphere(Na)===!1)return;Eu.copy(s).invert(),$l.copy(e.ray).applyMatrix4(Eu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new I,h=new I,d=new I,u=new I,f=this.isLineSegments?2:1,g=n.index,m=n.attributes.position;if(g!==null){let p=Math.max(0,o.start),b=Math.min(g.count,o.start+o.count);for(let x=p,_=b-1;x<_;x+=f){let E=g.getX(x),R=g.getX(x+1);if(c.fromBufferAttribute(m,E),h.fromBufferAttribute(m,R),$l.distanceSqToSegment(c,h,u,d)>l)continue;u.applyMatrix4(this.matrixWorld);let D=e.ray.origin.distanceTo(u);D<e.near||D>e.far||t.push({distance:D,point:d.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}else{let p=Math.max(0,o.start),b=Math.min(m.count,o.start+o.count);for(let x=p,_=b-1;x<_;x+=f){if(c.fromBufferAttribute(m,x),h.fromBufferAttribute(m,x+1),$l.distanceSqToSegment(c,h,u,d)>l)continue;u.applyMatrix4(this.matrixWorld);let R=e.ray.origin.distanceTo(u);R<e.near||R>e.far||t.push({distance:R,point:d.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},Tu=new I,Au=new I,zr=class extends yc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Tu.fromBufferAttribute(t,s),Au.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Tu.distanceTo(Au);e.setAttribute("lineDistance",new Ke(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Hr=class extends bn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new he:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new I,s=[],r=[],o=[],a=new I,l=new kt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Dt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Dt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Vr=class extends Mn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t){let n=t||new he,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},vc=class extends Vr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Hc(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Oa=new I,Wl=new Hc,Xl=new Hc,Yl=new Hc,Gr=class extends Mn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new I){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Oa.subVectors(s[0],s[1]).add(s[0]),c=Oa);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Oa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Oa),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),Wl.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,y,m),Xl.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,y,m),Yl.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(Wl.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Xl.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Yl.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Wl.calc(l),Xl.calc(l),Yl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ru(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Wv(i,e){let t=1-i;return t*t*e}function Xv(i,e){return 2*(1-i)*i*e}function Yv(i,e){return i*i*e}function Dr(i,e,t,n){return Wv(i,e)+Xv(i,t)+Yv(i,n)}function qv(i,e){let t=1-i;return t*t*t*e}function Zv(i,e){let t=1-i;return 3*t*t*i*e}function Kv(i,e){return 3*(1-i)*i*i*e}function Jv(i,e){return i*i*i*e}function kr(i,e,t,n,s){return qv(i,e)+Zv(i,t)+Kv(i,n)+Jv(i,s)}var fo=class extends Mn{constructor(e=new he,t=new he,n=new he,s=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new he){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(kr(e,s.x,r.x,o.x,a.x),kr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_c=class extends Mn{constructor(e=new I,t=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(kr(e,s.x,r.x,o.x,a.x),kr(e,s.y,r.y,o.y,a.y),kr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},po=class extends Mn{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bc=class extends Mn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mo=class extends Mn{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Dr(e,s.x,r.x,o.x),Dr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},go=class extends Mn{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Dr(e,s.x,r.x,o.x),Dr(e,s.y,r.y,o.y),Dr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xo=class extends Mn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Ru(a,l.x,c.x,h.x,d.x),Ru(a,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new he().fromArray(s))}return this}},yo=Object.freeze({__proto__:null,ArcCurve:vc,CatmullRomCurve3:Gr,CubicBezierCurve:fo,CubicBezierCurve3:_c,EllipseCurve:Vr,LineCurve:po,LineCurve3:bc,QuadraticBezierCurve:mo,QuadraticBezierCurve3:go,SplineCurve:xo}),Mc=class extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new yo[s.type]().fromJSON(s))}return this}},vo=class extends Mc{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new po(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new mo(this.currentPoint.clone(),new he(e,t),new he(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new fo(this.currentPoint.clone(),new he(e,t),new he(n,s),new he(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new xo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Vr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},_o=class i extends Ut{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Dt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,d=new I,u=new he,f=new I,g=new I,y=new I,m=0,p=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,f.x=p*1,f.y=-m,f.z=p*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:m=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(g)}for(let b=0;b<=t;b++){let x=n+b*h*s,_=Math.sin(x),E=Math.cos(x);for(let R=0;R<=e.length-1;R++){d.x=e[R].x*_,d.y=e[R].y,d.z=e[R].x*E,o.push(d.x,d.y,d.z),u.x=b/t,u.y=R/(e.length-1),a.push(u.x,u.y);let w=l[3*R+0]*_,D=l[3*R+1],M=l[3*R+0]*E;c.push(w,D,M)}}for(let b=0;b<t;b++)for(let x=0;x<e.length-1;x++){let _=x+b*e.length,E=_,R=_+e.length,w=_+e.length+1,D=_+1;r.push(E,R,D),r.push(w,D,R)}this.setIndex(r),this.setAttribute("position",new Ke(o,3)),this.setAttribute("uv",new Ke(a,2)),this.setAttribute("normal",new Ke(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var $r=class i extends Ut{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new I,h=new he;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let f=n+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(a,3)),this.setAttribute("uv",new Ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Pi=class i extends Ut{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,y=[],m=n/2,p=0;b(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Ke(d,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(f,2));function b(){let _=new I,E=new I,R=0,w=(t-e)/n;for(let D=0;D<=r;D++){let M=[],T=D/r,N=T*(t-e)+e;for(let W=0;W<=s;W++){let K=W/s,k=K*l+a,B=Math.sin(k),X=Math.cos(k);E.x=N*B,E.y=-T*n+m,E.z=N*X,d.push(E.x,E.y,E.z),_.set(B,w,X).normalize(),u.push(_.x,_.y,_.z),f.push(K,1-T),M.push(g++)}y.push(M)}for(let D=0;D<s;D++)for(let M=0;M<r;M++){let T=y[M][D],N=y[M+1][D],W=y[M+1][D+1],K=y[M][D+1];h.push(T,N,K),h.push(N,W,K),R+=6}c.addGroup(p,R,0),p+=R}function x(_){let E=g,R=new he,w=new I,D=0,M=_===!0?e:t,T=_===!0?1:-1;for(let W=1;W<=s;W++)d.push(0,m*T,0),u.push(0,T,0),f.push(.5,.5),g++;let N=g;for(let W=0;W<=s;W++){let k=W/s*l+a,B=Math.cos(k),X=Math.sin(k);w.x=M*X,w.y=m*T,w.z=M*B,d.push(w.x,w.y,w.z),u.push(0,T,0),R.x=B*.5+.5,R.y=X*.5*T+.5,f.push(R.x,R.y),g++}for(let W=0;W<s;W++){let K=E+W,k=N+W;_===!0?h.push(k,k+1,K):h.push(k+1,k,K),D+=3}c.addGroup(p,D,_===!0?1:2),p+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Fa=new I,Ba=new I,ql=new I,za=new Qi,bo=class extends Ut{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(js*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u={},f=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:y,b:m,c:p}=za;if(y.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),za.getNormal(ql),d[0]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,d[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,d[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let b=0;b<3;b++){let x=(b+1)%3,_=d[b],E=d[x],R=za[h[b]],w=za[h[x]],D=`${_}_${E}`,M=`${E}_${_}`;M in u&&u[M]?(ql.dot(u[M].normal)<=r&&(f.push(R.x,R.y,R.z),f.push(w.x,w.y,w.z)),u[M]=null):D in u||(u[D]={index0:c[b],index1:c[x],normal:ql.clone()})}}for(let g in u)if(u[g]){let{index0:y,index1:m}=u[g];Fa.fromBufferAttribute(a,y),Ba.fromBufferAttribute(a,m),f.push(Fa.x,Fa.y,Fa.z),f.push(Ba.x,Ba.y,Ba.z)}this.setAttribute("position",new Ke(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},hi=class extends vo{constructor(e){super(e),this.uuid=fs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new vo().fromJSON(s))}return this}},jv={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=sf(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,d,u,f;if(n&&(r=i_(i,e,r,t)),i.length>80*t){a=c=i[0],l=h=i[1];for(let g=t;g<s;g+=t)d=i[g],u=i[g+1],d<a&&(a=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return Wr(r,o,t,a,l,f,0),o}};function sf(i,e,t,n,s){let r,o;if(s===p_(i,e,t,n)>0)for(r=e;r<t;r+=n)o=Cu(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=Cu(r,i[r],i[r+1],o);return o&&Lo(o,o.next)&&(Yr(o),o=o.next),o}function ss(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Lo(t,t.next)||Tt(t.prev,t,t.next)===0)){if(Yr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Wr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&l_(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?e_(i,n,s,r):Qv(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),Yr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=t_(ss(i),e,t),Wr(i,e,t,n,s,r,2)):o===2&&n_(i,e,t,n,s,r):Wr(ss(i),e,t,n,s,r,1);break}}}function Qv(i){let e=i.prev,t=i,n=i.next;if(Tt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,d=a<l?a<c?a:c:l<c?l:c,u=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&Ks(s,a,r,l,o,c,g.x,g.y)&&Tt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function e_(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Tt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=a<l?a<c?a:c:l<c?l:c,g=h<d?h<u?h:u:d<u?d:u,y=a>l?a>c?a:c:l>c?l:c,m=h>d?h>u?h:u:d>u?d:u,p=wc(f,g,e,t,n),b=wc(y,m,e,t,n),x=i.prevZ,_=i.nextZ;for(;x&&x.z>=p&&_&&_.z<=b;){if(x.x>=f&&x.x<=y&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Ks(a,h,l,d,c,u,x.x,x.y)&&Tt(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=f&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Ks(a,h,l,d,c,u,_.x,_.y)&&Tt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=y&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Ks(a,h,l,d,c,u,x.x,x.y)&&Tt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=b;){if(_.x>=f&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Ks(a,h,l,d,c,u,_.x,_.y)&&Tt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function t_(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!Lo(s,r)&&rf(s,n,n.next,r)&&Xr(s,r)&&Xr(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Yr(n),Yr(n.next),n=i=r),n=n.next}while(n!==i);return ss(n)}function n_(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&d_(o,a)){let l=af(o,a);o=ss(o,o.next),l=ss(l,l.next),Wr(o,e,t,n,s,r,0),Wr(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function i_(i,e,t,n){let s=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=sf(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(h_(c));for(s.sort(s_),r=0;r<s.length;r++)t=r_(s[r],t);return t}function s_(i,e){return i.x-e.x}function r_(i,e){let t=a_(i,e);if(!t)return e;let n=af(t,i);return ss(n,n.next),ss(t,t.next)}function a_(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let u=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=r&&u>n&&(n=u,s=t.x<t.next.x?t:t.next,u===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,d;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Ks(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(d=Math.abs(o-t.y)/(r-t.x),Xr(t,i)&&(d<h||d===h&&(t.x>s.x||t.x===s.x&&o_(s,t)))&&(s=t,h=d)),t=t.next;while(t!==a);return s}function o_(i,e){return Tt(i.prev,i,e.prev)<0&&Tt(e.next,i,i.next)<0}function l_(i,e,t,n){let s=i;do s.z===0&&(s.z=wc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,c_(s)}function c_(i){let e,t,n,s,r,o,a,l,c=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(o>1);return i}function wc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function h_(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ks(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function d_(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!u_(i,e)&&(Xr(i,e)&&Xr(e,i)&&f_(i,e)&&(Tt(i.prev,i,e.prev)||Tt(i,e.prev,e))||Lo(i,e)&&Tt(i.prev,i,i.next)>0&&Tt(e.prev,e,e.next)>0)}function Tt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Lo(i,e){return i.x===e.x&&i.y===e.y}function rf(i,e,t,n){let s=Va(Tt(i,e,t)),r=Va(Tt(i,e,n)),o=Va(Tt(t,n,i)),a=Va(Tt(t,n,e));return!!(s!==r&&o!==a||s===0&&Ha(i,t,e)||r===0&&Ha(i,n,e)||o===0&&Ha(t,i,n)||a===0&&Ha(t,e,n))}function Ha(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Va(i){return i>0?1:i<0?-1:0}function u_(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&rf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Xr(i,e){return Tt(i.prev,i,i.next)<0?Tt(i,e,i.next)>=0&&Tt(i,i.prev,e)>=0:Tt(i,e,i.prev)<0||Tt(i,i.next,e)<0}function f_(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function af(i,e){let t=new Sc(i.i,i.x,i.y),n=new Sc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Cu(i,e,t,n){let s=new Sc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Yr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Sc(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function p_(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Ai=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Pu(e),Lu(n,e);let o=e.length;t.forEach(Pu);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Lu(n,t[l]);let a=jv.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Pu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Lu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var rs=class i extends Ut{constructor(e=new hi([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Ke(s,3)),this.setAttribute("uv",new Ke(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:m_,x,_=!1,E,R,w,D;p&&(x=p.getSpacedPoints(h),_=!0,u=!1,E=p.computeFrenetFrames(h,!1),R=new I,w=new I,D=new I),u||(m=0,f=0,g=0,y=0);let M=a.extractPoints(c),T=M.shape,N=M.holes;if(!Ai.isClockWise(T)){T=T.reverse();for(let P=0,ue=N.length;P<ue;P++){let H=N[P];Ai.isClockWise(H)&&(N[P]=H.reverse())}}let K=Ai.triangulateShape(T,N),k=T;for(let P=0,ue=N.length;P<ue;P++){let H=N[P];T=T.concat(H)}function B(P,ue,H){return ue||console.error("THREE.ExtrudeGeometry: vec does not exist"),P.clone().addScaledVector(ue,H)}let X=T.length,ee=K.length;function Q(P,ue,H){let V,z,xe,fe=P.x-ue.x,A=P.y-ue.y,S=H.x-P.x,O=H.y-P.y,de=fe*fe+A*A,oe=fe*O-A*S;if(Math.abs(oe)>Number.EPSILON){let se=Math.sqrt(de),De=Math.sqrt(S*S+O*O),Ae=ue.x-A/se,Pe=ue.y+fe/se,Oe=H.x-O/De,Ge=H.y+S/De,le=((Oe-Ae)*O-(Ge-Pe)*S)/(fe*O-A*S);V=Ae+fe*le-P.x,z=Pe+A*le-P.y;let Je=V*V+z*z;if(Je<=2)return new he(V,z);xe=Math.sqrt(Je/2)}else{let se=!1;fe>Number.EPSILON?S>Number.EPSILON&&(se=!0):fe<-Number.EPSILON?S<-Number.EPSILON&&(se=!0):Math.sign(A)===Math.sign(O)&&(se=!0),se?(V=-A,z=fe,xe=Math.sqrt(de)):(V=fe,z=A,xe=Math.sqrt(de/2))}return new he(V/xe,z/xe)}let j=[];for(let P=0,ue=k.length,H=ue-1,V=P+1;P<ue;P++,H++,V++)H===ue&&(H=0),V===ue&&(V=0),j[P]=Q(k[P],k[H],k[V]);let ie=[],ae,Me=j.concat();for(let P=0,ue=N.length;P<ue;P++){let H=N[P];ae=[];for(let V=0,z=H.length,xe=z-1,fe=V+1;V<z;V++,xe++,fe++)xe===z&&(xe=0),fe===z&&(fe=0),ae[V]=Q(H[V],H[xe],H[fe]);ie.push(ae),Me=Me.concat(ae)}for(let P=0;P<m;P++){let ue=P/m,H=f*Math.cos(ue*Math.PI/2),V=g*Math.sin(ue*Math.PI/2)+y;for(let z=0,xe=k.length;z<xe;z++){let fe=B(k[z],j[z],V);ne(fe.x,fe.y,-H)}for(let z=0,xe=N.length;z<xe;z++){let fe=N[z];ae=ie[z];for(let A=0,S=fe.length;A<S;A++){let O=B(fe[A],ae[A],V);ne(O.x,O.y,-H)}}}let Z=g+y;for(let P=0;P<X;P++){let ue=u?B(T[P],Me[P],Z):T[P];_?(w.copy(E.normals[0]).multiplyScalar(ue.x),R.copy(E.binormals[0]).multiplyScalar(ue.y),D.copy(x[0]).add(w).add(R),ne(D.x,D.y,D.z)):ne(ue.x,ue.y,0)}for(let P=1;P<=h;P++)for(let ue=0;ue<X;ue++){let H=u?B(T[ue],Me[ue],Z):T[ue];_?(w.copy(E.normals[P]).multiplyScalar(H.x),R.copy(E.binormals[P]).multiplyScalar(H.y),D.copy(x[P]).add(w).add(R),ne(D.x,D.y,D.z)):ne(H.x,H.y,d/h*P)}for(let P=m-1;P>=0;P--){let ue=P/m,H=f*Math.cos(ue*Math.PI/2),V=g*Math.sin(ue*Math.PI/2)+y;for(let z=0,xe=k.length;z<xe;z++){let fe=B(k[z],j[z],V);ne(fe.x,fe.y,d+H)}for(let z=0,xe=N.length;z<xe;z++){let fe=N[z];ae=ie[z];for(let A=0,S=fe.length;A<S;A++){let O=B(fe[A],ae[A],V);_?ne(O.x,O.y+x[h-1].y,x[h-1].x+H):ne(O.x,O.y,d+H)}}}re(),Te();function re(){let P=s.length/3;if(u){let ue=0,H=X*ue;for(let V=0;V<ee;V++){let z=K[V];Ee(z[2]+H,z[1]+H,z[0]+H)}ue=h+m*2,H=X*ue;for(let V=0;V<ee;V++){let z=K[V];Ee(z[0]+H,z[1]+H,z[2]+H)}}else{for(let ue=0;ue<ee;ue++){let H=K[ue];Ee(H[2],H[1],H[0])}for(let ue=0;ue<ee;ue++){let H=K[ue];Ee(H[0]+X*h,H[1]+X*h,H[2]+X*h)}}n.addGroup(P,s.length/3-P,0)}function Te(){let P=s.length/3,ue=0;Y(k,ue),ue+=k.length;for(let H=0,V=N.length;H<V;H++){let z=N[H];Y(z,ue),ue+=z.length}n.addGroup(P,s.length/3-P,1)}function Y(P,ue){let H=P.length;for(;--H>=0;){let V=H,z=H-1;z<0&&(z=P.length-1);for(let xe=0,fe=h+m*2;xe<fe;xe++){let A=X*xe,S=X*(xe+1),O=ue+V+A,de=ue+z+A,oe=ue+z+S,se=ue+V+S;_e(O,de,oe,se)}}}function ne(P,ue,H){l.push(P),l.push(ue),l.push(H)}function Ee(P,ue,H){pe(P),pe(ue),pe(H);let V=s.length/3,z=b.generateTopUV(n,s,V-3,V-2,V-1);Ce(z[0]),Ce(z[1]),Ce(z[2])}function _e(P,ue,H,V){pe(P),pe(ue),pe(V),pe(ue),pe(H),pe(V);let z=s.length/3,xe=b.generateSideWallUV(n,s,z-6,z-3,z-2,z-1);Ce(xe[0]),Ce(xe[1]),Ce(xe[3]),Ce(xe[1]),Ce(xe[2]),Ce(xe[3])}function pe(P){s.push(l[P*3+0]),s.push(l[P*3+1]),s.push(l[P*3+2])}function Ce(P){r.push(P.x),r.push(P.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return g_(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new yo[s.type]().fromJSON(s)),new i(n,e.options)}},m_={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new he(r,o),new he(a,l),new he(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[s*3],f=e[s*3+1],g=e[s*3+2],y=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new he(o,1-l),new he(c,1-d),new he(u,1-g),new he(y,1-p)]:[new he(a,1-l),new he(h,1-d),new he(f,1-g),new he(m,1-p)]}};function g_(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Mo=class i extends Ut{constructor(e=new hi([new he(0,.5),new he(-.5,-.5),new he(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ke(s,3)),this.setAttribute("normal",new Ke(r,3)),this.setAttribute("uv",new Ke(o,2));function c(h){let d=s.length/3,u=h.extractPoints(t),f=u.shape,g=u.holes;Ai.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let b=g[m];Ai.isClockWise(b)===!0&&(g[m]=b.reverse())}let y=Ai.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let b=g[m];f=f.concat(b)}for(let m=0,p=f.length;m<p;m++){let b=f[m];s.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let m=0,p=y.length;m<p;m++){let b=y[m],x=b[0]+d,_=b[1]+d,E=b[2]+d;n.push(x,_,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return x_(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function x_(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var as=class i extends Ut{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new I,u=new I,f=[],g=[],y=[],m=[];for(let p=0;p<=n;p++){let b=[],x=p/n,_=0;p===0&&o===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let E=0;E<=t;E++){let R=E/t;d.x=-e*Math.cos(s+R*r)*Math.sin(o+x*a),d.y=e*Math.cos(o+x*a),d.z=e*Math.sin(s+R*r)*Math.sin(o+x*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),m.push(R+_,1-x),b.push(c++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){let x=h[p][b+1],_=h[p][b],E=h[p+1][b],R=h[p+1][b+1];(p!==0||o>0)&&f.push(x,_,R),(p!==n-1||l<Math.PI)&&f.push(_,E,R)}this.setIndex(f),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(y,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var os=class i extends Ut{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new I,d=new I,u=new I;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let y=g/s*r,m=f/n*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(y),d.y=(e+t*Math.cos(m))*Math.sin(y),d.z=t*Math.sin(m),a.push(d.x,d.y,d.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let y=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,b=(s+1)*f+g;o.push(y,m,b),o.push(m,p,b)}this.setIndex(o),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(l,3)),this.setAttribute("uv",new Ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var wo=class i extends Ut{constructor(e=new go(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new I,l=new I,c=new he,h=new I,d=[],u=[],f=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new Ke(d,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(f,2));function y(){for(let x=0;x<t;x++)m(x);m(r===!1?t:0),b(),p()}function m(x){h=e.getPointAt(x/t,h);let _=o.normals[x],E=o.binormals[x];for(let R=0;R<=s;R++){let w=R/s*Math.PI*2,D=Math.sin(w),M=-Math.cos(w);l.x=M*_.x+D*E.x,l.y=M*_.y+D*E.y,l.z=M*_.z+D*E.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=t;x++)for(let _=1;_<=s;_++){let E=(s+1)*(x-1)+(_-1),R=(s+1)*x+(_-1),w=(s+1)*x+_,D=(s+1)*(x-1)+_;g.push(E,R,D),g.push(R,w,D)}}function b(){for(let x=0;x<=t;x++)for(let _=0;_<=s;_++)c.x=x/t,c.y=_/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new yo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var So=class extends li{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Be(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var wn=class extends li{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wu,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Eo=class extends wn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new he(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Dt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Ga(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function y_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var cr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ec=class extends cr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dd,endingEnd:Dd}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case kd:r=e,a=2*t-n;break;case Ud:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case kd:o=e,l=2*n-t;break;case Ud:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),y=g*g,m=y*g,p=-u*m+2*u*y-u*g,b=(1+u)*m+(-1.5-2*u)*y+(-.5+u)*g+1,x=(-1-f)*m+(1.5+f)*y+.5*g,_=f*m-f*y;for(let E=0;E!==a;++E)r[E]=p*o[h+E]+b*o[c+E]+x*o[l+E]+_*o[d+E];return r}},Tc=class extends cr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},Ac=class extends cr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Bn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ga(t,this.TimeBufferType),this.values=Ga(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ga(e.times,Array),values:Ga(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ec(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Wa:t=this.InterpolantFactoryMethodDiscrete;break;case Xa:t=this.InterpolantFactoryMethodLinear;break;case bl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wa;case this.InterpolantFactoryMethodLinear:return Xa;case this.InterpolantFactoryMethodSmooth:return bl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&y_(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===bl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let y=t[d+g];if(y!==t[u+g]||y!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=Xa;var ls=class extends Bn{};ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Wa;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Rc=class extends Bn{};Rc.prototype.ValueTypeName="color";var Cc=class extends Bn{};Cc.prototype.ValueTypeName="number";var Pc=class extends cr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Fn.slerpFlat(r,0,o,c-a,o,c,l);return r}},qr=class extends Bn{InterpolantFactoryMethodLinear(e){return new Pc(this.times,this.values,this.getValueSize(),e)}};qr.prototype.ValueTypeName="quaternion";qr.prototype.DefaultInterpolation=Xa;qr.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends Bn{};cs.prototype.ValueTypeName="string";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=Wa;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Lc=class extends Bn{};Lc.prototype.ValueTypeName="vector";var Ic=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},v_=new Ic,Dc=class{constructor(e){this.manager=e!==void 0?e:v_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Dc.DEFAULT_MATERIAL_NAME="__DEFAULT";var To=class extends jt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},hr=class extends To{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Zl=new kt,Iu=new I,Du=new I,kc=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.map=null,this.mapPass=null,this.matrix=new kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Br,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Iu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Iu),Du.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Du),t.updateMatrixWorld(),Zl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Zl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Uc=class extends kc{constructor(){super(new co(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hs=class extends To{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.shadow=new Uc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Vc="\\[\\]\\.:\\/",__=new RegExp("["+Vc+"]","g"),Gc="[^"+Vc+"]",b_="[^"+Vc.replace("\\.","")+"]",M_=/((?:WC+[\/:])*)/.source.replace("WC",Gc),w_=/(WCOD+)?/.source.replace("WCOD",b_),S_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gc),E_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gc),T_=new RegExp("^"+M_+w_+S_+E_+"$"),A_=["material","materials","bones","map"],Nc=class{constructor(e,t,n){let s=n||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Mt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(__,"")}static parseTrackName(e){let t=T_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);A_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=Nc;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Bb=new Float32Array(1);var Zr=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Dt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ao=class extends zr{constructor(e=10,t=10,n=4473924,s=8947848){n=new Be(n),s=new Be(s);let r=t/2,o=e/t,a=e/2,l=[],c=[];for(let u=0,f=0,g=-a;u<=t;u++,g+=o){l.push(-a,0,g,a,0,g),l.push(g,0,-a,g,0,a);let y=u===r?n:s;y.toArray(c,f),f+=3,y.toArray(c,f),f+=3,y.toArray(c,f),f+=3,y.toArray(c,f),f+=3}let h=new Ut;h.setAttribute("position",new Ke(l,3)),h.setAttribute("color",new Ke(c,3));let d=new lr({vertexColors:!0,toneMapped:!1});super(h,d),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var of={type:"change"},Wc={type:"start"},lf={type:"end"},Io=new rr,cf=new Un,R_=Math.cos(70*Yu.DEG2RAD),Do=class extends Gn{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ds.ROTATE,MIDDLE:ds.DOLLY,RIGHT:ds.PAN},this.touches={ONE:us.ROTATE,TWO:us.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return a.phi},this.getAzimuthalAngle=function(){return a.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(L){L.addEventListener("keydown",se),this._domElementKeyEvents=L},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",se),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(of),n.update(),r=s.NONE},this.update=(function(){let L=new I,ce=new Fn().setFromUnitVectors(e.up,new I(0,1,0)),we=ce.clone().invert(),me=new I,ke=new Fn,je=new I,nt=2*Math.PI;return function(be=null){let U=n.object.position;L.copy(U).sub(n.target),L.applyQuaternion(ce),a.setFromVector3(L),n.autoRotate&&r===s.NONE&&N(M(be)),n.enableDamping?(a.theta+=l.theta*n.dampingFactor,a.phi+=l.phi*n.dampingFactor):(a.theta+=l.theta,a.phi+=l.phi);let ye=n.minAzimuthAngle,ve=n.maxAzimuthAngle;isFinite(ye)&&isFinite(ve)&&(ye<-Math.PI?ye+=nt:ye>Math.PI&&(ye-=nt),ve<-Math.PI?ve+=nt:ve>Math.PI&&(ve-=nt),ye<=ve?a.theta=Math.max(ye,Math.min(ve,a.theta)):a.theta=a.theta>(ye+ve)/2?Math.max(ye,a.theta):Math.min(ve,a.theta)),a.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,a.phi)),a.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(h,n.dampingFactor):n.target.add(h),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor),n.zoomToCursor&&R||n.object.isOrthographicCamera?a.radius=j(a.radius):a.radius=j(a.radius*c),L.setFromSpherical(a),L.applyQuaternion(we),U.copy(n.target).add(L),n.object.lookAt(n.target),n.enableDamping===!0?(l.theta*=1-n.dampingFactor,l.phi*=1-n.dampingFactor,h.multiplyScalar(1-n.dampingFactor)):(l.set(0,0,0),h.set(0,0,0));let Fe=!1;if(n.zoomToCursor&&R){let Ue=null;if(n.object.isPerspectiveCamera){let st=L.length();Ue=j(st*c);let ot=st-Ue;n.object.position.addScaledVector(_,ot),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){let st=new I(E.x,E.y,0);st.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),Fe=!0;let ot=new I(E.x,E.y,0);ot.unproject(n.object),n.object.position.sub(ot).add(st),n.object.updateMatrixWorld(),Ue=L.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;Ue!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(Ue).add(n.object.position):(Io.origin.copy(n.object.position),Io.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(Io.direction))<R_?e.lookAt(n.target):(cf.setFromNormalAndCoplanarPoint(n.object.up,n.target),Io.intersectPlane(cf,n.target))))}else n.object.isOrthographicCamera&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),Fe=!0);return c=1,R=!1,Fe||me.distanceToSquared(n.object.position)>o||8*(1-ke.dot(n.object.quaternion))>o||je.distanceToSquared(n.target)>0?(n.dispatchEvent(of),me.copy(n.object.position),ke.copy(n.object.quaternion),je.copy(n.target),!0):!1}})(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",Pe),n.domElement.removeEventListener("pointerdown",fe),n.domElement.removeEventListener("pointercancel",S),n.domElement.removeEventListener("wheel",oe),n.domElement.removeEventListener("pointermove",A),n.domElement.removeEventListener("pointerup",S),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",se),n._domElementKeyEvents=null)};let n=this,s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=s.NONE,o=1e-6,a=new Zr,l=new Zr,c=1,h=new I,d=new he,u=new he,f=new he,g=new he,y=new he,m=new he,p=new he,b=new he,x=new he,_=new I,E=new he,R=!1,w=[],D={};function M(L){return L!==null?2*Math.PI/60*n.autoRotateSpeed*L:2*Math.PI/60/60*n.autoRotateSpeed}function T(L){let ce=Math.abs(L)/(100*(window.devicePixelRatio|0));return Math.pow(.95,n.zoomSpeed*ce)}function N(L){l.theta-=L}function W(L){l.phi-=L}let K=(function(){let L=new I;return function(we,me){L.setFromMatrixColumn(me,0),L.multiplyScalar(-we),h.add(L)}})(),k=(function(){let L=new I;return function(we,me){n.screenSpacePanning===!0?L.setFromMatrixColumn(me,1):(L.setFromMatrixColumn(me,0),L.crossVectors(n.object.up,L)),L.multiplyScalar(we),h.add(L)}})(),B=(function(){let L=new I;return function(we,me){let ke=n.domElement;if(n.object.isPerspectiveCamera){let je=n.object.position;L.copy(je).sub(n.target);let nt=L.length();nt*=Math.tan(n.object.fov/2*Math.PI/180),K(2*we*nt/ke.clientHeight,n.object.matrix),k(2*me*nt/ke.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(K(we*(n.object.right-n.object.left)/n.object.zoom/ke.clientWidth,n.object.matrix),k(me*(n.object.top-n.object.bottom)/n.object.zoom/ke.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}})();function X(L){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c/=L:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function ee(L){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c*=L:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function Q(L,ce){if(!n.zoomToCursor)return;R=!0;let we=n.domElement.getBoundingClientRect(),me=L-we.left,ke=ce-we.top,je=we.width,nt=we.height;E.x=me/je*2-1,E.y=-(ke/nt)*2+1,_.set(E.x,E.y,1).unproject(n.object).sub(n.object.position).normalize()}function j(L){return Math.max(n.minDistance,Math.min(n.maxDistance,L))}function ie(L){d.set(L.clientX,L.clientY)}function ae(L){Q(L.clientX,L.clientX),p.set(L.clientX,L.clientY)}function Me(L){g.set(L.clientX,L.clientY)}function Z(L){u.set(L.clientX,L.clientY),f.subVectors(u,d).multiplyScalar(n.rotateSpeed);let ce=n.domElement;N(2*Math.PI*f.x/ce.clientHeight),W(2*Math.PI*f.y/ce.clientHeight),d.copy(u),n.update()}function re(L){b.set(L.clientX,L.clientY),x.subVectors(b,p),x.y>0?X(T(x.y)):x.y<0&&ee(T(x.y)),p.copy(b),n.update()}function Te(L){y.set(L.clientX,L.clientY),m.subVectors(y,g).multiplyScalar(n.panSpeed),B(m.x,m.y),g.copy(y),n.update()}function Y(L){Q(L.clientX,L.clientY),L.deltaY<0?ee(T(L.deltaY)):L.deltaY>0&&X(T(L.deltaY)),n.update()}function ne(L){let ce=!1;switch(L.code){case n.keys.UP:L.ctrlKey||L.metaKey||L.shiftKey?W(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):B(0,n.keyPanSpeed),ce=!0;break;case n.keys.BOTTOM:L.ctrlKey||L.metaKey||L.shiftKey?W(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):B(0,-n.keyPanSpeed),ce=!0;break;case n.keys.LEFT:L.ctrlKey||L.metaKey||L.shiftKey?N(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):B(n.keyPanSpeed,0),ce=!0;break;case n.keys.RIGHT:L.ctrlKey||L.metaKey||L.shiftKey?N(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):B(-n.keyPanSpeed,0),ce=!0;break}ce&&(L.preventDefault(),n.update())}function Ee(L){if(w.length===1)d.set(L.pageX,L.pageY);else{let ce=Je(L),we=.5*(L.pageX+ce.x),me=.5*(L.pageY+ce.y);d.set(we,me)}}function _e(L){if(w.length===1)g.set(L.pageX,L.pageY);else{let ce=Je(L),we=.5*(L.pageX+ce.x),me=.5*(L.pageY+ce.y);g.set(we,me)}}function pe(L){let ce=Je(L),we=L.pageX-ce.x,me=L.pageY-ce.y,ke=Math.sqrt(we*we+me*me);p.set(0,ke)}function Ce(L){n.enableZoom&&pe(L),n.enablePan&&_e(L)}function P(L){n.enableZoom&&pe(L),n.enableRotate&&Ee(L)}function ue(L){if(w.length==1)u.set(L.pageX,L.pageY);else{let we=Je(L),me=.5*(L.pageX+we.x),ke=.5*(L.pageY+we.y);u.set(me,ke)}f.subVectors(u,d).multiplyScalar(n.rotateSpeed);let ce=n.domElement;N(2*Math.PI*f.x/ce.clientHeight),W(2*Math.PI*f.y/ce.clientHeight),d.copy(u)}function H(L){if(w.length===1)y.set(L.pageX,L.pageY);else{let ce=Je(L),we=.5*(L.pageX+ce.x),me=.5*(L.pageY+ce.y);y.set(we,me)}m.subVectors(y,g).multiplyScalar(n.panSpeed),B(m.x,m.y),g.copy(y)}function V(L){let ce=Je(L),we=L.pageX-ce.x,me=L.pageY-ce.y,ke=Math.sqrt(we*we+me*me);b.set(0,ke),x.set(0,Math.pow(b.y/p.y,n.zoomSpeed)),X(x.y),p.copy(b);let je=(L.pageX+ce.x)*.5,nt=(L.pageY+ce.y)*.5;Q(je,nt)}function z(L){n.enableZoom&&V(L),n.enablePan&&H(L)}function xe(L){n.enableZoom&&V(L),n.enableRotate&&ue(L)}function fe(L){n.enabled!==!1&&(w.length===0&&(n.domElement.setPointerCapture(L.pointerId),n.domElement.addEventListener("pointermove",A),n.domElement.addEventListener("pointerup",S)),Oe(L),L.pointerType==="touch"?De(L):O(L))}function A(L){n.enabled!==!1&&(L.pointerType==="touch"?Ae(L):de(L))}function S(L){Ge(L),w.length===0&&(n.domElement.releasePointerCapture(L.pointerId),n.domElement.removeEventListener("pointermove",A),n.domElement.removeEventListener("pointerup",S)),n.dispatchEvent(lf),r=s.NONE}function O(L){let ce;switch(L.button){case 0:ce=n.mouseButtons.LEFT;break;case 1:ce=n.mouseButtons.MIDDLE;break;case 2:ce=n.mouseButtons.RIGHT;break;default:ce=-1}switch(ce){case ds.DOLLY:if(n.enableZoom===!1)return;ae(L),r=s.DOLLY;break;case ds.ROTATE:if(L.ctrlKey||L.metaKey||L.shiftKey){if(n.enablePan===!1)return;Me(L),r=s.PAN}else{if(n.enableRotate===!1)return;ie(L),r=s.ROTATE}break;case ds.PAN:if(L.ctrlKey||L.metaKey||L.shiftKey){if(n.enableRotate===!1)return;ie(L),r=s.ROTATE}else{if(n.enablePan===!1)return;Me(L),r=s.PAN}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(Wc)}function de(L){switch(r){case s.ROTATE:if(n.enableRotate===!1)return;Z(L);break;case s.DOLLY:if(n.enableZoom===!1)return;re(L);break;case s.PAN:if(n.enablePan===!1)return;Te(L);break}}function oe(L){n.enabled===!1||n.enableZoom===!1||r!==s.NONE||(L.preventDefault(),n.dispatchEvent(Wc),Y(L),n.dispatchEvent(lf))}function se(L){n.enabled===!1||n.enablePan===!1||ne(L)}function De(L){switch(le(L),w.length){case 1:switch(n.touches.ONE){case us.ROTATE:if(n.enableRotate===!1)return;Ee(L),r=s.TOUCH_ROTATE;break;case us.PAN:if(n.enablePan===!1)return;_e(L),r=s.TOUCH_PAN;break;default:r=s.NONE}break;case 2:switch(n.touches.TWO){case us.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Ce(L),r=s.TOUCH_DOLLY_PAN;break;case us.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;P(L),r=s.TOUCH_DOLLY_ROTATE;break;default:r=s.NONE}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(Wc)}function Ae(L){switch(le(L),r){case s.TOUCH_ROTATE:if(n.enableRotate===!1)return;ue(L),n.update();break;case s.TOUCH_PAN:if(n.enablePan===!1)return;H(L),n.update();break;case s.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;z(L),n.update();break;case s.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;xe(L),n.update();break;default:r=s.NONE}}function Pe(L){n.enabled!==!1&&L.preventDefault()}function Oe(L){w.push(L.pointerId)}function Ge(L){delete D[L.pointerId];for(let ce=0;ce<w.length;ce++)if(w[ce]==L.pointerId){w.splice(ce,1);return}}function le(L){let ce=D[L.pointerId];ce===void 0&&(ce=new he,D[L.pointerId]=ce),ce.set(L.pageX,L.pageY)}function Je(L){let ce=L.pointerId===w[0]?w[1]:w[0];return D[ce]}n.domElement.addEventListener("contextmenu",Pe),n.domElement.addEventListener("pointerdown",fe),n.domElement.addEventListener("pointercancel",S),n.domElement.addEventListener("wheel",oe,{passive:!1}),this.update()}};var jr=new I;function Sn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;jr.copy(e),jr[n]=0,jr.normalize();let c=.5*o/(o+a),h=1-jr.angleTo(i)/l;return Math.sign(jr[t])===1?h*c:a/(o+a)+c+c*(1-h)}var ko=class extends pn{constructor(e=1,t=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new I,l=new I,c=new I(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,f=h.length/6,g=new I,y=.5/s;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*y,l.y-=Math.sign(l.y)*y,l.z-=Math.sign(l.z)*y,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*r,h[m+1]=c.y*Math.sign(a.y)+l.y*r,h[m+2]=c.z*Math.sign(a.z)+l.z*r,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/f)){case 0:g.set(1,0,0),u[p+0]=Sn(g,l,"z","y",r,n),u[p+1]=1-Sn(g,l,"y","z",r,t);break;case 1:g.set(-1,0,0),u[p+0]=1-Sn(g,l,"z","y",r,n),u[p+1]=1-Sn(g,l,"y","z",r,t);break;case 2:g.set(0,1,0),u[p+0]=1-Sn(g,l,"x","z",r,e),u[p+1]=Sn(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),u[p+0]=1-Sn(g,l,"x","z",r,e),u[p+1]=1-Sn(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),u[p+0]=1-Sn(g,l,"x","y",r,e),u[p+1]=1-Sn(g,l,"y","x",r,t);break;case 5:g.set(0,0,-1),u[p+0]=Sn(g,l,"x","y",r,e),u[p+1]=1-Sn(g,l,"y","x",r,t);break}}};var hf=i=>i/1e3,Xc=new Map;function ge(i,e={}){let t=i+JSON.stringify(e);return Xc.has(t)||Xc.set(t,new wn({color:i,roughness:.7,...e})),Xc.get(t)}var C_=new Eo({color:13625071,roughness:.05,transparent:!0,opacity:.28,depthWrite:!1,side:wt}),Qr=ge("#5d6166",{roughness:.5,metalness:.4}),mf={bed:"#c9d6df",crib:"#efe3d0",nightstand:"#e8dccb",wardrobe:"#efe6d8",dresser:"#efe6d8",desk:"#e2cfb4",chair:"#cfc6b8",bookshelf:"#e2cfb4",baycushion:"#e7dccd",sofa:"#b7c4b0",cornersofa:"#b7c4b0",armchair:"#d6b99a",beanbag:"#e0b98f",coffeetable:"#e8dccb",sidetable:"#d9c3a3",tvstand:"#e2cfb4",rug:"#d9cbb8",shoecab:"#efe6d8",floorlamp:"#3d3a34",plant:"#a9c39b",table:"#e2cfb4",roundtable:"#e2cfb4",island:"#e9e5de",barstool:"#6b5d4c",counter:"#e9e5de",stove:"#dcdcdc",ksink:"#e1e6ea",fridge:"#dfe4e8",cabinet:"#efe6d8",toilet:"#ffffff",vanity:"#eef1f3",shower:"#e4edf2",bathtub:"#eef3f6",washer:"#e6ebee",waterheater:"#f4f4f2",tv:"#1d1d1f",aircon:"#f6f7f8",acwall:"#f6f7f8",dishwasher:"#c9ced3",ovencol:"#efe6d8",dryer:"#e6ebee",purifier:"#f4f4f2",officechair:"#4a4f55",piano:"#1f1d1b",treadmill:"#3a3a3c"};function P_(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var L_=i=>typeof i=="string"?ge(i):i,Kc=i=>(i.castShadow=i.receiveShadow=!0,i),zn=(i,e)=>Kc(new lt(i,L_(e))),ht=(i,e=0,t=0,n=0)=>(i.rotation.set(e,t,n),i);function J(i,e,t,n,s=0,r=0,o=0){let a=zn(new pn(i,e,t),n);return a.position.set(s,r+e/2,o),a}function te(i,e,t,n,s=0,r=0,o=0,a=.04){let l=zn(new ko(i,e,t,3,Math.min(a,i/2-.001,e/2-.001,t/2-.001)),n);return l.position.set(s,r+e/2,o),l}function tt(i,e,t,n,s=0,r=0,o=0,a=28){let l=zn(new Pi(i,e,t,a),n);return l.position.set(s,r+t/2,o),l}function ln(i,e,t=0,n=0,s=0,r=40){let o=zn(new _o(i.map(([a,l])=>new he(Math.max(a,1e-4),l)),r),e);return o.position.set(t,n,s),o}function Rt(i,e,t,n,s=t,r=12){let o=new I(...i),a=new I(...e),l=zn(new Pi(s,t,o.distanceTo(a),r),n);return l.position.copy(o).add(a).multiplyScalar(.5),l.quaternion.setFromUnitVectors(new I(0,1,0),a.sub(o).normalize()),l}var ps=(i,e,t,n=40)=>zn(new wo(new Gr(i.map(s=>new I(...s)),!1,"centripetal"),n,e,10),t);function Yt(i,e,t,n,s=0,r=0,o=0,a=24){let l=zn(new as(1,a,Math.round(a*.7)),n);return l.scale.set(i,e,t),l.position.set(s,r,o),l}function Yc(i,e,t,n=0,s=0,r=0){let o=zn(new os(i,e,10,48),t);return o.rotation.x=Math.PI/2,o.position.set(n,s,r),o}function df(i,e,t){let n=new hi,s=-i/2,r=-e/2;return t=Math.min(t,i/2-.001,e/2-.001),n.moveTo(s+t,r),n.lineTo(s+i-t,r),n.quadraticCurveTo(s+i,r,s+i,r+t),n.lineTo(s+i,r+e-t),n.quadraticCurveTo(s+i,r+e,s+i-t,r+e),n.lineTo(s+t,r+e),n.quadraticCurveTo(s,r+e,s,r+e-t),n.lineTo(s,r+t),n.quadraticCurveTo(s,r,s+t,r),n}function qc(i,e,t,n,s,r,o=0,a=0,l=0){let c=df(i,e,s);c.holes.push(df(i-2*n,e-2*n,Math.max(.004,s-n)));let h=new rs(c,{depth:t,bevelEnabled:!1,curveSegments:10});h.rotateX(-Math.PI/2);let d=zn(h,r);return d.position.set(o,a,l),d}var Wt=(i,e=.8)=>"#"+new Be(i).multiplyScalar(e).getHexString(),Zc=(i,e=.2)=>"#"+new Be(i).lerp(new Be("#ffffff"),e).getHexString(),Uo=(i,e,t,n,s,r=.05,o=.02)=>[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,l])=>i.add(Rt([a*(e/2-r),0,l*(t/2-r)],[a*(e/2-r),n,l*(t/2-r)],o*.7,s,o))),I_=()=>ge("#cfd2d4",{metalness:.9,roughness:.25}),Li=()=>ge("#eef0f2",{metalness:1,roughness:.08}),Jc=()=>ge("#b9b3a8",{metalness:.85,roughness:.3}),No=()=>ge("#2b2b2d",{metalness:.6,roughness:.4}),uf=()=>ge("#dfeaee",{metalness:.55,roughness:.06}),$n=(i={})=>ge("#fbfbf9",{roughness:.12,...i}),at=i=>ge(i,{roughness:.96}),dt=i=>ge(i,{roughness:.55}),Ii=(i="#1a2636")=>ge("#0b0e13",{roughness:.1,metalness:.3,emissive:i,emissiveIntensity:.35}),ms=(i="#fff4dc",e="#ffdca0",t=.5)=>ge(i,{emissive:e,emissiveIntensity:t,roughness:.9,side:wt});function Di(i,e,t,n,s,r){let o=Jc(),a=new Ot;a.add(t?J(.01,e,.01,o,0,-e/2,.028):J(e,.01,.01,o,0,-.005,.028)),[-1,1].forEach(l=>a.add(t?J(.008,.008,.028,o,0,l*(e/2-.015)-.004,.014):J(.008,.008,.028,o,l*(e/2-.015),-.004,.014))),a.position.set(n,s,r),i.add(a)}function ff(i,e,t,n){let s=tt(.011,.014,.02,Jc(),e,t-.01,n+.01,16);s.rotation.x=Math.PI/2,i.add(s,Yt(.014,.014,.008,Jc(),e,t,n+.022,12))}function on(i,e,t,n,s,r,o,a,l,c="bar",h=null){let u=n/o,f=s/a,g=r+.018;i.add(J(n,s,.002,"#2a2724",e+n/2,t,r+.001));for(let y=0;y<o;y++)for(let m=0;m<a;m++){let p=e+u*(y+.5),b=t+f*m,x=f<.4&&u>=f;if(i.add(te(u-.005,f-.005,.018,l,p,b+.005/2,r+.009,.003)),c==="none")continue;if(c==="edge"){i.add(J(u-.05,.01,.006,"#3c3a37",p,b+f-.005-.018,g));continue}if(x){c==="knob"?ff(i,p,b+f/2,g):Di(i,Math.min(.3,u*.45),!1,p,b+f/2,g);continue}let _=Math.min(.45,f*.35),E=o===1?p+u/2-.045:y%2?p-u/2+.04:p+u/2-.04,R=Math.min(b+f-.05-_/2,Math.max(b+.05+_/2,h??b+f/2));c==="knob"?ff(i,E,R,g):Di(i,_,!0,E,R,g)}}var D_=(i,e)=>[[0,0],[i*.65,0],[i,e*.32],[i*.92,e*.62],[i*.42,e*.86],[i*.5,e]];function di(i,e,t,n,s,r,o,a,l=!0){if(i.add(ln(D_(s,r),ge(o,{roughness:.35,side:wt}),e,t,n,32)),!l)return;let c=["#f3e6d8","#e8b4a0","#f6d27a","#ffffff"];for(let h=0;h<5;h++){let d=h*1.26+a()*.4,u=.03+a()*.05,f=[e+Math.cos(d)*u,t+r+.12+a()*.14,n+Math.sin(d)*u];i.add(Rt([e,t+r*.6,n],f,.003,"#6f8f4a",.003,6),Yt(.022,.018,.022,c[h%4],...f,12))}}function k_(i,e,t,n,s=1){i.add(ln([[0,0],[.06*s,0],[.075*s,.05*s],[.08*s,.12*s],[.055*s,.2*s],[.018*s,.25*s],[.012*s,.3*s]],$n({roughness:.3}),e,t,n,32)),i.add(ln([[.13*s,0],[.1*s,.18*s]],ms("#f6ecd9","#ffdca0",.35),e,t+.26*s,n,40),Yt(.03*s,.03*s,.03*s,ms("#fff","#ffe2b0",1),e,t+.31*s,n,12))}var pf=(i,e,t,n,s)=>i.add(ln([[0,0],[e*.6,0],[e*.72,.008],[e,.02]],$n({side:wt}),t,n,s,32));function gf(i){let e=new Ot,t=hf(i.w),n=hf(i.d),s=i.color||"#ddd",r=-n/2,o=P_(Math.round(i.w*7+i.d*13+i.cx+i.cy));switch(i.type){case"bed":{let a=dt("#8d7258"),l=at(s),c=.3,h=.22,d=c+h,u=Math.max(3,Math.round(t/.28)),f=(t-.04)/u;e.add(J(t-.12,.06,n-.14,"#4a3e33",0,0,.03),te(t,c-.06,n-.08,a,0,.06,.04,.015)),e.add(te(t,1.08,.06,a,0,0,r+.03,.012));for(let x=0;x<u;x++)e.add(te(f-.006,.62,.06,at(Wt(s,.8)),-t/2+.02+f*(x+.5),.42,r+.08,.025));let g=n-.13,y=g*.66,m=n/2-.015-y/2;e.add(te(t-.06,h,g,"#f6f3ee",0,c,r+.11+g/2,.07)),e.add(te(t+.02,.27,y,l,0,d-.2,m,.04),te(t+.024,.06,.22,at("#fbfaf7"),0,d+.025,m-y/2+.11,.025)),e.add(te(t+.05,.285,.42,at(Wt(s,.62)),0,d-.205,n/2-.35,.03));let p=t>=1.3?2:1,b=(t-.16-(p-1)*.06)/p;for(let x=0;x<p;x++){let _=-t/2+.08+b/2+x*(b+.06);e.add(ht(te(b,.15,.42,at("#ffffff"),_,d-.01,r+.34,.07),-.28),ht(te(b*.62,.3,.1,at(x?"#efe7da":Wt(s,.7)),_,d,r+.54,.045),-.3))}break}case"sofa":case"armchair":{let a=at(s),l=at(Wt(s,.88)),c=Math.min(.18,t*.14),h=i.type==="armchair"?1:t>2.2?3:2,d=(t-2*c)/h,u=Math.min(.2,n*.24),f=.12,g=n-u-.02;Uo(e,t,n,f,dt("#3a3027"),.07,.018),e.add(te(t,.16,n,l,0,f,0,.03),te(t,.73,u,l,0,f,r+u/2,.06)),[-1,1].forEach(y=>e.add(te(c,.5,n,l,y*(t/2-c/2),f,0,.07)));for(let y=0;y<h;y++){let m=-t/2+c+d/2+y*d;e.add(te(d-.012,.15,g,a,m,f+.16,r+u+g/2,.055),ht(te(d-.03,.44,.16,a,m,f+.3,r+u+.08,.07),-.16))}h>1?[-1,1].forEach(y=>e.add(ht(te(.42,.42,.12,at(y<0?"#ece5d8":Wt(s,.7)),y*(t/2-c-.26),f+.32,r+u+.22,.06),-.3,y*-.25))):e.add(ht(te(.4,.26,.1,at("#ece5d8"),0,f+.33,r+u+.2,.05),-.25));break}case"cornersofa":{let a=Math.min(.95,n*.56,t*.4),l=.2,c=at(s),h=at(Wt(s,.88)),d=.1,u=(t-l-.2)/2;[[-t/2+.07,r+.07],[t/2-.07,r+.07],[t/2-.07,r+a-.07],[-t/2+.07,n/2-.07],[-t/2+a-.07,n/2-.07],[-t/2+a-.07,r+a-.07]].forEach(([y,m])=>e.add(Rt([y,0,m],[y,d,m],.012,dt("#3a3027"),.018))),e.add(te(t,.18,a,h,0,d,r+a/2,.03),te(a,.18,n-a+.02,h,-t/2+a/2,d,r+a+(n-a)/2-.01,.03)),e.add(te(t,.72,l,h,0,d,r+l/2,.06),te(l,.72,n,h,-t/2+l/2,d,0,.06),te(.2,.5,a,h,t/2-.1,d,r+a/2,.07),te(a,.5,.2,h,-t/2+a/2,d,n/2-.1,.07));for(let y=0;y<2;y++){let m=-t/2+l+u/2+y*u;e.add(te(u-.012,.15,a-l-.02,c,m,d+.18,r+l+(a-l)/2,.055),ht(te(u-.04,.42,.16,c,m,d+.3,r+l+.07,.07),-.16))}e.add(te(a-l-.02,.15,n-a-.22,c,-t/2+l+(a-l)/2,d+.18,r+a+(n-a-.2)/2,.055));let f=n-.2-l-.18,g=Math.max(1,Math.round(f/.75));for(let y=0;y<g;y++)e.add(ht(te(.16,.42,f/g-.03,c,-t/2+l+.07,d+.3,r+l+.18+f/g*(y+.5),.07),0,0,.16));e.add(ht(te(.42,.42,.12,at("#ece5d8"),-t/2+l+.3,d+.34,r+l+.24,.06),-.35,.6),ht(te(.4,.4,.12,at(Wt(s,.7)),t/2-.5,d+.34,r+l+.2,.06),-.3,-.25));break}case"nightstand":{let a=dt(s);Uo(e,t,n,.1,dt("#5a4a3b"),.04,.014),e.add(te(t,.4,n-.02,a,0,.1,-.01,.012)),on(e,-t/2+.02,.12,t-.04,.36,n/2-.02,1,2,a,"bar"),k_(e,-t*.12,.5,-n*.12),e.add(J(.16,.025,.22,"#2f5d62",t*.24,.5,.04),J(.14,.02,.2,"#e6dccd",t*.24,.525,.04));break}case"wardrobe":case"cabinet":case"shoecab":{let a=ge(s,{roughness:.55}),l=n/2-.02;if(i.type==="wardrobe"){let h=Math.max(1,Math.round(t/.5));e.add(J(t-.02,.08,n-.06,"#4a4641",0,0,-.03),J(t,2.2-.08,n-.02,a,0,.08,-.01)),on(e,-t/2,.08,t,2.2-.1,l,h,1,a,"bar",1.05),e.add(J(t,.02,n-.02,Wt(s,.9),0,2.2-.02,-.01))}else if(i.type==="shoecab"){let d=Math.max(1,Math.round(t/.45));e.add(J(t,1-.16,n-.02,a,0,.16,-.01),J(t-.04,.01,.03,ms("#fff7e6","#ffe9c4",.8),0,.16-.01,l-.06)),on(e,-t/2,.16,t,1-.16,l,d,1,a,"edge"),e.add(te(t+.01,.025,n,dt(Wt(s,.8)),0,1,0,.006)),e.add(te(.22,.015,.14,dt("#6b543f"),-t*.25,1+.025,0,.006)),di(e,t*.28,1+.025,-.03,.05,.2,"#d8cfc2",o)}else{let h=Math.max(1,Math.round(t/.5));Uo(e,t,n,.1,dt("#3a3027"),.05,.016),e.add(J(t,.85-.13,n-.02,a,0,.1,-.01)),on(e,-t/2,.62,t,.2,l,h,1,a,"bar"),on(e,-t/2,.1,t,.52,l,h,1,a,"bar",.52),e.add(te(t+.02,.03,n+.01,dt(Wt(s,.78)),0,.85-.03,0,.008)),di(e,t*.3,.85,0,.07,.24,"#e9e2d6",o),e.add(ht(J(.3,.38,.02,dt("#3a3027"),-t*.25,.85,r+.06),-.12),ht(J(.25,.33,.005,"#d9cfbf",-t*.25,.85+.03,r+.075),-.12)),e.add(ln([[0,0],[.05,0],[.12,.06],[.13,.07]],ge("#b8a58c",{roughness:.5,side:wt}),0,.85,.02,32));for(let d=0;d<3;d++)e.add(Yt(.035,.035,.035,["#d98c4a","#c9ad4f","#b5463a"][d],Math.cos(d*2.1)*.04,.85+.045,.02+Math.sin(d*2.1)*.04,14))}break}case"dresser":{let a=dt(s),l=Math.min(.34,t*.3);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([u,f])=>e.add(Rt([u*(t/2-.04),0,f*(n/2-.04)],[u*(t/2-.05),.58,f*(n/2-.05)],.012,a,.02))),e.add(J(t-.04,.14,n-.04,a,0,.58),te(t,.03,n,a,0,.72,0,.008)),on(e,-t/2+.03,.585,t-.06,.13,n/2-.02,2,1,a,"knob");let c=new lt(new os(l,.018,12,64),dt(Wt(s,.7)));c.position.set(0,.77+l,r+.04),Kc(c);let h=new lt(new $r(l,64),uf());h.position.set(0,.77+l,r+.035),e.add(c,h,J(.08,.03,.06,dt(Wt(s,.7)),0,.75,r+.04)),[["#e7c9b5",.03,.09],["#b9d0d8",.025,.12],["#f0e3cf",.02,.07]].forEach(([u,f,g],y)=>e.add(tt(f,f,g,ge(u,{roughness:.15,transparent:!0,opacity:.8}),t*.25+y*.06,.75,.02))),e.add(te(.16,.06,.1,dt("#6b543f"),-t*.28,.75,.03,.01));let d=n/2+.25;[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([u,f])=>e.add(Rt([u*.13,0,d+f*.13],[u*.12,.4,d+f*.12],.01,a,.014))),e.add(te(.34,.08,.34,at("#e8ddd0"),0,.4,d,.035));break}case"desk":{let a=dt(s),l=No();e.add(te(t,.025,n,a,0,.72,0,.006)),[-1,1].forEach(g=>{let y=g*(t/2-.06);e.add(J(.03,.72,.03,l,y,0,n/2-.06),J(.03,.72,.03,l,y,0,r+.06),J(.03,.03,n-.1,l,y,0,0),J(.03,.03,n-.1,l,y,.69,0))}),e.add(J(t-.12,.04,.015,l,0,.66,r+.06),J(.4,.09,n-.12,a,t/2-.32,.63,0)),Di(e,.16,!1,t/2-.32,.675,n/2-.06);let c=.745,h=r+.15;e.add(te(.22,.012,.16,l,0,c,h,.004),Rt([0,c,h-.02],[0,c+.2,h-.03],.012,l)),e.add(te(.62,.37,.02,"#1d1d1f",0,c+.12,h-.04,.006),J(.6,.33,.002,Ii("#27405c"),0,c+.15,h-.029)),e.add(te(.42,.015,.13,"#e8e8ea",0,c,.06,.004),te(.4,.004,.11,"#d2d2d6",0,c+.014,.06,.002),Yt(.03,.015,.05,"#e8e8ea",.3,c+.012,.07,16));let d=-t/2+.15,u=r+.12;e.add(tt(.07,.075,.02,l,d,c,u,28),ps([[d,c+.02,u],[d,c+.3,u+.03],[d+.12,c+.42,u+.1]],.008,l));let f=tt(.02,.06,.1,l,d+.14,c+.34,u+.12,24);f.rotation.x=.5,e.add(f),e.add(tt(.04,.038,.09,$n({roughness:.3}),t/2-.15,c,.05,20),te(.2,.015,.28,"#3b5566",-t/2+.3,c,.1,.004));break}case"chair":{let a=dt("#6b543f"),l=at(s),c=.44;[[-1,1],[1,1]].forEach(([h])=>e.add(Rt([h*(t/2-.04),0,n/2-.05],[h*(t/2-.05),c,n/2-.07],.012,a,.018))),[-1,1].forEach(h=>e.add(Rt([h*(t/2-.04),0,r+.03],[h*(t/2-.05),.86,r+.07],.012,a,.018))),e.add(J(t-.08,.025,.02,a,0,.15,n/2-.06),J(t-.08,.025,.02,a,0,.15,r+.05)),[-1,1].forEach(h=>e.add(J(.02,.025,n-.12,a,h*(t/2-.045),.18,0))),e.add(J(t-.06,.04,n-.1,a,0,c-.03,0),te(t-.04,.05,n-.08,l,0,c,.005,.022)),e.add(ht(te(t-.08,.15,.025,a,0,.66,r+.065,.012),-.12),ht(J(t-.08,.025,.02,a,0,.52,r+.055),-.12));break}case"bookshelf":{let h=dt(s),d=(1.8-.06-.022)/5,u=["#b88a6a","#6f8f8a","#d9c08c","#9aa58c","#a8675e","#e6dccd","#7d8ea3","#c9bfae"];e.add(J(t,1.8,.012,dt(Wt(s,.85)),0,0,r+.006),J(.022,1.8,n,h,-t/2+.022/2),J(.022,1.8,n,h,t/2-.022/2),J(t-2*.022,.06,n-.03,h,0,0,0));for(let f=0;f<=5;f++){let g=f<5?.06+f*d:1.778;if(e.add(J(t-2*.022,.022,n-.012,h,0,g,.006)),f===5)break;let y=g+.022,m=t/2-.022-.01,p=-t/2+.022+.01,b=o()<.55?p+o()*(t-.45):99;for(;p<m-.03;){if(p>=b){if(b=99,o()<.5)di(e,p+.07,y,0,.045,.16,u[Math.floor(o()*8)],o,!1);else for(let R=0;R<3;R++)e.add(J(.2-R*.02,.028,n*.7,ge(u[Math.floor(o()*8)],{roughness:.8}),p+.1,y+R*.028,.01));p+=.2;continue}if(o()<.07){p+=.03+o()*.05;continue}let x=.018+o()*.03,_=Math.min(d-.022-.03,.17+o()*.13),E=n*(.62+o()*.22);if(p+x>m)break;e.add(J(x,_,E,ge(u[Math.floor(o()*8)],{roughness:.75}),p+x/2,y,n/2-.015-E/2)),p+=x+.002}}break}case"baycushion":e.add(te(t,.08,n,at(s),0,.45,0,.03)),e.add(ht(te(t-.1,.34,.14,at("#ffffff"),0,.52,r+.14,.06),.25),ht(te(t-.1,.34,.14,at("#f0e6d6"),0,.52,n/2-.14,.06),-.25)),e.add(te(t*.8,.04,.3,at(Wt(s,.7)),0,.53,n*.12,.02),te(.28,.015,.2,dt("#8d7258"),0,.53,-n*.15,.006),tt(.035,.03,.06,$n(),0,.545,-n*.15,20));break;case"coffeetable":{let a=ge(s,{roughness:.35}),l=dt("#3a3027");[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([c,h])=>e.add(Rt([c*(t/2-.05),0,h*(n/2-.05)],[c*(t/2-.07),.365,h*(n/2-.07)],.012,l,.02))),e.add(te(t,.035,n,a,0,.365,0,.015),te(t-.12,.02,n-.12,dt(Wt(s,.85)),0,.12,0,.006)),e.add(J(.3,.03,.22,"#2f5d62",t*.2,.14,0),J(.26,.025,.19,"#d9b36c",t*.2,.17,.01)),e.add(te(.38,.015,.24,dt("#6b543f"),-t*.2,.4,0,.006),J(.22,.025,.16,"#e6dccd",-t*.22,.415,0)),e.add(ln([[0,0],[.025,0],[.035,.07],[.034,.08]],$n({side:wt}),-t*.12,.415,.06,20)),di(e,t*.24,.4,-.05,.055,.18,"#e9e2d6",o);break}case"tvstand":{let a=ge(s,{roughness:.5}),l=Math.max(2,Math.round(t/.6));Uo(e,t,n,.1,No(),.08,.012),e.add(te(t,.4,n-.02,a,0,.1,-.01,.01)),on(e,-t/2+.005,.105,t-.01,.39,n/2-.02,l,1,a,"edge"),e.add(te(1.45,.84,.025,ge("#18181a",{roughness:.4,metalness:.3}),0,.95,r+.03,.004),J(1.43,.81,.002,Ii(),0,.962,r+.0435)),e.add(te(.9,.06,.09,"#2a2a2c",0,.5,-.02,.02),J(.86,.045,.002,at("#3a3a3c"),0,.507,.026)),di(e,t/2-.25,.5,0,.06,.26,"#d8cfc2",o),e.add(J(.25,.035,.18,"#a9433b",-t/2+.3,.5,0),J(.22,.03,.16,"#e6dccd",-t/2+.3,.535,0));break}case"rug":[[t,n,.01,s,0],[t-.16,n-.16,.002,Wt(s,.82),.01],[t-.26,n-.26,.002,Zc(s,.12),.0115]].forEach(([a,l,c,h,d])=>{let u=J(a,c,l,ge(h,{roughness:1}),0,d+.002);u.castShadow=!1,e.add(u)});break;case"plant":{let a=Math.min(t,n)/2,l=.9+a*1.6,c=ge("#d9d2c5",{roughness:.6}),h=[ge("#5f8f4e",{roughness:.6,side:wt}),ge("#79a862",{roughness:.6,side:wt})];e.add(ln([[0,0],[a*.4,0],[a*.44,.02],[a*.54,.36],[a*.57,.4],[a*.52,.4],[a*.5,.37],[0,.37]],c,0,0,0,36),tt(a*.49,a*.49,.005,"#4a3a2c",0,.368,0,28)),e.add(Rt([0,.37,0],[.02,l*.62,-.01],.016,"#6b5540",.009));let d=20+Math.round(a*36),u=Math.sqrt(a/.25);for(let f=0;f<d;f++){let g=f/d,y=f*2.399+o()*.3,m=(.14+o()*.08)*(1.1-g*.4)*u,p=.03+o()*.08*u,b=new Ot;b.position.set(0,l*(.42+.58*g),0),b.rotation.set(0,-y,.1+g*.5+o()*.3,"YXZ");let x=Yt(m/2,.005,m*.27,h[f%2],p+m/2,0,0,16);x.rotation.z=-.3,b.add(J(p,.005,.005,"#6f8f4a",p/2,0,0),x),e.add(b)}break}case"table":{let a=ge(s,{roughness:.4}),l=dt(Wt(s,.55)),c=Math.max(1,Math.round(t/.62)),h=.75;[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([d,u])=>e.add(Rt([d*(t/2-.08),0,u*(n/2-.08)],[d*(t/2-.1),.715,u*(n/2-.1)],.016,l,.026))),e.add(te(t,.035,n,a,0,.715,0,.012),J(t-.22,.07,n-.22,l,0,.645)),e.add(J(t*.7,.003,.32,at("#b9a58c"),0,h,0));for(let d=0;d<c;d++)[-1,1].forEach(u=>{let f=-t/2+t/c*(d+.5),g=u*(n/2-.17);e.add(J(.38,.003,.28,at("#e7dfd1"),f,h,g)),pf(e,.12,f,h+.003,g),e.add(tt(.03,.026,.1,ge("#dfeef3",{transparent:!0,opacity:.35,roughness:.05}),f+.15,h+.003,g-u*.1,16))});di(e,0,h+.003,0,.06,.2,"#e9e2d6",o);break}case"roundtable":{let a=Math.min(.25,t*.3),l=dt("#4a3e33"),c=.75;e.add(ln([[a,0],[a,.015],[a*.8,.035],[.06,.12],[.045,.35],[.05,.6],[.12,.69],[.18,.715]],l,0,0,0,40),tt(t/2,t/2,.035,ge(s,{roughness:.4}),0,.715,0,64));for(let h=0;h<4;h++){let d=h*Math.PI/2+.4,u=t/2-.17;pf(e,.11,Math.cos(d)*u,c,Math.sin(d)*u)}di(e,0,c,0,.05,.18,"#e9e2d6",o);break}case"counter":{let a=ge(s,{roughness:.45}),l=ge("#dcd7cf",{roughness:.22}),c=Math.max(1,Math.round(t/.6)),h=n/2-.04;if(e.add(J(t-.01,.1,n-.1,"#4a4641",0,0,-.05),J(t,.72,n-.04,a,0,.1,-.02)),on(e,-t/2,.64,t,.18,h,c,1,a,"bar"),on(e,-t/2,.1,t,.54,h,c,1,a,"bar",.56),e.add(te(t+.01,.04,n,l,0,.82,0,.004),J(t,.62,.01,ge("#efece6",{roughness:.3}),0,.86,r+.005)),e.add(J(t,.7,.33,a,0,1.48,r+.165)),on(e,-t/2,1.48,t,.7,r+.33,c,1,a,"bar",1.56),e.add(J(t-.04,.01,.02,ms("#fff7e6","#ffe9c4",.8),0,1.47,r+.29)),t>=.8){e.add(te(.36,.018,.25,dt("#c9a27a"),-t/2+.3,.86,0,.005)),[.07,.06,.05].forEach((d,u)=>e.add(tt(d,d,.16-u*.03,ge(["#e9e2d6","#d6cfc3","#bfb6a8"][u],{roughness:.4}),t/2-.15-u*.15,.86,r+.1,24))),e.add(tt(.05,.045,.14,$n({roughness:.3}),t/2-.6,.86,r+.1,20));for(let d=0;d<4;d++)e.add(Rt([t/2-.6,.9,r+.1],[t/2-.6+(d-1.5)*.018,1.1,r+.1+(d%2-.5)*.02],.005,dt("#8d7258"),.006,6))}break}case"stove":{let a=ge("#b9bec3",{metalness:.8,roughness:.3});e.add(te(t,.012,n,ge("#0d0d0e",{roughness:.06,metalness:.3}),0,.862,0,.004)),(t/n>1.4?[[-t/4,0],[t/4,0]]:[[-t/4,-n/4],[t/4,-n/4],[-t/4,n/4],[t/4,n/4]]).forEach(([l,c])=>{e.add(tt(.085,.09,.008,"#2b2b2b",l,.874,c,32),tt(.045,.05,.014,ge("#6b5a45",{metalness:.7,roughness:.35}),l,.874,c,28),tt(.028,.028,.022,"#1a1a1a",l,.874,c,20));for(let h=0;h<5;h++){let d=h*Math.PI*2/5;e.add(ht(J(.07,.014,.012,"#1c1c1c",l+Math.cos(d)*.1,.874,c+Math.sin(d)*.1),0,-d))}e.add(tt(.02,.022,.018,"#222",l,.874,n/2-.04,20))}),e.add(te(t,.06,.5,a,0,1.55,r+.25,.01),J(.3,.72,.26,a,0,1.61,r+.13)),e.add(ht(J(t-.02,.3,.008,ge("#15181b",{roughness:.05,metalness:.5}),0,1.58,r+.38),-.9),J(.16,.012,.003,ge("#101214",{emissive:"#6fd0ff",emissiveIntensity:.6}),0,1.575,r+.502));break}case"ksink":{let a=ge("#c7ccd1",{metalness:.85,roughness:.28}),l=ge("#9aa1a8",{metalness:.8,roughness:.35}),c=t>=.75,h=c?t*.42:t*.7,d=n*.66;e.add(J(t,.008,n,a,0,.862,0)),(c?[-t*.23,t*.23]:[0]).forEach(g=>e.add(qc(h,d,.02,.015,.04,a,g,.862,.03),J(h-.03,.002,d-.03,l,g,.87,.03),tt(.03,.03,.003,Li(),g,.872,.03,20)));let u=c?0:t*.3,f=Li();e.add(tt(.025,.028,.03,f,u,.87,r+.06,20),ps([[u,.9,r+.06],[u,1.12,r+.06],[u,1.17,r+.1],[u,1.14,r+.18],[u,1.08,r+.2]],.012,f)),e.add(ht(J(.012,.012,.09,f,u+.035,.98,r+.09),-.3));break}case"fridge":{let a=ge(s,{metalness:.45,roughness:.28}),l=1.8,c=n/2-.05;e.add(J(t-.02,.06,n-.06,"#2a2c2e",0,0,-.03),te(t,l-.06,n-.05,a,0,.06,-.025,.02),J(t-.01,l-.07,.003,"#2a2c2e",0,.065,c+.0015)),t>.85?([-1,1].forEach(h=>{e.add(te(t/2-.004,l-.08,.04,a,h*t/4,.07,c+.023,.012)),Di(e,.8,!0,h*.035,1.05,c+.043)}),e.add(J(.1,.14,.003,Ii("#2a6f8f"),-t/4,1.25,c+.044))):(e.add(te(t-.006,1.06,.04,a,0,.72,c+.023,.012),te(t-.006,.64,.04,a,0,.07,c+.023,.012)),Di(e,.5,!0,-t/2+.06,1.05,c+.043),Di(e,t*.5,!1,0,.64,c+.043),e.add(J(.08,.1,.003,Ii("#2a6f8f"),t*.22,1.4,c+.044)));break}case"toilet":{let a=$n(),l=t*.45,c=r+n*.62,h=n*.37/l,d=Li();e.add(te(t*.88,.4,n*.24,a,0,.36,r+n*.12,.04),te(t*.92,.03,n*.27,a,0,.76,r+n*.135,.012),tt(.022,.022,.006,d,0,.79,r+n*.135,20));let u=ln([[0,0],[l*.62,0],[l*.66,.02],[l*.56,.12],[l*.62,.22],[l*.92,.33],[l,.37]],a,0,0,c,40),f=tt(l*1.01,l*1.01,.022,ge("#f4f4f2",{roughness:.2}),0,.37,c,40),g=tt(l*.97,l*.99,.02,ge("#f4f4f2",{roughness:.2}),0,.392,c,40);u.scale.z=f.scale.z=g.scale.z=h,e.add(u,f,g),[-1,1].forEach(y=>e.add(J(.03,.02,.03,d,y*t*.18,.39,c-l*h-.005)));break}case"vanity":{let a=ge(s,{roughness:.5}),l=ge("#fafafa",{roughness:.18}),c=t>=1.1?2:1,h=n-.04,d=Li();e.add(te(t,.45,h,a,0,.33,r+h/2,.008)),on(e,-t/2+.005,.335,t-.01,.44,n/2-.04,c,2,a,"edge"),e.add(te(t,.03,n,l,0,.78,0,.006));let u=Math.min(.19,t/c*.36);for(let g=0;g<c;g++){let y=c===1?0:g?t/4:-t/4;e.add(ln([[0,0],[u*.55,0],[u*.85,.03],[u,.1],[u*.97,.12]],$n({side:wt}),y,.81,.03,40),tt(.018,.018,.003,d,y,.812,.03,16)),e.add(tt(.02,.022,.02,d,y,.81,r+.06,16),ps([[y,.83,r+.06],[y,1.03,r+.06],[y,1.07,r+.11],[y,1.03,r+.15]],.01,d),ht(J(.01,.01,.06,d,y,1.05,r+.04),.4))}let f=Math.min(t*.9,c*.7);e.add(te(f+.02,.82,.02,ms("#fff7e6","#ffe9c4",.9),0,1.14,r+.01,.01),J(f,.8,.01,uf(),0,1.15,r+.025)),e.add(tt(.028,.028,.12,ge("#c8b8a6",{roughness:.3}),t/2-.08,.81,r+.1,16),te(.18,.03,.12,at("#e9e2d6"),-t/2+.12,.81,.05,.012));break}case"shower":{let a=Li(),l=-t/4;e.add(te(t,.05,n,ge("#f4f4f2",{roughness:.3}),0,0,0,.01),J(t*.6,.003,.05,ge("#9aa1a8",{metalness:.8,roughness:.3}),0,.05,r+.08)),[[t,.01,0,n/2-.005],[.01,n,t/2-.005,0]].forEach(([c,h,d,u])=>{let f=J(c,1.95,h,C_,d,.05,u);f.castShadow=!1,e.add(f)}),e.add(J(.02,1.95,.02,Qr,t/2-.01,.05,n/2-.01),J(.02,1.95,.03,Qr,-t/2+.01,.05,n/2-.005),J(.03,1.95,.02,Qr,t/2-.005,.05,r+.01)),e.add(J(t,.015,.02,Qr,0,1.985,n/2-.005),J(.02,.015,n,Qr,t/2-.005,1.985,0)),e.add(te(.14,.1,.04,a,l,1,r+.02,.01),Rt([l,1.1,r+.03],[l,1.95,r+.03],.012,a)),e.add(ps([[l,1.95,r+.03],[l,2.02,r+.06],[l,2.03,r+.22]],.01,a),te(.24,.012,.24,a,l,2.02,r+.25,.004)),e.add(ht(tt(.015,.02,.2,a,l+.1,1.25,r+.05,16),.25),Yt(.03,.012,.03,a,l+.1,1.47,r+.08,16)),e.add(J(.26,.012,.1,$n(),t/2-.2,1.2,r+.05)),[["#e6dccd",.03,.18],["#2f5d62",.025,.15],["#f4f4f2",.028,.12]].forEach(([c,h,d],u)=>e.add(tt(h,h,d,ge(c,{roughness:.3}),t/2-.28+u*.07,1.212,r+.05,16)));break}case"bathtub":{let a=$n(),l=.56,c=.07,h=Li();e.add(qc(t,n,l,c,.14,a),J(t-.1,.12,n-.1,a,0,0,0),J(t-2*c+.004,.004,n-2*c+.004,ge("#bfe0ea",{roughness:.03,transparent:!0,opacity:.6}),0,.4,0));let d=t/2-c/2;e.add(ps([[d,l-.02,0],[d,l+.1,0],[d-.06,l+.13,0],[d-.13,l+.09,0]],.014,h)),[-1,1].forEach(u=>e.add(tt(.02,.02,.04,h,d,l,u*.1,16))),e.add(ht(te(.08,.16,.3,a,-t/2+c+.06,l-.12,0,.04),0,0,-.5),te(.22,.05,.16,at("#e9e2d6"),d-.05,l,n/2-.1,.02));break}case"washer":case"dryer":{let a=ge(s,{roughness:.35}),l=Math.min(t,n)*.25,c=n/2-.02;e.add(J(t-.02,.04,n-.04,"#8f969b",0,0,-.02),te(t,.81,n-.02,a,0,.04,-.01,.025)),e.add(J(t-.04,.1,.006,Zc(s,.3),0,.72,c+.003),te(.18,.07,.01,a,-t/2+.12,.735,c+.006,.004)),e.add(J(.12,.035,.003,Ii("#1f6f6a"),t*.14,.745,c+.007));let h=tt(.03,.03,.02,Li(),-t*.02,.75,c+.016,28);h.rotation.x=Math.PI/2,e.add(h);let d=new lt(new $r(l,40),ge("#1b1f22",{roughness:.6}));d.position.set(0,.4,c+.004),e.add(d);let u=new lt(new os(l+.02,.022,14,48),ge("#c7cfd5",{metalness:.7,roughness:.25}));u.position.set(0,.4,c+.016),Kc(u),e.add(u);let f=l*1.42,g=new lt(new as(f,32,12,0,Math.PI*2,0,.78),ge(i.type==="dryer"?"#4a4038":"#26343d",{roughness:.04,metalness:.2,transparent:!0,opacity:.8}));g.rotation.x=Math.PI/2,g.position.set(0,.4,c+.012-f*Math.cos(.78)),e.add(g),e.add(J(t-.06,.004,.003,"#b9c3ca",0,.08,c+.002));break}case"crib":{let a=dt(s);e.add(te(t-.09,.12,n-.09,at("#ffffff"),0,.3,0,.04),J(t-.06,.025,n-.06,a,0,.28)),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([h,d])=>e.add(te(.045,.95,.045,a,h*(t/2-.022),0,d*(n/2-.022),.008),Yt(.028,.028,.028,a,h*(t/2-.022),.97,d*(n/2-.022),14))),[-1,1].forEach(h=>{let d=h*(n/2-.022),u=h*(t/2-.022);e.add(te(t-.05,.035,.03,a,0,.88,d,.008),te(t-.05,.035,.03,a,0,.25,d,.008),te(.03,.035,n-.05,a,u,.88,0,.008),te(.03,.035,n-.05,a,u,.25,0,.008));for(let f=-t/2+.09;f<t/2-.05;f+=.075)e.add(Rt([f,.28,d],[f,.88,d],.009,a,.009,8));for(let f=-n/2+.09;f<n/2-.05;f+=.075)e.add(Rt([u,.28,f],[u,.88,f],.009,a,.009,8))}),e.add(te(t*.5,.03,n-.14,at("#f3d9c9"),t*.12,.42,0,.015),te(.3,.06,.2,at("#fbfaf7"),-t/2+.22,.42,0,.03));let l=-t*.3+.1,c="#c9a27a";e.add(Yt(.05,.06,.045,c,l,.5,.12),Yt(.045,.042,.04,c,l,.59,.12),Yt(.016,.016,.01,c,l-.032,.625,.12),Yt(.016,.016,.01,c,l+.032,.625,.12));break}case"beanbag":{let a=ge(s,{roughness:.95});e.add(Yt(t*.5,.3,n*.5,a,0,.3,0,40),Yt(t*.42,.22,n*.22,a,0,.5,r+n*.26,32));break}case"sidetable":{let a=Math.min(t,n)/2,l=No();e.add(ln([[a*.55,0],[a*.55,.012],[.03,.035],[.018,.3],[.025,.5],[.08,.52]],l,0,0,0,40),tt(a,a*.98,.025,ge(s,{roughness:.35}),0,.52,0,48)),e.add(J(.16,.02,.12,"#4f6b8a",-a*.25,.545,0)),di(e,a*.35,.545,-a*.1,.035,.12,"#e9e2d6",o,!1);break}case"floorlamp":{let a=Math.min(t,n)/2,l=ge(s,{roughness:.35,metalness:.5});e.add(ln([[0,0],[a*.55,0],[a*.58,.012],[a*.5,.03],[.02,.035]],l,0,0,0,40),Rt([0,.03,0],[0,1.36,0],.011,l)),e.add(ln([[a*.85,0],[a*.55,.36]],ms("#f6ecd9","#ffdca0",.45),0,1.22,0,48),Yt(.035,.035,.035,ms("#fff","#ffe2b0",1.2),0,1.36,0,12)),e.add(Yc(a*.85,.004,l,0,1.22,0),Yc(a*.55,.004,l,0,1.58,0));break}case"island":{let a=ge(s,{roughness:.45}),l=ge("#dcd7cf",{roughness:.2}),c=n-.3,h=Math.max(1,Math.round((t-.1)/.6)),d=new Ot,u=c/2-.03;d.add(J(t-.12,.1,c-.08,"#4a4641",0,0,-.04),J(t-.1,.74,c-.03,a,0,.1,-.015)),on(d,-t/2+.05,.64,t-.1,.2,u,h,1,a,"bar"),on(d,-t/2+.05,.1,t-.1,.54,u,h,1,a,"bar",.56),d.rotation.y=Math.PI,d.position.z=r+c/2,e.add(d),e.add(te(t,.05,n,l,0,.84,0,.006)),[-1,1].forEach(f=>e.add(J(.04,.84,n,l,f*(t/2-.02),0,0))),e.add(ln([[0,0],[.06,0],[.14,.06],[.15,.07]],ge("#6b543f",{roughness:.5,side:wt}),t*.22,.89,0,32));for(let f=0;f<4;f++)e.add(Yt(.04,.04,.04,["#d98c4a","#9fbf5a","#b5463a","#e6c14f"][f],t*.22+Math.cos(f*1.6)*.05,.935+(f===3?.04:0),Math.sin(f*1.6)*.05,14));di(e,-t*.25,.89,-.05,.05,.22,"#e9e2d6",o);break}case"barstool":{let a=Math.min(t,n)/2,l=No(),c=.7;[[1,1],[1,-1],[-1,1],[-1,-1]].forEach(([h,d])=>e.add(Rt([h*a*.72,0,d*a*.72],[h*a*.4,c,d*a*.4],.011,l))),e.add(Yc(Math.SQRT2*a*(.72-.32*.4),.008,l,0,.28,0),tt(a*.55,a*.55,.02,l,0,c-.01,0,32)),e.add(ln([[0,0],[a*.85,0],[a*.95,.02],[a*.97,.045],[a*.9,.07],[0,.075]],ge(s,{roughness:.6}),0,c,0,40));break}case"waterheater":{let a=Math.min(n/2,.23),l=t-.06,c=1.95,h=r+a+.02,d=ge(s,{roughness:.35}),u=ge("#cfd4d8",{roughness:.4}),f=zn(new Pi(a,a,l,40),d);f.rotation.z=Math.PI/2,f.position.set(0,c,h),e.add(f),[-1,1].forEach(g=>e.add(Yt(.035,a*.99,a*.99,u,g*l/2,c,h,32),J(.05,a*1.1,.02,"#9a9ea3",g*l*.3,c-a*.55,r+.01))),e.add(te(.2,.09,.02,"#e7eaec",l*.18,c-.05,h+a*.93,.008),J(.07,.03,.002,Ii("#2f8f7a"),l*.18-.04,c-.02,h+a*.93+.011)),[[-l*.3,"#3b7bbf"],[-l*.18,"#c0463a"]].forEach(([g,y])=>e.add(Rt([g,c-a*.8,h],[g,1.3,h],.012,I_()),tt(.02,.02,.03,y,g,1.5,h,12)));break}case"tv":{let a=t*.5625,l=1.2-a/2,c=r+.03;e.add(te(t*.6,a*.6,.03,"#222",0,l+a*.2,r+.015,.01)),e.add(te(t,a,.025,ge("#18181a",{roughness:.4,metalness:.3}),0,l,c+.01,.004),J(t-.016,a-.022,.002,Ii("#1f2b3a"),0,l+.014,c+.0235),J(.04,.006,.002,"#8a8a8e",0,l+.004,c+.0235));break}case"aircon":{let a=ge(s,{roughness:.3}),l=1.8,c=n/2-.005;e.add(te(t,.06,n,"#cfd3d6",0,0,0,.015),te(t-.01,l-.06,n-.01,a,0,.06,0,.06)),e.add(te(t-.06,1,.01,ge(Zc(s,.4),{roughness:.12}),0,.22,c,.005),J(t-.1,.42,.01,"#3d4145",0,1.28,c));for(let h=0;h<8;h++)e.add(ht(J(t-.11,.012,.03,"#e4e7ea",0,1.3+h*.05,c+.008),-.35));e.add(J(.1,.035,.003,ge("#101214",{emissive:"#4fb3a5",emissiveIntensity:.7}),0,1.12,c+.006));for(let h=0;h<8;h++)e.add(J(t-.12,.005,.004,"#b9bfc4",0,.09+h*.015,c+.002));break}case"acwall":{let l=ge(s,{roughness:.3}),c=new hi;c.moveTo(0,.02),c.lineTo(0,.3),c.lineTo(n*.75,.3),c.quadraticCurveTo(n,.3,n,.3*.55),c.quadraticCurveTo(n,0,n*.55,0),c.lineTo(.02,0),c.lineTo(0,.02);let h=new rs(c,{depth:t-.02,bevelEnabled:!0,bevelThickness:.01,bevelSize:.006,bevelSegments:3,curveSegments:16});h.rotateY(-Math.PI/2),h.translate((t-.02)/2,2.2,r),e.add(zn(h,l)),e.add(J(t-.12,.004,.07,"#3a3d40",0,2.19,r+n*.55),ht(J(t-.12,.008,.06,l,0,2.18,r+n*.72),.35)),e.add(J(.06,.018,.002,ge("#101214",{emissive:"#4fb3a5",emissiveIntensity:.7}),t*.3,2.2+.3*.5,r+n+.007));for(let d=0;d<6;d++)e.add(J(t-.12,.003,.008,"#d5d9dc",0,2.2+.3+.006,r+.03+d*.022));break}case"dishwasher":{let a=ge(s,{metalness:.55,roughness:.28}),l=n/2-.02;e.add(J(t-.01,.08,n-.07,"#3a3834",0,0,-.035),J(t-.005,.76,n-.03,"#8b9095",0,.08,-.015)),e.add(te(t-.006,.7,.02,a,0,.085,l,.004),J(t-.006,.055,.02,"#26282a",0,.785,l));for(let c=0;c<4;c++)e.add(J(.012,.006,.002,ge("#101214",{emissive:c?"#6fd0ff":"#7fe08a",emissiveIntensity:.8}),t*.1+c*.03,.81,l+.011));Di(e,t*.6,!1,0,.74,l+.01);break}case"ovencol":{let a=ge(s,{roughness:.5}),l=2.1,c=n/2-.02,h=ge("#1c1d1f",{roughness:.3,metalness:.5}),d=ge("#0b0c0d",{roughness:.03,metalness:.6});e.add(J(t-.02,.08,n-.06,"#4a4641",0,0,-.03),J(t,l-.08,n-.02,a,0,.08,-.01)),on(e,-t/2,.08,t,.6,c,1,2,a,"bar"),on(e,-t/2,1.78,t,l-1.8,c,1,1,a,"bar",1.84),[[.7,.58],[1.3,.46]].forEach(([u,f])=>{e.add(J(t-.02,f-.01,.02,h,0,u,c+.01),J(t-.1,f*.52,.003,d,0,u+f*.1,c+.021),J(t-.04,.06,.003,"#2a2c2e",0,u+f-.075,c+.021)),e.add(J(.08,.022,.002,ge("#101214",{emissive:"#ff9a3c",emissiveIntensity:.7}),0,u+f-.056,c+.023)),Di(e,t*.7,!1,0,u+f*.72,c+.02)});break}case"purifier":{let a=ge(s,{roughness:.45}),l=.72;e.add(te(t,l,n,a,0,0,0,Math.min(t,n)*.2),te(t-.05,.006,n-.05,"#8d959b",0,l-.002,0,.02));for(let h=0;h<7;h++)e.add(J(t-.07,.004,.006,"#6f777d",0,l+.002,-n/2+.05+h*(n-.1)/6));e.add(te(t-.06,.42,.006,at("#c8ccd0"),0,.06,n/2-.001,.01));let c=new lt(new os(.03,.004,8,32),ge("#101214",{emissive:"#4fb3a5",emissiveIntensity:.8}));c.position.set(0,.6,n/2+.002),e.add(c);break}case"officechair":{let a=Math.min(t,n)*.46,l=Wt(s,.75),c=ge("#2b2b2d",{roughness:.45}),h=Li();for(let u=0;u<5;u++){let f=u*Math.PI*2/5,g=Math.sin(f)*a*.95,y=Math.cos(f)*a*.95;e.add(Rt([0,.1,0],[g,.07,y],.022,c,.014,10),tt(.008,.008,.03,c,g,.04,y,8),ht(tt(.026,.026,.03,"#111",g,.026-.015,y,16),0,f,Math.PI/2))}e.add(tt(.05,.06,.05,c,0,.08,0,20),tt(.025,.025,.22,h,0,.12,0,16),tt(.036,.036,.12,c,0,.12,0,16),te(.22,.05,.22,c,0,.34,.02,.01)),e.add(te(t*.78,.03,n*.72,c,0,.38,.04,.01),te(t*.8,.08,n*.74,at(s),0,.4,.05,.035)),e.add(ps([[0,.36,0],[0,.38,r+.12],[0,.6,r+.07]],.02,c));let d=qc(t*.72,.6,.03,.025,.08,c);d.rotation.x=Math.PI/2-.12,d.position.set(0,.88,r+.06),e.add(d),e.add(ht(J(t*.68,.56,.006,ge(l,{roughness:.85,transparent:!0,opacity:.88,side:wt}),0,.6,r+.085),-.12),ht(te(t*.5,.08,.03,at(s),0,.66,r+.11,.015),-.12)),e.add(Rt([-.05,1.14,r+.025],[-.05,1.22,r+.015],.008,c),Rt([.05,1.14,r+.025],[.05,1.22,r+.015],.008,c),te(t*.45,.12,.05,at(l),0,1.2,r+.02,.025)),[-1,1].forEach(u=>e.add(J(.035,.22,.035,c,u*t*.4,.42,.04),te(.07,.03,n*.4,c,u*t*.4,.63,.04,.012)));break}case"piano":{let a=ge(s,{roughness:.12,metalness:.1}),l=n*.5,c=r+l,h=1.25,d=n*.22-.03,u=ge("#faf8f3",{roughness:.3}),f=ge("#111",{roughness:.25}),g=(t-.12)/52;e.add(J(t,h,l,a,0,0,r+l/2),te(t+.02,.03,l+.03,a,0,h,r+l/2+.01,.008)),[-1,1].forEach(m=>e.add(te(.06,.13,d+.06,a,m*(t/2-.03),.6,c+(d+.06)/2,.01),J(.05,.6,.05,a,m*(t/2-.08),0,c+d+.01),J(.06,.04,n-l,a,m*(t/2-.08),0,c+(n-l)/2))),e.add(J(t-.12,.08,d+.05,a,0,.6,c+(d+.05)/2),J(t-.12,.1,.03,a,0,.68,c+.015));for(let m=0;m<52;m++){let p=-t/2+.06+g*(m+.5);e.add(J(g-.0015,.022,d,u,p,.68,c+.03+d/2)),m<51&&"ACDFG".includes("ABCDEFG"[m%7])&&e.add(J(g*.58,.02,d*.62,f,p+g/2,.7,c+.03+d*.31))}e.add(ht(J(t*.42,.18,.012,a,0,.84,c+.012),-.25)),[-.06,0,.06].forEach(m=>e.add(J(.025,.012,.07,ge("#c9a35a",{metalness:.9,roughness:.3}),m,.05,c+.03)));let y=tt(0,.05,.2,dt("#5a3e2b"),t*.3,h+.03,r+l/2,4);y.rotation.y=Math.PI/4,e.add(y),e.add(ht(J(.14,.18,.015,dt("#c9a27a"),-t*.3,h+.03,r+.06),-.15),ht(J(.11,.14,.002,"#9fb3c2",-t*.3,h+.05,r+.07),-.15));break}case"treadmill":{let a=ge(s,{roughness:.55}),l=ge("#2a2a2c",{roughness:.5}),c=ge("#9a9ea3",{metalness:.6,roughness:.4});e.add(te(t,.14,n-.25,a,0,.03,.125,.03),J(t-.16,.006,n-.5,"#141414",0,.17,.15)),[-1,1].forEach(d=>e.add(J(.07,.008,n-.45,c,d*(t/2-.05),.17,.15))),[r+.06,n/2-.06].forEach(d=>[-1,1].forEach(u=>e.add(J(.06,.03,.06,l,u*(t/2-.06),0,d)))),e.add(te(t,.22,.32,a,0,0,r+.16,.05)),[-1,1].forEach(d=>e.add(Rt([d*(t/2-.06),.15,r+.2],[d*(t/2-.06),1.15,r+.3],.025,l,.022),ps([[d*(t/2-.06),1,r+.28],[d*(t/2-.06),1,r+.5],[d*(t/2-.07),.97,r+.62]],.018,l)));let h=new Ot;h.position.set(0,1.2,r+.31),h.rotation.x=-.5,h.add(te(t*.8,.2,.08,l,0,-.1,0,.02),J(t*.4,.11,.004,Ii("#2a5d8f"),0,-.055,.041)),e.add(h);break}default:e.add(J(t,.8,n,s))}return e}var ea=4,yf=280,vf=110,jc=[{key:"hip",label:"Hip",note:"Common on Malaysian bungalows"},{key:"gable",label:"Gable",note:"Common on Malaysian bungalows"},{key:"flat",label:"Flat",note:"Modern bungalow"},{key:"none",label:"None",note:"No roof"}],ur=(i,e,t=Kn())=>({id:ft("lvl"),kind:i,name:e,plan:t});function Oo(i){let e=0;return i.map(t=>t.kind==="rooftop"?{...t,name:"Rooftop"}:{...t,name:`Floor ${++e}`})}var Qc=i=>i.filter(e=>e.kind!=="rooftop").length;function U_(i){let e=[];for(let t of i.walls){let n=Math.hypot(t.x2-t.x1,t.y2-t.y1)||1,s=-(t.y2-t.y1)/n,r=(t.x2-t.x1)/n,o=(t.x1+t.x2)/2,a=(t.y1+t.y2)/2,l=15,c=i.rooms.some(d=>Vi({x:o+s*l,y:a+r*l},d.points)),h=i.rooms.some(d=>Vi({x:o-s*l,y:a-r*l},d.points));c!==h&&e.push({id:ft("wall"),x1:t.x1,y1:t.y1,x2:t.x2,y2:t.y2})}return e}function _f(i,e){let t=i?U_(i):[];if(!t.length)return Kn();let n=gi(Kn(),t),s=e==="rooftop";return{...n,rooms:n.rooms.map((r,o)=>({...r,name:s?o?`Terrace ${o+1}`:"Rooftop Terrace":o?`Room ${o+1}`:"Living Area",floor:s?"deck":"wood"}))}}var bf=i=>i.furniture.some(e=>/^stairs/.test(e.kind));function Mf(i){let e=[...i.rooms].sort((t,n)=>xf(n.points)-xf(t.points));for(let t of e){let n=t.points.map(h=>h.x),s=t.points.map(h=>h.y),r=Math.min(...n),o=Math.max(...n),a=Math.min(...s),l=Math.max(...s);if(o-r<160||l-a<360)continue;let c={x:o-70,y:(a+l)/2};if(Vi(c,t.points))return{x:c.x,y:c.y,rot:0}}return null}var xf=i=>{let e=0;for(let t=0;t<i.length;t++){let n=i[t],s=i[(t+1)%i.length];e+=n.x*s.y-s.x*n.y}return Math.abs(e/2)};function eh(i,e,t){return!e&&!t?i:{...i,walls:i.walls.map(n=>({...n,x1:n.x1+e,y1:n.y1+t,x2:n.x2+e,y2:n.y2+t})),rooms:i.rooms.map(n=>({...n,points:n.points.map(s=>({x:s.x+e,y:s.y+t}))})),openings:i.openings.map(n=>({...n,x:n.x+e,y:n.y+t})),furniture:i.furniture.map(n=>({...n,x:n.x+e,y:n.y+t})),measures:(i.measures??[]).map(n=>({...n,x1:n.x1+e,y1:n.y1+t,x2:n.x2+e,y2:n.y2+t}))}}var gs=30.48,wf=10.7639,Fo=[{key:"compact",label:"Compact Banglo Lot",wFt:50,lFt:80},{key:"standard",label:"Standard Banglo Lot",wFt:50,lFt:100},{key:"medium",label:"Medium Banglo Lot",wFt:60,lFt:100},{key:"spacious",label:"Spacious Banglo Lot",wFt:75,lFt:100},{key:"large",label:"Large Banglo Lot",wFt:100,lFt:100}],mn=i=>Math.round(i).toLocaleString("en-MY"),Bo=i=>i.wFt*i.lFt,fr=i=>`${mn(i.wFt)}' \xD7 ${mn(i.lFt)}' (${mn(Bo(i))} sq ft)`,zo=i=>i.key==="custom"?"Custom owner lot":Fo.find(e=>e.key===i.key)?.label||"Banglo lot",th=i=>({x:0,y:0,w:Math.round(i.wFt*gs),h:Math.round(i.lFt*gs)});function Sf(i){let e=null;for(let t of i){let n=Pn(t.plan);n&&(e=e?{minX:Math.min(e.minX,n.minX),minY:Math.min(e.minY,n.minY),maxX:Math.max(e.maxX,n.maxX),maxY:Math.max(e.maxY,n.maxY)}:{...n})}return e}var ta=(i,e)=>!i||i.minX>=e.x-.5&&i.minY>=e.y-.5&&i.maxX<=e.x+e.w+.5&&i.maxY<=e.y+e.h+.5;function Ho(i,e){let t=Math.round((i.rot||0)/90)%2!==0,n=(t?e.d:e.w)/2,s=(t?e.w:e.d)/2;return{minX:i.x-n,minY:i.y-s,maxX:i.x+n,maxY:i.y+s}}function pr(i,e){let t=Pn(i);if(!t)return null;for(let n of i.furniture){let s=e(n);if(!s)continue;let r=Ho(n,s);t={minX:Math.min(t.minX,r.minX),minY:Math.min(t.minY,r.minY),maxX:Math.max(t.maxX,r.maxX),maxY:Math.max(t.maxY,r.maxY)}}return t}var na=i=>i.some(e=>!Rn(e.plan));var xs=i=>!!i&&["ground","stones","pool","terrace","rug"].includes(i.shape),En=(i,e)=>xs(e)&&(i.layer?i.layer==="under":["ground","stones"].includes(e.shape)),Ef=i=>!!i&&(["pool","ground","stones","terrace","fence"].includes(i.shape)||i.kind==="hedge"),Tf=i=>i.shape==="fence"||i.kind==="hedge"?["e","w"]:["e","w","n","s"];function ys(i,e){let{w:t,d:n}=i,s=-t/2,r=-n/2,o=`var(--furn-${i.tone})`,a=e?"var(--primary-strong)":"var(--furn-edge)",l=e?3:1.5,c=(d,u,f,g,y,m=o,p=l)=>`<rect x="${d}" y="${u}" width="${f}" height="${g}" rx="${y}" style="fill:${m}" stroke="${a}" stroke-width="${p}"/>`,h=(d,u,f,g,y=1)=>`<line x1="${d}" y1="${u}" x2="${f}" y2="${g}" stroke="${a}" stroke-width="${y}"/>`;switch(i.shape){case"sofa":{let d=Math.min(18,t*.15),u=Math.min(22,n*.28);return`<g>${c(s,r,t,n,10)}${c(s,r,t,u,8)}${c(s,r,d,n,8)}${c(-s-d,r,d,n,8)}${t>150?h(0,r+u,0,-r-6):""}</g>`}case"bed":{let d=t>120?2:1,u=(t-20-(d-1)*8)/d,f="";for(let g=0;g<d;g++)f+=c(s+10+g*(u+8),r+16,u,30,8,"var(--furn-white)",1);return`<g>${c(s,r,t,n,6)}${c(s,r,t,10,3,"var(--furn-wood)")}${f}${c(s+2,r+n*.38,t-4,n*.62-2,5,"var(--furn-fabric)",1)}</g>`}case"chair":return`<g>${c(s+3,r+6,t-6,n-8,8)}${c(s,r,t,9,4)}</g>`;case"rug":return`<g opacity="0.85">${c(s,r,t,n,4)}<rect x="${s+10}" y="${r+10}" width="${t-20}" height="${n-20}" rx="3" fill="none" stroke="${a}" stroke-width="1" stroke-dasharray="6 4"/></g>`;case"plant":{let d=Math.min(t,n)/2;return`<g><circle r="${d}" style="fill:${o}" stroke="${a}" stroke-width="${l}"/><circle r="${d/2}" style="fill:var(--furn-wood)" stroke="${a}" stroke-width="1"/></g>`}case"counter":return`<g>${c(s,r,t,n,2)}${h(s,-r-6,-s,-r-6)}${t>=200?c(-25,r+10,50,n-24,6,"var(--furn-metal)",1):""}</g>`;case"stove":{let d="";for(let u of[-1,1])for(let f of[-1,1])d+=`<circle cx="${u*t/4}" cy="${f*n/4}" r="${Math.min(t,n)/7}" fill="none" stroke="${a}" stroke-width="2"/>`;return`<g>${c(s,r,t,n,3)}${d}</g>`}case"toilet":return`<g>${c(s,r,t,n*.28,4)}<ellipse cx="0" cy="${r+n*.62}" rx="${t/2-2}" ry="${n*.36}" style="fill:${o}" stroke="${a}" stroke-width="${l}"/></g>`;case"sink":return`<g>${c(s,r,t,n,6)}<ellipse cx="0" cy="4" rx="${t/2-10}" ry="${n/2-10}" fill="none" stroke="${a}" stroke-width="1.5"/></g>`;case"bath":return`<g>${c(s,r,t,n,10)}<rect x="${s+10}" y="${r+10}" width="${t-20}" height="${n-20}" rx="${n/3}" fill="none" stroke="${a}" stroke-width="1.5"/></g>`;case"shower":return`<g><rect x="${s}" y="${r}" width="${t}" height="${n}" style="fill:${o};fill-opacity:.6" stroke="${a}" stroke-width="${l}"/>${h(s,r,-s,-r)}${h(-s,r,s,-r)}<circle r="5" style="fill:var(--furn-white)" stroke="${a}" stroke-width="1"/></g>`;case"shelf":{let d=Math.max(2,Math.round(t/45)),u="";for(let f=0;f<d-1;f++)u+=h(s+(f+1)*t/d,r,s+(f+1)*t/d,-r);return`<g>${c(s,r,t,n,2)}${u}</g>`}case"round":return`<g><ellipse rx="${t/2}" ry="${n/2}" style="fill:${o}" stroke="${a}" stroke-width="${l}"/><ellipse rx="${t/3}" ry="${n/3}" fill="none" stroke="${a}" stroke-width="1"/></g>`;case"lamp":{let d=Math.min(t,n)/2;return`<g><circle r="${d}" style="fill:${o}" stroke="${a}" stroke-width="${l}"/><circle r="${d/2.2}" style="fill:var(--furn-white)" stroke="${a}" stroke-width="1"/></g>`}case"screen":return`<g>${c(s,r,t,n,1)}${h(s+3,0,-s-3,0,1)}</g>`;case"mirror":return`<g>${c(s,r,t,n,1)}<line x1="${s+4}" y1="0" x2="${-s-4}" y2="0" stroke="var(--furn-white)" stroke-width="1" stroke-dasharray="6 4"/></g>`;case"stairs":{let d=Math.max(4,Math.round(n/28)),u="";for(let f=1;f<d;f++)u+=h(s,r+f*n/d,-s,r+f*n/d);return`<g>${c(s,r,t,n,2)}${u}${h(0,-r-10,0,r+14,1.5)}<path d="M-8 ${r+24} L0 ${r+12} L8 ${r+24}" fill="none" stroke="${a}" stroke-width="1.5"/></g>`}case"column":{let d=Math.min(t,n)/2;return`<g><circle r="${d}" style="fill:${o}" stroke="${a}" stroke-width="${l}"/><circle r="${d*.6}" fill="none" stroke="${a}" stroke-width="1"/></g>`}case"fence":{let d=Math.max(2,Math.round(t/50)),u="";for(let f=0;f<d;f++)u+=c(s+f*(t-6)/(d-1),r-2,6,n+4,1,"var(--furn-wood)",1);return`<g>${c(s,r,t,n,1)}${u}</g>`}case"arch":return`<g>${c(s,r,16,n,2)}${c(-s-16,r,16,n,2)}<line x1="${s+16}" y1="0" x2="${-s-16}" y2="0" stroke="${a}" stroke-width="1.5" stroke-dasharray="6 4"/></g>`;case"roof":{let d=n/2;return`<g opacity="0.85">${c(s,r,t,n,2)}${h(s,r,s+d,0,1.5)}${h(-s,r,-s-d,0,1.5)}${h(s,-r,s+d,0,1.5)}${h(-s,-r,-s-d,0,1.5)}${h(s+d,0,-s-d,0,2)}</g>`}case"tree":{let d=Math.min(t,n)/2,u="";for(let f=0;f<6;f++){let g=f*Math.PI/3;u+=`<circle cx="${Math.cos(g)*d*.55}" cy="${Math.sin(g)*d*.55}" r="${d*.48}" style="fill:${o}" stroke="${a}" stroke-width="${l}"/>`}return`<g>${u}<circle r="${d*.55}" style="fill:${o}"/><circle r="${d*.14}" style="fill:var(--furn-wood)" stroke="${a}" stroke-width="1"/></g>`}case"person":return`<g><ellipse rx="${t/2}" ry="${n/2}" style="fill:${o}" stroke="${a}" stroke-width="${l}"/><circle r="${n*.4}" style="fill:var(--furn-white)" stroke="${a}" stroke-width="1"/></g>`;case"pet":return`<g><ellipse rx="${t/2}" ry="${n/2}" style="fill:${o}" stroke="${a}" stroke-width="${l}"/><circle cy="${-r-t*.3}" r="${t*.36}" style="fill:${o}" stroke="${a}" stroke-width="1.5"/></g>`;case"cabinet":return`<g>${c(s,r,t,n,2)}${h(0,r+3,0,-r-3,1)}<circle cx="-5" cy="${-r-6}" r="1.8" fill="${a}"/><circle cx="5" cy="${-r-6}" r="1.8" fill="${a}"/></g>`;case"appliance":return`<g>${c(s,r,t,n,3)}${c(s+4,r+4,t-8,n-8,2,"none",1)}<circle r="${Math.min(t,n)/6}" fill="none" stroke="${a}" stroke-width="1.5"/></g>`;case"pool":{let d=Math.min(45,Math.min(t,n)*.1),u=Math.min(22,Math.min(t,n)*.05),f=s+d,g=r+d,y=t-d*2,m=n-d*2,p=f+y*.78,b=Math.min(70,y*.15);return`<g>${c(s,r,t,n,2,"var(--pool-deck)")}${c(f,g,y,m,6,"var(--pool-edge)",1.5)}${c(f+u,g+u,y-u*2,m-u*2,4,"var(--pool-water)",1.5)}${c(p,g+m-u-12,b,u+26,2,"var(--pool-edge)",1)}<line x1="${p+4}" y1="${g+m-u-30}" x2="${p+4}" y2="${g+m+12}" stroke="#55595c" stroke-width="3"/><line x1="${p+b-4}" y1="${g+m-u-30}" x2="${p+b-4}" y2="${g+m+12}" stroke="#55595c" stroke-width="3"/></g>`}case"ground":{let d="",u=(f,g,y,m)=>`<line x1="${f}" y1="${g}" x2="${y}" y2="${m}" stroke="${a}" stroke-width=".8" opacity=".45"/>`;if(i.tone==="paving"){let f=Math.max(20,Math.sqrt(t*n/2500)),g=f*2;for(let y=r+f,m=0;y<-r;y+=f,m++)d+=u(s,y,-s,y);for(let y=r,m=0;y<-r;y+=f,m++)for(let p=s+(m%2?g/2:g);p<-s;p+=g)d+=u(p,y,p,Math.min(y+f,-r))}else if(i.tone==="grass"){let f=Math.max(30,Math.sqrt(t*n/900));for(let g=r+f/2,y=0;g<-r;g+=f,y++)for(let m=s+(y%2?f:f/2);m<-s;m+=f)d+=`<path d="M${m-5} ${g+4} L${m} ${g-5} L${m+5} ${g+4}" fill="none" stroke="oklch(0.5 0.13 145)" stroke-width="1.6"/>`}else{let f=Math.max(14,Math.sqrt(t*n/2e3));for(let g=r+f/2,y=0;g<-r;g+=f,y++)for(let m=s+(y%2?f:f/2);m<-s;m+=f)d+=`<circle cx="${m}" cy="${g}" r="2.4" fill="${a}" opacity=".35"/>`}return`<g>${c(s,r,t,n,2)}${d}</g>`}case"stones":{let d=Math.max(1,Math.round(n/70)),u=n/d,f="";for(let g=0;g<d;g++)f+=`<ellipse cx="${(g%2?1:-1)*t*.08}" cy="${r+u*(g+.5)}" rx="${t*.42}" ry="${Math.min(u*.38,t*.36)}" style="fill:${o}" stroke="${a}" stroke-width="${l}"/>`;return`<g>${e?c(s,r,t,n,2,"none",1):""}${f}</g>`}case"car":{let d=i.kind,u=d==="mpv"||d==="vanCar"?[.2,.82]:d==="pickup"?[.28,.55]:d==="sportsCar"?[.38,.72]:d==="hatchback"?[.18,.66]:[.27,.7],f=r+n*(1-u[1]),g=r+n*(1-u[0]),y=Math.min(45,n*.1),m="oklch(0.42 0.03 240)",p=(b,x)=>`<rect x="${b-7}" y="${x-18}" width="14" height="36" rx="5" fill="#1d1f21"/>`;return`<g>${p(s+4,r+n*.2)}${p(-s-4,r+n*.2)}${p(s+4,-r-n*.2)}${p(-s-4,-r-n*.2)}${c(s+4,r,t-8,n,Math.min(t,n)*.22)}<rect x="${s+14}" y="${f}" width="${t-28}" height="${g-f}" rx="12" style="fill:${m}" stroke="${a}" stroke-width="1"/>${c(s+20,f+(d==="pickup"?10:18),t-40,g-f-y-(d==="pickup"?14:22),8,o,1)}`+(d==="pickup"?`<rect x="${s+16}" y="${r+12}" width="${t-32}" height="${f-r-22}" rx="4" fill="none" stroke="${a}" stroke-width="1.5"/>`:"")+`<rect x="${s-6}" y="${g-y-4}" width="12" height="9" rx="3" style="fill:${o}" stroke="${a}" stroke-width="1"/><rect x="${-s-6}" y="${g-y-4}" width="12" height="9" rx="3" style="fill:${o}" stroke="${a}" stroke-width="1"/><rect x="${s+16}" y="${-r-7}" width="26" height="5" rx="2" fill="#fff3c4"/><rect x="${-s-42}" y="${-r-7}" width="26" height="5" rx="2" fill="#fff3c4"/></g>`}case"moto":return`<g><rect x="-6" y="${r}" width="12" height="${n*.28}" rx="5" fill="#1d1f21"/><rect x="-6" y="${-r-n*.28}" width="12" height="${n*.28}" rx="5" fill="#1d1f21"/>${c(-t*.22,r+n*.22,t*.44,n*.5,t*.2)}<rect x="-${t*.15}" y="${r+n*.3}" width="${t*.3}" height="${n*.22}" rx="${t*.12}" fill="#2a2c2e"/><line x1="${s+4}" y1="${-r-n*.3}" x2="${-s-4}" y2="${-r-n*.3}" stroke="${a}" stroke-width="4" stroke-linecap="round"/></g>`;case"terrace":{let d="";for(let u=1;u<n/20;u++)d+=h(s,r+u*20,-s,r+u*20);return`<g>${c(s,r,t,n,1)}${d}</g>`}case"table":return c(s,r,t,n,6);default:return`<g>${c(s,r,t,n,3)}${h(s+8,r+6,-s-8,r+6,1.5)}</g>`}}var Xe=.01,ui=15*Xe,ia=2.1,Wn=.9,Go=2.1,O_=1.1,F_=1.6,ki={fabric:"#8fa3b7",wood:"#b88a5c",white:"#f5f4f0",metal:"#c4c8cd",plant:"#4f9a4e",rug:"#e2b3a0",dark:"#45484b",red:"#c4463d",yellow:"#e8c34a",green:"#4f9a6a",blue:"#78a6d3",pink:"#e8b0bc",beige:"#e4d9c1",gray:"#73777e",orange:"#e5994a",glass:"#cfe3ee",deck:"#a77d52",edge:"#3a3d40",grass:"#5fa64a",paving:"#b8826a",gravel:"#cfcac0"};function $o(i){let e=i;return()=>(e=e*16807%2147483647)/2147483647}function B_(i,e=2,t=512){let n=document.createElement("canvas");n.width=n.height=t,i(n.getContext("2d"),t);let s=new Hr(n);return s.wrapS=s.wrapT=Ur,s.repeat.set(1/e,1/e),s.colorSpace=Et,s.anisotropy=8,s}function Af(i,e,t){return(n,s)=>{let r=$o(t),o=8,a=s/o;for(let l=0;l<o;l++){let c=-r()*s;for(;c<s;){let h=s*(.7+r()*.6),d=e*(r()-.5);n.fillStyle=`hsl(${i[0]+d*.4}, ${i[1]}%, ${i[2]+d}%)`,n.fillRect(c,l*a,h,a),n.globalAlpha=.08;for(let u=0;u<7;u++)n.fillStyle=r()>.5?"#000":"#fff",n.fillRect(c,l*a+r()*a,h,1+r()*1.5);n.globalAlpha=.35,n.fillStyle="#5a3d24",n.fillRect(c,l*a,1.5,a),n.globalAlpha=1,c+=h}n.globalAlpha=.3,n.fillStyle="#5a3d24",n.fillRect(0,l*a,s,1.5),n.globalAlpha=1}}}function Rf(i,e,t,n,s=6){return(r,o)=>{let a=$o(n),l=o/t;r.fillStyle=e,r.fillRect(0,0,o,o);for(let c=0;c<t;c++)for(let h=0;h<t;h++){let d=(a()-.5)*s;r.fillStyle=`hsl(${i[0]}, ${i[1]}%, ${i[2]+d}%)`,r.fillRect(c*l+1.5,h*l+1.5,l-3,l-3)}}}function nh(i,e,t){return(n,s)=>{let r=$o(t);n.fillStyle=`hsl(${i[0]}, ${i[1]}%, ${i[2]}%)`,n.fillRect(0,0,s,s);for(let o=0;o<9e3;o++)n.fillStyle=`hsla(${i[0]}, ${i[1]}%, ${i[2]+(r()-.5)*e}%, .6)`,n.fillRect(r()*s,r()*s,2,2)}}function z_(i,e,t){return(n,s)=>{let r=$o(t),o=10,a=s/o,l=a*2;n.fillStyle=e,n.fillRect(0,0,s,s);for(let c=0;c<o;c++)for(let h=c%2?-l/2:0;h<s;h+=l){let d=(r()-.5)*10;n.fillStyle=`hsl(${i[0]}, ${i[1]}%, ${i[2]+d}%)`,n.fillRect(h+2,c*a+2,l-4,a-4)}}}function H_(i,e,t){let n=sh()[i];if(!n)return null;let s=i+e.toFixed(2)+"x"+t.toFixed(2);if(!mr.has(s)){let r=n.map.clone();r.needsUpdate=!0;let o=1/n.map.repeat.x;r.repeat.set(e/o,t/o),mr.set(s,new wn({map:r,roughness:n.roughness}))}return mr.get(s)}var sa=null;function sh(){if(sa)return sa;let i=(e,t,n=.75)=>new wn({map:B_(e,t),roughness:n});return sa={wood:i(Af([31,45,60],4,7),2,.6),deck:i(Af([24,36,46],4,11),2,.8),tile:i(Rf([210,12,90],"#c9ced3",4,3),2,.4),stone:i(Rf([40,10,83],"#b9b3a6",3,5,8),2,.6),carpet:i(nh([140,22,78],10,9),1,1),grass:i(nh([110,45,52],18,13),1,1),paving:i(z_([16,38,56],"#8f7a6a",21),1.2,.85),gravel:i(nh([40,8,78],22,17),.6,1)},sa}var mr=new Map;function He(i,e={}){let t=i+JSON.stringify(e);return mr.has(t)||mr.set(t,new wn({color:i,roughness:.7,...e})),mr.get(t)}function Ie(i,e,t,n,s=0,r=0,o=0){let a=new lt(new pn(Math.max(i,.005),Math.max(e,.005),Math.max(t,.005)),n);return a.position.set(s,r+e/2,o),a.castShadow=a.receiveShadow=!0,a}function Nt(i,e,t,n,s=0,r=0,o=0,a=24){let l=new lt(new Pi(i,e,t,a),n);return l.position.set(s,r+t/2,o),l.castShadow=l.receiveShadow=!0,l}function ih(i,e,t=0,n=0,s=0,r=1){let o=new lt(new as(i,20,14),e);return o.position.set(t,n,s),o.scale.y=r,o.castShadow=!0,o}var Cf=(i,e)=>"#"+new Be(i).lerp(new Be("#ffffff"),e).getHexString(),V_=(i,e)=>"#"+new Be(i).lerp(new Be("#000000"),e).getHexString(),G_={sofa:"sofa",sofa2:"sofa",sofaGrey:"sofa",armchair:"armchair",armchairRed:"armchair",wingChair:"armchair",lounge:"armchair",sofaCorner:"cornersofa",doubleBed:"bed",singleBed:"bed",kingBed:"bed",queenBed:"bed",daybed:"bed",crib:"crib",cradle:"crib",nightstand:"nightstand",nightstand2:"nightstand",wardrobe:"wardrobe",wardrobeSmall:"wardrobe",wardrobe2:"wardrobe",hallCloset:"wardrobe",sideboard:"cabinet",kidCabinet:"cabinet",filingCab:"cabinet",dresser:"dresser",dresser3:"dresser",desk:"desk",deskStanding:"desk",kidDesk:"desk",officeSet:"desk",diningChair:"chair",chairModern:"chair",chairCane:"chair",gardenChair:"chair",officeChair:"officechair",chairExec:"officechair",chairMesh:"officechair",bookshelf:"bookshelf",kidShelf:"bookshelf",coffeeTable:"coffeetable",coffeeNest:"coffeetable",tvStand:"tvstand",rug:"rug",rugLarge:"rug",runner:"rug",plant:"plant",fern:"plant",plantBig:"plant",diningTable:"table",diningLong:"table",meetingTable:"table",gardenTable:"table",diningRound:"roundtable",counter:"counter",kitchenRow:"counter",kitchenSmall:"counter",base120:"counter",base60:"counter",island:"island",islandSmall:"island",islandL:"island",stove:"stove",sink:"ksink",fridge:"fridge",toilet:"toilet",toiletWall:"toilet",basinVanity:"vanity",basinDouble:"vanity",shower:"shower",showerLong:"shower",showerCorner:"shower",bathtub:"bathtub",bathFree:"bathtub",washer:"washer",dryer:"dryer",floorLamp:"floorlamp",barStool:"barstool",barStoolBack:"barstool",tv:"tv",ac:"acwall",dishwasher:"dishwasher",piano:"piano",treadmill:"treadmill",beanbag:"beanbag",sideTable:"sidetable",waterHeater:"waterheater",airPurifier:"purifier",floorAC:"aircon",ovenTower:"ovencol",bayCushion:"baycushion",shoeCabinet:"shoecab"},$_=new Set(["red","gray","dark","blue","pink","green","yellow","orange"]),W_=i=>{let e=7;for(let t of String(i))e=e*31+t.charCodeAt(0)|0;return Math.abs(e)%1e5};function Df(i,e){let t=G_[i.kind];if(!t)return null;let n=xt[i.kind]?.tone,s=e?.tone&&e.tone!==n?e.tone:null,r=s?ki[s]:$_.has(n)?ki[n]:mf[t];try{return gf({type:t,w:i.w*10,d:i.d*10,color:r||"#dddddd",cx:W_(e?.id??i.kind),cy:0})}catch(o){return console.warn("3D model failed for",i.kind,o),null}}function kf(i){let e=new Ot,t=i.w*Xe,n=i.d*Xe,s=Math.max(i.h*Xe,.01),r=ki[i.tone]||ki.white,o=He(r),a=He(V_(r,.35)),l=He(Cf(r,.35)),c=(h,d,u=a)=>{for(let f of[-1,1])for(let g of[-1,1])e.add(Ie(.045,h,.045,u,f*(t/2-d),0,g*(n/2-d)))};switch(i.shape){case"table":e.add(Ie(t,.04,n,o,0,s-.04)),c(s-.04,.06);break;case"round":{let h=Math.min(t,n)/2;s<.6?e.add(Nt(h,h,s,o)):(e.add(Nt(h,h,.04,o,0,s-.04)),e.add(Nt(.04,.04,s-.04,a)),e.add(Nt(h*.5,h*.55,.03,a)));break}case"chair":{let h=Math.min(.46,s*.5);e.add(Ie(t,.06,n,o,0,h)),c(h,.04),e.add(Ie(t,s-h-.06,.05,o,0,h+.06,-n/2+.025));break}case"sofa":{let h=s*.48,d=Math.min(.16,t*.12),u=Math.min(.22,n*.28);e.add(Ie(t,h*.55,n,a,0,0)),e.add(Ie(t-d*2,h*.45,n-u,l,0,h*.55,u/2)),e.add(Ie(t,s-h*.55,u,o,0,h*.55,-n/2+u/2));for(let f of[-1,1])e.add(Ie(d,s*.68-h*.55,n,o,f*(t/2-d/2),h*.55,0));break}case"bed":{let h=Math.min(.3,s*.55);e.add(Ie(t,h,n,o)),e.add(Ie(t-.06,Math.max(s-h,.12),n-.12,He("#fbfaf7"),0,h,.03)),e.add(Ie(t,Math.max(s+.45,.9),.08,o,0,0,-n/2+.04));let d=h+Math.max(s-h,.12),u=t>1.2?2:1;for(let f=0;f<u;f++)e.add(Ie(t/u-.14,.12,.38,He("#ffffff"),(f-(u-1)/2)*(t/u),d,-n/2+.32));e.add(Ie(t-.04,.05,n*.55,He(Cf(ki.blue,.45)),0,d,n*.2));break}case"rug":{let h=Ie(t,.012,n,o);h.castShadow=!1,e.add(h);break}case"plant":{let h=Math.min(t,n)/2;e.add(Nt(h*.7,h*.55,Math.min(.4,s*.35),He("#d9d2c5"))),e.add(ih(h,o,0,s*.62,0,s*.7/(2*h)));break}case"tree":{let h=Math.min(t,n)/2;e.add(Nt(h*.12,h*.16,s*.45,He("#7a5a3c"))),e.add(ih(h,o,0,s*.62,0,s*.75/(2*h)));break}case"lamp":{let h=Math.min(t,n)/2;e.add(Nt(h*.6,h*.7,.03,a)),e.add(Nt(.015,.015,s*.8,a)),e.add(Nt(h*.55,h,s*.25,He("#fff6df",{emissive:"#fff1c9",emissiveIntensity:.4}),0,s*.75));break}case"counter":case"cabinet":case"appliance":{e.add(Ie(t,s-.04,n,o)),e.add(Ie(t+.01,.04,n+.01,i.shape==="counter"?He("#5f6366"):a,0,s-.04));let h=Math.max(1,Math.round(t/.6));for(let d=1;d<h;d++)e.add(Ie(.008,s*.8,.005,a,-t/2+d*t/h,s*.08,n/2+.002));break}case"stove":e.add(Ie(t,s-.03,n,o)),e.add(Ie(t,.03,n,He("#1f2124",{roughness:.3}),0,s-.03));break;case"shelf":{e.add(Ie(t,s,n,o));for(let h=.35;h<s-.1;h+=.38)e.add(Ie(t-.04,.012,.004,a,0,h,n/2+.002));break}case"screen":e.add(Ie(t,Math.max(s,.5),Math.min(n,.06),He("#16181a",{roughness:.25}),0,i.z?0:.5));break;case"mirror":e.add(Ie(t,s,Math.min(n,.03),He("#dbe8ef",{roughness:.05,metalness:.6})));break;case"toilet":{e.add(Ie(t*.8,.4,n*.6,o,0,0,n*.15)),e.add(Ie(t,s-.4+.4,.18,o,0,0,-n/2+.09)),e.add(Ie(t*.78,.03,n*.58,l,0,.4,n*.15));break}case"sink":e.add(Ie(t,s-.12,n,He(ki.wood))),e.add(Ie(t,.12,n,o,0,s-.12)),e.add(Ie(t*.7,.01,n*.6,He("#dfe6ea"),0,s+.001));break;case"bath":e.add(Ie(t,s,n,o)),e.add(Ie(t-.12,.01,n-.12,He("#d6e7ef",{roughness:.2}),0,s));break;case"shower":{e.add(Ie(t,.06,n,He("#f4f4f2"))),e.add(Ie(t,s,.01,He("#cfe6f0",{transparent:!0,opacity:.3,roughness:.05}),0,.06,n/2)),e.add(Nt(.012,.012,s,He(ki.metal,{metalness:.7,roughness:.3}),-t/2+.1,0,-n/2+.06));break}case"stairs":{let h=Math.max(4,Math.round(s/.18)),d=n/h;for(let u=0;u<h;u++)e.add(Ie(t,s*(u+1)/h,d,o,0,0,n/2-d*(u+.5)));break}case"column":{let h=Math.min(t,n)/2;e.add(Nt(h,h,s,o));break}case"terrace":e.add(Ie(t,s,n,sa?.deck||o));break;case"ground":{let h=Ie(t,s,n,H_(i.tone,t,n)||o);h.castShadow=!1,e.add(h);break}case"stones":{let h=Math.max(1,Math.round(n/.7)),d=n/h,u=He("#9a9a94",{roughness:.9});for(let f=0;f<h;f++){let g=Nt(t*.42,t*.44,Math.max(s,.03),u,(f%2?1:-1)*t*.08,0,-n/2+d*(f+.5));g.scale.z=Math.min(1,d*.76/(t*.84)),e.add(g)}break}case"car":{let h=i.kind,d=He("#1b1c1e",{roughness:.9}),u=He("#c8ccd0",{metalness:.7,roughness:.3}),f=He("#2c3a48",{roughness:.1,metalness:.4}),g=He("#fff6d6",{emissive:"#fff1c9",emissiveIntensity:.5}),y=Math.min(.34,s*.24),m=y*.55,p=h==="sportsCar"?s*.42:s*.45,b=h==="mpv"||h==="vanCar"?[.18,.85]:h==="pickup"?[.3,.58]:h==="sportsCar"?[.36,.72]:h==="hatchback"?[.12,.66]:[.25,.72],x=He(r,{roughness:.35,metalness:.3});e.add(Ie(t,p,n,x,0,m,0));let _=-n/2+n*b[0],E=-n/2+n*b[1],R=s-m-p;e.add(Ie(t*.9,R,E-_,f,0,m+p,(_+E)/2)),e.add(Ie(t*.92,.05,(E-_)*.86,x,0,s-.02,(_+E)/2)),h==="pickup"&&e.add(Ie(t-.1,.02,n*.3-.15,He("#2a2c2e"),0,m+p+.001,-n/2+n*.15));for(let w of[-1,1]){e.add(Ie(.28,.08,.02,g,w*(t/2-.25),m+p*.6,n/2+.005)),e.add(Ie(.28,.07,.02,He("#c0322b",{emissive:"#7a1410",emissiveIntensity:.4}),w*(t/2-.25),m+p*.65,-n/2-.005));for(let D of[-n/2+n*.18,n/2-n*.18]){let M=Nt(y,y,.22,d,0,0,0);M.rotation.z=Math.PI/2,M.position.set(w*(t/2-.1),y,D),e.add(M);let T=Nt(y*.55,y*.55,.23,u,0,0,0);T.rotation.z=Math.PI/2,T.position.set(w*(t/2-.1),y,D),e.add(T)}}break}case"moto":{let h=He("#1b1c1e",{roughness:.9}),d=Math.min(.32,n*.17);for(let f of[-n/2+d,n/2-d]){let g=Nt(d,d,.1,h,0,0,0);g.rotation.z=Math.PI/2,g.position.set(0,d,f),e.add(g)}e.add(Ie(Math.min(t*.4,.3),s*.3,n*.55,o,0,d*.9,0)),e.add(Ie(Math.min(t*.35,.26),.1,n*.3,He("#2a2c2e"),0,d*.9+s*.3,-n*.06)),e.add(Nt(.02,.02,s-d,He("#8a8f94",{metalness:.7}),0,d,n/2-d*1.4));let u=Nt(.018,.018,t*.9,He("#2a2c2e"),0,0,0);u.rotation.z=Math.PI/2,u.position.set(0,s,n/2-d*1.4),e.add(u);break}case"pool":{let h=Math.min(.45,Math.min(t,n)*.1),d=Math.min(.22,Math.min(t,n)*.05),u=Math.max(s,.12),f=He("#1b7fa0",{roughness:.8}),g=He("#84cfdc",{roughness:.6}),y=He("#b9bec2",{metalness:.8,roughness:.25}),m=t-h*2,p=n-h*2;for(let E of[-1,1])e.add(Ie(t,u,h,f,0,0,E*(n/2-h/2))),e.add(Ie(h,u,p,f,E*(t/2-h/2),0,0));for(let E of[-1,1])e.add(Ie(m,u+.02,d,g,0,0,E*(p/2-d/2))),e.add(Ie(d,u+.02,p-d*2,g,E*(m/2-d/2),0,0));let b=Ie(m-d*2,u-.06,p-d*2,He("#0a3a9a",{roughness:.08,metalness:.1}));b.castShadow=!1,e.add(b);let x=-m/2+m*.78+Math.min(.7,m*.15)/2,_=p/2-d;for(let E of[-1,1]){let R=x+E*Math.min(.3,m*.07);e.add(Nt(.02,.02,.75,y,R,u,_-.05));let w=Nt(.02,.02,.35,y,R,u+.75,_-.05);w.rotation.x=Math.PI/2,w.position.set(R,u+.75,_+.12),e.add(w)}break}case"person":{let h=Math.min(t,n)/2;e.add(Nt(h*.6,h*.7,s*.82,o)),e.add(ih(h*.45,He("#e8c4a8"),0,s*.9));break}default:e.add(Ie(t,s,n,o))}return e}function Uf(i,e){return sh(),Df(i,e)||kf(i)}function Pf(i){let e=i.walls,t=new Map(e.map(a=>[a.id,[]]));for(let a of i.openings){let l=null;for(let c of e){let h=Hi(a,{x:c.x1,y:c.y1},{x:c.x2,y:c.y2});h.dist<3&&(!l||h.dist<l.dist)&&(l={w:c,...h})}l&&t.get(l.w.id).push({o:a,t:l.t})}let n=new Map,s=(a,l)=>`${Math.round(a)},${Math.round(l)}`;for(let a of e)for(let[l,c,h,d]of[[a.x1,a.y1,a.x2,a.y2],[a.x2,a.y2,a.x1,a.y1]]){let u=s(l,c);n.has(u)||n.set(u,[]);let f=Math.hypot(h-l,d-c)||1;n.get(u).push({dx:(h-l)/f,dy:(d-c)/f})}let r=(a,l,c,h)=>(n.get(s(a,l))||[]).some(d=>d.dx*c+d.dy*h<-.999)?0:ui/2-.002,o=[];for(let a of e){let l=Math.hypot(a.x2-a.x1,a.y2-a.y1)*Xe;if(l<.01)continue;let c=(a.x2-a.x1)*Xe/l,h=(a.y2-a.y1)*Xe/l,d=r(a.x1,a.y1,c,h),u=r(a.x2,a.y2,-c,-h),f=t.get(a.id).map(({o:y,t:m})=>({a:Math.max(0,m*l-y.w*Xe/2),b:Math.min(l,m*l+y.w*Xe/2),type:y.type})).sort((y,m)=>y.a-m.a),g=-d;for(let y of f)y.a>g&&o.push({w:a,s:g,e:y.a,y0:0,y1:1}),y.type==="door"?o.push({w:a,s:y.a,e:y.b,y0:ia,y1:1,over:!0}):(o.push({w:a,s:y.a,e:y.b,y0:0,y1:Wn,under:!0}),o.push({w:a,s:y.a,e:y.b,y0:Go,y1:1,over:!0})),g=Math.max(g,y.b);l+u>g&&o.push({w:a,s:g,e:l+u,y0:0,y1:1});for(let y of o)y.w===a&&(y.ux=c,y.uz=h,y.x0=a.x1*Xe,y.z0=a.y1*Xe)}return o}var Lf={tile:null};function If(i,e,t,n){i.push(...e,...t,...n)}function Vo(i,e,t,n,s){If(i,e,t,n),If(i,e,n,s)}function X_(i,e,t){let n=new Ot,s=.45,r=e.x0-s,o=e.x1+s,a=e.z0-s,l=e.z1+s,c=o-r,h=l-a,d=Lf.tile||(Lf.tile=new wn({color:"#a4513a",roughness:.85,side:wt})),u=He("#efe9df",{roughness:.9,side:wt});if(i==="flat"){n.add(Ie(c,.22,h,He("#8d9196",{roughness:.9}),(r+o)/2,t,(a+l)/2));for(let[E,R,w,D]of[[c,.15,(r+o)/2,a+.075],[c,.15,(r+o)/2,l-.075],[.15,h,r+.075,(a+l)/2],[.15,h,o-.075,(a+l)/2]])n.add(Ie(E,.45,R,He("#e9e6df"),w,t+.22,D));return n}let f=c>=h,g=f?h:c,y=Math.tan(27*Math.PI/180)*(g/2),m=t+y,p=[],b=[];if(f){let E=(a+l)/2,R=i==="hip"?g/2:0,w=r+R,D=o-R;Vo(p,[r,t,a],[o,t,a],[D,m,E],[w,m,E]),Vo(p,[o,t,l],[r,t,l],[w,m,E],[D,m,E]),(i==="hip"?p:b).push(r,t,l,r,t,a,w,m,E,o,t,a,o,t,l,D,m,E)}else{let E=(r+o)/2,R=i==="hip"?g/2:0,w=a+R,D=l-R;Vo(p,[r,t,l],[r,t,a],[E,m,w],[E,m,D]),Vo(p,[o,t,a],[o,t,l],[E,m,D],[E,m,w]),(i==="hip"?p:b).push(r,t,a,o,t,a,E,m,w,o,t,l,r,t,l,E,m,D)}let x=(E,R)=>{let w=new Ut;w.setAttribute("position",new Ke(E,3)),w.computeVertexNormals();let D=new lt(w,R);return D.castShadow=D.receiveShadow=!0,D};n.add(x(p,d)),b.length&&n.add(x(b,u));let _=He("#f4f1ea");return n.add(Ie(c,.12,.05,_,(r+o)/2,t-.12,a)),n.add(Ie(c,.12,.05,_,(r+o)/2,t-.12,l)),n.add(Ie(.05,.12,h,_,r,t-.12,(a+l)/2)),n.add(Ie(.05,.12,h,_,o,t-.12,(a+l)/2)),n}function Nf(i){let e=new is({antialias:!0,preserveDrawingBuffer:!0});e.setPixelRatio(Math.min(devicePixelRatio,2)),e.outputColorSpace=Et,e.toneMapping=Jr,e.toneMappingExposure=1.05,e.shadowMap.enabled=!0,e.shadowMap.type=Kr,i.appendChild(e.domElement),e.domElement.className="three-canvas";let t=new or,n=document.createElement("canvas");n.width=2,n.height=256;let s=n.getContext("2d"),r=s.createLinearGradient(0,0,0,256);r.addColorStop(0,"#5f9fe0"),r.addColorStop(.55,"#bcd8f2"),r.addColorStop(1,"#f4f7fa"),s.fillStyle=r,s.fillRect(0,0,2,256),t.background=new Hr(n),t.background.colorSpace=Et;let o=new Xt(45,1,.05,500),a=new Do(o,e.domElement);a.enableDamping=!0,a.dampingFactor=.08,a.maxPolarAngle=Math.PI*.49,a.minDistance=1.5,a.maxDistance=120,a.screenSpacePanning=!1,t.add(new hr(16777215,13617336,1.5));let l=new hs(16774370,2.4);l.castShadow=!0,l.shadow.mapSize.set(2048,2048),l.shadow.bias=-4e-4,l.shadow.normalBias=.02,t.add(l,l.target);let c=new lt(new Ci(400,400),new wn({color:"#eef1ec",roughness:1}));c.rotation.x=-Math.PI/2,c.position.y=-.012,c.receiveShadow=!0,t.add(c);let h=null,d=He("#f3f1ec",{roughness:.92}),u=He("#3b3e3c",{roughness:.9}),f=new wn({color:"#bfe0ee",transparent:!0,opacity:.28,roughness:.05,metalness:.1,depthWrite:!1}),g=He("#ffffff",{roughness:.5}),y=He("#c9a27a",{roughness:.6}),m=He("#d9d6cf",{roughness:.95}),p=He("#ece8e0",{roughness:.9}),b=new Ot;t.add(b);let x=null,_=!0,E="orbit",R=[],w=new I,D=6,M=!1,T=0,N=null,W=0,K={yaw:0,pitch:0,keys:new Set,drag:null};function k(Y){Y.traverse(ne=>{ne.geometry&&ne.geometry.dispose()})}function B(Y,ne,Ee,_e){let pe=sh(),Ce=new Ot;Ce.position.y=ne,b.add(Ce);let P=Ee==="rooftop";for(let V of Y.rooms){let z=An(V.points)<0?[...V.points].reverse():V.points,xe=new hi(z.map(A=>new he(A.x*Xe,-A.y*Xe))),fe=new lt(new Mo(xe),pe[V.floor]||(P?pe.deck:pe.wood));if(fe.rotation.x=-Math.PI/2,fe.position.y=.004,fe.receiveShadow=!0,Ce.add(fe),ne>.01){let A=new lt(new rs(xe,{depth:.2,bevelEnabled:!1}),m);A.rotation.x=-Math.PI/2,A.position.y=-.2,A.castShadow=A.receiveShadow=!0,Ce.add(A)}}let ue=P?vf*Xe:_e,H=Pf(P?{...Y,openings:[]}:Y);for(let V of H){let z=V.y1===1?ue:Math.min(V.y1,ue),xe=V.y0;if(z<=xe+.001)continue;let fe=V.e-V.s,A=(V.s+V.e)/2,S=P?p:d,O=new lt(new pn(fe,z-xe,P?ui*.8:ui),[S,S,u,S,S,S]);O.position.set(V.x0+V.ux*A,xe+(z-xe)/2,V.z0+V.uz*A),O.rotation.y=-Math.atan2(V.uz,V.ux),O.castShadow=O.receiveShadow=!0,Ce.add(O),xe===0&&N===Y&&R.push({ax:V.x0+V.ux*V.s,az:V.z0+V.uz*V.s,bx:V.x0+V.ux*V.e,bz:V.z0+V.uz*V.e})}if(!P)for(let V of Y.openings){let z=new Ot,xe=V.w*Xe;if(z.position.set(V.x*Xe,0,V.y*Xe),z.rotation.y=-(V.rot*Math.PI)/180,V.type==="door")_e>ia-.01&&(z.add(Ie(.05,ia,ui+.02,g,-xe/2+.025)),z.add(Ie(.05,ia,ui+.02,g,xe/2-.025))),z.add(Ie(.04,Math.min(ia,_e)-.01,xe-.06,y,-xe/2+.05,0,-xe/2+.03)),z.add(Ie(.03,.03,.12,He(ki.metal,{metalness:.8,roughness:.3}),-xe/2+.09,1,-xe+.12));else if(_e>Wn){let fe=Math.min(Go,_e);if(z.add(Ie(xe,.04,ui+.06,g,0,Wn-.02)),fe>Wn+.05){let A=Ie(xe-.06,fe-Wn-.04,.02,f,0,Wn+.02);A.castShadow=!1,z.add(A);for(let S of[-1,1])z.add(Ie(.04,fe-Wn,ui,g,S*(xe/2-.02),Wn));fe>=Go&&z.add(Ie(xe,.04,ui,g,0,Go-.04)),z.add(Ie(.03,fe-Wn-.04,.03,g,0,Wn+.02))}}Ce.add(z)}for(let V of Y.furniture){let z=rt(V);if(!z)continue;let xe=Df(z,V),fe=xe||kf(z),A=En(V,z),S=A?-Math.max(z.h*Xe,.01)-.001:xe?0:(z.z||0)*Xe;fe.position.set(V.x*Xe,S,V.y*Xe),fe.rotation.y=-((V.rot||0)*Math.PI)/180,Ce.add(fe)}}function X(Y){let ne=Y.levels.map((_e,pe)=>({..._e,y:pe*yf*Xe}));return(Y.view==="all"?ne:[{...ne[Y.view]||ne[0],y:0}]).filter(_e=>_e&&!Rn(_e.plan))}function ee(Y){t.remove(b),k(b),b=new Ot,t.add(b);let ne=X(Y),Ee=260*Xe;R=[],N=ne[0]?.plan||null,W=ne[0]?.y||0,ne.forEach((H,V)=>B(H.plan,H.y,H.kind,V===ne.length-1&&!_?O_:Ee));let _e=ne[ne.length-1];if(Y.view==="all"&&_e&&_e.kind!=="rooftop"&&Y.roof&&Y.roof!=="none"&&Y.showRoof&&_){let H=Pn({walls:_e.plan.walls,openings:[],furniture:[]});H&&b.add(X_(Y.roof,{x0:H.minX*Xe,x1:H.maxX*Xe,z0:H.minY*Xe,z1:H.maxY*Xe},_e.y+Ee))}if(Y.lot){let H=Y.lot,V=new lt(new Ci(H.w*Xe,H.h*Xe),He("#cfe3c4",{roughness:1}));V.rotation.x=-Math.PI/2,V.position.set((H.x+H.w/2)*Xe,-.006,(H.y+H.h/2)*Xe),V.receiveShadow=!0,b.add(V);let z=new zr(new bo(new pn(H.w*Xe,.001,H.h*Xe)),new lr({color:"#3f8f5a"}));z.position.set((H.x+H.w/2)*Xe,0,(H.y+H.h/2)*Xe),b.add(z)}let pe=Sf(ne)||(Y.lot?{minX:Y.lot.x,minY:Y.lot.y,maxX:Y.lot.x+Y.lot.w,maxY:Y.lot.y+Y.lot.h}:null);if(pe){let H=ne.length?ne[ne.length-1].y+Ee:Ee;w.set((pe.minX+pe.maxX)/2*Xe,Math.min(H/2,3),(pe.minY+pe.maxY)/2*Xe),D=Math.max((pe.maxX-pe.minX)*Xe,(pe.maxY-pe.minY)*Xe,H*1.2,3)/2}h&&(t.remove(h),h.geometry.dispose());let Ce=Math.ceil(D*2+20);h=new Ao(Ce,Ce,14278360,14936033),h.position.set(Math.round(w.x),-.008,Math.round(w.z)),t.add(h),l.position.set(w.x-D*1.2,D*2.4+8,w.z+D*1.6),l.target.position.set(w.x,0,w.z);let P=l.shadow.camera,ue=D+4;P.left=-ue,P.right=ue,P.top=ue,P.bottom=-ue,P.near=.5,P.far=D*6+40,P.updateProjectionMatrix()}function Q(){if(E==="walk")return j();i.clientWidth&&i.clientHeight&&(o.aspect=i.clientWidth/i.clientHeight),o.fov=45,o.updateProjectionMatrix();let Y=(D*2.7+3)*Math.max(1,.95/(o.aspect||1));o.position.set(w.x+Y*.45,w.y+Y*.75,w.z+Y*.75),a.target.copy(w),a.update()}function j(){let Y=N,ne=w.clone(),Ee=Y&&[...Y.rooms].sort((_e,pe)=>Math.abs(An(pe.points))-Math.abs(An(_e.points)))[0];if(Ee){let _e=Ss(Ee.points);ne=new I(_e.x*Xe,0,_e.y*Xe)}o.fov=70,o.updateProjectionMatrix(),o.position.set(ne.x,W+F_,ne.z),K.yaw=Math.PI,K.pitch=-.05,ie()}function ie(){o.rotation.set(K.pitch,K.yaw,0,"YXZ")}function ae(Y,ne){for(let _e of R){let pe=_e.bx-_e.ax,Ce=_e.bz-_e.az,P=pe*pe+Ce*Ce||1,ue=Math.max(0,Math.min(1,((Y-_e.ax)*pe+(ne-_e.az)*Ce)/P));if(Math.hypot(Y-(_e.ax+ue*pe),ne-(_e.az+ue*Ce))<.22+ui/2)return!0}return!1}let Me=e.domElement;Me.addEventListener("pointerdown",Y=>{E==="walk"&&(Me.setPointerCapture(Y.pointerId),K.drag={x:Y.clientX,y:Y.clientY,yaw:K.yaw,pitch:K.pitch})}),Me.addEventListener("pointermove",Y=>{E!=="walk"||!K.drag||(K.yaw=K.drag.yaw+(Y.clientX-K.drag.x)*.005,K.pitch=Math.max(-1.2,Math.min(1.2,K.drag.pitch+(Y.clientY-K.drag.y)*.004)),ie())}),Me.addEventListener("pointerup",()=>K.drag=null),addEventListener("keydown",Y=>{M&&E==="walk"&&!Y.target.closest?.("input,textarea")&&(K.keys.add(Y.key.toLowerCase()),Y.key.startsWith("Arrow")&&Y.preventDefault())}),addEventListener("keyup",Y=>K.keys.delete(Y.key.toLowerCase()));let Z=0;function re(Y){T=requestAnimationFrame(re);let ne=Math.min(.05,(Y-Z)/1e3||0);if(Z=Y,E==="walk"){let Ee=K.keys,_e=(Ee.has("w")||Ee.has("arrowup")?1:0)-(Ee.has("s")||Ee.has("arrowdown")?1:0),pe=(Ee.has("d")?1:0)-(Ee.has("a")?1:0),Ce=(Ee.has("arrowleft")?1:0)-(Ee.has("arrowright")?1:0);if(Ce&&(K.yaw+=Ce*ne*1.8,ie()),_e||pe||K.stick){let P=2.2*ne,ue=-Math.sin(K.yaw),H=-Math.cos(K.yaw),V=_e+(K.stick?.f||0),z=pe+(K.stick?.s||0),xe=o.position.x+(ue*V-H*z)*P,fe=o.position.z+(H*V+ue*z)*P;ae(xe,o.position.z)||(o.position.x=xe),ae(o.position.x,fe)||(o.position.z=fe)}}else a.update();e.render(t,o)}function Te(){let Y=i.clientWidth||800,ne=i.clientHeight||600;e.setSize(Y,ne,!1),o.aspect=Y/ne,o.updateProjectionMatrix()}return new ResizeObserver(Te).observe(i),{show(Y){if(!X(Y).length)return this.hide(),!1;let ne=!x,Ee=X(Y).map(pe=>pe.plan.walls),_e=x&&x._shape&&Ee.length===x._shape.length&&Ee.every((pe,Ce)=>pe===x._shape[Ce]);return(Y!==x||_!==this._full)&&(ee(Y),this._full=_),Y._shape=Ee,(ne||!_e||Y.view!==x?.view)&&(x=Y,Q()),x=Y,Te(),M||(M=!0,Z=performance.now(),T=requestAnimationFrame(re)),!0},exterior(Y,ne=1200,Ee=800){if(!X(Y).length)return"";let _e=_;_=!0,e.setSize(ne,Ee,!1),o.aspect=ne/Ee,o.updateProjectionMatrix(),ee(Y);let pe=E;E="orbit",o.fov=40,o.updateProjectionMatrix();let Ce=D*2.6+4;o.position.set(w.x+Ce*.62,w.y+Ce*.55,w.z+Ce*.72),o.lookAt(w),e.render(t,o);let P=e.domElement.toDataURL("image/jpeg",.8);return _=_e,E=pe,x&&(ee(x),this._full=_,Q()),Te(),P},hide(){M=!1,cancelAnimationFrame(T),K.keys.clear()},setFull(Y){_=Y,x&&(ee(x),this._full=_)},get full(){return _},setMode(Y){E=Y,a.enabled=Y==="orbit",Me.style.cursor=Y==="walk"?"grab":"",Q()},get mode(){return E},fit:Q,setStick(Y){K.stick=Y},snapshot(){return e.render(t,o),e.domElement.toDataURL("image/png")}}}function Of(i){let e=Pn(i)??{minX:0,minY:0,maxX:100,maxY:100},t=40,n=`${e.minX-t} ${e.minY-t} ${e.maxX-e.minX+t*2} ${e.maxY-e.minY+t*2}`,s=i.rooms.map(a=>`<polygon points="${a.points.map(l=>`${l.x},${l.y}`).join(" ")}" style="fill:${mi(a.floor)}"/>`).join(""),r=i.walls.map(a=>`<line x1="${a.x1}" y1="${a.y1}" x2="${a.x2}" y2="${a.y2}" style="stroke:var(--wall)" stroke-width="14" stroke-linecap="square"/>`).join(""),o=i.openings.map(a=>`<g transform="translate(${a.x} ${a.y}) rotate(${a.rot})"><rect x="${-a.w/2}" y="-9" width="${a.w}" height="18" style="fill:${a.type==="window"?"var(--window-glass)":"var(--background)"}"/></g>`).join("");return`<svg viewBox="${n}" class="thumb" aria-hidden="true">${s}${r}${o}</svg>`}var rh=i=>String(i).replace(/[&<>"]/g,e=>`&#${e.charCodeAt(0)};`),Ff=i=>Math.round(i)/100;var gr=(i,e)=>`<section><h3 class="eyebrow">${i}</h3>${e}</section>`;function ah(i,e){let t=Er.filter(n=>(e==="All"||n.category===e)&&(n.name+n.description).toLowerCase().includes(i.trim().toLowerCase()));return t.length?`<div class="tpl-grid">${t.map(n=>`
    <button class="tpl-card" data-action="template" data-id="${n.id}">
      <div class="tpl-thumb">${Of(n.plan)}</div>
      <p class="tpl-name">${n.name}</p>
      <p class="tpl-meta">${Jn(n.plan)} m\xB2 \xB7 ${n.plan.rooms.length} rooms</p>
    </button>`).join("")}</div>`:'<p class="empty-note">No templates match.</p>'}function Bf(i){return`<div class="panel-col">
    <div class="panel-head">
      <h2>Templates</h2><p>Start from a ready-made floor plan.</p>
      <label class="search">${gt("search",16)}<input id="tplSearch" value="${rh(i.tplQ)}" placeholder="Search templates"></label>
      <div class="chips" id="tplChips">${ed.map(e=>`<button class="chip ${i.tplCat===e?"on":""}" data-action="cat" data-cat="${e}">${e}</button>`).join("")}</div>
    </div>
    <div class="panel-body" id="tplList">${ah(i.tplQ,i.tplCat)}</div>
  </div>`}function zf(i){let t=$i.find(s=>s.type===i.type).items.map(s=>{let r=i.items[s.kind]??0;return`<li class="item-row"><span>${xt[s.kind]?.label??s.kind}</span><span class="stepper">
      <button class="step" aria-label="Fewer" data-action="count" data-kind="${s.kind}" data-d="-1" ${r<=0?"disabled":""}>${gt("minus",14)}</button>
      <span class="count">${r}</span>
      <button class="step" aria-label="More" data-action="count" data-kind="${s.kind}" data-d="1" ${r>=s.max?"disabled":""}>${gt("plus",14)}</button></span></li>`}).join(""),n=(s,r)=>`<label><span class="lbl">${r}</span><input type="number" class="inp" data-field="${s}" step="0.1" min="${As/100}" max="${Rs/100}" value="${Ff(i[s])}"></label>`;return`<div class="panel-col">
    <div class="panel-head"><button class="back" data-action="close-describe">${gt("arrowLeft",14)} Floor plan</button><h2>Describe a room</h2><p>Choose the room and furniture you want. We'll draw it and arrange everything.</p></div>
    <div class="panel-body stack">
      ${gr("Room type",`<div class="grid2 tight">${$i.map(s=>`<button class="type ${i.type===s.type?"on":""}" data-action="type" data-type="${s.type}">${s.label}</button>`).join("")}</div>`)}
      ${gr("Name",`<input class="inp" data-field="name" value="${rh(i.name)}">`)}
      ${gr("Size (m)",`<div class="grid2">${n("width","Width")}${n("length","Length")}</div>`)}
      ${gr("Floor",`<div class="floors">${al.map(s=>`<button class="floor ${i.floor===s.key?"on":""}" title="${s.label}" aria-label="${s.label}" data-action="brief-floor" data-floor="${s.key}" style="background:${mi(s.key)}"></button>`).join("")}</div>`)}
      ${gr("Furniture",`<ul class="items">${t}</ul>`)}
      ${gr("Openings",`<div class="checks"><label><input type="checkbox" data-field="door" ${i.door?"checked":""}> Door</label><label><input type="checkbox" data-field="window" ${i.window?"checked":""}> Window</label></div>`)}
    </div>
    <div class="panel-foot"><button class="btn-primary wide" data-action="build">Add room to plan</button></div>
  </div>`}function Hf(i){if(!i)return"";let{kind:e,item:t}=i,n=e==="room"?"Room":e==="wall"?"Wall":e==="furniture"?rt(t)?.label??"Furniture":t.type==="door"?"Door":"Window",s="";if(e==="room"&&(s=`<div class="stack-s"><label><span class="lbl">Name</span><input class="inp" data-prop="name" value="${rh(t.name)}"></label>
      <div class="stat"><span>Area</span><b>${ws(t)} m\xB2</b></div>
      <div><span class="lbl">Floor</span><div class="floors">${al.map(o=>`<button class="floor ${t.floor===o.key?"on":""}" title="${o.label}" aria-label="${o.label}" data-action="room-floor" data-floor="${o.key}" style="background:${mi(o.key)}"></button>`).join("")}</div></div>
      <p class="note">Drag the corner dots to reshape the room.</p></div>`),e==="wall"&&(s=`<div class="stat"><span>Length</span><b>${Cn(wr(t))}</b></div><p class="note">Drag the wall to move it, or its ends to stretch it.</p>`),e==="opening"&&(s=`<div class="stack-s"><label><span class="lbl">Width (m)</span><input type="number" class="inp" data-prop="width" step="0.1" min="0.4" value="${Ff(t.w)}"></label><button class="btn-line wide" data-action="flip">${gt("flip",16)} Flip side</button></div>`),e==="furniture"){let o=rt(t);s=`<div class="stack-s"><div class="grid2"><label><span class="lbl">Width (cm)</span><input type="number" class="inp" data-prop="fw" min="5" max="3000" value="${Math.round(o.w)}"></label><label><span class="lbl">Depth (cm)</span><input type="number" class="inp" data-prop="fd" min="5" max="3000" value="${Math.round(o.d)}"></label></div>
      <div><span class="lbl">Colour</span><div class="floors tones">${fa.map(a=>`<button class="floor ${o.tone===a?"on":""}" style="background:var(--furn-${a})" data-action="tone" data-tone="${a}" aria-label="${a}"></button>`).join("")}</div></div>
      <button class="btn-line wide" data-action="rotate">${gt("rotateCw",16)} Rotate <kbd>R</kbd></button>
      <div><span class="lbl">Layer</span><div class="grid2">
        <button class="btn-line" data-action="layer-up" title="Bring forward ( ] )">\u25B2 Forward</button>
        <button class="btn-line" data-action="layer-down" title="Send backward ( [ )">\u25BC Backward</button></div>
        ${xs(o)?`<button class="btn-line wide layer-under${En(t,o)?" on":""}" data-action="layer-under" aria-pressed="${En(t,o)}">${En(t,o)?"\u2713 Under the house":"Put under the house"}</button>`:""}
      </div>
      <div class="props-keys"><span><kbd>\u2190\u2191\u2192\u2193</kbd> nudge</span><span><kbd>]</kbd><kbd>[</kbd> layer</span>${xs(o)?"<span><kbd>U</kbd> under house</span>":""}<span><kbd>Ctrl+D</kbd> copy</span><span><kbd>Del</kbd> delete</span></div></div>`}let r=e==="opening"||e==="furniture"?`<button class="btn-line grow" data-action="duplicate">${gt("copy",16)} Duplicate</button>`:"";return`<div class="props"><div class="props-head"><h3>${n}</h3><button class="icon-btn small" data-action="deselect" aria-label="Close">${gt("x",16)}</button></div>${s}<div class="props-actions">${r}<button class="btn-danger grow" data-action="delete">${gt("trash",16)} Delete</button></div></div>`}var oh=280,lh=210,hh=new Map,Vf=new Set,Wo=[],Gf=null,ch=!1,dh=!1;function Y_(){let i=document.createElement("canvas");i.width=oh,i.height=lh;let e=new is({canvas:i,antialias:!0,alpha:!0,preserveDrawingBuffer:!0});e.setPixelRatio(1),e.setSize(oh,lh,!1),e.setClearColor(0,0),e.outputColorSpace=Et,e.toneMapping=Jr,e.toneMappingExposure=1.1,e.shadowMap.enabled=!0,e.shadowMap.type=Kr;let t=new or;t.add(new hr(16777215,14275527,1.7));let n=new hs(16774890,2.2);n.castShadow=!0,n.shadow.mapSize.set(1024,1024),n.shadow.radius=6,n.shadow.bias=-5e-4,t.add(n,n.target);let s=new hs(15266047,.6);s.position.set(-3,2,4),t.add(s);let r=new lt(new Ci(1,1),new So({opacity:.18}));r.rotation.x=-Math.PI/2,r.receiveShadow=!0,t.add(r);let o=new Xt(28,oh/lh,.01,200);return{renderer:e,scene:t,sun:n,ground:r,camera:o}}function q_(i){let e=rt({kind:i})||xt[i];if(!e)return null;Gf||=Y_();let{renderer:t,scene:n,sun:s,ground:r,camera:o}=Gf,a=Uf(e,null);n.add(a);let l=new oi().setFromObject(a),c=l.getSize(new I),h=l.getCenter(new I),d=Math.max(c.length()/2,.05),u=new I(.62,c.y<.08?1.4:.55,1).normalize(),f=o.fov*Math.PI/180,g=d/Math.sin(f/2),y=[];for(let b of[l.min.x,l.max.x])for(let x of[l.min.y,l.max.y])for(let _ of[l.min.z,l.max.z])y.push(new I(b,x,_));for(let b=0;b<3;b++){o.position.copy(h).addScaledVector(u,g),o.near=g/50,o.far=g*4,o.lookAt(h),o.updateProjectionMatrix(),o.updateMatrixWorld();let x=0;for(let _ of y){let E=_.clone().project(o);x=Math.max(x,Math.abs(E.x),Math.abs(E.y))}g*=Math.max(.3,x/.86)}o.position.copy(h).addScaledVector(u,g),o.near=g/50,o.far=g*4,o.lookAt(h),o.updateProjectionMatrix(),r.position.set(h.x,l.min.y-.001,h.z),r.scale.setScalar(d*8),s.position.set(h.x-d*1.5,h.y+d*4,h.z+d*2.5),s.target.position.copy(h);let m=s.shadow.camera;m.left=m.bottom=-d*2,m.right=m.top=d*2,m.near=.01,m.far=d*12,m.updateProjectionMatrix(),t.render(n,o);let p=t.domElement.toDataURL("image/png");return n.remove(a),a.traverse(b=>b.geometry?.dispose()),p}function $f(){ch||(ch=!0,requestAnimationFrame(()=>{let i=performance.now();for(;Wo.length&&performance.now()-i<24;){let e=Wo.shift(),t=null;try{t=q_(e)}catch(n){console.warn("Furnish picture failed for",e,n)}t&&(hh.set(e,t),document.querySelectorAll(`[data-t3="${CSS.escape(e)}"]`).forEach(n=>{n.outerHTML=Wf(e,t)}))}ch=!1,Wo.length&&$f()}))}var Wf=(i,e)=>`<img class="pv3" src="${e}" alt="" draggable="false">`;function Xf(i){return dh||i==="_draft"?null:hh.has(i)?Wf(i,hh.get(i)):(Vf.has(i)||(Vf.add(i),Wo.push(i),$f()),null)}try{!document.createElement("canvas").getContext("webgl2")&&!document.createElement("canvas").getContext("webgl")&&(dh=!0)}catch{dh=!0}var Ui=i=>String(i).replace(/[&<>"]/g,e=>`&#${e.charCodeAt(0)};`),Z_=`<span class="search-ic">${gt("search",16)}</span>`;function xr(i){let e=rt({kind:i})||xt[i];if(!e)return"";let t=Xf(i);if(t)return t;let n=Math.max(e.w+40,(e.d+40)*1.33),s=n*.75;return`<svg viewBox="${-n/2} ${-s/2} ${n} ${s}" class="pv${i==="_draft"?"":" pv-wait"}" ${i==="_draft"?"":`data-t3="${Ui(i)}"`} aria-hidden="true">${Yf(e)}</svg>`}var Yf=()=>"",qf=i=>Yf=i,ph=i=>`<button class="gtile" data-action="place" data-kind="${i}" title="${Ui(xt[i].label)}"><span class="gpic">${xr(i)}</span><span class="glabel">${Ui(xt[i].label)}</span></button>`,Zf=(i,e="open-cat")=>`<button class="gtile" data-action="${e}" data-key="${i}"><span class="gpic">${xr(Ln[i].items[0])}</span><span class="glabel">${Ln[i].label}</span></button>`,fh=(i,e)=>`<div class="nav-head"><button class="icon-btn small" data-action="nav-back" aria-label="Back">${gt("arrowLeft",16)}</button><h2>${Ui(i)}</h2><span class="sp"></span><button class="icon-btn small" data-action="expand" aria-label="Wider panel">${gt("maximize",14)}</button><button class="icon-btn small" data-action="close-panel" aria-label="Close">${gt("x",16)}</button></div>`,Kf=(i,e="fsearch")=>`<label class="search pill-s">${Z_}<input id="${e}" value="${Ui(i.fq)}" placeholder="Search" autocomplete="off"></label>`,K_=`<button class="back-all" data-action="nav-top">${gt("grid",14)} Back to all categories</button>`;function mh(i){let e=i.nav[i.nav.length-1],t=i.fq.trim().toLowerCase(),n=s=>!t||s.toLowerCase().includes(t);if(!e)return"";if(e.t==="room")return`<div class="gl">${Ps.find(s=>s.key===e.key).cats.filter(s=>n(Ln[s].label)).map(s=>Zf(s)).join("")}</div>`;if(e.t==="cat"){let s=e.key==="decor"&&!t?`<button class="gtile create" data-action="create-item"><span class="gpic">${gt("plus",26)}</span><span class="glabel">Create items</span></button>`:"",r=Ln[e.key].items.filter(o=>n(xt[o].label));return`<div class="gl">${s}${r.map(ph).join("")}</div>${!r.length&&!s?'<p class="empty-note">Nothing found.</p>':""}`}return e.t==="doors"||e.t==="windows"?`<div class="gl">${(e.t==="doors"?Yh:qh).map(([r,o])=>`<button class="gtile" data-action="opening" data-type="${e.t==="doors"?"door":"window"}" data-w="${o}"><span class="gpic">${J_(e.t==="doors",o)}</span><span class="glabel">${r}<small>${o/100} m</small></span></button>`).join("")}</div>`:""}var J_=(i,e)=>{let s=Math.min(e,320)*.9375;return i?`<svg viewBox="0 0 360 150" class="pv"><rect x="${(360-s)/2}" y="62" width="${s}" height="26" style="fill:var(--canvas)"/><line x1="${(360-s)/2}" y1="75" x2="${(360-s)/2}" y2="${75-s*.8}" stroke="var(--wall)" stroke-width="5"/><path d="M${(360-s)/2} ${75-s*.8} A${s*.8} ${s*.8} 0 0 1 ${(360+s)/2} 75" fill="none" stroke="var(--wall-edge)" stroke-dasharray="6 5"/></svg>`:`<svg viewBox="0 0 360 150" class="pv"><rect x="${(360-s)/2}" y="62" width="${s}" height="26" stroke-width="4" style="fill:var(--window-glass);stroke:var(--wall)"/><line x1="${(360-s)/2}" y1="75" x2="${(360+s)/2}" y2="75" stroke="var(--wall)" stroke-width="2"/></svg>`};function gh(i,e){let t=i.nav[i.nav.length-1];return`<div class="panel-col">${fh(e,i)}<div class="panel-pad">${i.nav.length>1||t.t==="cat"?K_:""}${Kf(i)}</div><div class="panel-body" id="fgrid">${mh(i)}</div></div>`}var xh=i=>i.t==="room"?Ps.find(e=>e.key===i.key).label:i.t==="cat"?Ln[i.key].label:i.t==="doors"?"Doors":i.t==="windows"?"Windows":i.t==="rooms"?"Rooms":"Forms";function Jf(i){let e=i.nav[i.nav.length-1];if(e)return gh(i,xh(e));let t=[["rooms","Rooms"],["categories","Categories"],["mine","My Items"]].map(([s,r])=>`<button class="tab ${i.fTab===s?"on":""}" data-action="ftab" data-tab="${s}">${r}</button>`).join(""),n;if(i.fTab==="rooms")n=`<div class="gl">${Ps.map(s=>`<button class="gtile" data-action="open-room" data-key="${s.key}"><span class="gpic">${xr(s.pic)}</span><span class="glabel">${s.label}</span></button>`).join("")}</div>`;else if(i.fTab==="categories")n=$h.map(s=>`<details open class="cgroup"><summary>${s.label}</summary>${s.cats.map(r=>`<button class="crow" data-action="open-cat" data-key="${r}"><span class="cpic">${xr(Ln[r].items[0])}</span>${Ln[r].label}</button>`).join("")}</details>`).join("");else{let s=pl();n=`<div class="gl"><button class="gtile create" data-action="create-item"><span class="gpic">${gt("plus",26)}</span><span class="glabel">Create items</span></button>${s.map(r=>`<div class="mine">${ph(r.kind)}<button class="x-del" data-action="del-mine" data-kind="${r.kind}" aria-label="Delete ${Ui(r.label)}">${gt("x",12)}</button></div>`).join("")}</div>`}return`<div class="panel-col"><div class="tabs">${t}</div><div class="panel-body">${n}</div></div>`}function jf(i){let e=i.nav[i.nav.length-1];return e?gh(i,xh(e)):`<div class="panel-col"><div class="panel-head"><h2>Outdoor</h2><p>Plants, garden furniture, pools and more.</p></div><div class="panel-body"><div class="gl">${Wh.map(t=>Zf(t)).join("")}</div></div></div>`}function Qf(i){return`<div class="panel-col"><div class="panel-head"><h2>Search</h2>${Kf(i,"gsearch")}</div><div class="panel-body" id="sgrid">${yh(i.gq)}</div></div>`}var yh=i=>i.trim()?fl(i).length?`<div class="gl">${fl(i).map(ph).join("")}</div>`:'<p class="empty-note">Nothing found.</p>':'<p class="empty-note">Type a name, e.g. \u201Csofa\u201D, \u201Clamp\u201D or \u201Cbed\u201D.</p>';function ep(i){let e=i.draft,t=(n,s)=>`<label><span class="lbl">${s}</span><input class="inp" type="number" min="5" max="1000" data-draft="${n}" value="${e[n]}"></label>`;return`<div class="panel-col"><div class="nav-head"><button class="icon-btn small" data-action="create-back" aria-label="Back">${gt("arrowLeft",16)}</button><h2>Create item</h2></div><div class="panel-body stack">
    <div class="create-pv" id="draftPv">${j_(e)}</div>
    <label><span class="lbl">Name</span><input class="inp" data-draft="label" value="${Ui(e.label)}"></label>
    <div class="grid3">${t("w","Width cm")}${t("d","Depth cm")}${t("h","Height cm")}</div>
    <label><span class="lbl">Shape</span><select class="inp" data-draft="shape">${[["box","Box"],["round","Round"],["table","Table"],["sofa","Sofa"],["shelf","Shelf"],["cabinet","Cabinet"],["bed","Bed"],["rug","Rug"]].map(([n,s])=>`<option value="${n}" ${e.shape===n?"selected":""}>${s}</option>`).join("")}</select></label>
    <div><span class="lbl">Colour</span><div class="floors tones">${fa.map(n=>`<button class="floor ${e.tone===n?"on":""}" style="background:var(--furn-${n})" data-action="draft-tone" data-tone="${n}" aria-label="${n}"></button>`).join("")}</div></div>
  </div><div class="panel-foot"><button class="btn-primary wide" data-action="save-item">Save to My Items</button></div></div>`}var j_=i=>`<span class="gpic">${xr("_draft")}</span>`,Xo=[{label:"Square",hint:"4 \xD7 4 m",rooms:[{dx:0,dy:0,w:400,h:400}]},{label:"Rectangle",hint:"5 \xD7 3.5 m",rooms:[{dx:0,dy:0,w:500,h:350}]},{label:"Corridor",hint:"1.2 \xD7 5 m",rooms:[{dx:0,dy:0,w:120,h:500}]},{label:"L-shape",hint:"Two joined rooms",rooms:[{dx:0,dy:0,w:300,h:500},{dx:300,dy:250,w:300,h:250}]},{label:"U-shape",hint:"Three joined rooms",rooms:[{dx:0,dy:0,w:200,h:500},{dx:200,dy:300,w:200,h:200},{dx:400,dy:0,w:200,h:500}]},{label:"T-shape",hint:"Two joined rooms",rooms:[{dx:0,dy:0,w:600,h:200},{dx:200,dy:200,w:200,h:300}]}],uh=i=>{let e=Math.max(...i.rooms.map(n=>n.dx+n.w)),t=Math.max(...i.rooms.map(n=>n.dy+n.h));return`<svg viewBox="-30 -30 ${e+60} ${t+60}" class="pv" aria-hidden="true">${i.rooms.map(n=>`<rect x="${n.dx}" y="${n.dy}" width="${n.w}" height="${n.h}" stroke-width="22" style="fill:var(--floor-wood);stroke:var(--wall)"/>`).join("")}</svg>`};function tp(i,e){let t=i.nav[i.nav.length-1];if(t&&t.t==="rooms")return`<div class="panel-col">${fh("Rooms",i)}<div class="panel-body"><div class="gl">${$i.map(l=>{let c=Cs(l.type);return`<button class="gtile" data-action="room-type" data-type="${l.type}"><span class="gpic">${uh({rooms:[{dx:0,dy:0,w:c.width,h:c.length}]})}</span><span class="glabel">${l.label}<small>${c.width/100} \xD7 ${c.length/100} m</small></span></button>`}).join("")}</div></div></div>`;if(t&&t.t==="forms")return`<div class="panel-col">${fh("Forms",i)}<div class="panel-body"><div class="gl">${Xo.map((l,c)=>`<button class="gtile" data-action="shape" data-i="${c}"><span class="gpic">${uh(l)}</span><span class="glabel">${l.label}<small>${l.hint}</small></span></button>`).join("")}</div></div></div>`;if(t)return gh(i,xh(t));let n=i.bg?`<div class="bg-ctl"><label><span class="lbl">Width: ${(i.bg.w/100).toFixed(1)} m</span><input type="range" min="200" max="4000" step="50" value="${i.bg.w}" data-bg="w"></label><label><span class="lbl">Opacity</span><input type="range" min="0.1" max="1" step="0.05" value="${i.bg.opacity}" data-bg="opacity"></label><button class="btn-line wide" data-action="bg-remove">${gt("trash",14)} Remove image</button></div>`:"",s=(l,c,h)=>`<button class="gtile big" data-action="${l}"><span class="gpic">${h}</span><span class="glabel">${c}</span></button>`,r=l=>`<img src="${l}" alt="" width="64" height="64">`,o=e.rooms.length?`<ul class="rooms">${e.rooms.map(l=>`<li><button class="room-row ${i.sel===l.id?"on":""}" data-action="pick-room" data-id="${l.id}"><span class="room-name"><span class="swatch" style="background:var(--floor-${l.floor})"></span>${Ui(l.name)}</span><span class="room-area">${ws(l)} m\xB2</span></button></li>`).join("")}</ul>`:`<div class="dashed">${gt("squareDashed",16)} No rooms yet</div>`,a=i.tool==="wall";return`<div class="panel-col"><div class="panel-head"><h2>Build</h2></div><div class="panel-body stack">
    <section><h3 class="eyebrow">Create Rooms</h3>
      <div class="gl">${s("tool-wall",a?"Drawing walls\u2026":"Draw Walls",r("assets/icon-draw-walls.png")).replace('class="gtile big"',`class="gtile big${a?" on":""}"`)}${s("nav-rooms","Rooms",r("assets/icon-rooms.png"))}${s("open-describe","Smart Wizard",r("assets/icon-describe.png"))}${s("nav-forms","Forms",uh(Xo[3]))}</div>
      <p class="tip">${a?"Click on the grid to place each corner. Close the shape to make a room. Press <b>Esc</b> to finish.":"Tip: choose <b>Draw Walls</b>, then click corner by corner. Closed shapes become rooms."}</p></section>
    <section><h3 class="eyebrow">Construction</h3><div class="gl">${Xh.map(l=>`<button class="gtile" data-action="${l.cat?"open-cat":"nav-"+l.key}" data-key="${l.cat||""}"><span class="gpic">${l.pic.startsWith("assets")?`<img src="${l.pic}" alt="" width="56" height="56">`:xr(l.pic)}</span><span class="glabel">${l.label}</span></button>`).join("")}</div></section>
    <section><h3 class="eyebrow">Trace a plan</h3><div class="drop"><div class="drop-ic">${gt("filePlus",24)}</div><b>Import a floor plan</b><small>Upload a picture of a plan to trace over it.</small><label class="btn-line pill-s">Upload<input type="file" id="bgFile" accept="image/*" hidden></label></div>${n}</section>
    <section><div class="row-between"><h3 class="eyebrow">Rooms in plan</h3><span class="total">${Jn(e)} m\xB2 total</span></div>${o}</section>
  </div></div>`}var Q_=i=>i==="wood"?"url(#tex-wood)":i==="tile"?"url(#tex-tile)":mi(i),np=i=>String(i).replace(/[&<>"]/g,e=>`&#${e.charCodeAt(0)};`),ip=i=>i.map(e=>`${e.x},${e.y}`).join(" ");function vh(i,e,t,n){let s=(t.length*7+14)/n,r=20/n;return`<g pointer-events="none"><rect x="${i-s/2}" y="${e-r/2}" width="${s}" height="${r}" rx="${r/2}" style="fill:var(--foreground)"/><text x="${i}" y="${e+4/n}" text-anchor="middle" font-size="${11.5/n}" font-weight="600" style="fill:var(--background)">${t}</text></g>`}function _h(i,e,t,n,s){let r=(t.length*s*.56+16)/n,o=(s+10)/n;return`<g pointer-events="none"><rect x="${i-r/2}" y="${e-o/2}" width="${r}" height="${o}" rx="${o/2}" style="fill:var(--foreground)" opacity=".62"/><text x="${i}" y="${e+s/3/n}" text-anchor="middle" font-size="${s/n}" font-weight="500" style="fill:var(--background)">${t}</text></g>`}function yr(i,e,t,n,s,r){let o=e===n,a=7/r,l=o?t-i:n-e,c=(s.length*7+18)/r/2,h=(o?i+t:e+n)/2,d=p=>o?[p,e]:[i,p],u=(p,b)=>`<line x1="${d(p)[0]}" y1="${d(p)[1]}" x2="${d(b)[0]}" y2="${d(b)[1]}"/>`,f=o?i:e,g=f+l,y=(p,b)=>{let[x,_]=d(p),[E,R]=o?[p+b*a*1.6,a*.55]:[a*.55,p+b*a*1.6];return o?`<path d="M${E} ${_-R}L${x} ${_}L${E} ${_+R}"/>`:`<path d="M${x-E} ${R}L${x} ${_}L${x+E} ${R}"/>`},m=d(h);return`<g pointer-events="none" fill="none" stroke="#1c2227" stroke-width="${1.2/r}">${u(f,h-c)}${u(h+c,g)}${y(f,1)}${y(g,-1)}<text x="${m[0]}" y="${m[1]+4/r}" text-anchor="middle" font-size="${12/r}" font-weight="500" stroke="none" style="fill:var(--foreground)">${s}</text></g>`}function bh(i,e){let{view:t,tool:n,sel:s,chain:r,hover:o,size:a}=i,l=t.s,c=x=>x/l,h=n==="select",d=r[r.length-1],u=x=>`<circle data-k="vertex" data-x="${x.x}" data-y="${x.y}" cx="${x.x}" cy="${x.y}" r="${c(7)}" stroke-width="${c(2.5)}" style="fill:var(--background);stroke:var(--primary-strong);cursor:move"/>`,f=`<g transform="scale(${l}) translate(${-t.x} ${-t.y})">`;if(i.noGrid||(f+=`<rect x="${t.x}" y="${t.y}" width="${a.w/l}" height="${a.h/l}" fill="url(#grid)"/>`),i.lotBox){let x=i.lotBox,_=t.x,E=t.y,R=a.w/l,w=a.h/l;i.noGrid||(f+=`<path pointer-events="none" fill-rule="evenodd" d="M${_} ${E}h${R}v${w}h${-R}Z M${x.x} ${x.y}v${x.h}h${x.w}v${-x.h}Z" style="fill:var(--foreground)" opacity=".06"/>`),f+=`<rect pointer-events="none" x="${x.x}" y="${x.y}" width="${x.w}" height="${x.h}" fill="none" stroke-width="${c(2.5)}" stroke-dasharray="${c(10)} ${c(6)}" style="stroke:var(--primary-strong)"/>`;let D=c(30);f+=yr(x.x,x.y-D,x.x+x.w,x.y-D,x.wLabel,l)+yr(x.x-D,x.y,x.x-D,x.y+x.h,x.hLabel,l),f+=_h(x.x+x.w/2,x.y+x.h+c(26),np(x.title),l,12)}i.bg&&(f+=`<image href="${i.bg.src}" x="0" y="0" width="${i.bg.w}" height="${i.bg.h}" opacity="${i.bg.opacity}" preserveAspectRatio="none" pointer-events="none"/>`);let g=(x,_)=>`<g data-k="item" data-id="${x.id}" transform="translate(${x.x} ${x.y}) rotate(${x.rot})" ${h?'style="cursor:move"':""}>${ys(_,x.id===s)}</g>`;for(let x of e.furniture){let _=rt(x);_&&En(x,_)&&(f+=g(x,_))}for(let x of e.rooms)f+=`<polygon data-k="room" data-id="${x.id}" points="${ip(x.points)}" style="fill:${i.flatFloors?mi(x.floor):Q_(x.floor)}"/>`;if(i.below){f+='<g pointer-events="none" opacity=".32">';for(let x of i.below.walls)f+=`<line x1="${x.x1}" y1="${x.y1}" x2="${x.x2}" y2="${x.y2}" stroke-width="${15}" stroke-linecap="square" style="stroke:var(--wall)"/>`;f+="</g>";for(let x of i.below.furniture){if(!/^stairs/.test(x.kind))continue;let _=rt(x);_&&(f+=`<g pointer-events="none" opacity=".45" transform="translate(${x.x} ${x.y}) rotate(${x.rot})">${ys(_,!1)}</g>`+_h(x.x,x.y,"Stairs from below",l,11))}}for(let x of e.furniture){let _=rt(x);!_||En(x,_)||(f+=g(x,_))}for(let x of e.walls)f+=`<line data-k="wall" data-id="${x.id}" x1="${x.x1}" y1="${x.y1}" x2="${x.x2}" y2="${x.y2}" stroke-width="${15}" stroke-linecap="square" style="stroke:${x.id===s?"var(--primary-strong)":"var(--wall)"};${h?"cursor:move":""}"/>`;for(let x of e.openings){let _=x.id===s,E=x.w;f+=`<g data-k="opening" data-id="${x.id}" transform="translate(${x.x} ${x.y}) rotate(${x.rot})" ${h?'style="cursor:move"':""}><rect x="${-E/2}" y="${-E}" width="${E}" height="${E+20}" fill="transparent"/>`,x.type==="door"?(f+=`<rect x="${-E/2}" y="${-15/2-1}" width="${E}" height="${17}" style="fill:var(--canvas)"/>`,f+=`<line x1="${-E/2}" y1="0" x2="${-E/2}" y2="${-E}" stroke-width="4" style="stroke:${_?"var(--primary-strong)":"var(--wall)"}"/>`,f+=`<path d="M ${-E/2} ${-E} A ${E} ${E} 0 0 1 ${E/2} 0" fill="none" stroke-width="${c(1.2)}" stroke-dasharray="${c(4)} ${c(3)}" style="stroke:${_?"var(--primary-strong)":"var(--wall-edge)"}"/>`):(f+=`<rect x="${-E/2}" y="${-15/2}" width="${E}" height="${15}" stroke-width="${_?4:2}" style="fill:var(--window-glass);stroke:${_?"var(--primary-strong)":"var(--wall)"}"/>`,f+=`<line x1="${-E/2}" y1="0" x2="${E/2}" y2="0" stroke-width="1.5" style="stroke:var(--wall)"/>`),f+="</g>"}for(let x of e.rooms){let _=x.points.map(T=>T.x),E=x.points.map(T=>T.y),R=Math.max(..._)-Math.min(..._),w=Math.max(...E)-Math.min(...E);if(R*l<60||w*l<36)continue;let D=Ss(x.points),M=np(`${x.name} (${ws(x)} m\xB2)`);if(f+=_h(D.x,D.y,M,l,12),x.points.length===4&&R*l>90&&w*l>90&&(e.rooms.length<=2||x.id===s)&&!_.concat(E).some(Number.isNaN)){let T=Math.min(..._),N=Math.max(..._),W=Math.min(...E),K=Math.max(...E),k=c(44),B=e.rooms.length===1||x.id===s;f+=yr(T,W-k,N,W-k,Cn(R),l)+yr(T-k,W,T-k,K,Cn(w),l),B&&(f+=yr(T,K+k,N,K+k,Cn(R),l)+yr(N+k,W,N+k,K,Cn(w),l))}}if(!i.noHandles&&e.walls.length<400&&l>.08)for(let x of cl(e.walls))f+=`<circle ${h?`data-k="vertex" data-x="${x.x}" data-y="${x.y}"`:'pointer-events="none"'} cx="${x.x}" cy="${x.y}" r="${c(5.5)}" stroke-width="${c(2)}" style="fill:var(--primary-strong);stroke:var(--background);${h?"cursor:move":""}"/>`;let y=e.rooms.find(x=>x.id===s),m=e.walls.find(x=>x.id===s);y&&(f+=`<g><polygon points="${ip(y.points)}" fill="none" stroke-width="${c(2)}" stroke-dasharray="${c(6)} ${c(4)}" pointer-events="none" style="stroke:var(--primary-strong)"/>${y.points.map(u).join("")}</g>`);let p=e.furniture.find(x=>x.id===s),b=p&&rt(p);if(h&&Ef(b)){let x=(p.rot||0)*Math.PI/180,_=Math.cos(x),E=Math.sin(x),R=(T,N)=>({x:p.x+T*_-N*E,y:p.y+T*E+N*_}),w={e:[b.w/2,0],w:[-b.w/2,0],s:[0,b.d/2],n:[0,-b.d/2]},D=c(9);for(let T of Tf(b)){let N=R(...w[T]),W=T==="e"||T==="w",K=Math.round((p.rot||0)/90)%2===0===W?"ew-resize":"ns-resize";f+=`<rect data-k="grip" data-id="${p.id}" data-side="${T}" x="${N.x-D}" y="${N.y-D}" width="${D*2}" height="${D*2}" rx="${c(3)}" transform="rotate(${p.rot||0} ${N.x} ${N.y})" stroke-width="${c(2.5)}" style="fill:var(--background);stroke:var(--primary-strong);cursor:${K}"/>`}let M=R(0,-b.d/2-c(30));f+=vh(M.x,M.y,`${Cn(b.w)} \xD7 ${Cn(b.d)}`,l)}if(m&&(f+=`<g>${vh((m.x1+m.x2)/2,(m.y1+m.y2)/2-c(24),Cn(wr(m)),l)}${u({x:m.x1,y:m.y1})}${u({x:m.x2,y:m.y2})}</g>`),n==="wall"){f+='<g pointer-events="none">';for(let x of r)f+=`<circle cx="${x.x}" cy="${x.y}" r="${c(6)}" stroke-width="${c(2)}" style="fill:var(--primary-strong);stroke:var(--background)"/>`;d&&o&&!zi(d,o)&&(f+=`<line x1="${d.x}" y1="${d.y}" x2="${o.x}" y2="${o.y}" stroke-opacity=".8" stroke-width="${15}" stroke-linecap="round" style="stroke:var(--primary)"/>`,f+=vh((d.x+o.x)/2,(d.y+o.y)/2-c(24),Cn(Math.hypot(o.x-d.x,o.y-d.y)),l)),o&&(f+=`<circle cx="${o.x}" cy="${o.y}" r="${c(o.onWall?9:6)}" stroke-width="${c(2.5)}" style="fill:${o.onWall?"color-mix(in oklab,var(--primary) 35%,transparent)":"var(--background)"};stroke:var(--primary-strong)"/>`),f+="</g>"}if(i.placing&&i.ghost){let x=rt({kind:i.placing});x&&(f+=`<g pointer-events="none" opacity=".6" transform="translate(${i.ghost.x} ${i.ghost.y}) rotate(${i.ghost.rot})">${ys(x,!0)}</g>`)}return f+"</g>"}var eb=["fill","stroke","stroke-width","opacity","fill-opacity","stroke-opacity","stroke-dasharray","paint-order","font-family","font-size","font-weight"];async function tb(i){try{let t=await(await fetch(i)).blob();return await new Promise(n=>{let s=new FileReader;s.onload=()=>n(String(s.result)),s.onerror=()=>n(i),s.readAsDataURL(t)})}catch{return i}}async function sp(i,e){let t=i.cloneNode(!0),n=[i,...i.querySelectorAll("*")],s=[t,...t.querySelectorAll("*")];n.forEach((g,y)=>{let m=s[y],p=getComputedStyle(g);for(let b of eb){let x=p.getPropertyValue(b);x&&m.style.setProperty(b,x)}}),t.querySelectorAll('[data-export="skip"]').forEach(g=>g.remove()),e.resetTransform&&t.querySelector("[data-world]")?.removeAttribute("transform"),await Promise.all([...t.querySelectorAll("image")].map(async g=>{let y=g.getAttribute("href")||g.getAttribute("xlink:href");y&&!y.startsWith("data:")&&g.setAttribute("href",await tb(y))}));let r=i.getBoundingClientRect(),o=e.viewBox??(i.viewBox.baseVal&&i.viewBox.baseVal.width?{x:i.viewBox.baseVal.x,y:i.viewBox.baseVal.y,w:i.viewBox.baseVal.width,h:i.viewBox.baseVal.height}:{x:0,y:0,w:r.width,h:r.height}),a=Math.round(e.width),l=Math.round(e.height??a*o.h/o.w);t.setAttribute("viewBox",`${o.x} ${o.y} ${o.w} ${o.h}`),t.setAttribute("width",String(a)),t.setAttribute("height",String(l)),t.setAttribute("xmlns","http://www.w3.org/2000/svg"),t.removeAttribute("class");for(let g of["cursor","position","left","top","width","height","pointer-events"])t.style.removeProperty(g);let c=new XMLSerializer().serializeToString(t),h=new Image;h.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(c)}`,await h.decode();let d=document.createElement("canvas");d.width=a,d.height=l;let u=d.getContext("2d"),f=e.background;if(Array.isArray(f)){let g=u.createLinearGradient(0,0,0,l);g.addColorStop(0,f[0]),g.addColorStop(.7,f[1]),u.fillStyle=g,u.fillRect(0,0,a,l)}else f&&(u.fillStyle=f,u.fillRect(0,0,a,l));return u.drawImage(h,0,0,a,l),d.toDataURL(e.type??"image/png",.86)}qf(i=>ys(i,!1));var Re=i=>document.querySelector(i),Ah="floorly:project:v2",qt=(i,e,t)=>Math.max(e,Math.min(t,i)),v={hist:{past:[],present:Kn(),future:[]},name:"My first project",panel:"structure",nav:[],fTab:"rooms",fq:"",gq:"",wide:!1,placing:null,ghost:null,bg:null,draft:{label:"My item",w:80,d:60,h:75,shape:"table",tone:"wood"},mode:"2d",tool:"select",sel:null,chain:[],hover:null,view:{x:-300,y:-200,s:.6},size:{w:800,h:600},drag:null,snapshot:null,angle:35,full:!1,tplQ:"",tplCat:"All",brief:Cs("living"),levels:[ur("floor","Floor 1")],li:0,hists:{},lot:null,lotDecided:!1,freeDesign:!1,roof:"hip",showRoof:!0,view3d:"all",confirmDel:null},ct=()=>v.hist.present,Ct=Re("#plan");function zt(i,e,t){let n=document.createElement("div");n.className="toast"+(t?" warn":""),n.innerHTML=`<b>${i}</b>${e?`<span>${e}</span>`:""}`,Re("#toasts").appendChild(n),setTimeout(()=>n.remove(),4200)}var Tn=()=>v.lot?th(v.lot):null,rp=0;function oa(){Date.now()-rp<2500||(rp=Date.now(),zt("Stay inside your lot",`Your land is ${fr(v.lot)}. Choose a bigger lot to build further out.`,!0))}function lp(i){let e=Tn();if(!e)return i;let t=qt(i.x,e.x,e.x+e.w),n=qt(i.y,e.y,e.y+e.h);return(t!==i.x||n!==i.y)&&oa(),t===i.x&&n===i.y?i:{...i,x:t,y:n,onWall:!1}}function Rh(i,e){let t=Tn();if(!t||!e)return i;let n=Ho({...i},e),s=(n.maxX-n.minX)/2,r=(n.maxY-n.minY)/2,o=qt(i.x,t.x+Math.min(s,t.w/2),t.x+t.w-Math.min(s,t.w/2)),a=qt(i.y,t.y+Math.min(r,t.h/2),t.y+t.h-Math.min(r,t.h/2));return(o!==i.x||a!==i.y)&&oa(),{...i,x:o,y:a}}var ap=i=>!v.lot||ta(pr(i,rt),Tn());function Ch(i,e,t){let n=Tn();if(!n)return Sr(i);let s=i.rooms.map(o=>{let a=o.points.map(c=>c.x),l=o.points.map(c=>c.y);return{x0:Math.min(...a),y0:Math.min(...l),x1:Math.max(...a),y1:Math.max(...l)}}),r=60;for(let o=n.y+r;o+t<=n.y+n.h-r+.1;o+=50)for(let a=n.x+r;a+e<=n.x+n.w-r+.1;a+=50)if(!s.some(l=>a<l.x1+20&&a+e>l.x0-20&&o<l.y1+20&&o+t>l.y0-20))return{x:it(a),y:it(o)};return null}var cp=i=>i.slice(-80);function Xn(){let i=v.levels[v.li];i&&i.plan!==ct()&&(v.levels=v.levels.map((e,t)=>t===v.li?{...e,plan:ct()}:e))}function _s(){Xn();try{localStorage.setItem(Ah,JSON.stringify({version:3,name:v.name,plan:v.levels[0].plan,levels:v.levels,li:v.li,lot:v.lot,lotDecided:v.lotDecided,freeDesign:v.freeDesign,roof:v.roof,updatedAt:Date.now()}))}catch{}}function Qo(){_s(),_t()}function hn(i){if(v.lot&&!ap(i)&&ap(ct()))return oa(),_t();v.hist={past:[...cp(v.hist.past),ct()],present:i,future:[]},Qo()}function hp(){v.snapshot=ct()}function vr(i){v.hist.present=i,Lt(),wp()}function dp(){let i=v.snapshot;v.snapshot=null,i&&i!==ct()&&(v.hist={past:[...cp(v.hist.past),i],present:ct(),future:[]}),Qo()}function up(){let i=v.hist,e=i.past[i.past.length-1];e&&(v.hist={past:i.past.slice(0,-1),present:e,future:[i.present,...i.future]}),v.sel=null,Qo()}function wh(){let i=v.hist,e=i.future[0];e&&(v.hist={past:[...i.past,i.present],present:e,future:i.future.slice(1)}),v.sel=null,Qo()}function Yn(){let i=ct(),e=v.sel,t;return(t=i.rooms.find(n=>n.id===e))?{kind:"room",item:t}:(t=i.walls.find(n=>n.id===e))?{kind:"wall",item:t}:(t=i.openings.find(n=>n.id===e))?{kind:"opening",item:t}:(t=i.furniture.find(n=>n.id===e))?{kind:"furniture",item:t}:null}function _r(i){v.sel=i,bp(),Lt(),vt()}function fp(){if(!v.sel)return;let i=ct(),e=v.sel;i.rooms.some(t=>t.id===e)?hn(Vh(i,e)):i.walls.some(t=>t.id===e)?hn(gi(i,i.walls.filter(t=>t.id!==e))):hn({...i,openings:i.openings.filter(t=>t.id!==e),furniture:i.furniture.filter(t=>t.id!==e)}),v.sel=null,_t()}var fi=(i,e,t)=>hn({...ct(),[i]:ct()[i].map(n=>n.id===e?{...n,...t}:n)});function pp(){let i=Yn(),e=ct();if(i?.kind==="furniture"){let t={...i.item,id:ft("item"),x:i.item.x+30,y:i.item.y+30};hn({...e,furniture:[...e.furniture,t]}),v.sel=t.id}else if(i?.kind==="opening"){let t={...i.item,id:ft(i.item.type),x:i.item.x+i.item.w+30};hn({...e,openings:[...e.openings,t]}),v.sel=t.id}_t()}function Ko(i){let e=Yn();if(e?.kind!=="furniture")return;let t=ct(),n=[...t.furniture],s=n.findIndex(a=>a.id===e.item.id),r=i===1/0?n.length-1:i===-1/0?0:qt(s+i,0,n.length-1);if(s===r)return zt(i>0?"Already at the front":"Already at the back");let[o]=n.splice(s,1);n.splice(r,0,o),hn({...t,furniture:n}),_t()}function mp(){let i=Yn();if(i?.kind!=="furniture")return;let e=rt(i.item);if(!xs(e))return;let t=!En(i.item,e);fi("furniture",i.item.id,{layer:t?"under":"over"}),zt(t?"Under the house":"On top of the house",t?"Rooms and walls now sit on top of it.":"It now covers anything below it.")}function nb(i,e){let t=Yn();if(t?.kind==="furniture"){let n=rt(t.item),s=Rh({x:t.item.x+i,y:t.item.y+e,rot:t.item.rot},n);return fi("furniture",t.item.id,{x:s.x,y:s.y})}v.view={...v.view,x:v.view.x+i*4/Math.max(v.view.s,.2),y:v.view.y+e*4/Math.max(v.view.s,.2)},Lt()}var ib=[["General",[["T","Switch 2D / 3D"],["1 \u2013 4","Go to Floor 1 \u2013 4"],["Ctrl + Z","Undo"],["Ctrl + Y","Redo"],["Esc","Cancel / unselect"],["?","Show this list"]]],["View (2D)",[["Arrow keys","Move around the plan"],["+  /  \u2212","Zoom in / out"],["0","Fit the plan to the screen"]]],["Tools",[["V","Select"],["W","Draw walls"],["D","Add a door"],["N","Add a window"]]],["Selected item",[["Arrow keys","Nudge 5 cm (Shift = 50 cm)"],["R","Rotate 90\xB0"],["Ctrl + D","Duplicate"],["Delete","Delete"],["]  /  [","Bring forward / Send backward"],["Shift + ]  /  [","Bring to front / Send to back"],["U","Put under / on top of the house"]]]];function Ph(){let i=Re("#keysModal");i||(i=document.createElement("div"),i.id="keysModal",i.className="keys-modal",i.setAttribute("role","dialog"),i.setAttribute("aria-modal","true"),i.setAttribute("aria-label","Keyboard shortcuts"),i.innerHTML=`<div class="keys-card"><div class="keys-head"><h2>Keyboard shortcuts</h2><button class="icon-btn small" data-keys-close aria-label="Close">${gt("x",16)}</button></div><div class="keys-grid">${ib.map(([e,t])=>`<section><h3>${e}</h3>${t.map(([n,s])=>`<div class="keys-row"><span>${n.split("  /  ").map(r=>`<kbd>${r}</kbd>`).join(" / ")}</span><small>${s}</small></div>`).join("")}</section>`).join("")}</div></div>`,i.addEventListener("click",e=>{(e.target===i||e.target.closest("[data-keys-close]"))&&(i.hidden=!0)}),document.body.appendChild(i)),i.hidden=!1,i.querySelector("[data-keys-close]").focus()}var Lh=()=>innerWidth<640;function qo(i){v.placing=null,v.ghost=null,v.tool=i,v.mode="2d",v.chain=[],v.hover=null,i!=="select"&&(v.sel=null,Lh()&&(v.panel=null)),_t()}function sb(i){let e=dl(i.plan);if(v.lot){let t=pr(e,rt),n=Tn();if(t.maxX-t.minX>n.w||t.maxY-t.minY>n.h)return zt(`${i.name} is bigger than your lot`,`It needs about ${mn((t.maxX-t.minX)/gs)}' \xD7 ${mn((t.maxY-t.minY)/gs)}'. Choose a bigger lot or draw your own plan.`,!0);e=eh(e,it(n.x+(n.w-(t.maxX-t.minX))/2-t.minX),it(n.y+(n.h-(t.maxY-t.minY))/2-t.minY))}hn(e),v.sel=null,v.tool="select",pi(),zt(`${i.name} loaded`,"Press Ctrl+Z to go back to your previous plan.")}function rb(i){let e=ct(),t=Math.max(...i.rooms.map(h=>h.dx+h.w)),n=Math.max(...i.rooms.map(h=>h.dy+h.h)),s=v.lot?Ch(e,t,n):Sr(e);if(!s)return zt("No space left in your lot","Make room first, or choose a bigger lot.",!0);let{x:r,y:o}=s,a=new Set(e.rooms.map(h=>h.name)),l=ol.filter(h=>!a.has(h)),c=Es(e,i.rooms.map((h,d)=>({name:l[d]??`Room ${e.rooms.length+d+1}`,x:r+h.dx,y:o+h.dy,w:h.w,h:h.h,floor:"wood"})));hn(c),v.sel=c.rooms.find(h=>!e.rooms.some(d=>d.id===h.id))?.id??null,v.tool="select",v.mode="2d",pi(),_t()}function ab(i){let e=Cs(i),t=ct(),n=v.lot?Ch(t,e.width,e.length):Sr(t);if(!n)return zt("No space left in your lot","Make room first, or choose a bigger lot.",!0);let{x:s,y:r}=n,o=Es(t,[{name:e.name,x:s,y:r,w:e.width,h:e.length,floor:e.floor}]);hn(o),v.sel=o.rooms.find(a=>!t.rooms.some(l=>l.id===a.id))?.id??null,v.tool="select",v.mode="2d",pi(),_t()}function ob(){!na(v.levels)&&Rn(ct())||(v.levels=[ur("floor","Floor 1")],v.li=0,v.hists={},v.view3d="all",v.hist={past:[],present:Kn(),future:[]},v.sel=null,v.name="Untitled project",Re("#projectName").value=v.name,_s(),_t(),zt("Started a new plan",v.lot?`Still on your ${fr(v.lot)} lot.`:"Free design: no lot size selected."))}function lb(){let i=v.brief,e=Gh(ct(),i,v.lot?(t,n)=>Ch(ct(),t,n):null);if(!e)return zt("No space left in your lot","Make the room smaller, or choose a bigger lot.",!0);hn(e.plan),v.sel=null,v.tool="select",v.mode="2d",pi(),_t(),e.skipped.length?zt(`${i.name||"Room"} added`,`Didn't fit: ${e.skipped.join(", ")}. Try a bigger room.`,!0):zt(`${i.name||"Room"} added with its furniture`)}var cb=new Set(["sofa","bed","shelf","counter","stove","toilet","sink","bath","cabinet","appliance","screen","mirror"]);function gp(i,e,t,n){if(!cb.has(t.shape))return null;let s=15/2,r=t.d/2,o=null;for(let a of ct().walls){let l=Math.abs(a.y1-a.y2)<.5,c=Math.abs(a.x1-a.x2)<.5;if(!l&&!c)continue;let h;if(l){if(i<Math.min(a.x1,a.x2)-10||i>Math.max(a.x1,a.x2)+10)continue;let d=e-a.y1;h={x:it(i,5),y:a.y1+(d>=0?1:-1)*(s+r),rot:d>=0?0:180,gap:Math.abs(Math.abs(d)-s-r)}}else{if(e<Math.min(a.y1,a.y2)-10||e>Math.max(a.y1,a.y2)+10)continue;let d=i-a.x1;h={x:a.x1+(d>=0?1:-1)*(s+r),y:it(e,5),rot:d>=0?270:90,gap:Math.abs(Math.abs(d)-s-r)}}h.gap<=n&&(!o||h.gap<o.gap)&&(o=h)}return o&&{x:o.x,y:o.y,rot:o.rot}}var xp=(i,e,t)=>Rh(!t&&gp(i.x,i.y,e,28)||{x:it(i.x,5),y:it(i.y,5),rot:0},e);function hb(i){v.placing=i,v.ghost=null,v.tool="select",v.mode="2d",v.sel=null,v.chain=[],Lh()&&(v.panel=null),_t()}function yp(i){let e=Ct.getBoundingClientRect();return{x:(i.clientX-e.left)/v.view.s+v.view.x,y:(i.clientY-e.top)/v.view.s+v.view.y}}function pi(){let i=Re("#panel"),e=Ct.getBoundingClientRect(),t=!i.hidden&&v.mode==="2d"?Math.max(0,i.getBoundingClientRect().right-e.left):0,n=(Ct.clientWidth||800)-t,s=Ct.clientHeight||600,r=Tn(),o=Pn(ct()),a=r?{minX:Math.min(r.x,o?o.minX:r.x),minY:Math.min(r.y,o?o.minY:r.y),maxX:Math.max(r.x+r.w,o?o.maxX:0),maxY:Math.max(r.y+r.h,o?o.maxY:0)}:o;if(!a)v.view={x:-n/2/.6+300-t/.6,y:-s/2/.6+250,s:.6};else{let l=a.maxX-a.minX+300,c=a.maxY-a.minY+300,h=qt(Math.min(n/l,s/c),.15,2.5);v.view={s:h,x:a.minX-(n/h-(a.maxX-a.minX))/2-t/h,y:a.minY-(s/h-(a.maxY-a.minY))/2}}Lt()}function la(i,e=v.size.w/2,t=v.size.h/2){let n=v.view,s=qt(n.s*i,.12,4),r=e/n.s+n.x,o=t/n.s+n.y;v.view={s,x:r-e/s,y:o-t/s},Lt()}var Sh=i=>i/v.view.s;function vp(i,e){return lp(db(i,e))}function db(i,e){let t=v.chain[0];if(t&&v.chain.length>1&&Math.hypot(i.x-t.x,i.y-t.y)<=Sh(14))return{...t,onWall:!0};let n=Hh(i,ct().walls,Sh(12));if(n.onWall)return n;let s=v.chain[v.chain.length-1];return s&&!e?{...Bh(s,i),onWall:!1}:n}function Mh(i){v.drag={mode:"pan",sx:i.clientX,sy:i.clientY,vx:v.view.x,vy:v.view.y},Ct.classList.add("panning")}/* UrHome: touch gestures for phones and tablets (pinch to zoom, two-finger pan, tap to draw walls) */
(()=>{var T=new Map,G=null,H=null,OK="__urhOk";var spc=Ct.setPointerCapture.bind(Ct);Ct.setPointerCapture=function(id){try{spc(id)}catch(e){}};
function fire(type,src,x,y){var ev=new PointerEvent(type,{pointerId:src.pointerId,pointerType:"touch",isPrimary:!0,button:type==="pointermove"?-1:0,buttons:type==="pointerup"?0:1,clientX:x,clientY:y,bubbles:!0,cancelable:!0});ev[OK]=1;(src.target&&src.target.isConnected?src.target:Ct).dispatchEvent(ev)}
function mid(){var p=[...T.values()];return{x:(p[0].x+p[1].x)/2,y:(p[0].y+p[1].y)/2,d:Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y)||1}}
function wallTap(){return v.tool==="wall"&&!v.placing}
Ct.addEventListener("pointerdown",e=>{if(e.pointerType!=="touch"||e[OK])return;T.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(G){e.stopImmediatePropagation();return}
 if(T.size>=2){e.stopImmediatePropagation();var first=v.drag;if(first&&H==null&&first.mode!=="pan"){var o=[...T.keys()][0];fire("pointerup",{pointerId:o,target:Ct},0,0)}v.drag=null;Ct.classList.remove("panning");H=null;G=mid();return}
 if(wallTap()){e.stopImmediatePropagation();H={id:e.pointerId,x:e.clientX,y:e.clientY,target:e.target,pan:!1}}},!0);
Ct.addEventListener("pointermove",e=>{if(e.pointerType!=="touch"||e[OK])return;if(T.has(e.pointerId))T.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(G){e.stopImmediatePropagation();if(T.size<2)return;var m=mid(),r=Ct.getBoundingClientRect();v.view={...v.view,x:v.view.x-(m.x-G.x)/v.view.s,y:v.view.y-(m.y-G.y)/v.view.s};la(m.d/G.d,m.x-r.left,m.y-r.top);G=m;return}
 if(H&&H.id===e.pointerId){if(!H.pan&&Math.hypot(e.clientX-H.x,e.clientY-H.y)>10){H.pan=!0;Mh({clientX:H.x,clientY:H.y})}if(!H.pan)e.stopImmediatePropagation()}},!0);
function up(e){if(e.pointerType!=="touch"||e[OK])return;T.delete(e.pointerId);
 if(G){e.stopImmediatePropagation();if(T.size===0)G=null;return}
 if(H&&H.id===e.pointerId){var h=H;H=null;if(h.pan)return;e.stopImmediatePropagation();if(e.type==="pointerup"){fire("pointerdown",h,h.x,h.y);fire("pointerup",h,h.x,h.y)}}}
Ct.addEventListener("pointerup",up,!0);Ct.addEventListener("pointercancel",up,!0);})();
Ct.addEventListener("pointerdown",i=>{if(Ct.setPointerCapture(i.pointerId),i.button===1)return Mh(i);if(i.button!==0)return;let e=yp(i),t=ct(),n=i.target.closest("[data-k]");if(v.placing){let s=xp(e,rt({kind:v.placing}),i.altKey),r={id:ft("item"),kind:v.placing,...s};return hn({...t,furniture:[...t.furniture,r]}),v.sel=r.id,i.shiftKey||(v.placing=null,v.ghost=null),_t()}if(n&&v.tool==="select"){let s=n.dataset.k,r=n.dataset.id;if(s==="room")return _r(r),Mh(i);if(hp(),s==="item"){let o=t.furniture.find(a=>a.id===r);v.drag={mode:"item",id:r,dx:e.x-o.x,dy:e.y-o.y},_r(r)}else if(s==="wall"){let o=t.walls.find(a=>a.id===r);v.drag={mode:"wall",a:{x:o.x1,y:o.y1},b:{x:o.x2,y:o.y2},wx:e.x,wy:e.y,base:t,horizontal:Math.abs(o.y1-o.y2)<.5,vertical:Math.abs(o.x1-o.x2)<.5},_r(r)}else if(s==="opening")v.drag={mode:"opening",id:r},_r(r);else if(s==="vertex")v.drag={mode:"vertex",from:{x:+n.dataset.x,y:+n.dataset.y},base:t};else if(s==="grip"){let o=t.furniture.find(a=>a.id===r);o&&(v.drag={mode:"grip",id:r,side:n.dataset.side,f:o,def:rt(o)})}return}if(v.tool==="select")return _r(null),Mh(i);if(v.tool==="wall"){let s=vp(e,i.shiftKey),r=v.chain[v.chain.length-1];if(!r)return v.chain=[{x:s.x,y:s.y}],Lt();if(zi(s,r))return v.chain=[],Lt();let o={id:ft("wall"),x1:r.x,y1:r.y,x2:s.x,y2:s.y};v.chain=s.onWall?[]:[...v.chain,{x:s.x,y:s.y}],hn(gi(t,[...t.walls,o]));return}if(v.tool==="door"||v.tool==="window"){let s=hl(t.walls,e.x,e.y,Sh(30)+20);if(!s)return;let r={id:ft(v.tool),type:v.tool,...s,w:v.openW?.[v.tool]??(v.tool==="door"?90:140)};hn({...t,openings:[...t.openings,r]}),v.sel=r.id,v.tool="select",_t()}});Ct.addEventListener("pointermove",i=>{let e=v.drag,t=yp(i);if(!e){v.placing?(v.ghost=xp(t,rt({kind:v.placing}),i.altKey),Lt()):v.tool==="wall"&&(v.hover=vp(t,i.shiftKey),Lt());return}if(e.mode==="pan")return v.view={...v.view,x:e.vx-(i.clientX-e.sx)/v.view.s,y:e.vy-(i.clientY-e.sy)/v.view.s},Lt();let n=ct();if(e.mode==="vertex")vr(gi(e.base,ua(e.base.walls,e.from,lp({x:it(t.x),y:it(t.y)}))));else if(e.mode==="wall"){let s=e.vertical||!e.horizontal?it(t.x-e.wx):0,r=e.horizontal||!e.vertical?it(t.y-e.wy):0,o=Tn();if(o){let a=qt(s,o.x-Math.min(e.a.x,e.b.x),o.x+o.w-Math.max(e.a.x,e.b.x)),l=qt(r,o.y-Math.min(e.a.y,e.b.y),o.y+o.h-Math.max(e.a.y,e.b.y));(a!==s||l!==r)&&oa(),s=a,r=l}vr(gi(e.base,ua(ua(e.base.walls,e.a,{x:e.a.x+s,y:e.a.y+r}),e.b,{x:e.b.x+s,y:e.b.y+r})))}else if(e.mode==="opening"){let s=hl(n.walls,t.x,t.y,80);s&&vr({...n,openings:n.openings.map(r=>r.id===e.id?{...r,...s}:r)})}else if(e.mode==="grip"){let s=e.f,r=e.def,o=(s.rot||0)*Math.PI/180,a=Math.cos(o),l=Math.sin(o),c=t.x-s.x,h=t.y-s.y,d=c*a+h*l,u=-c*l+h*a,f=e.side==="e"||e.side==="w",g=e.side==="e"||e.side==="s"?1:-1,y=f?r.w:r.d,m=(f?d:u)*g+y/2,p=qt(it(m,5),f?20:10,3e3),b=(p-y)/2*g,x=s.x+(f?b*a:-b*l),_=s.y+(f?b*l:b*a),E={...s,x,y:_,[f?"w":"d"]:p},R=Tn();if(R&&!ta(Ho(E,rt(E)),R)){oa();return}vr({...n,furniture:n.furniture.map(w=>w.id===e.id?E:w)})}else if(e.mode==="item"){let s=it(t.x-e.dx,5),r=it(t.y-e.dy,5),o=n.furniture.find(l=>l.id===e.id),a=Rh({rot:o?.rot||0,...!i.altKey&&o&&gp(s,r,rt(o),18)||{x:s,y:r}},o&&rt(o));vr({...n,furniture:n.furniture.map(l=>l.id===e.id?{...l,...a}:l)})}});function _p(){let i=v.drag;v.drag=null,Ct.classList.remove("panning"),i&&i.mode!=="pan"&&dp()}Ct.addEventListener("pointerup",_p);Ct.addEventListener("pointercancel",_p);Ct.addEventListener("contextmenu",i=>{v.tool==="wall"&&(i.preventDefault(),v.chain=[],Lt())});Ct.addEventListener("pointerleave",()=>{(v.hover||v.ghost)&&(v.hover=null,v.ghost=null,Lt())});Ct.addEventListener("wheel",i=>{i.preventDefault();let e=Ct.getBoundingClientRect();la(Math.exp(-i.deltaY*.0015),i.clientX-e.left,i.clientY-e.top)},{passive:!1});new ResizeObserver(()=>{v.size={w:Ct.clientWidth,h:Ct.clientHeight},Lt()}).observe(Ct);var ub=Re("#view3d"),br=null,Oi=()=>br||=Nf(Re("#threeHost")),Zo=matchMedia("(pointer:coarse)").matches;function fb(i){i==="walk"&&!Oi().full&&(br.setFull(!0),Lt()),Oi().setMode(i),document.querySelectorAll("[data-cam]").forEach(e=>e.classList.toggle("on",e.dataset.cam===i)),Re("#threeHint").textContent=i==="walk"?Zo?"Drag to look around \xB7 use the stick to walk":"W A S D or arrow keys to walk \xB7 drag to look around":Zo?"Drag to rotate \xB7 pinch to zoom":"Drag to rotate \xB7 Right-drag to move \xB7 Scroll to zoom",Re("#stick").hidden=!(i==="walk"&&Zo)}(()=>{let i=Re("#stick"),e=i.querySelector("span"),t=null;i.addEventListener("pointerdown",r=>{i.setPointerCapture(r.pointerId),t=i.getBoundingClientRect(),n(r)});let n=r=>{if(!t)return;let o=t.width/2,a=qt(r.clientX-t.left-o,-o,o),l=qt(r.clientY-t.top-o,-o,o);e.style.transform=`translate(${a}px, ${l}px)`,Oi().setStick({f:-l/o,s:a/o})};i.addEventListener("pointermove",n);let s=()=>{t=null,e.style.transform="",br?.setStick(null)};i.addEventListener("pointerup",s),i.addEventListener("pointercancel",s)})();var pb=`url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28"><path d="M3 25l2-7L19 4a2.8 2.8 0 0 1 4 0l1 1a2.8 2.8 0 0 1 0 4L10 23z" fill="#fff" stroke="#1d2420" stroke-width="2" stroke-linejoin="round"/><path d="M16 7l5 5" stroke="#1d2420" stroke-width="2"/><path d="M3 25l2-7 5 5z" fill="#1d2420"/></svg>')}") 2 26, crosshair`;function mb(){Re("#undo").disabled=!v.hist.past.length,Re("#redo").disabled=!v.hist.future.length,document.querySelectorAll("[data-mode]").forEach(i=>{let e=i.dataset.mode===v.mode;i.classList.toggle("on",e),i.setAttribute("aria-selected",e)})}var gb=[["structure","home","Build"],["furniture","sofa","Furnish"],["outdoor","tree","Outdoor"],["templates","template","Templates"]];function xb(){Re("#toolbar").innerHTML=gb.map(i=>`<button data-p="${i[0]}" title="${i[2]}" aria-label="${i[2]}">${gt(i[1],22)}<span>${i[2]}</span></button>`).join(""),Re("#toolbar").onclick=i=>{let e=i.target.closest("[data-p]");e&&yb(e.dataset.p)}}function yb(i){let e=i==="mine"?"furniture":i;v.panelBefore3d=void 0,v.panel===e&&!v.nav.length&&(i!=="mine"||v.fTab==="mine")?v.panel=null:(v.panel=e,v.nav=[],v.fq="",v.gq="",i==="mine"?v.fTab="mine":i==="furniture"&&v.fTab==="mine"&&(v.fTab="rooms")),vs(),vt()}function vs(){let i=v.panel==="furniture"&&v.fTab==="mine"?"mine":v.panel;document.querySelectorAll("#toolbar [data-p]").forEach(e=>e.classList.toggle("on",e.dataset.p===i))}function vt(){let i=Re("#panel");if(i.hidden=!v.panel,i.classList.toggle("wide",v.wide),!v.panel)return;let e={templates:()=>Bf(v),structure:()=>tp(v,ct()),furniture:()=>Jf(v),outdoor:()=>jf(v),search:()=>Qf(v),describe:()=>zf(v.brief),create:()=>ep(v)};i.innerHTML=(e[v.panel]||e.structure)(),v.panel==="search"&&Re("#gsearch")?.focus()}function bp(){Re("#props").innerHTML=v.mode==="2d"?Hf(Yn()):"",Mp()}var vb=i=>String(i).replace(/[&<>"]/g,e=>`&#${e.charCodeAt(0)};`),Eh=(()=>{try{return localStorage.getItem("floorly:keysHidden")==="1"}catch{return!1}})();function Mp(){let i=Re("#keyBar");if(!i)return;if(Eh){i.innerHTML='<button class="kb-show" data-kb="show" title="Show keyboard shortcuts">\u2328 Shortcuts</button>',i.classList.add("min");return}i.classList.remove("min");let e=Yn();if(i.hidden=!!e&&v.mode==="2d",i.hidden)return;let t=s=>s.split(" ").map(r=>`<kbd>${r}</kbd>`).join(""),n;if(e?.kind==="furniture"){let s=rt(e.item);n=[["\u2190 \u2191 \u2192 \u2193","Nudge (Shift = more)"],["R","Rotate"],["]","Bring forward"],["[","Send backward"]],xs(s)&&n.push(["U",En(e.item,s)?"Put on top of house":"Put under house"]),n.push(["Ctrl+D","Duplicate"],["Del","Delete"],["Esc","Unselect"])}else e?n=[["Del","Delete"],["Esc","Unselect"],["Ctrl+Z","Undo"]]:v.tool==="wall"?n=[["Click","Add a corner"],["Shift","Free angle"],["Esc","Stop drawing"],["V","Select tool"]]:n=[["\u2190 \u2191 \u2192 \u2193","Move around"],["+ \u2212","Zoom"],["0","Fit to screen"],["W","Draw walls"],["T","3D view"],["1\u20134","Change floor"],["Ctrl+Z","Undo"]];i.innerHTML=`<div class="kb-head"><b>${e?.kind==="furniture"?vb(rt(e.item)?.label||"Item"):e?"Selected":v.tool==="wall"?"Drawing walls":"Shortcuts"}</b><button data-kb="hide" aria-label="Hide shortcuts" title="Hide">\xD7</button></div>`+n.map(([s,r])=>`<div class="kb-row"><span>${t(s)}</span><small>${r}</small></div>`).join("")+'<button class="kb-all" data-kb="all">All shortcuts <kbd>?</kbd></button>'}document.addEventListener("click",i=>{let e=i.target.closest?.("[data-kb]");if(!e)return;let t=e.dataset.kb;if(t==="all")return Ph();Eh=t==="hide";try{localStorage.setItem("floorly:keysHidden",Eh?"1":"0")}catch{}Mp()});function wp(){Re("#status").textContent=`${v.levels[v.li]?.name||"Floor 1"} \xB7 ${ct().rooms.length} rooms \xB7 ${Jn(ct())} m\xB2`}function Lt(){let i=v.mode==="2d",e=ct();Re("#view2d").hidden=!i,ub.hidden=i;let t=v.placing?`Click the plan to place ${xt[v.placing]?.label??"item"} \xB7 Shift keeps placing \xB7 Esc cancels`:v.tool==="wall"?Zo?"Tap to place corners \xB7 tap the last one again to finish":"Click to place wall corners \xB7 Press Esc to finish draw":v.tool==="door"?"Click on a wall to place a door":v.tool==="window"?"Click on a wall to place a window":"";if(Re("#hint").hidden=!(i&&t),Re("#hint").textContent=t,Re("#empty").hidden=!(i&&Rn(e)&&!t),i)Ct.style.cursor=v.drag?.mode==="pan"?"grabbing":v.tool==="wall"?pb:v.placing?"crosshair":v.tool==="door"||v.tool==="window"?"copy":"default",v.lotBox=Sp(),v.below=v.li>0?v.levels[v.li-1].plan:null,Re("#world").innerHTML=bh(v,e),Re("#zoomPct").textContent=Math.round(v.view.s*100)+"%",br?.hide();else{let n=Oi().show(_b());Re("#isoEmpty").hidden=n,Re("#threeCtl").hidden=!n,Re("#camSeg").hidden=!n,Re("#threeHint").hidden=!n,Re("#fullToggle").textContent=br.full?"Cut walls":"Full walls"}}function _t(){mb(),vs(),vt(),bp(),Lt(),wp(),Th(),wb()}function Sp(){let i=Tn();return i?{...i,wLabel:`${mn(v.lot.wFt)} ft`,hLabel:`${mn(v.lot.lFt)} ft`,title:`${zo(v.lot)} \xB7 ${fr(v.lot)}`}:null}var ra=null;function _b(){Xn();let i=[v.levels,v.view3d,v.roof,v.showRoof,v.lot];if(ra&&ra._k.every((t,n)=>t===i[n]))return ra;let e=v.view3d==="all"?"all":Math.min(v.view3d,v.levels.length-1);return ra={levels:v.levels,view:e,roof:v.roof,showRoof:v.showRoof,lot:Tn(),_k:i},ra}function el(i){if(i===v.li||!v.levels[i])return;Xn(),v.levels[v.li]&&(v.hists[v.levels[v.li].id]=v.hist),v.li=i;let e=v.levels[i];v.hist=v.hists[e.id]||{past:[],present:e.plan,future:[]},v.sel=null,v.chain=[],v.placing=null,v.confirmDel=null,v.mode==="3d"&&v.view3d!=="all"&&(v.view3d=i),_s(),_t(),v.mode==="2d"&&pi()}function bb(){Xn();let i="floor";if(Qc(v.levels)>=ea)return zt(`Up to ${ea} floors`,`A bungalow in Floorly can have up to ${ea} floors.`,!0);let e=v.levels.length,t=e-1,n=v.levels[t].plan;if(Rn(n))return zt(`Draw ${v.levels[t].name} first`,"The new level starts from the outline of the level below it.",!0);let s=!1;if(!bf(n)){let a=Mf(n);if(a){let l={...n,furniture:[...n.furniture,{id:ft("item"),kind:"stairsStraight",...a}]};v.levels=v.levels.map((c,h)=>h===t?{...c,plan:l}:c),t===v.li?v.hist={...v.hist,present:l}:delete v.hists[v.levels[t].id],s=!0}}let r=ur(i,"",_f(v.levels[t].plan,i));v.hists[v.levels[v.li].id]=v.hist,v.levels=Oo([...v.levels.slice(0,e),r,...v.levels.slice(e)]),v.li=-1,el(e);let o=v.levels[e].name;zt(`${o} added`,"It starts with the outline of the floor below. The roof moves to the top floor. "+(s?`Stairs were added on ${v.levels[t].name}.`:""))}function Mb(i){if(i===0||!v.levels[i])return;Xn();let e=v.levels[i].name;delete v.hists[v.levels[i].id],v.levels=Oo(v.levels.filter((n,s)=>s!==i));let t=Math.min(i-1,v.levels.length-1);v.li=-1,v.confirmDel=null,v.view3d="all",el(t),zt(`${e} deleted`)}function Th(){let i=Re("#levelBar");if(!i)return;let e=v.mode==="3d",t=(s,r)=>{let o=e?v.view3d===r:v.li===r,a=!e&&r>0&&v.li===r?v.confirmDel===s.id?`<button class="lv-del sure" data-lv="del" data-i="${r}" title="Delete ${s.name}">Delete?</button>`:`<button class="lv-del" data-lv="ask" data-i="${r}" aria-label="Delete ${s.name}">\xD7</button>`:"";return`<span class="lv-tab${o?" on":""}"><button data-lv="go" data-i="${r}">${s.name}</button>${a}</span>`},n='<div class="lv-tabs" role="tablist" aria-label="Levels">';e&&(n+=`<span class="lv-tab${v.view3d==="all"?" on":""}"><button data-lv="all">Whole house</button></span>`),n+=v.levels.map(t).join("")+"</div>",e||(n+=`<button class="lv-add" data-lv="add-floor" ${Qc(v.levels)>=ea?"disabled":""}>+ Floor</button>`),n+=`<label class="lv-roof">Roof <select id="roofSel" aria-label="Roof style">${jc.map(s=>`<option value="${s.key}"${v.roof===s.key?" selected":""}>${s.label}${s.key==="hip"||s.key==="gable"?" \u2605":""}</option>`).join("")}</select></label>`,e&&v.roof!=="none"&&v.view3d==="all"&&(n+=`<button class="lv-add" data-lv="roof-toggle" aria-pressed="${!v.showRoof}">${v.showRoof?"Hide roof":"Show roof"}</button>`),i.innerHTML=n}function wb(){let i=Re("#lotBadge");if(!i)return;if(!v.lot){i.className="lot-badge free",i.innerHTML='<span><b>No Lot Size Selected</b> \u2014 Free Design Mode</span><button data-lot="open">Choose lot size</button>';return}Xn();let e=Math.round(Jn(v.levels[0].plan)*wf),t=Math.max(0,Bo(v.lot)-e);i.className="lot-badge",i.innerHTML=`<span><b>${zo(v.lot)}</b> \xB7 ${fr(v.lot)}<small>Floor 1 built-up ${mn(e)} sq ft \xB7 Land left ${mn(t)} sq ft</small></span><button data-lot="open">Change</button>`}var Jo=null;function Ih(i){return new Promise(e=>{Jo=e;let t=Re("#lotModal");t||(t=document.createElement("div"),t.id="lotModal",t.className="lot-modal",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.setAttribute("aria-labelledby","lotTitle"),document.body.appendChild(t),t.addEventListener("click",Eb),t.addEventListener("input",Sb));let n=v.lot,s=n?n.key:i?"medium":"",r=a=>`<button class="lot-card${s===a.key?" on":""}" data-lot-pick="${a.key}"><b>${mn(a.wFt*a.lFt)} sq ft</b><span>${a.wFt}' \xD7 ${a.lFt}'</span><small>${a.label}</small></button>`,o=n&&n.key==="custom"?n:{wFt:"",lFt:""};t.dataset.required=i?"1":"",t.innerHTML=`<div class="lot-box">
      <div class="lot-head"><div><h2 id="lotTitle">${i?"Confirm your lot size":"Your bungalow land (Tanah Lot Banglo)"}</h2>
        <p>${i?"Designers need your land size to check the plan. Your design must fit inside it.":"Optional. Pick your lot so your Rumah Banglo stays inside your land. You can change it any time."}</p></div>
        <button class="lot-x" data-lot="close" aria-label="Close">\xD7</button></div>
      <h3>Malaysian banglo lots</h3><div class="lot-grid">${Fo.map(r).join("")}</div>
      <h3>Custom owner lot <span>(from your geran tanah)</span></h3>
      <div class="lot-custom${s==="custom"?" on":""}">
        <label>Width (ft)<input id="lotW" type="number" min="20" max="400" step="1" inputmode="numeric" value="${o.wFt}" placeholder="e.g. 65"></label>
        <span class="lot-x2">\xD7</span>
        <label>Length (ft)<input id="lotL" type="number" min="20" max="600" step="1" inputmode="numeric" value="${o.lFt}" placeholder="e.g. 110"></label>
        <label>or total area (sq ft)<input id="lotA" type="number" min="1000" max="200000" step="10" inputmode="numeric" placeholder="e.g. 7,150"></label>
      </div>
      <p class="lot-help">Only know the total area? Enter the width and the total area, and Floorly works out the length.</p>
      <p class="lot-err" id="lotErr" role="alert" hidden></p>
      <div class="lot-foot">${i?'<button class="btn-pill" data-lot="close">Cancel</button>':'<button class="btn-pill" data-lot="skip">Skip \u2014 design freely</button>'}<button class="btn-primary lot-use" data-lot="use">Use this lot</button></div>
    </div>`,t.dataset.sel=s,t.hidden=!1,(t.querySelector(".lot-card.on")||t.querySelector(".lot-card")).focus()})}function aa(i){let e=Re("#lotModal");e&&(e.hidden=!0);let t=Jo;Jo=null,t&&t(i)}function Sb(i){let e=Re("#lotModal");if(["lotW","lotL","lotA"].includes(i.target.id)){e.dataset.sel="custom",e.querySelectorAll(".lot-card").forEach(s=>s.classList.remove("on")),e.querySelector(".lot-custom").classList.add("on");let t=+Re("#lotW").value,n=+Re("#lotA").value;i.target.id==="lotA"&&t>0&&n>0&&(Re("#lotL").value=Math.round(n/t))}}function Yo(i){let e=Re("#lotErr");e.textContent=i,e.hidden=!i}function Eb(i){let e=Re("#lotModal");if(i.target===e)return aa(null);let t=i.target.closest("[data-lot-pick]");if(t){e.dataset.sel=t.dataset.lotPick,e.querySelectorAll(".lot-card").forEach(s=>s.classList.toggle("on",s===t)),e.querySelector(".lot-custom").classList.remove("on"),Yo("");return}let n=i.target.closest("[data-lot]")?.dataset.lot;if(n){if(n==="close")return aa(null);if(n==="skip")return v.lot=null,v.lotDecided=!0,v.freeDesign=!0,_s(),_t(),zt("Free Design Mode","No lot boundary. You can choose your lot size any time."),aa(null);if(n==="use"){let s;if(e.dataset.sel==="custom"){let o=Math.round(+Re("#lotW").value),a=Math.round(+Re("#lotL").value);if(!(o>=20&&o<=400)||!(a>=20&&a<=600))return Yo("Enter a width of 20\u2013400 ft and a length of 20\u2013600 ft (or the width and total area).");s={key:"custom",label:"Custom owner lot",wFt:o,lFt:a}}else{let o=Fo.find(a=>a.key===e.dataset.sel);if(!o)return Yo("Choose one of the lot sizes, or enter your own.");s={key:o.key,label:o.label,wFt:o.wFt,lFt:o.lFt}}let r=Tb(s);return r!==!0?Yo(r):aa(s)}}}function Tb(i){Xn();let e=th(i),t=null;for(let n of v.levels){let s=pr(n.plan,rt);s&&(t=t?{minX:Math.min(t.minX,s.minX),minY:Math.min(t.minY,s.minY),maxX:Math.max(t.maxX,s.maxX),maxY:Math.max(t.maxY,s.maxY)}:s)}if(t){let n=t.maxX-t.minX,s=t.maxY-t.minY;if(n>e.w||s>e.h)return`Your design is about ${mn(n/gs)}' \xD7 ${mn(s/gs)}', bigger than this ${i.wFt}' \xD7 ${i.lFt}' lot. Pick a bigger lot or make the design smaller.`;if(!ta(t,e)){let r=it(e.x+(e.w-n)/2-t.minX),o=it(e.y+(e.h-s)/2-t.minY);v.levels=v.levels.map(a=>({...a,plan:eh(a.plan,r,o)})),v.hists={},v.hist={past:[],present:v.levels[v.li].plan,future:[]},zt("Design moved onto your lot","Everything was moved together so it sits inside the boundary.")}}return!v.lot&&na(v.levels)&&(v.freeDesign=!0),v.lot=i,v.lotDecided=!0,_s(),_t(),pi(),!0}var Ni=null;async function Ab(i,e){Ni||(Ni=document.createElementNS("http://www.w3.org/2000/svg","svg"),Ni.setAttribute("aria-hidden","true"),Ni.style.cssText="position:fixed;left:-6000px;top:0;width:1000px;height:800px;pointer-events:none",Ni.innerHTML=Ct.querySelector("defs").outerHTML+'<g class="shot"></g>',document.body.appendChild(Ni)),Xn();let t=1e3,n=t/e.w,s={...v,view:{x:e.x,y:e.y,s:n},size:{w:t,h:e.h*n},tool:"select",sel:null,chain:[],hover:null,placing:null,ghost:null,bg:null,noGrid:!0,flatFloors:!0,noHandles:!0,lotBox:Sp(),below:i>0?v.levels[i-1].plan:null};return Ni.querySelector(".shot").innerHTML=bh(s,v.levels[i].plan),sp(Ni,{viewBox:{x:0,y:0,w:t,h:e.h*n},width:t,background:"#ffffff",type:"image/jpeg"})}window.FloorlyAPI={info(){Xn();let i=v.levels,e=!v.lot||v.levels.every(t=>ta(pr(t.plan,rt),Tn()));return{name:v.name,levels:v.levels.map(t=>({name:t.name,kind:t.kind,rooms:t.plan.rooms.length,m2:Jn(t.plan),walls:t.plan.walls.length})),floors:i.length,roof:v.roof,m2:Math.round(i.reduce((t,n)=>t+Jn(n.plan),0)*10)/10,lot:v.lot?{...v.lot,sqft:Bo(v.lot),size:fr(v.lot),name:zo(v.lot)}:null,freeDesign:!!v.freeDesign,fits:e,empty:!na(v.levels),id:Ah}},requireLot(){return Ih(!0)},async pictures(){Xn();let i=Tn(),e=null;for(let r of v.levels){let o=pr(r.plan,rt);o&&(e=e?{minX:Math.min(e.minX,o.minX),minY:Math.min(e.minY,o.minY),maxX:Math.max(e.maxX,o.maxX),maxY:Math.max(e.maxY,o.maxY)}:o)}if(i&&(e=e?{minX:Math.min(e.minX,i.x),minY:Math.min(e.minY,i.y),maxX:Math.max(e.maxX,i.x+i.w),maxY:Math.max(e.maxY,i.y+i.h)}:{minX:i.x,minY:i.y,maxX:i.x+i.w,maxY:i.y+i.h}),!e)return[];let t=Math.max(e.maxX-e.minX,e.maxY-e.minY)*.08+80,n={x:e.minX-t,y:e.minY-t,w:e.maxX-e.minX+t*2,h:e.maxY-e.minY+t*2},s=[];for(let r=0;r<v.levels.length;r++)if(!Rn(v.levels[r].plan))try{s.push({label:v.levels[r].name,image:await Ab(r,n)})}catch(o){console.warn("picture failed",o)}try{let r=Oi().exterior({levels:v.levels,view:"all",roof:v.roof,showRoof:!0,lot:i},1e3,680);r&&s.push({label:"3D exterior",image:r})}catch(r){console.warn("3D picture failed",r)}return v.mode==="3d"&&Lt(),s}};Re("#panel").addEventListener("click",i=>{let e=i.target.closest("[data-action]");if(!e)return;let t=e.dataset.action,n=e.dataset;if(t==="template")sb(Er.find(s=>s.id===n.id));else if(t==="cat")v.tplCat=n.cat,vt();else if(t==="tool")qo(n.tool);else if(t==="tool-wall")qo("wall");else if(t==="shape")rb(Xo[+n.i]);else if(t==="room-type")ab(n.type);else if(t==="open-describe")v.panel="describe",vs(),vt();else if(t==="close-describe")v.panel="structure",vs(),vt();else if(t==="close-panel")v.panel=null,v.nav=[],vs(),vt();else if(t==="expand")v.wide=!v.wide,vt();else if(t==="ftab")v.fTab=n.tab,vt();else if(t==="nav-back")v.nav.pop(),v.fq="",vt();else if(t==="nav-top")v.nav=[],v.fq="",vt();else if(t==="nav-rooms"||t==="nav-forms"||t==="nav-doors"||t==="nav-windows")v.nav.push({t:t.slice(4)}),v.fq="",vt();else if(t==="open-cat")v.nav.push({t:"cat",key:n.key}),v.fq="",vt();else if(t==="open-room"){let s=Ps.find(r=>r.key===n.key);v.nav.push(s.cat?{t:"cat",key:s.cat}:{t:"room",key:n.key}),v.fq="",vt()}else if(t==="place")hb(n.kind);else if(t==="opening")v.openW={...v.openW,[n.type]:+n.w},qo(n.type);else if(t==="create-item")v.panel="create",jo(),vt();else if(t==="create-back")v.panel="furniture",v.fTab="mine",v.nav=[],vt(),vs();else if(t==="draft-tone")v.draft.tone=n.tone,jo(),vt();else if(t==="save-item"){let s=v.draft;Kh({label:s.label.trim()||"My item",w:s.w,d:s.d,h:s.h,shape:s.shape,tone:s.tone}),v.panel="furniture",v.fTab="mine",v.nav=[],vt(),vs(),zt("Saved to My Items")}else if(t==="del-mine")Jh(n.kind),vt();else if(t==="bg-remove")v.bg=null,vt(),Lt();else if(t==="pick-room")v.sel=n.id,v.tool="select",v.mode="2d",_t();else if(t==="type")v.brief=Cs(n.type),vt();else if(t==="count"){let s=(v.brief.items[n.kind]??0)+ +n.d;v.brief={...v.brief,items:{...v.brief.items,[n.kind]:Math.max(0,s)}},vt()}else t==="brief-floor"?(v.brief={...v.brief,floor:n.floor},vt()):t==="build"&&lb()});Re("#panel").addEventListener("input",i=>{let e=i.target;if(e.id==="tplSearch")v.tplQ=e.value,Re("#tplList").innerHTML=ah(v.tplQ,v.tplCat);else if(e.dataset.field==="name")v.brief={...v.brief,name:e.value};else if(e.id==="fsearch")v.fq=e.value,Re("#fgrid").innerHTML=mh(v);else if(e.id==="gsearch")v.gq=e.value,Re("#sgrid").innerHTML=yh(v.gq);else if(e.dataset.draft){let t=e.dataset.draft;v.draft[t]=["w","d","h"].includes(t)?qt(+e.value||5,5,1e3):e.value,jo(),t!=="label"&&(Re("#draftPv").innerHTML=`<span class="gpic">${Ep()}</span>`)}else e.dataset.bg&&v.bg&&(v.bg[e.dataset.bg]=+e.value,e.dataset.bg==="w"&&(v.bg.h=v.bg.w*v.bg.ratio),Lt())});Re("#panel").addEventListener("change",i=>{let e=i.target,t=e.dataset.field;if(t==="width"||t==="length"){let n=parseFloat(e.value);Number.isNaN(n)||(v.brief={...v.brief,[t]:qt(Math.round(n*10)*10,As,Rs)}),vt()}else if(t==="door"||t==="window")v.brief={...v.brief,[t]:e.checked};else if(e.dataset.draft==="shape")v.draft.shape=e.value,jo(),Re("#draftPv").innerHTML=`<span class="gpic">${Ep()}</span>`;else if(e.id==="bgFile"&&e.files[0]){let n=new FileReader;n.onload=()=>{let s=new Image;s.onload=()=>{v.bg={src:n.result,w:1e3,h:1e3*s.height/s.width,ratio:s.height/s.width,opacity:.5},vt(),Lt(),zt("Image added","Use it to trace your plan, then remove it.")},s.src=n.result},n.readAsDataURL(e.files[0])}});Re("#props").addEventListener("click",i=>{let e=i.target.closest("[data-action]");if(!e)return;let t=Yn();if(!t)return;let n=e.dataset.action;n==="deselect"?_r(null):n==="delete"?fp():n==="duplicate"?pp():n==="rotate"?fi("furniture",t.item.id,{rot:(t.item.rot+90)%360}):n==="layer-up"?Ko(1):n==="layer-down"?Ko(-1):n==="layer-under"?mp():n==="flip"?fi("openings",t.item.id,{rot:(t.item.rot+180)%360}):n==="room-floor"?fi("rooms",t.item.id,{floor:e.dataset.floor}):n==="tone"&&fi("furniture",t.item.id,{tone:e.dataset.tone})});Re("#props").addEventListener("focusin",i=>{i.target.dataset.prop==="name"&&hp()});Re("#props").addEventListener("input",i=>{let e=Yn();e?.kind==="room"&&i.target.dataset.prop==="name"&&vr({...ct(),rooms:ct().rooms.map(t=>t.id===e.item.id?{...t,name:i.target.value}:t)})});Re("#props").addEventListener("focusout",i=>{i.target.dataset.prop==="name"&&dp()});Re("#props").addEventListener("change",i=>{let e=Yn(),t=i.target.dataset.prop;if(e?.kind==="furniture"&&(t==="fw"||t==="fd")){let n=parseFloat(i.target.value);Number.isNaN(n)||fi("furniture",e.item.id,{[t==="fw"?"w":"d"]:qt(Math.round(n),5,3e3)})}if(e?.kind==="opening"&&i.target.dataset.prop==="width"){let n=parseFloat(i.target.value);Number.isNaN(n)||fi("openings",e.item.id,{w:qt(Math.round(n*10)*10,40,400)})}});function jo(){let i=v.draft;xt._draft={kind:"_draft",label:i.label,w:i.w,d:i.d,h:i.h,shape:i.shape,tone:i.tone,place:"free"}}var Ep=()=>{let i=v.draft,e=Math.max(i.w+40,(i.d+40)*1.33),t=e*.75;return`<svg viewBox="${-e/2} ${-t/2} ${e} ${t}" class="pv">${ys(xt._draft,!1)}</svg>`};Re("#levelBar").addEventListener("click",i=>{let e=i.target.closest("[data-lv]");if(!e)return;let t=e.dataset.lv,n=+e.dataset.i;t==="go"?v.mode==="3d"?(v.view3d=n,_t()):el(n):t==="all"?(v.view3d="all",_t()):t==="add-floor"?bb("floor"):t==="ask"?(v.confirmDel=v.levels[n].id,Th(),setTimeout(()=>{v.confirmDel&&(v.confirmDel=null,Th())},4e3)):t==="del"?Mb(n):t==="roof-toggle"&&(v.showRoof=!v.showRoof,_t())});Re("#levelBar").addEventListener("change",i=>{i.target.id==="roofSel"&&(v.roof=i.target.value,v.showRoof=!0,_s(),_t())});Re("#lotBadge").addEventListener("click",i=>{i.target.closest("[data-lot=open]")&&Ih(!1)});addEventListener("keydown",i=>{i.key==="Escape"&&Jo&&!Re("#lotModal").hidden&&aa(null)});Re("#undo").onclick=up;Re("#redo").onclick=wh;Re("#newBtn").onclick=ob;function Tp(i){i!==v.mode&&(i==="3d"?(v.panelBefore3d=v.panel,v.panel=null,v.tool="select",v.chain=[],v.placing=null,v.view3d="all"):v.panelBefore3d!==void 0&&(v.panel=v.panelBefore3d,v.panelBefore3d=void 0),v.mode=i,_t())}document.querySelectorAll("[data-mode]").forEach(i=>i.onclick=()=>Tp(i.dataset.mode));Re("#keysBtn").onclick=Ph;Re("#zoomIn").onclick=()=>la(1.25);Re("#zoomOut").onclick=()=>la(1/1.25);Re("#zoomFit").onclick=pi;Re("#fullToggle").onclick=()=>{Oi().setFull(!br.full),Lt()};Re("#threeFit").onclick=()=>Oi().fit();Re("#threeShot").onclick=()=>{let i=document.createElement("a");i.href=Oi().snapshot(),i.download=(v.name||"floor-plan")+".png",i.click()};document.querySelectorAll("[data-cam]").forEach(i=>i.onclick=()=>fb(i.dataset.cam));Re("#projectName").addEventListener("input",i=>{v.name=i.target.value,_s()});addEventListener("keydown",i=>{if(i.target.closest?.("input, textarea, [contenteditable=true]"))return;let e=i.metaKey||i.ctrlKey,t=i.key.toLowerCase();if(e&&t==="z")return i.preventDefault(),i.shiftKey?wh():up();if(e&&t==="y")return i.preventDefault(),wh();if(e&&t==="d")return i.preventDefault(),pp();if(e)return;let n=Re("#keysModal");if(n&&!n.hidden){(i.key==="Escape"||i.key==="?")&&(n.hidden=!0);return}if(i.key==="?")return Ph();if(/^[1-4]$/.test(i.key)&&v.levels[+i.key-1]){v.mode==="3d"?(v.view3d=+i.key-1,_t()):el(+i.key-1);return}if(i.key==="Delete"||i.key==="Backspace")return fp();if(i.key==="Escape"&&v.tool==="wall"&&v.chain.length)return v.chain=[],Lt();if(i.key==="Escape")return v.placing=null,v.ghost=null,v.tool="select",v.sel=null,v.chain=[],v.hover=null,_t();if(t==="t")return Tp(v.mode==="2d"?"3d":"2d");if(v.mode==="3d")return;let s={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};if(s[i.key]){i.preventDefault();let a=i.shiftKey?50:5,[l,c]=s[i.key];return nb(l*a,c*a)}if(i.key==="+"||i.key==="=")return la(1.25);if(i.key==="-"||i.key==="_")return la(1/1.25);if(i.key==="0")return pi();let r=Yn();if(r?.kind==="furniture"){if(t==="r")return fi("furniture",r.item.id,{rot:(r.item.rot+90)%360});if(i.key==="]"||i.key==="}")return Ko(i.shiftKey||i.key==="}"?1/0:1);if(i.key==="["||i.key==="{")return Ko(i.shiftKey||i.key==="{"?-1/0:-1);if(t==="u")return mp()}let o={v:"select",w:"wall",d:"door",n:"window"};o[t]&&qo(o[t])});function op(i){return i.furniture.some(e=>e.kind==="roofGable"||e.kind==="roofFlat")?{...i,furniture:i.furniture.filter(e=>e.kind!=="roofGable"&&e.kind!=="roofFlat")}:i}function Rb(){let i=Er.find(e=>e.id===new URLSearchParams(location.search).get("t"));if(i){v.hist.present=dl(i.plan),v.levels=[ur("floor","Floor 1",v.hist.present)],v.name=i.name,v.panel="structure";return}try{let e=JSON.parse(localStorage.getItem(Ah)||"null");if(e&&Array.isArray(e.levels)&&e.levels.length)v.levels=Oo(e.levels.filter(t=>t.kind!=="rooftop").map(t=>({id:t.id||ft("lvl"),kind:"floor",name:t.name,plan:op(ul(t.plan)||Kn())}))),v.li=qt(e.li|0,0,v.levels.length-1),v.hist.present=v.levels[v.li].plan,e.name&&(v.name=e.name),v.lot=e.lot&&e.lot.wFt>0&&e.lot.lFt>0?e.lot:null,v.lotDecided=!!e.lotDecided,v.freeDesign=!!e.freeDesign,jc.some(t=>t.key===e.roof)&&(v.roof=e.roof),na(v.levels)&&(v.panel="structure");else{let t=ul(e?.plan);t&&(v.hist.present=op(t),v.levels=[ur("floor","Floor 1",v.hist.present)],e.name&&(v.name=e.name),Rn(t)||(v.panel="structure"))}}catch{}}Rb();{let i=new URLSearchParams(location.search).get("start");i==="templates"?v.panel="templates":i==="furnish"?v.panel="furniture":i==="build"&&(v.panel="structure",Rn(ct())&&(v.tool="wall",Lh()&&(v.panel=null))),i&&history.replaceState(null,"",location.pathname)}Re("#projectName").value=v.name;v.size={w:Ct.clientWidth||800,h:Ct.clientHeight||600};xb();_t();pi();v.lotDecided||setTimeout(()=>Ih(!1),300);})();
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
