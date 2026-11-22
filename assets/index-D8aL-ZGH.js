const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/notation-BRAd5HC3.js","assets/audio-VvNEnmob.js"])))=>i.map(i=>d[i]);
import{P as vt,S as K}from"./audio-VvNEnmob.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const n of a.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&s(n)}).observe(document,{childList:!0,subtree:!0});function e(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function s(o){if(o.ep)return;o.ep=!0;const a=e(o);fetch(o.href,a)}})();const St="modulepreload",kt=function(r){return"/SodorPiano/"+r},Y={},At=function(t,e,s){let o=Promise.resolve();if(e&&e.length>0){let n=function(l){return Promise.all(l.map(i=>Promise.resolve(i).then(g=>({status:"fulfilled",value:g}),g=>({status:"rejected",reason:g}))))};document.getElementsByTagName("link");const c=document.querySelector("meta[property=csp-nonce]"),p=(c==null?void 0:c.nonce)||(c==null?void 0:c.getAttribute("nonce"));o=n(e.map(l=>{if(l=kt(l),l in Y)return;Y[l]=!0;const i=l.endsWith(".css"),g=i?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${l}"]${g}`))return;const d=document.createElement("link");if(d.rel=i?"stylesheet":St,i||(d.as="script"),d.crossOrigin="",d.href=l,p&&d.setAttribute("nonce",p),document.head.appendChild(d),i)return new Promise((f,v)=>{d.addEventListener("load",f),d.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${l}`)))})}))}function a(n){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=n,window.dispatchEvent(c),!c.defaultPrevented)throw n}return o.then(n=>{for(const c of n||[])c.status==="rejected"&&a(c.reason);return t().catch(a)})},dt=()=>({length:0,notes:[],tempos:[],dynamics:[],hairpins:[],pedals:[]}),ut=()=>({forward:!1,backward:0,voltas:[],markers:[],jump:null,sectionEnd:!1}),Mt=80/127,Et=120,ft=2e4,C=1e-6,W={pppppp:1,ppppp:5,pppp:10,ppp:16,pp:33,p:49,mp:64,mf:80,f:96,ff:112,fff:126,ffff:127,fffff:127,ffffff:127},X={sf:[112,void 0],sfz:[112,void 0],sffz:[126,void 0],fz:[112,void 0],rf:[112,void 0],rfz:[112,void 0],fp:[96,49],sfp:[112,49],sfpp:[112,33],pf:[49,96]};function ht(r,t,e){const s=r.toLowerCase();if(s in W)return{offset:t,velocity:(e??W[s])/127};if(s in X){const[o,a]=X[s];return{offset:t,velocity:(e??o)/127,momentary:!0,after:a===void 0?void 0:a/127}}return null}function Tt(r){const t=[];let e=0;return r.forEach((s,o)=>{(s.sectionEnd||o===r.length-1)&&(t.push(...Nt(r,e,o+1)),e=o+1)}),t.slice(0,ft)}function Nt(r,t,e){const s=[],o=Ct(r,t,e),a=o.map((m,h)=>Lt(o,h)),n=It(o),c=new Map,p=new Set,l=Pt(r,t,e);let i=[{start:t,pass:1,done:!1}];const g=()=>i[i.length-1];let d=t;const f=new Map;n.forEach((m,h)=>{m&&!f.has(m)&&r[t+h].backward>0&&f.set(m,l.get(t+h).start)});const v=n.map(m=>f.has(m)?f.get(m):void 0),k=m=>{const h=v[m-t];if(h===void 0)return g().pass;const u=h??d;for(let b=i.length-1;b>=0;b--)if(i[b].start===u)return i[b].pass;return g().pass};let A=null;const x=m=>{const h=[];for(let u=t;u<e;u++)r[u].markers.includes(m)&&h.push(u);return h},y=m=>r.slice(m,e).some(h=>h.backward>0),M=(m,h)=>o[m-t].every(u=>u.includes(h)),P=m=>{let h=0;for(let b=m;b<e&&(b===m||!r[b].forward);b++){const S=r[b].backward;S>0&&(h+=Math.max(0,S-1-(c.get(b)??0)))}const u=g().pass;for(let b=u+1;b<=u+h;b++)if(M(m,b))return!0;return!1};for(let m=t;m<e&&s.length<ft;){const h=r[m],u=!A||A.playRepeats||m>A.from,S=!u||A&&!A.playRepeats&&n[m-t]>0&&n[m-t]===n[A.from-t]?a[m-t]:k(m);if(u&&h.forward&&g().start!==m&&M(m,S)){for(;i.length>1&&g().done;)i.pop();i.push({start:m,pass:1,done:!1})}if(!M(m,S)){if(!u||y(m)){m++;continue}let I=m+1;for(;I<e&&!(o[I-t].length&&M(I,S));)I++;m=I;continue}if(s.push(m),A&&A.until===m&&!(u&&P(m))){if(A.coda===null)break;m=A.coda,A=null,d=m,i=[{start:m,pass:1,done:!1}];continue}const N=h.jump;if(N&&!p.has(m)&&!(u&&P(m))){p.add(m);const I=x(N.to),q=N.to==="start"?t:I.filter(O=>O<=m).pop()??I[0]??null;if(q!==null){const O=N.until==="end"?[]:x(N.until),F=O.find(B=>B>=q)??O[0]??null,G=N.continueAt?x(N.continueAt):[];if(A={from:m,until:F,coda:F===null?null:G.find(B=>B>m)??G[0]??null,playRepeats:N.playRepeats},N.playRepeats&&c.clear(),m=q,d=N.playRepeats?t:q,i=[{start:d,pass:1,done:!1}],N.playRepeats){let B=q;for(;B>t&&!r[B].forward;)B--;r[B].forward&&i.push({start:B,pass:1,done:!1})}continue}}if(u&&h.backward>0){const I=l.get(m),q=I.start??d;let O=i.map(F=>F.start).lastIndexOf(q);if(O<0&&(i.push({start:q,pass:1,done:!1}),O=i.length-1),i=i.slice(0,O+1),(c.get(m)??0)<h.backward-1){if(c.set(m,(c.get(m)??0)+1),g().pass++,g().done=!1,I.nested)for(let F=q+1;F<m;F++)c.delete(F);m=q;continue}g().done=!0}m++}return s}function Pt(r,t,e){const s=new Map,o=[];let a=null;for(let n=t;n<e;n++)if(r[n].forward&&(o.push(n),a=n),r[n].backward>0){const c=o.pop();s.set(n,c!==void 0?{start:c,nested:!0}:{start:a,nested:!1})}return s}function Ct(r,t,e){const s=Array.from({length:e-t},()=>[]);for(let o=t;o<e;o++)for(const a of r[o].voltas){let n=Math.min(e,o+Math.max(1,a.length));if(a.open&&!r[o].forward){for(let c=o;c<e&&!(c>o&&(r[c].voltas.length||r[c].forward));c++)if(r[c].backward>0){n=Math.max(n,c+1);break}}for(let c=o;c<n;c++)s[c-t].push(a.endings)}return s}function It(r){let t=0;return r.map((e,s)=>e.length?s>0&&r[s-1].length?t:++t:0)}function Lt(r,t){if(!r[t].length)return 0;let e=t,s=t;for(;e>0&&r[e-1].length;)e--;for(;s<r.length-1&&r[s+1].length;)s++;return Math.max(...r.slice(e,s+1).flat(2))}function mt(r,t,e,s=t.map((o,a)=>a)){const o=Tt(e),a=Math.max(0,...t.map(x=>x.length)),n=[];for(let x=0;x<a;x++)n.push(Math.max(0,...t.map(y=>{var M;return((M=y[x])==null?void 0:M.length)??0})));const c=[];let p=0;for(const x of o)c.push(p),p+=n[x];const l=[],i=new Map,g=new Map,d=new Map;t.forEach((x,y)=>{const M=s[y];i.has(M)||(i.set(M,[]),g.set(M,[]),d.set(M,[])),o.forEach((P,m)=>{const h=x[P];if(!h)return;const u=c[m];for(const b of h.tempos)l.push({...b,offset:u+b.offset});for(const b of h.dynamics)i.get(M).push({...b,offset:u+b.offset});for(const b of h.hairpins)g.get(M).push({...b,offset:u+b.offset});for(const b of h.pedals)d.get(M).push({...b,offset:u+b.offset})})});const f=Ft(l),v=new Map([...d].map(([x,y])=>[x,Ot(y,p)])),k=new Map;t.forEach((x,y)=>{const M=s[y];k.has(M)||k.set(M,[]),o.forEach((P,m)=>{var h;for(const u of((h=x[P])==null?void 0:h.notes)??[])k.get(M).push({...u,start:c[m]+u.offset})})});const A=[];for(const[x,y]of k){const M=Rt(i.get(x),g.get(x),p),P=v.get(x),m=new Map,h=[];for(const u of[...y].sort((b,S)=>b.start-S.start)){const b=u.start+u.duration*(u.held??1),S=u.tieStop?m.get(u.keyIndex):void 0;if(S&&S.start<=u.start+C)S.release=Math.max(S.release,b);else{const R=Math.max(.05,Math.min(1,M(u.start)*(u.accent??1))),N={keyIndex:u.keyIndex,start:u.start,release:b,velocity:R,letter:u.letter,alter:u.alter};h.push(N),m.set(u.keyIndex,N)}}for(const u of h){const b=f(u.start);A.push({keyIndex:u.keyIndex,time:b,duration:f(P(u.release))-b,hold:f(u.release)-b,velocity:u.velocity,letter:u.letter,alter:u.alter})}}return{id:`imported-${Date.now()}`,title:r,thumbnail:"🎼",notes:A.sort((x,y)=>x.time-y.time),measures:c.map(f),measureOrder:o}}function qt(r,t){let e=Mt,s;for(const o of r){if(o.offset>t+C)break;o.momentary?o.after!==void 0&&(e=o.after):e=o.velocity,s=o.momentary&&Math.abs(o.offset-t)<C?o.velocity:void 0}return{level:e,hit:s}}const H=[16,33,49,64,80,96,112,126].map(r=>r/127);function Bt(r,t){const e=.003937007874015748;return t>0?H.find(s=>s>r+e)??1:[...H].reverse().find(s=>s<r-e)??H[0]}function Rt(r,t,e){const s=[...r].sort((i,g)=>i.offset-g.offset),o=s.filter(i=>!i.momentary||i.after!==void 0),a=[],n=i=>{const{level:g,hit:d}=qt(s,i);if(d!==void 0)return d;const f=a.find(v=>i>=v.start-C&&i<v.end-C);return f?f.from+(f.to-f.from)*(i-f.start)/(f.end-f.start):g},c=[];let p=null;const l=[...t].sort((i,g)=>i.offset-g.offset||+(i.kind!=="end")-+(g.kind!=="end"));for(const i of l)p&&i.offset>p.start+C&&c.push({...p,end:i.offset}),i.kind==="end"?p=null:(!p||i.offset>p.start+C)&&(p={kind:i.kind,start:i.offset});p&&e>p.start+C&&c.push({...p,end:e});for(const i of c){const g=n(i.start),d=o.find(x=>x.offset>i.start+C&&x.offset<i.end-C),f=d?d.offset:i.end,v=o.find(x=>Math.abs(x.offset-f)<C),k=i.kind==="cresc"?1:-1,A=v&&Math.sign(v.velocity-g)===k?v.velocity:Bt(g,k);a.push({start:i.start,end:f,from:g,to:A}),v||(s.push({offset:f,velocity:A}),s.sort((x,y)=>x.offset-y.offset))}return n}function Ot(r,t){const e=[];let s=null;for(const o of[...r].sort((a,n)=>a.offset-n.offset||Number(a.down)-Number(n.down)))o.down&&s===null&&(s=o.offset),!o.down&&s!==null&&(e.push([s,o.offset]),s=null);return s!==null&&e.push([s,t]),o=>{const a=e.find(([n,c])=>o>n+C&&o<c);return a?a[1]:o}}function Ft(r){var s;const t=r.filter(o=>o.bpm>0).sort((o,a)=>o.offset-a.offset),e=[{beat:0,seconds:0,secondsPerBeat:60/(((s=t[0])==null?void 0:s.bpm)??Et)}];for(const o of t){const a=e[e.length-1],n=a.seconds+(o.offset-a.beat)*a.secondsPerBeat;e.push({beat:o.offset,seconds:n,secondsPerBeat:60/o.bpm})}return o=>{let a=e[0];for(const n of e){if(n.beat>o)break;a=n}return a.seconds+(o-a.beat)*a.secondsPerBeat}}const Z={C:0,D:2,E:4,F:5,G:7,A:9,B:11},Dt=.125,J={staccatissimo:.33,spiccato:.33,staccato:.5,"detached-legato":.67,"strong-accent":.67,tenuto:1},Q={accent:1.5,"strong-accent":1.2},gt=(r,t)=>{var e;return((e=r.querySelector(t))==null?void 0:e.textContent)??void 0},D=(r,t,e)=>{const s=parseFloat(gt(r,t)??"");return Number.isFinite(s)?s:e},bt=r=>{var n,c;const e=new DOMParser().parseFromString(r,"text/xml");if(e.querySelector("parsererror"))throw new Error("The file is not valid XML");if(!e.querySelector("score-partwise"))throw new Error(e.querySelector("score-timewise")?"Timewise MusicXML is not supported; export the score as partwise MusicXML":"Not a MusicXML score");const s=((n=e.querySelector("work-title"))==null?void 0:n.textContent)||((c=e.querySelector("movement-title"))==null?void 0:c.textContent)||"Imported Melody",o=Array.from(e.querySelectorAll("part")),a=p=>Array.from(p.children).filter(l=>l.tagName==="measure");return mt(s,o.map(p=>Ut(a(p))),o.length?Vt(a(o[0])):[])};function Ut(r){let t=1;return r.map(e=>{const s=dt();let o=0,a=0,n=0,c={};const p=(i,g,d)=>{if(!i)return;const f=g/t,v=parseFloat(i.getAttribute("tempo")??"");v>0&&s.tempos.push({offset:f,bpm:v});const k=parseFloat(i.getAttribute("dynamics")??"");k>=0&&!d.dynamic&&s.dynamics.push({offset:f,velocity:Math.min(1,k*.9/127)});const A=i.getAttribute("damper-pedal");A&&!d.pedal&&s.pedals.push({offset:f,down:A!=="no"})},l=(i,g)=>{const d=g/t,f=i.querySelector(":scope > sound"),v=parseFloat((f==null?void 0:f.getAttribute("dynamics"))??"");let k=!1;for(const x of Array.from(i.querySelectorAll("direction-type > dynamics > *"))){const y=ht(x.tagName,d,v>=0?Math.min(127,v*.9):void 0);y&&(s.dynamics.push(y),k=!0)}for(const x of Array.from(i.querySelectorAll("direction-type > wedge"))){const y=x.getAttribute("type");y==="crescendo"&&s.hairpins.push({offset:d,kind:"cresc"}),y==="diminuendo"&&s.hairpins.push({offset:d,kind:"dim"}),y==="stop"&&s.hairpins.push({offset:d,kind:"end"})}let A=!1;for(const x of Array.from(i.querySelectorAll("direction-type > pedal"))){const y=x.getAttribute("type");(y==="stop"||y==="change")&&s.pedals.push({offset:d,down:!1}),(y==="start"||y==="change"||y==="resume")&&s.pedals.push({offset:d,down:!0}),y==="discontinue"&&s.pedals.push({offset:d,down:!1}),A=!0}p(f,g,{dynamic:k,pedal:A})};for(const i of Array.from(e.children))switch(i.tagName){case"attributes":t=D(i,"divisions",t);break;case"direction":l(i,o+D(i,":scope > offset",0));break;case"sound":p(i,o,{dynamic:!1,pedal:!1});break;case"forward":o+=D(i,"duration",0),a=Math.max(a,o);break;case"backup":o-=D(i,"duration",0);break;case"note":{if(i.querySelector("cue"))break;const g=i.querySelector("grace")!==null,d=i.querySelector("chord")!==null,f=g?0:D(i,":scope > duration",0),v=d?n:o,k=gt(i,"pitch > step");if(i.querySelector("rest")===null&&k&&k in Z){const A=D(i,"pitch > octave",4),x=Math.round(D(i,"pitch > alter",0)),y=A*12+Z[k]+x-9;y>=0&&y<88&&s.notes.push({keyIndex:y,offset:v/t,duration:g?Dt:f/t,tieStop:i.querySelector('tie[type="stop"]')!==null,letter:"CDEFGAB".indexOf(k),alter:x,...d?{...c,...tt(i)}:c=tt(i)})}!d&&!g&&(n=o,o+=f,a=Math.max(a,o));break}}return s.length=a/t,s})}function tt(r){const t={},e=Array.from(r.querySelectorAll("notations > articulations > *")),s=e.some(o=>o.tagName==="tenuto");for(const o of e)o.tagName in J&&!(s&&o.tagName==="strong-accent")&&(t.held=Math.min(t.held??1,J[o.tagName])),o.tagName in Q&&(t.accent=Math.max(t.accent??1,Q[o.tagName]));return t}function Vt(r){const t=r.map(()=>ut());let e=null;const s=(n,c)=>{e&&(t[e.start].voltas.push({endings:e.endings,length:n-e.start+1,open:c}),e=null)};r.forEach((n,c)=>{const p=t[c];for(const l of Array.from(n.querySelectorAll(":scope > barline"))){const i=l.querySelector("repeat");(i==null?void 0:i.getAttribute("direction"))==="forward"&&(p.forward=!0),(i==null?void 0:i.getAttribute("direction"))==="backward"&&(p.backward=parseInt(i.getAttribute("times")??"",10)||2);const g=l.querySelector("ending");if(!g)continue;const d=g.getAttribute("type");d==="start"?(s(c-1,!1),e={start:c,endings:(g.getAttribute("number")??"1").split(/[\s,]+/).map(f=>parseInt(f,10)).filter(f=>f>0)}):s(c,d==="discontinue")}for(const l of Array.from(n.querySelectorAll("sound"))){const i=l.getAttribute("segno"),g=l.getAttribute("coda"),d=l.getAttribute("tocoda");i!==null&&p.markers.push(`segno:${i}`),g!==null&&p.markers.push(`coda:${g}`),d!==null&&p.markers.push(`tocoda:${d}`),l.getAttribute("fine")!==null&&p.markers.push("fine");const f=l.getAttribute("dalsegno");(l.getAttribute("dacapo")==="yes"||f!==null)&&(p.jump={to:f!==null?`segno:${f}`:"start",until:"end",continueAt:"",playRepeats:!1})}}),s(r.length-1,!0);const o=t.flatMap(n=>n.markers).find(n=>n.startsWith("tocoda:")),a=t.some(n=>n.markers.includes("fine"));for(const n of t)n.jump&&(o?(n.jump.until=o,n.jump.continueAt=`coda:${o.slice(7)}`):a&&(n.jump.until="fine"));return t}const _t={long:16,breve:8,whole:4,half:2,quarter:1,eighth:.5,"16th":1/4,"32nd":1/8,"64th":1/16,"128th":1/32,"256th":1/64,"512th":1/128,"1024th":1/256},et={"8va":12,"8vb":-12,"15ma":24,"15mb":-24,"22ma":36,"22mb":-36},$t=/^(acciaccatura|appoggiatura|grace\d+(after)?)$/,jt=.125,Ht=21,T=(r,t)=>Array.from(r.children).filter(e=>!t||e.tagName===t),E=(r,t)=>T(r,t)[0],w=(r,t)=>{var e,s;return(s=(e=E(r,t))==null?void 0:e.textContent)==null?void 0:s.trim()},j=r=>{const[t,e]=(r??"").split("/").map(Number);return t&&e?t/e*4:0},zt=r=>{const{score:t,staffElements:e,staves:s,partOf:o}=Gt(r),a=Number(w(t,"Division"))||480;return mt(Kt(t),s.map(n=>Jt(n,a)),ne(s),e.map((n,c)=>o.get(n.getAttribute("id")??"")??-1-c))};function Gt(r){const t=new DOMParser().parseFromString(r,"text/xml");if(t.querySelector("parsererror"))throw new Error("The file is not valid XML");const e=t.documentElement,s=parseFloat(e.getAttribute("version")??"0");if(e.tagName!=="museScore")throw new Error("Not a MuseScore file");if(s<2)throw new Error("MuseScore 1 files are not supported; open and save the score in a later version of MuseScore");const o=E(e,"Score");if(!o)throw new Error("No score found in the MuseScore file");const{percussion:a,partOf:n}=Yt(o),c=T(o,"Staff").filter(l=>!a.has(l.getAttribute("id")??"")),p=c.map(l=>T(l,"Measure"));return{score:o,staffElements:c,staves:p,partOf:n}}function Kt(r){var e,s,o,a;const t=T(r,"metaTag").find(n=>n.getAttribute("name")==="workTitle");if((e=t==null?void 0:t.textContent)!=null&&e.trim())return t.textContent.trim();for(const n of Array.from(r.querySelectorAll(":scope > Staff > VBox > Text")))if(((s=w(n,"style"))==null?void 0:s.toLowerCase())==="title"){const c=(a=(o=E(n,"text"))==null?void 0:o.textContent)==null?void 0:a.trim();if(c)return c}return"Imported Melody"}function Yt(r){const t=new Set,e=new Map;return T(r,"Part").forEach((s,o)=>{var a;for(const n of T(s,"Staff")){const c=n.getAttribute("id")??"";e.set(c,o),((a=E(n,"StaffType"))==null?void 0:a.getAttribute("group"))==="percussion"&&t.add(c)}}),{percussion:t,partOf:e}}const Wt=[[/staccatissimo/i,.33],[new RegExp("(?<!tenuto)staccato","i"),.5],[/tenutoStaccato|portato/i,.67],[/marcato(?!tenuto)/i,.67],[/tenuto/i,1]],Xt=[[/accent|sforzato/i,1.5],[/marcato/i,1.2]];function Zt(r){const t={};for(const e of T(r,"Articulation")){if(w(e,"play")==="0")continue;const s=w(e,"subtype")??"",o=Wt.filter(([n])=>n.test(s)).map(([,n])=>n);o.length&&(t.held=Math.min(t.held??1,...o));const a=Xt.filter(([n])=>n.test(s)).map(([,n])=>n);a.length&&(t.accent=Math.max(t.accent??1,...a))}return t}function z(r,t,e){const s=E(E(r,"next")??r,"location");return{startMeasure:t,startBeat:e,endMeasure:t+(Number(s&&w(s,"measures"))||0),endBeat:e+j(s&&w(s,"fractions"))}}function Jt(r,t){var i,g;let e=4,s=1,o=0;const a=[],n=[],c=[],p=new Map,l=r.map((d,f)=>{const v=dt(),k=T(d,"voice");let A=0;for(const x of k.length?k:[d]){let y=0;const M=[],P=new Map,m=h=>{const u=w(h,"Tuplet");return u&&P.has(u)?P.get(u):M.reduce((b,S)=>b*S,1)};for(const h of T(x)){switch(h.tagName){case"TimeSig":{const u=Number(w(h,"sigN")),b=Number(w(h,"sigD")),S=Number(w(h,"stretchN")),R=Number(w(h,"stretchD"));s=S&&R?S/R:1,u&&b&&(e=u/b*4/s);break}case"Tempo":{const u=parseFloat(w(h,"tempo")??"");u>0&&v.tempos.push({offset:y,bpm:u*60});break}case"tick":y=Number(h.textContent)/t-o;break;case"location":y+=j(w(h,"fractions"));break;case"Tuplet":{const u=Number(w(h,"normalNotes")),b=Number(w(h,"actualNotes"));if(u&&b){const S=h.getAttribute("id");S?P.set(S,u/b):M.push(u/b)}break}case"endTuplet":M.pop();break;case"Dynamic":{const u=Number(w(h,"velocity")),b=ht(w(h,"subtype")??"",y,u>0?u:void 0);b&&v.dynamics.push(b);break}case"Pedal":case"Ottava":case"HairPin":{const u=h.getAttribute("id");u&&p.set(u,{measure:f,beat:y,element:h});break}case"endSpanner":{const u=p.get(h.getAttribute("id")??"");if(!u)break;p.delete(h.getAttribute("id")??"");const b={startMeasure:u.measure,startBeat:u.beat,endMeasure:f,endBeat:y},S=u.element;S.tagName==="Pedal"&&n.push(b),S.tagName==="Ottava"&&a.push({...b,shift:et[w(S,"subtype")??""]??0}),S.tagName==="HairPin"&&c.push({...b,kind:ot(S)});break}case"Spanner":{const u=E(h,"Ottava");h.getAttribute("type")==="Ottava"&&u&&a.push({...z(h,f,y),shift:et[w(u,"subtype")??""]??0}),h.getAttribute("type")==="Pedal"&&E(h,"Pedal")&&n.push(z(h,f,y));const b=E(h,"HairPin");h.getAttribute("type")==="HairPin"&&b&&c.push({...z(h,f,y),kind:ot(b)});break}case"Rest":case"Chord":{const u=T(h).some(S=>$t.test(S.tagName)),b=u?0:ee(h,e*s,m(h))/s;if(h.tagName==="Chord")for(const S of T(h,"Note")){if(w(S,"play")==="0")continue;const R=Number(w(S,"pitch"));Number.isFinite(R)&&v.notes.push({keyIndex:R-Ht,offset:y,duration:u?jt:b,tieStop:se(S),...te(S),...Zt(h)})}y+=b;break}}A=Math.max(A,y)}}return v.length=j(d.getAttribute("len")??void 0)||e||A,o+=v.length,v});oe(l,a);for(const d of n){(i=l[d.startMeasure])==null||i.pedals.push({offset:d.startBeat,down:!0});const f=st(l,d);l[f.measure].pedals.push({offset:f.beat,down:!1})}for(const d of c){(g=l[d.startMeasure])==null||g.hairpins.push({offset:d.startBeat,kind:d.kind});const f=st(l,d);l[f.measure].hairpins.push({offset:f.beat,kind:"end"})}for(const d of l)d.notes=d.notes.filter(f=>f.keyIndex>=0&&f.keyIndex<88);return l}function st(r,t){let e=Math.min(t.endMeasure,r.length),s=e<r.length?t.endBeat:0;for(;e>t.startMeasure&&s<=0;)e--,s+=r[e].length;return{measure:e,beat:s}}const ot=r=>Number(w(r,"subtype")??0)%2===0?"cresc":"dim",Qt=[3,0,4,1,5,2,6];function te(r){const t=Number(w(r,"tpc"));return Number.isInteger(t)?{letter:Qt[((t+1)%7+7)%7],alter:Math.floor((t+1)/7)-2}:{}}function ee(r,t,e=1){const s=j(w(r,"duration"));if(s)return s;const o=w(r,"durationType")??"quarter";if(o==="measure")return t;const a=_t[o]??1,n=Number(w(r,"dots"))||0;return a*(2-Math.pow(2,-n))*e}function se(r){return T(r,"Spanner").some(t=>t.getAttribute("type")==="Tie"&&E(t,"prev"))||E(r,"endSpanner")!==void 0}function oe(r,t){const e=(s,o,a,n)=>s<a||s===a&&o<n;r.forEach((s,o)=>{for(const a of s.notes)for(const n of t)!e(o,a.offset,n.startMeasure,n.startBeat)&&e(o,a.offset,n.endMeasure,n.endBeat)&&(a.keyIndex+=n.shift)})}function ne(r){const t=Math.max(0,...r.map(s=>s.length)),e=Array.from({length:t},ut);for(const s of r){const o=new Map;s.forEach((a,n)=>{E(a,"startRepeat")&&(e[n].forward=!0);const c=E(a,"endRepeat");c&&(e[n].backward=parseInt(c.textContent??"",10)||2);for(const l of T(a,"Marker")){const i=w(l,"label");i&&!e[n].markers.includes(i)&&e[n].markers.push(i)}const p=E(a,"Jump");p&&w(p,"jumpTo")&&(e[n].jump={to:w(p,"jumpTo"),until:w(p,"playUntil")||"end",continueAt:w(p,"continueAt")??"",playRepeats:w(p,"playRepeats")==="1"});for(const l of T(a)){l.tagName==="Volta"&&l.getAttribute("id")&&o.set(l.getAttribute("id"),{start:n,endings:it(l),isOpen:nt(l)});const i=l.tagName==="endSpanner"?o.get(l.getAttribute("id")??""):void 0;if(i){o.delete(l.getAttribute("id"));const d=(!T(a).slice(0,T(a).indexOf(l)).some(f=>f.tagName==="Chord"||f.tagName==="Rest")?n:n+1)-i.start;d>0&&e[i.start].voltas.push({endings:i.endings,length:d,open:i.isOpen})}}for(const l of Array.from(a.querySelectorAll(':scope > voice > Spanner[type="Volta"], :scope > Spanner[type="Volta"]'))){const i=E(l,"Volta");if(!i)continue;const g=E(E(l,"next")??l,"location"),d=Math.max(1,Number(g&&w(g,"measures"))||1);e[n].voltas.push({endings:it(i),length:d,open:nt(i)})}for(let l=a;l&&(l===a||l.tagName!=="Measure");l=l.nextElementSibling)T(l,"LayoutBreak").some(i=>w(i,"subtype")==="section")&&(e[n].sectionEnd=!0)})}return e}const nt=r=>w(r,"endHookType")!=="1",it=r=>(w(r,"endings")??"1").split(/[\s,]+/).map(t=>parseInt(t,10)).filter(t=>t>0),ie=101010256,re=33639248,ae=67324752,ce=r=>r.length>=4&&r[0]===80&&r[1]===75&&r[2]===3&&r[3]===4;class le{constructor(t){this.bytes=t,this.entries=new Map,this.view=new DataView(t.buffer,t.byteOffset,t.byteLength),this.readCentralDirectory()}get names(){return[...this.entries.keys()]}has(t){return this.entries.has(t)}async readText(t){return yt(await this.read(t))}async read(t){const e=this.entries.get(t);if(!e)throw new Error(`Missing file in archive: ${t}`);const s=e.localOffset;if(this.view.getUint32(s,!0)!==ae)throw new Error(`Corrupt archive entry: ${t}`);const o=s+30+this.view.getUint16(s+26,!0)+this.view.getUint16(s+28,!0),a=this.bytes.subarray(o,o+e.compressedSize);if(e.method===0)return a;if(e.method===8)return pe(a);throw new Error(`Unsupported compression method ${e.method} for ${t}`)}readCentralDirectory(){const t=this.findEndOfCentralDirectory(),e=this.view.getUint16(t+10,!0);let s=this.view.getUint32(t+16,!0);const o=new TextDecoder("utf-8");for(let a=0;a<e;a++){if(this.view.getUint32(s,!0)!==re)throw new Error("Corrupt archive: bad central directory");const n=this.view.getUint16(s+28,!0),c=this.view.getUint16(s+30,!0),p=this.view.getUint16(s+32,!0),l=o.decode(this.bytes.subarray(s+46,s+46+n));this.entries.set(l,{name:l,method:this.view.getUint16(s+10,!0),compressedSize:this.view.getUint32(s+20,!0),localOffset:this.view.getUint32(s+42,!0)}),s+=46+n+c+p}}findEndOfCentralDirectory(){const t=this.bytes.length-22,e=Math.max(0,t-65535);for(let s=t;s>=e;s--)if(this.view.getUint32(s,!0)===ie)return s;throw new Error("Not a valid ZIP archive")}}async function pe(r){const t=new Blob([r]).stream().pipeThrough(new DecompressionStream("deflate-raw"));return new Uint8Array(await new Response(t).arrayBuffer())}function yt(r){return r[0]===255&&r[1]===254?new TextDecoder("utf-16le").decode(r):r[0]===254&&r[1]===255?new TextDecoder("utf-16be").decode(r):new TextDecoder("utf-8").decode(r)}const de=".musicxml,.xml,.mxl,.mscz,.mscx";async function ue(r){const t=new Uint8Array(await r.arrayBuffer()),e=ce(t)?await me(new le(t)):yt(t);return fe(e)}function fe(r){const t=/<museScore[\s>]/.test(r)?"mscx":"musicxml";return{...t==="mscx"?zt(r):bt(r),source:{format:t,text:r}}}const he=/\.(mscx?|musicxml|xml)$/i;async function me(r){if(r.has("META-INF/container.xml")){const e=new DOMParser().parseFromString(await r.readText("META-INF/container.xml"),"text/xml"),s=Array.from(e.querySelectorAll("rootfile")).map(o=>o.getAttribute("full-path")??"").find(o=>he.test(o)&&r.has(o));if(s)return r.readText(s)}const t=r.names.find(e=>/\.mscx?$/i.test(e))??r.names.find(e=>/\.(musicxml|xml)$/i.test(e)&&!e.startsWith("META-INF/"));if(!t)throw new Error("No score found in the archive");return r.readText(t)}const ge=[[0,0],[0,1],[1,0],[1,1],[2,0],[3,0],[3,1],[4,0],[4,1],[5,0],[5,1],[6,0]],be={[-2]:"𝄫",[-1]:"♭",1:"♯",2:"𝄪"},_=28,U=[30,32,34,36,38],V=[18,20,22,24,26],rt=44,at=12,ct=4,ye=12,$=.3,L={background:"#0b1224",line:"rgba(148,163,184,0.45)",barline:"rgba(148,163,184,0.18)",clef:"#94a3b8",note:"#e2e8f0",past:"rgba(226,232,240,0.35)",active:"#ec4899",live:"#f472b6",playhead:"rgba(236,72,153,0.7)"};class xe{constructor(t){this.canvas=t,this.score=null,this.maxHold=0,this.live=[],this.scoreTop=rt,this.scoreBottom=at,this.width=0,this.height=0,this.ctx=t.getContext("2d")}setScore(t){this.score=t,this.maxHold=((t==null?void 0:t.notes)??[]).reduce((e,s)=>Math.max(e,s.hold??s.duration??0),0),this.scoreTop=rt,this.scoreBottom=at;for(const e of(t==null?void 0:t.notes)??[]){const s=this.position(this.place(e.keyIndex,0,0,e));this.scoreTop=Math.max(this.scoreTop,s+2),this.scoreBottom=Math.min(this.scoreBottom,s-2)}}position(t){return t.letter+7*Math.floor((t.keyIndex+9-t.alter)/12)}addLiveNote(t,e){this.live.push({keyIndex:t,at:e}),this.live=this.live.filter(s=>e-s.at<ye)}hasLiveNotes(t){return this.live.some(e=>t-e.at<this.secondsBehind())}resize(){const t=this.canvas.getBoundingClientRect();if(!t.width||!t.height)return!1;const e=window.devicePixelRatio||1;return(this.width!==t.width||this.height!==t.height||this.canvas.width!==Math.round(t.width*e))&&(this.width=t.width,this.height=t.height,this.canvas.width=Math.round(t.width*e),this.canvas.height=Math.round(t.height*e)),this.ctx.setTransform(e,0,0,e,0,0),!0}draw(t,e){var p;if(!this.resize())return;const{ctx:s,width:o,height:a}=this,n=this.geometry();s.fillStyle=L.background,s.fillRect(0,0,o,a),s.strokeStyle=L.line,s.lineWidth=1;for(const l of U)this.hline(n.left,o,n.y(l,!0));for(const l of V)this.hline(n.left,o,n.y(l,!1));s.save(),s.beginPath(),s.rect(n.left,0,o-n.left,a),s.clip();const c=l=>n.playhead+(l-t)*n.pps;s.strokeStyle=L.barline;for(const l of((p=this.score)==null?void 0:p.measures)??[]){const i=c(l);i<n.left||i>o||(s.beginPath(),s.moveTo(Math.round(i)+.5,n.y(U[4],!0)),s.lineTo(Math.round(i)+.5,n.y(V[0],!1)),s.stroke())}for(const l of this.visibleNotes(t,n)){const i=l.time+l.hold<t?L.past:l.time<=t?L.active:L.note;this.drawNote(l,c(l.time),c(l.time+l.hold),i,n)}for(const l of this.live){const i=n.playhead+(l.at-e)*n.pps;i<n.left-n.pps*$||this.drawNote(this.place(l.keyIndex,l.at,$),i,i+$*n.pps,L.live,n)}s.restore(),s.strokeStyle=L.playhead,s.lineWidth=2,s.beginPath(),s.moveTo(n.playhead,n.y(U[4],!0)-n.step*4),s.lineTo(n.playhead,n.y(V[0],!1)+n.step*4),s.stroke(),this.drawClefs(n)}secondsBehind(){const t=this.geometry();return(t.playhead-t.left)/t.pps+$}geometry(){const t=this.width,e=this.height;let s=this.scoreTop,o=this.scoreBottom;for(const l of this.live){const i=this.position(this.place(l.keyIndex,0,0));s=Math.max(s,i+2),o=Math.min(o,i-2)}const a=Math.max(1.5,e/(s-_+2*ct+(_-o))),n=(s-_)*a,c=n+2*ct*a,p=Math.max(a*9,30);return{step:a,left:p,playhead:p+(t-p)*.2,pps:Math.max(60,(t-p)/7),y:(l,i)=>(i?n:c)-(l-_)*a}}visibleNotes(t,e){var l;const s=((l=this.score)==null?void 0:l.notes)??[],o=t-(e.playhead-e.left)/e.pps-this.maxHold,a=t+(this.width-e.playhead)/e.pps;let n=0,c=s.length;for(;n<c;){const i=n+c>>1;s[i].time<o?n=i+1:c=i}const p=[];for(let i=n;i<s.length&&s[i].time<=a;i++)p.push(this.place(s[i].keyIndex,s[i].time,s[i].hold??s[i].duration??.5,s[i]));return p}place(t,e,s,o){const[a,n]=(o==null?void 0:o.letter)!==void 0?[o.letter,o.alter??0]:ge[(t+9)%12];return{keyIndex:t,time:e,hold:s,letter:a,alter:n}}drawNote(t,e,s,o,a){const{ctx:n,step:c}={ctx:this.ctx,step:a.step},p=this.position(t),l=p>=_,i=a.y(p,l),g=l?U:V,d=[];for(let k=g[4]+2;k<=p;k+=2)d.push(k);for(let k=g[0]-2;k>=p;k-=2)d.push(k);n.strokeStyle=o,n.lineWidth=1;for(const k of d)this.hline(e-c*1.9,e+c*1.9,a.y(k,l));n.fillStyle=o,n.globalAlpha=.35;const f=Math.max(e+c,s);n.fillRect(e,i-c*.55,f-e,c*1.1),n.globalAlpha=1,n.beginPath(),n.ellipse(e,i,c*1.3,c*.9,-.35,0,Math.PI*2),n.fill();const v=be[t.alter];v&&(n.font=`${Math.round(c*3.8)}px "Noto Music", "Segoe UI Symbol", "Apple Symbols", serif`,n.textAlign="right",n.textBaseline="middle",n.fillText(v,e-c*1.6,i))}drawClefs(t){const{ctx:e}=this;e.fillStyle=L.background,e.fillRect(0,0,t.left,this.height),e.strokeStyle=L.line,e.lineWidth=1;for(const o of U)this.hline(t.step,t.left,t.y(o,!0));for(const o of V)this.hline(t.step,t.left,t.y(o,!1));e.beginPath(),e.moveTo(t.step+.5,t.y(U[4],!0)),e.lineTo(t.step+.5,t.y(V[0],!1)),e.stroke(),e.fillStyle=L.clef,e.textAlign="left",e.textBaseline="alphabetic";const s=o=>`${Math.round(o)}px "Noto Music", "Segoe UI Symbol", "Apple Symbols", serif`;e.font=s(t.step*8.5),e.fillText("𝄞",t.step*1.8,t.y(30,!0)+t.step*1.6),e.font=s(t.step*7.2),e.fillText("𝄢",t.step*1.8,t.y(24,!1)+t.step*2.6)}hline(t,e,s){const o=Math.round(s)+.5;this.ctx.beginPath(),this.ctx.moveTo(t,o),this.ctx.lineTo(e,o),this.ctx.stroke()}}const we=["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"],ve=25,Se=.3,ke=80/127,xt="sodorpiano.staff",lt="sodorpiano.view",Ae=.2;class Me{constructor(t){this.soundType="grand",this.activeKeys=new Set,this.isAutoPlaying=!1,this.tempoMultiplier=1,this.stopAutoPlayRequested=!1,this.currentScore=null,this.keyElements=new Map,this.staffVisible=!0,this.staffFrame=0,this.fullView=!1,this.notation=null,this.engraved=null,this.engraving=null,this.shownScore=null,this.scorePosition=0,this.scoreClockTime=0,this.container=t,this.audio=new vt,this.staffVisible=Ee(),this.fullView=wt(lt)==="full",this.render()}setSoundType(t){this.soundType=t,this.updateUI()}setPedal(t){this.audio.setPedal(t)}async loadMusicXml(t){try{return this.currentScore={...bt(t),source:{format:"musicxml",text:t}},this.showScore(this.currentScore),this.updateUI(),this.currentScore}catch(e){throw console.error("Failed to parse MusicXML:",e),e}}async loadScoreFile(t){try{return this.currentScore=await ue(t),this.showScore(this.currentScore),this.updateUI(),this.currentScore}catch(e){throw console.error("Failed to load score:",e),e}}async playScore(t){const e=t||this.currentScore;if(!e||this.isAutoPlaying)return;this.isAutoPlaying=!0,this.stopAutoPlayRequested=!1,this.updateUI();const s=e.notes;this.soundType==="grand"&&await this.audio.preloadGrand(s);const o=Math.max(0,...s.map(n=>n.time+(n.duration??.8)));this.showScore(e),this.scorePosition=-.1,this.scoreClockTime=this.audio.currentTime,this.drawStaff();let a=0;await new Promise(n=>{const c=()=>{if(this.stopAutoPlayRequested){clearInterval(p),n();return}const l=this.audio.currentTime;this.scorePosition+=(l-this.scoreClockTime)*this.tempoMultiplier,this.scoreClockTime=l;const i=this.scorePosition,g=i+Se*this.tempoMultiplier;for(;a<s.length&&s[a].time<=g;){const d=s[a++],f=l+(d.time-i)/this.tempoMultiplier;this.playNote(d.keyIndex,(d.duration||.8)/this.tempoMultiplier,d.velocity??ke,f)}a>=s.length&&i>=o&&(clearInterval(p),n())},p=setInterval(c,ve);c()}),this.stopAutoPlayRequested&&this.audio.dampAll(),this.isAutoPlaying=!1,this.scorePosition=0,this.drawStaff(),this.updateUI()}stopScore(){this.stopAutoPlayRequested=!0,this.audio.dampAll()}playNote(t,e=2.5,s=.8,o){if(this.audio.playNote(t,this.soundType,e,s,o),o===void 0)this.highlightKey(t),this.staff.addLiveNote(t,performance.now()/1e3),this.drawStaff();else{const a=Math.max(0,(o-this.audio.currentTime)*1e3);setTimeout(()=>this.highlightKey(t),a)}}showScore(t){this.shownScore=t,this.staff.setScore(t),this.scorePosition=0,this.updateView()}updateView(){const t=this.container.querySelector("#sp-staff"),e=this.container.querySelector("#sp-notation"),s=this.container.querySelector("#sp-notation-status"),o=this.container.querySelector("#sp-view-btn");o.textContent=this.fullView?"Full score":"Simple staff",o.classList.toggle("sp-staff-on",this.fullView);const a=this.shownScore,n=this.fullView&&!!(a!=null&&a.source),c=n&&this.engraved===a;t.classList.toggle("sp-staff-full",n),e.style.display=n?"":"none",this.container.querySelector("#sp-staff-canvas").style.display=n?"none":"",s.style.display=c?"none":"",n&&!c&&this.engraving!==a&&this.staffVisible&&this.engrave(a),this.drawStaff()}async engrave(t){const e=this.container.querySelector("#sp-notation-status"),s=this.container.querySelector("#sp-notation-sheet");this.engraving=t,e.textContent="Engraving the score…";try{if(!this.notation){const{NotationView:o}=await At(async()=>{const{NotationView:a}=await import("./notation-BRAd5HC3.js");return{NotationView:a}},__vite__mapDeps([0,1]));this.notation=new o(this.container.querySelector("#sp-notation"),s)}await new Promise(o=>setTimeout(o,30)),await this.notation.load(t),this.engraving===t&&(this.engraved=t)}catch(o){console.error("[SodorPiano] engraving failed:",o),this.engraving===t&&(e.textContent="The full score cannot be shown for this file.");return}finally{this.engraving===t&&(this.engraving=null)}this.updateView()}staffPosition(){return this.isAutoPlaying?this.scorePosition+(this.audio.currentTime-this.scoreClockTime)*this.tempoMultiplier:this.scorePosition}drawStaff(){if(!this.staffVisible||this.staffFrame)return;const t=()=>{if(this.staffFrame=0,!this.staffVisible)return;const e=performance.now()/1e3;if(this.notation&&this.fullView&&this.shownScore&&this.engraved===this.shownScore){const s=this.container.querySelector("#sp-notation");this.notation.draw(this.staffPosition(),s.clientWidth*Ae,this.isAutoPlaying,.12*this.tempoMultiplier)}else this.staff.draw(this.staffPosition(),e);(this.isAutoPlaying||this.staff.hasLiveNotes(e))&&(this.staffFrame=requestAnimationFrame(t))};this.staffFrame=requestAnimationFrame(t)}setStaffVisible(t,e=!0){if(this.staffVisible=t,e)try{localStorage.setItem(xt,t?"1":"0")}catch{}const s=this.container.querySelector("#sp-staff"),o=this.container.querySelector("#sp-staff-btn");s.style.display=t?"":"none",this.container.querySelector("#sp-view-btn").style.display=t?"":"none",o.classList.toggle("sp-staff-on",t),o.setAttribute("aria-pressed",String(t)),this.updateView()}setFullView(t){this.fullView=t;try{localStorage.setItem(lt,t?"full":"simple")}catch{}this.updateView()}highlightKey(t){const e=this.keyElements.get(t);e&&(e.classList.contains("sp-black-key"),e.classList.add("sp-active"),setTimeout(()=>e.classList.remove("sp-active"),250))}velocityFromPoint(t,e){const s=(t-e.top)/e.height,o=1-Math.max(0,Math.min(1,s));return Math.max(.06,Math.min(1,o))}render(){this.container.innerHTML=`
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
                  <input type="file" id="sp-xml-import" style="display:none" accept="${de}">
                  <button class="sp-btn sp-btn-pedal" id="sp-pedal-btn">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M4 10h16"/><path d="M6 10v6h4v-6"/><circle cx="18" cy="13" r="3"/><circle cx="18" cy="13" r="1" fill="currentColor" stroke="none"/>
                    </svg>
                    Pedal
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
        </div>
      </div>
    `,this.staff=new xe(this.container.querySelector("#sp-staff-canvas")),this.setupEvents(),this.renderKeys(),this.renderSoundSelector(),this.setStaffVisible(this.staffVisible,!1),typeof ResizeObserver<"u"&&new ResizeObserver(()=>{var t;(t=this.notation)==null||t.fit(),this.drawStaff()}).observe(this.container.querySelector("#sp-staff"))}setupEvents(){const t=this.container.querySelector("#sp-import-btn"),e=this.container.querySelector("#sp-xml-import"),s=this.container.querySelector("#sp-play-btn"),o=this.container.querySelector("#sp-stop-btn");t.onclick=()=>e.click(),e.onchange=async d=>{const f=d.target.files[0];if(e.value="",!!f)try{await this.loadScoreFile(f)}catch(v){alert(`Cannot read ${f.name}: ${v instanceof Error?v.message:v}`)}};const a=this.container.querySelector("#sp-staff-btn");a.onclick=()=>this.setStaffVisible(!this.staffVisible);const n=this.container.querySelector("#sp-view-btn");n.onclick=()=>this.setFullView(!this.fullView),s.onclick=()=>this.playScore(),o.onclick=()=>this.stopScore();const c=this.container.querySelector("#sp-pedal-btn");c.onclick=()=>{const d=!this.audio.pedal;this.audio.setPedal(d),c.classList.toggle("sp-pedal-on",d),c.setAttribute("aria-pressed",String(d))};const p=this.container.querySelector("#sp-vol-down"),l=this.container.querySelector("#sp-vol-up"),i=this.container.querySelector("#sp-tempo-down"),g=this.container.querySelector("#sp-tempo-up");p.onclick=()=>{this.audio.volume=Math.round((this.audio.volume-.1)*10)/10,this.updateUI()},l.onclick=()=>{this.audio.volume=Math.round((this.audio.volume+.1)*10)/10,this.updateUI()},i.onclick=()=>{this.tempoMultiplier=Math.max(.25,Math.round((this.tempoMultiplier-.25)*4)/4),this.updateUI()},g.onclick=()=>{this.tempoMultiplier=Math.min(2,Math.round((this.tempoMultiplier+.25)*4)/4),this.updateUI()}}renderKeys(){const t=this.container.querySelector("#sp-white-keys"),e=this.container.querySelector("#sp-keys-bed");t.innerHTML="",this.keyElements.clear();let s=0;const o=[],a=[];for(let c=0;c<88;c++){const p=(c+9)%12,l=we[p],i=Math.floor((c+9)/12);l.includes("#")?a.push({i:c,noteName:l,octave:i,whiteBefore:s}):(o.push({i:c,noteName:l,octave:i}),s++)}o.forEach(c=>{const p=document.createElement("div");if(p.className="sp-white-key",p.onmousedown=l=>this.playNote(c.i,2.5,this.velocityFromPoint(l.clientY,p.getBoundingClientRect())),p.ontouchstart=l=>{l.preventDefault(),this.playNote(c.i,2.5,this.velocityFromPoint(l.touches[0].clientY,p.getBoundingClientRect()))},c.noteName==="C"||c.i===0||c.i===87){const l=document.createElement("div");l.className="sp-key-label",l.textContent=`${c.noteName}${c.octave}`,p.appendChild(l)}t.appendChild(p),this.keyElements.set(c.i,p)});const n=1/52*100*.6;a.forEach(c=>{const p=document.createElement("div");p.className="sp-black-key";const l=c.whiteBefore/52*100;p.style.left=`${l-n/2}%`,p.style.width=`${n}%`,p.onmousedown=i=>this.playNote(c.i,2.5,this.velocityFromPoint(i.clientY,p.getBoundingClientRect())),p.ontouchstart=i=>{i.preventDefault(),this.playNote(c.i,2.5,this.velocityFromPoint(i.touches[0].clientY,p.getBoundingClientRect()))},e.appendChild(p),this.keyElements.set(c.i,p)})}renderSoundSelector(){const t=this.container.querySelector("#sp-sound-selector"),e=Object.keys(K);t.innerHTML=e.map(s=>`<button class="sp-sound-btn ${this.soundType===s?"sp-selected":""}" data-type="${s}">${K[s].name}</button>`).join(""),t.querySelectorAll("button").forEach(s=>{s.onclick=()=>this.setSoundType(s.getAttribute("data-type"))})}updateUI(){const t=this.container.querySelector("#sp-play-btn"),e=this.container.querySelector("#sp-stop-btn"),s=this.container.querySelector("#sp-title"),o=this.container.querySelector("#sp-subtitle"),a=this.container.querySelector("#sp-icon");this.isAutoPlaying?(a.classList.add("sp-playing"),o.textContent="Automated Performance System"):(a.classList.remove("sp-playing"),o.textContent="Integrated Synthesis System"),this.currentScore&&(t.style.display=this.isAutoPlaying?"none":"flex",e.style.display=this.isAutoPlaying?"flex":"none",s.textContent=this.isAutoPlaying?`PLAYING: ${this.currentScore.title}`:`SCORE: ${this.currentScore.title}`);const n=this.container.querySelector("#sp-vol-value"),c=this.container.querySelector("#sp-tempo-value");n&&(n.textContent=`${Math.round(this.audio.volume*100)}%`),c&&(c.textContent=`${this.tempoMultiplier.toFixed(2).replace(/0$/,"")}×`),this.renderSoundSelector()}}function wt(r){try{return localStorage.getItem(r)}catch{return null}}function Ee(){const r=wt(xt);return r!==null?r==="1":window.innerHeight>=600&&window.innerWidth>=700}function Te(r,t){const e=new URLSearchParams(r).get("score");if(!e)return null;try{const s=new URL(e,t+"/");return s.origin===t?s.href:null}catch{return null}}const pt=document.getElementById("piano-container");if(pt){const r=new Me(pt),t=Te(location.search,location.origin);t&&fetch(t).then(e=>{if(!e.ok)throw new Error(`HTTP ${e.status}`);return e.blob()}).then(e=>r.loadScoreFile(e)).catch(e=>alert(`Cannot open the score ${t}: ${e instanceof Error?e.message:e}`))}export{$t as G,T as a,E as b,w as c,ee as d,j as f,se as i,ne as p,Gt as r,te as s};
