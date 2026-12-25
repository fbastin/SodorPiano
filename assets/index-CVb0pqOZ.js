const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/notation-DJX96D5z.js","assets/audio-8rNpz5or.js"])))=>i.map(i=>d[i]);
import{P as St,S as Y}from"./audio-8rNpz5or.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const n of a.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&s(n)}).observe(document,{childList:!0,subtree:!0});function e(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function s(o){if(o.ep)return;o.ep=!0;const a=e(o);fetch(o.href,a)}})();const kt="modulepreload",Mt=function(r){return"/SodorPiano/"+r},W={},At=function(t,e,s){let o=Promise.resolve();if(e&&e.length>0){let n=function(l){return Promise.all(l.map(i=>Promise.resolve(i).then(g=>({status:"fulfilled",value:g}),g=>({status:"rejected",reason:g}))))};document.getElementsByTagName("link");const c=document.querySelector("meta[property=csp-nonce]"),p=(c==null?void 0:c.nonce)||(c==null?void 0:c.getAttribute("nonce"));o=n(e.map(l=>{if(l=Mt(l),l in W)return;W[l]=!0;const i=l.endsWith(".css"),g=i?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${l}"]${g}`))return;const u=document.createElement("link");if(u.rel=i?"stylesheet":kt,i||(u.as="script"),u.crossOrigin="",u.href=l,p&&u.setAttribute("nonce",p),document.head.appendChild(u),i)return new Promise((h,S)=>{u.addEventListener("load",h),u.addEventListener("error",()=>S(new Error(`Unable to preload CSS for ${l}`)))})}))}function a(n){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=n,window.dispatchEvent(c),!c.defaultPrevented)throw n}return o.then(n=>{for(const c of n||[])c.status==="rejected"&&a(c.reason);return t().catch(a)})},ut=()=>({length:0,notes:[],tempos:[],dynamics:[],hairpins:[],pedals:[]}),ft=()=>({forward:!1,backward:0,voltas:[],markers:[],jump:null,sectionEnd:!1}),Et=80/127,Tt=120,ht=2e4,I=1e-6,X={pppppp:1,ppppp:5,pppp:10,ppp:16,pp:33,p:49,mp:64,mf:80,f:96,ff:112,fff:126,ffff:127,fffff:127,ffffff:127},Z={sf:[112,void 0],sfz:[112,void 0],sffz:[126,void 0],fz:[112,void 0],rf:[112,void 0],rfz:[112,void 0],fp:[96,49],sfp:[112,49],sfpp:[112,33],pf:[49,96]};function mt(r,t,e){const s=r.toLowerCase();if(s in X)return{offset:t,velocity:(e??X[s])/127};if(s in Z){const[o,a]=Z[s];return{offset:t,velocity:(e??o)/127,momentary:!0,after:a===void 0?void 0:a/127}}return null}function Nt(r){const t=[];let e=0;return r.forEach((s,o)=>{(s.sectionEnd||o===r.length-1)&&(t.push(...Ct(r,e,o+1)),e=o+1)}),t.slice(0,ht)}function Ct(r,t,e){const s=[],o=Pt(r,t,e),a=o.map((m,f)=>Ot(o,f)),n=Lt(o),c=new Map,p=new Set,l=It(r,t,e);let i=[{start:t,pass:1,done:!1}];const g=()=>i[i.length-1];let u=t;const h=new Map;n.forEach((m,f)=>{m&&!h.has(m)&&r[t+f].backward>0&&h.set(m,l.get(t+f).start)});const S=n.map(m=>h.has(m)?h.get(m):void 0),w=m=>{const f=S[m-t];if(f===void 0)return g().pass;const d=f??u;for(let b=i.length-1;b>=0;b--)if(i[b].start===d)return i[b].pass;return g().pass};let M=null;const v=m=>{const f=[];for(let d=t;d<e;d++)r[d].markers.includes(m)&&f.push(d);return f},y=m=>r.slice(m,e).some(f=>f.backward>0),A=(m,f)=>o[m-t].every(d=>d.includes(f)),C=m=>{let f=0;for(let b=m;b<e&&(b===m||!r[b].forward);b++){const k=r[b].backward;k>0&&(f+=Math.max(0,k-1-(c.get(b)??0)))}const d=g().pass;for(let b=d+1;b<=d+f;b++)if(A(m,b))return!0;return!1};for(let m=t;m<e&&s.length<ht;){const f=r[m],d=!M||M.playRepeats||m>M.from,k=!d||M&&!M.playRepeats&&n[m-t]>0&&n[m-t]===n[M.from-t]?a[m-t]:w(m);if(d&&f.forward&&g().start!==m&&A(m,k)){for(;i.length>1&&g().done;)i.pop();i.push({start:m,pass:1,done:!1})}if(!A(m,k)){if(!d||y(m)){m++;continue}let P=m+1;for(;P<e&&!(o[P-t].length&&A(P,k));)P++;m=P;continue}if(s.push(m),M&&M.until===m&&!(d&&C(m))){if(M.coda===null)break;m=M.coda,M=null,u=m,i=[{start:m,pass:1,done:!1}];continue}const N=f.jump;if(N&&!p.has(m)&&!(d&&C(m))){p.add(m);const P=v(N.to),O=N.to==="start"?t:P.filter(D=>D<=m).pop()??P[0]??null;if(O!==null){const D=N.until==="end"?[]:v(N.until),R=D.find(q=>q>=O)??D[0]??null,K=N.continueAt?v(N.continueAt):[];if(M={from:m,until:R,coda:R===null?null:K.find(q=>q>m)??K[0]??null,playRepeats:N.playRepeats},N.playRepeats&&c.clear(),m=O,u=N.playRepeats?t:O,i=[{start:u,pass:1,done:!1}],N.playRepeats){let q=O;for(;q>t&&!r[q].forward;)q--;r[q].forward&&i.push({start:q,pass:1,done:!1})}continue}}if(d&&f.backward>0){const P=l.get(m),O=P.start??u;let D=i.map(R=>R.start).lastIndexOf(O);if(D<0&&(i.push({start:O,pass:1,done:!1}),D=i.length-1),i=i.slice(0,D+1),(c.get(m)??0)<f.backward-1){if(c.set(m,(c.get(m)??0)+1),g().pass++,g().done=!1,P.nested)for(let R=O+1;R<m;R++)c.delete(R);m=O;continue}g().done=!0}m++}return s}function It(r,t,e){const s=new Map,o=[];let a=null;for(let n=t;n<e;n++)if(r[n].forward&&(o.push(n),a=n),r[n].backward>0){const c=o.pop();s.set(n,c!==void 0?{start:c,nested:!0}:{start:a,nested:!1})}return s}function Pt(r,t,e){const s=Array.from({length:e-t},()=>[]);for(let o=t;o<e;o++)for(const a of r[o].voltas){let n=Math.min(e,o+Math.max(1,a.length));if(a.open&&!r[o].forward){for(let c=o;c<e&&!(c>o&&(r[c].voltas.length||r[c].forward));c++)if(r[c].backward>0){n=Math.max(n,c+1);break}}for(let c=o;c<n;c++)s[c-t].push(a.endings)}return s}function Lt(r){let t=0;return r.map((e,s)=>e.length?s>0&&r[s-1].length?t:++t:0)}function Ot(r,t){if(!r[t].length)return 0;let e=t,s=t;for(;e>0&&r[e-1].length;)e--;for(;s<r.length-1&&r[s+1].length;)s++;return Math.max(...r.slice(e,s+1).flat(2))}function gt(r,t,e,s=t.map((o,a)=>a)){const o=Nt(e),a=Math.max(0,...t.map(v=>v.length)),n=[];for(let v=0;v<a;v++)n.push(Math.max(0,...t.map(y=>{var A;return((A=y[v])==null?void 0:A.length)??0})));const c=[];let p=0;for(const v of o)c.push(p),p+=n[v];const l=[],i=new Map,g=new Map,u=new Map;t.forEach((v,y)=>{const A=s[y];i.has(A)||(i.set(A,[]),g.set(A,[]),u.set(A,[])),o.forEach((C,m)=>{const f=v[C];if(!f)return;const d=c[m];for(const b of f.tempos)l.push({...b,offset:d+b.offset});for(const b of f.dynamics)i.get(A).push({...b,offset:d+b.offset});for(const b of f.hairpins)g.get(A).push({...b,offset:d+b.offset});for(const b of f.pedals)u.get(A).push({...b,offset:d+b.offset})})});const h=Ft(l),S=new Map([...u].map(([v,y])=>[v,Rt(y,p)])),w=new Map;t.forEach((v,y)=>{const A=s[y];w.has(A)||w.set(A,[]),o.forEach((C,m)=>{var f;for(const d of((f=v[C])==null?void 0:f.notes)??[])w.get(A).push({...d,start:c[m]+d.offset})})});const M=[];for(const[v,y]of w){const A=Dt(i.get(v),g.get(v),p),C=S.get(v),m=new Map,f=[];for(const d of[...y].sort((b,k)=>b.start-k.start)){const b=d.start+d.duration*(d.held??1),k=d.tieStop?m.get(d.keyIndex):void 0;if(k&&k.start<=d.start+I)k.release=Math.max(k.release,b);else{const B=Math.max(.05,Math.min(1,A(d.start)*(d.accent??1))),N={keyIndex:d.keyIndex,start:d.start,release:b,velocity:B,letter:d.letter,alter:d.alter};f.push(N),m.set(d.keyIndex,N)}}for(const d of f){const b=h(d.start);M.push({keyIndex:d.keyIndex,time:b,duration:h(C(d.release))-b,hold:h(d.release)-b,velocity:d.velocity,letter:d.letter,alter:d.alter})}}return{id:`imported-${Date.now()}`,title:r,thumbnail:"🎼",notes:M.sort((v,y)=>v.time-y.time),measures:c.map(h),measureOrder:o}}function qt(r,t){let e=Et,s;for(const o of r){if(o.offset>t+I)break;o.momentary?o.after!==void 0&&(e=o.after):e=o.velocity,s=o.momentary&&Math.abs(o.offset-t)<I?o.velocity:void 0}return{level:e,hit:s}}const H=[16,33,49,64,80,96,112,126].map(r=>r/127);function Bt(r,t){const e=.003937007874015748;return t>0?H.find(s=>s>r+e)??1:[...H].reverse().find(s=>s<r-e)??H[0]}function Dt(r,t,e){const s=[...r].sort((i,g)=>i.offset-g.offset),o=s.filter(i=>!i.momentary||i.after!==void 0),a=[],n=i=>{const{level:g,hit:u}=qt(s,i);if(u!==void 0)return u;const h=a.find(S=>i>=S.start-I&&i<S.end-I);return h?h.from+(h.to-h.from)*(i-h.start)/(h.end-h.start):g},c=[];let p=null;const l=[...t].sort((i,g)=>i.offset-g.offset||+(i.kind!=="end")-+(g.kind!=="end"));for(const i of l)p&&i.offset>p.start+I&&c.push({...p,end:i.offset}),i.kind==="end"?p=null:(!p||i.offset>p.start+I)&&(p={kind:i.kind,start:i.offset});p&&e>p.start+I&&c.push({...p,end:e});for(const i of c){const g=n(i.start),u=o.find(v=>v.offset>i.start+I&&v.offset<i.end-I),h=u?u.offset:i.end,S=o.find(v=>Math.abs(v.offset-h)<I),w=i.kind==="cresc"?1:-1,M=S&&Math.sign(S.velocity-g)===w?S.velocity:Bt(g,w);a.push({start:i.start,end:h,from:g,to:M}),S||(s.push({offset:h,velocity:M}),s.sort((v,y)=>v.offset-y.offset))}return n}function Rt(r,t){const e=[];let s=null;for(const o of[...r].sort((a,n)=>a.offset-n.offset||Number(a.down)-Number(n.down)))o.down&&s===null&&(s=o.offset),!o.down&&s!==null&&(e.push([s,o.offset]),s=null);return s!==null&&e.push([s,t]),o=>{const a=e.find(([n,c])=>o>n+I&&o<c);return a?a[1]:o}}function Ft(r){var s;const t=r.filter(o=>o.bpm>0).sort((o,a)=>o.offset-a.offset),e=[{beat:0,seconds:0,secondsPerBeat:60/(((s=t[0])==null?void 0:s.bpm)??Tt)}];for(const o of t){const a=e[e.length-1],n=a.seconds+(o.offset-a.beat)*a.secondsPerBeat;e.push({beat:o.offset,seconds:n,secondsPerBeat:60/o.bpm})}return o=>{let a=e[0];for(const n of e){if(n.beat>o)break;a=n}return a.seconds+(o-a.beat)*a.secondsPerBeat}}const J={C:0,D:2,E:4,F:5,G:7,A:9,B:11},_t=.125,Q={staccatissimo:.33,spiccato:.33,staccato:.5,"detached-legato":.67,"strong-accent":.67,tenuto:1},tt={accent:1.5,"strong-accent":1.2},bt=(r,t)=>{var e;return((e=r.querySelector(t))==null?void 0:e.textContent)??void 0},F=(r,t,e)=>{const s=parseFloat(bt(r,t)??"");return Number.isFinite(s)?s:e},yt=r=>{var n,c;const e=new DOMParser().parseFromString(r,"text/xml");if(e.querySelector("parsererror"))throw new Error("The file is not valid XML");if(!e.querySelector("score-partwise"))throw new Error(e.querySelector("score-timewise")?"Timewise MusicXML is not supported; export the score as partwise MusicXML":"Not a MusicXML score");const s=((n=e.querySelector("work-title"))==null?void 0:n.textContent)||((c=e.querySelector("movement-title"))==null?void 0:c.textContent)||"Imported Melody",o=Array.from(e.querySelectorAll("part")),a=p=>Array.from(p.children).filter(l=>l.tagName==="measure");return gt(s,o.map(p=>Ut(a(p))),o.length?$t(a(o[0])):[])};function Ut(r){let t=1;return r.map(e=>{const s=ut();let o=0,a=0,n=0,c={};const p=(i,g,u)=>{if(!i)return;const h=g/t,S=parseFloat(i.getAttribute("tempo")??"");S>0&&s.tempos.push({offset:h,bpm:S});const w=parseFloat(i.getAttribute("dynamics")??"");w>=0&&!u.dynamic&&s.dynamics.push({offset:h,velocity:Math.min(1,w*.9/127)});const M=i.getAttribute("damper-pedal");M&&!u.pedal&&s.pedals.push({offset:h,down:M!=="no"})},l=(i,g)=>{const u=g/t,h=i.querySelector(":scope > sound"),S=parseFloat((h==null?void 0:h.getAttribute("dynamics"))??"");let w=!1;for(const v of Array.from(i.querySelectorAll("direction-type > dynamics > *"))){const y=mt(v.tagName,u,S>=0?Math.min(127,S*.9):void 0);y&&(s.dynamics.push(y),w=!0)}for(const v of Array.from(i.querySelectorAll("direction-type > wedge"))){const y=v.getAttribute("type");y==="crescendo"&&s.hairpins.push({offset:u,kind:"cresc"}),y==="diminuendo"&&s.hairpins.push({offset:u,kind:"dim"}),y==="stop"&&s.hairpins.push({offset:u,kind:"end"})}let M=!1;for(const v of Array.from(i.querySelectorAll("direction-type > pedal"))){const y=v.getAttribute("type");(y==="stop"||y==="change")&&s.pedals.push({offset:u,down:!1}),(y==="start"||y==="change"||y==="resume")&&s.pedals.push({offset:u,down:!0}),y==="discontinue"&&s.pedals.push({offset:u,down:!1}),M=!0}p(h,g,{dynamic:w,pedal:M})};for(const i of Array.from(e.children))switch(i.tagName){case"attributes":t=F(i,"divisions",t);break;case"direction":l(i,o+F(i,":scope > offset",0));break;case"sound":p(i,o,{dynamic:!1,pedal:!1});break;case"forward":o+=F(i,"duration",0),a=Math.max(a,o);break;case"backup":o-=F(i,"duration",0);break;case"note":{if(i.querySelector("cue"))break;const g=i.querySelector("grace")!==null,u=i.querySelector("chord")!==null,h=g?0:F(i,":scope > duration",0),S=u?n:o,w=bt(i,"pitch > step");if(i.querySelector("rest")===null&&w&&w in J){const M=F(i,"pitch > octave",4),v=Math.round(F(i,"pitch > alter",0)),y=M*12+J[w]+v-9;y>=0&&y<88&&s.notes.push({keyIndex:y,offset:S/t,duration:g?_t:h/t,tieStop:i.querySelector('tie[type="stop"]')!==null,letter:"CDEFGAB".indexOf(w),alter:v,...u?{...c,...et(i)}:c=et(i)})}!u&&!g&&(n=o,o+=h,a=Math.max(a,o));break}}return s.length=a/t,s})}function et(r){const t={},e=Array.from(r.querySelectorAll("notations > articulations > *")),s=e.some(o=>o.tagName==="tenuto");for(const o of e)o.tagName in Q&&!(s&&o.tagName==="strong-accent")&&(t.held=Math.min(t.held??1,Q[o.tagName])),o.tagName in tt&&(t.accent=Math.max(t.accent??1,tt[o.tagName]));return t}function $t(r){const t=r.map(()=>ft());let e=null;const s=(n,c)=>{e&&(t[e.start].voltas.push({endings:e.endings,length:n-e.start+1,open:c}),e=null)};r.forEach((n,c)=>{const p=t[c];for(const l of Array.from(n.querySelectorAll(":scope > barline"))){const i=l.querySelector("repeat");(i==null?void 0:i.getAttribute("direction"))==="forward"&&(p.forward=!0),(i==null?void 0:i.getAttribute("direction"))==="backward"&&(p.backward=parseInt(i.getAttribute("times")??"",10)||2);const g=l.querySelector("ending");if(!g)continue;const u=g.getAttribute("type");u==="start"?(s(c-1,!1),e={start:c,endings:(g.getAttribute("number")??"1").split(/[\s,]+/).map(h=>parseInt(h,10)).filter(h=>h>0)}):s(c,u==="discontinue")}for(const l of Array.from(n.querySelectorAll("sound"))){const i=l.getAttribute("segno"),g=l.getAttribute("coda"),u=l.getAttribute("tocoda");i!==null&&p.markers.push(`segno:${i}`),g!==null&&p.markers.push(`coda:${g}`),u!==null&&p.markers.push(`tocoda:${u}`),l.getAttribute("fine")!==null&&p.markers.push("fine");const h=l.getAttribute("dalsegno");(l.getAttribute("dacapo")==="yes"||h!==null)&&(p.jump={to:h!==null?`segno:${h}`:"start",until:"end",continueAt:"",playRepeats:!1})}}),s(r.length-1,!0);const o=t.flatMap(n=>n.markers).find(n=>n.startsWith("tocoda:")),a=t.some(n=>n.markers.includes("fine"));for(const n of t)n.jump&&(o?(n.jump.until=o,n.jump.continueAt=`coda:${o.slice(7)}`):a&&(n.jump.until="fine"));return t}const Vt={long:16,breve:8,whole:4,half:2,quarter:1,eighth:.5,"16th":1/4,"32nd":1/8,"64th":1/16,"128th":1/32,"256th":1/64,"512th":1/128,"1024th":1/256},st={"8va":12,"8vb":-12,"15ma":24,"15mb":-24,"22ma":36,"22mb":-36},jt=/^(acciaccatura|appoggiatura|grace\d+(after)?)$/,Ht=.125,zt=21,T=(r,t)=>Array.from(r.children).filter(e=>!t||e.tagName===t),E=(r,t)=>T(r,t)[0],x=(r,t)=>{var e,s;return(s=(e=E(r,t))==null?void 0:e.textContent)==null?void 0:s.trim()},j=r=>{const[t,e]=(r??"").split("/").map(Number);return t&&e?t/e*4:0},Gt=r=>{const{score:t,staffElements:e,staves:s,partOf:o}=Kt(r),a=Number(x(t,"Division"))||480;return gt(Yt(t),s.map(n=>Qt(n,a)),ie(s),e.map((n,c)=>o.get(n.getAttribute("id")??"")??-1-c))};function Kt(r){const t=new DOMParser().parseFromString(r,"text/xml");if(t.querySelector("parsererror"))throw new Error("The file is not valid XML");const e=t.documentElement,s=parseFloat(e.getAttribute("version")??"0");if(e.tagName!=="museScore")throw new Error("Not a MuseScore file");if(s<2)throw new Error("MuseScore 1 files are not supported; open and save the score in a later version of MuseScore");const o=E(e,"Score");if(!o)throw new Error("No score found in the MuseScore file");const{percussion:a,partOf:n}=Wt(o),c=T(o,"Staff").filter(l=>!a.has(l.getAttribute("id")??"")),p=c.map(l=>T(l,"Measure"));return{score:o,staffElements:c,staves:p,partOf:n}}function Yt(r){var e,s,o,a;const t=T(r,"metaTag").find(n=>n.getAttribute("name")==="workTitle");if((e=t==null?void 0:t.textContent)!=null&&e.trim())return t.textContent.trim();for(const n of Array.from(r.querySelectorAll(":scope > Staff > VBox > Text")))if(((s=x(n,"style"))==null?void 0:s.toLowerCase())==="title"){const c=(a=(o=E(n,"text"))==null?void 0:o.textContent)==null?void 0:a.trim();if(c)return c}return"Imported Melody"}function Wt(r){const t=new Set,e=new Map;return T(r,"Part").forEach((s,o)=>{var a;for(const n of T(s,"Staff")){const c=n.getAttribute("id")??"";e.set(c,o),((a=E(n,"StaffType"))==null?void 0:a.getAttribute("group"))==="percussion"&&t.add(c)}}),{percussion:t,partOf:e}}const Xt=[[/staccatissimo/i,.33],[new RegExp("(?<!tenuto)staccato","i"),.5],[/tenutoStaccato|portato/i,.67],[/marcato(?!tenuto)/i,.67],[/tenuto/i,1]],Zt=[[/accent|sforzato/i,1.5],[/marcato/i,1.2]];function Jt(r){const t={};for(const e of T(r,"Articulation")){if(x(e,"play")==="0")continue;const s=x(e,"subtype")??"",o=Xt.filter(([n])=>n.test(s)).map(([,n])=>n);o.length&&(t.held=Math.min(t.held??1,...o));const a=Zt.filter(([n])=>n.test(s)).map(([,n])=>n);a.length&&(t.accent=Math.max(t.accent??1,...a))}return t}function z(r,t,e){const s=E(E(r,"next")??r,"location");return{startMeasure:t,startBeat:e,endMeasure:t+(Number(s&&x(s,"measures"))||0),endBeat:e+j(s&&x(s,"fractions"))}}function Qt(r,t){var i,g;let e=4,s=1,o=0;const a=[],n=[],c=[],p=new Map,l=r.map((u,h)=>{const S=ut(),w=T(u,"voice");let M=0;for(const v of w.length?w:[u]){let y=0;const A=[],C=new Map,m=f=>{const d=x(f,"Tuplet");return d&&C.has(d)?C.get(d):A.reduce((b,k)=>b*k,1)};for(const f of T(v)){switch(f.tagName){case"TimeSig":{const d=Number(x(f,"sigN")),b=Number(x(f,"sigD")),k=Number(x(f,"stretchN")),B=Number(x(f,"stretchD"));s=k&&B?k/B:1,d&&b&&(e=d/b*4/s);break}case"Tempo":{const d=parseFloat(x(f,"tempo")??"");d>0&&S.tempos.push({offset:y,bpm:d*60});break}case"tick":y=Number(f.textContent)/t-o;break;case"location":y+=j(x(f,"fractions"));break;case"Tuplet":{const d=Number(x(f,"normalNotes")),b=Number(x(f,"actualNotes"));if(d&&b){const k=f.getAttribute("id");k?C.set(k,d/b):A.push(d/b)}break}case"endTuplet":A.pop();break;case"Dynamic":{const d=Number(x(f,"velocity")),b=mt(x(f,"subtype")??"",y,d>0?d:void 0);b&&S.dynamics.push(b);break}case"Pedal":case"Ottava":case"HairPin":{const d=f.getAttribute("id");d&&p.set(d,{measure:h,beat:y,element:f});break}case"endSpanner":{const d=p.get(f.getAttribute("id")??"");if(!d)break;p.delete(f.getAttribute("id")??"");const b={startMeasure:d.measure,startBeat:d.beat,endMeasure:h,endBeat:y},k=d.element;k.tagName==="Pedal"&&n.push(b),k.tagName==="Ottava"&&a.push({...b,shift:st[x(k,"subtype")??""]??0}),k.tagName==="HairPin"&&c.push({...b,kind:nt(k)});break}case"Spanner":{const d=E(f,"Ottava");f.getAttribute("type")==="Ottava"&&d&&a.push({...z(f,h,y),shift:st[x(d,"subtype")??""]??0}),f.getAttribute("type")==="Pedal"&&E(f,"Pedal")&&n.push(z(f,h,y));const b=E(f,"HairPin");f.getAttribute("type")==="HairPin"&&b&&c.push({...z(f,h,y),kind:nt(b)});break}case"Rest":case"Chord":{const d=T(f).some(k=>jt.test(k.tagName)),b=d?0:se(f,e*s,m(f))/s;if(f.tagName==="Chord")for(const k of T(f,"Note")){if(x(k,"play")==="0")continue;const B=Number(x(k,"pitch"));Number.isFinite(B)&&S.notes.push({keyIndex:B-zt,offset:y,duration:d?Ht:b,tieStop:oe(k),...ee(k),...Jt(f)})}y+=b;break}}M=Math.max(M,y)}}return S.length=j(u.getAttribute("len")??void 0)||e||M,o+=S.length,S});ne(l,a);for(const u of n){(i=l[u.startMeasure])==null||i.pedals.push({offset:u.startBeat,down:!0});const h=ot(l,u);l[h.measure].pedals.push({offset:h.beat,down:!1})}for(const u of c){(g=l[u.startMeasure])==null||g.hairpins.push({offset:u.startBeat,kind:u.kind});const h=ot(l,u);l[h.measure].hairpins.push({offset:h.beat,kind:"end"})}for(const u of l)u.notes=u.notes.filter(h=>h.keyIndex>=0&&h.keyIndex<88);return l}function ot(r,t){let e=Math.min(t.endMeasure,r.length),s=e<r.length?t.endBeat:0;for(;e>t.startMeasure&&s<=0;)e--,s+=r[e].length;return{measure:e,beat:s}}const nt=r=>Number(x(r,"subtype")??0)%2===0?"cresc":"dim",te=[3,0,4,1,5,2,6];function ee(r){const t=Number(x(r,"tpc"));return Number.isInteger(t)?{letter:te[((t+1)%7+7)%7],alter:Math.floor((t+1)/7)-2}:{}}function se(r,t,e=1){const s=j(x(r,"duration"));if(s)return s;const o=x(r,"durationType")??"quarter";if(o==="measure")return t;const a=Vt[o]??1,n=Number(x(r,"dots"))||0;return a*(2-Math.pow(2,-n))*e}function oe(r){return T(r,"Spanner").some(t=>t.getAttribute("type")==="Tie"&&E(t,"prev"))||E(r,"endSpanner")!==void 0}function ne(r,t){const e=(s,o,a,n)=>s<a||s===a&&o<n;r.forEach((s,o)=>{for(const a of s.notes)for(const n of t)!e(o,a.offset,n.startMeasure,n.startBeat)&&e(o,a.offset,n.endMeasure,n.endBeat)&&(a.keyIndex+=n.shift)})}function ie(r){const t=Math.max(0,...r.map(s=>s.length)),e=Array.from({length:t},ft);for(const s of r){const o=new Map;s.forEach((a,n)=>{E(a,"startRepeat")&&(e[n].forward=!0);const c=E(a,"endRepeat");c&&(e[n].backward=parseInt(c.textContent??"",10)||2);for(const l of T(a,"Marker")){const i=x(l,"label");i&&!e[n].markers.includes(i)&&e[n].markers.push(i)}const p=E(a,"Jump");p&&x(p,"jumpTo")&&(e[n].jump={to:x(p,"jumpTo"),until:x(p,"playUntil")||"end",continueAt:x(p,"continueAt")??"",playRepeats:x(p,"playRepeats")==="1"});for(const l of T(a)){l.tagName==="Volta"&&l.getAttribute("id")&&o.set(l.getAttribute("id"),{start:n,endings:rt(l),isOpen:it(l)});const i=l.tagName==="endSpanner"?o.get(l.getAttribute("id")??""):void 0;if(i){o.delete(l.getAttribute("id"));const u=(!T(a).slice(0,T(a).indexOf(l)).some(h=>h.tagName==="Chord"||h.tagName==="Rest")?n:n+1)-i.start;u>0&&e[i.start].voltas.push({endings:i.endings,length:u,open:i.isOpen})}}for(const l of Array.from(a.querySelectorAll(':scope > voice > Spanner[type="Volta"], :scope > Spanner[type="Volta"]'))){const i=E(l,"Volta");if(!i)continue;const g=E(E(l,"next")??l,"location"),u=Math.max(1,Number(g&&x(g,"measures"))||1);e[n].voltas.push({endings:rt(i),length:u,open:it(i)})}for(let l=a;l&&(l===a||l.tagName!=="Measure");l=l.nextElementSibling)T(l,"LayoutBreak").some(i=>x(i,"subtype")==="section")&&(e[n].sectionEnd=!0)})}return e}const it=r=>x(r,"endHookType")!=="1",rt=r=>(x(r,"endings")??"1").split(/[\s,]+/).map(t=>parseInt(t,10)).filter(t=>t>0),re=101010256,ae=33639248,ce=67324752,le=r=>r.length>=4&&r[0]===80&&r[1]===75&&r[2]===3&&r[3]===4;class pe{constructor(t){this.bytes=t,this.entries=new Map,this.view=new DataView(t.buffer,t.byteOffset,t.byteLength),this.readCentralDirectory()}get names(){return[...this.entries.keys()]}has(t){return this.entries.has(t)}async readText(t){return vt(await this.read(t))}async read(t){const e=this.entries.get(t);if(!e)throw new Error(`Missing file in archive: ${t}`);const s=e.localOffset;if(this.view.getUint32(s,!0)!==ce)throw new Error(`Corrupt archive entry: ${t}`);const o=s+30+this.view.getUint16(s+26,!0)+this.view.getUint16(s+28,!0),a=this.bytes.subarray(o,o+e.compressedSize);if(e.method===0)return a;if(e.method===8)return de(a);throw new Error(`Unsupported compression method ${e.method} for ${t}`)}readCentralDirectory(){const t=this.findEndOfCentralDirectory(),e=this.view.getUint16(t+10,!0);let s=this.view.getUint32(t+16,!0);const o=new TextDecoder("utf-8");for(let a=0;a<e;a++){if(this.view.getUint32(s,!0)!==ae)throw new Error("Corrupt archive: bad central directory");const n=this.view.getUint16(s+28,!0),c=this.view.getUint16(s+30,!0),p=this.view.getUint16(s+32,!0),l=o.decode(this.bytes.subarray(s+46,s+46+n));this.entries.set(l,{name:l,method:this.view.getUint16(s+10,!0),compressedSize:this.view.getUint32(s+20,!0),localOffset:this.view.getUint32(s+42,!0)}),s+=46+n+c+p}}findEndOfCentralDirectory(){const t=this.bytes.length-22,e=Math.max(0,t-65535);for(let s=t;s>=e;s--)if(this.view.getUint32(s,!0)===re)return s;throw new Error("Not a valid ZIP archive")}}async function de(r){const t=new Blob([r]).stream().pipeThrough(new DecompressionStream("deflate-raw"));return new Uint8Array(await new Response(t).arrayBuffer())}function vt(r){return r[0]===255&&r[1]===254?new TextDecoder("utf-16le").decode(r):r[0]===254&&r[1]===255?new TextDecoder("utf-16be").decode(r):new TextDecoder("utf-8").decode(r)}const ue=".musicxml,.xml,.mxl,.mscz,.mscx";async function fe(r){const t=new Uint8Array(await r.arrayBuffer()),e=le(t)?await ge(new pe(t)):vt(t);return he(e)}function he(r){const t=/<museScore[\s>]/.test(r)?"mscx":"musicxml";return{...t==="mscx"?Gt(r):yt(r),source:{format:t,text:r}}}const me=/\.(mscx?|musicxml|xml)$/i;async function ge(r){if(r.has("META-INF/container.xml")){const e=new DOMParser().parseFromString(await r.readText("META-INF/container.xml"),"text/xml"),s=Array.from(e.querySelectorAll("rootfile")).map(o=>o.getAttribute("full-path")??"").find(o=>me.test(o)&&r.has(o));if(s)return r.readText(s)}const t=r.names.find(e=>/\.mscx?$/i.test(e))??r.names.find(e=>/\.(musicxml|xml)$/i.test(e)&&!e.startsWith("META-INF/"));if(!t)throw new Error("No score found in the archive");return r.readText(t)}const G=21,be=9,ye=64,ve=120,we=123;class xe{constructor(t){this.handlers=t,this.access=null,this.heldBy=new Map}get active(){return this.access!==null}async connect(){if(!this.access){if(!navigator.requestMIDIAccess){this.handlers.stateChange("unsupported",[]);return}this.handlers.stateChange("connecting",[]);try{this.access=await navigator.requestMIDIAccess()}catch(t){const e=t.name,s=e==="NotAllowedError"||e==="SecurityError";s||console.error("MIDI initialization failed:",t),this.handlers.stateChange(s?"denied":"failed",[]);return}this.access.onstatechange=t=>{var e;((e=t.port)==null?void 0:e.type)==="input"&&(t.port.state==="disconnected"&&this.releaseAll(),this.openInputs())},await this.openInputs()}}disconnect(){this.access&&(this.access.onstatechange=null,this.access.inputs.forEach(t=>{t.onmidimessage=null,t.close().catch(()=>{})}),this.access=null,this.releaseAll(),this.handlers.stateChange("off",[]))}async openInputs(){const t=this.access;if(!t)return;const e=Array.from(t.inputs.values()).filter(o=>o.state==="connected");if(await Promise.all(e.map(o=>(o.onmidimessage=a=>{a.data&&this.handleMessage(o.id,a.data)},o.open().catch(()=>{})))),this.access!==t)return;const s=e.filter(o=>o.connection==="open").map(o=>o.name||"MIDI keyboard");this.handlers.stateChange(s.length?"connected":e.length?"busy":"no-device",s)}releaseAll(){this.heldBy.clear(),this.handlers.releaseAll()}handleMessage(t,e){const[s,o,a]=e,n=s&15;if(n!==be)switch(s&240){case 144:a>0?this.noteOn(o-G,a/127,`${t}/${n}`):this.noteOff(o-G,`${t}/${n}`);break;case 128:this.noteOff(o-G,`${t}/${n}`);break;case 176:o===ye?this.handlers.pedal(a>=64):(o===ve||o===we)&&this.releaseAll();break}}noteOn(t,e,s){if(t<0||t>87)return;const o=this.heldBy.get(t);o!==void 0&&o!==s||(this.heldBy.set(t,s),this.handlers.noteOn(t,e))}noteOff(t,e){this.heldBy.get(t)===e&&(this.heldBy.delete(t),this.handlers.noteOff(t))}}const Se=[[0,0],[0,1],[1,0],[1,1],[2,0],[3,0],[3,1],[4,0],[4,1],[5,0],[5,1],[6,0]],ke={[-2]:"𝄫",[-1]:"♭",1:"♯",2:"𝄪"},$=28,_=[30,32,34,36,38],U=[18,20,22,24,26],at=44,ct=12,lt=4,Me=12,V=.3,L={background:"#0b1224",line:"rgba(148,163,184,0.45)",barline:"rgba(148,163,184,0.18)",clef:"#94a3b8",note:"#e2e8f0",past:"rgba(226,232,240,0.35)",active:"#ec4899",live:"#f472b6",playhead:"rgba(236,72,153,0.7)"};class Ae{constructor(t){this.canvas=t,this.score=null,this.maxHold=0,this.live=[],this.scoreTop=at,this.scoreBottom=ct,this.width=0,this.height=0,this.ctx=t.getContext("2d")}setScore(t){this.score=t,this.maxHold=((t==null?void 0:t.notes)??[]).reduce((e,s)=>Math.max(e,s.hold??s.duration??0),0),this.scoreTop=at,this.scoreBottom=ct;for(const e of(t==null?void 0:t.notes)??[]){const s=this.position(this.place(e.keyIndex,0,0,e));this.scoreTop=Math.max(this.scoreTop,s+2),this.scoreBottom=Math.min(this.scoreBottom,s-2)}}position(t){return t.letter+7*Math.floor((t.keyIndex+9-t.alter)/12)}addLiveNote(t,e){this.live.push({keyIndex:t,at:e}),this.live=this.live.filter(s=>e-s.at<Me)}hasLiveNotes(t){return this.live.some(e=>t-e.at<this.secondsBehind())}resize(){const t=this.canvas.getBoundingClientRect();if(!t.width||!t.height)return!1;const e=window.devicePixelRatio||1;return(this.width!==t.width||this.height!==t.height||this.canvas.width!==Math.round(t.width*e))&&(this.width=t.width,this.height=t.height,this.canvas.width=Math.round(t.width*e),this.canvas.height=Math.round(t.height*e)),this.ctx.setTransform(e,0,0,e,0,0),!0}draw(t,e){var p;if(!this.resize())return;const{ctx:s,width:o,height:a}=this,n=this.geometry();s.fillStyle=L.background,s.fillRect(0,0,o,a),s.strokeStyle=L.line,s.lineWidth=1;for(const l of _)this.hline(n.left,o,n.y(l,!0));for(const l of U)this.hline(n.left,o,n.y(l,!1));s.save(),s.beginPath(),s.rect(n.left,0,o-n.left,a),s.clip();const c=l=>n.playhead+(l-t)*n.pps;s.strokeStyle=L.barline;for(const l of((p=this.score)==null?void 0:p.measures)??[]){const i=c(l);i<n.left||i>o||(s.beginPath(),s.moveTo(Math.round(i)+.5,n.y(_[4],!0)),s.lineTo(Math.round(i)+.5,n.y(U[0],!1)),s.stroke())}for(const l of this.visibleNotes(t,n)){const i=l.time+l.hold<t?L.past:l.time<=t?L.active:L.note;this.drawNote(l,c(l.time),c(l.time+l.hold),i,n)}for(const l of this.live){const i=n.playhead+(l.at-e)*n.pps;i<n.left-n.pps*V||this.drawNote(this.place(l.keyIndex,l.at,V),i,i+V*n.pps,L.live,n)}s.restore(),s.strokeStyle=L.playhead,s.lineWidth=2,s.beginPath(),s.moveTo(n.playhead,n.y(_[4],!0)-n.step*4),s.lineTo(n.playhead,n.y(U[0],!1)+n.step*4),s.stroke(),this.drawClefs(n)}secondsBehind(){const t=this.geometry();return(t.playhead-t.left)/t.pps+V}geometry(){const t=this.width,e=this.height;let s=this.scoreTop,o=this.scoreBottom;for(const l of this.live){const i=this.position(this.place(l.keyIndex,0,0));s=Math.max(s,i+2),o=Math.min(o,i-2)}const a=Math.max(1.5,e/(s-$+2*lt+($-o))),n=(s-$)*a,c=n+2*lt*a,p=Math.max(a*9,30);return{step:a,left:p,playhead:p+(t-p)*.2,pps:Math.max(60,(t-p)/7),y:(l,i)=>(i?n:c)-(l-$)*a}}visibleNotes(t,e){var l;const s=((l=this.score)==null?void 0:l.notes)??[],o=t-(e.playhead-e.left)/e.pps-this.maxHold,a=t+(this.width-e.playhead)/e.pps;let n=0,c=s.length;for(;n<c;){const i=n+c>>1;s[i].time<o?n=i+1:c=i}const p=[];for(let i=n;i<s.length&&s[i].time<=a;i++)p.push(this.place(s[i].keyIndex,s[i].time,s[i].hold??s[i].duration??.5,s[i]));return p}place(t,e,s,o){const[a,n]=(o==null?void 0:o.letter)!==void 0?[o.letter,o.alter??0]:Se[(t+9)%12];return{keyIndex:t,time:e,hold:s,letter:a,alter:n}}drawNote(t,e,s,o,a){const{ctx:n,step:c}={ctx:this.ctx,step:a.step},p=this.position(t),l=p>=$,i=a.y(p,l),g=l?_:U,u=[];for(let w=g[4]+2;w<=p;w+=2)u.push(w);for(let w=g[0]-2;w>=p;w-=2)u.push(w);n.strokeStyle=o,n.lineWidth=1;for(const w of u)this.hline(e-c*1.9,e+c*1.9,a.y(w,l));n.fillStyle=o,n.globalAlpha=.35;const h=Math.max(e+c,s);n.fillRect(e,i-c*.55,h-e,c*1.1),n.globalAlpha=1,n.beginPath(),n.ellipse(e,i,c*1.3,c*.9,-.35,0,Math.PI*2),n.fill();const S=ke[t.alter];S&&(n.font=`${Math.round(c*3.8)}px "Noto Music", "Segoe UI Symbol", "Apple Symbols", serif`,n.textAlign="right",n.textBaseline="middle",n.fillText(S,e-c*1.6,i))}drawClefs(t){const{ctx:e}=this;e.fillStyle=L.background,e.fillRect(0,0,t.left,this.height),e.strokeStyle=L.line,e.lineWidth=1;for(const o of _)this.hline(t.step,t.left,t.y(o,!0));for(const o of U)this.hline(t.step,t.left,t.y(o,!1));e.beginPath(),e.moveTo(t.step+.5,t.y(_[4],!0)),e.lineTo(t.step+.5,t.y(U[0],!1)),e.stroke(),e.fillStyle=L.clef,e.textAlign="left",e.textBaseline="alphabetic";const s=o=>`${Math.round(o)}px "Noto Music", "Segoe UI Symbol", "Apple Symbols", serif`;e.font=s(t.step*8.5),e.fillText("𝄞",t.step*1.8,t.y(30,!0)+t.step*1.6),e.font=s(t.step*7.2),e.fillText("𝄢",t.step*1.8,t.y(24,!1)+t.step*2.6)}hline(t,e,s){const o=Math.round(s)+.5;this.ctx.beginPath(),this.ctx.moveTo(t,o),this.ctx.lineTo(e,o),this.ctx.stroke()}}const Ee=["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"],Te=25,Ne=.3,Ce=80/127,Ie={off:"MIDI off",connecting:"MIDI: waiting for permission",unsupported:"MIDI needs Chrome, Edge or Firefox, over HTTPS",denied:"MIDI blocked: allow it in the site settings",failed:"MIDI unavailable on this computer","no-device":"MIDI: plug in a keyboard",busy:"MIDI keyboard used by another program"},wt="sodorpiano.staff",pt="sodorpiano.view",Pe=.2;class Le{constructor(t){this.midiState="off",this.midiDevices=[],this.loadingSamples=!1,this.soundType="grand",this.activeKeys=new Set,this.isAutoPlaying=!1,this.tempoMultiplier=1,this.stopAutoPlayRequested=!1,this.currentScore=null,this.keyElements=new Map,this.staffVisible=!0,this.staffFrame=0,this.fullView=!1,this.notation=null,this.engraved=null,this.engraving=null,this.shownScore=null,this.scorePosition=0,this.scoreClockTime=0,this.container=t,this.audio=new St,this.midi=new xe({noteOn:(e,s)=>this.noteOn(e,s),noteOff:e=>this.noteOff(e),pedal:e=>this.setPedal(e),releaseAll:()=>{[...this.activeKeys].forEach(e=>this.noteOff(e)),this.setPedal(!1)},stateChange:(e,s)=>{this.midiState=e,this.midiDevices=s,this.updateMidi()}}),this.staffVisible=Oe(),this.fullView=xt(pt)==="full",this.render()}setSoundType(t){this.soundType=t,this.updateUI()}setPedal(t){this.audio.setPedal(t);const e=this.container.querySelector("#sp-pedal-btn");e.classList.toggle("sp-pedal-on",t),e.setAttribute("aria-pressed",String(t))}async connectMidi(){this.audio.currentTime,await this.midi.connect(),this.midi.active&&(this.loadingSamples=!0,this.updateMidi(),await this.audio.preloadKeyboard(),this.loadingSamples=!1,this.updateMidi())}disconnectMidi(){this.midi.disconnect()}updateMidi(){const t=this.container.querySelector("#sp-midi-btn"),e=this.container.querySelector("#sp-midi-dot"),s=this.container.querySelector("#sp-midi-status"),o=this.midiState,a=o==="connected";t.disabled=o==="connecting",t.classList.toggle("sp-midi-on",this.midi.active),t.setAttribute("aria-pressed",String(this.midi.active)),this.container.querySelector("#sp-midi-label").textContent=this.midi.active?"Disconnect MIDI":"Connect MIDI",e.className=`sp-status-dot ${a?"sp-green":o==="off"?"sp-grey":"sp-amber"}`,s.textContent=o==="connected"?`MIDI: ${this.midiDevices.join(", ")}${this.loadingSamples?" (loading sounds…)":""}`:Ie[o]}async loadMusicXml(t){try{return this.currentScore={...yt(t),source:{format:"musicxml",text:t}},this.showScore(this.currentScore),this.updateUI(),this.currentScore}catch(e){throw console.error("Failed to parse MusicXML:",e),e}}async loadScoreFile(t){try{return this.currentScore=await fe(t),this.showScore(this.currentScore),this.updateUI(),this.currentScore}catch(e){throw console.error("Failed to load score:",e),e}}async playScore(t){const e=t||this.currentScore;if(!e||this.isAutoPlaying)return;this.isAutoPlaying=!0,this.stopAutoPlayRequested=!1,this.updateUI();const s=e.notes;this.soundType==="grand"&&await this.audio.preloadGrand(s);const o=Math.max(0,...s.map(n=>n.time+(n.duration??.8)));this.showScore(e),this.scorePosition=-.1,this.scoreClockTime=this.audio.currentTime,this.drawStaff();let a=0;await new Promise(n=>{const c=()=>{if(this.stopAutoPlayRequested){clearInterval(p),n();return}const l=this.audio.currentTime;this.scorePosition+=(l-this.scoreClockTime)*this.tempoMultiplier,this.scoreClockTime=l;const i=this.scorePosition,g=i+Ne*this.tempoMultiplier;for(;a<s.length&&s[a].time<=g;){const u=s[a++],h=l+(u.time-i)/this.tempoMultiplier;this.playNote(u.keyIndex,(u.duration||.8)/this.tempoMultiplier,u.velocity??Ce,h)}a>=s.length&&i>=o&&(clearInterval(p),n())},p=setInterval(c,Te);c()}),this.stopAutoPlayRequested&&this.audio.dampAll(),this.isAutoPlaying=!1,this.scorePosition=0,this.drawStaff(),this.updateUI()}stopScore(){this.stopAutoPlayRequested=!0,this.audio.dampAll()}playNote(t,e=2.5,s=.8,o){if(this.audio.playNote(t,this.soundType,e,s,o),o===void 0)this.highlightKey(t),this.showLiveNote(t);else{const a=Math.max(0,(o-this.audio.currentTime)*1e3);setTimeout(()=>this.highlightKey(t),a)}}noteOn(t,e=.8){var s;this.activeKeys.add(t),this.audio.noteOn(t,this.soundType,e),(s=this.keyElements.get(t))==null||s.classList.add("sp-active"),this.showLiveNote(t)}noteOff(t){var e;this.activeKeys.delete(t),this.audio.noteOff(t),(e=this.keyElements.get(t))==null||e.classList.remove("sp-active")}showLiveNote(t){this.staff.addLiveNote(t,performance.now()/1e3),this.drawStaff()}showScore(t){this.shownScore=t,this.staff.setScore(t),this.scorePosition=0,this.updateView()}updateView(){const t=this.container.querySelector("#sp-staff"),e=this.container.querySelector("#sp-notation"),s=this.container.querySelector("#sp-notation-status"),o=this.container.querySelector("#sp-view-btn");o.textContent=this.fullView?"Full score":"Simple staff",o.classList.toggle("sp-staff-on",this.fullView);const a=this.shownScore,n=this.fullView&&!!(a!=null&&a.source),c=n&&this.engraved===a;t.classList.toggle("sp-staff-full",n),e.style.display=n?"":"none",this.container.querySelector("#sp-staff-canvas").style.display=n?"none":"",s.style.display=c?"none":"",n&&!c&&this.engraving!==a&&this.staffVisible&&this.engrave(a),this.drawStaff()}async engrave(t){const e=this.container.querySelector("#sp-notation-status"),s=this.container.querySelector("#sp-notation-sheet");this.engraving=t,e.textContent="Engraving the score…";try{if(!this.notation){const{NotationView:o}=await At(async()=>{const{NotationView:a}=await import("./notation-DJX96D5z.js");return{NotationView:a}},__vite__mapDeps([0,1]));this.notation=new o(this.container.querySelector("#sp-notation"),s)}await new Promise(o=>setTimeout(o,30)),await this.notation.load(t),this.engraving===t&&(this.engraved=t)}catch(o){console.error("[SodorPiano] engraving failed:",o),this.engraving===t&&(e.textContent="The full score cannot be shown for this file.");return}finally{this.engraving===t&&(this.engraving=null)}this.updateView()}staffPosition(){return this.isAutoPlaying?this.scorePosition+(this.audio.currentTime-this.scoreClockTime)*this.tempoMultiplier:this.scorePosition}drawStaff(){if(!this.staffVisible||this.staffFrame)return;const t=()=>{if(this.staffFrame=0,!this.staffVisible)return;const e=performance.now()/1e3;if(this.notation&&this.fullView&&this.shownScore&&this.engraved===this.shownScore){const s=this.container.querySelector("#sp-notation");this.notation.draw(this.staffPosition(),s.clientWidth*Pe,this.isAutoPlaying,.12*this.tempoMultiplier)}else this.staff.draw(this.staffPosition(),e);(this.isAutoPlaying||this.staff.hasLiveNotes(e))&&(this.staffFrame=requestAnimationFrame(t))};this.staffFrame=requestAnimationFrame(t)}setStaffVisible(t,e=!0){if(this.staffVisible=t,e)try{localStorage.setItem(wt,t?"1":"0")}catch{}const s=this.container.querySelector("#sp-staff"),o=this.container.querySelector("#sp-staff-btn");s.style.display=t?"":"none",this.container.querySelector("#sp-view-btn").style.display=t?"":"none",o.classList.toggle("sp-staff-on",t),o.setAttribute("aria-pressed",String(t)),this.updateView()}setFullView(t){this.fullView=t;try{localStorage.setItem(pt,t?"full":"simple")}catch{}this.updateView()}highlightKey(t){const e=this.keyElements.get(t);e&&(e.classList.contains("sp-black-key"),e.classList.add("sp-active"),setTimeout(()=>{this.activeKeys.has(t)||e.classList.remove("sp-active")},250))}velocityFromPoint(t,e){const s=(t-e.top)/e.height,o=1-Math.max(0,Math.min(1,s));return Math.max(.06,Math.min(1,o))}render(){this.container.innerHTML=`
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
                  <input type="file" id="sp-xml-import" style="display:none" accept="${ue}">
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
    `,this.staff=new Ae(this.container.querySelector("#sp-staff-canvas")),this.setupEvents(),this.renderKeys(),this.renderSoundSelector(),this.updateMidi(),this.setStaffVisible(this.staffVisible,!1),typeof ResizeObserver<"u"&&new ResizeObserver(()=>{var t;(t=this.notation)==null||t.fit(),this.drawStaff()}).observe(this.container.querySelector("#sp-staff"))}setupEvents(){const t=this.container.querySelector("#sp-import-btn"),e=this.container.querySelector("#sp-xml-import"),s=this.container.querySelector("#sp-play-btn"),o=this.container.querySelector("#sp-stop-btn");t.onclick=()=>e.click(),e.onchange=async h=>{const S=h.target.files[0];if(e.value="",!!S)try{await this.loadScoreFile(S)}catch(w){alert(`Cannot read ${S.name}: ${w instanceof Error?w.message:w}`)}};const a=this.container.querySelector("#sp-staff-btn");a.onclick=()=>this.setStaffVisible(!this.staffVisible);const n=this.container.querySelector("#sp-view-btn");n.onclick=()=>this.setFullView(!this.fullView),s.onclick=()=>this.playScore(),o.onclick=()=>this.stopScore();const c=this.container.querySelector("#sp-pedal-btn");c.onclick=()=>this.setPedal(!this.audio.pedal);const p=this.container.querySelector("#sp-midi-btn");p.onclick=()=>this.midi.active?this.disconnectMidi():this.connectMidi();const l=this.container.querySelector("#sp-vol-down"),i=this.container.querySelector("#sp-vol-up"),g=this.container.querySelector("#sp-tempo-down"),u=this.container.querySelector("#sp-tempo-up");l.onclick=()=>{this.audio.volume=Math.round((this.audio.volume-.1)*10)/10,this.updateUI()},i.onclick=()=>{this.audio.volume=Math.round((this.audio.volume+.1)*10)/10,this.updateUI()},g.onclick=()=>{this.tempoMultiplier=Math.max(.25,Math.round((this.tempoMultiplier-.25)*4)/4),this.updateUI()},u.onclick=()=>{this.tempoMultiplier=Math.min(2,Math.round((this.tempoMultiplier+.25)*4)/4),this.updateUI()}}renderKeys(){const t=this.container.querySelector("#sp-white-keys"),e=this.container.querySelector("#sp-keys-bed");t.innerHTML="",this.keyElements.clear();let s=0;const o=[],a=[];for(let c=0;c<88;c++){const p=(c+9)%12,l=Ee[p],i=Math.floor((c+9)/12);l.includes("#")?a.push({i:c,noteName:l,octave:i,whiteBefore:s}):(o.push({i:c,noteName:l,octave:i}),s++)}o.forEach(c=>{const p=document.createElement("div");if(p.className="sp-white-key",p.onmousedown=l=>this.playNote(c.i,2.5,this.velocityFromPoint(l.clientY,p.getBoundingClientRect())),p.ontouchstart=l=>{l.preventDefault(),this.playNote(c.i,2.5,this.velocityFromPoint(l.touches[0].clientY,p.getBoundingClientRect()))},c.noteName==="C"||c.i===0||c.i===87){const l=document.createElement("div");l.className="sp-key-label",l.textContent=`${c.noteName}${c.octave}`,p.appendChild(l)}t.appendChild(p),this.keyElements.set(c.i,p)});const n=1/52*100*.6;a.forEach(c=>{const p=document.createElement("div");p.className="sp-black-key";const l=c.whiteBefore/52*100;p.style.left=`${l-n/2}%`,p.style.width=`${n}%`,p.onmousedown=i=>this.playNote(c.i,2.5,this.velocityFromPoint(i.clientY,p.getBoundingClientRect())),p.ontouchstart=i=>{i.preventDefault(),this.playNote(c.i,2.5,this.velocityFromPoint(i.touches[0].clientY,p.getBoundingClientRect()))},e.appendChild(p),this.keyElements.set(c.i,p)})}renderSoundSelector(){const t=this.container.querySelector("#sp-sound-selector"),e=Object.keys(Y);t.innerHTML=e.map(s=>`<button class="sp-sound-btn ${this.soundType===s?"sp-selected":""}" data-type="${s}">${Y[s].name}</button>`).join(""),t.querySelectorAll("button").forEach(s=>{s.onclick=()=>this.setSoundType(s.getAttribute("data-type"))})}updateUI(){const t=this.container.querySelector("#sp-play-btn"),e=this.container.querySelector("#sp-stop-btn"),s=this.container.querySelector("#sp-title"),o=this.container.querySelector("#sp-subtitle"),a=this.container.querySelector("#sp-icon");this.isAutoPlaying?(a.classList.add("sp-playing"),o.textContent="Automated Performance System"):(a.classList.remove("sp-playing"),o.textContent="Integrated Synthesis System"),this.currentScore&&(t.style.display=this.isAutoPlaying?"none":"flex",e.style.display=this.isAutoPlaying?"flex":"none",s.textContent=this.isAutoPlaying?`PLAYING: ${this.currentScore.title}`:`SCORE: ${this.currentScore.title}`);const n=this.container.querySelector("#sp-vol-value"),c=this.container.querySelector("#sp-tempo-value");n&&(n.textContent=`${Math.round(this.audio.volume*100)}%`),c&&(c.textContent=`${this.tempoMultiplier.toFixed(2).replace(/0$/,"")}×`),this.renderSoundSelector()}}function xt(r){try{return localStorage.getItem(r)}catch{return null}}function Oe(){const r=xt(wt);return r!==null?r==="1":window.innerHeight>=600&&window.innerWidth>=700}function qe(r,t){const e=new URLSearchParams(r).get("score");if(!e)return null;try{const s=new URL(e,t+"/");return s.origin===t?s.href:null}catch{return null}}const dt=document.getElementById("piano-container");if(dt){const r=new Le(dt),t=qe(location.search,location.origin);t&&fetch(t).then(e=>{if(!e.ok)throw new Error(`HTTP ${e.status}`);return e.blob()}).then(e=>r.loadScoreFile(e)).catch(e=>alert(`Cannot open the score ${t}: ${e instanceof Error?e.message:e}`))}export{jt as G,T as a,E as b,x as c,se as d,j as f,oe as i,ie as p,Kt as r,ee as s};
