(()=>{var Rr=Object.create;var vn=Object.defineProperty;var Fr=Object.getOwnPropertyDescriptor;var zr=Object.getOwnPropertyNames;var Lr=Object.getPrototypeOf,Dr=Object.prototype.hasOwnProperty;var kr=(n,t)=>()=>(t||n((t={exports:{}}).exports,t),t.exports);var Ur=(n,t,r,e)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of zr(t))!Dr.call(n,o)&&o!==r&&vn(n,o,{get:()=>t[o],enumerable:!(e=Fr(t,o))||e.enumerable});return n};var Ir=(n,t,r)=>(r=n!=null?Rr(Lr(n)):{},Ur(t||!n||!n.__esModule?vn(r,"default",{value:n,enumerable:!0}):r,n));var Pr=kr((rn,on)=>{(function(n,t){typeof rn=="object"&&typeof on!="undefined"?on.exports=t():typeof define=="function"&&define.amd?define(t):(n||self).barbaPrefetch=t()})(rn,function(){var n=window.requestIdleCallback||function(t){var r=Date.now();return setTimeout(function(){t({didTimeout:!1,timeRemaining:function(){return Math.max(0,50-(Date.now()-r))}})},1)};return new((function(){function t(){this.name="@barba/prefetch",this.version="2.2.0",this.barba=void 0,this.logger=void 0,this.observer=void 0,this.root=void 0,this.timeout=void 0,this.limit=void 0,this.toPrefetch=new Set}var r=t.prototype;return r.install=function(e,o){var i=o===void 0?{}:o,a=i.root,s=a===void 0?document.body:a,f=i.timeout,l=f===void 0?2e3:f,p=i.limit,v=p===void 0?0:p;this.logger=new e.Logger(this.name),this.logger.info(this.version),this.barba=e,this.root=s,this.timeout=l,this.limit=v},r.init=function(){var e=this;this.barba.prefetchIgnore?this.logger.warn("barba.prefetchIgnore is enabled"):this.barba.cacheIgnore?this.logger.warn("barba.cacheIgnore is enabled"):(this.observer=new IntersectionObserver(function(o){o.forEach(function(i){if(i.isIntersecting){var a=i.target,s=e.barba.url.getAbsoluteHref(e.barba.dom.getHref(a));e.toPrefetch.has(s)&&(e.observer.unobserve(a),e.barba.cache.has(s)?e.barba.cache.update(s,{action:"prefetch"}):e.barba.cache.set(s,e.barba.request(s,e.barba.timeout,e.barba.onRequestError.bind(e.barba,"barba"),e.barba.cache,e.barba.headers).catch(function(f){e.logger.error(f)}),"prefetch","pending"))}})}),this.observe(),this.barba.hooks.after(this.observe,this))},r.observe=function(){var e=this;n(function(){var o=Array.from(e.root.querySelectorAll("a"));e.limit>0&&(o=o.slice(0,e.limit)),o.forEach(function(i){var a=i,s=e.barba.dom.getHref(a);e.barba.cache.has(s)||e.barba.prevent.checkHref(s)||e.barba.prevent.checkLink(a,{},s)||(e.observer.observe(i),e.toPrefetch.add(s))})},{timeout:this.timeout})},t})())})});gsap.registerPlugin(ScrollTrigger,Flip,SplitText,CustomEase);CustomEase.create("loader","0.65, 0.01, 0.05, 0.99");CustomEase.create("osmo","0.625, 0.05, 0, 1");ScrollTrigger.config({ignoreMobileResize:!0});var ve=new Lenis({lerp:.08,wheelMultiplier:1});ve.on("scroll",ScrollTrigger.update);gsap.ticker.add(n=>{ve.raf(n*1e3)});gsap.ticker.lagSmoothing(0);var _t=[],Ot=!1;function Vt(){return Ot}function ie(n){typeof n=="function"&&_t.push(n)}function Bt(){let n=_t,t=ScrollTrigger.getAll();return _t=[],Ot=!0,function(){n.forEach(function(e){try{e()}catch(o){console.error(o)}}),t.forEach(function(e){e.kill()}),window._flipProgress=0,Ot=!1}}var Hr="0.7, 0.05, 0.13, 1";CustomEase.create("parallax",Hr);var Le="parallax",xt=.8;var _r="polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",dn="polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",Xe=null,qt=function(){return!1};function fn(){Xe&&gsap.timeline().to(Xe,{clipPath:dn,duration:.9,ease:Le,overwrite:!0},0).fromTo(Xe,{filter:"brightness(1)"},{filter:"brightness("+(1-xt)+")",duration:.9,ease:Le},0).set(Xe,{clearProps:"filter"})}function pn(){let n=document.querySelector("[data-menu-button]"),t=document.querySelector("[data-menu-status]");if(!n||!t)return;Xe=t.querySelector(".nav-bg"),n.setAttribute("aria-expanded","false"),n.setAttribute("aria-controls","mobile-navigation"),t.setAttribute("id","mobile-navigation"),t.setAttribute("role","navigation"),t.setAttribute("aria-label","Main navigation");function r(o){t.dataset.menuStatus=o?"open":"closed",n.setAttribute("aria-expanded",o),o?(ve.stop(),document.body.style.overflow="hidden"):(ve.start(),document.body.style.overflow="")}function e(o){Xe&&gsap.to(Xe,{clipPath:o?_r:dn,duration:.9,ease:Le,overwrite:!0})}n.addEventListener("click",function(){let o=t.dataset.menuStatus!=="open";r(o),e(o)}),qt=function(o){return t.dataset.menuStatus!=="open"?!1:(r(!1),o&&o.keepCurtain||e(!1),!0)}}function mn(){window.matchMedia("(hover: hover)").matches&&(document.addEventListener("mouseenter",function(n){var t=n.target.closest&&n.target.closest(".heading-link");t&&(t.style.animation="none",t.offsetHeight,t.style.animation="heading-swipe-out 0.8s cubic-bezier(0.525, 0, 0, 1)")},!0),document.addEventListener("mouseleave",function(n){var t=n.target.closest&&n.target.closest(".heading-link");t&&(t.style.animation="none",t.offsetHeight,t.style.animation="heading-swipe-in 0.8s cubic-bezier(0.525, 0, 0, 1)")},!0))}function gn(){let n=function(r){return r.replace(/\/$/,"")||"/"},t=n(location.pathname);document.querySelectorAll("[data-menu-status] a[href]").forEach(function(r){let e=new URL(r.href,location.href),o=e.origin===location.origin&&n(e.pathname)===t&&!e.hash;r.classList.toggle("w--current",o),o?r.setAttribute("aria-current","page"):r.removeAttribute("aria-current")})}function hn(n){let r=new DOMParser().parseFromString(n.next.html,"text/html").documentElement.getAttribute("data-wf-page");if(r&&document.documentElement.setAttribute("data-wf-page",r),window.Webflow){window.Webflow.destroy(),window.Webflow.ready();let e=window.Webflow.require("ix2");e&&e.init()}}function bt(n){let t=n.querySelectorAll(".copy-email-button");if(!t.length)return;let r=o=>{let i=o.getAttribute("data-copy-email")||o.querySelector("[data-copy-email-element]").textContent.trim();if(!i)return;let a=()=>{window.location.href="mailto:"+i};if(!navigator.clipboard||!navigator.clipboard.writeText){a();return}navigator.clipboard.writeText(i).then(()=>{o.setAttribute("data-copy-button","copied"),o.setAttribute("aria-label","Email copied to clipboard!")},a)},e=o=>{(o.type==="click"||o.type==="keydown"&&(o.key==="Enter"||o.key===" "))&&(o.preventDefault(),r(o.currentTarget))};t.forEach(o=>{o.addEventListener("click",e),o.addEventListener("keydown",e),o.addEventListener("mouseleave",()=>{o.removeAttribute("data-copy-button"),o.blur(),o.setAttribute("aria-label","Copy email to clipboard")}),o.addEventListener("blur",()=>{o.removeAttribute("data-copy-button"),o.setAttribute("aria-label","Copy email to clipboard")})})}function Pt(n){let t=n.querySelector("[data-clock]");if(!t)return;function r(){let o=new Date,i=o.toLocaleTimeString("en-GB",{timeZone:"Europe/Kyiv",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1}),s=o.toLocaleString("en-GB",{timeZone:"Europe/Kyiv",timeZoneName:"short"}).split(" ").pop();t.textContent=i+" "+s}r();let e=setInterval(r,1e3);return function(){clearInterval(e)}}function at(n,t,r="100% 0px"){if(!n)return;let e=!1,o=null,i=new IntersectionObserver(a=>{e||!a.some(s=>s.isIntersecting)||(e=!0,i.disconnect(),o=t())},{rootMargin:r});return i.observe(n),()=>{i.disconnect(),typeof o=="function"&&o()}}var $e={x:0,y:0,known:!1};window.addEventListener("pointermove",n=>{$e.x=n.clientX,$e.y=n.clientY,$e.known=!0},{passive:!0});function yt(){return $e}function _e(n){let t=e=>n(e.clientX,e.clientY),r=()=>{$e.known&&n($e.x,$e.y)};return window.addEventListener("pointermove",t,{passive:!0}),window.addEventListener("scroll",r,{passive:!0}),function(){window.removeEventListener("pointermove",t),window.removeEventListener("scroll",r)}}var je=new Map,xn=new WeakMap,Gt=new Map;function bn(n,t,r){var e=512,o=Math.min(e/t.w,e/t.h)*.9;n.save(),n.translate((e-t.w*o)/2,(e-t.h*o)/2),n.scale(o,o),n.fillStyle="white";for(var i=0;i<t.shapes.length;i++){var a=t.shapes[i];a.t==="path"?n.fill(new Path2D(a.d)):a.t==="rect"?n.fillRect(a.x,a.y,a.w,a.h):(n.beginPath(),n.arc(a.cx,a.cy,a.r,0,Math.PI*2),n.fill())}n.restore();for(var s=n.getImageData(0,0,e,e).data,f=new Uint32Array(e*e),l=0,p=0;p<e*e;p++)s[p*4+3]>30&&(f[l++]=p);if(!l)return new Float32Array(0);for(var v=new Float32Array(r*4),c=0;c<r;c++){var u=f[Math.floor(Math.random()*l)],m=u%e,P=(u-m)/e,S=s[u*4+3]/255,b=c*4;v[b]=(m-e/2)*1.2+(Math.random()-.5)*1.65,v[b+1]=-(P-e/2)*1.2+(Math.random()-.5)*1.65,v[b+2]=(Math.random()-.5)*37*S,v[b+3]=S}return v}function Pn(n){for(var t=Math.PI*2,r=n.length/4,e=new Float32Array(r*4),o=new Float32Array(r*4),i=0;i<r;i++){var a=i*4;e[a]=n[a],e[a+1]=n[a+1]+40,e[a+2]=n[a+2],o[a]=n[a],o[a+1]=n[a+1],o[a+2]=n[a+2],o[a+3]=i*.01%t}return{init:e,tgt:o}}function Wt(n,t){for(var r=Math.PI*2,e=n*n,o=new Float32Array(e*4),i=new Float32Array(e*4),a=new Float32Array(t*2),s=0;s<e;s++){var f=s*1.37,l=s*4;o[l]=f%r,o[l+1]=f*.7%r,o[l+2]=f*2.3%r,o[l+3]=f*1.5%r,i[l]=f*1.1%r,i[l+1]=(s*2654435761&65535)/65535,i[l+2]=(s*48271&65535)/65535,i[l+3]=(s*16807&65535)/65535,s<t&&(a[s*2]=(s%n+.5)/n,a[s*2+1]=(Math.floor(s/n)+.5)/n)}return{p1:o,p2:i,ref:a}}var Or="var R="+bn+",P="+Pn+",S="+Wt+';self.onmessage=function(e){var m=e.data,o={id:m.id},t=[];try{if(m.geo){o.pts=R(new OffscreenCanvas(512,512).getContext("2d"),m.geo,m.count);t.push(o.pts.buffer);if(o.pts.length){var q=P(o.pts);o.init=q.init;o.tgt=q.tgt;t.push(q.init.buffer,q.tgt.buffer);}}if(m.W){var s=S(m.W,m.count);o.p1=s.p1;o.p2=s.p2;o.ref=s.ref;t.push(s.p1.buffer,s.p2.buffer,s.ref.buffer);}}catch(x){o.error=String(x);t=[];}self.postMessage(o,t);};',Oe=null,ft=new Map,Vr=1;function yn(n){if(Oe===null)try{if(typeof Worker=="undefined"||typeof OffscreenCanvas=="undefined")throw new Error("no worker");Oe=new Worker(URL.createObjectURL(new Blob([Or],{type:"text/javascript"}))),Oe.onmessage=function(t){var r=ft.get(t.data.id);r&&(ft.delete(t.data.id),t.data.error?r.reject(new Error(t.data.error)):r.resolve(t.data))},Oe.onerror=function(t){t&&t.preventDefault&&t.preventDefault(),Oe=!1,ft.forEach(function(r){r.reject(new Error("worker error"))}),ft.clear()}}catch(t){Oe=!1}return Oe?new Promise(function(t,r){var e=Vr++;ft.set(e,{resolve:t,reject:r}),n.id=e,Oe.postMessage(n)}):Promise.reject(new Error("no worker"))}function Br(n){var t=new DOMParser().parseFromString(n,"image/svg+xml"),r=t.querySelector("svg");if(!r)return null;var e=parseFloat(r.getAttribute("width")||512),o=parseFloat(r.getAttribute("height")||512),i=r.getAttribute("viewBox");if(i){var a=i.split(/[\s,]+/);e=+a[2],o=+a[3]}var s=[];return t.querySelectorAll("path,rect,circle").forEach(function(f){var l=function(v){return+f.getAttribute(v)||0};if(f.tagName==="path"){var p=f.getAttribute("d");p&&s.push({t:"path",d:p})}else f.tagName==="rect"?s.push({t:"rect",x:l("x"),y:l("y"),w:l("width"),h:l("height")}):f.tagName==="circle"&&s.push({t:"circle",cx:l("cx"),cy:l("cy"),r:l("r")})}),{w:e,h:o,shapes:s}}function qr(n,t){try{var r=document.createElement("canvas");return r.width=r.height=512,bn(r.getContext("2d"),n,t)}catch(e){return console.error(e),new Float32Array(0)}}function Ke(n,t){var r=t+"|"+n,e=je.get(r);if(e)return e;var o=null;try{o=Br(n)}catch(a){console.error(a)}if(!o)return Promise.resolve(new Float32Array(0));var i=yn({geo:o,count:t}).then(function(a){return a.pts.length&&xn.set(a.pts,{init:a.init,tgt:a.tgt}),a.pts},function(){return qr(o,t)}).then(function(a){return!a.length&&je.get(r)===i&&je.delete(r),a});return je.size>=4&&je.delete(je.keys().next().value),je.set(r,i),i}function En(n){var t=Math.ceil(Math.sqrt(n)),r=t+"|"+n,e=Gt.get(r);return e||(e={data:null},e.promise=yn({W:t,count:n}).then(function(o){return{p1:o.p1,p2:o.p2,ref:o.ref}},function(){return Wt(t,n)}).then(function(o){return e.data=o,o}),Gt.set(r,e)),e.promise}function Gr(n,t){var r=Gt.get(n+"|"+t);return r&&r.data?r.data:Wt(n,t)}function Wr(n){return xn.get(n)||Pn(n)}var Tt={};function it(n,t,r){for(var e=Tt[n]||(Tt[n]=[]),o=null;e.length&&!o;){var i=e.pop();i.renderer.getContext().isContextLost()?Tn(i):o=i}o||(o={renderer:new THREE.WebGLRenderer({antialias:!1,alpha:!0,powerPreference:"high-performance"}),mat:null,dustMat:null});var a=o.renderer;return a.setPixelRatio(2),a.setSize(t,r,!1),a.setClearColor(0,1),a.toneMapping=THREE.ACESFilmicToneMapping,a.toneMappingExposure=1.4,a.domElement.style.width="100%",a.domElement.style.height="100%",o}function st(n,t){var r=t.renderer;r.domElement.parentNode&&r.domElement.parentNode.removeChild(r.domElement),r.renderLists.dispose();var e=Tt[n]||(Tt[n]=[]);if(e.length>=1){Tn(t);return}r.setSize(1,1,!1),e.push(t)}function Tn(n){n.sim&&n.sim.dispose(),n.mat&&n.mat.dispose(),n.dustMat&&(n.dustMat.map&&n.dustMat.map.dispose(),n.dustMat.dispose()),n.renderer.dispose(),n.renderer.forceContextLoss()}var Nr=.03,Xr=.95,Yr=.005,$r="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",jr=["precision highp float; precision highp sampler2D;","uniform sampler2D tPos, tVel, tTgt, tP1, tP2;","uniform float time, gravity, wind, friction;","uniform float mouseOn, radius, mouseVelLen; uniform vec3 mousePos; uniform vec2 mouseVel;","varying vec2 vUv;","void main(){","  vec3 p = texture2D(tPos, vUv).xyz; vec3 v = texture2D(tVel, vUv).xyz;","  vec4 T = texture2D(tTgt, vUv); vec4 a = texture2D(tP1, vUv); vec4 b = texture2D(tP2, vUv);","  v.x += sin(time*0.4 + a.x)*0.008 + sin(time*1.1 + a.z)*0.003;","  v.y += cos(time*0.35 + a.y)*0.008 + sin(time*0.9 + a.w)*0.004;","  v.z += sin(time*0.25 + b.x)*0.004;","  v.y -= gravity*0.06;","  v.x += sin(time*0.25 + p.y*0.008)*wind*0.6;","  v.z += cos(time*0.3 + p.x*0.008)*wind*0.3;","  if (mouseOn > 0.5) {","    vec3 m = p - mousePos; float dsq = dot(m, m);","    if (dsq < radius*radius && dsq > 0.25) {","      float md = sqrt(dsq), norm = md/radius, ps = b.y, sens = 0.6 + ps*0.8;","      float pf = pow(max(1.0 - norm, 0.0), 1.5 + ps), sp = 1.0 + min(mouseVelLen*0.12, 1.0), f = pf*sens*1.2*sp, inv = 1.0/md;","      v.x += m.x*inv*f; v.y += m.y*inv*f; v.z += m.z*inv*f*0.2;","      float mp = 0.02 + ps*0.06;","      v.x += mouseVel.x*pf*mp; v.y += mouseVel.y*pf*mp;","      float scc = pf*0.15;","      v.x += (ps - 0.5)*scc; v.y += (b.z - 0.5)*scc;","    }","  }","  vec3 d = vec3(T.x, T.y + 40.0, T.z) - p; float dist2 = length(d);","  float rb = 0.003 + b.z*0.003, db = 1.0 + min(dist2*0.002, 0.5);","  v += d*(rb*db);","  v *= friction*(0.92 + b.w*0.06);","  gl_FragColor = vec4(v, 1.0);","}"].join(`
`),Kr=["precision highp float; precision highp sampler2D;","uniform sampler2D tPos, tVel; varying vec2 vUv;","void main(){ gl_FragColor = vec4(texture2D(tPos, vUv).xyz + texture2D(tVel, vUv).xyz, 1.0); }"].join(`
`),Zr=["precision highp float; precision highp sampler2D;","uniform sampler2D tSrc; varying vec2 vUv;","void main(){ gl_FragColor = texture2D(tSrc, vUv); }"].join(`
`),Jr=["precision highp sampler2D;","attribute float size; attribute vec2 ref;","uniform sampler2D tPos, tVel, tTgt; uniform float uTime;","varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;","void main() {","  vec3 pos = texture2D(tPos, ref).xyz; vec3 vel = texture2D(tVel, ref).xyz; vec4 T = texture2D(tTgt, ref);","  float d2 = length(pos - T.xyz);","  vColor = color; vAlpha = 0.15 + 0.55*(1.0 - min(d2*0.005, 1.0)) + sin(uTime*1.5 + T.w)*0.05;","  vec4 mvPos = modelViewMatrix * vec4(pos,1.0);","  vDist = -mvPos.z;","  vec3 velW = mat3(modelViewMatrix) * vel;","  float spd = length(velW); vSpeed = min(spd*0.6,1.0);","  float baseSize = size*(400.0/-mvPos.z);","  gl_PointSize = baseSize*(1.0+vSpeed*2.5);","  vStretchDir = spd > 0.001 ? normalize(velW.xy) : vec2(0,1);","  gl_Position = projectionMatrix * mvPos;","}"].join(`
`),Qr=["varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;","void main() {","  vec2 c = gl_PointCoord-vec2(0.5);","  float along = dot(c,vStretchDir), perp = length(c-along*vStretchDir);","  float dist = length(vec2(along, perp*(1.0+vSpeed*2.5)));","  if(dist>0.5) discard;","  float glow = exp(-dist*4.0)*0.8, core = smoothstep(0.5,0.0,dist);","  float heat = 1.0+vSpeed*0.6;","  vec3 col = mix(vColor, vColor*1.4*heat, glow+vSpeed*0.3);","  col = mix(vec3(0.02,0.015,0.01), col, exp(-vDist*0.001));","  gl_FragColor = vec4(col, vAlpha*(core+glow*0.5)*mix(1.0,0.7,vSpeed*smoothstep(0.0,0.5,dist)));","}"].join(`
`);function Et(n,t){var r=new THREE.DataTexture(n,t,t,THREE.RGBAFormat,THREE.FloatType);return r.minFilter=r.magFilter=THREE.NearestFilter,r.needsUpdate=!0,r}function ct(n,t){if(n.sim!==void 0)return n.sim;var r=n.renderer;if(!r.capabilities.isWebGL2||!r.extensions.get("EXT_color_buffer_float"))return n.sim=null,null;var e=Math.ceil(Math.sqrt(t)),o=e*e,i=function(){return new THREE.WebGLRenderTarget(e,e,{type:THREE.FloatType,format:THREE.RGBAFormat,minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,depthBuffer:!1,stencilBuffer:!1})},a=[i(),i()],s=[i(),i()],f=0,l=Gr(e,t),p=l.p1,v=l.p2,c=l.ref,u=Et(p,e),m=Et(v,e),P=new Float32Array(o*4),S=Et(P,e),b=new Float32Array(o*4),C=Et(b,e),H=new THREE.Scene,$=new THREE.Camera,T=new THREE.Mesh(new THREE.PlaneGeometry(2,2),null);T.frustumCulled=!1,H.add(T);var G=function(_,W){return new THREE.ShaderMaterial({vertexShader:$r,fragmentShader:_,uniforms:W,depthTest:!1,depthWrite:!1,blending:THREE.NoBlending,toneMapped:!1})},k=G(jr,{tPos:{value:null},tVel:{value:null},tTgt:{value:S},tP1:{value:u},tP2:{value:m},time:{value:0},gravity:{value:Nr},wind:{value:Yr},friction:{value:Xr},mouseOn:{value:0},radius:{value:120},mouseVelLen:{value:0},mousePos:{value:new THREE.Vector3},mouseVel:{value:new THREE.Vector2}}),N=G(Kr,{tPos:{value:null},tVel:{value:null}}),A=G(Zr,{tSrc:{value:null}}),D=new THREE.ShaderMaterial({vertexShader:Jr,fragmentShader:Qr,uniforms:{tPos:{value:null},tVel:{value:null},tTgt:{value:S},uTime:{value:0}},transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0});function j(_,W){T.material=_,r.setRenderTarget(W),r.render(H,$)}function B(){D.uniforms.tPos.value=a[f].texture,D.uniforms.tVel.value=s[f].texture}var y={material:D,refAttribute:function(){return new THREE.BufferAttribute(c,2)},setPoints:function(_,W){var V=Wr(_);b.fill(0),P.fill(0),b.set(V.init.subarray(0,W*4)),P.set(V.tgt.subarray(0,W*4)),C.needsUpdate=!0,S.needsUpdate=!0;var w=r.getRenderTarget();f=0,A.uniforms.tSrc.value=C,j(A,a[0]),r.setRenderTarget(s[0]),r.clear(!0,!1,!1),r.setRenderTarget(w),B()},step:function(_,W){var V=r.getRenderTarget(),w=k.uniforms;w.time.value=_,W?(w.mouseOn.value=1,w.radius.value=W.radius,w.mousePos.value.copy(W.pos),w.mouseVel.value.set(W.vel.x,W.vel.y),w.mouseVelLen.value=W.vel.length()):w.mouseOn.value=0;var x=1-f;w.tPos.value=a[f].texture,w.tVel.value=s[f].texture,j(k,s[x]),N.uniforms.tPos.value=a[f].texture,N.uniforms.tVel.value=s[x].texture,j(N,a[x]),f=x,r.setRenderTarget(V),D.uniforms.uTime.value=_,B()},upload:function(){[u,m,S,C].forEach(function(_){r.initTexture(_)})},compile:function(_){var W=T.material;T.material=[A,k,N][_],r.compile(H,$),T.material=W},dispose:function(){a.concat(s).forEach(function(_){_.dispose()}),[u,m,S,C].forEach(function(_){_.dispose()}),[k,N,A,D].forEach(function(_){_.dispose()}),T.geometry.dispose()}};return n.sim=y,y}var Nt={};function Xt(n){return Nt[n]||(Nt[n]=new Promise(function(t,r){let e=document.createElement("script");e.src=n,e.onload=t,e.onerror=r,document.head.appendChild(e)})),Nt[n]}function wn(n){var t=!window.matchMedia("(hover: hover) and (pointer: fine)").matches,r=new THREE.Scene,e=new THREE.PerspectiveCamera(50,16/9,1,5e3);e.position.set(0,0,700);var o=it("case",1920,1080),i=o.renderer,a=null;n.appendChild(i.domElement),r.add(new THREE.AmbientLight(2760464,1));var s=new THREE.PointLight(16107370,3,1400);s.position.set(300,350,400),r.add(s);var f=new THREE.PointLight(13931578,2.4,1200);f.position.set(-300,-100,300),r.add(f);var l=new THREE.PointLight(5913114,1.2,900);l.position.set(0,200,-300),r.add(l);var p=new THREE.PointLight(16750916,1.3,600);p.position.set(0,-250,200),r.add(p);var v=0,c=0,u=0,m=0,P=!1,S=0,b=0,C=Math.PI*2/6,H=new THREE.Vector2(9999,9999),$=new THREE.Raycaster,T=120,G=new THREE.Vector3(9999,9999,0),k=new THREE.Vector3(9999,9999,0),N=new THREE.Vector3,A=!1,D=0,j=0,B=8e4,y=.03,_=.95,W=.005,V=B,w=null,x,d,U,R,ee,te,z=0,O=!1,F=0,J=[new THREE.Color(13684943),new THREE.Color(13355977),new THREE.Color(14013908),new THREE.Color(13027013),new THREE.Color(14342873),new THREE.Color(12632255),new THREE.Color(12105911),new THREE.Color(13487564)];function Q(){var M=new THREE.BufferGeometry;x=new Float32Array(V*3),d=new Float32Array(V*3),U=new Float32Array(V*3),R=new Float32Array(V*3),ee=new Float32Array(V),te=new Float32Array(V),M.setAttribute("position",new THREE.BufferAttribute(x,3)),M.setAttribute("color",new THREE.BufferAttribute(R,3)),M.setAttribute("size",new THREE.BufferAttribute(ee,1)),M.setAttribute("alpha",new THREE.BufferAttribute(te,1)),M.setAttribute("velocity",new THREE.BufferAttribute(d,3));var q=`attribute float size; attribute float alpha; attribute vec3 velocity;
varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;
void main() {
  vColor = color; vAlpha = alpha;
  vec4 mvPos = modelViewMatrix * vec4(position,1.0);
  vDist = -mvPos.z;
  vec3 velW = mat3(modelViewMatrix) * velocity;
  float spd = length(velW); vSpeed = min(spd*0.6,1.0);
  float baseSize = size*(400.0/-mvPos.z);
  gl_PointSize = baseSize*(1.0+vSpeed*2.5);
  vStretchDir = spd > 0.001 ? normalize(velW.xy) : vec2(0,1);
  gl_Position = projectionMatrix * mvPos;
}`,h=`varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;
void main() {
  vec2 c = gl_PointCoord-vec2(0.5);
  float along = dot(c,vStretchDir), perp = length(c-along*vStretchDir);
  float dist = length(vec2(along, perp*(1.0+vSpeed*2.5)));
  if(dist>0.5) discard;
  float glow = exp(-dist*4.0)*0.8, core = smoothstep(0.5,0.0,dist);
  float heat = 1.0+vSpeed*0.6;
  vec3 col = mix(vColor, vColor*1.4*heat, glow+vSpeed*0.3);
  col = mix(vec3(0.02,0.015,0.01), col, exp(-vDist*0.001));
  gl_FragColor = vec4(col, vAlpha*(core+glow*0.5)*mix(1.0,0.7,vSpeed*smoothstep(0.0,0.5,dist)));
}`;a=ct(o,V),a&&M.setAttribute("ref",a.refAttribute());var ne=a?a.material:o.mat||(o.mat=new THREE.ShaderMaterial({vertexShader:q,fragmentShader:h,transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0}));w=new THREE.Points(M,ne),a&&(w.frustumCulled=!1),r.add(w)}function se(M,q){return Ke(M,q)}function Y(M){z=M.length/4;for(var q=0;q<z;q++){var h=q*3,ne=q*4,re=M[ne],be=M[ne+1],E=M[ne+2],I=M[ne+3];x[h]=re,x[h+1]=be+40,x[h+2]=E,d[h]=d[h+1]=d[h+2]=0,U[h]=re,U[h+1]=be,U[h+2]=E;var g=J[Math.floor(Math.random()*J.length)],X=.7+Math.random()*.4;R[h]=g.r*X,R[h+1]=g.g*X,R[h+2]=g.b*X,ee[q]=1.8+Math.random()*3.8,te[q]=.3+(I||.7)*.75}a&&a.setPoints(M,z),w.geometry.setDrawRange(0,z),["position","color","size","alpha"].forEach(function(oe){w.geometry.attributes[oe].needsUpdate=!0}),O=!0}function Pe(M){return se(M,Math.min(V,B)).then(function(q){q.length&&w&&Y(q)})}function fe(M){if(!(!O||!z)){if(F+=M,a){a.step(F,A?{pos:G,vel:N,radius:T}:null);return}for(var q=0;q<z;q++){var h=q*3,ne=q*1.37;if(d[h]+=Math.sin(F*.4+ne)*.008+Math.sin(F*1.1+ne*2.3)*.003,d[h+1]+=Math.cos(F*.35+ne*.7)*.008+Math.sin(F*.9+ne*1.5)*.004,d[h+2]+=Math.sin(F*.25+ne*1.1)*.004,d[h+1]-=y*.06,d[h]+=Math.sin(F*.25+x[h+1]*.008)*W*.6,d[h+2]+=Math.cos(F*.3+x[h]*.008)*W*.3,A){var re=x[h]-G.x,be=x[h+1]-G.y,E=x[h+2]-G.z,I=re*re+be*be+E*E,g=T*T;if(I<g&&I>.25){var X=Math.sqrt(I),oe=X/T,ae=(q*2654435761&65535)/65535,Ee=.6+ae*.8,me=Math.pow(1-oe,1.5+ae),Se=1+Math.min(N.length()*.12,1),de=me*Ee*1.2*Se,He=1/X;d[h]+=re*He*de,d[h+1]+=be*He*de,d[h+2]+=E*He*de*.2;var Ae=.02+ae*.06;d[h]+=N.x*me*Ae,d[h+1]+=N.y*me*Ae;var ht=me*.15;d[h]+=(ae-.5)*ht,d[h+1]+=((q*48271&65535)/65535-.5)*ht}}var nt=U[h],zt=U[h+1]+40,lt=U[h+2],We=nt-x[h],rt=zt-x[h+1],ot=lt-x[h+2],Lt=Math.sqrt(We*We+rt*rt+ot*ot),Dt=(q*48271&65535)/65535,kt=.003+Dt*.003,ut=1+Math.min(Lt*.002,.5),Ne=kt*ut;d[h]+=We*Ne,d[h+1]+=rt*Ne,d[h+2]+=ot*Ne;var vt=(q*16807&65535)/65535,dt=_*(.92+vt*.06);d[h]*=dt,d[h+1]*=dt,d[h+2]*=dt,x[h]+=d[h],x[h+1]+=d[h+1],x[h+2]+=d[h+2];var Ut=Math.sqrt(Math.pow(x[h]-U[h],2)+Math.pow(x[h+1]-U[h+1],2)+Math.pow(x[h+2]-U[h+2],2));te[q]=.15+.55*(1-Math.min(Ut*.005,1))+Math.sin(F*1.5+q*.01)*.05}w.geometry.attributes.position.needsUpdate=!0,w.geometry.attributes.alpha.needsUpdate=!0,w.geometry.attributes.velocity.needsUpdate=!0}}var Re=new THREE.Matrix4,Qe=new THREE.Plane().setFromNormalAndCoplanarPoint(new THREE.Vector3(0,0,1),new THREE.Vector3),Ve=new THREE.Vector3;function K(M,q){var h=i.domElement.getBoundingClientRect();if(!(h.width===0||h.height===0)&&(H.set((M-h.left)/h.width*2-1,-((q-h.top)/h.height)*2+1),$.setFromCamera(H,e),$.ray.intersectPlane(Qe,Ve))){k.copy(G),w&&G.copy(Ve).applyMatrix4(Re.copy(w.matrixWorld).invert()),N.subVectors(G,k);var ne=N.length();ne>15&&N.multiplyScalar(15/ne)}}function Z(M,q){var h=n.getBoundingClientRect();return M>=h.left&&M<=h.right&&q>=h.top&&q<=h.bottom}var L=n.querySelector("#logo-coords"),ue=n.querySelector("#logo-drag-label"),we=!1;if(!t){var Fe=function(M){D=M.clientX,j=M.clientY;var q=Z(M.clientX,M.clientY);if(q){A=!0,K(M.clientX,M.clientY);var h=n.getBoundingClientRect(),ne=Math.round(M.clientX-h.left),re=Math.round(M.clientY-h.top);L&&(L.textContent="X: "+ne+"PX    Y: "+re+"PX")}else A=!1,G.set(9999,9999,0);P&&(v+=(M.clientX-S)*.005,u+=(M.clientY-b)*.005,u=Math.max(-Math.PI/2,Math.min(Math.PI/2,u)),S=M.clientX,b=M.clientY)},ye=function(M){Z(M.clientX,M.clientY)&&(P=!0,S=M.clientX,b=M.clientY)},pe=function(){P=!1,v=0,u=0,c=c%(Math.PI*2),c>Math.PI&&(c-=Math.PI*2),c<-Math.PI&&(c+=Math.PI*2)};window.addEventListener("mousemove",Fe),window.addEventListener("mousedown",ye),window.addEventListener("mouseup",pe)}function ge(){for(var M=4e3,q=new THREE.BufferGeometry,h=new Float32Array(M*3),ne=new Float32Array(M*3),re=0;re<M;re++){h[re*3]=(Math.random()-.5)*2200,h[re*3+1]=(Math.random()-.5)*1800,h[re*3+2]=-200-Math.random()*1800;var be=J[Math.floor(Math.random()*J.length)],E=.2+Math.random()*.3;ne[re*3]=be.r*E,ne[re*3+1]=be.g*E,ne[re*3+2]=be.b*E}q.setAttribute("position",new THREE.BufferAttribute(h,3)),q.setAttribute("color",new THREE.BufferAttribute(ne,3));var I=document.createElement("canvas");I.width=I.height=32;var g=I.getContext("2d"),X=g.createRadialGradient(16,16,0,16,16,16);X.addColorStop(0,"rgba(255,255,255,1)"),X.addColorStop(.3,"rgba(255,255,255,0.6)"),X.addColorStop(.7,"rgba(255,255,255,0.15)"),X.addColorStop(1,"rgba(255,255,255,0)"),g.fillStyle=X,g.fillRect(0,0,32,32);var oe=o.dustMat||(o.dustMat=new THREE.PointsMaterial({size:1.5,map:new THREE.CanvasTexture(I),transparent:!0,opacity:.15,vertexColors:!0,blending:THREE.AdditiveBlending,depthWrite:!1,sizeAttenuation:!0})),ae=new THREE.Points(q,oe);return ae.userData={positions:h,count:M},r.add(ae),ae}var ce=null,ke='<svg width="1900" height="960" viewBox="0 0 1900 960" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M960 0C960 780 1120 940 1900 940V960H0V940C780 940 940 780 940 0H960Z" fill="white"/></svg>',Be=new THREE.Clock,qe=!0,et=new IntersectionObserver(function(M){qe=M[0].isIntersecting,M[0].isIntersecting&&!we&&!t&&(we=!0,L&&(L.style.transform="translateY(0)"),ue&&(ue.style.transform="translateY(0)"))},{threshold:.1});et.observe(n);var he=!1,Ge=null,Ue=0;function le(){if(he=!0,clearTimeout(Ge),Ge=setTimeout(function(){he=!1},150),!t){var M=yt();M.known&&(D=M.x,j=M.y);var q=Z(D,j);q?(A=!0,K(D,j)):(A=!1,G.set(9999,9999,0))}}window.addEventListener("scroll",le,{passive:!0});var tt=null;function gt(){if(tt=requestAnimationFrame(gt),!!qe){Ue++;var M=Math.min(Be.getDelta(),.05),q=Be.elapsedTime;if(t)c+=C*M;else{var h=v-c;h=h%(Math.PI*2),h>Math.PI&&(h-=Math.PI*2),h<-Math.PI&&(h+=Math.PI*2),c+=h*.12,m+=(u-m)*.12}if(w&&(w.rotation.x=m,w.rotation.y=c,w.position.y=-15),ce){for(var ne=ce.userData.positions,re=0;re<ce.userData.count;re++)ne[re*3+1]+=Math.sin(q*.2+re)*.05,ne[re*3]+=Math.cos(q*.15+re*.5)*.03;ce.geometry.attributes.position.needsUpdate=!0,ce.rotation.y+=1e-4,ce.position.x=-c*35*.35,ce.position.y=m*28*.35}s.position.x=300+Math.sin(q*.3)*100,s.position.y=350+Math.cos(q*.2)*80,f.intensity=2+Math.sin(q*.5)*.4,p.intensity=.8+Math.sin(q*.4+1)*.3,!(t&&he&&Ue%4!==0)&&(fe(M),i.render(r,e))}}var ze=!1;function Ie(){return new Promise(function(M){requestAnimationFrame(function(){setTimeout(M,0)})})}return(async function(){if(await Promise.all([En(V),Ke(ke,Math.min(V,B))]),await Ie(),!ze&&(Q(),await Ie(),!ze&&(a&&a.upload(),await Ie(),!ze))){for(var q=0;q<3;q++)if(a&&a.compile(q),await Ie(),ze)return;ce=t?null:ge(),await Pe(ke),await Ie(),!ze&&(i.compile(r,e),await Ie(),!ze&&gt())}})(),function(){ze=!0,cancelAnimationFrame(tt),t||(window.removeEventListener("mousemove",Fe),window.removeEventListener("mousedown",ye),window.removeEventListener("mouseup",pe)),window.removeEventListener("scroll",le),clearTimeout(Ge),et.disconnect(),r.traverse(function(M){M.geometry&&M.geometry.dispose()}),st("case",o),w=null}}function Sn(n){var t=new THREE.Scene,r=new THREE.PerspectiveCamera(50,1,1,5e3);r.position.set(0,0,700);var e=it("card",1080,1080),o=e.renderer,i=null;n.appendChild(o.domElement),t.add(new THREE.AmbientLight(2760464,1));var a=new THREE.PointLight(16107370,3,1400);a.position.set(300,350,400),t.add(a);var s=new THREE.PointLight(13931578,2.4,1200);s.position.set(-300,-100,300),t.add(s);var f=new THREE.PointLight(5913114,1.2,900);f.position.set(0,200,-300),t.add(f);var l=new THREE.PointLight(16750916,1.3,600);l.position.set(0,-250,200),t.add(l);var p=0,v=Math.PI*2/6,c=8e4,u=.03,m=.95,P=.005,S=c,b=null,C,H,$,T,G,k,N=0,A=!1,D=0,j=[new THREE.Color(13684943),new THREE.Color(13355977),new THREE.Color(14013908),new THREE.Color(13027013),new THREE.Color(14342873),new THREE.Color(12632255),new THREE.Color(12105911),new THREE.Color(13487564)];function B(){var K=new THREE.BufferGeometry;C=new Float32Array(S*3),H=new Float32Array(S*3),$=new Float32Array(S*3),T=new Float32Array(S*3),G=new Float32Array(S),k=new Float32Array(S),K.setAttribute("position",new THREE.BufferAttribute(C,3)),K.setAttribute("color",new THREE.BufferAttribute(T,3)),K.setAttribute("size",new THREE.BufferAttribute(G,1)),K.setAttribute("alpha",new THREE.BufferAttribute(k,1)),K.setAttribute("velocity",new THREE.BufferAttribute(H,3));var Z=`attribute float size; attribute float alpha; attribute vec3 velocity;
varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;
void main() {
  vColor = color; vAlpha = alpha;
  vec4 mvPos = modelViewMatrix * vec4(position,1.0);
  vDist = -mvPos.z;
  vec3 velW = mat3(modelViewMatrix) * velocity;
  float spd = length(velW); vSpeed = min(spd*0.6,1.0);
  float baseSize = size*(400.0/-mvPos.z);
  gl_PointSize = baseSize*(1.0+vSpeed*2.5);
  vStretchDir = spd > 0.001 ? normalize(velW.xy) : vec2(0,1);
  gl_Position = projectionMatrix * mvPos;
}`,L=`varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;
void main() {
  vec2 c = gl_PointCoord-vec2(0.5);
  float along = dot(c,vStretchDir), perp = length(c-along*vStretchDir);
  float dist = length(vec2(along, perp*(1.0+vSpeed*2.5)));
  if(dist>0.5) discard;
  float glow = exp(-dist*4.0)*0.8, core = smoothstep(0.5,0.0,dist);
  float heat = 1.0+vSpeed*0.6;
  vec3 col = mix(vColor, vColor*1.4*heat, glow+vSpeed*0.3);
  col = mix(vec3(0.02,0.015,0.01), col, exp(-vDist*0.001));
  gl_FragColor = vec4(col, vAlpha*(core+glow*0.5)*mix(1.0,0.7,vSpeed*smoothstep(0.0,0.5,dist)));
}`;i=ct(e,S),i&&K.setAttribute("ref",i.refAttribute());var ue=i?i.material:e.mat||(e.mat=new THREE.ShaderMaterial({vertexShader:Z,fragmentShader:L,transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0}));b=new THREE.Points(K,ue),i&&(b.frustumCulled=!1),t.add(b)}function y(K,Z){return Ke(K,Z)}function _(K){N=K.length/4;for(var Z=0;Z<N;Z++){var L=Z*3,ue=Z*4,we=K[ue],Fe=K[ue+1],ye=K[ue+2],pe=K[ue+3];C[L]=we,C[L+1]=Fe+40,C[L+2]=ye,H[L]=H[L+1]=H[L+2]=0,$[L]=we,$[L+1]=Fe,$[L+2]=ye;var ge=j[Math.floor(Math.random()*j.length)],ce=.7+Math.random()*.4;T[L]=ge.r*ce,T[L+1]=ge.g*ce,T[L+2]=ge.b*ce,G[Z]=1.8+Math.random()*3.8,k[Z]=.3+(pe||.7)*.75}i&&i.setPoints(K,N),b.geometry.setDrawRange(0,N),["position","color","size","alpha"].forEach(function(ke){b.geometry.attributes[ke].needsUpdate=!0}),A=!0}function W(K){return y(K,Math.min(S,c)).then(function(Z){Z.length&&b&&_(Z)})}function V(K){if(!(!A||!N)){if(D+=K,i){i.step(D,null);return}for(var Z=0;Z<N;Z++){var L=Z*3,ue=Z*1.37;H[L]+=Math.sin(D*.4+ue)*.008+Math.sin(D*1.1+ue*2.3)*.003,H[L+1]+=Math.cos(D*.35+ue*.7)*.008+Math.sin(D*.9+ue*1.5)*.004,H[L+2]+=Math.sin(D*.25+ue*1.1)*.004,H[L+1]-=u*.06,H[L]+=Math.sin(D*.25+C[L+1]*.008)*P*.6,H[L+2]+=Math.cos(D*.3+C[L]*.008)*P*.3;var we=$[L],Fe=$[L+1]+40,ye=$[L+2],pe=we-C[L],ge=Fe-C[L+1],ce=ye-C[L+2],ke=Math.sqrt(pe*pe+ge*ge+ce*ce),Be=(Z*48271&65535)/65535,qe=.003+Be*.003,et=1+Math.min(ke*.002,.5),he=qe*et;H[L]+=pe*he,H[L+1]+=ge*he,H[L+2]+=ce*he;var Ge=(Z*16807&65535)/65535,Ue=m*(.92+Ge*.06);H[L]*=Ue,H[L+1]*=Ue,H[L+2]*=Ue,C[L]+=H[L],C[L+1]+=H[L+1],C[L+2]+=H[L+2];var le=Math.sqrt(Math.pow(C[L]-$[L],2)+Math.pow(C[L+1]-$[L+1],2)+Math.pow(C[L+2]-$[L+2],2));k[Z]=.15+.55*(1-Math.min(le*.005,1))+Math.sin(D*1.5+Z*.01)*.05}b.geometry.attributes.position.needsUpdate=!0,b.geometry.attributes.alpha.needsUpdate=!0,b.geometry.attributes.velocity.needsUpdate=!0}}B();for(var w=4e3,x=new THREE.BufferGeometry,d=new Float32Array(w*3),U=new Float32Array(w*3),R=0;R<w;R++){d[R*3]=(Math.random()-.5)*2200,d[R*3+1]=(Math.random()-.5)*1800,d[R*3+2]=-200-Math.random()*1800;var ee=j[Math.floor(Math.random()*j.length)],te=.2+Math.random()*.3;U[R*3]=ee.r*te,U[R*3+1]=ee.g*te,U[R*3+2]=ee.b*te}x.setAttribute("position",new THREE.BufferAttribute(d,3)),x.setAttribute("color",new THREE.BufferAttribute(U,3));var z=document.createElement("canvas");z.width=z.height=32;var O=z.getContext("2d"),F=O.createRadialGradient(16,16,0,16,16,16);F.addColorStop(0,"rgba(255,255,255,1)"),F.addColorStop(.3,"rgba(255,255,255,0.6)"),F.addColorStop(.7,"rgba(255,255,255,0.15)"),F.addColorStop(1,"rgba(255,255,255,0)"),O.fillStyle=F,O.fillRect(0,0,32,32);var J=e.dustMat||(e.dustMat=new THREE.PointsMaterial({size:1.5,map:new THREE.CanvasTexture(z),transparent:!0,opacity:.15,vertexColors:!0,blending:THREE.AdditiveBlending,depthWrite:!1,sizeAttenuation:!0})),Q=new THREE.Points(x,J);t.add(Q);var se='<svg width="1900" height="960" viewBox="0 0 1900 960" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M960 0C960 780 1120 940 1900 940V960H0V940C780 940 940 780 940 0H960Z" fill="white"/></svg>';W(se);var Y=new THREE.Clock,Pe=!1,fe=new IntersectionObserver(function(K){Pe=K[0].isIntersecting},{threshold:0});fe.observe(n);var Re=n.querySelectorAll("#logo-coords, #logo-drag-label");Re.forEach(function(K){K.parentElement.style.display="none"});var Qe=null;function Ve(){if(Qe=requestAnimationFrame(Ve),!!Pe){var K=Math.min(Y.getDelta(),.05),Z=Y.elapsedTime;p+=v*K,b&&(b.rotation.y=p,b.position.y=5,b.scale.setScalar(.85));for(var L=0;L<w;L++)d[L*3+1]+=Math.sin(Z*.2+L)*.05,d[L*3]+=Math.cos(Z*.15+L*.5)*.03;x.attributes.position.needsUpdate=!0,Q.rotation.y+=1e-4,Q.position.x=-p*35*.35,a.position.x=300+Math.sin(Z*.3)*100,a.position.y=350+Math.cos(Z*.2)*80,s.intensity=2+Math.sin(Z*.5)*.4,l.intensity=.8+Math.sin(Z*.4+1)*.3,V(K),o.render(t,r)}}return Ve(),function(){cancelAnimationFrame(Qe),fe.disconnect(),t.traverse(function(K){K.geometry&&K.geometry.dispose()}),st("card",e),b=null}}var An="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";function Cn(n){let t=n.querySelector("#logo-canvas-container");if(!t)return;let r=!!t.closest('[data-flip-element="target"]');function e(){let o=!1,i=null;return Xt(An).then(function(){o||(i=r?eo(t):wn(t))}),function(){o=!0,i&&i()}}return r?e():at(t,e)}function Mn(n){let t=n.querySelector("#axion-card");if(t)return at(t,function(){let r=!1,e=null;return Xt(An).then(function(){r||(e=Sn(t))}),function(){r=!0,e&&e()}})}function eo(n){var t="ontouchstart"in window||navigator.maxTouchPoints>0,r=new THREE.Scene,e=new THREE.PerspectiveCamera(50,16/9,1,5e3);e.position.set(0,0,700);var o=it("home",1920,1080),i=o.renderer,a=null;n.appendChild(i.domElement),r.add(new THREE.AmbientLight(2760464,1));var s=new THREE.PointLight(16107370,3,1400);s.position.set(300,350,400),r.add(s);var f=new THREE.PointLight(13931578,2.4,1200);f.position.set(-300,-100,300),r.add(f);var l=new THREE.PointLight(5913114,1.2,900);l.position.set(0,200,-300),r.add(l);var p=new THREE.PointLight(16750916,1.3,600);p.position.set(0,-250,200),r.add(p);var v=0,c=0,u=0,m=0,P=!1,S=0,b=0,C=Math.PI*2/6,H=new THREE.Vector2(9999,9999),$=new THREE.Raycaster,T=120,G=new THREE.Vector3(9999,9999,0),k=new THREE.Vector3(9999,9999,0),N=new THREE.Vector3,A=!1,D=0,j=0,B=8e4,y=.03,_=.95,W=.005,V=B,w=null,x,d,U,R,ee,te,z=0,O=!1,F=!1,J=0,Q=0,se=null,Y=[new THREE.Color(13684943),new THREE.Color(13355977),new THREE.Color(14013908),new THREE.Color(13027013),new THREE.Color(14342873),new THREE.Color(12632255),new THREE.Color(12105911),new THREE.Color(13487564)];function Pe(){var E=new THREE.BufferGeometry;x=new Float32Array(V*3),d=new Float32Array(V*3),U=new Float32Array(V*3),R=new Float32Array(V*3),ee=new Float32Array(V),te=new Float32Array(V),E.setAttribute("position",new THREE.BufferAttribute(x,3)),E.setAttribute("color",new THREE.BufferAttribute(R,3)),E.setAttribute("size",new THREE.BufferAttribute(ee,1)),E.setAttribute("alpha",new THREE.BufferAttribute(te,1)),E.setAttribute("velocity",new THREE.BufferAttribute(d,3));var I=`attribute float size; attribute float alpha; attribute vec3 velocity;
varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;
void main() {
  vColor = color; vAlpha = alpha;
  vec4 mvPos = modelViewMatrix * vec4(position,1.0);
  vDist = -mvPos.z;
  vec3 velW = mat3(modelViewMatrix) * velocity;
  float spd = length(velW); vSpeed = min(spd*0.6,1.0);
  float baseSize = size*(400.0/-mvPos.z);
  gl_PointSize = baseSize*(1.0+vSpeed*2.5);
  vStretchDir = spd > 0.001 ? normalize(velW.xy) : vec2(0,1);
  gl_Position = projectionMatrix * mvPos;
}`,g=`varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;
void main() {
  vec2 c = gl_PointCoord-vec2(0.5);
  float along = dot(c,vStretchDir), perp = length(c-along*vStretchDir);
  float dist = length(vec2(along, perp*(1.0+vSpeed*2.5)));
  if(dist>0.5) discard;
  float glow = exp(-dist*4.0)*0.8, core = smoothstep(0.5,0.0,dist);
  float heat = 1.0+vSpeed*0.6;
  vec3 col = mix(vColor, vColor*1.4*heat, glow+vSpeed*0.3);
  col = mix(vec3(0.02,0.015,0.01), col, exp(-vDist*0.001));
  gl_FragColor = vec4(col, vAlpha*(core+glow*0.5)*mix(1.0,0.7,vSpeed*smoothstep(0.0,0.5,dist)));
}`;a=ct(o,V),a&&E.setAttribute("ref",a.refAttribute());var X=a?a.material:o.mat||(o.mat=new THREE.ShaderMaterial({vertexShader:I,fragmentShader:g,transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0}));w=new THREE.Points(E,X),a&&(w.frustumCulled=!1),r.add(w)}function fe(E,I){return Ke(E,I)}function Re(E){z=E.length/4;for(var I=0;I<z;I++){var g=I*3,X=I*4,oe=E[X],ae=E[X+1],Ee=E[X+2],me=E[X+3];x[g]=oe,x[g+1]=ae+40,x[g+2]=Ee,d[g]=d[g+1]=d[g+2]=0,U[g]=oe,U[g+1]=ae,U[g+2]=Ee;var Se=Y[Math.floor(Math.random()*Y.length)],de=.7+Math.random()*.4;R[g]=Se.r*de,R[g+1]=Se.g*de,R[g+2]=Se.b*de,ee[I]=1.8+Math.random()*3.8,te[I]=.3+(me||.7)*.75}a&&a.setPoints(E,z),w.geometry.setDrawRange(0,z),["position","color","size","alpha"].forEach(function(He){w.geometry.attributes[He].needsUpdate=!0}),O=!0,F=!1,J=1}function Qe(E){return fe(E,Math.min(V,B)).then(function(I){I.length&&w&&Re(I)})}function Ve(E){if(!(!O||!z)){if(Q+=E,a){a.step(Q,A&&le==="interactive"?{pos:G,vel:N,radius:T}:null);return}for(var I=0;I<z;I++){var g=I*3,X=I*1.37;if(d[g]+=Math.sin(Q*.4+X)*.008+Math.sin(Q*1.1+X*2.3)*.003,d[g+1]+=Math.cos(Q*.35+X*.7)*.008+Math.sin(Q*.9+X*1.5)*.004,d[g+2]+=Math.sin(Q*.25+X*1.1)*.004,d[g+1]-=y*.06,d[g]+=Math.sin(Q*.25+x[g+1]*.008)*W*.6,d[g+2]+=Math.cos(Q*.3+x[g]*.008)*W*.3,A&&le==="interactive"){var oe=x[g]-G.x,ae=x[g+1]-G.y,Ee=x[g+2]-G.z,me=oe*oe+ae*ae+Ee*Ee,Se=T*T;if(me<Se&&me>.25){var de=Math.sqrt(me),He=de/T,Ae=(I*2654435761&65535)/65535,ht=.6+Ae*.8,nt=Math.pow(1-He,1.5+Ae),zt=1+Math.min(N.length()*.12,1),lt=nt*ht*1.2*zt,We=1/de;d[g]+=oe*We*lt,d[g+1]+=ae*We*lt,d[g+2]+=Ee*We*lt*.2;var rt=.02+Ae*.06;d[g]+=N.x*nt*rt,d[g+1]+=N.y*nt*rt;var ot=nt*.15;d[g]+=(Ae-.5)*ot,d[g+1]+=((I*48271&65535)/65535-.5)*ot}}var Lt=U[g],Dt=U[g+1]+40,kt=U[g+2],ut=Lt-x[g],Ne=Dt-x[g+1],vt=kt-x[g+2],dt=Math.sqrt(ut*ut+Ne*Ne+vt*vt),Ut=(I*48271&65535)/65535,Sr=.003+Ut*.003,Ar=1+Math.min(dt*.002,.5),It=Sr*Ar;d[g]+=ut*It,d[g+1]+=Ne*It,d[g+2]+=vt*It;var Cr=(I*16807&65535)/65535,Ht=_*(.92+Cr*.06);d[g]*=Ht,d[g+1]*=Ht,d[g+2]*=Ht,x[g]+=d[g],x[g+1]+=d[g+1],x[g+2]+=d[g+2];var Mr=Math.sqrt(Math.pow(x[g]-U[g],2)+Math.pow(x[g+1]-U[g+1],2)+Math.pow(x[g+2]-U[g+2],2));te[I]=.15+.55*(1-Math.min(Mr*.005,1))+Math.sin(Q*1.5+I*.01)*.05}w.geometry.attributes.position.needsUpdate=!0,w.geometry.attributes.alpha.needsUpdate=!0,w.geometry.attributes.velocity.needsUpdate=!0}}var K=new THREE.Matrix4,Z=new THREE.Plane().setFromNormalAndCoplanarPoint(new THREE.Vector3(0,0,1),new THREE.Vector3),L=new THREE.Vector3;function ue(E,I){var g=i.domElement.getBoundingClientRect();if(!(g.width===0||g.height===0)&&(H.set((E-g.left)/g.width*2-1,-((I-g.top)/g.height)*2+1),$.setFromCamera(H,e),$.ray.intersectPlane(Z,L))){k.copy(G),w&&G.copy(L).applyMatrix4(K.copy(w.matrixWorld).invert()),N.subVectors(G,k);var X=N.length();X>15&&N.multiplyScalar(15/X)}}var we=null;function Fe(){return we||(we=n.closest('[data-flip-element="target"]')||n),we}function ye(E,I){var g=Fe().getBoundingClientRect();return E>=g.left&&E<=g.right&&I>=g.top&&I<=g.bottom}var pe=n.querySelector("#logo-coords"),ge=n.querySelector("#logo-drag-label"),ce=!1;function ke(E){if(D=E.clientX,j=E.clientY,t||le!=="interactive"){A=!1,G.set(9999,9999,0);return}var I=ye(E.clientX,E.clientY);if(I){A=!0,ue(E.clientX,E.clientY);var g=Fe().getBoundingClientRect(),X=Math.round(E.clientX-g.left),oe=Math.round(E.clientY-g.top);pe&&(pe.textContent="X: "+X+"PX    Y: "+oe+"PX")}else A=!1,G.set(9999,9999,0);P&&(v+=(E.clientX-S)*.005,u+=(E.clientY-b)*.005,u=Math.max(-Math.PI/2,Math.min(Math.PI/2,u)),S=E.clientX,b=E.clientY)}function Be(E){t||le!=="interactive"||ye(E.clientX,E.clientY)&&(P=!0,S=E.clientX,b=E.clientY)}function qe(){t||(P=!1,v=0,u=0,c=c%(Math.PI*2),c>Math.PI&&(c-=Math.PI*2),c<-Math.PI&&(c+=Math.PI*2))}window.addEventListener("mousemove",ke),window.addEventListener("mousedown",Be),window.addEventListener("mouseup",qe);function et(){for(var E=4e3,I=new THREE.BufferGeometry,g=new Float32Array(E*3),X=new Float32Array(E*3),oe=0;oe<E;oe++){g[oe*3]=(Math.random()-.5)*2200,g[oe*3+1]=(Math.random()-.5)*1800,g[oe*3+2]=-200-Math.random()*1800;var ae=Y[Math.floor(Math.random()*Y.length)],Ee=.2+Math.random()*.3;X[oe*3]=ae.r*Ee,X[oe*3+1]=ae.g*Ee,X[oe*3+2]=ae.b*Ee}I.setAttribute("position",new THREE.BufferAttribute(g,3)),I.setAttribute("color",new THREE.BufferAttribute(X,3));var me=document.createElement("canvas");me.width=me.height=32;var Se=me.getContext("2d"),de=Se.createRadialGradient(16,16,0,16,16,16);de.addColorStop(0,"rgba(255,255,255,1)"),de.addColorStop(.3,"rgba(255,255,255,0.6)"),de.addColorStop(.7,"rgba(255,255,255,0.15)"),de.addColorStop(1,"rgba(255,255,255,0)"),Se.fillStyle=de,Se.fillRect(0,0,32,32);var He=o.dustMat||(o.dustMat=new THREE.PointsMaterial({size:1.5,map:new THREE.CanvasTexture(me),transparent:!0,opacity:.15,vertexColors:!0,blending:THREE.AdditiveBlending,depthWrite:!1,sizeAttenuation:!0})),Ae=new THREE.Points(I,He);return Ae.userData={positions:g,count:E},r.add(Ae),Ae}Pe();var he=et(),Ge='<svg width="1900" height="960" viewBox="0 0 1900 960" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M960 0C960 780 1120 940 1900 940V960H0V940C780 940 940 780 940 0H960Z" fill="white"/></svg>';Qe(Ge);var Ue=new THREE.Clock,le="spin",tt=null;function gt(){if(t){le="spin";return}if(tt===null){var E=document.querySelector(".scaling-element-video");tt=E&&getComputedStyle(E).display!=="none"}if(!tt){le="spin";return}var I=window._flipProgress||0;I>.85?le="interactive":I>.7?le="transition":le="spin"}var ze="spin",Ie=!0,M=new IntersectionObserver(function(E){Ie=E[0].isIntersecting},{threshold:0});M.observe(n);var q=!1,h=null,ne=0;function re(){q=!0,clearTimeout(h),h=setTimeout(function(){q=!1},150);var E=yt();E.known&&(D=E.x,j=E.y);var I=ye(D,j);I?(A=!0,ue(D,j)):(A=!1,G.set(9999,9999,0))}window.addEventListener("scroll",re,{passive:!0});function be(){if(se=requestAnimationFrame(be),!!Ie){ne++;var E=Math.min(Ue.getDelta(),.05),I=Ue.elapsedTime;gt(),ze==="interactive"&&le!=="interactive"&&(A=!1,G.set(9999,9999,0),P=!1);var g=le==="transition"||le==="interactive";if(g&&!ce?(ce=!0,ge&&(ge.style.transform="translateY(0)"),pe&&(pe.style.transform="translateY(0)")):!g&&ce&&(ce=!1,ge&&(ge.style.transform="translateY(100%)"),pe&&(pe.style.transform="translateY(100%)")),ze=le,A&&!ye(D,j)&&(A=!1,G.set(9999,9999,0)),le==="spin")c+=C*E,m+=(0-m)*.05;else if(le==="transition")c=c%(Math.PI*2),c>Math.PI&&(c-=Math.PI*2),c<-Math.PI&&(c+=Math.PI*2),c+=(0-c)*.025,m+=(0-m)*.025;else{var X=v-c;X=X%(Math.PI*2),X>Math.PI&&(X-=Math.PI*2),X<-Math.PI&&(X+=Math.PI*2),c+=X*.12,m+=(u-m)*.12}w&&(w.rotation.x=m,w.rotation.y=c,w.scale.setScalar(1),w.position.y=-15);for(var oe=he.userData.positions,ae=0;ae<he.userData.count;ae++)oe[ae*3+1]+=Math.sin(I*.2+ae)*.05,oe[ae*3]+=Math.cos(I*.15+ae*.5)*.03;he.geometry.attributes.position.needsUpdate=!0,he.rotation.y+=1e-4,he.position.x=-c*35*.35,he.position.y=m*28*.35,s.position.x=300+Math.sin(I*.3)*100,s.position.y=350+Math.cos(I*.2)*80,f.intensity=2+Math.sin(I*.5)*.4,p.intensity=.8+Math.sin(I*.4+1)*.3,!(t&&q&&ne%4!==0)&&(Ve(E),i.render(r,e))}}return be(),function(){cancelAnimationFrame(se),window.removeEventListener("mousemove",ke),window.removeEventListener("mousedown",Be),window.removeEventListener("mouseup",qe),window.removeEventListener("scroll",re),clearTimeout(h),M.disconnect(),r.traverse(function(E){E.geometry&&E.geometry.dispose()}),st("home",o),w=null}}function Rn(n){let t=document.querySelector("[data-load-wrap]");if(!t)return null;ve.stop();let r=t.querySelector("[data-load-bg]"),e=t.querySelector("[data-load-progress]"),o=t.querySelector("[data-load-logo]"),i=Array.from(t.querySelectorAll("[data-load-text]")),a=Array.from(t.querySelectorAll("[data-load-reset]:not([data-load-text])")),s=gsap.timeline({defaults:{ease:"loader",duration:3}}).set(t,{display:"block"}).to(e,{scaleX:1}).to(o,{clipPath:"inset(0% 0% 0% 0%)"},"<").to(t.querySelector(".loader__text-wrap"),{autoAlpha:0,duration:.5}).to(e,{scaleX:0,transformOrigin:"right center",duration:.5},"<").add("hideContent","<").fromTo(t,{clipPath:"polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)"},{clipPath:"polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",duration:.9,ease:Le},"hideContent").set(t,{display:"none"}).call(()=>{sessionStorage.setItem("visited","1")});if(a.length&&s.set(a,{autoAlpha:1},0),i.length>=2){let f=new SplitText(i[0],{type:"lines,chars",mask:"lines",aria:"hidden"}),l=new SplitText(i[1],{type:"lines,chars",mask:"lines",aria:"hidden"});gsap.set([f.chars,l.chars],{autoAlpha:0,yPercent:125}),gsap.set(i,{autoAlpha:1}),s.to(f.chars,{autoAlpha:1,yPercent:0,duration:.6,stagger:{each:.02}},0),s.to(f.chars,{autoAlpha:0,yPercent:-125,duration:.4,stagger:{each:.02}},">+=0.4"),s.to(l.chars,{autoAlpha:1,yPercent:0,duration:.6,stagger:{each:.02}},"<"),s.to(l.chars,{autoAlpha:0,yPercent:-125,duration:.4,stagger:{each:.02}},"hideContent-=0.5")}return s}var xe={duration:.8,ease:"expo.out"},Yt=.08,to={dark:{bar:"#000000",text:"#FFFFFF",hoverText:"#000000"},light:{bar:"#E5E5E5",text:"#000000",hoverText:"#000000"}},Fn={right:{prop:"scaleX",origin:"left center"},left:{prop:"scaleX",origin:"right center"},up:{prop:"scaleY",origin:"center bottom"},down:{prop:"scaleY",origin:"center top"}};function zn(n,t){var r=(1-t)*100+"%";return n==="left"?"inset(0% 0% 0% "+r+")":n==="up"?"inset("+r+" 0% 0% 0%)":n==="down"?"inset(0% 0% "+r+" 0%)":"inset(0% "+r+" 0% 0%)"}function no(n,t){var r=document.createElement("div");return r.className="highlight-marker-bar",Object.assign(r.style,{backgroundColor:n,transformOrigin:t}),r}function Ln(n){var t=n.querySelectorAll("[data-highlight-marker-reveal]");if(!t.length)return function(){};var r=[],e=window.matchMedia("(hover: hover) and (pointer: fine)").matches;return t.forEach(function(o){var i=o.getAttribute("data-marker-direction")||"right",a=o.getAttribute("data-marker-theme")||"#000000",s=o.getAttribute("data-marker-scroll-start")||"top 90%",f=a.startsWith("--")&&getComputedStyle(document.body).getPropertyValue(a).trim()||a,l=Fn[i]||Fn.right,p=to[o.getAttribute("data-highlight-marker-reveal")]||null;p&&(f=p.bar);var v=o.closest("[data-cursor-label]"),c={timeline:null,scrollTrigger:null,split:null,listeners:[]},u=!1,m=SplitText.create(o,{type:"lines",linesClass:"highlight-marker-line",aria:"none",autoSplit:!0,onSplit:function(P){c.timeline&&c.timeline.kill(),c.scrollTrigger&&c.scrollTrigger.kill(),o.querySelectorAll(".highlight-marker-bar").forEach(function(k){k.remove()}),c.listeners.forEach(function(k){k.el.removeEventListener(k.type,k.fn)}),c.listeners=[],u=!1;var S=P.lines,b=gsap.timeline({paused:!0,onComplete:function(){u=!0}});if(S.forEach(function(k,N){gsap.set(k,{position:"relative",overflow:"hidden"});var A=no(f,l.origin);gsap.set(A,{[l.prop]:0}),k.appendChild(A),p&&(gsap.set(k,{zIndex:0,color:p.text}),gsap.set(A,{zIndex:-1})),b.to(A,{[l.prop]:1,duration:xe.duration,ease:xe.ease},N*Yt);var D=function(){u&&(gsap.to(A,{[l.prop]:0,duration:xe.duration,ease:xe.ease}),p&&gsap.to(k,{color:p.hoverText,duration:xe.duration,ease:xe.ease}))},j=function(){u&&(gsap.to(A,{[l.prop]:1,duration:xe.duration,ease:xe.ease}),p&&gsap.to(k,{color:p.text,duration:xe.duration,ease:xe.ease}))};!p&&e&&(k.addEventListener("mouseenter",D),k.addEventListener("mouseleave",j),c.listeners.push({el:k,type:"mouseenter",fn:D},{el:k,type:"mouseleave",fn:j}))}),c.timeline=b,v){b.kill();var C=o.querySelectorAll(".highlight-marker-bar");gsap.set(S,{clipPath:zn(i,0)});var H=function(k){gsap.to(C,{[l.prop]:k,duration:xe.duration,ease:xe.ease,stagger:Yt,overwrite:!0}),gsap.to(S,{clipPath:zn(i,k),duration:xe.duration,ease:xe.ease,stagger:Yt,overwrite:!0})},$=function(){H(1)},T=function(){H(0)};v.addEventListener("cursorlabel:enter",$),v.addEventListener("cursorlabel:leave",T),c.listeners.push({el:v,type:"cursorlabel:enter",fn:$},{el:v,type:"cursorlabel:leave",fn:T});return}var G=ScrollTrigger.create({trigger:o,start:s,once:!0,onEnter:function(){b.play()}});c.scrollTrigger=G}});c.split=m,r.push(c)}),function(){r.forEach(function(o){o.timeline&&o.timeline.kill(),o.scrollTrigger&&o.scrollTrigger.kill(),o.listeners.forEach(function(i){i.el.removeEventListener(i.type,i.fn)}),o.split&&o.split.revert()})}}function Dn(n){if(!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let t=.4,r=.4,e=5,o=n.querySelector("[data-cursor-marquee-status]");if(!o)return;let i=o.querySelectorAll("[data-cursor-marquee-text-target]"),a=n.querySelectorAll("[data-cursor-marquee-text]");if(!a.length)return;let s=gsap.quickTo(o,"x",{duration:r,ease:"power3"}),f=gsap.quickTo(o,"y",{duration:r,ease:"power3"}),l=null,p=v=>{s(v.clientX),f(v.clientY)};return window.addEventListener("pointermove",p,{passive:!0}),a.forEach(v=>{v.addEventListener("mouseenter",()=>{l&&clearTimeout(l);let c=v.getAttribute("data-cursor-marquee-text")||"",u=(c.length||1)/e;i.forEach(m=>{m.textContent=c,m.style.animationPlayState="running",m.style.animationDuration=u+"s"}),o.setAttribute("data-cursor-marquee-status","active")}),v.addEventListener("mouseleave",()=>{o.setAttribute("data-cursor-marquee-status","not-active"),l&&clearTimeout(l),l=setTimeout(()=>{i.forEach(c=>{c.style.animationPlayState="paused"})},t*1e3)})}),o.setAttribute("data-cursor-marquee-status","not-active"),function(){window.removeEventListener("pointermove",p),clearTimeout(l),gsap.killTweensOf(o)}}function kn(n){let t=[...n.querySelectorAll("video[autoplay]")];if(!t.length)return;let r=o=>{let i=o.play();i&&i.catch&&i.catch(function(){})},e=new IntersectionObserver(o=>{o.forEach(i=>{let a=i.target;i.isIntersecting?r(a):a.paused||a.pause()})},{rootMargin:"100% 0px"});return t.forEach(o=>{o.muted=!0,e.observe(o)}),()=>e.disconnect()}function Un(n){let t=n.querySelectorAll("[data-flip-element='wrapper']"),r=n.querySelector("[data-flip-element='target']");if(t.length<2||!r)return;let e;function o(){e&&(e.kill(),gsap.set(r,{clearProps:"all"})),e=gsap.timeline({scrollTrigger:{trigger:t[0],start:"center center",endTrigger:t[t.length-1],end:"center center",scrub:.25,onUpdate:function(s){window._flipProgress=s.progress}}}),t.forEach(function(s,f){let l=f+1;if(l<t.length){let p=t[l],v=p.getBoundingClientRect(),c=s.getBoundingClientRect(),u=v.top+window.pageYOffset+p.offsetHeight/2,m=c.top+window.pageYOffset+s.offsetHeight/2,P=u-m;e.add(Flip.fit(r,p,{duration:P,ease:"none"}))}})}o();let i,a=function(){clearTimeout(i),!Vt()&&(i=setTimeout(function(){Vt()||o()},100))};return window.addEventListener("resize",a),function(){clearTimeout(i),window.removeEventListener("resize",a),e&&e.kill(),window._flipProgress=0}}var ro="150%";function oo(n){let t=[];return n.querySelectorAll("textPath").forEach(function(r){let e=r.textContent;r.textContent="";for(let o of e){if(o===" "){r.append(" ");continue}let i=document.createElementNS("http://www.w3.org/2000/svg","tspan");i.textContent=o,r.append(i),t.push(i)}}),t}var wt=new WeakMap;function In(n){let t=n.querySelector('[data-circular-text="wrap"]');if(!t)return function(){};let r=Array.from(t.querySelectorAll('[data-circular-text="svg"] [data-circular-text="line"]'));if(!r.length)return function(){};let e=r.map(function(i){return Array.from(i.querySelectorAll("textPath")).map(function(a){return a.textContent})}),o=r.map(oo);return o.forEach(function(i){gsap.set(i,{fillOpacity:0})}),wt.set(n,{wrap:t,lines:r,lineChars:o}),function(){wt.delete(n),r.forEach(function(i,a){i.querySelectorAll("textPath").forEach(function(s,f){s.textContent=e[a][f]})})}}function Hn(n,t){return n.lines.forEach(function(r,e){let o=n.lineChars[e];o.length&&t.fromTo(o,{fillOpacity:0},{fillOpacity:1,stagger:{amount:.7,from:"start"},duration:.7/o.length,ease:"steps(1)"},(parseFloat(r.dataset.at)||0)*.7)}),t}function _n(n,t){let r=wt.get(n);return r&&t.contains(r.wrap)?Hn(r,gsap.timeline()):null}function On(n){let t=wt.get(n);if(!t||t.wrap.closest('[data-scroll-driven="wrap"]'))return function(){};let r=Hn(t,gsap.timeline({scrollTrigger:{trigger:t.wrap,start:"top top",end:"+="+ro,pin:!0,scrub:!0}}));return function(){r.scrollTrigger&&r.scrollTrigger.kill(!0),r.kill()}}var Ce=170,Ct=[[0,[0,1]],[0,[1,1]],[0,[2,4,4,4]],[0,[3,6,6,6]],[0,[2,4,4,5]],[0,[3,6,6,7]],[1,[0,0]],[1,[1,2]],[1,[2,3,4,4]],[1,[3,5,5,5]],[1,[3,7,7,7]],[1,[3,5,5,6]],[2,[0,0]],[2,[1,2]],[2,[2,3,4,4]],[2,[3,5,5,5]],[2,[3,7,7,7]],[2,[3,5,5,6]],[3,[0,1]],[3,[1,1]],[3,[2,3,4,4]],[3,[3,5,5,5]],[3,[3,7,7,7]],[3,[3,5,5,6]]],$t="sine.inOut",ao=1,Bn={stagger:40},jt=[{at:0,cols:{1:[130,480],2:[110,500],3:[50,560],4:[90,540],5:[20,600],6:[50,580],7:[0,620]}},{at:0,cols:{4:[30,480]}},{at:0,cols:{5:[0,500],6:[60,460],7:[20,520]}}],St={duration:935,ease:"sine.in"},pt={at:.6,duration:170,stagger:40,ease:"expo.out"},io=100,At=.5,so=680,qn="http://www.w3.org/2000/svg",Kt=new WeakMap;function Gn(n){let t=n.querySelector('[data-scroll-driven="wrap"]'),r=t&&t.querySelector('[data-scroll-driven="stage"]');if(!r||getComputedStyle(t).display==="none")return function(){};let e=function(){let u=document.createElementNS(qn,"svg");u.setAttribute("aria-hidden","true"),u.setAttribute("fill","currentColor"),u.style.cssText="display:block;position:absolute;inset:0;width:100%;height:100%;overflow:hidden;pointer-events:none;will-change:transform";let m=document.createElementNS(qn,"path");return u.appendChild(m),r.appendChild(u),[u,m]},[o,i]=e(),[a,s]=e(),f="rgb(255, 255, 255)";for(let u=t.parentElement;u;u=u.parentElement){let m=getComputedStyle(u).backgroundColor;if(m&&m!=="transparent"&&m!=="rgba(0, 0, 0, 0)"){f=m;break}}let l=document.createElement("div");l.setAttribute("aria-hidden","true"),l.style.cssText="position:absolute;inset:0;pointer-events:none;background:"+f+";clip-path:circle(0px at 75% 50%)",r.appendChild(l);let p=Ct.map(function([,u]){return{x:u[0]*Ce,y:-Ce,a:0,b:0,o:u.length===2}}),v=Array.from(t.querySelectorAll('[data-scroll-driven="om"]')).map(function(u){return SplitText.create(u,{type:"lines",mask:"lines",aria:"none"})}),c=v.flatMap(function(u){return u.lines});return gsap.set(c,{yPercent:110}),Kt.set(n,{wrap:t,stage:r,svg:o,path:i,oSvg:a,oPath:s,reveal:l,blocks:p,omLines:c}),function(){Kt.delete(n),o.remove(),a.remove(),l.remove(),v.forEach(function(u){u.revert()})}}function Wn(n){let t=Kt.get(n);if(!t)return function(){};let r={w:0},e=function(){r.w=t.stage.getBoundingClientRect().width},o={v:0},i=0,a=function(){let v=r.w/1360,c=o.v>0,u="",m="";t.blocks.forEach(function(P){let S="M"+((P.x+P.a+P.b)*v).toFixed(2)+" "+(P.y*v).toFixed(2)+"h"+(Ce*v).toFixed(2)+"v"+(Ce*v).toFixed(2)+"h"+(-Ce*v).toFixed(2)+"Z";P.o&&c?m+=S:u+=S}),t.path.getAttribute("d")!==u&&t.path.setAttribute("d",u),t.oPath.getAttribute("d")!==m&&t.oPath.setAttribute("d",m),t.oSvg.style.transform=c?"translate3d(0,"+(-o.v*i).toFixed(2)+"px,0)":""},s=!0,f=function(){s=!0},l=function(){s&&(s=!1,a())},p=gsap.context(function(){let v=function(){return t.stage.clientWidth/1360},c=function(){let y=document.querySelector("[data-menu-status]"),_=y?y.getBoundingClientRect().bottom:0;return Math.max(window.innerHeight-t.wrap.offsetHeight,_)},u=function(){return Math.ceil(c()+t.stage.getBoundingClientRect().height)},m=Ce,P=gsap.timeline({paused:!0,onUpdate:f});jt.slice(1).forEach(function(y,_){let W=_+1;Ct.forEach(function([,V],w){if(V.length<W+2||V[W]===V[W+1])return;let[x,d]=y.cols[V[W+1]];P.fromTo(t.blocks[w],{b:(V[W]-V[1])*Ce},{b:(V[W+1]-V[1])*Ce,duration:d,ease:$t,immediateRender:!1},m+y.at+x)})});let S=P.duration(),b=gsap.timeline({paused:!0}),C=function(){return Math.ceil(Math.hypot(t.stage.clientWidth*.75,t.stage.clientHeight*.5))+2};b.fromTo(t.reveal,{clipPath:"circle(0px at 75% 50%)"},{clipPath:function(){return"circle("+C()+"px at 75% 50%)"},duration:St.duration,ease:St.ease,immediateRender:!1},0),t.omLines.length&&b.fromTo(t.omLines,{yPercent:110},{yPercent:0,duration:pt.duration,stagger:pt.stagger,ease:pt.ease,immediateRender:!1},pt.at*St.duration);let H=S-m+pt.at*St.duration+io,$=_n(n,t.wrap);$&&$.pause();let T=function(){return Math.ceil(c())},G=function(){return T()+so*v()},k=function(){return G()+u()},N=function(){let y=k()+(Math.max(P.duration(),S+b.duration())-m)*v();return $?Math.max(y,k()+H*v()+1.5*window.innerHeight):y},A=ScrollTrigger.create({trigger:t.wrap,start:function(){return"clamp(top "+c()+"px)"},end:function(){return"+="+N()},pin:!0,onRefresh:function(){e(),i=u(),a()}}),D=function(y){return function(){return A.start+y()}},j=function(){return window.innerHeight*ao-c()};[0,1,2,3].forEach(function(y){let _=gsap.timeline({onUpdate:f,scrollTrigger:{trigger:t.wrap,start:function(){return A.start-j()+y*Bn.stagger*v()},end:function(){return A.start-(3-y)*Bn.stagger*v()},scrub:!0}});Ct.forEach(function([W,V],w){V[0]===y&&_.fromTo(t.blocks[w],{y:-Ce},{y:W*Ce,duration:1,ease:$t,immediateRender:!1},0)})});let B=gsap.timeline({onUpdate:f});Ct.forEach(function([,y],_){if(y[0]===y[1])return;let[W,V]=jt[0].cols[y[1]];B.fromTo(t.blocks[_],{a:0},{a:(y[1]-y[0])*Ce,duration:V,ease:$t,immediateRender:!1},jt[0].at+W)}),ScrollTrigger.create({animation:B,trigger:t.wrap,start:D(T),end:D(function(){return T()+B.duration()*v()}),scrub:At}),gsap.fromTo(o,{v:0},{v:1,ease:"none",immediateRender:!1,onUpdate:f,scrollTrigger:{trigger:t.wrap,start:D(G),end:D(k),scrub:At}}),ScrollTrigger.create({animation:P,trigger:t.wrap,start:D(function(){return k()-m*v()}),end:D(function(){return k()+(P.duration()-m)*v()}),scrub:At}),ScrollTrigger.create({animation:b,trigger:t.wrap,start:D(function(){return k()+(S-m)*v()}),end:D(function(){return k()+(S-m+b.duration())*v()}),scrub:!0,invalidateOnRefresh:!0}),$&&ScrollTrigger.create({animation:$,trigger:t.wrap,start:D(function(){return k()+H*v()}),end:D(function(){return k()+H*v()+1.5*window.innerHeight}),scrub:At})});return gsap.ticker.add(l),function(){gsap.ticker.remove(l),p.revert()}}var Te=1920,Me=1080,Zt="#E5E5E5",Jt="#000000",Nn="http://www.w3.org/2000/svg";function Xn(n){let t=n.querySelector("[data-house]");if(!t)return;let r=document.createElementNS(Nn,"svg");r.setAttribute("viewBox",`0 0 ${Te} ${Me}`),r.setAttribute("preserveAspectRatio","none"),r.setAttribute("aria-hidden","true"),r.style.cssText="display:block;width:100%;height:100%;";let e=(d,U)=>{let R=document.createElementNS(Nn,d);return R.setAttribute("fill",U),r.appendChild(R),R},o=e("polygon",Zt),i=e("polygon",Jt),a=e("rect",Jt),s=e("rect",Zt),f=e("rect",Zt),l=e("rect",Jt);[a,s,f,l].forEach(d=>d.setAttribute("shape-rendering","crispEdges")),t.appendChild(r);let p=(d,U,R,ee,te)=>{d.setAttribute("x",U),d.setAttribute("y",R),d.setAttribute("width",Math.max(0,ee)),d.setAttribute("height",Math.max(0,te))},v={x:Te*(2/3),y:Me*(1/3)},c=.1,u=.9,m={x:v.x,y:v.y},P={x:v.x,y:v.y},S={x:v.x,y:v.y},b=!1,C=()=>gsap.to(S,{x:gsap.utils.random(Te*.327,Te*.807),duration:gsap.utils.random(4,7),ease:"sine.inOut",onComplete:C}),H=()=>gsap.to(S,{y:gsap.utils.random(Me*.193,Me*.673),duration:gsap.utils.random(2,4),ease:"sine.inOut",onComplete:H});C(),H();function $(){let d=gsap.utils.clamp(Te*c,Te*u,m.x),U=Te-d,R=gsap.utils.clamp(Me*c,Me*u,m.y),ee=Me-R;o.setAttribute("points",`0,${R} ${d},0 ${Te},${R} ${Te},${Me} 0,${Me}`),i.setAttribute("points",`${Te},${R} ${d},0 ${d},${R}`),p(a,0,R,d,ee);let te=d*.25,z=ee*(2/3);p(s,d/2-te/2,R+ee-z,te,z),p(f,d,R,U,ee);let O=U*.5,F=ee/3;p(l,d+U/2-O/2,R+ee/2-F/2,O,F)}let T=.1,G=.03;function k(){let U=1-Math.pow(1-(b?T:G),gsap.ticker.deltaRatio(60)),R=b?P:S;m.x+=(R.x-m.x)*U,m.y+=(R.y-m.y)*U,$()}let N=(d,U)=>{let R=t.getBoundingClientRect();!R.width||!R.height||(P.x=gsap.utils.clamp(0,Te,(d-R.left)/R.width*Te),P.y=gsap.utils.clamp(0,Me,(U-R.top)/R.height*Me),b=!0)},A=()=>{b=!1},D=(d,U)=>{let R=t.getBoundingClientRect();d>=R.left&&d<=R.right&&U>=R.top&&U<=R.bottom?N(d,U):A()},B=window.matchMedia("(hover: hover) and (pointer: fine)").matches?_e(D):null,y=d=>{let U=d.touches[0];U&&N(U.clientX,U.clientY)},_={passive:!0};t.addEventListener("touchstart",y,_),t.addEventListener("touchmove",y,_),t.addEventListener("touchend",A,_),t.addEventListener("touchcancel",A,_);let W=!1,V=()=>{W||(W=!0,gsap.ticker.add(k))},w=()=>{W&&(W=!1,gsap.ticker.remove(k))},x=ScrollTrigger.create({trigger:t,start:"top bottom",end:"bottom top",onToggle:d=>d.isActive?V():w()});return $(),V(),function(){w(),x.kill(),gsap.killTweensOf(S),B&&B(),t.removeEventListener("touchstart",y,_),t.removeEventListener("touchmove",y,_),t.removeEventListener("touchend",A,_),t.removeEventListener("touchcancel",A,_),r.remove()}}var co="http://www.w3.org/2000/svg";var lo=4.1343749999999995,uo="#AFAFAF",vo="#000000",fo=5e3,po=[{deg:0,dx:1,dy:0},{deg:90,dx:0,dy:1},{deg:180,dx:-1,dy:0},{deg:270,dx:0,dy:-1}],mo=0,Yn=(n,t)=>{if(n<0||t<0||n>=20||t>=20)return!1;let r=20/2;return Math.hypot(n+.5-r,t+.5-r)<=r},De=(n,t)=>{let r=document.createElementNS(co,n);return Object.keys(t).forEach(e=>r.setAttribute(e,t[e])),r};function $n(n){let t=n.querySelectorAll("[data-pulse-dots]");if(!t.length)return;let r=[];return t.forEach(e=>{let o="pulse-dots-liquid-"+ ++mo;e.setAttribute("data-pulse-dots-paused","");let i=De("svg",{class:"pulse-dots__svg",viewBox:"0 0 1000 1000","aria-hidden":"true"});i.style.setProperty("--pd-step",`${31.5}px`);let a=De("filter",{id:o,filterUnits:"userSpaceOnUse",x:0,y:0,width:1e3,height:1e3});a.append(De("feGaussianBlur",{in:"SourceGraphic",stdDeviation:lo.toFixed(2)}),De("feColorMatrix",{values:"1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 20 -10"}));let s=De("defs",{});s.appendChild(a);let f=De("rect",{width:1e3,height:1e3,fill:uo}),l=De("g",{filter:`url(#${o})`,fill:vo});for(let v=0;v<20;v++)for(let c=0;c<20;c++){if(!Yn(c,v))continue;let u=po.filter(C=>Yn(c+C.dx,v+C.dy)),m=u[Math.floor(Math.random()*u.length)],P=185+c*31.5+27.5625/2,S=185+v*31.5+27.5625/2,b=De("g",{transform:`rotate(${m.deg} ${P} ${S})`});b.style.setProperty("--anim-delay",`-${Math.floor(Math.random()*fo)}ms`),b.append(De("circle",{class:"pulse-dots__dot is--first",cx:P,cy:S,r:27.5625/2}),De("circle",{class:"pulse-dots__dot is--last",cx:P,cy:S,r:27.5625/2})),l.appendChild(b)}i.append(s,f,l),e.appendChild(i);let p=ScrollTrigger.create({trigger:e,start:"top bottom",end:"bottom top",onToggle:v=>e.toggleAttribute("data-pulse-dots-paused",!v.isActive)});e.toggleAttribute("data-pulse-dots-paused",!p.isActive),r.push(()=>{p.kill(),e.removeAttribute("data-pulse-dots-paused"),i.remove()})}),()=>r.forEach(e=>e())}var Mt=`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision mediump float;in vec3 aVertexPosition;
in vec2 aTextureCoord;uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;out vec2 vTextureCoord;
out vec3 vVertexPosition;void main() {
gl_Position = uPMatrix * uMVMatrix * vec4(aVertexPosition, 1.0);
vTextureCoord = aTextureCoord;
}`,jn=`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision mediump float;in vec3 aVertexPosition;
in vec2 aTextureCoord;uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
uniform mat4 uTextureMatrix;out vec2 vTextureCoord;
out vec3 vVertexPosition;void main() {
gl_Position = uPMatrix * uMVMatrix * vec4(aVertexPosition, 1.0);
vTextureCoord = (uTextureMatrix * vec4(aTextureCoord, 0.0, 1.0)).xy;
}`,Kn=`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;in vec2 vTextureCoord;uniform vec2 uMousePos;const float PI = 3.14159265359;vec2 rotate(vec2 coord, float angle) {
float s = sin(angle);
float c = cos(angle);
return vec2(
coord.x * c - coord.y * s,
coord.x * s + coord.y * c
);
}out vec4 fragColor;vec3 getBgColor(vec2 uv) {return vec3(0, 0, 0);
}void main() {vec2 uv = vTextureCoord;
vec2 pos = vec2(0.5, 0.5) + mix(vec2(0), (uMousePos-0.5), 0.0000);
uv -= pos;
uv /= max(0.5000*2., 1e-5);
uv = rotate(uv, (0.0000 - 0.5) * 2. * PI);
vec4 color = vec4(getBgColor(uv), 1.0) * 1.0000;
fragColor = color;
}`,Zn=[`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;in vec2 vTextureCoord;
in vec3 vVertexPosition;uniform vec2 uArtboardResolution;uniform vec2 uMousePos;
uniform sampler2D uBgTexture;const float TAU = 6.28318530718;
const float PI = 3.14159265359;out vec4 fragColor;vec2 rotate2D(vec2 p, float angle) {
float s = sin(angle);
float c = cos(angle);
return vec2(p.x * c - p.y * s, p.x * s + p.y * c);
}vec2 getAnchorOffsets() {
return vec2(0.0, 0.5);
}vec3 getFillColor(vec2 localPos, vec2 elementSize, float signedDist, float maxInset) {
vec2 halfSize = elementSize * 0.5;
vec2 p = localPos - halfSize;return vec3(0.8156862745098039, 0.8156862745098039, 0.8156862745098039);
}float sdBox(vec2 p, vec2 b) {
vec2 d = abs(p) - b;
return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}float sdEllipse(vec2 p, vec2 ab) {
vec2 q = p / ab;
return (length(q) - 1.0) * min(ab.x, ab.y);
}float sdShape(vec2 canvasPosPx, vec2 elementPosPx, vec2 elementSizePx, float rotationTurns) {
vec2 p = vec2(0.0);
vec2 halfSize = vec2(0.0);elementSizePx = abs(elementSizePx);vec2 centerPx = elementPosPx + elementSizePx * 0.5;
vec2 rel = canvasPosPx - centerPx;
vec2 local = rotate2D(rel, -rotationTurns * TAU) + elementSizePx * 0.5;
p = local - elementSizePx * 0.5;
halfSize = elementSizePx * 0.5;return sdEllipse(p, vec2(max(halfSize.x, 0.00001), max(halfSize.y, 0.00001)));
return sdBox(p, halfSize);
}vec4 sampleShape(vec2 canvasUV) {
vec2 canvasPosPx = vec2(canvasUV.x * uArtboardResolution.x, (1.0 - canvasUV.y) * uArtboardResolution.y);float absWidth = 160.0000;
float absHeight = 160.0000;
vec2 elementSizePx = vec2(absWidth, absHeight);
vec2 elementPosPx = vec2(0.2600, 0.5000) * uArtboardResolution - getAnchorOffsets() * elementSizePx;float dist = sdShape(canvasPosPx, elementPosPx, elementSizePx, 0.0000);
float aa = max(length(vec2(dFdx(dist), dFdy(dist))), 0.75);
float uvGrad = max(length(dFdx(canvasUV)), length(dFdy(canvasUV)));
float seamFactor = smoothstep(0.01, 0.03, uvGrad);
aa = mix(aa, 0.75, seamFactor);float fillAlpha = 1.0 - smoothstep(mix(0.0, -150., 0.0000), mix(aa, 150., 0.0000), dist);
fillAlpha = mix(fillAlpha, step(dist, 0.0), seamFactor);
vec2 localPos;
localPos = rotate2D(canvasPosPx - (elementPosPx + elementSizePx * 0.5), 0.0000 * -TAU) + elementSizePx * 0.5;
vec2 localSize;
localSize = elementSizePx;vec2 centerPx;
centerPx = elementPosPx + elementSizePx * 0.5;
float centerDist = sdShape(centerPx, elementPosPx, elementSizePx, 0.0000);
float maxInset = max(-centerDist, 0.00001);vec3 fillRgb = getFillColor(localPos, localSize, dist, maxInset);float finalFillAlpha = fillAlpha * 1.0000;
vec4 fill = vec4(fillRgb * finalFillAlpha, finalFillAlpha);float strokeAlpha = 0.0;
vec4 stroke = vec4(vec3(0, 0, 0) * strokeAlpha, strokeAlpha);
vec4 col = stroke + fill * (1.0 - stroke.a);
return col;
}vec4 getNormalOutput(vec4 color, vec4 background) {
return mix(background, color + background * (1.0 - color.a), 1.0000);
}vec4 getOutputByMode(vec4 color, vec4 background) {
return getNormalOutput(color, background);
}vec4 getCompositeOutput(vec2 uv) {
vec4 background = vec4(0.0);background = texture(uBgTexture, vTextureCoord);vec4 color = sampleShape(uv);return getOutputByMode(color, background);
}void main() {
vec2 uv = vTextureCoord;
vec2 pos = (uMousePos - 0.5) * 0.0000;uv -= pos;fragColor = getCompositeOutput(uv);
}`,`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;in vec2 vTextureCoord;
in vec3 vVertexPosition;uniform vec2 uArtboardResolution;uniform vec2 uMousePos;
uniform sampler2D uBgTexture;const float TAU = 6.28318530718;
const float PI = 3.14159265359;out vec4 fragColor;vec2 rotate2D(vec2 p, float angle) {
float s = sin(angle);
float c = cos(angle);
return vec2(p.x * c - p.y * s, p.x * s + p.y * c);
}vec2 getAnchorOffsets() {
return vec2(0.0, 1.0);
}vec3 getFillColor(vec2 localPos, vec2 elementSize, float signedDist, float maxInset) {
vec2 halfSize = elementSize * 0.5;
vec2 p = localPos - halfSize;return vec3(0.8156862745098039, 0.8156862745098039, 0.8156862745098039);
}float sdBox(vec2 p, vec2 b) {
vec2 d = abs(p) - b;
return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}float sdEllipse(vec2 p, vec2 ab) {
vec2 q = p / ab;
return (length(q) - 1.0) * min(ab.x, ab.y);
}float sdShape(vec2 canvasPosPx, vec2 elementPosPx, vec2 elementSizePx, float rotationTurns) {
vec2 p = vec2(0.0);
vec2 halfSize = vec2(0.0);elementSizePx = abs(elementSizePx);vec2 centerPx = elementPosPx + elementSizePx * 0.5;
vec2 rel = canvasPosPx - centerPx;
vec2 local = rotate2D(rel, -rotationTurns * TAU) + elementSizePx * 0.5;
p = local - elementSizePx * 0.5;
halfSize = elementSizePx * 0.5;return sdEllipse(p, vec2(max(halfSize.x, 0.00001), max(halfSize.y, 0.00001)));
return sdBox(p, halfSize);
}vec4 sampleShape(vec2 canvasUV) {
vec2 canvasPosPx = vec2(canvasUV.x * uArtboardResolution.x, (1.0 - canvasUV.y) * uArtboardResolution.y);float absWidth = 160.0000;
float absHeight = 160.0000;
vec2 elementSizePx = vec2(absWidth, absHeight);
vec2 elementPosPx = vec2(0.3799, 0.6600) * uArtboardResolution - getAnchorOffsets() * elementSizePx;float dist = sdShape(canvasPosPx, elementPosPx, elementSizePx, 0.0000);
float aa = max(length(vec2(dFdx(dist), dFdy(dist))), 0.75);
float uvGrad = max(length(dFdx(canvasUV)), length(dFdy(canvasUV)));
float seamFactor = smoothstep(0.01, 0.03, uvGrad);
aa = mix(aa, 0.75, seamFactor);float fillAlpha = 1.0 - smoothstep(mix(0.0, -150., 0.0000), mix(aa, 150., 0.0000), dist);
fillAlpha = mix(fillAlpha, step(dist, 0.0), seamFactor);
vec2 localPos;
localPos = rotate2D(canvasPosPx - (elementPosPx + elementSizePx * 0.5), 0.0000 * -TAU) + elementSizePx * 0.5;
vec2 localSize;
localSize = elementSizePx;vec2 centerPx;
centerPx = elementPosPx + elementSizePx * 0.5;
float centerDist = sdShape(centerPx, elementPosPx, elementSizePx, 0.0000);
float maxInset = max(-centerDist, 0.00001);vec3 fillRgb = getFillColor(localPos, localSize, dist, maxInset);float finalFillAlpha = fillAlpha * 1.0000;
vec4 fill = vec4(fillRgb * finalFillAlpha, finalFillAlpha);float strokeAlpha = 0.0;
vec4 stroke = vec4(vec3(0, 0, 0) * strokeAlpha, strokeAlpha);
vec4 col = stroke + fill * (1.0 - stroke.a);
return col;
}vec4 getNormalOutput(vec4 color, vec4 background) {
return mix(background, color + background * (1.0 - color.a), 1.0000);
}vec4 getOutputByMode(vec4 color, vec4 background) {
return getNormalOutput(color, background);
}vec4 getCompositeOutput(vec2 uv) {
vec4 background = vec4(0.0);background = texture(uBgTexture, vTextureCoord);vec4 color = sampleShape(uv);return getOutputByMode(color, background);
}void main() {
vec2 uv = vTextureCoord;
vec2 pos = (uMousePos - 0.5) * 0.0000;uv -= pos;fragColor = getCompositeOutput(uv);
}`,`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;in vec2 vTextureCoord;
in vec3 vVertexPosition;uniform vec2 uArtboardResolution;uniform vec2 uMousePos;
uniform sampler2D uBgTexture;const float TAU = 6.28318530718;
const float PI = 3.14159265359;out vec4 fragColor;vec2 rotate2D(vec2 p, float angle) {
float s = sin(angle);
float c = cos(angle);
return vec2(p.x * c - p.y * s, p.x * s + p.y * c);
}vec2 getAnchorOffsets() {
return vec2(1.0, 1.0);
}vec3 getFillColor(vec2 localPos, vec2 elementSize, float signedDist, float maxInset) {
vec2 halfSize = elementSize * 0.5;
vec2 p = localPos - halfSize;return vec3(0.8156862745098039, 0.8156862745098039, 0.8156862745098039);
}float sdBox(vec2 p, vec2 b) {
vec2 d = abs(p) - b;
return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}float sdEllipse(vec2 p, vec2 ab) {
vec2 q = p / ab;
return (length(q) - 1.0) * min(ab.x, ab.y);
}float sdShape(vec2 canvasPosPx, vec2 elementPosPx, vec2 elementSizePx, float rotationTurns) {
vec2 p = vec2(0.0);
vec2 halfSize = vec2(0.0);elementSizePx = abs(elementSizePx);vec2 centerPx = elementPosPx + elementSizePx * 0.5;
vec2 rel = canvasPosPx - centerPx;
vec2 local = rotate2D(rel, -rotationTurns * TAU) + elementSizePx * 0.5;
p = local - elementSizePx * 0.5;
halfSize = elementSizePx * 0.5;return sdEllipse(p, vec2(max(halfSize.x, 0.00001), max(halfSize.y, 0.00001)));
return sdBox(p, halfSize);
}vec4 sampleShape(vec2 canvasUV) {
vec2 canvasPosPx = vec2(canvasUV.x * uArtboardResolution.x, (1.0 - canvasUV.y) * uArtboardResolution.y);float absWidth = 160.0000;
float absHeight = 160.0000;
vec2 elementSizePx = vec2(absWidth, absHeight);
vec2 elementPosPx = vec2(0.6200, 0.6600) * uArtboardResolution - getAnchorOffsets() * elementSizePx;float dist = sdShape(canvasPosPx, elementPosPx, elementSizePx, 0.0000);
float aa = max(length(vec2(dFdx(dist), dFdy(dist))), 0.75);
float uvGrad = max(length(dFdx(canvasUV)), length(dFdy(canvasUV)));
float seamFactor = smoothstep(0.01, 0.03, uvGrad);
aa = mix(aa, 0.75, seamFactor);float fillAlpha = 1.0 - smoothstep(mix(0.0, -150., 0.0000), mix(aa, 150., 0.0000), dist);
fillAlpha = mix(fillAlpha, step(dist, 0.0), seamFactor);
vec2 localPos;
localPos = rotate2D(canvasPosPx - (elementPosPx + elementSizePx * 0.5), 0.0000 * -TAU) + elementSizePx * 0.5;
vec2 localSize;
localSize = elementSizePx;vec2 centerPx;
centerPx = elementPosPx + elementSizePx * 0.5;
float centerDist = sdShape(centerPx, elementPosPx, elementSizePx, 0.0000);
float maxInset = max(-centerDist, 0.00001);vec3 fillRgb = getFillColor(localPos, localSize, dist, maxInset);float finalFillAlpha = fillAlpha * 1.0000;
vec4 fill = vec4(fillRgb * finalFillAlpha, finalFillAlpha);float strokeAlpha = 0.0;
vec4 stroke = vec4(vec3(0, 0, 0) * strokeAlpha, strokeAlpha);
vec4 col = stroke + fill * (1.0 - stroke.a);
return col;
}vec4 getNormalOutput(vec4 color, vec4 background) {
return mix(background, color + background * (1.0 - color.a), 1.0000);
}vec4 getOutputByMode(vec4 color, vec4 background) {
return getNormalOutput(color, background);
}vec4 getCompositeOutput(vec2 uv) {
vec4 background = vec4(0.0);background = texture(uBgTexture, vTextureCoord);vec4 color = sampleShape(uv);return getOutputByMode(color, background);
}void main() {
vec2 uv = vTextureCoord;
vec2 pos = (uMousePos - 0.5) * 0.0000;uv -= pos;fragColor = getCompositeOutput(uv);
}`,`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;in vec2 vTextureCoord;
in vec3 vVertexPosition;uniform vec2 uArtboardResolution;uniform vec2 uMousePos;
uniform sampler2D uBgTexture;const float TAU = 6.28318530718;
const float PI = 3.14159265359;out vec4 fragColor;vec2 rotate2D(vec2 p, float angle) {
float s = sin(angle);
float c = cos(angle);
return vec2(p.x * c - p.y * s, p.x * s + p.y * c);
}vec2 getAnchorOffsets() {
return vec2(1.0, 0.5);
}vec3 getFillColor(vec2 localPos, vec2 elementSize, float signedDist, float maxInset) {
vec2 halfSize = elementSize * 0.5;
vec2 p = localPos - halfSize;return vec3(0.8156862745098039, 0.8156862745098039, 0.8156862745098039);
}float sdBox(vec2 p, vec2 b) {
vec2 d = abs(p) - b;
return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}float sdEllipse(vec2 p, vec2 ab) {
vec2 q = p / ab;
return (length(q) - 1.0) * min(ab.x, ab.y);
}float sdShape(vec2 canvasPosPx, vec2 elementPosPx, vec2 elementSizePx, float rotationTurns) {
vec2 p = vec2(0.0);
vec2 halfSize = vec2(0.0);elementSizePx = abs(elementSizePx);vec2 centerPx = elementPosPx + elementSizePx * 0.5;
vec2 rel = canvasPosPx - centerPx;
vec2 local = rotate2D(rel, -rotationTurns * TAU) + elementSizePx * 0.5;
p = local - elementSizePx * 0.5;
halfSize = elementSizePx * 0.5;return sdEllipse(p, vec2(max(halfSize.x, 0.00001), max(halfSize.y, 0.00001)));
return sdBox(p, halfSize);
}vec4 sampleShape(vec2 canvasUV) {
vec2 canvasPosPx = vec2(canvasUV.x * uArtboardResolution.x, (1.0 - canvasUV.y) * uArtboardResolution.y);float absWidth = 160.0000;
float absHeight = 160.0000;
vec2 elementSizePx = vec2(absWidth, absHeight);
vec2 elementPosPx = vec2(0.7400, 0.4997) * uArtboardResolution - getAnchorOffsets() * elementSizePx;float dist = sdShape(canvasPosPx, elementPosPx, elementSizePx, 0.0000);
float aa = max(length(vec2(dFdx(dist), dFdy(dist))), 0.75);
float uvGrad = max(length(dFdx(canvasUV)), length(dFdy(canvasUV)));
float seamFactor = smoothstep(0.01, 0.03, uvGrad);
aa = mix(aa, 0.75, seamFactor);float fillAlpha = 1.0 - smoothstep(mix(0.0, -150., 0.0000), mix(aa, 150., 0.0000), dist);
fillAlpha = mix(fillAlpha, step(dist, 0.0), seamFactor);
vec2 localPos;
localPos = rotate2D(canvasPosPx - (elementPosPx + elementSizePx * 0.5), 0.0000 * -TAU) + elementSizePx * 0.5;
vec2 localSize;
localSize = elementSizePx;vec2 centerPx;
centerPx = elementPosPx + elementSizePx * 0.5;
float centerDist = sdShape(centerPx, elementPosPx, elementSizePx, 0.0000);
float maxInset = max(-centerDist, 0.00001);vec3 fillRgb = getFillColor(localPos, localSize, dist, maxInset);float finalFillAlpha = fillAlpha * 1.0000;
vec4 fill = vec4(fillRgb * finalFillAlpha, finalFillAlpha);float strokeAlpha = 0.0;
vec4 stroke = vec4(vec3(0, 0, 0) * strokeAlpha, strokeAlpha);
vec4 col = stroke + fill * (1.0 - stroke.a);
return col;
}vec4 getNormalOutput(vec4 color, vec4 background) {
return mix(background, color + background * (1.0 - color.a), 1.0000);
}vec4 getOutputByMode(vec4 color, vec4 background) {
return getNormalOutput(color, background);
}vec4 getCompositeOutput(vec2 uv) {
vec4 background = vec4(0.0);background = texture(uBgTexture, vTextureCoord);vec4 color = sampleShape(uv);return getOutputByMode(color, background);
}void main() {
vec2 uv = vTextureCoord;
vec2 pos = (uMousePos - 0.5) * 0.0000;uv -= pos;fragColor = getCompositeOutput(uv);
}`,`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;in vec2 vTextureCoord;
in vec3 vVertexPosition;uniform vec2 uArtboardResolution;uniform vec2 uMousePos;
uniform sampler2D uBgTexture;const float TAU = 6.28318530718;
const float PI = 3.14159265359;out vec4 fragColor;vec2 rotate2D(vec2 p, float angle) {
float s = sin(angle);
float c = cos(angle);
return vec2(p.x * c - p.y * s, p.x * s + p.y * c);
}vec2 getAnchorOffsets() {
return vec2(1.0, 0.0);
}vec3 getFillColor(vec2 localPos, vec2 elementSize, float signedDist, float maxInset) {
vec2 halfSize = elementSize * 0.5;
vec2 p = localPos - halfSize;return vec3(0.8156862745098039, 0.8156862745098039, 0.8156862745098039);
}float sdBox(vec2 p, vec2 b) {
vec2 d = abs(p) - b;
return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}float sdEllipse(vec2 p, vec2 ab) {
vec2 q = p / ab;
return (length(q) - 1.0) * min(ab.x, ab.y);
}float sdShape(vec2 canvasPosPx, vec2 elementPosPx, vec2 elementSizePx, float rotationTurns) {
vec2 p = vec2(0.0);
vec2 halfSize = vec2(0.0);elementSizePx = abs(elementSizePx);vec2 centerPx = elementPosPx + elementSizePx * 0.5;
vec2 rel = canvasPosPx - centerPx;
vec2 local = rotate2D(rel, -rotationTurns * TAU) + elementSizePx * 0.5;
p = local - elementSizePx * 0.5;
halfSize = elementSizePx * 0.5;return sdEllipse(p, vec2(max(halfSize.x, 0.00001), max(halfSize.y, 0.00001)));
return sdBox(p, halfSize);
}vec4 sampleShape(vec2 canvasUV) {
vec2 canvasPosPx = vec2(canvasUV.x * uArtboardResolution.x, (1.0 - canvasUV.y) * uArtboardResolution.y);float absWidth = 160.0000;
float absHeight = 160.0000;
vec2 elementSizePx = vec2(absWidth, absHeight);
vec2 elementPosPx = vec2(0.6200, 0.3400) * uArtboardResolution - getAnchorOffsets() * elementSizePx;float dist = sdShape(canvasPosPx, elementPosPx, elementSizePx, 0.0000);
float aa = max(length(vec2(dFdx(dist), dFdy(dist))), 0.75);
float uvGrad = max(length(dFdx(canvasUV)), length(dFdy(canvasUV)));
float seamFactor = smoothstep(0.01, 0.03, uvGrad);
aa = mix(aa, 0.75, seamFactor);float fillAlpha = 1.0 - smoothstep(mix(0.0, -150., 0.0000), mix(aa, 150., 0.0000), dist);
fillAlpha = mix(fillAlpha, step(dist, 0.0), seamFactor);
vec2 localPos;
localPos = rotate2D(canvasPosPx - (elementPosPx + elementSizePx * 0.5), 0.0000 * -TAU) + elementSizePx * 0.5;
vec2 localSize;
localSize = elementSizePx;vec2 centerPx;
centerPx = elementPosPx + elementSizePx * 0.5;
float centerDist = sdShape(centerPx, elementPosPx, elementSizePx, 0.0000);
float maxInset = max(-centerDist, 0.00001);vec3 fillRgb = getFillColor(localPos, localSize, dist, maxInset);float finalFillAlpha = fillAlpha * 1.0000;
vec4 fill = vec4(fillRgb * finalFillAlpha, finalFillAlpha);float strokeAlpha = 0.0;
vec4 stroke = vec4(vec3(0, 0, 0) * strokeAlpha, strokeAlpha);
vec4 col = stroke + fill * (1.0 - stroke.a);
return col;
}vec4 getNormalOutput(vec4 color, vec4 background) {
return mix(background, color + background * (1.0 - color.a), 1.0000);
}vec4 getOutputByMode(vec4 color, vec4 background) {
return getNormalOutput(color, background);
}vec4 getCompositeOutput(vec2 uv) {
vec4 background = vec4(0.0);background = texture(uBgTexture, vTextureCoord);vec4 color = sampleShape(uv);return getOutputByMode(color, background);
}void main() {
vec2 uv = vTextureCoord;
vec2 pos = (uMousePos - 0.5) * 0.0000;uv -= pos;fragColor = getCompositeOutput(uv);
}`,`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;in vec2 vTextureCoord;
in vec3 vVertexPosition;uniform vec2 uArtboardResolution;uniform vec2 uMousePos;
uniform sampler2D uBgTexture;const float TAU = 6.28318530718;
const float PI = 3.14159265359;out vec4 fragColor;vec2 rotate2D(vec2 p, float angle) {
float s = sin(angle);
float c = cos(angle);
return vec2(p.x * c - p.y * s, p.x * s + p.y * c);
}vec2 getAnchorOffsets() {
return vec2(0.0, 0.0);
}vec3 getFillColor(vec2 localPos, vec2 elementSize, float signedDist, float maxInset) {
vec2 halfSize = elementSize * 0.5;
vec2 p = localPos - halfSize;return vec3(0.8156862745098039, 0.8156862745098039, 0.8156862745098039);
}float sdBox(vec2 p, vec2 b) {
vec2 d = abs(p) - b;
return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}float sdEllipse(vec2 p, vec2 ab) {
vec2 q = p / ab;
return (length(q) - 1.0) * min(ab.x, ab.y);
}float sdShape(vec2 canvasPosPx, vec2 elementPosPx, vec2 elementSizePx, float rotationTurns) {
vec2 p = vec2(0.0);
vec2 halfSize = vec2(0.0);elementSizePx = abs(elementSizePx);vec2 centerPx = elementPosPx + elementSizePx * 0.5;
vec2 rel = canvasPosPx - centerPx;
vec2 local = rotate2D(rel, -rotationTurns * TAU) + elementSizePx * 0.5;
p = local - elementSizePx * 0.5;
halfSize = elementSizePx * 0.5;return sdEllipse(p, vec2(max(halfSize.x, 0.00001), max(halfSize.y, 0.00001)));
return sdBox(p, halfSize);
}vec4 sampleShape(vec2 canvasUV) {
vec2 canvasPosPx = vec2(canvasUV.x * uArtboardResolution.x, (1.0 - canvasUV.y) * uArtboardResolution.y);float absWidth = 160.0000;
float absHeight = 160.0000;
vec2 elementSizePx = vec2(absWidth, absHeight);
vec2 elementPosPx = vec2(0.3800, 0.3400) * uArtboardResolution - getAnchorOffsets() * elementSizePx;float dist = sdShape(canvasPosPx, elementPosPx, elementSizePx, 0.0000);
float aa = max(length(vec2(dFdx(dist), dFdy(dist))), 0.75);
float uvGrad = max(length(dFdx(canvasUV)), length(dFdy(canvasUV)));
float seamFactor = smoothstep(0.01, 0.03, uvGrad);
aa = mix(aa, 0.75, seamFactor);float fillAlpha = 1.0 - smoothstep(mix(0.0, -150., 0.0000), mix(aa, 150., 0.0000), dist);
fillAlpha = mix(fillAlpha, step(dist, 0.0), seamFactor);
vec2 localPos;
localPos = rotate2D(canvasPosPx - (elementPosPx + elementSizePx * 0.5), 0.0000 * -TAU) + elementSizePx * 0.5;
vec2 localSize;
localSize = elementSizePx;vec2 centerPx;
centerPx = elementPosPx + elementSizePx * 0.5;
float centerDist = sdShape(centerPx, elementPosPx, elementSizePx, 0.0000);
float maxInset = max(-centerDist, 0.00001);vec3 fillRgb = getFillColor(localPos, localSize, dist, maxInset);float finalFillAlpha = fillAlpha * 1.0000;
vec4 fill = vec4(fillRgb * finalFillAlpha, finalFillAlpha);float strokeAlpha = 0.0;
vec4 stroke = vec4(vec3(0, 0, 0) * strokeAlpha, strokeAlpha);
vec4 col = stroke + fill * (1.0 - stroke.a);
return col;
}vec4 getNormalOutput(vec4 color, vec4 background) {
return mix(background, color + background * (1.0 - color.a), 1.0000);
}vec4 getOutputByMode(vec4 color, vec4 background) {
return getNormalOutput(color, background);
}vec4 getCompositeOutput(vec2 uv) {
vec4 background = vec4(0.0);background = texture(uBgTexture, vTextureCoord);vec4 color = sampleShape(uv);return getOutputByMode(color, background);
}void main() {
vec2 uv = vTextureCoord;
vec2 pos = (uMousePos - 0.5) * 0.0000;uv -= pos;fragColor = getCompositeOutput(uv);
}`],Jn=`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;in vec3 aVertexPosition;
in vec2 aTextureCoord;uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
uniform vec2 uMousePos;out vec2 vTextureCoord;
out vec3 vVertexPosition;void main() {
float angleX = uMousePos.y * 0.5 - 0.25;
float angleY = (1.-uMousePos.x) * 0.5 - 0.25;mat4 rotateX = mat4(1.0, 0.0, 0.0, 0.0,
0.0, cos(angleX), -sin(angleX), 0.0,
0.0, sin(angleX), cos(angleX), 0.0,
0.0, 0.0, 0.0, 1.0);
mat4 rotateY = mat4(cos(angleY), 0.0, sin(angleY), 0.0,
0.0, 1.0, 0.0, 0.0,
-sin(angleY), 0.0, cos(angleY), 0.0,
0.0, 0.0, 0.0, 1.0);mat4 rotationMatrix = rotateX * rotateY;
gl_Position = uPMatrix * uMVMatrix * vec4(aVertexPosition, 1.0);
vVertexPosition = (rotationMatrix * vec4(aVertexPosition, 1.0)).xyz;
vTextureCoord = (vec4(aTextureCoord, 0.0, 1.0)).xy;
}`,Qn=`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;
precision highp int;in vec2 vTextureCoord;
in vec3 vVertexPosition;uniform sampler2D uTexture;
uniform sampler2D uPingPongTexture;uniform sampler2D uMaskTexture;
uniform int uIsMask;
uniform vec2 uMousePos;
uniform float uParentTrackMouse;vec3 blend (int blendMode, vec3 src, vec3 dst) {if(blendMode == 0) {
return src;
}if(blendMode == 1) {
return src + dst;
}if(blendMode == 2) {
return src - dst;
}if(blendMode == 3) {
return src * dst;
}if(blendMode == 4) {
return 1. - (1. - src) * (1. - dst);
}if(blendMode == 5) {
return vec3((dst.x <= 0.5) ? (2.0 * src.x * dst.x) : (1.0 - 2.0 * (1.0 - dst.x) * (1.0 - src.x)), (dst.y <= 0.5) ? (2.0 * src.y * dst.y) : (1.0 - 2.0 * (1.0 - dst.y) * (1.0 - src.y)), (dst.z <= 0.5) ? (2.0 * src.z * dst.z) : (1.0 - 2.0 * (1.0 - dst.z) * (1.0 - src.z)));
}if(blendMode == 6) {
return min(src, dst);
}if(blendMode == 7) {
return max(src, dst);
}if(blendMode == 8) {
return vec3((src.x == 1.0) ? 1.0 : min(1.0, dst.x / (1.0 - src.x)), (src.y == 1.0) ? 1.0 : min(1.0, dst.y / (1.0 - src.y)), (src.z == 1.0) ? 1.0 : min(1.0, dst.z / (1.0 - src.z)));
}if(blendMode == 9) {
return vec3((src.x == 0.0) ? 0.0 : (1.0 - ((1.0 - dst.x) / src.x)), (src.y == 0.0) ? 0.0 : (1.0 - ((1.0 - dst.y) / src.y)), (src.z == 0.0) ? 0.0 : (1.0 - ((1.0 - dst.z) / src.z)));
}if(blendMode == 10) {
return (src + dst) - 1.0;
}if(blendMode == 11) {
return vec3((src.x <= 0.5) ? (2.0 * src.x * dst.x) : (1.0 - 2.0 * (1.0 - src.x) * (1.0 - dst.x)), (src.y <= 0.5) ? (2.0 * src.y * dst.y) : (1.0 - 2.0 * (1.0 - src.y) * (1.0 - dst.y)), (src.z <= 0.5) ? (2.0 * src.z * dst.z) : (1.0 - 2.0 * (1.0 - src.z) * (1.0 - dst.z)));
}if(blendMode == 12) {
return vec3((src.x <= 0.5) ? (dst.x - (1.0 - 2.0 * src.x) * dst.x * (1.0 - dst.x)) : (((src.x > 0.5) && (dst.x <= 0.25)) ? (dst.x + (2.0 * src.x - 1.0) * (4.0 * dst.x * (4.0 * dst.x + 1.0) * (dst.x - 1.0) + 7.0 * dst.x)) : (dst.x + (2.0 * src.x - 1.0) * (sqrt(dst.x) - dst.x))), (src.y <= 0.5) ? (dst.y - (1.0 - 2.0 * src.y) * dst.y * (1.0 - dst.y)) : (((src.y > 0.5) && (dst.y <= 0.25)) ? (dst.y + (2.0 * src.y - 1.0) * (4.0 * dst.y * (4.0 * dst.y + 1.0) * (dst.y - 1.0) + 7.0 * dst.y)) : (dst.y + (2.0 * src.y - 1.0) * (sqrt(dst.y) - dst.y))), (src.z <= 0.5) ? (dst.z - (1.0 - 2.0 * src.z) * dst.z * (1.0 - dst.z)) : (((src.z > 0.5) && (dst.z <= 0.25)) ? (dst.z + (2.0 * src.z - 1.0) * (4.0 * dst.z * (4.0 * dst.z + 1.0) * (dst.z - 1.0) + 7.0 * dst.z)) : (dst.z + (2.0 * src.z - 1.0) * (sqrt(dst.z) - dst.z))));
}if(blendMode == 13) {
return abs(dst - src);
}if(blendMode == 14) {
return src + dst - 2.0 * src * dst;
}if(blendMode == 15) {
return 2.0 * src + dst - 1.0;
}if(blendMode == 16) {
return vec3((src.x > 0.5) ? max(dst.x, 2.0 * (src.x - 0.5)) : min(dst.x, 2.0 * src.x), (src.y > 0.5) ? max(dst.y, 2.0 * (src.y - 0.5)) : min(dst.y, 2.0 * src.y), (src.z > 0.5) ? max(dst.z, 2.0 * (src.z - 0.5)) : min(dst.z, 2.0 * src.z));
}if(blendMode == 17) {
return vec3((src.x <= 0.5) ? (1.0 - (1.0 - dst.x) / max(2.0 * src.x, 0.0001)) : (dst.x / max(2.0 * (1.0 - src.x), 0.0001)), (src.y <= 0.5) ? (1.0 - (1.0 - dst.y) / max(2.0 * src.y, 0.0001)) : (dst.y / max(2.0 * (1.0 - src.y), 0.0001)), (src.z <= 0.5) ? (1.0 - (1.0 - dst.z) / max(2.0 * src.z, 0.0001)) : (dst.z / max(2.0 * (1.0 - src.z), 0.0001)));
}}uvec2 pcg2d(uvec2 v) {
v = v * 1664525u + 1013904223u;
v.x += v.y * v.y * 1664525u + 1013904223u;
v.y += v.x * v.x * 1664525u + 1013904223u;
v ^= v >> 16;
v.x += v.y * v.y * 1664525u + 1013904223u;
v.y += v.x * v.x * 1664525u + 1013904223u;
return v;
}float randFibo(vec2 p) {
uvec2 v = floatBitsToUint(p);
v = pcg2d(v);
uint r = v.x ^ v.y;
return float(r) / float(0xffffffffu);
}float deband() {
return (randFibo(gl_FragCoord.xy) - 0.5) / 255.0;
}const float PI = 3.14159265359;out vec4 fragColor;vec3 rgb2hsv(vec3 c) {
vec4 K = vec4(0.0, -1.0 / 3.0, 2.0 / 3.0, -1.0);
vec4 p = mix(vec4(c.bg, K.wz), vec4(c.gb, K.xy), step(c.b, c.g));
vec4 q = mix(vec4(p.xyw, c.r), vec4(c.r, p.yzx), step(p.x, c.r));float d = q.x - min(q.w, q.y);
float e = 1.0e-10;
return vec3(abs(q.z + (q.w - q.y) / (6.0 * d + e)), d / (q.x + e), q.x);
}vec2 angleToDir(float angle) {
float rad = angle * 2.0 * PI;
return vec2(cos(rad), sin(rad));
}void main() {
vec2 uv = vTextureCoord;
vec2 pingpongUv = uv;vec3 mouseRgb = texture(uPingPongTexture, pingpongUv).rgb;
vec3 mouseTrail = rgb2hsv(mouseRgb);
float angle = mouseTrail.x;
float strength = mouseTrail.z * 0.6800 * 5.0;vec2 direction = angleToDir(angle);vec4 bg = texture(uTexture, uv - direction * 0.1 * strength * 0.0000);
vec4 color = vec4(0,0,0,1);float dither = deband();
color.rgb = vec3(strength * mix(mouseRgb, vec3(1, 1, 1), 1.0000)) + dither;vec3 blendedRgb = blend(1, color.rgb, bg.rgb);
color = vec4(mix(bg.rgb, blendedRgb, mouseTrail.z), 1.0);if(uIsMask == 1) {
vec2 maskPos = mix(vec2(0), (uMousePos - 0.5), uParentTrackMouse);
vec4 maskColor = texture(uMaskTexture, vTextureCoord - maskPos);
color = color * (maskColor.a * maskColor.a);
}fragColor = color;}`,er=`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;in vec3 vVertexPosition;
in vec2 vTextureCoord;uniform sampler2D uPingPongTexture;
uniform vec2 uPreviousMousePos;
uniform float uTime;uniform vec2 uMousePos;
uniform vec2 uResolution;const float PI = 3.14159265359;
const float TAU = 6.28318530718;out vec4 fragColor;vec3 toLinear(vec3 c) { return c * c; }
vec3 toGamma(vec3 c) { return sqrt(c); }vec3 hsv2rgb(vec3 c) {
vec4 K = vec4(1.0, 2.0 / 3.0, 1.0 / 3.0, 3.0);
vec3 p = abs(fract(c.xxx + K.xyz) * 6.0 - K.www);
return c.z * mix(K.xxx, clamp(p - K.xxx, 0.0, 1.0), c.y);
}vec3 rgb2hsv(vec3 c) {
vec4 K = vec4(0.0, -1.0 / 3.0, 2.0 / 3.0, -1.0);
vec4 p = mix(vec4(c.bg, K.wz), vec4(c.gb, K.xy), step(c.b, c.g));
vec4 q = mix(vec4(p.xyw, c.r), vec4(c.r, p.yzx), step(p.x, c.r));float d = q.x - min(q.w, q.y);
float e = 1.0e-10;
return vec3(abs(q.z + (q.w - q.y) / (6.0 * d + e)), d / (q.x + e), q.x);
}mat2 rot(float a) {
float s = sin(a), c = cos(a);
return mat2(c, -s, s, c);
}vec2 angleToDir(float angle) {
float rad = angle * 2.0 * PI;
return vec2(cos(rad), sin(rad));
}vec2 liquify(vec2 st, vec2 dir, float aspectRatio) {
st.x *= aspectRatio;
float amplitude = 0.004;
float freq = 6.;
for (float i = 1.0; i <= 3.0; i++) {
st = st * rot(i / 3.0 * PI * 2.0);
st += vec2(
amplitude * cos(i * freq * st.y + uTime * 0.02 * dir.x),
amplitude * sin(i * freq * st.x + uTime * 0.02 * dir.y)
);
}
st.x /= aspectRatio;
return st;
}float trailIntensity(vec2 segStart, vec2 correctedUv, vec2 scaledDir, float segLen, float aspectRatio, float radius, float bloomExp) {
vec2 posToUv = (correctedUv - segStart) * vec2(aspectRatio, 1.0);
float projection = clamp(dot(posToUv, scaledDir), 0.0, segLen);
vec2 closestPoint = segStart * vec2(aspectRatio, 1.0) + scaledDir * projection;float distToLine = length(correctedUv - closestPoint);
float s = (1.0 + radius) / (distToLine + radius) * radius;return s;
}float minDistToCircles(vec2 pos, float aspectRatio) {
vec2 scale = vec2(aspectRatio, 1.0);
vec2 p = pos * scale;
float d = distance(p, vec2(0.30167, 0.50) * scale);
d = min(d, distance(p, vec2(0.42167, 0.61833) * scale));
d = min(d, distance(p, vec2(0.57833, 0.61833) * scale));
d = min(d, distance(p, vec2(0.69833, 0.50) * scale));
d = min(d, distance(p, vec2(0.57833, 0.38167) * scale));
d = min(d, distance(p, vec2(0.42167, 0.38167) * scale));
return d;
}void main() {
float aspectRatio = uResolution.x / uResolution.y;
vec2 uv = vTextureCoord;
vec2 correctedUv = uv * vec2(aspectRatio, 1.0);vec3 lastFrameColor = texture(uPingPongTexture, uv).rgb;vec3 hsv = rgb2hsv(lastFrameColor);
float prevStrength = hsv.z * hsv.z;
vec2 prevDir = angleToDir(hsv.x);vec2 activeMousePos = uMousePos;
vec2 activePrevMousePos = uPreviousMousePos;vec2 mouseVec = activeMousePos - activePrevMousePos;
float mouseLen = length(mouseVec);
vec2 dir = mouseVec * vec2(aspectRatio, 1.0);
float dist = length(dir);float blurAmount = 0.03 * prevStrength;
uv = uv - prevDir * blurAmount;if(prevStrength > 0.0) {
uv = mix(uv, liquify(uv - prevDir * 0.005, prevDir, aspectRatio), (1.0 - prevStrength) * 0.2500);
}lastFrameColor = toLinear(texture(uPingPongTexture, uv).rgb);float clampedDist = 0.0;
vec3 trailColor = vec3(0.0);float interactionMask = 1.0;
float uvZoneMask = 1.0;
float interactionRadius = 0.4000 * 0.5;
float dCircles = minDistToCircles(activeMousePos, aspectRatio);
interactionMask = 1.0 - smoothstep(interactionRadius * 0.4, max(interactionRadius, 0.001), dCircles);
float dCirclesUv = minDistToCircles(uv, aspectRatio);
uvZoneMask = 1.0 - smoothstep(interactionRadius * 0.4, max(interactionRadius, 0.001), dCirclesUv);if (dist > 0.001 && interactionMask > 0.001) {
vec2 normDir = mouseVec / mouseLen;
vec2 scaledDir = normDir * vec2(aspectRatio, 1.0);float angle = atan(dir.y, dir.x);
if (angle < 0.0) angle += TAU;
vec3 pointColor = toLinear(hsv2rgb(vec3(angle / TAU, 1.0, 1.0)));
float bloomExp = abs(10.0 * (1.0 - 0.6300 + 0.1));int numPoints = int(max(6.0, dist * 24.0));
float speedFactor = clamp(dist, 0.7, 1.3);
float radius = mix(0.1, 0.7, 0.2800 * speedFactor);float segLenAspect = mouseLen * aspectRatio / float(numPoints);
float totalIntensity = 0.0;
int iter = min(numPoints, 16);totalIntensity += trailIntensity(activePrevMousePos, correctedUv, scaledDir, 0.0, aspectRatio, radius, bloomExp);for (int i = 1; i <= iter; i++) {
float t = float(i - 1) / float(numPoints);
vec2 segStart = mix(activePrevMousePos, activeMousePos, t);
totalIntensity += trailIntensity(segStart, correctedUv, scaledDir, segLenAspect, aspectRatio, radius, bloomExp);
}trailColor = pointColor * totalIntensity / float(min(numPoints, 50) + 1);
trailColor = pow(trailColor, vec3(bloomExp)) * uvZoneMask;
clampedDist = clamp(length(trailColor) * dist, 0.0, 1.0) * interactionMask * uvZoneMask;
}float blurRadius = 0.005;vec3 blurredLastFrame = lastFrameColor * 0.2;
blurredLastFrame += toLinear(texture(uPingPongTexture, uv + vec2(blurRadius, 0.0)).rgb) * 0.2;
blurredLastFrame += toLinear(texture(uPingPongTexture, uv + vec2(-blurRadius, 0.0)).rgb) * 0.2;
blurredLastFrame += toLinear(texture(uPingPongTexture, uv + vec2(0.0, blurRadius)).rgb) * 0.2;
blurredLastFrame += toLinear(texture(uPingPongTexture, uv + vec2(0.0, -blurRadius)).rgb) * 0.2;blurredLastFrame *= pow(abs(0.7500), 0.2);
vec3 draw = mix(blurredLastFrame, trailColor, clampedDist);
draw = toGamma(draw);
draw = max(draw - 0.01, vec3(0.0));fragColor = vec4(draw, 1.0);
}`,tr=[`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;
precision highp int;in vec3 vVertexPosition;
in vec2 vTextureCoord;uniform sampler2D uTexture;
uniform vec2 uMousePos;
uniform vec2 uResolution;
float ease (int easingFunc, float t) {
return t;
}out vec4 fragColor;const int kernelSize = 36;
float getGaussianWeight(int index) {
switch(index) {
case 0: return 0.00094768;
case 1: return 0.00151965;
case 2: return 0.00237008;
case 3: return 0.00359517;
case 4: return 0.0053041;
case 5: return 0.00761097;
case 6: return 0.01062197;
case 7: return 0.01441804;
case 8: return 0.01903459;
case 9: return 0.0244409;
case 10: return 0.03052299;
case 11: return 0.03707432;
case 12: return 0.04379813;
case 13: return 0.05032389;
case 14: return 0.05623791;
case 15: return 0.06112521;
case 16: return 0.06461716;
case 17: return 0.06643724;
case 18: return 0.06643724;
case 19: return 0.06461716;
case 20: return 0.06112521;
case 21: return 0.05623791;
case 22: return 0.05032389;
case 23: return 0.04379813;
case 24: return 0.03707432;
case 25: return 0.03052299;
case 26: return 0.0244409;
case 27: return 0.01903459;
case 28: return 0.01441804;
case 29: return 0.01062197;
case 30: return 0.00761097;
case 31: return 0.0053041;
case 32: return 0.00359517;
case 33: return 0.00237008;
case 34: return 0.00151965;
case 35: return 0.00094768;
default: return 0.0;
}
}vec4 GaussianBlur(sampler2D tex, vec2 uv, vec2 direction) {
vec4 color = vec4(0.0);
vec2 pos = vec2(0.5, 0.5) + mix(vec2(0), (uMousePos-0.5), 0.0000);
float inner = distance(uv, pos);
float outer = max(0., 1.-distance(uv, pos));float amt = 0 <= 1 ? 6. : 11.;
float amount = (0.2800 * amt) * ease(0, mix(inner, outer, 0.5000));
color += texture(tex, uv) * getGaussianWeight(0);
for (int i = 0; i < kernelSize; i++) {
float x = float(i - kernelSize / 2) * amount;
color += texture(tex, uv + vec2(x * 0.001) * direction * vec2(0.5000, 1. - 0.5000)) * getGaussianWeight(i);
}
return color;
}vec4 blur(vec2 uv, vec2 direction) {
return GaussianBlur(uTexture, uv, direction);
}void main() {
vec2 uv = vTextureCoord;
vec4 color = vec4(0);
int dir = 0 % 2;
vec2 direction = dir == 1 ? vec2(0, uResolution.x/uResolution.y) : vec2(1, 0);color = blur(uv, direction);
fragColor = color;}`,`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;
precision highp int;in vec3 vVertexPosition;
in vec2 vTextureCoord;uniform sampler2D uTexture;
uniform vec2 uMousePos;
uniform vec2 uResolution;
float ease (int easingFunc, float t) {
return t;
}out vec4 fragColor;const int kernelSize = 36;
float getGaussianWeight(int index) {
switch(index) {
case 0: return 0.00094768;
case 1: return 0.00151965;
case 2: return 0.00237008;
case 3: return 0.00359517;
case 4: return 0.0053041;
case 5: return 0.00761097;
case 6: return 0.01062197;
case 7: return 0.01441804;
case 8: return 0.01903459;
case 9: return 0.0244409;
case 10: return 0.03052299;
case 11: return 0.03707432;
case 12: return 0.04379813;
case 13: return 0.05032389;
case 14: return 0.05623791;
case 15: return 0.06112521;
case 16: return 0.06461716;
case 17: return 0.06643724;
case 18: return 0.06643724;
case 19: return 0.06461716;
case 20: return 0.06112521;
case 21: return 0.05623791;
case 22: return 0.05032389;
case 23: return 0.04379813;
case 24: return 0.03707432;
case 25: return 0.03052299;
case 26: return 0.0244409;
case 27: return 0.01903459;
case 28: return 0.01441804;
case 29: return 0.01062197;
case 30: return 0.00761097;
case 31: return 0.0053041;
case 32: return 0.00359517;
case 33: return 0.00237008;
case 34: return 0.00151965;
case 35: return 0.00094768;
default: return 0.0;
}
}vec4 GaussianBlur(sampler2D tex, vec2 uv, vec2 direction) {
vec4 color = vec4(0.0);
vec2 pos = vec2(0.5, 0.5) + mix(vec2(0), (uMousePos-0.5), 0.0000);
float inner = distance(uv, pos);
float outer = max(0., 1.-distance(uv, pos));float amt = 1 <= 1 ? 6. : 11.;
float amount = (0.2800 * amt) * ease(0, mix(inner, outer, 0.5000));
color += texture(tex, uv) * getGaussianWeight(0);
for (int i = 0; i < kernelSize; i++) {
float x = float(i - kernelSize / 2) * amount;
color += texture(tex, uv + vec2(x * 0.001) * direction * vec2(0.5000, 1. - 0.5000)) * getGaussianWeight(i);
}
return color;
}vec4 blur(vec2 uv, vec2 direction) {
return GaussianBlur(uTexture, uv, direction);
}void main() {
vec2 uv = vTextureCoord;
vec4 color = vec4(0);
int dir = 1 % 2;
vec2 direction = dir == 1 ? vec2(0, uResolution.x/uResolution.y) : vec2(1, 0);color = blur(uv, direction);
fragColor = color;}`,`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;
precision highp int;in vec3 vVertexPosition;
in vec2 vTextureCoord;uniform sampler2D uTexture;
uniform vec2 uMousePos;
uniform vec2 uResolution;
float ease (int easingFunc, float t) {
return t;
}out vec4 fragColor;const int kernelSize = 36;
float getGaussianWeight(int index) {
switch(index) {
case 0: return 0.00094768;
case 1: return 0.00151965;
case 2: return 0.00237008;
case 3: return 0.00359517;
case 4: return 0.0053041;
case 5: return 0.00761097;
case 6: return 0.01062197;
case 7: return 0.01441804;
case 8: return 0.01903459;
case 9: return 0.0244409;
case 10: return 0.03052299;
case 11: return 0.03707432;
case 12: return 0.04379813;
case 13: return 0.05032389;
case 14: return 0.05623791;
case 15: return 0.06112521;
case 16: return 0.06461716;
case 17: return 0.06643724;
case 18: return 0.06643724;
case 19: return 0.06461716;
case 20: return 0.06112521;
case 21: return 0.05623791;
case 22: return 0.05032389;
case 23: return 0.04379813;
case 24: return 0.03707432;
case 25: return 0.03052299;
case 26: return 0.0244409;
case 27: return 0.01903459;
case 28: return 0.01441804;
case 29: return 0.01062197;
case 30: return 0.00761097;
case 31: return 0.0053041;
case 32: return 0.00359517;
case 33: return 0.00237008;
case 34: return 0.00151965;
case 35: return 0.00094768;
default: return 0.0;
}
}vec4 GaussianBlur(sampler2D tex, vec2 uv, vec2 direction) {
vec4 color = vec4(0.0);
vec2 pos = vec2(0.5, 0.5) + mix(vec2(0), (uMousePos-0.5), 0.0000);
float inner = distance(uv, pos);
float outer = max(0., 1.-distance(uv, pos));float amt = 2 <= 1 ? 6. : 11.;
float amount = (0.2800 * amt) * ease(0, mix(inner, outer, 0.5000));
color += texture(tex, uv) * getGaussianWeight(0);
for (int i = 0; i < kernelSize; i++) {
float x = float(i - kernelSize / 2) * amount;
color += texture(tex, uv + vec2(x * 0.001) * direction * vec2(0.5000, 1. - 0.5000)) * getGaussianWeight(i);
}
return color;
}vec4 blur(vec2 uv, vec2 direction) {
return GaussianBlur(uTexture, uv, direction);
}void main() {
vec2 uv = vTextureCoord;
vec4 color = vec4(0);
int dir = 2 % 2;
vec2 direction = dir == 1 ? vec2(0, uResolution.x/uResolution.y) : vec2(1, 0);color = blur(uv, direction);
fragColor = color;}`,`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;
precision highp int;in vec3 vVertexPosition;
in vec2 vTextureCoord;uniform sampler2D uTexture;
uniform vec2 uMousePos;
uniform vec2 uResolution;
float ease (int easingFunc, float t) {
return t;
}
uvec2 pcg2d(uvec2 v) {
v = v * 1664525u + 1013904223u;
v.x += v.y * v.y * 1664525u + 1013904223u;
v.y += v.x * v.x * 1664525u + 1013904223u;
v ^= v >> 16;
v.x += v.y * v.y * 1664525u + 1013904223u;
v.y += v.x * v.x * 1664525u + 1013904223u;
return v;
}float randFibo(vec2 p) {
uvec2 v = floatBitsToUint(p);
v = pcg2d(v);
uint r = v.x ^ v.y;
return float(r) / float(0xffffffffu);
}
float deband() {
return (randFibo(gl_FragCoord.xy) - 0.5) / 255.0;
}out vec4 fragColor;const int kernelSize = 36;
float getGaussianWeight(int index) {
switch(index) {
case 0: return 0.00094768;
case 1: return 0.00151965;
case 2: return 0.00237008;
case 3: return 0.00359517;
case 4: return 0.0053041;
case 5: return 0.00761097;
case 6: return 0.01062197;
case 7: return 0.01441804;
case 8: return 0.01903459;
case 9: return 0.0244409;
case 10: return 0.03052299;
case 11: return 0.03707432;
case 12: return 0.04379813;
case 13: return 0.05032389;
case 14: return 0.05623791;
case 15: return 0.06112521;
case 16: return 0.06461716;
case 17: return 0.06643724;
case 18: return 0.06643724;
case 19: return 0.06461716;
case 20: return 0.06112521;
case 21: return 0.05623791;
case 22: return 0.05032389;
case 23: return 0.04379813;
case 24: return 0.03707432;
case 25: return 0.03052299;
case 26: return 0.0244409;
case 27: return 0.01903459;
case 28: return 0.01441804;
case 29: return 0.01062197;
case 30: return 0.00761097;
case 31: return 0.0053041;
case 32: return 0.00359517;
case 33: return 0.00237008;
case 34: return 0.00151965;
case 35: return 0.00094768;
default: return 0.0;
}
}vec4 GaussianBlur(sampler2D tex, vec2 uv, vec2 direction) {
vec4 color = vec4(0.0);
vec2 pos = vec2(0.5, 0.5) + mix(vec2(0), (uMousePos-0.5), 0.0000);
float inner = distance(uv, pos);
float outer = max(0., 1.-distance(uv, pos));float amt = 3 <= 1 ? 6. : 11.;
float amount = (0.2800 * amt) * ease(0, mix(inner, outer, 0.5000));
color += texture(tex, uv) * getGaussianWeight(0);
for (int i = 0; i < kernelSize; i++) {
float x = float(i - kernelSize / 2) * amount;
color += texture(tex, uv + vec2(x * 0.001) * direction * vec2(0.5000, 1. - 0.5000)) * getGaussianWeight(i);
}
return color;
}vec4 blur(vec2 uv, vec2 direction) {
return GaussianBlur(uTexture, uv, direction);
}void main() {
vec2 uv = vTextureCoord;
vec4 color = vec4(0);
int dir = 3 % 2;
vec2 direction = dir == 1 ? vec2(0, uResolution.x/uResolution.y) : vec2(1, 0);color = blur(uv, direction);float dither = deband();
color.rgb += dither;
fragColor = color;}`],nr=[`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;
precision highp int;in vec3 vVertexPosition;
in vec2 vTextureCoord;uniform sampler2D uTexture;out vec4 fragColor;const float TAU = 6.28318530718;float luma(vec4 color) {
return dot(color.rgb, vec3(0.299, 0.587, 0.114));
}vec4 thresholdPass(vec4 color) {
color.rgb = pow(color.rgb, vec3(1.0/2.2));
color.rgb = 1.2 * (color.rgb - 0.5) + 0.5;
vec4 bloom = color * smoothstep(1.0000 - 0.1, 1.0000, luma(color));
return vec4(bloom.rgb, color.a);
}vec4 getColor(vec4 color) {
return thresholdPass(color);
}void main() {
vec2 uv = vTextureCoord;
vec4 color = texture(uTexture, uv);
fragColor = getColor(color);
}`,`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;
precision highp int;in vec3 vVertexPosition;
in vec2 vTextureCoord;uniform sampler2D uTexture;uniform vec2 uResolution;out vec4 fragColor;const float TAU = 6.28318530718;float getExponentialWeight(int index) {
switch(index) {
case 0: return 1.0000000000;
case 1: return 0.7165313106;
case 2: return 0.5134171190;
case 3: return 0.3678794412;
case 4: return 0.2636050919;
case 5: return 0.1888756057;
case 6: return 0.1353352832;
case 7: return 0.0969670595;
case 8: return 0.0694877157;
default: return 0.0;
}
}vec4 blur(vec2 uv, bool vertical, float radius, bool diamond) {
vec4 color = vec4(0.0);
float total_weight = 0.0;
float aspectRatio = uResolution.x/uResolution.y;vec2 dir;
if (diamond) {
dir = vertical ? vec2(1, 1) : vec2(1, -1);
} else {
dir = vertical ? vec2(0, 1) : vec2(1, 0);
}
dir *= vec2(0.5000, 1. - 0.5000);
dir.x /= aspectRatio;
vec4 center = texture(uTexture, uv);
float center_weight = getExponentialWeight(0);
color += center * center_weight;
total_weight += center_weight;radius *= 0.5660;
for (int i = 1; i <= 8; i++) {
float weight = getExponentialWeight(i);
float offset = mix(0.015, 0.025, radius) * float(i)/8.;
vec4 sample1 = texture(uTexture, uv + offset * dir);
vec4 sample2 = texture(uTexture, uv - offset * dir);
color += (sample1 + sample2) * weight;
total_weight += 2.0 * weight;
}return color / total_weight;
}vec4 blurPass(vec2 uv, bool vertical, float radius, float intensity, bool diamond) {
return blur(uv, vertical, radius, diamond);
}vec4 getColor(vec4 color) {
return blurPass(vTextureCoord, false, 30., 1.25, true);
}void main() {
vec2 uv = vTextureCoord;
vec4 color = texture(uTexture, uv);
fragColor = getColor(color);
}`,`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;
precision highp int;in vec3 vVertexPosition;
in vec2 vTextureCoord;uniform sampler2D uTexture;
uniform sampler2D uBgTexture;uniform vec2 uResolution;out vec4 fragColor;const float TAU = 6.28318530718;float luma(vec4 color) {
return dot(color.rgb, vec3(0.299, 0.587, 0.114));
}float getExponentialWeight(int index) {
switch(index) {
case 0: return 1.0000000000;
case 1: return 0.7165313106;
case 2: return 0.5134171190;
case 3: return 0.3678794412;
case 4: return 0.2636050919;
case 5: return 0.1888756057;
case 6: return 0.1353352832;
case 7: return 0.0969670595;
case 8: return 0.0694877157;
default: return 0.0;
}
}vec4 blur(vec2 uv, bool vertical, float radius, bool diamond) {
vec4 color = vec4(0.0);
float total_weight = 0.0;
float aspectRatio = uResolution.x/uResolution.y;vec2 dir;
if (diamond) {
dir = vertical ? vec2(1, 1) : vec2(1, -1);
} else {
dir = vertical ? vec2(0, 1) : vec2(1, 0);
}
dir *= vec2(0.5000, 1. - 0.5000);
dir.x /= aspectRatio;
vec4 center = texture(uTexture, uv);
float center_weight = getExponentialWeight(0);
color += center * center_weight;
total_weight += center_weight;radius *= 0.5660;
for (int i = 1; i <= 8; i++) {
float weight = getExponentialWeight(i);
float offset = mix(0.015, 0.025, radius) * float(i)/8.;
vec4 sample1 = texture(uTexture, uv + offset * dir);
vec4 sample2 = texture(uTexture, uv - offset * dir);
color += (sample1 + sample2) * weight;
total_weight += 2.0 * weight;
}return color / total_weight;
}vec4 thresholdPass(vec4 color) {
color.rgb = pow(color.rgb, vec3(1.0/2.2));
color.rgb = 1.2 * (color.rgb - 0.5) + 0.5;
vec4 bloom = color * smoothstep(1.0000 - 0.1, 1.0000, luma(color));
return vec4(bloom.rgb, color.a);
}vec4 blurCombinePass(vec2 uv, bool vertical, float radius, float intensity, bool diamond) {
vec4 blurred = blur(uv, vertical, radius, diamond);
return (thresholdPass(texture(uBgTexture, uv)) * 0.25 + blurred * intensity);
}vec4 getColor(vec4 color) {
return blurCombinePass(vTextureCoord, true, 30., 1.25, true);
}void main() {
vec2 uv = vTextureCoord;
vec4 color = texture(uTexture, uv);
fragColor = getColor(color);
}`,`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;
precision highp int;in vec3 vVertexPosition;
in vec2 vTextureCoord;uniform sampler2D uTexture;uniform vec2 uResolution;out vec4 fragColor;const float TAU = 6.28318530718;float getExponentialWeight(int index) {
switch(index) {
case 0: return 1.0000000000;
case 1: return 0.7165313106;
case 2: return 0.5134171190;
case 3: return 0.3678794412;
case 4: return 0.2636050919;
case 5: return 0.1888756057;
case 6: return 0.1353352832;
case 7: return 0.0969670595;
case 8: return 0.0694877157;
default: return 0.0;
}
}vec4 blur(vec2 uv, bool vertical, float radius, bool diamond) {
vec4 color = vec4(0.0);
float total_weight = 0.0;
float aspectRatio = uResolution.x/uResolution.y;vec2 dir;
if (diamond) {
dir = vertical ? vec2(1, 1) : vec2(1, -1);
} else {
dir = vertical ? vec2(0, 1) : vec2(1, 0);
}
dir *= vec2(0.5000, 1. - 0.5000);
dir.x /= aspectRatio;
vec4 center = texture(uTexture, uv);
float center_weight = getExponentialWeight(0);
color += center * center_weight;
total_weight += center_weight;radius *= 0.5660;
for (int i = 1; i <= 8; i++) {
float weight = getExponentialWeight(i);
float offset = mix(0.015, 0.025, radius) * float(i)/8.;
vec4 sample1 = texture(uTexture, uv + offset * dir);
vec4 sample2 = texture(uTexture, uv - offset * dir);
color += (sample1 + sample2) * weight;
total_weight += 2.0 * weight;
}return color / total_weight;
}vec4 blurPass(vec2 uv, bool vertical, float radius, float intensity, bool diamond) {
return blur(uv, vertical, radius, diamond);
}vec4 getColor(vec4 color) {
return blurPass(vTextureCoord, false, 10., 1., false);
}void main() {
vec2 uv = vTextureCoord;
vec4 color = texture(uTexture, uv);
fragColor = getColor(color);
}`,`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;
precision highp int;in vec3 vVertexPosition;
in vec2 vTextureCoord;uniform sampler2D uTexture;uniform vec2 uResolution;out vec4 fragColor;const float TAU = 6.28318530718;float getExponentialWeight(int index) {
switch(index) {
case 0: return 1.0000000000;
case 1: return 0.7165313106;
case 2: return 0.5134171190;
case 3: return 0.3678794412;
case 4: return 0.2636050919;
case 5: return 0.1888756057;
case 6: return 0.1353352832;
case 7: return 0.0969670595;
case 8: return 0.0694877157;
default: return 0.0;
}
}vec4 blur(vec2 uv, bool vertical, float radius, bool diamond) {
vec4 color = vec4(0.0);
float total_weight = 0.0;
float aspectRatio = uResolution.x/uResolution.y;vec2 dir;
if (diamond) {
dir = vertical ? vec2(1, 1) : vec2(1, -1);
} else {
dir = vertical ? vec2(0, 1) : vec2(1, 0);
}
dir *= vec2(0.5000, 1. - 0.5000);
dir.x /= aspectRatio;
vec4 center = texture(uTexture, uv);
float center_weight = getExponentialWeight(0);
color += center * center_weight;
total_weight += center_weight;radius *= 0.5660;
for (int i = 1; i <= 8; i++) {
float weight = getExponentialWeight(i);
float offset = mix(0.015, 0.025, radius) * float(i)/8.;
vec4 sample1 = texture(uTexture, uv + offset * dir);
vec4 sample2 = texture(uTexture, uv - offset * dir);
color += (sample1 + sample2) * weight;
total_weight += 2.0 * weight;
}return color / total_weight;
}vec4 blurPass(vec2 uv, bool vertical, float radius, float intensity, bool diamond) {
return blur(uv, vertical, radius, diamond);
}vec4 getColor(vec4 color) {
return blurPass(vTextureCoord, true, 10., 1., false);
}void main() {
vec2 uv = vTextureCoord;
vec4 color = texture(uTexture, uv);
fragColor = getColor(color);
}`,`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;
precision highp int;in vec3 vVertexPosition;
in vec2 vTextureCoord;uniform sampler2D uTexture;
uniform sampler2D uBgTexture;
uvec2 pcg2d(uvec2 v) {
v = v * 1664525u + 1013904223u;
v.x += v.y * v.y * 1664525u + 1013904223u;
v.y += v.x * v.x * 1664525u + 1013904223u;
v ^= v >> 16;
v.x += v.y * v.y * 1664525u + 1013904223u;
v.y += v.x * v.x * 1664525u + 1013904223u;
return v;
}float randFibo(vec2 p) {
uvec2 v = floatBitsToUint(p);
v = pcg2d(v);
uint r = v.x ^ v.y;
return float(r) / float(0xffffffffu);
}
float deband() {
return (randFibo(gl_FragCoord.xy) - 0.5) / 255.0;
}out vec4 fragColor;const float TAU = 6.28318530718;float luma(vec4 color) {
return dot(color.rgb, vec3(0.299, 0.587, 0.114));
}vec4 finalPass(vec4 bloomColor) {
float dither = deband();bloomColor.rgb *= vec3(1, 1, 1);
bloomColor.rgb += dither;
bloomColor.a = luma(bloomColor);
vec4 sceneColor = texture(uBgTexture, vTextureCoord);
vec4 finalColor = mix(sceneColor, sceneColor + bloomColor, 0.5000 * 1.9);
return finalColor;
}vec4 getColor(vec4 color) {
return finalPass(color);
}void main() {
vec2 uv = vTextureCoord;
vec4 color = texture(uTexture, uv);
fragColor = getColor(color);
}`],rr=`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;in vec2 vTextureCoord;uniform sampler2D uTexture;uniform float uTime;vec3 getColor(int index) {
switch(index) {
case 0: return vec3(0, 0, 0);
case 1: return vec3(0.6235294117647059, 0.6235294117647059, 0.6235294117647059);
case 2: return vec3(0.16862745098039217, 0.16862745098039217, 0.16862745098039217);
case 3: return vec3(0.3333333333333333, 0.3333333333333333, 0.3333333333333333);
case 4: return vec3(0.8196078431372549, 0.8196078431372549, 0.8196078431372549);
default: return vec3(0.0);
}
}float getStop(int index) {
switch(index) {
case 0: return 0.3438;
case 1: return 0.4125;
case 2: return 0.5344;
case 3: return 0.6094;
case 4: return 0.6906;
default: return 0.0;
}
}uvec2 pcg2d(uvec2 v) {
v = v * 1664525u + 1013904223u;
v.x += v.y * v.y * 1664525u + 1013904223u;
v.y += v.x * v.x * 1664525u + 1013904223u;
v ^= v >> 16;
v.x += v.y * v.y * 1664525u + 1013904223u;
v.y += v.x * v.x * 1664525u + 1013904223u;
return v;
}float randFibo(vec2 p) {
uvec2 v = floatBitsToUint(p);
v = pcg2d(v);
uint r = v.x ^ v.y;
return float(r) / float(0xffffffffu);
}float deband() {
return (randFibo(gl_FragCoord.xy) - 0.5) / 255.0;
}float luma(vec3 color) {
return dot(color, vec3(0.299, 0.587, 0.114));
}vec3 linear_from_srgb(vec3 rgb) {
return pow(max(rgb, vec3(0.0)), vec3(2.2));
}vec3 srgb_from_linear(vec3 lin) {
return pow(max(lin, vec3(0.0)), vec3(1.0/2.2));
}vec3 safeCbrt(vec3 v) {
return sign(v) * pow(abs(v), vec3(1.0/3.0));
}vec3 oklab_mix(vec3 lin1, vec3 lin2, float a) {
const mat3 kCONEtoLMS = mat3(
0.4121656120, 0.2118591070, 0.0883097947,
0.5362752080, 0.6807189584, 0.2818474174,
0.0514575653, 0.1074065790, 0.6302613616);
const mat3 kLMStoCONE = mat3(
4.0767245293, -1.2681437731, -0.0041119885,
-3.3072168827, 2.6093323231, -0.7034763098,
0.2307590544, -0.3411344290, 1.7068625689);
vec3 lms1 = safeCbrt(kCONEtoLMS*lin1);
vec3 lms2 = safeCbrt(kCONEtoLMS*lin2);
vec3 lms = mix(lms1, lms2, a);
lms *= 1.0 + 0.02 * a * (1.0 - a);
return kLMStoCONE*(lms*lms*lms);
}vec3 getGradientColor(float position) {
position = clamp(position, 0.0, 1.0);
int count = 5 - 1;
for (int i = 0; i < count; i++) {
float colorPosition = getStop(i);
float nextColorPosition = getStop(i + 1);
if (position <= nextColorPosition) {
float stopDelta = nextColorPosition - colorPosition;
float mixFactor = clamp(stopDelta > 0.0001 ? (position - colorPosition) / stopDelta : 0.0, 0.0, 1.0);
vec3 linStart = linear_from_srgb(getColor(i));
vec3 linEnd = linear_from_srgb(getColor(i + 1));
vec3 mixedLin = oklab_mix(linStart, linEnd, mixFactor);
return srgb_from_linear(mixedLin);
}
}
return getColor(count);
}out vec4 fragColor;void main() {
vec2 uv = vTextureCoord;
vec4 color = texture(uTexture, uv);if(color.a > 0.001) {
float position = smoothstep(0., 1., luma(color.rgb)) * (0.3100 * 2.);
float posOffset = (dot(vec2(0.5, 0.7).x, vec2(0.5, 0.7).y) + 0.0000 + 0.0001) * 2.;
position -= (uTime*0.01 + posOffset);
float cycle = floor(position);
bool reverse = 1.0000 > 0.5 && int(cycle) % 2 == 0;
float animatedPos = reverse ? fract(-position) : fract(position);
animatedPos = reverse ? fract(-position) : fract(position);
animatedPos = clamp(animatedPos, 0.0, 1.0);vec3 gradientColor = getGradientColor(animatedPos);
gradientColor += deband();vec3 mixedColor = mix(color.rgb, gradientColor, 1.0000);color.rgb = mixedColor;
}
fragColor = color;
;
}`;var Qt=60,ho=1.5,xo=1,or=150,en=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);function ar(n){let t=n.querySelector("[data-dots-fx]");if(!t||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let r=document.createElement("canvas");r.setAttribute("aria-hidden","true"),Object.assign(r.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block"}),getComputedStyle(t).position==="static"&&(t.style.position="relative"),t.appendChild(r);let e=r.getContext("webgl2",{antialias:!1,alpha:!1,premultipliedAlpha:!1});if(!e){r.remove();return}let o=!!e.getExtension("EXT_color_buffer_float"),i=e.getExtension("KHR_parallel_shader_compile");function a(z,O){let F=e.createShader(z);return e.shaderSource(F,O),e.compileShader(F),F}let s=[];function f(z,O=jn){let F=e.createProgram(),J=a(e.VERTEX_SHADER,O),Q=a(e.FRAGMENT_SHADER,z);e.attachShader(F,J),e.attachShader(F,Q),e.bindAttribLocation(F,0,"aVertexPosition"),e.bindAttribLocation(F,1,"aTextureCoord"),e.linkProgram(F);let se={p:F,v:J,f:Q,loc:{}};return s.push(se),se}function l(z){let{p:O,v:F,f:J}=z;e.getProgramParameter(O,e.LINK_STATUS)||console.error("[dots-fx]",e.getProgramInfoLog(O),e.getShaderInfoLog(F),e.getShaderInfoLog(J));let Q=e.getProgramParameter(O,e.ACTIVE_UNIFORMS);for(let se=0;se<Q;se++){let Y=e.getActiveUniform(O,se);z.loc[Y.name]=e.getUniformLocation(O,Y.name)}e.deleteShader(F),e.deleteShader(J)}let p={bg:f(Kn,Mt),shapes:Zn.map(z=>f(z,Jn)),trailSim:f(er,Mt),trail:f(Qn),blur:tr.map(z=>f(z)),bloom:nr.map(z=>f(z)),gmap:f(rr,Mt)},v=e.createVertexArray();e.bindVertexArray(v);let c=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,c),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,3,e.FLOAT,!1,0,0);let u=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,u),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,0,0);let m=[];function P(z,O,F=!1){let J=e.createTexture();e.bindTexture(e.TEXTURE_2D,J),F&&o?e.texImage2D(e.TEXTURE_2D,0,e.RGBA16F,z,O,0,e.RGBA,e.HALF_FLOAT,null):e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,z,O,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);let Q=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,Q),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,J,0),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT);let se={tex:J,fb:Q,w:z,h:O};return m.push(se),se}function S(){m.forEach(z=>{e.deleteTexture(z.tex),e.deleteFramebuffer(z.fb)}),m.length=0}function b(z,O,F,J){e.useProgram(z.p);let Q=O?O.w:r.width,se=O?O.h:r.height;e.bindFramebuffer(e.FRAMEBUFFER,O?O.fb:null),e.viewport(0,0,Q,se);let Y=z.loc;Y.uMVMatrix&&e.uniformMatrix4fv(Y.uMVMatrix,!1,en),Y.uPMatrix&&e.uniformMatrix4fv(Y.uPMatrix,!1,en),Y.uTextureMatrix&&e.uniformMatrix4fv(Y.uTextureMatrix,!1,en),Y.uResolution&&e.uniform2f(Y.uResolution,Q,se),Y.uArtboardResolution&&e.uniform2f(Y.uArtboardResolution,1920,1920),Y.uAspectRatio&&e.uniform1f(Y.uAspectRatio,1),Y.uMousePos&&e.uniform2f(Y.uMousePos,C.x,C.y),Y.uIsMask&&e.uniform1i(Y.uIsMask,0),Y.uParentTrackMouse&&e.uniform1f(Y.uParentTrackMouse,0);let Pe=0;Object.keys(F).forEach(fe=>{Y[fe]&&(e.activeTexture(e.TEXTURE0+Pe),e.bindTexture(e.TEXTURE_2D,F[fe].tex),e.uniform1i(Y[fe],Pe),Pe++)}),Object.keys(J||{}).forEach(fe=>{if(!Y[fe])return;let Re=J[fe];Array.isArray(Re)?e.uniform2f(Y[fe],Re[0],Re[1]):e.uniform1f(Y[fe],Re)}),e.drawArrays(e.TRIANGLE_STRIP,0,4)}let C={x:.5,y:.5},H={x:.5,y:.5},$=0,T=null,G=0;function k(){S();let z=Math.min(ho,window.devicePixelRatio||1),O=Math.max(1,Math.round(t.clientWidth*z)),F=Math.max(1,Math.round(t.clientHeight*z));r.width=O,r.height=F;let J=Y=>[Math.max(1,Math.round(O*Y)),Math.max(1,Math.round(F*Y))];T={a:P(O,F),b:P(O,F),pp:[P(...J(.5),!0),P(...J(.5),!0)],trail:P(O,F),blur1:P(...J(1)),blur2:P(...J(1)),blur3:P(...J(1)),blur4:P(...J(1)),bth:P(...J(1)),bd1:P(...J(1)),bd2:P(...J(1)),bs1:P(...J(1)),bs2:P(...J(1)),bloom:P(O,F)},b(p.bg,T.a,{});let Q=T.a,se=T.b;p.shapes.forEach(Y=>{b(Y,se,{uBgTexture:Q});let Pe=Q;Q=se,se=Pe}),T.base=Q,G=0}function N(){if(!T)return;let z=T.pp[G],O=T.pp[1-G];b(p.trailSim,O,{uPingPongTexture:z},{uTime:$,uPreviousMousePos:[H.x,H.y]}),G=1-G,b(p.trail,T.trail,{uTexture:T.base,uPingPongTexture:O}),b(p.blur[0],T.blur1,{uTexture:T.trail}),b(p.blur[1],T.blur2,{uTexture:T.blur1}),b(p.blur[2],T.blur3,{uTexture:T.blur2}),b(p.blur[3],T.blur4,{uTexture:T.blur3});let F=T.blur4;b(p.bloom[0],T.bth,{uTexture:F}),b(p.bloom[1],T.bd1,{uTexture:T.bth}),b(p.bloom[2],T.bd2,{uTexture:T.bd1,uBgTexture:F}),b(p.bloom[3],T.bs1,{uTexture:T.bd2}),b(p.bloom[4],T.bs2,{uTexture:T.bs1,uBgTexture:F}),b(p.bloom[5],T.bloom,{uTexture:T.bs2,uBgTexture:F}),b(p.gmap,null,{uTexture:T.bloom},{uTime:0}),H.x=C.x,H.y=C.y}let A=or,j=_e((z,O)=>{let F=r.getBoundingClientRect();!F.width||!F.height||(C.x=(z-F.left)/F.width,C.y=1-(O-F.top)/F.height,A=0,V())}),B=null,y=0,_=!1;function W(z){if(!_||A>=or){B=null;return}if(B=requestAnimationFrame(W),z-y<1e3/Qt-1)return;let O=y?Math.min(z-y,100):1e3/Qt;y=z,$+=xo*(O/(1e3/Qt)),N(),A++}function V(){U&&_&&!B&&(H.x=C.x,H.y=C.y,y=0,B=requestAnimationFrame(W))}let w=new IntersectionObserver(([z])=>{_=z.isIntersecting,_?V():B&&(cancelAnimationFrame(B),B=null)});w.observe(t);let x=null,d=new ResizeObserver(()=>{clearTimeout(x),x=setTimeout(()=>{U&&(k(),N())},60)});d.observe(t);let U=!1,R=null;function ee(){R=null,s.forEach(l),U=!0,k(),N()}function te(){s.every(z=>e.getProgramParameter(z.p,i.COMPLETION_STATUS_KHR))?ee():R=requestAnimationFrame(te)}return i?R=requestAnimationFrame(te):ee(),function(){R&&cancelAnimationFrame(R),B&&cancelAnimationFrame(B),B=null,clearTimeout(x),w.disconnect(),d.disconnect(),j(),S(),s.forEach(F=>e.deleteProgram(F.p)),e.deleteBuffer(c),e.deleteBuffer(u),e.deleteVertexArray(v);let O=e.getExtension("WEBGL_lose_context");O&&O.loseContext(),r.remove()}}var bo="#BBC0C8",Po="#FFFFFF";var tn='"Suisseintl Book", Arial, sans-serif';var ir=[{r:650,start:-47.2},{r:625,start:-2.2},{r:600,start:147.8},{r:575,start:-32.2},{r:550,start:27.8}],yo=3,Eo=1.325,mt=5,To=.4,sr=20,wo=2;function cr(n){let t=n.querySelectorAll("[data-text-rings]");if(!t.length)return;let r=[],e=gsap.parseEase("power1.inOut"),o=i=>{let a=(i%mt+mt)%mt/mt;return a<.4?1-e(a/.4):a<.6?0:e((a-.6)/.4)};return t.forEach(i=>{let a=(i.getAttribute("data-text")||"").trim();if(!a)return;let s=Array.from(Array(yo).fill(a).join(" ").toUpperCase()),f=window.matchMedia("(prefers-reduced-motion: reduce)").matches,l=document.createElement("canvas");l.setAttribute("aria-hidden","true"),Object.assign(l.style,{display:"block",width:"100%",height:"100%"}),i.appendChild(l);let p=l.getContext("2d"),v=[],c=0,u=new Map,m=2;function P(){p.font=`24px ${tn}`,v=s.map(y=>p.measureText(y).width),c=(3363-v.reduce((y,_)=>y+_,0))/(s.length-1)}let S=null;function b(){u=new Map,p.font=`24px ${tn}`;let B=24,y=24*.35,_=[...new Set(s)].filter(x=>x!==" ").map(x=>({ch:x,w:p.measureText(x).width})),W=Math.ceil((B+y+m*2)*C),V=0;_.forEach(x=>{x.sx=V,x.sw=Math.ceil((x.w+m*2)*C),V+=x.sw+2}),S=document.createElement("canvas"),S.width=Math.max(1,V),S.height=Math.max(1,W);let w=S.getContext("2d");w.font=`${24*C}px ${tn}`,w.fillStyle=Po,w.textBaseline="alphabetic",_.forEach(x=>{w.fillText(x.ch,x.sx+m*C,(m+B)*C),u.set(x.ch,{sx:x.sx,sw:x.sw,x:-x.w/2-m,y:-B-m,w:x.sw/C,h:W/C})})}let C=1;function H(){let B=Math.min(wo,window.devicePixelRatio||1),y=i.clientWidth;l.width=Math.max(1,Math.round(y*B)),l.height=Math.max(1,Math.round(i.clientHeight*B)),C=l.width/1920}let $=0;function T(){p.setTransform(1,0,0,1,0,0),p.fillStyle=bo,p.fillRect(0,0,l.width,l.height);let B=f?0:e($%sr/sr)*Math.PI*2;ir.forEach((y,_)=>{let W=ir.length-1-_,V=f?0:o($-mt+W*To),w=c+V*Eo*24,x=2*Math.PI*y.r,d=y.start*Math.PI/180+B,U=0;for(let R=0;R<s.length;R++){let ee=v[R];if(U+ee>x)break;let te=u.get(s[R]);if(te){let z=d+(U+ee/2)/y.r,O=Math.cos(z),F=Math.sin(z);p.setTransform(-F*C,O*C,-O*C,-F*C,(960+y.r*O)*C,(960+y.r*F)*C),p.drawImage(S,te.sx,0,te.sw,S.height,te.x,te.y,te.w,te.h)}U+=ee+w}})}let G=(B,y)=>{$+=y/1e3,T()},k=!1,N=()=>{!k&&!f&&(k=!0,gsap.ticker.add(G))},A=()=>{k&&(k=!1,gsap.ticker.remove(G))},D=new ResizeObserver(()=>{H(),b(),T()});D.observe(i),H(),P(),b(),T(),document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>{P(),b(),T()});let j=ScrollTrigger.create({trigger:i,start:"top bottom",end:"bottom top",onToggle:B=>B.isActive?N():A()});j.isActive&&N(),r.push(()=>{A(),j.kill(),D.disconnect(),l.remove()})}),()=>r.forEach(i=>i())}var Ze={radius:4,ease:.12,followEase:.2,ragged:.6,maxSide:.85},lr=n=>{let t=Math.sin(n*127.1+311.7)*43758.5453;return t-Math.floor(t)},So=n=>{let t=Math.floor(n),r=n-t,e=r*r*(3-2*r);return lr(t)*(1-e)+lr(t+1)*e};function ur(n){let t=n.querySelector("[data-type-field]");if(!t||!window.matchMedia("(min-width: 992px) and (hover: hover) and (pointer: fine)").matches)return;let r=t.getAttribute("data-text");if(!r||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let e=t.parentElement,o=[],i=null,a=0,s=18,f=0,l=0,p=0,v=-1e5,c=-1e5,u=!1,m=!1;function P(){i&&i.revert(),t.textContent="";let A=getComputedStyle(t);a=parseFloat(A.paddingTop),s=parseFloat(A.lineHeight),f=t.offsetHeight;let D=Math.max(1,Math.floor((f-a-parseFloat(A.paddingBottom))/s)),j=document.createDocumentFragment();for(let B=0;B<D;B++){let y=document.createElement("div");y.className="type-field__row",y.textContent=r,j.appendChild(y)}t.appendChild(j),t.setAttribute("aria-hidden","true"),i=SplitText.create(t.children,{type:"chars",charsClass:"type-field__char",aria:"hidden",autoSplit:!0,onSplit(){o=[...t.children].map((B,y)=>({chars:B.querySelectorAll(".type-field__char"),cur:o[y]?o[y].cur:0,drawn:0}))}})}function S(A){let D=Math.max(0,Math.min(A.chars.length,Math.round(A.cur)));if(D===A.drawn)return;let j=Math.min(D,A.drawn),B=Math.max(D,A.drawn);for(let y=j;y<B;y++)A.chars[y].style.visibility=y<D?"visible":"hidden";A.drawn=D}function b(A,D){if(!o.length)return;let j=Math.min(D,50)/16.667,B=x=>1-Math.pow(1-x,j),y=ve.scroll,_=Math.min(Math.max(l-y,0),p-y-f);c+=(v-_-a-c)*B(Ze.followEase);let W=Math.floor(c/s),V=y*.004,w=u&&v>=l-y&&v<=p-y;for(let x=0;x<o.length;x++){let d=o[x],U=d.chars.length,R=Math.abs(x-W),ee=0;if(w){if(R===0)ee=U;else if(R<=Ze.radius){let te=1-R/(Ze.radius+1);ee=1+Math.min(Ze.maxSide,te*(1-Ze.ragged/2+Ze.ragged*So(x*1.3+V)))*(U-1)}}d.cur+=(ee-d.cur)*B(Ze.ease),S(d)}}function C(){m||(gsap.ticker.add(b),m=!0)}function H(){m&&(gsap.ticker.remove(b),m=!1)}let $=_e((A,D)=>{c<-1e4&&(c=D),v=D,u=!0}),T=()=>{u=!1};document.documentElement.addEventListener("mouseleave",T),P();let G=ScrollTrigger.create({trigger:e,start:"top bottom",end:"bottom top",onRefresh(A){l=A.start+window.innerHeight,p=A.end},onToggle(A){A.isActive?C():H()}});G.isActive&&C();let k,N=()=>{clearTimeout(k),k=setTimeout(()=>{Math.floor((t.offsetHeight-a-parseFloat(getComputedStyle(t).paddingBottom))/s)!==o.length&&(P(),ScrollTrigger.refresh())},150)};return window.addEventListener("resize",N),function(){H(),clearTimeout(k),$(),document.documentElement.removeEventListener("mouseleave",T),window.removeEventListener("resize",N),G.kill(),i&&i.revert(),t.textContent="",t.removeAttribute("aria-hidden")}}var vr={duration:.5,ease:"power3"};function dr(n){let t=n.querySelectorAll("[data-cursor-label]");if(!t.length||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let r=[];if(t.forEach(e=>{let o=e.querySelector("[data-cursor-label-item]");if(!o)return;let i=gsap.quickTo(o,"x",vr),a=gsap.quickTo(o,"y",vr),s=0,f=0,l=!1,p=new ResizeObserver(()=>{s=o.offsetWidth,f=o.offsetHeight});p.observe(o),s=o.offsetWidth,f=o.offsetHeight;let c=_e((m,P)=>{let S=e.getBoundingClientRect();if(!(m>=S.left&&m<=S.right&&P>=S.top&&P<=S.bottom)){l&&(l=!1,e.dispatchEvent(new CustomEvent("cursorlabel:leave")));return}let C=gsap.utils.clamp(0,Math.max(0,S.width-s),m-S.left-s/2),H=gsap.utils.clamp(0,Math.max(0,S.height-f),P-S.top-f/2);if(!l){l=!0,i(C,C),a(H,H),e.dispatchEvent(new CustomEvent("cursorlabel:enter"));return}i(C),a(H)}),u=()=>{l&&(l=!1,e.dispatchEvent(new CustomEvent("cursorlabel:leave")))};document.documentElement.addEventListener("mouseleave",u),r.push(()=>{c(),document.documentElement.removeEventListener("mouseleave",u),p.disconnect(),gsap.killTweensOf(o),gsap.set(o,{clearProps:"transform"})})}),!!r.length)return()=>r.forEach(e=>e())}var Ao=["#555555","#727272","#838383","#B1B1B1","#D3D3D3","#E5E5E5"],Co=["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","0","1","2","3","4","5","6","7","8","9","<",">","%","&","@","!","#","$","^","*","(",")","-","_","+","=","{","}","[","]","|","\\",":",";",'"',"?","/","~","`"],Mo="#FFFFFF";var fr="power3.out";function pr(n){let t=n.querySelectorAll("[data-scramble-hover] [data-split]");if(!t.length||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let r=[];return t.forEach(e=>{let o=[],i=[],a=[];function s(){if(i.length&&i[0].isConnected)return;let v=e.querySelectorAll(":scope > div > div");o=(v.length?[...v]:[e]).map(u=>SplitText.create(u,{type:"chars",aria:"none"})),i=o.flatMap(u=>u.chars),a=v.length?[...e.children].map(u=>({el:u,overflow:u.style.overflow})):[],i.forEach(u=>{u.dataset.orig=u.textContent})}function f(v){v.textContent=v.dataset.orig,v.style.border=""}let l=()=>{s(),a.forEach(c=>{c.el.style.overflow="visible"});let v=(i.length-1)/2;i.forEach((c,u)=>{gsap.to(c,{color:Mo,ease:fr,duration:.3,delay:Math.abs(u-v)*.03,overwrite:"auto",onStart:()=>{let m=gsap.utils.random(["0","1"]),P=gsap.utils.random(["0","1","2"]);m==1&&(c.textContent=gsap.utils.random(Co)),P==1&&(c.style.border=`1px solid ${gsap.utils.random(Ao)}`)}})})},p=()=>{if(!i.length)return;let v=getComputedStyle(e).color,c=(i.length-1)/2;a.forEach(u=>{u.el.style.overflow=u.overflow}),i.forEach((u,m)=>{gsap.to(u,{color:v,ease:fr,duration:.3,delay:Math.abs(m-c)*.03,overwrite:"auto",onStart:()=>f(u)})})};e.addEventListener("mouseenter",l),e.addEventListener("mouseleave",p),r.push(()=>{e.removeEventListener("mouseenter",l),e.removeEventListener("mouseleave",p),gsap.killTweensOf(i),o.forEach(v=>v.revert()),o=[],i=[],a=[]})}),()=>r.forEach(e=>e())}var mr="http://www.w3.org/2000/svg";var Ro=[[1,0],[0,1],[2,1],[0,2],[2,2],[1,3]],gr=[[0,[4,4,4]],[0,[6,6,6]],[0,[4,4,5]],[0,[6,6,7]],[1,[3,4,4]],[1,[5,5,5]],[1,[7,7,7]],[1,[5,5,6]],[2,[3,4,4]],[2,[5,5,5]],[2,[7,7,7]],[2,[5,5,6]],[3,[3,4,4]],[3,[5,5,5]],[3,[7,7,7]],[3,[5,5,6]]],Fo=[{4:[30,480]},{5:[0,500],6:[60,460],7:[20,520]}],zo=.5,hr=new WeakMap;function xr(n){let t=Array.from(n.querySelectorAll("[data-info-logo]"));if(!t.length)return function(){};let r=t.map(function(e){let o=document.createElementNS(mr,"svg");o.setAttribute("aria-hidden","true"),o.setAttribute("fill","currentColor"),o.style.cssText="display:block;position:absolute;left:0;top:-100lvh;width:100%;height:calc(100% + 100lvh);overflow:hidden;pointer-events:none";let i=document.createElementNS(mr,"path");o.appendChild(i),e.insertBefore(o,e.firstChild);let a={svg:o,m:gr.map(function([s,f]){return{x:f[0]*170,y:s*170}}),o:Ro.map(function([s,f]){return{x:s*170,y:f*170}}),lift:{v:0},liftPx:0,size:{w:0,top:0},dirty:!0};return a.measure=function(){let s=e.getBoundingClientRect(),f=o.getBoundingClientRect();a.size.w=s.width,a.size.top=s.top-f.top,a.dirty=!0},a.draw=function(){let s=a.size.w/1360,f=(170*s).toFixed(2),l=a.lift.v*a.liftPx,p="",v=function(c,u){p+="M"+(c.x*s).toFixed(2)+" "+(a.size.top+c.y*s-u).toFixed(2)+"h"+f+"v"+f+"h-"+f+"Z"};a.m.forEach(function(c){v(c,0)}),a.o.forEach(function(c){v(c,l)}),i.setAttribute("d",p)},a.render=function(){a.dirty&&(a.dirty=!1,a.draw())},a.observer=new ResizeObserver(a.measure),a.observer.observe(e),gsap.ticker.add(a.render),hr.set(e,a),a});return function(){r.forEach(function(e){e.observer.disconnect(),gsap.ticker.remove(e.render),e.svg.remove()})}}function br(n){let t=Array.from(n.querySelectorAll("[data-info-logo]"));if(!t.length)return function(){};let r=gsap.matchMedia();return r.add("(min-width: 1280px)",function(){t.filter(function(e){return e.getClientRects().length}).forEach(Lo)}),function(){r.revert()}}function Lo(n){let t=n.parentElement,r=hr.get(n);if(!r)return;let e=Array.from(n.querySelectorAll("[data-info-logo-layer]")),o=function(){r.dirty=!0};function i(){return n.offsetWidth/1360}function a(){let u=document.querySelector("[data-menu-status]"),m=u?u.getBoundingClientRect().bottom:0;return Math.max(window.innerHeight-t.offsetHeight,m)}function s(){let u=n.getBoundingClientRect(),m=t.getBoundingClientRect();return Math.ceil(a()+(u.bottom-m.top))}let f=gsap.timeline({paused:!0,onUpdate:o});Fo.forEach(function(u,m){gr.forEach(function([,P],S){if(P[m]===P[m+1])return;let[b,C]=u[P[m+1]];f.fromTo(r.m[S],{x:P[m]*170},{x:P[m+1]*170,duration:C,ease:"sine.inOut",immediateRender:!1},b)})});let l=gsap.timeline({paused:!0}),p=f.duration();e.forEach(function(u,m){l.set(u,{visibility:"visible"},p+(1+1*m)*170)}),l.to({},{duration:e.length?340:0},Math.max(l.duration(),p));let v=function(){return Math.max(l.duration(),p)},c=ScrollTrigger.create({trigger:t,start:function(){return"clamp(top "+a()+"px)"},end:function(){return"+="+(s()+v()*i())},pin:!0,onRefresh:function(){r.measure(),r.liftPx=s()}});gsap.fromTo(r.lift,{v:0},{v:1,ease:"none",immediateRender:!1,onUpdate:o,scrollTrigger:{trigger:t,start:function(){return c.start},end:function(){return c.start+s()},scrub:!0}}),ScrollTrigger.create({animation:f,trigger:t,start:function(){return c.start+s()},end:function(){return c.start+s()+p*i()},scrub:zo}),e.length&&ScrollTrigger.create({animation:l,trigger:t,start:function(){return c.start+s()},end:function(){return c.start+s()+l.duration()*i()},scrub:!0})}function nn(n,t){let r=null;ie(Cn(n)),ie(Xn(n)),ie(pr(n)),ie(Gn(n)),ie(In(n)),ie(xr(n)),ie(Mn(n));let e=document.querySelector("[data-load-wrap]");return e&&(r=t&&!sessionStorage.getItem("visited")?Rn(n):null,r?ie(function(){r.kill()}):(gsap.set(e,{display:"none"}),gsap.set("[data-load-reset]",{autoAlpha:1}))),ie(Ln(n)),ie(Dn(n)),ie(Pt(n)),bt(n),ie(kn(n)),r}function Rt(n){if(ie(Wn(n)),ie(br(n)),ie(On(n)),n.querySelector("[data-flip-element]")){let t=gsap.matchMedia();t.add("(min-width: 992px)",()=>Un(n)),ie(()=>t.revert())}ie(at(n.querySelector("[data-type-field]"),()=>ur(n))),ie(dr(n)),ie(at(n.querySelector("[data-pulse-dots]"),()=>$n(n))),ie(ar(n)),ie(cr(n)),ScrollTrigger.sort()}var Do={lines:{duration:.8,stagger:.08},words:{duration:.6,stagger:.06},chars:{duration:.4,stagger:.01}};function Ft(n){var t=[];return n.querySelectorAll("[data-split]").forEach(function(r){var e=r.dataset.splitReveal||"lines",o=e==="lines"?"lines":e==="words"?"lines, words":"lines, words, chars";t.push(SplitText.create(r,{type:o,mask:"lines",autoSplit:!0,reduceWhiteSpace:!1,aria:e==="lines"?"none":"auto",deepSlice:!1,onSplit:function(i){gsap.set(r,{autoAlpha:1});var a=Do[e],s={yPercent:110,duration:a.duration,stagger:a.stagger,ease:"expo.out"};return r._splitInVP===void 0&&(r._splitInVP=ScrollTrigger.isInViewport(r)),r._splitInVP?s.delay=.5:s.scrollTrigger={trigger:r,start:"clamp(top 75%)",once:!0},gsap.from(i[e],s)}}))}),function(){t.forEach(function(r){r.revert()})}}var wr=Ir(Pr());var yr=window.matchMedia("(prefers-reduced-motion: reduce)"),an=.9;function Er(n){let t=document.querySelector("[data-transition-wrap]"),r=t&&t.querySelector("[data-transition-dark]"),e=gsap.timeline({onComplete:()=>{n.remove(),t&&gsap.set(t,{clearProps:"zIndex"})}});if(yr.matches||!r)return e.set(n,{autoAlpha:0});e.set(t,{zIndex:2}),e.fromTo(r,{autoAlpha:0},{autoAlpha:xt,duration:an,ease:Le},0);let o=gsap.getProperty(n,"y");return e.fromTo(n,{y:o},{y:o-window.innerHeight*.25,duration:an,ease:Le},0),e.set(r,{autoAlpha:0}),e}function sn(n,t,r="100vh"){let e=gsap.timeline();return yr.matches?e.set(n,{autoAlpha:1}):(e.set(n,{zIndex:3},0),e.fromTo(n,{y:r},{y:"0vh",duration:an,ease:Le},0)),e.add("pageReady"),e.call(function(){gsap.set(n,{clearProps:"zIndex"}),t(n)},null,"pageReady"),new Promise(o=>{e.call(o,null,"pageReady")})}function cn(n,t,r){let e=document.querySelector("[data-transition-wrap]"),o=e&&e.querySelector("[data-transition-dark]");e&&gsap.set(e,{zIndex:2}),gsap.set(n,{position:"relative"});let i=sn(n,t,r);return document.documentElement.classList.add("is--entered"),i.then(function(){o&&gsap.set(o,{autoAlpha:0}),e&&gsap.set(e,{clearProps:"zIndex"})})}var Je=null,ln=!1;function un(n){gsap.set(n,{clearProps:"position,top,left,right,transform"}),window.scrollTo(0,0),ve.scrollTo(0,{immediate:!0,force:!0}),ve.resize()}function ko(n){let t=n.querySelector("h1")||n;t.hasAttribute("tabindex")||t.setAttribute("tabindex","-1"),t.focus({preventScroll:!0})}var Tr={sync:!0,beforeLeave(n){ln=qt({keepCurtain:!0}),ve.stop(),Je||(Je=Bt()),ScrollTrigger.getAll().forEach(function(t){t.kill(!1)}),gsap.set(n.current.container,{y:-window.scrollY}),window.scrollTo(0,0),ve.scrollTo(0,{immediate:!0,force:!0})},beforeEnter(n){Je||(Je=Bt()),gsap.set(n.next.container,{position:"fixed",top:0,left:0,right:0}),gn(),nn(n.next.container,!1)},leave(n){return Er(n.current.container,n.next.container)},enter(n){return ln&&(fn(),ln=!1),ie(Ft(n.next.container)),sn(n.next.container,un)},afterLeave(){Je&&(Je(),Je=null)},afterEnter(n){hn(n),Rt(n.next.container),ve.start(),ScrollTrigger.refresh(),ko(n.next.container)}};document.addEventListener("DOMContentLoaded",function(){barba.use(wr.default),barba.init({preventRunning:!0,timeout:7e3,prevent:function({el:n}){if(!n||!n.href)return!1;let t=new URL(n.href,location.href);return!!t.hash&&t.pathname===location.pathname},transitions:[{name:"default",...Tr,once(n){let t=document.querySelector("[data-menu-status]");pn(),mn(),t&&(bt(t),Pt(t)),document.querySelector("[data-load-wrap]")||sessionStorage.setItem("visited","1");let r=n.next.container,e=nn(r,!0);e?(e.pause(0),requestAnimationFrame(function(){requestAnimationFrame(function(){gsap.ticker.lagSmoothing(50,17),e.play()})}),e.call(function(){let o=document.querySelector("[data-load-bg]");ie(Ft(r)),cn(r,function(i){un(i),Rt(i),ScrollTrigger.refresh(),gsap.delayedCall(0,function(){gsap.ticker.lagSmoothing(0),ve.start()})},o?o.offsetHeight:void 0)},null,"hideContent")):(ve.stop(),requestAnimationFrame(function(){requestAnimationFrame(function(){gsap.ticker.lagSmoothing(50,17),ie(Ft(r)),cn(r,function(o){un(o),Rt(o),ScrollTrigger.refresh(),gsap.delayedCall(0,function(){gsap.ticker.lagSmoothing(0),ve.start()})})})}))}},{name:"self",...Tr}]}),window.addEventListener("pageshow",function(n){n.persisted&&ScrollTrigger.refresh()})});})();
