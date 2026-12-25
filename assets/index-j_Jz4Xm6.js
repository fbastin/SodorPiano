const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/notation-Dce3IWfb.js","assets/audio-ByeD5Fsp.js"])))=>i.map(i=>d[i]);
import{P as te,S as ut}from"./audio-ByeD5Fsp.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))s(n);new MutationObserver(n=>{for(const o of n)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&s(r)}).observe(document,{childList:!0,subtree:!0});function e(n){const o={};return n.integrity&&(o.integrity=n.integrity),n.referrerPolicy&&(o.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?o.credentials="include":n.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function s(n){if(n.ep)return;n.ep=!0;const o=e(n);fetch(n.href,o)}})();const ee="modulepreload",se=function(i){return"/SodorPiano/"+i},ft={},ne=function(t,e,s){let n=Promise.resolve();if(e&&e.length>0){let r=function(c){return Promise.all(c.map(l=>Promise.resolve(l).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};document.getElementsByTagName("link");const a=document.querySelector("meta[property=csp-nonce]"),p=(a==null?void 0:a.nonce)||(a==null?void 0:a.getAttribute("nonce"));n=r(e.map(c=>{if(c=se(c),c in ft)return;ft[c]=!0;const l=c.endsWith(".css"),h=l?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${c}"]${h}`))return;const d=document.createElement("link");if(d.rel=l?"stylesheet":ee,l||(d.as="script"),d.crossOrigin="",d.href=c,p&&d.setAttribute("nonce",p),document.head.appendChild(d),l)return new Promise((u,f)=>{d.addEventListener("load",u),d.addEventListener("error",()=>f(new Error(`Unable to preload CSS for ${c}`)))})}))}function o(r){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=r,window.dispatchEvent(a),!a.defaultPrevented)throw r}return n.then(r=>{for(const a of r||[])a.status==="rejected"&&o(a.reason);return t().catch(o)})},Ft=()=>({length:0,notes:[],tempos:[],dynamics:[],hairpins:[],pedals:[]}),Ut=()=>({forward:!1,backward:0,voltas:[],markers:[],jump:null,sectionEnd:!1}),oe=80/127,ie=120,Vt=2e4,C=1e-6,mt={pppppp:1,ppppp:5,pppp:10,ppp:16,pp:33,p:49,mp:64,mf:80,f:96,ff:112,fff:126,ffff:127,fffff:127,ffffff:127},gt={sf:[112,void 0],sfz:[112,void 0],sffz:[126,void 0],fz:[112,void 0],rf:[112,void 0],rfz:[112,void 0],fp:[96,49],sfp:[112,49],sfpp:[112,33],pf:[49,96]};function jt(i,t,e){const s=i.toLowerCase();if(s in mt)return{offset:t,velocity:(e??mt[s])/127};if(s in gt){const[n,o]=gt[s];return{offset:t,velocity:(e??n)/127,momentary:!0,after:o===void 0?void 0:o/127}}return null}function re(i){const t=[];let e=0;return i.forEach((s,n)=>{(s.sectionEnd||n===i.length-1)&&(t.push(...ae(i,e,n+1)),e=n+1)}),t.slice(0,Vt)}function ae(i,t,e){const s=[],n=le(i,t,e),o=n.map((y,g)=>de(n,g)),r=pe(n),a=new Map,p=new Set,c=ce(i,t,e);let l=[{start:t,pass:1,done:!1}];const h=()=>l[l.length-1];let d=t;const u=new Map;r.forEach((y,g)=>{y&&!u.has(y)&&i[t+g].backward>0&&u.set(y,c.get(t+g).start)});const f=r.map(y=>u.has(y)?u.get(y):void 0),b=y=>{const g=f[y-t];if(g===void 0)return h().pass;const m=g??d;for(let v=l.length-1;v>=0;v--)if(l[v].start===m)return l[v].pass;return h().pass};let x=null;const w=y=>{const g=[];for(let m=t;m<e;m++)i[m].markers.includes(y)&&g.push(m);return g},S=y=>i.slice(y,e).some(g=>g.backward>0),M=(y,g)=>n[y-t].every(m=>m.includes(g)),T=y=>{let g=0;for(let v=y;v<e&&(v===y||!i[v].forward);v++){const A=i[v].backward;A>0&&(g+=Math.max(0,A-1-(a.get(v)??0)))}const m=h().pass;for(let v=m+1;v<=m+g;v++)if(M(y,v))return!0;return!1};for(let y=t;y<e&&s.length<Vt;){const g=i[y],m=!x||x.playRepeats||y>x.from,A=!m||x&&!x.playRepeats&&r[y-t]>0&&r[y-t]===r[x.from-t]?o[y-t]:b(y);if(m&&g.forward&&h().start!==y&&M(y,A)){for(;l.length>1&&h().done;)l.pop();l.push({start:y,pass:1,done:!1})}if(!M(y,A)){if(!m||S(y)){y++;continue}let L=y+1;for(;L<e&&!(n[L-t].length&&M(L,A));)L++;y=L;continue}if(s.push(y),x&&x.until===y&&!(m&&T(y))){if(x.coda===null)break;y=x.coda,x=null,d=y,l=[{start:y,pass:1,done:!1}];continue}const N=g.jump;if(N&&!p.has(y)&&!(m&&T(y))){p.add(y);const L=w(N.to),$=N.to==="start"?t:L.filter(B=>B<=y).pop()??L[0]??null;if($!==null){const B=N.until==="end"?[]:w(N.until),q=B.find(R=>R>=$)??B[0]??null,ht=N.continueAt?w(N.continueAt):[];if(x={from:y,until:q,coda:q===null?null:ht.find(R=>R>y)??ht[0]??null,playRepeats:N.playRepeats},N.playRepeats&&a.clear(),y=$,d=N.playRepeats?t:$,l=[{start:d,pass:1,done:!1}],N.playRepeats){let R=$;for(;R>t&&!i[R].forward;)R--;i[R].forward&&l.push({start:R,pass:1,done:!1})}continue}}if(m&&g.backward>0){const L=c.get(y),$=L.start??d;let B=l.map(q=>q.start).lastIndexOf($);if(B<0&&(l.push({start:$,pass:1,done:!1}),B=l.length-1),l=l.slice(0,B+1),(a.get(y)??0)<g.backward-1){if(a.set(y,(a.get(y)??0)+1),h().pass++,h().done=!1,L.nested)for(let q=$+1;q<y;q++)a.delete(q);y=$;continue}h().done=!0}y++}return s}function ce(i,t,e){const s=new Map,n=[];let o=null;for(let r=t;r<e;r++)if(i[r].forward&&(n.push(r),o=r),i[r].backward>0){const a=n.pop();s.set(r,a!==void 0?{start:a,nested:!0}:{start:o,nested:!1})}return s}function le(i,t,e){const s=Array.from({length:e-t},()=>[]);for(let n=t;n<e;n++)for(const o of i[n].voltas){let r=Math.min(e,n+Math.max(1,o.length));if(o.open&&!i[n].forward){for(let a=n;a<e&&!(a>n&&(i[a].voltas.length||i[a].forward));a++)if(i[a].backward>0){r=Math.max(r,a+1);break}}for(let a=n;a<r;a++)s[a-t].push(o.endings)}return s}function pe(i){let t=0;return i.map((e,s)=>e.length?s>0&&i[s-1].length?t:++t:0)}function de(i,t){if(!i[t].length)return 0;let e=t,s=t;for(;e>0&&i[e-1].length;)e--;for(;s<i.length-1&&i[s+1].length;)s++;return Math.max(...i.slice(e,s+1).flat(2))}function Ht(i,t,e,s=t.map((n,o)=>o)){const n=re(e),o=Math.max(0,...t.map(w=>w.length)),r=[];for(let w=0;w<o;w++)r.push(Math.max(0,...t.map(S=>{var M;return((M=S[w])==null?void 0:M.length)??0})));const a=[];let p=0;for(const w of n)a.push(p),p+=r[w];const c=[],l=new Map,h=new Map,d=new Map;t.forEach((w,S)=>{const M=s[S];l.has(M)||(l.set(M,[]),h.set(M,[]),d.set(M,[])),n.forEach((T,y)=>{const g=w[T];if(!g)return;const m=a[y];for(const v of g.tempos)c.push({...v,offset:m+v.offset});for(const v of g.dynamics)l.get(M).push({...v,offset:m+v.offset});for(const v of g.hairpins)h.get(M).push({...v,offset:m+v.offset});for(const v of g.pedals)d.get(M).push({...v,offset:m+v.offset})})});const u=ge(c),f=new Map([...d].map(([w,S])=>[w,me(S,p)])),b=new Map;t.forEach((w,S)=>{const M=s[S];b.has(M)||b.set(M,[]),n.forEach((T,y)=>{var g;for(const m of((g=w[T])==null?void 0:g.notes)??[])b.get(M).push({...m,start:a[y]+m.offset})})});const x=[];for(const[w,S]of b){const M=fe(l.get(w),h.get(w),p),T=f.get(w),y=new Map,g=[];for(const m of[...S].sort((v,A)=>v.start-A.start)){const v=m.start+m.duration*(m.held??1),A=m.tieStop?y.get(m.keyIndex):void 0;if(A&&A.start<=m.start+C)A.release=Math.max(A.release,v);else{const D=Math.max(.05,Math.min(1,m.velocity??M(m.start)*(m.accent??1))),N={keyIndex:m.keyIndex,start:m.start,release:v,velocity:D,letter:m.letter,alter:m.alter};g.push(N),y.set(m.keyIndex,N)}}for(const m of g){const v=u(m.start);x.push({keyIndex:m.keyIndex,time:v,duration:u(T(m.release))-v,hold:u(m.release)-v,velocity:m.velocity,letter:m.letter,alter:m.alter})}}return{id:`imported-${Date.now()}`,title:i,thumbnail:"🎼",notes:x.sort((w,S)=>w.time-S.time),measures:a.map(u),measureOrder:n}}function he(i,t){let e=oe,s;for(const n of i){if(n.offset>t+C)break;n.momentary?n.after!==void 0&&(e=n.after):e=n.velocity,s=n.momentary&&Math.abs(n.offset-t)<C?n.velocity:void 0}return{level:e,hit:s}}const et=[16,33,49,64,80,96,112,126].map(i=>i/127);function ue(i,t){const e=.003937007874015748;return t>0?et.find(s=>s>i+e)??1:[...et].reverse().find(s=>s<i-e)??et[0]}function fe(i,t,e){const s=[...i].sort((l,h)=>l.offset-h.offset),n=s.filter(l=>!l.momentary||l.after!==void 0),o=[],r=l=>{const{level:h,hit:d}=he(s,l);if(d!==void 0)return d;const u=o.find(f=>l>=f.start-C&&l<f.end-C);return u?u.from+(u.to-u.from)*(l-u.start)/(u.end-u.start):h},a=[];let p=null;const c=[...t].sort((l,h)=>l.offset-h.offset||+(l.kind!=="end")-+(h.kind!=="end"));for(const l of c)p&&l.offset>p.start+C&&a.push({...p,end:l.offset}),l.kind==="end"?p=null:(!p||l.offset>p.start+C)&&(p={kind:l.kind,start:l.offset});p&&e>p.start+C&&a.push({...p,end:e});for(const l of a){const h=r(l.start),d=n.find(w=>w.offset>l.start+C&&w.offset<l.end-C),u=d?d.offset:l.end,f=n.find(w=>Math.abs(w.offset-u)<C),b=l.kind==="cresc"?1:-1,x=f&&Math.sign(f.velocity-h)===b?f.velocity:ue(h,b);o.push({start:l.start,end:u,from:h,to:x}),f||(s.push({offset:u,velocity:x}),s.sort((w,S)=>w.offset-S.offset))}return r}function me(i,t){const e=[];let s=null;for(const n of[...i].sort((o,r)=>o.offset-r.offset||Number(o.down)-Number(r.down)))n.down&&s===null&&(s=n.offset),!n.down&&s!==null&&(e.push([s,n.offset]),s=null);return s!==null&&e.push([s,t]),n=>{const o=e.find(([r,a])=>n>r+C&&n<a);return o?o[1]:n}}function ge(i){var s;const t=i.filter(n=>n.bpm>0).sort((n,o)=>n.offset-o.offset),e=[{beat:0,seconds:0,secondsPerBeat:60/(((s=t[0])==null?void 0:s.bpm)??ie)}];for(const n of t){const o=e[e.length-1],r=o.seconds+(n.offset-o.beat)*o.secondsPerBeat;e.push({beat:n.offset,seconds:r,secondsPerBeat:60/n.bpm})}return n=>{let o=e[0];for(const r of e){if(r.beat>n)break;o=r}return o.seconds+(n-o.beat)*o.secondsPerBeat}}const bt={C:0,D:2,E:4,F:5,G:7,A:9,B:11},be=.125,yt={staccatissimo:.33,spiccato:.33,staccato:.5,"detached-legato":.67,"strong-accent":.67,tenuto:1},vt={accent:1.5,"strong-accent":1.2},Gt=(i,t)=>{var e;return((e=i.querySelector(t))==null?void 0:e.textContent)??void 0},F=(i,t,e)=>{const s=parseFloat(Gt(i,t)??"");return Number.isFinite(s)?s:e},zt=i=>{var r,a;const e=new DOMParser().parseFromString(i,"text/xml");if(e.querySelector("parsererror"))throw new Error("The file is not valid XML");if(!e.querySelector("score-partwise"))throw new Error(e.querySelector("score-timewise")?"Timewise MusicXML is not supported; export the score as partwise MusicXML":"Not a MusicXML score");const s=((r=e.querySelector("work-title"))==null?void 0:r.textContent)||((a=e.querySelector("movement-title"))==null?void 0:a.textContent)||"Imported Melody",n=Array.from(e.querySelectorAll("part")),o=p=>Array.from(p.children).filter(c=>c.tagName==="measure");return Ht(s,n.map(p=>ye(o(p))),n.length?we(o(n[0])):[])};function ye(i){let t=1;return i.map(e=>{const s=Ft();let n=0,o=0,r=0,a={};const p=(l,h,d)=>{if(!l)return;const u=h/t,f=parseFloat(l.getAttribute("tempo")??"");f>0&&s.tempos.push({offset:u,bpm:f});const b=parseFloat(l.getAttribute("dynamics")??"");b>=0&&!d.dynamic&&s.dynamics.push({offset:u,velocity:Math.min(1,b*.9/127)});const x=l.getAttribute("damper-pedal");x&&!d.pedal&&s.pedals.push({offset:u,down:x!=="no"})},c=(l,h)=>{const d=h/t,u=l.querySelector(":scope > sound"),f=parseFloat((u==null?void 0:u.getAttribute("dynamics"))??"");let b=!1;for(const w of Array.from(l.querySelectorAll("direction-type > dynamics > *"))){const S=jt(w.tagName,d,f>=0?Math.min(127,f*.9):void 0);S&&(s.dynamics.push(S),b=!0)}for(const w of Array.from(l.querySelectorAll("direction-type > wedge"))){const S=w.getAttribute("type");S==="crescendo"&&s.hairpins.push({offset:d,kind:"cresc"}),S==="diminuendo"&&s.hairpins.push({offset:d,kind:"dim"}),S==="stop"&&s.hairpins.push({offset:d,kind:"end"})}let x=!1;for(const w of Array.from(l.querySelectorAll("direction-type > pedal"))){const S=w.getAttribute("type");(S==="stop"||S==="change")&&s.pedals.push({offset:d,down:!1}),(S==="start"||S==="change"||S==="resume")&&s.pedals.push({offset:d,down:!0}),S==="discontinue"&&s.pedals.push({offset:d,down:!1}),x=!0}p(u,h,{dynamic:b,pedal:x})};for(const l of Array.from(e.children))switch(l.tagName){case"attributes":t=F(l,"divisions",t);break;case"direction":c(l,n+F(l,":scope > offset",0));break;case"sound":p(l,n,{dynamic:!1,pedal:!1});break;case"forward":n+=F(l,"duration",0),o=Math.max(o,n);break;case"backup":n-=F(l,"duration",0);break;case"note":{if(l.querySelector("cue"))break;const h=l.querySelector("grace")!==null,d=l.querySelector("chord")!==null,u=h?0:F(l,":scope > duration",0),f=d?r:n,b=Gt(l,"pitch > step");if(l.querySelector("rest")===null&&b&&b in bt){const x=F(l,"pitch > octave",4),w=Math.round(F(l,"pitch > alter",0)),S=x*12+bt[b]+w-9;S>=0&&S<88&&s.notes.push({keyIndex:S,offset:f/t,duration:h?be:u/t,tieStop:l.querySelector('tie[type="stop"]')!==null,letter:"CDEFGAB".indexOf(b),alter:w,...ve(l),...d?{...a,...wt(l)}:a=wt(l)})}!d&&!h&&(r=n,n+=u,o=Math.max(o,n));break}}return s.length=o/t,s})}function ve(i){const t=parseFloat(i.getAttribute("dynamics")??"");return t>=0?{velocity:Math.min(1,t*.9/127)}:{}}function wt(i){const t={},e=Array.from(i.querySelectorAll("notations > articulations > *")),s=e.some(n=>n.tagName==="tenuto");for(const n of e)n.tagName in yt&&!(s&&n.tagName==="strong-accent")&&(t.held=Math.min(t.held??1,yt[n.tagName])),n.tagName in vt&&(t.accent=Math.max(t.accent??1,vt[n.tagName]));return t}function we(i){const t=i.map(()=>Ut());let e=null;const s=(r,a)=>{e&&(t[e.start].voltas.push({endings:e.endings,length:r-e.start+1,open:a}),e=null)};i.forEach((r,a)=>{const p=t[a];for(const c of Array.from(r.querySelectorAll(":scope > barline"))){const l=c.querySelector("repeat");(l==null?void 0:l.getAttribute("direction"))==="forward"&&(p.forward=!0),(l==null?void 0:l.getAttribute("direction"))==="backward"&&(p.backward=parseInt(l.getAttribute("times")??"",10)||2);const h=c.querySelector("ending");if(!h)continue;const d=h.getAttribute("type");d==="start"?(s(a-1,!1),e={start:a,endings:(h.getAttribute("number")??"1").split(/[\s,]+/).map(u=>parseInt(u,10)).filter(u=>u>0)}):s(a,d==="discontinue")}for(const c of Array.from(r.querySelectorAll("sound"))){const l=c.getAttribute("segno"),h=c.getAttribute("coda"),d=c.getAttribute("tocoda");l!==null&&p.markers.push(`segno:${l}`),h!==null&&p.markers.push(`coda:${h}`),d!==null&&p.markers.push(`tocoda:${d}`),c.getAttribute("fine")!==null&&p.markers.push("fine");const u=c.getAttribute("dalsegno");(c.getAttribute("dacapo")==="yes"||u!==null)&&(p.jump={to:u!==null?`segno:${u}`:"start",until:"end",continueAt:"",playRepeats:!1})}}),s(i.length-1,!0);const n=t.flatMap(r=>r.markers).find(r=>r.startsWith("tocoda:")),o=t.some(r=>r.markers.includes("fine"));for(const r of t)r.jump&&(n?(r.jump.until=n,r.jump.continueAt=`coda:${n.slice(7)}`):o&&(r.jump.until="fine"));return t}const xe={long:16,breve:8,whole:4,half:2,quarter:1,eighth:.5,"16th":1/4,"32nd":1/8,"64th":1/16,"128th":1/32,"256th":1/64,"512th":1/128,"1024th":1/256},xt={"8va":12,"8vb":-12,"15ma":24,"15mb":-24,"22ma":36,"22mb":-36},Se=/^(acciaccatura|appoggiatura|grace\d+(after)?)$/,ke=.125,Me=21,P=(i,t)=>Array.from(i.children).filter(e=>!t||e.tagName===t),I=(i,t)=>P(i,t)[0],k=(i,t)=>{var e,s;return(s=(e=I(i,t))==null?void 0:e.textContent)==null?void 0:s.trim()},J=i=>{const[t,e]=(i??"").split("/").map(Number);return t&&e?t/e*4:0},Ae=i=>{const{score:t,staffElements:e,staves:s,partOf:n}=Ee(i),o=Number(k(t,"Division"))||480;return Ht(Te(t),s.map(r=>Le(r,o)),qe(s),e.map((r,a)=>n.get(r.getAttribute("id")??"")??-1-a))};function Ee(i){const t=new DOMParser().parseFromString(i,"text/xml");if(t.querySelector("parsererror"))throw new Error("The file is not valid XML");const e=t.documentElement,s=parseFloat(e.getAttribute("version")??"0");if(e.tagName!=="museScore")throw new Error("Not a MuseScore file");if(s<2)throw new Error("MuseScore 1 files are not supported; open and save the score in a later version of MuseScore");const n=I(e,"Score");if(!n)throw new Error("No score found in the MuseScore file");const{percussion:o,partOf:r}=Ie(n),a=P(n,"Staff").filter(c=>!o.has(c.getAttribute("id")??"")),p=a.map(c=>P(c,"Measure"));return{score:n,staffElements:a,staves:p,partOf:r}}function Te(i){var e,s,n,o;const t=P(i,"metaTag").find(r=>r.getAttribute("name")==="workTitle");if((e=t==null?void 0:t.textContent)!=null&&e.trim())return t.textContent.trim();for(const r of Array.from(i.querySelectorAll(":scope > Staff > VBox > Text")))if(((s=k(r,"style"))==null?void 0:s.toLowerCase())==="title"){const a=(o=(n=I(r,"text"))==null?void 0:n.textContent)==null?void 0:o.trim();if(a)return a}return"Imported Melody"}function Ie(i){const t=new Set,e=new Map;return P(i,"Part").forEach((s,n)=>{var o;for(const r of P(s,"Staff")){const a=r.getAttribute("id")??"";e.set(a,n),((o=I(r,"StaffType"))==null?void 0:o.getAttribute("group"))==="percussion"&&t.add(a)}}),{percussion:t,partOf:e}}const Pe=[[/staccatissimo/i,.33],[new RegExp("(?<!tenuto)staccato","i"),.5],[/tenutoStaccato|portato/i,.67],[/marcato(?!tenuto)/i,.67],[/tenuto/i,1]],Ne=[[/accent|sforzato/i,1.5],[/marcato/i,1.2]];function Ce(i){const t={};for(const e of P(i,"Articulation")){if(k(e,"play")==="0")continue;const s=k(e,"subtype")??"",n=Pe.filter(([r])=>r.test(s)).map(([,r])=>r);n.length&&(t.held=Math.min(t.held??1,...n));const o=Ne.filter(([r])=>r.test(s)).map(([,r])=>r);o.length&&(t.accent=Math.max(t.accent??1,...o))}return t}function st(i,t,e){const s=I(I(i,"next")??i,"location");return{startMeasure:t,startBeat:e,endMeasure:t+(Number(s&&k(s,"measures"))||0),endBeat:e+J(s&&k(s,"fractions"))}}function Le(i,t){var l,h;let e=4,s=1,n=0;const o=[],r=[],a=[],p=new Map,c=i.map((d,u)=>{const f=Ft(),b=P(d,"voice");let x=0;for(const w of b.length?b:[d]){let S=0;const M=[],T=new Map,y=g=>{const m=k(g,"Tuplet");return m&&T.has(m)?T.get(m):M.reduce((v,A)=>v*A,1)};for(const g of P(w)){switch(g.tagName){case"TimeSig":{const m=Number(k(g,"sigN")),v=Number(k(g,"sigD")),A=Number(k(g,"stretchN")),D=Number(k(g,"stretchD"));s=A&&D?A/D:1,m&&v&&(e=m/v*4/s);break}case"Tempo":{const m=parseFloat(k(g,"tempo")??"");m>0&&f.tempos.push({offset:S,bpm:m*60});break}case"tick":S=Number(g.textContent)/t-n;break;case"location":S+=J(k(g,"fractions"));break;case"Tuplet":{const m=Number(k(g,"normalNotes")),v=Number(k(g,"actualNotes"));if(m&&v){const A=g.getAttribute("id");A?T.set(A,m/v):M.push(m/v)}break}case"endTuplet":M.pop();break;case"Dynamic":{const m=Number(k(g,"velocity")),v=jt(k(g,"subtype")??"",S,m>0?m:void 0);v&&f.dynamics.push(v);break}case"Pedal":case"Ottava":case"HairPin":{const m=g.getAttribute("id");m&&p.set(m,{measure:u,beat:S,element:g});break}case"endSpanner":{const m=p.get(g.getAttribute("id")??"");if(!m)break;p.delete(g.getAttribute("id")??"");const v={startMeasure:m.measure,startBeat:m.beat,endMeasure:u,endBeat:S},A=m.element;A.tagName==="Pedal"&&r.push(v),A.tagName==="Ottava"&&o.push({...v,shift:xt[k(A,"subtype")??""]??0}),A.tagName==="HairPin"&&a.push({...v,kind:kt(A)});break}case"Spanner":{const m=I(g,"Ottava");g.getAttribute("type")==="Ottava"&&m&&o.push({...st(g,u,S),shift:xt[k(m,"subtype")??""]??0}),g.getAttribute("type")==="Pedal"&&I(g,"Pedal")&&r.push(st(g,u,S));const v=I(g,"HairPin");g.getAttribute("type")==="HairPin"&&v&&a.push({...st(g,u,S),kind:kt(v)});break}case"Rest":case"Chord":{const m=P(g).some(A=>Se.test(A.tagName)),v=m?0:Re(g,e*s,y(g))/s;if(g.tagName==="Chord")for(const A of P(g,"Note")){if(k(A,"play")==="0")continue;const D=Number(k(A,"pitch"));Number.isFinite(D)&&f.notes.push({keyIndex:D-Me,offset:S,duration:m?ke:v,tieStop:De(A),...$e(A),...Ce(g)})}S+=v;break}}x=Math.max(x,S)}}return f.length=J(d.getAttribute("len")??void 0)||e||x,n+=f.length,f});Be(c,o);for(const d of r){(l=c[d.startMeasure])==null||l.pedals.push({offset:d.startBeat,down:!0});const u=St(c,d);c[u.measure].pedals.push({offset:u.beat,down:!1})}for(const d of a){(h=c[d.startMeasure])==null||h.hairpins.push({offset:d.startBeat,kind:d.kind});const u=St(c,d);c[u.measure].hairpins.push({offset:u.beat,kind:"end"})}for(const d of c)d.notes=d.notes.filter(u=>u.keyIndex>=0&&u.keyIndex<88);return c}function St(i,t){let e=Math.min(t.endMeasure,i.length),s=e<i.length?t.endBeat:0;for(;e>t.startMeasure&&s<=0;)e--,s+=i[e].length;return{measure:e,beat:s}}const kt=i=>Number(k(i,"subtype")??0)%2===0?"cresc":"dim",Oe=[3,0,4,1,5,2,6];function $e(i){const t=Number(k(i,"tpc"));return Number.isInteger(t)?{letter:Oe[((t+1)%7+7)%7],alter:Math.floor((t+1)/7)-2}:{}}function Re(i,t,e=1){const s=J(k(i,"duration"));if(s)return s;const n=k(i,"durationType")??"quarter";if(n==="measure")return t;const o=xe[n]??1,r=Number(k(i,"dots"))||0;return o*(2-Math.pow(2,-r))*e}function De(i){return P(i,"Spanner").some(t=>t.getAttribute("type")==="Tie"&&I(t,"prev"))||I(i,"endSpanner")!==void 0}function Be(i,t){const e=(s,n,o,r)=>s<o||s===o&&n<r;i.forEach((s,n)=>{for(const o of s.notes)for(const r of t)!e(n,o.offset,r.startMeasure,r.startBeat)&&e(n,o.offset,r.endMeasure,r.endBeat)&&(o.keyIndex+=r.shift)})}function qe(i){const t=Math.max(0,...i.map(s=>s.length)),e=Array.from({length:t},Ut);for(const s of i){const n=new Map;s.forEach((o,r)=>{I(o,"startRepeat")&&(e[r].forward=!0);const a=I(o,"endRepeat");a&&(e[r].backward=parseInt(a.textContent??"",10)||2);for(const c of P(o,"Marker")){const l=k(c,"label");l&&!e[r].markers.includes(l)&&e[r].markers.push(l)}const p=I(o,"Jump");p&&k(p,"jumpTo")&&(e[r].jump={to:k(p,"jumpTo"),until:k(p,"playUntil")||"end",continueAt:k(p,"continueAt")??"",playRepeats:k(p,"playRepeats")==="1"});for(const c of P(o)){c.tagName==="Volta"&&c.getAttribute("id")&&n.set(c.getAttribute("id"),{start:r,endings:At(c),isOpen:Mt(c)});const l=c.tagName==="endSpanner"?n.get(c.getAttribute("id")??""):void 0;if(l){n.delete(c.getAttribute("id"));const d=(!P(o).slice(0,P(o).indexOf(c)).some(u=>u.tagName==="Chord"||u.tagName==="Rest")?r:r+1)-l.start;d>0&&e[l.start].voltas.push({endings:l.endings,length:d,open:l.isOpen})}}for(const c of Array.from(o.querySelectorAll(':scope > voice > Spanner[type="Volta"], :scope > Spanner[type="Volta"]'))){const l=I(c,"Volta");if(!l)continue;const h=I(I(c,"next")??c,"location"),d=Math.max(1,Number(h&&k(h,"measures"))||1);e[r].voltas.push({endings:At(l),length:d,open:Mt(l)})}for(let c=o;c&&(c===o||c.tagName!=="Measure");c=c.nextElementSibling)P(c,"LayoutBreak").some(l=>k(l,"subtype")==="section")&&(e[r].sectionEnd=!0)})}return e}const Mt=i=>k(i,"endHookType")!=="1",At=i=>(k(i,"endings")??"1").split(/[\s,]+/).map(t=>parseInt(t,10)).filter(t=>t>0),_e=101010256,Fe=33639248,Ue=67324752,Ve=i=>i.length>=4&&i[0]===80&&i[1]===75&&i[2]===3&&i[3]===4;class je{constructor(t){this.bytes=t,this.entries=new Map,this.view=new DataView(t.buffer,t.byteOffset,t.byteLength),this.readCentralDirectory()}get names(){return[...this.entries.keys()]}has(t){return this.entries.has(t)}async readText(t){return Kt(await this.read(t))}async read(t){const e=this.entries.get(t);if(!e)throw new Error(`Missing file in archive: ${t}`);const s=e.localOffset;if(this.view.getUint32(s,!0)!==Ue)throw new Error(`Corrupt archive entry: ${t}`);const n=s+30+this.view.getUint16(s+26,!0)+this.view.getUint16(s+28,!0),o=this.bytes.subarray(n,n+e.compressedSize);if(e.method===0)return o;if(e.method===8)return He(o);throw new Error(`Unsupported compression method ${e.method} for ${t}`)}readCentralDirectory(){const t=this.findEndOfCentralDirectory(),e=this.view.getUint16(t+10,!0);let s=this.view.getUint32(t+16,!0);const n=new TextDecoder("utf-8");for(let o=0;o<e;o++){if(this.view.getUint32(s,!0)!==Fe)throw new Error("Corrupt archive: bad central directory");const r=this.view.getUint16(s+28,!0),a=this.view.getUint16(s+30,!0),p=this.view.getUint16(s+32,!0),c=n.decode(this.bytes.subarray(s+46,s+46+r));this.entries.set(c,{name:c,method:this.view.getUint16(s+10,!0),compressedSize:this.view.getUint32(s+20,!0),localOffset:this.view.getUint32(s+42,!0)}),s+=46+r+a+p}}findEndOfCentralDirectory(){const t=this.bytes.length-22,e=Math.max(0,t-65535);for(let s=t;s>=e;s--)if(this.view.getUint32(s,!0)===_e)return s;throw new Error("Not a valid ZIP archive")}}async function He(i){const t=new Blob([i]).stream().pipeThrough(new DecompressionStream("deflate-raw"));return new Uint8Array(await new Response(t).arrayBuffer())}function Kt(i){return i[0]===255&&i[1]===254?new TextDecoder("utf-16le").decode(i):i[0]===254&&i[1]===255?new TextDecoder("utf-16be").decode(i):new TextDecoder("utf-8").decode(i)}const Ge=".musicxml,.xml,.mxl,.mscz,.mscx";async function ze(i){const t=new Uint8Array(await i.arrayBuffer()),e=Ve(t)?await Ye(new je(t)):Kt(t);return Ke(e)}function Ke(i){const t=/<museScore[\s>]/.test(i)?"mscx":"musicxml";return{...t==="mscx"?Ae(i):zt(i),source:{format:t,text:i}}}const Xe=/\.(mscx?|musicxml|xml)$/i;async function Ye(i){if(i.has("META-INF/container.xml")){const e=new DOMParser().parseFromString(await i.readText("META-INF/container.xml"),"text/xml"),s=Array.from(e.querySelectorAll("rootfile")).map(n=>n.getAttribute("full-path")??"").find(n=>Xe.test(n)&&i.has(n));if(s)return i.readText(s)}const t=i.names.find(e=>/\.mscx?$/i.test(e))??i.names.find(e=>/\.(musicxml|xml)$/i.test(e)&&!e.startsWith("META-INF/"));if(!t)throw new Error("No score found in the archive");return i.readText(t)}const nt=21,We=9,Je=64,Ze=120,Qe=123;class ts{constructor(t){this.handlers=t,this.access=null,this.heldBy=new Map}get active(){return this.access!==null}async connect(){if(!this.access){if(!navigator.requestMIDIAccess){this.handlers.stateChange("unsupported",[]);return}this.handlers.stateChange("connecting",[]);try{this.access=await navigator.requestMIDIAccess()}catch(t){const e=t.name,s=e==="NotAllowedError"||e==="SecurityError";s||console.error("MIDI initialization failed:",t),this.handlers.stateChange(s?"denied":"failed",[]);return}this.access.onstatechange=t=>{var e;((e=t.port)==null?void 0:e.type)==="input"&&(t.port.state==="disconnected"&&this.releaseAll(),this.openInputs())},await this.openInputs()}}disconnect(){this.access&&(this.access.onstatechange=null,this.access.inputs.forEach(t=>{t.onmidimessage=null,t.close().catch(()=>{})}),this.access=null,this.releaseAll(),this.handlers.stateChange("off",[]))}async openInputs(){const t=this.access;if(!t)return;const e=Array.from(t.inputs.values()).filter(n=>n.state==="connected");if(await Promise.all(e.map(n=>(n.onmidimessage=o=>{o.data&&this.handleMessage(n.id,o.data,es(o))},n.open().catch(()=>{})))),this.access!==t)return;const s=e.filter(n=>n.connection==="open").map(n=>n.name||"MIDI keyboard");this.handlers.stateChange(s.length?"connected":e.length?"busy":"no-device",s)}releaseAll(){this.heldBy.clear(),this.handlers.releaseAll()}handleMessage(t,e,s){const[n,o,r]=e,a=n&15;if(a!==We)switch(n&240){case 144:r>0?this.noteOn(o-nt,r/127,`${t}/${a}`,s):this.noteOff(o-nt,`${t}/${a}`,s);break;case 128:this.noteOff(o-nt,`${t}/${a}`,s);break;case 176:o===Je?this.handlers.pedal(r>=64,s):(o===Ze||o===Qe)&&this.releaseAll();break}}noteOn(t,e,s,n){if(t<0||t>87)return;const o=this.heldBy.get(t);o!==void 0&&o!==s||(this.heldBy.set(t,s),this.handlers.noteOn(t,e,n))}noteOff(t,e,s){this.heldBy.get(t)===e&&(this.heldBy.delete(t),this.handlers.noteOff(t,s))}}function es(i){const t=performance.now();return Math.abs(t-i.timeStamp)<1e3?i.timeStamp:t}const lt=i=>_(i)?1.5:4/i.beatType,_=i=>i.beatType===8&&i.beats%3===0,K=i=>i.bpm*lt(i.time),pt=i=>i.beats*4/i.beatType,dt=i=>pt(i.time)*60/K(i),ss=.06;class ns{constructor(){this.notes=[],this.pedals=[],this.held=new Map,this.struck=[]}noteOn(t,e,s){this.noteOff(t,s);const n={keyIndex:t,start:s,end:1/0,velocity:e};this.notes.push(n),this.held.set(t,n)}noteOff(t,e){const s=this.held.get(t);s&&(s.end=Math.max(e,s.start),this.held.delete(t))}strike(t,e,s,n){for(const r of this.struck)s-r.start>ss&&(r.end=Math.min(r.end,s));this.struck=this.struck.filter(r=>r.end>s);const o={keyIndex:t,start:s,end:s+n,velocity:e};this.notes.push(o),this.struck.push(o)}pedal(t,e){const s=this.pedals[this.pedals.length-1];((s==null?void 0:s.down)??!1)!==t&&this.pedals.push({time:e,down:t})}finish(t,e,s,n=o=>o){return[...this.held.keys()].forEach(o=>this.noteOff(o,t)),this.pedal(!1,t),{notes:this.notes.map(o=>{const r=n(o.start);return{...o,start:r,end:Math.max(r,n(Math.min(o.end,t)))}}).sort((o,r)=>o.start-r.start||o.keyIndex-r.keyIndex),pedals:this.pedals.map(o=>({...o,time:n(o.time)})),bpm:e,time:s}}}function Xt(i){if(!i.notes.length)return i;const t=rs(i),e=15/K(i),s=dt(i),n=Math.min(...i.notes.map(a=>a.start))-t,o=-t-Math.floor((n+e/2)/s)*s,r=a=>Math.max(0,a+o);return{...i,notes:i.notes.map(a=>({...a,start:r(a.start),end:r(a.end)})),pedals:i.pedals.map(a=>({...a,time:r(a.time)}))}}const U={from:-.15,to:.3,step:.0025,usual:.08},os=.03,is=[[0,.45],[1/2,.25],[1/4,.08],[3/4,.1],[1/3,.06],[2/3,.06]];function rs({notes:i,bpm:t,time:e}){if(i.length<4)return 0;const s=60/K({bpm:t,time:e}),n=Math.ceil(i.length/400),o=i.filter((a,p)=>p%n===0).map(a=>a.start);let r={fit:-1/0,lag:0};for(let a=Math.round(U.from/U.step);a*U.step<=U.to;a++){const p=a*U.step;let c=-((p/U.usual)**2)/2;Math.abs(p)>U.usual&&(c-=4+.1*o.length);for(const l of o){const h=(l-p)/s;let d=.001;for(const[u,f]of is){const b=h-u;d+=f*Math.exp(-(((b-Math.round(b))*s/os)**2)/2)}c+=Math.log(d)}c>r.fit&&(r={fit:c,lag:p})}return r.lag}function Yt(i){return t=>{let e=!1;for(const s of i){if(s.time>t)return e&&!s.down?s.time:t;e=s.down}return t}}const as=1.2,cs=100,ls=.3,Et=8;class ps{constructor(t){this.audio=t,this.origin=0,this.next=0,this.readings=[],this.latency={of:0,value:0}}start(t,e,s){this.stop(),this.origin=this.audio.currentTime+ls+dt({bpm:t,time:e});const n=_(e)?3:1,o=Math.round(e.beats*4/e.beatType/lt(e))*n;this.next=-o,this.readings=[],this.latency={of:0,value:0};const r=()=>{const a=this.audio.currentTime,p=performance.now()/1e3;for(this.readings.push({at:p,offset:a-p,latency:this.audio.outputLatency});s||this.next<0;this.next++){const c=this.origin+this.next*60/t/n;if(c>a+as)break;c<a||this.audio.click(c,this.next%o===0?"bar":this.next%n===0?"beat":"light")}};this.timer=setInterval(r,cs),r()}stop(){clearInterval(this.timer),this.timer=void 0,this.audio.stopClicks()}positionAt(t){const{readings:e}=this;this.latency.of!==e.length&&(this.latency={of:e.length,value:Tt(e.map(a=>a.latency))});let s=0,n=e.length;for(;s<n;){const a=s+n>>1;e[a].at<t/1e3?s=a+1:n=a}const o=Math.max(0,s-Et),r=Tt(e.slice(o,s+Et).map(a=>a.offset));return t/1e3+r-this.latency.value-this.origin}}const Tt=i=>i.sort((t,e)=>t-e)[i.length>>1],It=960;function ds(i,t){const{notes:e,pedals:s,time:n}=Xt(i),o=K(i),r=h=>Math.round(h*o/60*It),a=[];for(const h of e){const d=r(h.start),u=h.keyIndex+21,f=Math.max(1,Math.min(127,Math.round(h.velocity*127)));a.push({at:d,order:2,data:[144,u,f]}),a.push({at:Math.max(d+1,r(h.end)),order:0,data:[128,u,64]})}for(const h of s)a.push({at:r(h.time),order:1,data:[176,64,h.down?127:0]});a.sort((h,d)=>h.at-d.at||h.order-d.order);const p=[...new TextEncoder().encode(t)],c=[0,255,3,...Nt(p.length),...p,0,255,81,3,...H(Math.round(6e7/o),3),0,255,88,4,n.beats,Math.log2(n.beatType),n.beatType===8?36:24,8];let l=0;for(const{at:h,data:d}of a)c.push(...Nt(h-l),...d),l=h;return c.push(0,255,47,0),new Uint8Array([...Pt("MThd"),...H(6,4),...H(0,2),...H(1,2),...H(It,2),...Pt("MTrk"),...H(c.length,4),...c])}const Pt=i=>[...i].map(t=>t.charCodeAt(0)),H=(i,t)=>Array.from({length:t},(e,s)=>i>>8*(t-1-s)&255);function Nt(i){const t=[i&127];for(let e=i>>7;e>0;e>>=7)t.unshift(e&127|128);return t}const E=12,Z=3,hs=4,us=.045,fs=.025,ms=.5,ot=.5;function gs(i){const t=K(i)/60,e=pt(i.time),s=Yt(i.pedals),n=bs(i.notes.map(c=>({keyIndex:c.keyIndex,velocity:c.velocity,onset:c.start*t,end:c.end*t,ring:Math.min(s(c.end)*t,c.end*t+e)})),us*t),o=vs(n),r=[!1,!0].map(c=>{const l=n.map((h,d)=>({onset:h.onset,notes:h.notes.filter((u,f)=>f<o[d]===c)})).filter(h=>h.notes.length);return ws(l,_(i.time),t)}),a=Math.max(1,...r.flat(2).map(c=>c.end)),p=Math.ceil(a/(e*E));return{time:i.time,bpm:i.bpm,fifths:Is(i),measures:p,staves:r,pedals:As(i.pedals.map(c=>({...c,time:c.time*t})),p*e*E)}}function bs(i,t){const e=[];for(const{onset:s,...n}of[...i].sort((o,r)=>o.onset-r.onset)){let o=e[e.length-1];(!o||s-o.first>t||o.notes.some(r=>r.keyIndex===n.keyIndex))&&(o={onset:s,first:s,sum:0,notes:[]},e.push(o)),o.notes.push(n),o.sum+=s,o.onset=o.sum/o.notes.length}for(const s of e)s.notes.sort((n,o)=>n.keyIndex-o.keyIndex);return e}const ct=39,ys=12;function vs(i){let t=[{cost:0,left:{at:ct-12,since:-1,held:[]},right:{at:ct+12,since:-1,held:[]},splits:null}];for(const{onset:n,notes:o}of i)t=Array.from({length:o.length+1},(r,a)=>{let p=null;for(const c of t){const l=Ct(c.left,o.slice(0,a),n,1),h=Ct(c.right,o.slice(a),n,-1),d=l.hand.held.some(f=>h.hand.held.some(b=>f.keyIndex>b.keyIndex)),u=c.cost+l.cost+h.cost+(d?10:0);(!p||u<p.cost)&&(p={cost:u,left:l.hand,right:h.hand,splits:{count:a,before:c.splits}})}return p});const e=[],s=t.reduce((n,o)=>o.cost<n.cost?o:n);for(let n=s.splits;n;n=n.before)e.push(n.count);return e.reverse()}function Ct(i,t,e,s){const n=i.held.filter(c=>c.end>e+.05);if(!t.length)return{cost:0,hand:{...i,held:n}};const o=[...n,...t].map(c=>c.keyIndex),r=Math.max(...o)-Math.min(...o),a=t.reduce((c,l)=>c+l.keyIndex,0)/t.length;return{cost:Math.max(0,r-ys)*3+Math.max(0,o.length-5)*10+Math.abs(a-i.at)*.15/(1+Math.max(0,e-i.since))+t.reduce((c,l)=>c+Math.max(0,(l.keyIndex-ct)*s),0)*.3,hand:{at:a,since:e,held:[...n,...t]}}}function ws(i,t,e){const s=fs*e,n=i.map(d=>d.onset),o=t?new Set:xs(n,s),r=ks(n,o,s),a=[];i.forEach((d,u)=>{const f=a[a.length-1];if((f==null?void 0:f.slot)!==r[u]){a.push({...d,notes:[...d.notes],slot:r[u]});return}for(const b of d.notes)f.notes.some(x=>x.keyIndex===b.keyIndex)||f.notes.push(b);f.notes.sort((b,x)=>b.keyIndex-x.keyIndex)});const p=[],c=[];a.forEach((d,u)=>{const f=a[u+1],b=!c.length||c[c.length-1].end<=d.slot,x=f&&Math.max(.12*e,.6*(f.onset-d.onset)),w=f&&b?d.notes.filter(M=>M.end-f.onset>x):[];if(w.length){const M=Math.max(...w.map(y=>y.end)),T=Math.max(Q(f.slot+1,o),it(M,d.slot,o));c.push({start:d.slot,end:T,notes:w})}const S=d.notes.filter(M=>!w.includes(M));S.length&&p.push({...d,notes:S})});const l=p.map((d,u)=>{const f=p[u+1],b=Math.max(...d.notes.map(w=>w.ring));let x=(f==null?void 0:f.slot)??1/0;if(f){const w=f.onset-b;w<.4*(f.onset-d.onset)&&w<.75||(x=Math.min(x,it(b,d.slot,o)))}else x=it(b,d.slot,o);return{start:d.slot,end:x,notes:d.notes}}),h=d=>({...d,notes:d.notes.map(({keyIndex:u,velocity:f})=>({keyIndex:u,velocity:f}))});return Ms(l.map(h),c.map(h))}function xs(i,t){const e=new Map;for(const c of i){const l=Math.floor(c);e.set(l,[...e.get(l)??[],c-l])}const s=(c,l)=>{const h=c.map(d=>Math.round(d*l));return c.reduce((d,u,f)=>d+((u-h[f]/l)/t)**2/2,0)+(h.length-new Set(h).size)*6},n=Math.max(-1,...e.keys());let o=[0,ot];const r=[];for(let c=0;c<=n;c++){const l=e.get(c)??[],h=[s(l,4),s(l,3)+ms],d=[0,1].map(u=>o[1-u]+ot<o[u]?1-u:u);o=[0,1].map(u=>o[d[u]]+(d[u]===u?0:ot)+h[u]),r.push(d)}const a=new Set;let p=o[1]<o[0]?1:0;for(let c=n;c>=0;c--)p&&a.add(c),p=r[c][p];return a}const Ss=(i,t)=>i.has(Math.floor(t/E));function Q(i,t){const e=Ss(t,i)?hs:Z,s=Math.floor(i/E)*E;return s+Math.ceil((i-s)/e)*e}function Wt(i,t,e){const s=[],n=Math.max(0,Math.ceil(i*E));for(let o=Q(n,e);o<=t*E;o=Q(o+1,e))s.push(o);return s}function ks(i,t,e){let s=[];for(const r of i){const a=Wt(r-.4,r+.4,t),p=[];for(const c of a){const l=((c/E-r)/e)**2/2;let h=null;for(const d of s){if(d.slot>c)continue;const u=d.cost+l+(d.slot===c?8:0);(!h||u<h.cost)&&(h={slot:c,cost:u,before:d})}h?p.push(h):s.length||p.push({slot:c,cost:l,before:null})}s=p}const n=[];if(!s.length)return n;let o=s.reduce((r,a)=>a.cost<r.cost?a:r);for(;o;o=o.before)n.push(o.slot);return n.reverse()}function it(i,t,e){let s=Q(t+1,e),n=1/0;for(const o of Wt(i-.6,i+1.1,e)){if(o<=t)continue;const r=o/E-i,a=o%E,p=(r>0?r/2:-r)+(a===0?0:a%Z===0&&a!==6?.25:.12);p<n&&(s=o,n=p)}return s}function Ms(i,t){const e=[[],[]],s=[...i.map(o=>({chord:o,isHeld:!1})),...t.map(o=>({chord:o,isHeld:!0}))].sort((o,r)=>o.chord.start-r.chord.start),n=o=>{const r=o.flatMap(a=>a.chord.notes.map(p=>p.keyIndex));return r.reduce((a,p)=>a+p,0)/r.length};for(let o=0;o<s.length;){let r=o;for(let h=s[o].chord.start+1;r<s.length&&s[r].chord.start<h;r++)h=Math.max(h,s[r].chord.end);const a=s.slice(o,r),p=a.filter(h=>h.isHeld),c=a.filter(h=>!h.isHeld),l=p.length>0&&(!c.length||n(p)>n(c));for(const h of a)e[h.isHeld===l?0:1].push(h.chord);o=r}return e}function As(i,t){var n;const e=[];let s=null;for(const{time:o,down:r}of i){const a=Math.min(t,Math.round(o*E/Z)*Z);r?s=Math.max(a,((n=e[e.length-1])==null?void 0:n.to)??0):s!==null&&(a>s&&e.push({from:s,to:a}),s=null)}return e.flatMap((o,r)=>{var a,p;return[{at:o.from,type:((a=e[r-1])==null?void 0:a.to)===o.from?"change":"start"},...((p=e[r+1])==null?void 0:p.from)===o.to?[]:[{at:o.to,type:"stop"}]]})}const Es=[.748,.06,.488,.082,.67,.46,.096,.715,.104,.366,.057,.4],Ts=[.712,.084,.474,.618,.049,.46,.105,.747,.404,.067,.133,.33];function Is(i){const t=new Array(12).fill(0);for(const s of i.notes)t[(s.keyIndex+9)%12]+=Math.min(1,Math.max(.1,s.end-s.start));let e={fit:-1/0,fifths:0};for(let s=0;s<12;s++)for(const[n,o]of[[Es,0],[Ts,3]]){const r=Ps(t,t.map((p,c)=>n[(c-s+12)%12])),a=(s+o)*7%12;r>e.fit+1e-9&&(e={fit:r,fifths:a>6?a-12:a})}return e.fifths}function Ps(i,t){const e=p=>p.reduce((c,l)=>c+l,0)/p.length,[s,n]=[e(i),e(t)];let o=0,r=0,a=0;return i.forEach((p,c)=>{o+=(p-s)*(t[c]-n),r+=(p-s)**2,a+=(t[c]-n)**2}),r&&a?o/Math.sqrt(r*a):0}function Jt(i,t){const e=(i+9)%12,s=t-3,o=s+((e*7-s)%12+12)%12+1;return{letter:[3,0,4,1,5,2,6][(o%7+7)%7],alter:Math.floor(o/7)}}const Ns="CDEFGAB",Cs=[0,2,4,5,7,9,11],tt={3:["16th",0],6:["eighth",0],9:["eighth",1],12:["quarter",0],18:["quarter",1],24:["half",0],36:["half",1],48:["whole",0]},Ls={4:"eighth",8:"quarter"};function Os(i,t){const{time:e}=i,s=pt(e)*E,n=K(i),o=['<?xml version="1.0" encoding="UTF-8"?>','<!DOCTYPE score-partwise PUBLIC "-//Recordare//DTD MusicXML 4.0 Partwise//EN" "http://www.musicxml.org/dtds/partwise.dtd">','<score-partwise version="4.0">',`<work><work-title>${_s(t)}</work-title></work>`,"<identification><encoding><software>Sodor Piano</software></encoding></identification>",'<part-list><score-part id="P1"><part-name>Piano</part-name></score-part></part-list>','<part id="P1">'];for(let r=0;r<i.measures;r++){o.push(`<measure number="${r+1}">`),r===0&&o.push(`<attributes><divisions>${E}</divisions><key><fifths>${i.fifths}</fifths></key><time><beats>${e.beats}</beats><beat-type>${e.beatType}</beat-type></time><staves>2</staves><clef number="1"><sign>G</sign><line>2</line></clef><clef number="2"><sign>F</sign><line>4</line></clef></attributes>`,`<direction placement="above"><direction-type><metronome><beat-unit>quarter</beat-unit>${_(e)?"<beat-unit-dot/>":""}<per-minute>${i.bpm}</per-minute></metronome></direction-type><staff>1</staff><sound tempo="${n}"/></direction>`);let a=0;const p=h=>{h>a&&o.push(`<forward><duration>${h-a}</duration></forward>`),h<a&&o.push(`<backup><duration>${a-h}</duration></backup>`),a=h},c=r*s,l=r===i.measures-1;for(const h of i.pedals){const d=h.at-c;d<0||d>s||d===s&&!l||(p(d),o.push(qs(h)))}i.staves.forEach((h,d)=>{const u=h[1].some(f=>f.start<c+s&&f.end>c);h.forEach((f,b)=>{for(const x of $s(f,c,s,i,b===0))p(x.start),o.push(...Bs(x,i,d,b,u,x.length===s)),a+=x.length})}),p(s),o.push("</measure>")}return o.push("</part>","</score-partwise>",""),o.join(`
`)}function $s(i,t,e,s,n){const o=_(s.time),r=i.filter(d=>d.start<t+e&&d.end>t);if(!r.length&&!n)return[];const a=[];let p=0;for(const d of r){const u=Math.max(0,d.start-t),f=Math.min(e,d.end-t);u>p&&a.push({start:p,end:u,chord:null}),a.push({start:u,end:f,chord:d}),p=f}p<e&&a.push({start:p,end:e,chord:null});const c=a.flatMap(({start:d,end:u,chord:f})=>V(d,u,e,s,!f).map(b=>({...b,chord:f,tieStop:!!f&&t+b.start>f.start,tieStart:!!f&&t+b.start+b.length<f.end,beams:[]}))),l=c.filter(d=>d.triplet),h=d=>Math.floor(d.start/E);return l.forEach((d,u)=>{u===0||h(l[u-1])!==h(d)?d.tripletEdge="start":(u===l.length-1||h(l[u+1])!==h(d))&&(d.tripletEdge="stop")}),Ds(c,o?E*1.5:E),n?c:c.filter(d=>d.chord||d.triplet)}function V(i,t,e,s,n){if(n&&i===0&&t===e)return[{start:i,length:e,triplet:!1}];const o=l=>l%3!==0,r=(Math.floor(i/E)+1)*E;if(o(i)&&t>r)return[...V(i,r,e,s,n),...V(r,t,e,s,n)];const a=Math.floor(t/E)*E;if(o(t)&&i<a)return[...V(i,a,e,s,n),...V(a,t,e,s,n)];if(o(i)||o(t))return[{start:i,length:t-i,triplet:!0}];if(tt[t-i]&&Rs(i,t,e,s,n))return[{start:i,length:t-i,triplet:!1}];const p=j(i,e,s)>=j(t,e,s);let c=i+3;for(let l=i+3;l<t;l+=3){const h=j(l,e,s)-j(c,e,s);(h>0||h===0&&p)&&(c=l)}return[...V(i,c,e,s,n),...V(c,t,e,s,n)]}function j(i,t,{time:e}){return i%t===0?4:_(e)?i%18===0?3:i%6===0?1:0:e.beats===4&&i%(t/2)===0?3:i%12===0?2:i%6===0?1:0}function Rs(i,t,e,s,n){let o=-1;for(let c=i+3;c<t;c+=3)o=Math.max(o,j(c,e,s));const[r,a]=[j(i,e,s),j(t,e,s)],p=_(s.time);if(n){const c=t-i;return p?c===18?i%18===0:o<3&&i%18===0||c<=6:tt[c][1]===0&&i%c===0&&!(s.time.beats===3&&o>=2)}return p&&o>=3?i===0&&t===e:Math.max(r,a)>=o?!0:!p&&r===o-1&&a===o-1&&tt[t-i][1]===0}function Ds(i,t){const e=o=>o.triplet?o.length===4?1:0:o.length===3?2:o.length<12?1:0;let s=[];const n=()=>{s.length>1&&s.forEach((o,r)=>{if(o.beams.push(r===0?"begin":r===s.length-1?"end":"continue"),e(o)<2)return;const a=r>0&&e(s[r-1])===2,p=r<s.length-1&&e(s[r+1])===2;o.beams.push(a&&p?"continue":p?"begin":a?"end":r>0?"backward hook":"forward hook")}),s=[]};for(const o of i){const r=s[s.length-1];r&&Math.floor(r.start/t)!==Math.floor(o.start/t)&&n(),o.chord&&e(o)>0?s.push(o):n()}n()}function Bs(i,t,e,s,n,o){const{chord:r,length:a,triplet:p}=i,[c,l]=p?[Ls[a],0]:tt[a]??["",0],h=`<duration>${a}</duration>`,d=(f,b)=>`<voice>${e*4+s+1}</voice>`+(c&&!(o&&!r)?`<type>${c}</type>${"<dot/>".repeat(l)}`:"")+(p?`<time-modification><actual-notes>3</actual-notes><normal-notes>2</normal-notes>${a===4?"":"<normal-type>eighth</normal-type>"}</time-modification>`:"")+(r&&n?`<stem>${s===0?"up":"down"}</stem>`:"")+`<staff>${e+1}</staff>`+(f?i.beams.map((x,w)=>`<beam number="${w+1}">${x}</beam>`).join(""):"")+(b?`<notations>${b}</notations>`:""),u=i.tripletEdge?`<tuplet type="${i.tripletEdge}"/>`:"";return r?r.notes.map((f,b)=>{const{letter:x,alter:w}=Jt(f.keyIndex,t.fifths),S=Math.floor((f.keyIndex+21-w-Cs[x])/12)-1,M=(i.tieStop?["stop"]:[]).concat(i.tieStart?["start"]:[]);return`<note dynamics="${+(f.velocity*127/.9).toFixed(2)}">${b>0?"<chord/>":""}<pitch><step>${Ns[x]}</step>${w?`<alter>${w}</alter>`:""}<octave>${S}</octave></pitch>`+h+M.map(T=>`<tie type="${T}"/>`).join("")+d(b===0,M.map(T=>`<tied type="${T}"/>`).join("")+(b===0?u:""))+"</note>"}):[`<note><rest${o?' measure="yes"':""}/>${h}${d(!0,u)}</note>`]}const qs=({type:i})=>`<direction placement="below"><direction-type><pedal type="${i}" line="yes"/></direction-type><staff>2</staff></direction>`,_s=i=>i.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");function Fs(i,t){if(!i.notes.length)return null;const e=Xt(i),s=gs(e),n=Yt(e.pedals),o=Array.from({length:s.measures},(a,p)=>p),r=e.notes.map(a=>({keyIndex:a.keyIndex,time:a.start,duration:Math.max(.05,n(a.end)-a.start),hold:Math.max(.05,a.end-a.start),velocity:a.velocity,...Jt(a.keyIndex,s.fifths)}));return{id:`recording-${Date.now()}`,title:t,thumbnail:"🎼",notes:r.sort((a,p)=>a.time-p.time),measures:o.map(a=>a*dt(e)),measureOrder:o,source:{format:"musicxml",text:Os(s,t)}}}const Lt="sodorpiano.record",Ot=["2/4","3/4","4/4","6/8"],rt=30,at=240,Y=i=>{const[t,e]=i.split("/").map(Number);return{beats:t,beatType:e}};class Us{constructor(t,e,s){this.root=t,this.audio=e,this.hooks=s,this.bpm=90,this.time="4/4",this.click=!0,this.state="idle",this.recorder=null,this.last=null,this.metronome=new ps(e),this.readSettings(),this.render()}get active(){return this.state!=="idle"}get open(){return this.root.style.display!=="none"}set open(t){this.root.style.display=t?"":"none"}noteOn(t,e,s){var n;(n=this.recorder)==null||n.noteOn(t,e,s/1e3)}noteOff(t,e){var s;(s=this.recorder)==null||s.noteOff(t,e/1e3)}strike(t,e,s,n){var o;(o=this.recorder)==null||o.strike(t,e,n/1e3,s)}pedal(t,e){var s;(s=this.recorder)==null||s.pedal(t,e/1e3)}async start(){this.active||this.last&&!this.last.saved&&!confirm("The last recording has not been saved. Record over it?")||(this.audio.currentTime,this.state="starting",this.say("Loading sounds…"),this.update(),await this.hooks.ready(),this.state==="starting"&&(this.last=null,this.state="recording",this.recorder=new ns,this.metronome.start(this.bpm,Y(this.time),this.click),this.audio.pedal&&this.pedal(!0,performance.now()),this.say(""),this.display=setInterval(()=>this.showPosition(),50),this.showPosition(),this.update(),this.hooks.started()))}stop(){if(!this.active)return;const t=this.recorder;if(this.metronome.stop(),clearInterval(this.display),this.recorder=null,this.state="idle",this.element("#sp-rec-position").textContent="",t){const e=t.finish(performance.now()/1e3,this.bpm,Y(this.time),a=>this.metronome.positionAt(a*1e3)),s=new Date,n=a=>String(a).padStart(2,"0"),o=`${s.getFullYear()}-${n(s.getMonth()+1)}-${n(s.getDate())}`,r=Fs(e,`Recording ${o} ${n(s.getHours())}:${n(s.getMinutes())}`);if(r){const a=`sodor-piano-${o}-${n(s.getHours())}${n(s.getMinutes())}${n(s.getSeconds())}`;this.last={recording:e,score:r,name:a,saved:!1},this.say(`${$t(r.measures.length,"measure")}, ${$t(r.notes.length,"note")}`)}else this.say("Nothing was played");this.update(),this.hooks.finished(r)}else this.say(""),this.update()}save(t){if(!this.last)return;const{recording:e,score:s,name:n}=this.last,o=t==="mid"?new Blob([ds(e,s.title)],{type:"audio/midi"}):new Blob([s.source.text],{type:"application/vnd.recordare.musicxml+xml"}),r=document.createElement("a");r.href=URL.createObjectURL(o),r.download=`${n}.${t}`,r.click(),setTimeout(()=>URL.revokeObjectURL(r.href),6e4),this.last.saved=!0}showPosition(){const t=this.metronome.positionAt(performance.now()),e=Y(this.time),s=Math.round(e.beats*4/e.beatType/lt(e)),n=Math.floor(t*this.bpm/60);this.element("#sp-rec-position").textContent=n<0?`Count-in ${Math.max(1,s+n+1)}`:`Measure ${Math.floor(n/s)+1} · beat ${n%s+1}`}say(t){this.element("#sp-rec-status").textContent=t}element(t){return this.root.querySelector(t)}update(){const t=this.element("#sp-rec-start");t.classList.toggle("sp-rec-on",this.active),t.textContent=this.active?"Stop recording":"Start recording",this.root.querySelectorAll("input, select").forEach(e=>{e.disabled=this.active}),this.element("#sp-rec-unit").textContent=_(Y(this.time))?"♩. =":"♩ =",this.element("#sp-rec-files").style.display=this.last?"":"none"}readSettings(){try{const t=JSON.parse(localStorage.getItem(Lt)??"{}");t.bpm>=rt&&t.bpm<=at&&(this.bpm=t.bpm),Ot.includes(t.time)&&(this.time=t.time),typeof t.click=="boolean"&&(this.click=t.click)}catch{}}saveSettings(){try{localStorage.setItem(Lt,JSON.stringify({bpm:this.bpm,time:this.time,click:this.click}))}catch{}}render(){this.root.innerHTML=`
      <style>
        .sp-rec {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 8px 16px;
          margin-top: 12px;
          font-size: 12px;
          color: #cbd5e1;
        }
        .sp-rec label, .sp-rec-files { display: flex; align-items: center; gap: 6px; }
        .sp-rec input[type="number"], .sp-rec select {
          background: #1e293b;
          color: white;
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 6px;
          padding: 4px 6px;
          font: inherit;
        }
        .sp-rec input[type="number"] { width: 60px; }
        .sp-rec :disabled { opacity: 0.5; }
        .sp-rec-start { background: #1e293b; color: #fecaca; }
        .sp-rec-start:hover { background: #334155; }
        .sp-rec-start.sp-rec-on { background: #dc2626; color: white; }
        .sp-rec-save { background: #059669; color: white; }
        .sp-rec-save:hover { background: #10b981; }
        #sp-rec-position { font-variant-numeric: tabular-nums; font-weight: 700; color: white; }
      </style>
      <div class="sp-rec" role="group" aria-label="Recording">
        <label title="Metronome beats per minute"><span id="sp-rec-unit"></span>
          <input type="number" id="sp-rec-bpm" min="${rt}" max="${at}" step="1" aria-label="Beats per minute"></label>
        <label>Time <select id="sp-rec-time">${Ot.map(n=>`<option>${n}</option>`).join("")}</select></label>
        <label title="Off: only the count-in is heard"><input type="checkbox" id="sp-rec-click"> Click while playing</label>
        <button class="sp-btn sp-rec-start" id="sp-rec-start"></button>
        <span id="sp-rec-position"></span>
        <span id="sp-rec-status" role="status"></span>
        <span class="sp-rec-files" id="sp-rec-files">
          <button class="sp-btn sp-rec-save" id="sp-rec-xml" title="Sheet music, rhythm rounded, for MuseScore and others">Save MusicXML</button>
          <button class="sp-btn sp-rec-save" id="sp-rec-mid" title="Exactly what was played">Save MIDI</button>
        </span>
      </div>
    `;const t=this.element("#sp-rec-bpm");t.value=String(this.bpm),t.onchange=()=>{this.bpm=Math.max(rt,Math.min(at,Math.round(Number(t.value))||this.bpm)),t.value=String(this.bpm),this.saveSettings()};const e=this.element("#sp-rec-time");e.value=this.time,e.onchange=()=>{this.time=e.value,this.saveSettings(),this.update()};const s=this.element("#sp-rec-click");s.checked=this.click,s.onchange=()=>{this.click=s.checked,this.saveSettings()},this.element("#sp-rec-start").onclick=()=>this.active?this.stop():this.start(),this.element("#sp-rec-xml").onclick=()=>this.save("musicxml"),this.element("#sp-rec-mid").onclick=()=>this.save("mid"),this.update()}}const $t=(i,t)=>`${i} ${t}${i===1?"":"s"}`,Vs=[[0,0],[0,1],[1,0],[1,1],[2,0],[3,0],[3,1],[4,0],[4,1],[5,0],[5,1],[6,0]],js={[-2]:"𝄫",[-1]:"♭",1:"♯",2:"𝄪"},X=28,G=[30,32,34,36,38],z=[18,20,22,24,26],Rt=44,Dt=12,Bt=4,Hs=12,W=.3,O={background:"#0b1224",line:"rgba(148,163,184,0.45)",barline:"rgba(148,163,184,0.18)",clef:"#94a3b8",note:"#e2e8f0",past:"rgba(226,232,240,0.35)",active:"#ec4899",live:"#f472b6",playhead:"rgba(236,72,153,0.7)"};class Gs{constructor(t){this.canvas=t,this.score=null,this.maxHold=0,this.live=[],this.scoreTop=Rt,this.scoreBottom=Dt,this.width=0,this.height=0,this.ctx=t.getContext("2d")}setScore(t){this.score=t,this.maxHold=((t==null?void 0:t.notes)??[]).reduce((e,s)=>Math.max(e,s.hold??s.duration??0),0),this.scoreTop=Rt,this.scoreBottom=Dt;for(const e of(t==null?void 0:t.notes)??[]){const s=this.position(this.place(e.keyIndex,0,0,e));this.scoreTop=Math.max(this.scoreTop,s+2),this.scoreBottom=Math.min(this.scoreBottom,s-2)}}position(t){return t.letter+7*Math.floor((t.keyIndex+9-t.alter)/12)}addLiveNote(t,e){this.live.push({keyIndex:t,at:e}),this.live=this.live.filter(s=>e-s.at<Hs)}hasLiveNotes(t){return this.live.some(e=>t-e.at<this.secondsBehind())}resize(){const t=this.canvas.getBoundingClientRect();if(!t.width||!t.height)return!1;const e=window.devicePixelRatio||1;return(this.width!==t.width||this.height!==t.height||this.canvas.width!==Math.round(t.width*e))&&(this.width=t.width,this.height=t.height,this.canvas.width=Math.round(t.width*e),this.canvas.height=Math.round(t.height*e)),this.ctx.setTransform(e,0,0,e,0,0),!0}draw(t,e){var p;if(!this.resize())return;const{ctx:s,width:n,height:o}=this,r=this.geometry();s.fillStyle=O.background,s.fillRect(0,0,n,o),s.strokeStyle=O.line,s.lineWidth=1;for(const c of G)this.hline(r.left,n,r.y(c,!0));for(const c of z)this.hline(r.left,n,r.y(c,!1));s.save(),s.beginPath(),s.rect(r.left,0,n-r.left,o),s.clip();const a=c=>r.playhead+(c-t)*r.pps;s.strokeStyle=O.barline;for(const c of((p=this.score)==null?void 0:p.measures)??[]){const l=a(c);l<r.left||l>n||(s.beginPath(),s.moveTo(Math.round(l)+.5,r.y(G[4],!0)),s.lineTo(Math.round(l)+.5,r.y(z[0],!1)),s.stroke())}for(const c of this.visibleNotes(t,r)){const l=c.time+c.hold<t?O.past:c.time<=t?O.active:O.note;this.drawNote(c,a(c.time),a(c.time+c.hold),l,r)}for(const c of this.live){const l=r.playhead+(c.at-e)*r.pps;l<r.left-r.pps*W||this.drawNote(this.place(c.keyIndex,c.at,W),l,l+W*r.pps,O.live,r)}s.restore(),s.strokeStyle=O.playhead,s.lineWidth=2,s.beginPath(),s.moveTo(r.playhead,r.y(G[4],!0)-r.step*4),s.lineTo(r.playhead,r.y(z[0],!1)+r.step*4),s.stroke(),this.drawClefs(r)}secondsBehind(){const t=this.geometry();return(t.playhead-t.left)/t.pps+W}geometry(){const t=this.width,e=this.height;let s=this.scoreTop,n=this.scoreBottom;for(const c of this.live){const l=this.position(this.place(c.keyIndex,0,0));s=Math.max(s,l+2),n=Math.min(n,l-2)}const o=Math.max(1.5,e/(s-X+2*Bt+(X-n))),r=(s-X)*o,a=r+2*Bt*o,p=Math.max(o*9,30);return{step:o,left:p,playhead:p+(t-p)*.2,pps:Math.max(60,(t-p)/7),y:(c,l)=>(l?r:a)-(c-X)*o}}visibleNotes(t,e){var c;const s=((c=this.score)==null?void 0:c.notes)??[],n=t-(e.playhead-e.left)/e.pps-this.maxHold,o=t+(this.width-e.playhead)/e.pps;let r=0,a=s.length;for(;r<a;){const l=r+a>>1;s[l].time<n?r=l+1:a=l}const p=[];for(let l=r;l<s.length&&s[l].time<=o;l++)p.push(this.place(s[l].keyIndex,s[l].time,s[l].hold??s[l].duration??.5,s[l]));return p}place(t,e,s,n){const[o,r]=(n==null?void 0:n.letter)!==void 0?[n.letter,n.alter??0]:Vs[(t+9)%12];return{keyIndex:t,time:e,hold:s,letter:o,alter:r}}drawNote(t,e,s,n,o){const{ctx:r,step:a}={ctx:this.ctx,step:o.step},p=this.position(t),c=p>=X,l=o.y(p,c),h=c?G:z,d=[];for(let b=h[4]+2;b<=p;b+=2)d.push(b);for(let b=h[0]-2;b>=p;b-=2)d.push(b);r.strokeStyle=n,r.lineWidth=1;for(const b of d)this.hline(e-a*1.9,e+a*1.9,o.y(b,c));r.fillStyle=n,r.globalAlpha=.35;const u=Math.max(e+a,s);r.fillRect(e,l-a*.55,u-e,a*1.1),r.globalAlpha=1,r.beginPath(),r.ellipse(e,l,a*1.3,a*.9,-.35,0,Math.PI*2),r.fill();const f=js[t.alter];f&&(r.font=`${Math.round(a*3.8)}px "Noto Music", "Segoe UI Symbol", "Apple Symbols", serif`,r.textAlign="right",r.textBaseline="middle",r.fillText(f,e-a*1.6,l))}drawClefs(t){const{ctx:e}=this;e.fillStyle=O.background,e.fillRect(0,0,t.left,this.height),e.strokeStyle=O.line,e.lineWidth=1;for(const n of G)this.hline(t.step,t.left,t.y(n,!0));for(const n of z)this.hline(t.step,t.left,t.y(n,!1));e.beginPath(),e.moveTo(t.step+.5,t.y(G[4],!0)),e.lineTo(t.step+.5,t.y(z[0],!1)),e.stroke(),e.fillStyle=O.clef,e.textAlign="left",e.textBaseline="alphabetic";const s=n=>`${Math.round(n)}px "Noto Music", "Segoe UI Symbol", "Apple Symbols", serif`;e.font=s(t.step*8.5),e.fillText("𝄞",t.step*1.8,t.y(30,!0)+t.step*1.6),e.font=s(t.step*7.2),e.fillText("𝄢",t.step*1.8,t.y(24,!1)+t.step*2.6)}hline(t,e,s){const n=Math.round(s)+.5;this.ctx.beginPath(),this.ctx.moveTo(t,n),this.ctx.lineTo(e,n),this.ctx.stroke()}}const zs=["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"],Ks=25,Xs=.3,Ys=80/127,Ws={off:"MIDI off",connecting:"MIDI: waiting for permission",unsupported:"MIDI needs Chrome, Edge or Firefox, over HTTPS",denied:"MIDI blocked: allow it in the site settings",failed:"MIDI unavailable on this computer","no-device":"MIDI: plug in a keyboard",busy:"MIDI keyboard used by another program"},Zt="sodorpiano.staff",qt="sodorpiano.view",Js=.2;class Zs{constructor(t){this.midiState="off",this.midiDevices=[],this.loadingSamples=!1,this.samplesReady=Promise.resolve(),this.soundType="grand",this.activeKeys=new Set,this.isAutoPlaying=!1,this.tempoMultiplier=1,this.stopAutoPlayRequested=!1,this.currentScore=null,this.keyElements=new Map,this.staffVisible=!0,this.staffFrame=0,this.fullView=!1,this.notation=null,this.engraved=null,this.engraving=null,this.shownScore=null,this.scorePosition=0,this.scoreClockTime=0,this.container=t,this.audio=new te,this.midi=new ts({noteOn:(e,s,n)=>this.noteOn(e,s,n),noteOff:(e,s)=>this.noteOff(e,s),pedal:(e,s)=>this.setPedal(e,s),releaseAll:()=>{[...this.activeKeys].forEach(e=>this.noteOff(e)),this.setPedal(!1)},stateChange:(e,s)=>{this.midiState=e,this.midiDevices=s,this.updateMidi()}}),this.staffVisible=Qs(),this.fullView=Qt(qt)==="full",this.render()}setSoundType(t){this.soundType=t,this.updateUI()}setPedal(t,e=performance.now()){this.audio.setPedal(t),this.recordPanel.pedal(t,e);const s=this.container.querySelector("#sp-pedal-btn");s.classList.toggle("sp-pedal-on",t),s.setAttribute("aria-pressed",String(t))}async connectMidi(){this.audio.currentTime,await this.midi.connect(),this.midi.active&&(this.loadingSamples=!0,this.updateMidi(),this.samplesReady=this.audio.preloadKeyboard(),await this.samplesReady,this.loadingSamples=!1,this.updateMidi())}disconnectMidi(){this.midi.disconnect()}updateMidi(){const t=this.container.querySelector("#sp-midi-btn"),e=this.container.querySelector("#sp-midi-dot"),s=this.container.querySelector("#sp-midi-status"),n=this.midiState,o=n==="connected";t.disabled=n==="connecting",t.classList.toggle("sp-midi-on",this.midi.active),t.setAttribute("aria-pressed",String(this.midi.active)),this.container.querySelector("#sp-midi-label").textContent=this.midi.active?"Disconnect MIDI":"Connect MIDI",e.className=`sp-status-dot ${o?"sp-green":n==="off"?"sp-grey":"sp-amber"}`,s.textContent=n==="connected"?`MIDI: ${this.midiDevices.join(", ")}${this.loadingSamples?" (loading sounds…)":""}`:Ws[n]}async loadMusicXml(t){try{return this.currentScore={...zt(t),source:{format:"musicxml",text:t}},this.showScore(this.currentScore),this.updateUI(),this.currentScore}catch(e){throw console.error("Failed to parse MusicXML:",e),e}}async loadScoreFile(t){try{return this.currentScore=await ze(t),this.showScore(this.currentScore),this.updateUI(),this.currentScore}catch(e){throw console.error("Failed to load score:",e),e}}async playScore(t){const e=t||this.currentScore;if(!e||this.isAutoPlaying||this.recordPanel.active)return;this.isAutoPlaying=!0,this.stopAutoPlayRequested=!1,this.updateUI();const s=e.notes;this.soundType==="grand"&&await this.audio.preloadGrand(s);const n=Math.max(0,...s.map(r=>r.time+(r.duration??.8)));this.showScore(e),this.scorePosition=-.1,this.scoreClockTime=this.audio.currentTime,this.drawStaff();let o=0;await new Promise(r=>{const a=()=>{if(this.stopAutoPlayRequested){clearInterval(p),r();return}const c=this.audio.currentTime;this.scorePosition+=(c-this.scoreClockTime)*this.tempoMultiplier,this.scoreClockTime=c;const l=this.scorePosition,h=l+Xs*this.tempoMultiplier;for(;o<s.length&&s[o].time<=h;){const d=s[o++],u=c+(d.time-l)/this.tempoMultiplier;this.playNote(d.keyIndex,(d.duration||.8)/this.tempoMultiplier,d.velocity??Ys,u)}o>=s.length&&l>=n&&(clearInterval(p),r())},p=setInterval(a,Ks);a()}),this.stopAutoPlayRequested&&this.audio.dampAll(),this.isAutoPlaying=!1,this.scorePosition=0,this.drawStaff(),this.updateUI()}stopScore(){this.stopAutoPlayRequested=!0,this.audio.dampAll()}playNote(t,e=2.5,s=.8,n){if(this.audio.playNote(t,this.soundType,e,s,n),n===void 0)this.recordPanel.strike(t,s,e,performance.now()),this.highlightKey(t),this.showLiveNote(t);else{const o=Math.max(0,(n-this.audio.currentTime)*1e3);setTimeout(()=>this.highlightKey(t),o)}}noteOn(t,e=.8,s=performance.now()){var n;this.activeKeys.add(t),this.audio.noteOn(t,this.soundType,e),this.recordPanel.noteOn(t,e,s),(n=this.keyElements.get(t))==null||n.classList.add("sp-active"),this.showLiveNote(t)}noteOff(t,e=performance.now()){var s;this.activeKeys.delete(t),this.audio.noteOff(t),this.recordPanel.noteOff(t,e),(s=this.keyElements.get(t))==null||s.classList.remove("sp-active")}showLiveNote(t){this.staff.addLiveNote(t,performance.now()/1e3),this.drawStaff()}showScore(t){this.shownScore=t,this.staff.setScore(t),this.scorePosition=0,this.updateView()}updateView(){const t=this.container.querySelector("#sp-staff"),e=this.container.querySelector("#sp-notation"),s=this.container.querySelector("#sp-notation-status"),n=this.container.querySelector("#sp-view-btn");n.textContent=this.fullView?"Full score":"Simple staff",n.classList.toggle("sp-staff-on",this.fullView);const o=this.shownScore,r=this.fullView&&!!(o!=null&&o.source),a=r&&this.engraved===o;t.classList.toggle("sp-staff-full",r),e.style.display=r?"":"none",this.container.querySelector("#sp-staff-canvas").style.display=r?"none":"",s.style.display=a?"none":"",r&&!a&&this.engraving!==o&&this.staffVisible&&this.engrave(o),this.drawStaff()}async engrave(t){const e=this.container.querySelector("#sp-notation-status"),s=this.container.querySelector("#sp-notation-sheet");this.engraving=t,e.textContent="Engraving the score…";try{if(!this.notation){const{NotationView:n}=await ne(async()=>{const{NotationView:o}=await import("./notation-Dce3IWfb.js");return{NotationView:o}},__vite__mapDeps([0,1]));this.notation=new n(this.container.querySelector("#sp-notation"),s)}await new Promise(n=>setTimeout(n,30)),await this.notation.load(t),this.engraving===t&&(this.engraved=t)}catch(n){console.error("[SodorPiano] engraving failed:",n),this.engraving===t&&(e.textContent="The full score cannot be shown for this file.");return}finally{this.engraving===t&&(this.engraving=null)}this.updateView()}staffPosition(){return this.isAutoPlaying?this.scorePosition+(this.audio.currentTime-this.scoreClockTime)*this.tempoMultiplier:this.scorePosition}drawStaff(){if(!this.staffVisible||this.staffFrame)return;const t=()=>{if(this.staffFrame=0,!this.staffVisible)return;const e=performance.now()/1e3;if(this.notation&&this.fullView&&this.shownScore&&this.engraved===this.shownScore){const s=this.container.querySelector("#sp-notation");this.notation.draw(this.staffPosition(),s.clientWidth*Js,this.isAutoPlaying,.12*this.tempoMultiplier)}else this.staff.draw(this.staffPosition(),e);(this.isAutoPlaying||this.staff.hasLiveNotes(e))&&(this.staffFrame=requestAnimationFrame(t))};this.staffFrame=requestAnimationFrame(t)}setStaffVisible(t,e=!0){if(this.staffVisible=t,e)try{localStorage.setItem(Zt,t?"1":"0")}catch{}const s=this.container.querySelector("#sp-staff"),n=this.container.querySelector("#sp-staff-btn");s.style.display=t?"":"none",this.container.querySelector("#sp-view-btn").style.display=t?"":"none",n.classList.toggle("sp-staff-on",t),n.setAttribute("aria-pressed",String(t)),this.updateView()}setFullView(t){this.fullView=t;try{localStorage.setItem(qt,t?"full":"simple")}catch{}this.updateView()}highlightKey(t){const e=this.keyElements.get(t);e&&(e.classList.contains("sp-black-key"),e.classList.add("sp-active"),setTimeout(()=>{this.activeKeys.has(t)||e.classList.remove("sp-active")},250))}velocityFromPoint(t,e){const s=(t-e.top)/e.height,n=1-Math.max(0,Math.min(1,s));return Math.max(.06,Math.min(1,n))}render(){this.container.innerHTML=`
      <style>
        .sp-root {
          display: flex;
          flex-direction: column;
          width: 100%;
          height: 100%;
          background: #020617;
          border-radius: 40px;
          overflow: hidden;
          border: 4px solid #1e293b;
          box-shadow: 0 25px 50px -12px rgba(0,0,0,0.6);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          user-select: none;
          box-sizing: border-box;
        }
        .sp-root *, .sp-root *::before, .sp-root *::after {
          box-sizing: border-box;
        }

        /* Top Console */
        .sp-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 24px;
          background: linear-gradient(to bottom, #0f172a, #020617);
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }
        .sp-header-left {
          display: flex;
          align-items: center;
          gap: 16px;
        }
        .sp-icon {
          width: 40px;
          height: 40px;
          background: #db2777;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          box-shadow: 0 4px 6px rgba(0,0,0,0.3);
          transition: background 0.3s;
        }
        .sp-icon.sp-playing {
          background: #10b981;
          animation: sp-pulse 2s infinite;
        }
        @keyframes sp-pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        .sp-icon svg {
          width: 24px;
          height: 24px;
        }
        .sp-title {
          font-size: 22px;
          font-weight: 900;
          color: white;
          line-height: 1.1;
        }
        .sp-subtitle {
          font-size: 10px;
          font-weight: 700;
          color: #64748b;
          text-transform: uppercase;
          letter-spacing: 0.3em;
          margin-top: 4px;
        }
        .sp-controls-row {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 16px;
          margin-top: 8px;
        }
        .sp-sound-btns {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .sp-sound-btn {
          padding: 6px 12px;
          border-radius: 8px;
          font-size: 10px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          cursor: pointer;
          transition: all 0.2s;
          background: #1e293b;
          color: #94a3b8;
          border: 1px solid rgba(255,255,255,0.05);
        }
        .sp-sound-btn:hover {
          background: #334155;
          color: #e2e8f0;
        }
        .sp-sound-btn.sp-selected {
          background: #db2777;
          color: white;
          border-color: #f472b6;
          box-shadow: 0 0 15px rgba(236,72,153,0.4);
        }
        .sp-action-group {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 8px;
          border-left: 1px solid rgba(255,255,255,0.1);
          padding-left: 16px;
        }
        .sp-btn {
          padding: 6px 16px;
          border-radius: 8px;
          font-size: 10px;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          cursor: pointer;
          transition: all 0.2s;
          display: flex;
          align-items: center;
          gap: 8px;
          border: 1px solid rgba(255,255,255,0.05);
        }
        .sp-btn svg { width: 12px; height: 12px; }
        .sp-btn-import {
          background: #1e293b;
          color: #cbd5e1;
        }
        .sp-btn-import:hover { background: #334155; }
        .sp-btn-play {
          background: #059669;
          color: white;
          box-shadow: 0 4px 6px rgba(5,150,105,0.2);
        }
        .sp-btn-play:hover { background: #10b981; }
        .sp-btn-stop {
          background: #dc2626;
          color: white;
          box-shadow: 0 4px 6px rgba(220,38,38,0.2);
        }
        .sp-btn-stop:hover { background: #ef4444; }
        .sp-btn-pedal {
          background: #1e293b;
          color: #cbd5e1;
        }
        .sp-btn-pedal:hover { background: #334155; }
        .sp-btn-pedal.sp-pedal-on {
          background: #34d399;
          color: #052e16;
          box-shadow: 0 0 15px rgba(52,211,153,0.5);
        }
        .sp-btn-exit {
          padding: 8px 24px;
          background: #1e293b;
          color: white;
          font-weight: 900;
          border-radius: 8px;
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          cursor: pointer;
          border: 1px solid rgba(255,255,255,0.1);
          transition: all 0.2s;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .sp-btn-exit:hover { background: #7f1d1d; }
        .sp-btn-exit svg { width: 16px; height: 16px; }

        .sp-knob-group {
          display: flex;
          align-items: center;
          gap: 6px;
          border-left: 1px solid rgba(255,255,255,0.1);
          padding-left: 16px;
        }
        .sp-knob-label {
          font-size: 9px;
          font-weight: 700;
          color: #64748b;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          min-width: 32px;
        }
        .sp-knob-btn {
          width: 24px;
          height: 24px;
          border-radius: 6px;
          background: #1e293b;
          color: #94a3b8;
          border: 1px solid rgba(255,255,255,0.05);
          cursor: pointer;
          font-size: 16px;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
          line-height: 1;
          padding: 0;
        }
        .sp-knob-btn:hover {
          background: #334155;
          color: #e2e8f0;
        }
        .sp-knob-value {
          font-size: 11px;
          font-weight: 700;
          color: #e2e8f0;
          min-width: 36px;
          text-align: center;
        }

        /* Piano Bed */
        .sp-piano-bed {
          flex: 1;
          background: #0f172a;
          padding: 8px 24px 24px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        .sp-staff {
          position: relative;
          height: clamp(110px, 26vh, 230px);
          margin-bottom: 10px;
          border-radius: 12px;
          overflow: hidden;
          background: #0b1224;
          box-shadow: inset 0 2px 4px rgba(0,0,0,0.3);
        }
        .sp-staff canvas {
          display: block;
          width: 100%;
          height: 100%;
        }
        .sp-staff.sp-staff-full {
          height: clamp(150px, 34vh, 320px);
          background: #fbfaf4;
        }
        .sp-notation {
          position: absolute;
          inset: 0;
          overflow: hidden;
        }
        .sp-notation-sheet {
          position: absolute;
          left: 0;
          top: 0;
          transform-origin: 0 0;
          will-change: transform;
        }
        .sp-notation-playhead {
          position: absolute;
          top: 0;
          bottom: 0;
          left: 20%;
          width: 2px;
          background: rgba(219,39,119,0.75);
          pointer-events: none;
        }
        .sp-notation-status {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.1em;
          color: #475569;
          background: #fbfaf4;
        }
        .sp-btn-midi {
          background: #1e293b;
          color: #cbd5e1;
        }
        .sp-btn-midi:hover { background: #334155; }
        .sp-btn-midi:disabled { opacity: 0.5; cursor: default; }
        .sp-btn-midi.sp-midi-on {
          background: #3b82f6;
          color: white;
          box-shadow: 0 0 15px rgba(59,130,246,0.5);
        }
        .sp-btn-record {
          background: #1e293b;
          color: #cbd5e1;
        }
        .sp-btn-record:hover { background: #334155; }
        .sp-btn-record svg { color: #ef4444; }
        .sp-btn-record[aria-expanded="true"] { border-color: #ef4444; }
        .sp-btn:disabled { opacity: 0.5; cursor: default; }
        .sp-btn-staff {
          background: #1e293b;
          color: #cbd5e1;
        }
        .sp-btn-staff:hover { background: #334155; }
        .sp-btn-staff.sp-staff-on {
          background: #6366f1;
          color: white;
          box-shadow: 0 0 15px rgba(99,102,241,0.45);
        }
        .sp-keys-frame {
          width: 100%;
          aspect-ratio: 52/9;
          background: #1e293b;
          border-radius: 12px;
          padding: 4px;
          box-shadow: inset 0 2px 4px rgba(0,0,0,0.3);
          overflow: hidden;
        }
        .sp-keys-inner {
          position: relative;
          width: 100%;
          height: 100%;
        }
        .sp-white-keys {
          display: flex;
          height: 100%;
        }
        .sp-white-key {
          flex: 1;
          position: relative;
          border-radius: 0 0 6px 6px;
          border-left: 1px solid rgba(148,163,184,0.6);
          border-right: 1px solid rgba(148,163,184,0.6);
          cursor: pointer;
          background: #f8f8f2;
          box-shadow: inset 0 -3px 4px rgba(0,0,0,0.08), 0 2px 4px rgba(0,0,0,0.1);
          transition: background 0.08s;
        }
        .sp-white-key:hover { background: #f0f0ea; }
        .sp-white-key:active { background: #e8e8e0; }
        .sp-white-key.sp-active {
          background: #fce7f3;
          box-shadow: inset 0 -2px 3px rgba(219,39,119,0.15), 0 2px 4px rgba(0,0,0,0.1);
        }
        .sp-key-label {
          position: absolute;
          bottom: 8px;
          left: 0;
          width: 100%;
          text-align: center;
          pointer-events: none;
          opacity: 0.4;
          font-size: 7px;
          font-weight: 900;
          color: #0f172a;
          text-transform: uppercase;
        }
        .sp-black-key {
          position: absolute;
          top: 0;
          height: 62%;
          border-radius: 0 0 4px 4px;
          cursor: pointer;
          z-index: 2;
          background: linear-gradient(to bottom, #333, #222, #111);
          box-shadow: 2px 5px 8px rgba(0,0,0,0.6), inset 0 -1px 2px rgba(255,255,255,0.05);
          transition: background 0.08s;
        }
        .sp-black-key:hover {
          background: linear-gradient(to bottom, #3a3a3a, #2a2a2a, #1a1a1a);
        }
        .sp-black-key:active {
          background: linear-gradient(to bottom, #2a2a2a, #1a1a1a, #0a0a0a);
        }
        .sp-black-key.sp-active {
          background: linear-gradient(to bottom, #f472b6, #ec4899, #be185d);
          box-shadow: 0 2px 4px rgba(0,0,0,0.4), 0 0 15px rgba(236,72,153,0.8);
        }

        /* Bottom Status Bar */
        .sp-footer {
          padding: 24px;
          background: rgba(2,6,23,0.8);
          border-top: 1px solid rgba(255,255,255,0.05);
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 48px;
        }
        .sp-status-item {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .sp-status-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          animation: sp-pulse 2s infinite;
        }
        .sp-status-dot.sp-green { background: #10b981; }
        .sp-status-dot.sp-blue { background: #3b82f6; }
        .sp-status-dot.sp-pink { background: #ec4899; }
        .sp-status-dot.sp-amber { background: #f59e0b; }
        .sp-status-dot.sp-grey { background: #475569; animation: none; }
        .sp-status-label {
          font-size: 10px;
          font-weight: 700;
          color: #64748b;
          text-transform: uppercase;
          letter-spacing: 0.15em;
        }

        @media (max-width: 768px) {
          .sp-header { padding: 12px; flex-wrap: wrap; gap: 8px; }
          .sp-title { font-size: 16px; }
          .sp-piano-bed { padding: 4px 8px 8px; }
          .sp-footer { padding: 12px; gap: 24px; }
          .sp-action-group, .sp-knob-group { border-left: none; padding-left: 0; }
        }
      </style>
      <div class="sp-root">
        <div class="sp-header">
          <div class="sp-header-left">
            <div class="sp-icon" id="sp-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>
              </svg>
            </div>
            <div>
              <div class="sp-title" id="sp-title">SODOR PIANO STUDIO</div>
              <div class="sp-subtitle" id="sp-subtitle">Integrated Synthesis System</div>
              <div class="sp-controls-row">
                <div class="sp-sound-btns" id="sp-sound-selector"></div>
                <div class="sp-knob-group">
                  <span class="sp-knob-label">Vol</span>
                  <button class="sp-knob-btn" id="sp-vol-down">&minus;</button>
                  <span class="sp-knob-value" id="sp-vol-value">80%</span>
                  <button class="sp-knob-btn" id="sp-vol-up">+</button>
                </div>
                <div class="sp-knob-group">
                  <span class="sp-knob-label">Tempo</span>
                  <button class="sp-knob-btn" id="sp-tempo-down">&minus;</button>
                  <span class="sp-knob-value" id="sp-tempo-value">1.0&times;</span>
                  <button class="sp-knob-btn" id="sp-tempo-up">+</button>
                </div>
                <div class="sp-action-group">
                  <input type="file" id="sp-xml-import" style="display:none" accept="${Ge}">
                  <button class="sp-btn sp-btn-pedal" id="sp-pedal-btn">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M4 10h16"/><path d="M6 10v6h4v-6"/><circle cx="18" cy="13" r="3"/><circle cx="18" cy="13" r="1" fill="currentColor" stroke="none"/>
                    </svg>
                    Pedal
                  </button>
                  <button class="sp-btn sp-btn-midi" id="sp-midi-btn" title="Play from a MIDI keyboard">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <rect x="2" y="6" width="20" height="12" rx="2"/><path d="M7 6v7"/><path d="M12 6v7"/><path d="M17 6v7"/>
                    </svg>
                    <span id="sp-midi-label"></span>
                  </button>
                  <button class="sp-btn sp-btn-record" id="sp-record-btn" title="Record what is played, as sheet music or MIDI" aria-expanded="false">
                    <svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><circle cx="12" cy="12" r="8"/></svg>
                    Record
                  </button>
                  <button class="sp-btn sp-btn-staff" id="sp-staff-btn" title="Show or hide the scrolling staff">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                      <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><line x1="3" y1="14" x2="21" y2="14"/><line x1="3" y1="18" x2="21" y2="18"/><circle cx="14" cy="12" r="2" fill="currentColor" stroke="none"/>
                    </svg>
                    Staff
                  </button>
                  <button class="sp-btn sp-btn-staff" id="sp-view-btn" title="Switch between the simple staff and the full score">Simple staff</button>
                  <button class="sp-btn sp-btn-import" id="sp-import-btn">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
                    </svg>
                    Import XML
                  </button>
                  <button class="sp-btn sp-btn-play" id="sp-play-btn" style="display:none">
                    <svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                    Play Song
                  </button>
                  <button class="sp-btn sp-btn-stop" id="sp-stop-btn" style="display:none">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                    </svg>
                    Stop
                  </button>
                </div>
              </div>
              <div id="sp-record-panel"></div>
            </div>
          </div>
        </div>

        <div class="sp-piano-bed">
          <div class="sp-staff" id="sp-staff">
            <canvas id="sp-staff-canvas"></canvas>
            <div class="sp-notation" id="sp-notation" style="display:none">
              <div class="sp-notation-sheet" id="sp-notation-sheet"></div>
              <div class="sp-notation-playhead"></div>
              <div class="sp-notation-status" id="sp-notation-status"></div>
            </div>
          </div>
          <div class="sp-keys-frame">
            <div class="sp-keys-inner" id="sp-keys-bed">
              <div class="sp-white-keys" id="sp-white-keys"></div>
            </div>
          </div>
        </div>

        <div class="sp-footer">
          <div class="sp-status-item">
            <div class="sp-status-dot sp-green"></div>
            <span class="sp-status-label">A0 Range Limit</span>
          </div>
          <div class="sp-status-item">
            <div class="sp-status-dot sp-blue"></div>
            <span class="sp-status-label">Multi-Touch Ready</span>
          </div>
          <div class="sp-status-item">
            <div class="sp-status-dot sp-pink"></div>
            <span class="sp-status-label">C8 Range Limit</span>
          </div>
          <div class="sp-status-item" role="status">
            <div class="sp-status-dot" id="sp-midi-dot"></div>
            <span class="sp-status-label" id="sp-midi-status"></span>
          </div>
        </div>
      </div>
    `,this.staff=new Gs(this.container.querySelector("#sp-staff-canvas")),this.recordPanel=new Us(this.container.querySelector("#sp-record-panel"),this.audio,{ready:()=>this.samplesReady,started:()=>{this.stopScore(),this.showScore(null),this.updateUI()},finished:t=>{t&&(this.currentScore=t),this.showScore(this.currentScore),this.updateUI()}}),this.recordPanel.open=!1,this.setupEvents(),this.renderKeys(),this.renderSoundSelector(),this.updateMidi(),this.setStaffVisible(this.staffVisible,!1),typeof ResizeObserver<"u"&&new ResizeObserver(()=>{var t;(t=this.notation)==null||t.fit(),this.drawStaff()}).observe(this.container.querySelector("#sp-staff"))}setupEvents(){const t=this.container.querySelector("#sp-import-btn"),e=this.container.querySelector("#sp-xml-import"),s=this.container.querySelector("#sp-play-btn"),n=this.container.querySelector("#sp-stop-btn");t.onclick=()=>e.click(),e.onchange=async f=>{const b=f.target.files[0];if(e.value="",!!b)try{await this.loadScoreFile(b)}catch(x){alert(`Cannot read ${b.name}: ${x instanceof Error?x.message:x}`)}};const o=this.container.querySelector("#sp-record-btn");o.onclick=()=>{this.recordPanel.open=!this.recordPanel.open||this.recordPanel.active,o.setAttribute("aria-expanded",String(this.recordPanel.open))};const r=this.container.querySelector("#sp-staff-btn");r.onclick=()=>this.setStaffVisible(!this.staffVisible);const a=this.container.querySelector("#sp-view-btn");a.onclick=()=>this.setFullView(!this.fullView),s.onclick=()=>this.playScore(),n.onclick=()=>this.stopScore();const p=this.container.querySelector("#sp-pedal-btn");p.onclick=()=>this.setPedal(!this.audio.pedal);const c=this.container.querySelector("#sp-midi-btn");c.onclick=()=>this.midi.active?this.disconnectMidi():this.connectMidi();const l=this.container.querySelector("#sp-vol-down"),h=this.container.querySelector("#sp-vol-up"),d=this.container.querySelector("#sp-tempo-down"),u=this.container.querySelector("#sp-tempo-up");l.onclick=()=>{this.audio.volume=Math.round((this.audio.volume-.1)*10)/10,this.updateUI()},h.onclick=()=>{this.audio.volume=Math.round((this.audio.volume+.1)*10)/10,this.updateUI()},d.onclick=()=>{this.tempoMultiplier=Math.max(.25,Math.round((this.tempoMultiplier-.25)*4)/4),this.updateUI()},u.onclick=()=>{this.tempoMultiplier=Math.min(2,Math.round((this.tempoMultiplier+.25)*4)/4),this.updateUI()}}renderKeys(){const t=this.container.querySelector("#sp-white-keys"),e=this.container.querySelector("#sp-keys-bed");t.innerHTML="",this.keyElements.clear();let s=0;const n=[],o=[];for(let a=0;a<88;a++){const p=(a+9)%12,c=zs[p],l=Math.floor((a+9)/12);c.includes("#")?o.push({i:a,noteName:c,octave:l,whiteBefore:s}):(n.push({i:a,noteName:c,octave:l}),s++)}n.forEach(a=>{const p=document.createElement("div");if(p.className="sp-white-key",p.onmousedown=c=>this.playNote(a.i,2.5,this.velocityFromPoint(c.clientY,p.getBoundingClientRect())),p.ontouchstart=c=>{c.preventDefault(),this.playNote(a.i,2.5,this.velocityFromPoint(c.touches[0].clientY,p.getBoundingClientRect()))},a.noteName==="C"||a.i===0||a.i===87){const c=document.createElement("div");c.className="sp-key-label",c.textContent=`${a.noteName}${a.octave}`,p.appendChild(c)}t.appendChild(p),this.keyElements.set(a.i,p)});const r=1/52*100*.6;o.forEach(a=>{const p=document.createElement("div");p.className="sp-black-key";const c=a.whiteBefore/52*100;p.style.left=`${c-r/2}%`,p.style.width=`${r}%`,p.onmousedown=l=>this.playNote(a.i,2.5,this.velocityFromPoint(l.clientY,p.getBoundingClientRect())),p.ontouchstart=l=>{l.preventDefault(),this.playNote(a.i,2.5,this.velocityFromPoint(l.touches[0].clientY,p.getBoundingClientRect()))},e.appendChild(p),this.keyElements.set(a.i,p)})}renderSoundSelector(){const t=this.container.querySelector("#sp-sound-selector"),e=Object.keys(ut);t.innerHTML=e.map(s=>`<button class="sp-sound-btn ${this.soundType===s?"sp-selected":""}" data-type="${s}">${ut[s].name}</button>`).join(""),t.querySelectorAll("button").forEach(s=>{s.onclick=()=>this.setSoundType(s.getAttribute("data-type"))})}updateUI(){const t=this.container.querySelector("#sp-play-btn"),e=this.container.querySelector("#sp-stop-btn"),s=this.container.querySelector("#sp-title"),n=this.container.querySelector("#sp-subtitle"),o=this.container.querySelector("#sp-icon");this.isAutoPlaying?(o.classList.add("sp-playing"),n.textContent="Automated Performance System"):(o.classList.remove("sp-playing"),n.textContent="Integrated Synthesis System"),this.currentScore&&(t.style.display=this.isAutoPlaying?"none":"flex",e.style.display=this.isAutoPlaying?"flex":"none",s.textContent=this.isAutoPlaying?`PLAYING: ${this.currentScore.title}`:`SCORE: ${this.currentScore.title}`);const r=this.recordPanel.active;r?(s.textContent="RECORDING",t.style.display="none"):this.currentScore||(s.textContent="SODOR PIANO STUDIO"),this.container.querySelector("#sp-import-btn").disabled=r;const a=this.container.querySelector("#sp-vol-value"),p=this.container.querySelector("#sp-tempo-value");a&&(a.textContent=`${Math.round(this.audio.volume*100)}%`),p&&(p.textContent=`${this.tempoMultiplier.toFixed(2).replace(/0$/,"")}×`),this.renderSoundSelector()}}function Qt(i){try{return localStorage.getItem(i)}catch{return null}}function Qs(){const i=Qt(Zt);return i!==null?i==="1":window.innerHeight>=600&&window.innerWidth>=700}function tn(i,t){const e=new URLSearchParams(i).get("score");if(!e)return null;try{const s=new URL(e,t+"/");return s.origin===t?s.href:null}catch{return null}}const _t=document.getElementById("piano-container");if(_t){const i=new Zs(_t),t=tn(location.search,location.origin);t&&fetch(t).then(e=>{if(!e.ok)throw new Error(`HTTP ${e.status}`);return e.blob()}).then(e=>i.loadScoreFile(e)).catch(e=>alert(`Cannot open the score ${t}: ${e instanceof Error?e.message:e}`))}export{Se as G,P as a,I as b,k as c,Re as d,J as f,De as i,qe as p,Ee as r,$e as s};
