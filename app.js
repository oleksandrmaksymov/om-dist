(()=>{var Rr=Object.create;var vn=Object.defineProperty;var Fr=Object.getOwnPropertyDescriptor;var zr=Object.getOwnPropertyNames;var Lr=Object.getPrototypeOf,Dr=Object.prototype.hasOwnProperty;var Ur=(n,t)=>()=>(t||n((t={exports:{}}).exports,t),t.exports);var kr=(n,t,r,e)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of zr(t))!Dr.call(n,o)&&o!==r&&vn(n,o,{get:()=>t[o],enumerable:!(e=Fr(t,o))||e.enumerable});return n};var Ir=(n,t,r)=>(r=n!=null?Rr(Lr(n)):{},kr(t||!n||!n.__esModule?vn(r,"default",{value:n,enumerable:!0}):r,n));var Pr=Ur((rn,on)=>{(function(n,t){typeof rn=="object"&&typeof on!="undefined"?on.exports=t():typeof define=="function"&&define.amd?define(t):(n||self).barbaPrefetch=t()})(rn,function(){var n=window.requestIdleCallback||function(t){var r=Date.now();return setTimeout(function(){t({didTimeout:!1,timeRemaining:function(){return Math.max(0,50-(Date.now()-r))}})},1)};return new((function(){function t(){this.name="@barba/prefetch",this.version="2.2.0",this.barba=void 0,this.logger=void 0,this.observer=void 0,this.root=void 0,this.timeout=void 0,this.limit=void 0,this.toPrefetch=new Set}var r=t.prototype;return r.install=function(e,o){var i=o===void 0?{}:o,a=i.root,s=a===void 0?document.body:a,l=i.timeout,d=l===void 0?2e3:l,f=i.limit,b=f===void 0?0:f;this.logger=new e.Logger(this.name),this.logger.info(this.version),this.barba=e,this.root=s,this.timeout=d,this.limit=b},r.init=function(){var e=this;this.barba.prefetchIgnore?this.logger.warn("barba.prefetchIgnore is enabled"):this.barba.cacheIgnore?this.logger.warn("barba.cacheIgnore is enabled"):(this.observer=new IntersectionObserver(function(o){o.forEach(function(i){if(i.isIntersecting){var a=i.target,s=e.barba.url.getAbsoluteHref(e.barba.dom.getHref(a));e.toPrefetch.has(s)&&(e.observer.unobserve(a),e.barba.cache.has(s)?e.barba.cache.update(s,{action:"prefetch"}):e.barba.cache.set(s,e.barba.request(s,e.barba.timeout,e.barba.onRequestError.bind(e.barba,"barba"),e.barba.cache,e.barba.headers).catch(function(l){e.logger.error(l)}),"prefetch","pending"))}})}),this.observe(),this.barba.hooks.after(this.observe,this))},r.observe=function(){var e=this;n(function(){var o=Array.from(e.root.querySelectorAll("a"));e.limit>0&&(o=o.slice(0,e.limit)),o.forEach(function(i){var a=i,s=e.barba.dom.getHref(a);e.barba.cache.has(s)||e.barba.prevent.checkHref(s)||e.barba.prevent.checkLink(a,{},s)||(e.observer.observe(i),e.toPrefetch.add(s))})},{timeout:this.timeout})},t})())})});gsap.registerPlugin(ScrollTrigger,Flip,SplitText,CustomEase);CustomEase.create("loader","0.65, 0.01, 0.05, 0.99");CustomEase.create("osmo","0.625, 0.05, 0, 1");ScrollTrigger.config({ignoreMobileResize:!0});var ve=new Lenis({lerp:.08,wheelMultiplier:1});ve.on("scroll",ScrollTrigger.update);gsap.ticker.add(n=>{ve.raf(n*1e3)});gsap.ticker.lagSmoothing(0);var _t=[],Ot=!1;function Vt(){return Ot}function ie(n){typeof n=="function"&&_t.push(n)}function Bt(){let n=_t,t=ScrollTrigger.getAll();return _t=[],Ot=!0,function(){n.forEach(function(e){try{e()}catch(o){console.error(o)}}),t.forEach(function(e){e.kill()}),window._flipProgress=0,Ot=!1}}var Hr="0.7, 0.05, 0.13, 1";CustomEase.create("parallax",Hr);var Le="parallax",xt=.8;var _r="polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",dn="polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",Xe=null,qt=function(){return!1};function fn(){Xe&&gsap.timeline().to(Xe,{clipPath:dn,duration:.9,ease:Le,overwrite:!0},0).fromTo(Xe,{filter:"brightness(1)"},{filter:"brightness("+(1-xt)+")",duration:.9,ease:Le},0).set(Xe,{clearProps:"filter"})}function pn(){let n=document.querySelector("[data-menu-button]"),t=document.querySelector("[data-menu-status]");if(!n||!t)return;Xe=t.querySelector(".nav-bg"),n.setAttribute("aria-expanded","false"),n.setAttribute("aria-controls","mobile-navigation"),t.setAttribute("id","mobile-navigation"),t.setAttribute("role","navigation"),t.setAttribute("aria-label","Main navigation");function r(o){t.dataset.menuStatus=o?"open":"closed",n.setAttribute("aria-expanded",o),o?(ve.stop(),document.body.style.overflow="hidden"):(ve.start(),document.body.style.overflow="")}function e(o){Xe&&gsap.to(Xe,{clipPath:o?_r:dn,duration:.9,ease:Le,overwrite:!0})}n.addEventListener("click",function(){let o=t.dataset.menuStatus!=="open";r(o),e(o)}),qt=function(o){return t.dataset.menuStatus!=="open"?!1:(r(!1),o&&o.keepCurtain||e(!1),!0)}}function mn(){window.matchMedia("(hover: hover)").matches&&(document.addEventListener("mouseenter",function(n){var t=n.target.closest&&n.target.closest(".heading-link");t&&(t.style.animation="none",t.offsetHeight,t.style.animation="heading-swipe-out 0.8s cubic-bezier(0.525, 0, 0, 1)")},!0),document.addEventListener("mouseleave",function(n){var t=n.target.closest&&n.target.closest(".heading-link");t&&(t.style.animation="none",t.offsetHeight,t.style.animation="heading-swipe-in 0.8s cubic-bezier(0.525, 0, 0, 1)")},!0))}function gn(){let n=function(r){return r.replace(/\/$/,"")||"/"},t=n(location.pathname);document.querySelectorAll("[data-menu-status] a[href]").forEach(function(r){let e=new URL(r.href,location.href),o=e.origin===location.origin&&n(e.pathname)===t&&!e.hash;r.classList.toggle("w--current",o),o?r.setAttribute("aria-current","page"):r.removeAttribute("aria-current")})}function hn(n){let r=new DOMParser().parseFromString(n.next.html,"text/html").documentElement.getAttribute("data-wf-page");if(r&&document.documentElement.setAttribute("data-wf-page",r),window.Webflow){window.Webflow.destroy(),window.Webflow.ready();let e=window.Webflow.require("ix2");e&&e.init()}}function bt(n){let t=n.querySelectorAll(".copy-email-button");if(!t.length)return;let r=o=>{let i=o.getAttribute("data-copy-email")||o.querySelector("[data-copy-email-element]").textContent.trim();if(!i)return;let a=()=>{window.location.href="mailto:"+i};if(!navigator.clipboard||!navigator.clipboard.writeText){a();return}navigator.clipboard.writeText(i).then(()=>{o.setAttribute("data-copy-button","copied"),o.setAttribute("aria-label","Email copied to clipboard!")},a)},e=o=>{(o.type==="click"||o.type==="keydown"&&(o.key==="Enter"||o.key===" "))&&(o.preventDefault(),r(o.currentTarget))};t.forEach(o=>{o.addEventListener("click",e),o.addEventListener("keydown",e),o.addEventListener("mouseleave",()=>{o.removeAttribute("data-copy-button"),o.blur(),o.setAttribute("aria-label","Copy email to clipboard")}),o.addEventListener("blur",()=>{o.removeAttribute("data-copy-button"),o.setAttribute("aria-label","Copy email to clipboard")})})}function Pt(n){let t=n.querySelector("[data-clock]");if(!t)return;function r(){let o=new Date,i=o.toLocaleTimeString("en-GB",{timeZone:"Europe/Kyiv",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1}),s=o.toLocaleString("en-GB",{timeZone:"Europe/Kyiv",timeZoneName:"short"}).split(" ").pop();t.textContent=i+" "+s}r();let e=setInterval(r,1e3);return function(){clearInterval(e)}}function at(n,t,r="100% 0px"){if(!n)return;let e=!1,o=null,i=new IntersectionObserver(a=>{e||!a.some(s=>s.isIntersecting)||(e=!0,i.disconnect(),o=t())},{rootMargin:r});return i.observe(n),()=>{i.disconnect(),typeof o=="function"&&o()}}var $e={x:0,y:0,known:!1};window.addEventListener("pointermove",n=>{$e.x=n.clientX,$e.y=n.clientY,$e.known=!0},{passive:!0});function yt(){return $e}function _e(n){let t=e=>n(e.clientX,e.clientY),r=()=>{$e.known&&n($e.x,$e.y)};return window.addEventListener("pointermove",t,{passive:!0}),window.addEventListener("scroll",r,{passive:!0}),function(){window.removeEventListener("pointermove",t),window.removeEventListener("scroll",r)}}var je=new Map,xn=new WeakMap,Gt=new Map;function bn(n,t,r){var e=512,o=Math.min(e/t.w,e/t.h)*.9;n.save(),n.translate((e-t.w*o)/2,(e-t.h*o)/2),n.scale(o,o),n.fillStyle="white";for(var i=0;i<t.shapes.length;i++){var a=t.shapes[i];a.t==="path"?n.fill(new Path2D(a.d)):a.t==="rect"?n.fillRect(a.x,a.y,a.w,a.h):(n.beginPath(),n.arc(a.cx,a.cy,a.r,0,Math.PI*2),n.fill())}n.restore();for(var s=n.getImageData(0,0,e,e).data,l=new Uint32Array(e*e),d=0,f=0;f<e*e;f++)s[f*4+3]>30&&(l[d++]=f);if(!d)return new Float32Array(0);for(var b=new Float32Array(r*4),c=0;c<r;c++){var u=l[Math.floor(Math.random()*d)],h=u%e,S=(u-h)/e,P=s[u*4+3]/255,m=c*4;b[m]=(h-e/2)*1.2+(Math.random()-.5)*1.65,b[m+1]=-(S-e/2)*1.2+(Math.random()-.5)*1.65,b[m+2]=(Math.random()-.5)*37*P,b[m+3]=P}return b}function Pn(n){for(var t=Math.PI*2,r=n.length/4,e=new Float32Array(r*4),o=new Float32Array(r*4),i=0;i<r;i++){var a=i*4;e[a]=n[a],e[a+1]=n[a+1]+40,e[a+2]=n[a+2],o[a]=n[a],o[a+1]=n[a+1],o[a+2]=n[a+2],o[a+3]=i*.01%t}return{init:e,tgt:o}}function Wt(n,t){for(var r=Math.PI*2,e=n*n,o=new Float32Array(e*4),i=new Float32Array(e*4),a=new Float32Array(t*2),s=0;s<e;s++){var l=s*1.37,d=s*4;o[d]=l%r,o[d+1]=l*.7%r,o[d+2]=l*2.3%r,o[d+3]=l*1.5%r,i[d]=l*1.1%r,i[d+1]=(s*2654435761&65535)/65535,i[d+2]=(s*48271&65535)/65535,i[d+3]=(s*16807&65535)/65535,s<t&&(a[s*2]=(s%n+.5)/n,a[s*2+1]=(Math.floor(s/n)+.5)/n)}return{p1:o,p2:i,ref:a}}var Or="var R="+bn+",P="+Pn+",S="+Wt+';self.onmessage=function(e){var m=e.data,o={id:m.id},t=[];try{if(m.geo){o.pts=R(new OffscreenCanvas(512,512).getContext("2d"),m.geo,m.count);t.push(o.pts.buffer);if(o.pts.length){var q=P(o.pts);o.init=q.init;o.tgt=q.tgt;t.push(q.init.buffer,q.tgt.buffer);}}if(m.W){var s=S(m.W,m.count);o.p1=s.p1;o.p2=s.p2;o.ref=s.ref;t.push(s.p1.buffer,s.p2.buffer,s.ref.buffer);}}catch(x){o.error=String(x);t=[];}self.postMessage(o,t);};',Oe=null,ft=new Map,Vr=1;function yn(n){if(Oe===null)try{if(typeof Worker=="undefined"||typeof OffscreenCanvas=="undefined")throw new Error("no worker");Oe=new Worker(URL.createObjectURL(new Blob([Or],{type:"text/javascript"}))),Oe.onmessage=function(t){var r=ft.get(t.data.id);r&&(ft.delete(t.data.id),t.data.error?r.reject(new Error(t.data.error)):r.resolve(t.data))},Oe.onerror=function(t){t&&t.preventDefault&&t.preventDefault(),Oe=!1,ft.forEach(function(r){r.reject(new Error("worker error"))}),ft.clear()}}catch(t){Oe=!1}return Oe?new Promise(function(t,r){var e=Vr++;ft.set(e,{resolve:t,reject:r}),n.id=e,Oe.postMessage(n)}):Promise.reject(new Error("no worker"))}function Br(n){var t=new DOMParser().parseFromString(n,"image/svg+xml"),r=t.querySelector("svg");if(!r)return null;var e=parseFloat(r.getAttribute("width")||512),o=parseFloat(r.getAttribute("height")||512),i=r.getAttribute("viewBox");if(i){var a=i.split(/[\s,]+/);e=+a[2],o=+a[3]}var s=[];return t.querySelectorAll("path,rect,circle").forEach(function(l){var d=function(b){return+l.getAttribute(b)||0};if(l.tagName==="path"){var f=l.getAttribute("d");f&&s.push({t:"path",d:f})}else l.tagName==="rect"?s.push({t:"rect",x:d("x"),y:d("y"),w:d("width"),h:d("height")}):l.tagName==="circle"&&s.push({t:"circle",cx:d("cx"),cy:d("cy"),r:d("r")})}),{w:e,h:o,shapes:s}}function qr(n,t){try{var r=document.createElement("canvas");return r.width=r.height=512,bn(r.getContext("2d"),n,t)}catch(e){return console.error(e),new Float32Array(0)}}function Ke(n,t){var r=t+"|"+n,e=je.get(r);if(e)return e;var o=null;try{o=Br(n)}catch(a){console.error(a)}if(!o)return Promise.resolve(new Float32Array(0));var i=yn({geo:o,count:t}).then(function(a){return a.pts.length&&xn.set(a.pts,{init:a.init,tgt:a.tgt}),a.pts},function(){return qr(o,t)}).then(function(a){return!a.length&&je.get(r)===i&&je.delete(r),a});return je.size>=4&&je.delete(je.keys().next().value),je.set(r,i),i}function En(n){var t=Math.ceil(Math.sqrt(n)),r=t+"|"+n,e=Gt.get(r);return e||(e={data:null},e.promise=yn({W:t,count:n}).then(function(o){return{p1:o.p1,p2:o.p2,ref:o.ref}},function(){return Wt(t,n)}).then(function(o){return e.data=o,o}),Gt.set(r,e)),e.promise}function Gr(n,t){var r=Gt.get(n+"|"+t);return r&&r.data?r.data:Wt(n,t)}function Wr(n){return xn.get(n)||Pn(n)}var Tt={};function it(n,t,r){for(var e=Tt[n]||(Tt[n]=[]),o=null;e.length&&!o;){var i=e.pop();i.renderer.getContext().isContextLost()?Tn(i):o=i}o||(o={renderer:new THREE.WebGLRenderer({antialias:!1,alpha:!0,powerPreference:"high-performance"}),mat:null,dustMat:null});var a=o.renderer;return a.setPixelRatio(2),a.setSize(t,r,!1),a.setClearColor(0,1),a.toneMapping=THREE.ACESFilmicToneMapping,a.toneMappingExposure=1.4,a.domElement.style.width="100%",a.domElement.style.height="100%",o}function st(n,t){var r=t.renderer;r.domElement.parentNode&&r.domElement.parentNode.removeChild(r.domElement),r.renderLists.dispose();var e=Tt[n]||(Tt[n]=[]);if(e.length>=1){Tn(t);return}r.setSize(1,1,!1),e.push(t)}function Tn(n){n.sim&&n.sim.dispose(),n.mat&&n.mat.dispose(),n.dustMat&&(n.dustMat.map&&n.dustMat.map.dispose(),n.dustMat.dispose()),n.renderer.dispose(),n.renderer.forceContextLoss()}var Nr=.03,Xr=.95,Yr=.005,$r="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",jr=["precision highp float; precision highp sampler2D;","uniform sampler2D tPos, tVel, tTgt, tP1, tP2;","uniform float time, gravity, wind, friction;","uniform float mouseOn, radius, mouseVelLen; uniform vec3 mousePos; uniform vec2 mouseVel;","varying vec2 vUv;","void main(){","  vec3 p = texture2D(tPos, vUv).xyz; vec3 v = texture2D(tVel, vUv).xyz;","  vec4 T = texture2D(tTgt, vUv); vec4 a = texture2D(tP1, vUv); vec4 b = texture2D(tP2, vUv);","  v.x += sin(time*0.4 + a.x)*0.008 + sin(time*1.1 + a.z)*0.003;","  v.y += cos(time*0.35 + a.y)*0.008 + sin(time*0.9 + a.w)*0.004;","  v.z += sin(time*0.25 + b.x)*0.004;","  v.y -= gravity*0.06;","  v.x += sin(time*0.25 + p.y*0.008)*wind*0.6;","  v.z += cos(time*0.3 + p.x*0.008)*wind*0.3;","  if (mouseOn > 0.5) {","    vec3 m = p - mousePos; float dsq = dot(m, m);","    if (dsq < radius*radius && dsq > 0.25) {","      float md = sqrt(dsq), norm = md/radius, ps = b.y, sens = 0.6 + ps*0.8;","      float pf = pow(max(1.0 - norm, 0.0), 1.5 + ps), sp = 1.0 + min(mouseVelLen*0.12, 1.0), f = pf*sens*1.2*sp, inv = 1.0/md;","      v.x += m.x*inv*f; v.y += m.y*inv*f; v.z += m.z*inv*f*0.2;","      float mp = 0.02 + ps*0.06;","      v.x += mouseVel.x*pf*mp; v.y += mouseVel.y*pf*mp;","      float scc = pf*0.15;","      v.x += (ps - 0.5)*scc; v.y += (b.z - 0.5)*scc;","    }","  }","  vec3 d = vec3(T.x, T.y + 40.0, T.z) - p; float dist2 = length(d);","  float rb = 0.003 + b.z*0.003, db = 1.0 + min(dist2*0.002, 0.5);","  v += d*(rb*db);","  v *= friction*(0.92 + b.w*0.06);","  gl_FragColor = vec4(v, 1.0);","}"].join(`
`),Kr=["precision highp float; precision highp sampler2D;","uniform sampler2D tPos, tVel; varying vec2 vUv;","void main(){ gl_FragColor = vec4(texture2D(tPos, vUv).xyz + texture2D(tVel, vUv).xyz, 1.0); }"].join(`
`),Zr=["precision highp float; precision highp sampler2D;","uniform sampler2D tSrc; varying vec2 vUv;","void main(){ gl_FragColor = texture2D(tSrc, vUv); }"].join(`
`),Jr=["precision highp sampler2D;","attribute float size; attribute vec2 ref;","uniform sampler2D tPos, tVel, tTgt; uniform float uTime;","varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;","void main() {","  vec3 pos = texture2D(tPos, ref).xyz; vec3 vel = texture2D(tVel, ref).xyz; vec4 T = texture2D(tTgt, ref);","  float d2 = length(pos - T.xyz);","  vColor = color; vAlpha = 0.15 + 0.55*(1.0 - min(d2*0.005, 1.0)) + sin(uTime*1.5 + T.w)*0.05;","  vec4 mvPos = modelViewMatrix * vec4(pos,1.0);","  vDist = -mvPos.z;","  vec3 velW = mat3(modelViewMatrix) * vel;","  float spd = length(velW); vSpeed = min(spd*0.6,1.0);","  float baseSize = size*(400.0/-mvPos.z);","  gl_PointSize = baseSize*(1.0+vSpeed*2.5);","  vStretchDir = spd > 0.001 ? normalize(velW.xy) : vec2(0,1);","  gl_Position = projectionMatrix * mvPos;","}"].join(`
`),Qr=["varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;","void main() {","  vec2 c = gl_PointCoord-vec2(0.5);","  float along = dot(c,vStretchDir), perp = length(c-along*vStretchDir);","  float dist = length(vec2(along, perp*(1.0+vSpeed*2.5)));","  if(dist>0.5) discard;","  float glow = exp(-dist*4.0)*0.8, core = smoothstep(0.5,0.0,dist);","  float heat = 1.0+vSpeed*0.6;","  vec3 col = mix(vColor, vColor*1.4*heat, glow+vSpeed*0.3);","  col = mix(vec3(0.02,0.015,0.01), col, exp(-vDist*0.001));","  gl_FragColor = vec4(col, vAlpha*(core+glow*0.5)*mix(1.0,0.7,vSpeed*smoothstep(0.0,0.5,dist)));","}"].join(`
`);function Et(n,t){var r=new THREE.DataTexture(n,t,t,THREE.RGBAFormat,THREE.FloatType);return r.minFilter=r.magFilter=THREE.NearestFilter,r.needsUpdate=!0,r}function ct(n,t){if(n.sim!==void 0)return n.sim;var r=n.renderer;if(!r.capabilities.isWebGL2||!r.extensions.get("EXT_color_buffer_float"))return n.sim=null,null;var e=Math.ceil(Math.sqrt(t)),o=e*e,i=function(){return new THREE.WebGLRenderTarget(e,e,{type:THREE.FloatType,format:THREE.RGBAFormat,minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,depthBuffer:!1,stencilBuffer:!1})},a=[i(),i()],s=[i(),i()],l=0,d=Gr(e,t),f=d.p1,b=d.p2,c=d.ref,u=Et(f,e),h=Et(b,e),S=new Float32Array(o*4),P=Et(S,e),m=new Float32Array(o*4),T=Et(m,e),D=new THREE.Scene,j=new THREE.Camera,E=new THREE.Mesh(new THREE.PlaneGeometry(2,2),null);E.frustumCulled=!1,D.add(E);var G=function(A,X){return new THREE.ShaderMaterial({vertexShader:$r,fragmentShader:A,uniforms:X,depthTest:!1,depthWrite:!1,blending:THREE.NoBlending,toneMapped:!1})},V=G(jr,{tPos:{value:null},tVel:{value:null},tTgt:{value:P},tP1:{value:u},tP2:{value:h},time:{value:0},gravity:{value:Nr},wind:{value:Yr},friction:{value:Xr},mouseOn:{value:0},radius:{value:120},mouseVelLen:{value:0},mousePos:{value:new THREE.Vector3},mouseVel:{value:new THREE.Vector2}}),_=G(Kr,{tPos:{value:null},tVel:{value:null}}),C=G(Zr,{tSrc:{value:null}}),O=new THREE.ShaderMaterial({vertexShader:Jr,fragmentShader:Qr,uniforms:{tPos:{value:null},tVel:{value:null},tTgt:{value:P},uTime:{value:0}},transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0});function N(A,X){E.material=A,r.setRenderTarget(X),r.render(D,j)}function W(){O.uniforms.tPos.value=a[l].texture,O.uniforms.tVel.value=s[l].texture}var I={material:O,refAttribute:function(){return new THREE.BufferAttribute(c,2)},setPoints:function(A,X){var q=Wr(A);m.fill(0),S.fill(0),m.set(q.init.subarray(0,X*4)),S.set(q.tgt.subarray(0,X*4)),T.needsUpdate=!0,P.needsUpdate=!0;var y=r.getRenderTarget();l=0,C.uniforms.tSrc.value=T,N(C,a[0]),r.setRenderTarget(s[0]),r.clear(!0,!1,!1),r.setRenderTarget(y),W()},step:function(A,X){var q=r.getRenderTarget(),y=V.uniforms;y.time.value=A,X?(y.mouseOn.value=1,y.radius.value=X.radius,y.mousePos.value.copy(X.pos),y.mouseVel.value.set(X.vel.x,X.vel.y),y.mouseVelLen.value=X.vel.length()):y.mouseOn.value=0;var x=1-l;y.tPos.value=a[l].texture,y.tVel.value=s[l].texture,N(V,s[x]),_.uniforms.tPos.value=a[l].texture,_.uniforms.tVel.value=s[x].texture,N(_,a[x]),l=x,r.setRenderTarget(q),O.uniforms.uTime.value=A,W()},upload:function(){[u,h,P,T].forEach(function(A){r.initTexture(A)})},compile:function(A){var X=E.material;E.material=[C,V,_][A],r.compile(D,j),E.material=X},dispose:function(){a.concat(s).forEach(function(A){A.dispose()}),[u,h,P,T].forEach(function(A){A.dispose()}),[V,_,C,O].forEach(function(A){A.dispose()}),E.geometry.dispose()}};return n.sim=I,I}var Nt={};function Xt(n){return Nt[n]||(Nt[n]=new Promise(function(t,r){let e=document.createElement("script");e.src=n,e.onload=t,e.onerror=r,document.head.appendChild(e)})),Nt[n]}function wn(n){var t=!window.matchMedia("(hover: hover) and (pointer: fine)").matches,r=new THREE.Scene,e=new THREE.PerspectiveCamera(50,16/9,1,5e3);e.position.set(0,0,700);var o=it("case",1920,1080),i=o.renderer,a=null;n.appendChild(i.domElement),r.add(new THREE.AmbientLight(2760464,1));var s=new THREE.PointLight(16107370,3,1400);s.position.set(300,350,400),r.add(s);var l=new THREE.PointLight(13931578,2.4,1200);l.position.set(-300,-100,300),r.add(l);var d=new THREE.PointLight(5913114,1.2,900);d.position.set(0,200,-300),r.add(d);var f=new THREE.PointLight(16750916,1.3,600);f.position.set(0,-250,200),r.add(f);var b=0,c=0,u=0,h=0,S=!1,P=0,m=0,T=Math.PI*2/6,D=new THREE.Vector2(9999,9999),j=new THREE.Raycaster,E=120,G=new THREE.Vector3(9999,9999,0),V=new THREE.Vector3(9999,9999,0),_=new THREE.Vector3,C=!1,O=0,N=0,W=8e4,I=.03,A=.95,X=.005,q=W,y=null,x,v,U,R,ee,te,z=0,H=!1,F=0,J=[new THREE.Color(13684943),new THREE.Color(13355977),new THREE.Color(14013908),new THREE.Color(13027013),new THREE.Color(14342873),new THREE.Color(12632255),new THREE.Color(12105911),new THREE.Color(13487564)];function Q(){var M=new THREE.BufferGeometry;x=new Float32Array(q*3),v=new Float32Array(q*3),U=new Float32Array(q*3),R=new Float32Array(q*3),ee=new Float32Array(q),te=new Float32Array(q),M.setAttribute("position",new THREE.BufferAttribute(x,3)),M.setAttribute("color",new THREE.BufferAttribute(R,3)),M.setAttribute("size",new THREE.BufferAttribute(ee,1)),M.setAttribute("alpha",new THREE.BufferAttribute(te,1)),M.setAttribute("velocity",new THREE.BufferAttribute(v,3));var B=`attribute float size; attribute float alpha; attribute vec3 velocity;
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
}`;a=ct(o,q),a&&M.setAttribute("ref",a.refAttribute());var ne=a?a.material:o.mat||(o.mat=new THREE.ShaderMaterial({vertexShader:B,fragmentShader:g,transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0}));y=new THREE.Points(M,ne),a&&(y.frustumCulled=!1),r.add(y)}function se(M,B){return Ke(M,B)}function $(M){z=M.length/4;for(var B=0;B<z;B++){var g=B*3,ne=B*4,re=M[ne],be=M[ne+1],w=M[ne+2],k=M[ne+3];x[g]=re,x[g+1]=be+40,x[g+2]=w,v[g]=v[g+1]=v[g+2]=0,U[g]=re,U[g+1]=be,U[g+2]=w;var p=J[Math.floor(Math.random()*J.length)],Y=.7+Math.random()*.4;R[g]=p.r*Y,R[g+1]=p.g*Y,R[g+2]=p.b*Y,ee[B]=1.8+Math.random()*3.8,te[B]=.3+(k||.7)*.75}a&&a.setPoints(M,z),y.geometry.setDrawRange(0,z),["position","color","size","alpha"].forEach(function(oe){y.geometry.attributes[oe].needsUpdate=!0}),H=!0}function Pe(M){return se(M,Math.min(q,W)).then(function(B){B.length&&y&&$(B)})}function fe(M){if(!(!H||!z)){if(F+=M,a){a.step(F,C?{pos:G,vel:_,radius:E}:null);return}for(var B=0;B<z;B++){var g=B*3,ne=B*1.37;if(v[g]+=Math.sin(F*.4+ne)*.008+Math.sin(F*1.1+ne*2.3)*.003,v[g+1]+=Math.cos(F*.35+ne*.7)*.008+Math.sin(F*.9+ne*1.5)*.004,v[g+2]+=Math.sin(F*.25+ne*1.1)*.004,v[g+1]-=I*.06,v[g]+=Math.sin(F*.25+x[g+1]*.008)*X*.6,v[g+2]+=Math.cos(F*.3+x[g]*.008)*X*.3,C){var re=x[g]-G.x,be=x[g+1]-G.y,w=x[g+2]-G.z,k=re*re+be*be+w*w,p=E*E;if(k<p&&k>.25){var Y=Math.sqrt(k),oe=Y/E,ae=(B*2654435761&65535)/65535,Ee=.6+ae*.8,me=Math.pow(1-oe,1.5+ae),Se=1+Math.min(_.length()*.12,1),de=me*Ee*1.2*Se,He=1/Y;v[g]+=re*He*de,v[g+1]+=be*He*de,v[g+2]+=w*He*de*.2;var Ae=.02+ae*.06;v[g]+=_.x*me*Ae,v[g+1]+=_.y*me*Ae;var ht=me*.15;v[g]+=(ae-.5)*ht,v[g+1]+=((B*48271&65535)/65535-.5)*ht}}var nt=U[g],zt=U[g+1]+40,lt=U[g+2],We=nt-x[g],rt=zt-x[g+1],ot=lt-x[g+2],Lt=Math.sqrt(We*We+rt*rt+ot*ot),Dt=(B*48271&65535)/65535,Ut=.003+Dt*.003,ut=1+Math.min(Lt*.002,.5),Ne=Ut*ut;v[g]+=We*Ne,v[g+1]+=rt*Ne,v[g+2]+=ot*Ne;var vt=(B*16807&65535)/65535,dt=A*(.92+vt*.06);v[g]*=dt,v[g+1]*=dt,v[g+2]*=dt,x[g]+=v[g],x[g+1]+=v[g+1],x[g+2]+=v[g+2];var kt=Math.sqrt(Math.pow(x[g]-U[g],2)+Math.pow(x[g+1]-U[g+1],2)+Math.pow(x[g+2]-U[g+2],2));te[B]=.15+.55*(1-Math.min(kt*.005,1))+Math.sin(F*1.5+B*.01)*.05}y.geometry.attributes.position.needsUpdate=!0,y.geometry.attributes.alpha.needsUpdate=!0,y.geometry.attributes.velocity.needsUpdate=!0}}var Re=new THREE.Matrix4,Qe=new THREE.Plane().setFromNormalAndCoplanarPoint(new THREE.Vector3(0,0,1),new THREE.Vector3),Ve=new THREE.Vector3;function K(M,B){var g=i.domElement.getBoundingClientRect();if(!(g.width===0||g.height===0)&&(D.set((M-g.left)/g.width*2-1,-((B-g.top)/g.height)*2+1),j.setFromCamera(D,e),j.ray.intersectPlane(Qe,Ve))){V.copy(G),y&&G.copy(Ve).applyMatrix4(Re.copy(y.matrixWorld).invert()),_.subVectors(G,V);var ne=_.length();ne>15&&_.multiplyScalar(15/ne)}}function Z(M,B){var g=n.getBoundingClientRect();return M>=g.left&&M<=g.right&&B>=g.top&&B<=g.bottom}var L=n.querySelector("#logo-coords"),ue=n.querySelector("#logo-drag-label"),we=!1;if(!t){var Fe=function(M){O=M.clientX,N=M.clientY;var B=Z(M.clientX,M.clientY);if(B){C=!0,K(M.clientX,M.clientY);var g=n.getBoundingClientRect(),ne=Math.round(M.clientX-g.left),re=Math.round(M.clientY-g.top);L&&(L.textContent="X: "+ne+"PX    Y: "+re+"PX")}else C=!1,G.set(9999,9999,0);S&&(b+=(M.clientX-P)*.005,u+=(M.clientY-m)*.005,u=Math.max(-Math.PI/2,Math.min(Math.PI/2,u)),P=M.clientX,m=M.clientY)},ye=function(M){Z(M.clientX,M.clientY)&&(S=!0,P=M.clientX,m=M.clientY)},pe=function(){S=!1,b=0,u=0,c=c%(Math.PI*2),c>Math.PI&&(c-=Math.PI*2),c<-Math.PI&&(c+=Math.PI*2)};window.addEventListener("mousemove",Fe),window.addEventListener("mousedown",ye),window.addEventListener("mouseup",pe)}function ge(){for(var M=4e3,B=new THREE.BufferGeometry,g=new Float32Array(M*3),ne=new Float32Array(M*3),re=0;re<M;re++){g[re*3]=(Math.random()-.5)*2200,g[re*3+1]=(Math.random()-.5)*1800,g[re*3+2]=-200-Math.random()*1800;var be=J[Math.floor(Math.random()*J.length)],w=.2+Math.random()*.3;ne[re*3]=be.r*w,ne[re*3+1]=be.g*w,ne[re*3+2]=be.b*w}B.setAttribute("position",new THREE.BufferAttribute(g,3)),B.setAttribute("color",new THREE.BufferAttribute(ne,3));var k=document.createElement("canvas");k.width=k.height=32;var p=k.getContext("2d"),Y=p.createRadialGradient(16,16,0,16,16,16);Y.addColorStop(0,"rgba(255,255,255,1)"),Y.addColorStop(.3,"rgba(255,255,255,0.6)"),Y.addColorStop(.7,"rgba(255,255,255,0.15)"),Y.addColorStop(1,"rgba(255,255,255,0)"),p.fillStyle=Y,p.fillRect(0,0,32,32);var oe=o.dustMat||(o.dustMat=new THREE.PointsMaterial({size:1.5,map:new THREE.CanvasTexture(k),transparent:!0,opacity:.15,vertexColors:!0,blending:THREE.AdditiveBlending,depthWrite:!1,sizeAttenuation:!0})),ae=new THREE.Points(B,oe);return ae.userData={positions:g,count:M},r.add(ae),ae}var ce=null,Ue='<svg width="1900" height="960" viewBox="0 0 1900 960" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M960 0C960 780 1120 940 1900 940V960H0V940C780 940 940 780 940 0H960Z" fill="white"/></svg>',Be=new THREE.Clock,qe=!0,et=new IntersectionObserver(function(M){qe=M[0].isIntersecting,M[0].isIntersecting&&!we&&!t&&(we=!0,L&&(L.style.transform="translateY(0)"),ue&&(ue.style.transform="translateY(0)"))},{threshold:.1});et.observe(n);var he=!1,Ge=null,ke=0;function le(){if(he=!0,clearTimeout(Ge),Ge=setTimeout(function(){he=!1},150),!t){var M=yt();M.known&&(O=M.x,N=M.y);var B=Z(O,N);B?(C=!0,K(O,N)):(C=!1,G.set(9999,9999,0))}}window.addEventListener("scroll",le,{passive:!0});var tt=null;function gt(){if(tt=requestAnimationFrame(gt),!!qe){ke++;var M=Math.min(Be.getDelta(),.05),B=Be.elapsedTime;if(t)c+=T*M;else{var g=b-c;g=g%(Math.PI*2),g>Math.PI&&(g-=Math.PI*2),g<-Math.PI&&(g+=Math.PI*2),c+=g*.12,h+=(u-h)*.12}if(y&&(y.rotation.x=h,y.rotation.y=c,y.position.y=-15),ce){for(var ne=ce.userData.positions,re=0;re<ce.userData.count;re++)ne[re*3+1]+=Math.sin(B*.2+re)*.05,ne[re*3]+=Math.cos(B*.15+re*.5)*.03;ce.geometry.attributes.position.needsUpdate=!0,ce.rotation.y+=1e-4,ce.position.x=-c*35*.35,ce.position.y=h*28*.35}s.position.x=300+Math.sin(B*.3)*100,s.position.y=350+Math.cos(B*.2)*80,l.intensity=2+Math.sin(B*.5)*.4,f.intensity=.8+Math.sin(B*.4+1)*.3,!(t&&he&&ke%4!==0)&&(fe(M),i.render(r,e))}}var ze=!1;function Ie(){return new Promise(function(M){requestAnimationFrame(function(){setTimeout(M,0)})})}return(async function(){if(await Promise.all([En(q),Ke(Ue,Math.min(q,W))]),await Ie(),!ze&&(Q(),await Ie(),!ze&&(a&&a.upload(),await Ie(),!ze))){for(var B=0;B<3;B++)if(a&&a.compile(B),await Ie(),ze)return;ce=t?null:ge(),await Pe(Ue),await Ie(),!ze&&(i.compile(r,e),await Ie(),!ze&&gt())}})(),function(){ze=!0,cancelAnimationFrame(tt),t||(window.removeEventListener("mousemove",Fe),window.removeEventListener("mousedown",ye),window.removeEventListener("mouseup",pe)),window.removeEventListener("scroll",le),clearTimeout(Ge),et.disconnect(),r.traverse(function(M){M.geometry&&M.geometry.dispose()}),st("case",o),y=null}}function Sn(n){var t=new THREE.Scene,r=new THREE.PerspectiveCamera(50,1,1,5e3);r.position.set(0,0,700);var e=it("card",1080,1080),o=e.renderer,i=null;n.appendChild(o.domElement),t.add(new THREE.AmbientLight(2760464,1));var a=new THREE.PointLight(16107370,3,1400);a.position.set(300,350,400),t.add(a);var s=new THREE.PointLight(13931578,2.4,1200);s.position.set(-300,-100,300),t.add(s);var l=new THREE.PointLight(5913114,1.2,900);l.position.set(0,200,-300),t.add(l);var d=new THREE.PointLight(16750916,1.3,600);d.position.set(0,-250,200),t.add(d);var f=0,b=Math.PI*2/6,c=8e4,u=.03,h=.95,S=.005,P=c,m=null,T,D,j,E,G,V,_=0,C=!1,O=0,N=[new THREE.Color(13684943),new THREE.Color(13355977),new THREE.Color(14013908),new THREE.Color(13027013),new THREE.Color(14342873),new THREE.Color(12632255),new THREE.Color(12105911),new THREE.Color(13487564)];function W(){var K=new THREE.BufferGeometry;T=new Float32Array(P*3),D=new Float32Array(P*3),j=new Float32Array(P*3),E=new Float32Array(P*3),G=new Float32Array(P),V=new Float32Array(P),K.setAttribute("position",new THREE.BufferAttribute(T,3)),K.setAttribute("color",new THREE.BufferAttribute(E,3)),K.setAttribute("size",new THREE.BufferAttribute(G,1)),K.setAttribute("alpha",new THREE.BufferAttribute(V,1)),K.setAttribute("velocity",new THREE.BufferAttribute(D,3));var Z=`attribute float size; attribute float alpha; attribute vec3 velocity;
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
}`;i=ct(e,P),i&&K.setAttribute("ref",i.refAttribute());var ue=i?i.material:e.mat||(e.mat=new THREE.ShaderMaterial({vertexShader:Z,fragmentShader:L,transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0}));m=new THREE.Points(K,ue),i&&(m.frustumCulled=!1),t.add(m)}function I(K,Z){return Ke(K,Z)}function A(K){_=K.length/4;for(var Z=0;Z<_;Z++){var L=Z*3,ue=Z*4,we=K[ue],Fe=K[ue+1],ye=K[ue+2],pe=K[ue+3];T[L]=we,T[L+1]=Fe+40,T[L+2]=ye,D[L]=D[L+1]=D[L+2]=0,j[L]=we,j[L+1]=Fe,j[L+2]=ye;var ge=N[Math.floor(Math.random()*N.length)],ce=.7+Math.random()*.4;E[L]=ge.r*ce,E[L+1]=ge.g*ce,E[L+2]=ge.b*ce,G[Z]=1.8+Math.random()*3.8,V[Z]=.3+(pe||.7)*.75}i&&i.setPoints(K,_),m.geometry.setDrawRange(0,_),["position","color","size","alpha"].forEach(function(Ue){m.geometry.attributes[Ue].needsUpdate=!0}),C=!0}function X(K){return I(K,Math.min(P,c)).then(function(Z){Z.length&&m&&A(Z)})}function q(K){if(!(!C||!_)){if(O+=K,i){i.step(O,null);return}for(var Z=0;Z<_;Z++){var L=Z*3,ue=Z*1.37;D[L]+=Math.sin(O*.4+ue)*.008+Math.sin(O*1.1+ue*2.3)*.003,D[L+1]+=Math.cos(O*.35+ue*.7)*.008+Math.sin(O*.9+ue*1.5)*.004,D[L+2]+=Math.sin(O*.25+ue*1.1)*.004,D[L+1]-=u*.06,D[L]+=Math.sin(O*.25+T[L+1]*.008)*S*.6,D[L+2]+=Math.cos(O*.3+T[L]*.008)*S*.3;var we=j[L],Fe=j[L+1]+40,ye=j[L+2],pe=we-T[L],ge=Fe-T[L+1],ce=ye-T[L+2],Ue=Math.sqrt(pe*pe+ge*ge+ce*ce),Be=(Z*48271&65535)/65535,qe=.003+Be*.003,et=1+Math.min(Ue*.002,.5),he=qe*et;D[L]+=pe*he,D[L+1]+=ge*he,D[L+2]+=ce*he;var Ge=(Z*16807&65535)/65535,ke=h*(.92+Ge*.06);D[L]*=ke,D[L+1]*=ke,D[L+2]*=ke,T[L]+=D[L],T[L+1]+=D[L+1],T[L+2]+=D[L+2];var le=Math.sqrt(Math.pow(T[L]-j[L],2)+Math.pow(T[L+1]-j[L+1],2)+Math.pow(T[L+2]-j[L+2],2));V[Z]=.15+.55*(1-Math.min(le*.005,1))+Math.sin(O*1.5+Z*.01)*.05}m.geometry.attributes.position.needsUpdate=!0,m.geometry.attributes.alpha.needsUpdate=!0,m.geometry.attributes.velocity.needsUpdate=!0}}W();for(var y=4e3,x=new THREE.BufferGeometry,v=new Float32Array(y*3),U=new Float32Array(y*3),R=0;R<y;R++){v[R*3]=(Math.random()-.5)*2200,v[R*3+1]=(Math.random()-.5)*1800,v[R*3+2]=-200-Math.random()*1800;var ee=N[Math.floor(Math.random()*N.length)],te=.2+Math.random()*.3;U[R*3]=ee.r*te,U[R*3+1]=ee.g*te,U[R*3+2]=ee.b*te}x.setAttribute("position",new THREE.BufferAttribute(v,3)),x.setAttribute("color",new THREE.BufferAttribute(U,3));var z=document.createElement("canvas");z.width=z.height=32;var H=z.getContext("2d"),F=H.createRadialGradient(16,16,0,16,16,16);F.addColorStop(0,"rgba(255,255,255,1)"),F.addColorStop(.3,"rgba(255,255,255,0.6)"),F.addColorStop(.7,"rgba(255,255,255,0.15)"),F.addColorStop(1,"rgba(255,255,255,0)"),H.fillStyle=F,H.fillRect(0,0,32,32);var J=e.dustMat||(e.dustMat=new THREE.PointsMaterial({size:1.5,map:new THREE.CanvasTexture(z),transparent:!0,opacity:.15,vertexColors:!0,blending:THREE.AdditiveBlending,depthWrite:!1,sizeAttenuation:!0})),Q=new THREE.Points(x,J);t.add(Q);var se='<svg width="1900" height="960" viewBox="0 0 1900 960" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M960 0C960 780 1120 940 1900 940V960H0V940C780 940 940 780 940 0H960Z" fill="white"/></svg>';X(se);var $=new THREE.Clock,Pe=!1,fe=new IntersectionObserver(function(K){Pe=K[0].isIntersecting},{threshold:0});fe.observe(n);var Re=n.querySelectorAll("#logo-coords, #logo-drag-label");Re.forEach(function(K){K.parentElement.style.display="none"});var Qe=null;function Ve(){if(Qe=requestAnimationFrame(Ve),!!Pe){var K=Math.min($.getDelta(),.05),Z=$.elapsedTime;f+=b*K,m&&(m.rotation.y=f,m.position.y=5,m.scale.setScalar(.85));for(var L=0;L<y;L++)v[L*3+1]+=Math.sin(Z*.2+L)*.05,v[L*3]+=Math.cos(Z*.15+L*.5)*.03;x.attributes.position.needsUpdate=!0,Q.rotation.y+=1e-4,Q.position.x=-f*35*.35,a.position.x=300+Math.sin(Z*.3)*100,a.position.y=350+Math.cos(Z*.2)*80,s.intensity=2+Math.sin(Z*.5)*.4,d.intensity=.8+Math.sin(Z*.4+1)*.3,q(K),o.render(t,r)}}return Ve(),function(){cancelAnimationFrame(Qe),fe.disconnect(),t.traverse(function(K){K.geometry&&K.geometry.dispose()}),st("card",e),m=null}}var An="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";function Cn(n){let t=n.querySelector("#logo-canvas-container");if(!t)return;let r=!!t.closest('[data-flip-element="target"]');function e(){let o=!1,i=null;return Xt(An).then(function(){o||(i=r?eo(t):wn(t))}),function(){o=!0,i&&i()}}return r?e():at(t,e)}function Mn(n){let t=n.querySelector("#axion-card");if(t)return at(t,function(){let r=!1,e=null;return Xt(An).then(function(){r||(e=Sn(t))}),function(){r=!0,e&&e()}})}function eo(n){var t="ontouchstart"in window||navigator.maxTouchPoints>0,r=new THREE.Scene,e=new THREE.PerspectiveCamera(50,16/9,1,5e3);e.position.set(0,0,700);var o=it("home",1920,1080),i=o.renderer,a=null;n.appendChild(i.domElement),r.add(new THREE.AmbientLight(2760464,1));var s=new THREE.PointLight(16107370,3,1400);s.position.set(300,350,400),r.add(s);var l=new THREE.PointLight(13931578,2.4,1200);l.position.set(-300,-100,300),r.add(l);var d=new THREE.PointLight(5913114,1.2,900);d.position.set(0,200,-300),r.add(d);var f=new THREE.PointLight(16750916,1.3,600);f.position.set(0,-250,200),r.add(f);var b=0,c=0,u=0,h=0,S=!1,P=0,m=0,T=Math.PI*2/6,D=new THREE.Vector2(9999,9999),j=new THREE.Raycaster,E=120,G=new THREE.Vector3(9999,9999,0),V=new THREE.Vector3(9999,9999,0),_=new THREE.Vector3,C=!1,O=0,N=0,W=8e4,I=.03,A=.95,X=.005,q=W,y=null,x,v,U,R,ee,te,z=0,H=!1,F=!1,J=0,Q=0,se=null,$=[new THREE.Color(13684943),new THREE.Color(13355977),new THREE.Color(14013908),new THREE.Color(13027013),new THREE.Color(14342873),new THREE.Color(12632255),new THREE.Color(12105911),new THREE.Color(13487564)];function Pe(){var w=new THREE.BufferGeometry;x=new Float32Array(q*3),v=new Float32Array(q*3),U=new Float32Array(q*3),R=new Float32Array(q*3),ee=new Float32Array(q),te=new Float32Array(q),w.setAttribute("position",new THREE.BufferAttribute(x,3)),w.setAttribute("color",new THREE.BufferAttribute(R,3)),w.setAttribute("size",new THREE.BufferAttribute(ee,1)),w.setAttribute("alpha",new THREE.BufferAttribute(te,1)),w.setAttribute("velocity",new THREE.BufferAttribute(v,3));var k=`attribute float size; attribute float alpha; attribute vec3 velocity;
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
}`,p=`varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;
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
}`;a=ct(o,q),a&&w.setAttribute("ref",a.refAttribute());var Y=a?a.material:o.mat||(o.mat=new THREE.ShaderMaterial({vertexShader:k,fragmentShader:p,transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0}));y=new THREE.Points(w,Y),a&&(y.frustumCulled=!1),r.add(y)}function fe(w,k){return Ke(w,k)}function Re(w){z=w.length/4;for(var k=0;k<z;k++){var p=k*3,Y=k*4,oe=w[Y],ae=w[Y+1],Ee=w[Y+2],me=w[Y+3];x[p]=oe,x[p+1]=ae+40,x[p+2]=Ee,v[p]=v[p+1]=v[p+2]=0,U[p]=oe,U[p+1]=ae,U[p+2]=Ee;var Se=$[Math.floor(Math.random()*$.length)],de=.7+Math.random()*.4;R[p]=Se.r*de,R[p+1]=Se.g*de,R[p+2]=Se.b*de,ee[k]=1.8+Math.random()*3.8,te[k]=.3+(me||.7)*.75}a&&a.setPoints(w,z),y.geometry.setDrawRange(0,z),["position","color","size","alpha"].forEach(function(He){y.geometry.attributes[He].needsUpdate=!0}),H=!0,F=!1,J=1}function Qe(w){return fe(w,Math.min(q,W)).then(function(k){k.length&&y&&Re(k)})}function Ve(w){if(!(!H||!z)){if(Q+=w,a){a.step(Q,C&&le==="interactive"?{pos:G,vel:_,radius:E}:null);return}for(var k=0;k<z;k++){var p=k*3,Y=k*1.37;if(v[p]+=Math.sin(Q*.4+Y)*.008+Math.sin(Q*1.1+Y*2.3)*.003,v[p+1]+=Math.cos(Q*.35+Y*.7)*.008+Math.sin(Q*.9+Y*1.5)*.004,v[p+2]+=Math.sin(Q*.25+Y*1.1)*.004,v[p+1]-=I*.06,v[p]+=Math.sin(Q*.25+x[p+1]*.008)*X*.6,v[p+2]+=Math.cos(Q*.3+x[p]*.008)*X*.3,C&&le==="interactive"){var oe=x[p]-G.x,ae=x[p+1]-G.y,Ee=x[p+2]-G.z,me=oe*oe+ae*ae+Ee*Ee,Se=E*E;if(me<Se&&me>.25){var de=Math.sqrt(me),He=de/E,Ae=(k*2654435761&65535)/65535,ht=.6+Ae*.8,nt=Math.pow(1-He,1.5+Ae),zt=1+Math.min(_.length()*.12,1),lt=nt*ht*1.2*zt,We=1/de;v[p]+=oe*We*lt,v[p+1]+=ae*We*lt,v[p+2]+=Ee*We*lt*.2;var rt=.02+Ae*.06;v[p]+=_.x*nt*rt,v[p+1]+=_.y*nt*rt;var ot=nt*.15;v[p]+=(Ae-.5)*ot,v[p+1]+=((k*48271&65535)/65535-.5)*ot}}var Lt=U[p],Dt=U[p+1]+40,Ut=U[p+2],ut=Lt-x[p],Ne=Dt-x[p+1],vt=Ut-x[p+2],dt=Math.sqrt(ut*ut+Ne*Ne+vt*vt),kt=(k*48271&65535)/65535,Sr=.003+kt*.003,Ar=1+Math.min(dt*.002,.5),It=Sr*Ar;v[p]+=ut*It,v[p+1]+=Ne*It,v[p+2]+=vt*It;var Cr=(k*16807&65535)/65535,Ht=A*(.92+Cr*.06);v[p]*=Ht,v[p+1]*=Ht,v[p+2]*=Ht,x[p]+=v[p],x[p+1]+=v[p+1],x[p+2]+=v[p+2];var Mr=Math.sqrt(Math.pow(x[p]-U[p],2)+Math.pow(x[p+1]-U[p+1],2)+Math.pow(x[p+2]-U[p+2],2));te[k]=.15+.55*(1-Math.min(Mr*.005,1))+Math.sin(Q*1.5+k*.01)*.05}y.geometry.attributes.position.needsUpdate=!0,y.geometry.attributes.alpha.needsUpdate=!0,y.geometry.attributes.velocity.needsUpdate=!0}}var K=new THREE.Matrix4,Z=new THREE.Plane().setFromNormalAndCoplanarPoint(new THREE.Vector3(0,0,1),new THREE.Vector3),L=new THREE.Vector3;function ue(w,k){var p=i.domElement.getBoundingClientRect();if(!(p.width===0||p.height===0)&&(D.set((w-p.left)/p.width*2-1,-((k-p.top)/p.height)*2+1),j.setFromCamera(D,e),j.ray.intersectPlane(Z,L))){V.copy(G),y&&G.copy(L).applyMatrix4(K.copy(y.matrixWorld).invert()),_.subVectors(G,V);var Y=_.length();Y>15&&_.multiplyScalar(15/Y)}}var we=null;function Fe(){return we||(we=n.closest('[data-flip-element="target"]')||n),we}function ye(w,k){var p=Fe().getBoundingClientRect();return w>=p.left&&w<=p.right&&k>=p.top&&k<=p.bottom}var pe=n.querySelector("#logo-coords"),ge=n.querySelector("#logo-drag-label"),ce=!1;function Ue(w){if(O=w.clientX,N=w.clientY,t||le!=="interactive"){C=!1,G.set(9999,9999,0);return}var k=ye(w.clientX,w.clientY);if(k){C=!0,ue(w.clientX,w.clientY);var p=Fe().getBoundingClientRect(),Y=Math.round(w.clientX-p.left),oe=Math.round(w.clientY-p.top);pe&&(pe.textContent="X: "+Y+"PX    Y: "+oe+"PX")}else C=!1,G.set(9999,9999,0);S&&(b+=(w.clientX-P)*.005,u+=(w.clientY-m)*.005,u=Math.max(-Math.PI/2,Math.min(Math.PI/2,u)),P=w.clientX,m=w.clientY)}function Be(w){t||le!=="interactive"||ye(w.clientX,w.clientY)&&(S=!0,P=w.clientX,m=w.clientY)}function qe(){t||(S=!1,b=0,u=0,c=c%(Math.PI*2),c>Math.PI&&(c-=Math.PI*2),c<-Math.PI&&(c+=Math.PI*2))}window.addEventListener("mousemove",Ue),window.addEventListener("mousedown",Be),window.addEventListener("mouseup",qe);function et(){for(var w=4e3,k=new THREE.BufferGeometry,p=new Float32Array(w*3),Y=new Float32Array(w*3),oe=0;oe<w;oe++){p[oe*3]=(Math.random()-.5)*2200,p[oe*3+1]=(Math.random()-.5)*1800,p[oe*3+2]=-200-Math.random()*1800;var ae=$[Math.floor(Math.random()*$.length)],Ee=.2+Math.random()*.3;Y[oe*3]=ae.r*Ee,Y[oe*3+1]=ae.g*Ee,Y[oe*3+2]=ae.b*Ee}k.setAttribute("position",new THREE.BufferAttribute(p,3)),k.setAttribute("color",new THREE.BufferAttribute(Y,3));var me=document.createElement("canvas");me.width=me.height=32;var Se=me.getContext("2d"),de=Se.createRadialGradient(16,16,0,16,16,16);de.addColorStop(0,"rgba(255,255,255,1)"),de.addColorStop(.3,"rgba(255,255,255,0.6)"),de.addColorStop(.7,"rgba(255,255,255,0.15)"),de.addColorStop(1,"rgba(255,255,255,0)"),Se.fillStyle=de,Se.fillRect(0,0,32,32);var He=o.dustMat||(o.dustMat=new THREE.PointsMaterial({size:1.5,map:new THREE.CanvasTexture(me),transparent:!0,opacity:.15,vertexColors:!0,blending:THREE.AdditiveBlending,depthWrite:!1,sizeAttenuation:!0})),Ae=new THREE.Points(k,He);return Ae.userData={positions:p,count:w},r.add(Ae),Ae}Pe();var he=et(),Ge='<svg width="1900" height="960" viewBox="0 0 1900 960" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M960 0C960 780 1120 940 1900 940V960H0V940C780 940 940 780 940 0H960Z" fill="white"/></svg>';Qe(Ge);var ke=new THREE.Clock,le="spin",tt=null;function gt(){if(t){le="spin";return}if(tt===null){var w=document.querySelector(".scaling-element-video");tt=w&&getComputedStyle(w).display!=="none"}if(!tt){le="spin";return}var k=window._flipProgress||0;k>.85?le="interactive":k>.7?le="transition":le="spin"}var ze="spin",Ie=!0,M=new IntersectionObserver(function(w){Ie=w[0].isIntersecting},{threshold:0});M.observe(n);var B=!1,g=null,ne=0;function re(){B=!0,clearTimeout(g),g=setTimeout(function(){B=!1},150);var w=yt();w.known&&(O=w.x,N=w.y);var k=ye(O,N);k?(C=!0,ue(O,N)):(C=!1,G.set(9999,9999,0))}window.addEventListener("scroll",re,{passive:!0});function be(){if(se=requestAnimationFrame(be),!!Ie){ne++;var w=Math.min(ke.getDelta(),.05),k=ke.elapsedTime;gt(),ze==="interactive"&&le!=="interactive"&&(C=!1,G.set(9999,9999,0),S=!1);var p=le==="transition"||le==="interactive";if(p&&!ce?(ce=!0,ge&&(ge.style.transform="translateY(0)"),pe&&(pe.style.transform="translateY(0)")):!p&&ce&&(ce=!1,ge&&(ge.style.transform="translateY(100%)"),pe&&(pe.style.transform="translateY(100%)")),ze=le,C&&!ye(O,N)&&(C=!1,G.set(9999,9999,0)),le==="spin")c+=T*w,h+=(0-h)*.05;else if(le==="transition")c=c%(Math.PI*2),c>Math.PI&&(c-=Math.PI*2),c<-Math.PI&&(c+=Math.PI*2),c+=(0-c)*.025,h+=(0-h)*.025;else{var Y=b-c;Y=Y%(Math.PI*2),Y>Math.PI&&(Y-=Math.PI*2),Y<-Math.PI&&(Y+=Math.PI*2),c+=Y*.12,h+=(u-h)*.12}y&&(y.rotation.x=h,y.rotation.y=c,y.scale.setScalar(1),y.position.y=-15);for(var oe=he.userData.positions,ae=0;ae<he.userData.count;ae++)oe[ae*3+1]+=Math.sin(k*.2+ae)*.05,oe[ae*3]+=Math.cos(k*.15+ae*.5)*.03;he.geometry.attributes.position.needsUpdate=!0,he.rotation.y+=1e-4,he.position.x=-c*35*.35,he.position.y=h*28*.35,s.position.x=300+Math.sin(k*.3)*100,s.position.y=350+Math.cos(k*.2)*80,l.intensity=2+Math.sin(k*.5)*.4,f.intensity=.8+Math.sin(k*.4+1)*.3,!(t&&B&&ne%4!==0)&&(Ve(w),i.render(r,e))}}return be(),function(){cancelAnimationFrame(se),window.removeEventListener("mousemove",Ue),window.removeEventListener("mousedown",Be),window.removeEventListener("mouseup",qe),window.removeEventListener("scroll",re),clearTimeout(g),M.disconnect(),r.traverse(function(w){w.geometry&&w.geometry.dispose()}),st("home",o),y=null}}function Rn(n){let t=document.querySelector("[data-load-wrap]");if(!t)return null;ve.stop();let r=t.querySelector("[data-load-bg]"),e=t.querySelector("[data-load-progress]"),o=t.querySelector("[data-load-logo]"),i=Array.from(t.querySelectorAll("[data-load-text]")),a=Array.from(t.querySelectorAll("[data-load-reset]:not([data-load-text])")),s=gsap.timeline({defaults:{ease:"loader",duration:3}}).set(t,{display:"block"}).to(e,{scaleX:1}).to(o,{clipPath:"inset(0% 0% 0% 0%)"},"<").to(t.querySelector(".loader__text-wrap"),{autoAlpha:0,duration:.5}).to(e,{scaleX:0,transformOrigin:"right center",duration:.5},"<").add("hideContent","<").fromTo(t,{clipPath:"polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)"},{clipPath:"polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",duration:.9,ease:Le},"hideContent").set(t,{display:"none"}).call(()=>{sessionStorage.setItem("visited","1")});if(a.length&&s.set(a,{autoAlpha:1},0),i.length>=2){let l=new SplitText(i[0],{type:"lines,chars",mask:"lines",aria:"hidden"}),d=new SplitText(i[1],{type:"lines,chars",mask:"lines",aria:"hidden"});gsap.set([l.chars,d.chars],{autoAlpha:0,yPercent:125}),gsap.set(i,{autoAlpha:1}),s.to(l.chars,{autoAlpha:1,yPercent:0,duration:.6,stagger:{each:.02}},0),s.to(l.chars,{autoAlpha:0,yPercent:-125,duration:.4,stagger:{each:.02}},">+=0.4"),s.to(d.chars,{autoAlpha:1,yPercent:0,duration:.6,stagger:{each:.02}},"<"),s.to(d.chars,{autoAlpha:0,yPercent:-125,duration:.4,stagger:{each:.02}},"hideContent-=0.5")}return s}var xe={duration:.8,ease:"expo.out"},Yt=.08,to={dark:{bar:"#000000",text:"#FFFFFF",hoverText:"#000000"},light:{bar:"#E5E5E5",text:"#000000",hoverText:"#000000"}},Fn={right:{prop:"scaleX",origin:"left center"},left:{prop:"scaleX",origin:"right center"},up:{prop:"scaleY",origin:"center bottom"},down:{prop:"scaleY",origin:"center top"}};function zn(n,t){var r=(1-t)*100+"%";return n==="left"?"inset(0% 0% 0% "+r+")":n==="up"?"inset("+r+" 0% 0% 0%)":n==="down"?"inset(0% 0% "+r+" 0%)":"inset(0% "+r+" 0% 0%)"}function no(n,t){var r=document.createElement("div");return r.className="highlight-marker-bar",Object.assign(r.style,{backgroundColor:n,transformOrigin:t}),r}function Ln(n){var t=n.querySelectorAll("[data-highlight-marker-reveal]");if(!t.length)return function(){};var r=[],e=window.matchMedia("(hover: hover) and (pointer: fine)").matches;return t.forEach(function(o){var i=o.getAttribute("data-marker-direction")||"right",a=o.getAttribute("data-marker-theme")||"#000000",s=o.getAttribute("data-marker-scroll-start")||"top 90%",l=a.startsWith("--")&&getComputedStyle(document.body).getPropertyValue(a).trim()||a,d=Fn[i]||Fn.right,f=to[o.getAttribute("data-highlight-marker-reveal")]||null;f&&(l=f.bar);var b=o.closest("[data-cursor-label]"),c={timeline:null,scrollTrigger:null,split:null,listeners:[]},u=!1,h=SplitText.create(o,{type:"lines",linesClass:"highlight-marker-line",aria:"none",autoSplit:!0,onSplit:function(S){c.timeline&&c.timeline.kill(),c.scrollTrigger&&c.scrollTrigger.kill(),o.querySelectorAll(".highlight-marker-bar").forEach(function(V){V.remove()}),c.listeners.forEach(function(V){V.el.removeEventListener(V.type,V.fn)}),c.listeners=[],u=!1;var P=S.lines,m=gsap.timeline({paused:!0,onComplete:function(){u=!0}});if(P.forEach(function(V,_){gsap.set(V,{position:"relative",overflow:"hidden"});var C=no(l,d.origin);gsap.set(C,{[d.prop]:0}),V.appendChild(C),f&&(gsap.set(V,{zIndex:0,color:f.text}),gsap.set(C,{zIndex:-1})),m.to(C,{[d.prop]:1,duration:xe.duration,ease:xe.ease},_*Yt);var O=function(){u&&(gsap.to(C,{[d.prop]:0,duration:xe.duration,ease:xe.ease}),f&&gsap.to(V,{color:f.hoverText,duration:xe.duration,ease:xe.ease}))},N=function(){u&&(gsap.to(C,{[d.prop]:1,duration:xe.duration,ease:xe.ease}),f&&gsap.to(V,{color:f.text,duration:xe.duration,ease:xe.ease}))};!f&&e&&(V.addEventListener("mouseenter",O),V.addEventListener("mouseleave",N),c.listeners.push({el:V,type:"mouseenter",fn:O},{el:V,type:"mouseleave",fn:N}))}),c.timeline=m,b){m.kill();var T=o.querySelectorAll(".highlight-marker-bar");gsap.set(P,{clipPath:zn(i,0)});var D=function(V){gsap.to(T,{[d.prop]:V,duration:xe.duration,ease:xe.ease,stagger:Yt,overwrite:!0}),gsap.to(P,{clipPath:zn(i,V),duration:xe.duration,ease:xe.ease,stagger:Yt,overwrite:!0})},j=function(){D(1)},E=function(){D(0)};b.addEventListener("cursorlabel:enter",j),b.addEventListener("cursorlabel:leave",E),c.listeners.push({el:b,type:"cursorlabel:enter",fn:j},{el:b,type:"cursorlabel:leave",fn:E});return}var G=ScrollTrigger.create({trigger:o,start:s,once:!0,onEnter:function(){m.play()}});c.scrollTrigger=G}});c.split=h,r.push(c)}),function(){r.forEach(function(o){o.timeline&&o.timeline.kill(),o.scrollTrigger&&o.scrollTrigger.kill(),o.listeners.forEach(function(i){i.el.removeEventListener(i.type,i.fn)}),o.split&&o.split.revert()})}}function Dn(n){if(!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let t=.4,r=.4,e=5,o=n.querySelector("[data-cursor-marquee-status]");if(!o)return;let i=o.querySelectorAll("[data-cursor-marquee-text-target]"),a=n.querySelectorAll("[data-cursor-marquee-text]");if(!a.length)return;let s=gsap.quickTo(o,"x",{duration:r,ease:"power3"}),l=gsap.quickTo(o,"y",{duration:r,ease:"power3"}),d=null,f=b=>{s(b.clientX),l(b.clientY)};return window.addEventListener("pointermove",f,{passive:!0}),a.forEach(b=>{b.addEventListener("mouseenter",()=>{d&&clearTimeout(d);let c=b.getAttribute("data-cursor-marquee-text")||"",u=(c.length||1)/e;i.forEach(h=>{h.textContent=c,h.style.animationPlayState="running",h.style.animationDuration=u+"s"}),o.setAttribute("data-cursor-marquee-status","active")}),b.addEventListener("mouseleave",()=>{o.setAttribute("data-cursor-marquee-status","not-active"),d&&clearTimeout(d),d=setTimeout(()=>{i.forEach(c=>{c.style.animationPlayState="paused"})},t*1e3)})}),o.setAttribute("data-cursor-marquee-status","not-active"),function(){window.removeEventListener("pointermove",f),clearTimeout(d),gsap.killTweensOf(o)}}function Un(n){let t=[...n.querySelectorAll("video[autoplay]")];if(!t.length)return;let r=o=>{let i=o.play();i&&i.catch&&i.catch(function(){})},e=new IntersectionObserver(o=>{o.forEach(i=>{let a=i.target;i.isIntersecting?r(a):a.paused||a.pause()})},{rootMargin:"100% 0px"});return t.forEach(o=>{o.muted=!0,e.observe(o)}),()=>e.disconnect()}function kn(n){let t=n.querySelectorAll("[data-flip-element='wrapper']"),r=n.querySelector("[data-flip-element='target']");if(t.length<2||!r)return;let e;function o(){e&&(e.kill(),gsap.set(r,{clearProps:"all"})),e=gsap.timeline({scrollTrigger:{trigger:t[0],start:"center center",endTrigger:t[t.length-1],end:"center center",scrub:.25,onUpdate:function(s){window._flipProgress=s.progress}}}),t.forEach(function(s,l){let d=l+1;if(d<t.length){let f=t[d],b=f.getBoundingClientRect(),c=s.getBoundingClientRect(),u=b.top+window.pageYOffset+f.offsetHeight/2,h=c.top+window.pageYOffset+s.offsetHeight/2,S=u-h;e.add(Flip.fit(r,f,{duration:S,ease:"none"}))}})}o();let i,a=function(){clearTimeout(i),!Vt()&&(i=setTimeout(function(){Vt()||o()},100))};return window.addEventListener("resize",a),function(){clearTimeout(i),window.removeEventListener("resize",a),e&&e.kill(),window._flipProgress=0}}var ro="150%";function oo(n){let t=[];return n.querySelectorAll("textPath").forEach(function(r){let e=r.textContent;r.textContent="";for(let o of e){if(o===" "){r.append(" ");continue}let i=document.createElementNS("http://www.w3.org/2000/svg","tspan");i.textContent=o,r.append(i),t.push(i)}}),t}var wt=new WeakMap;function In(n){let t=n.querySelector('[data-circular-text="wrap"]');if(!t)return function(){};let r=Array.from(t.querySelectorAll('[data-circular-text="svg"] [data-circular-text="line"]'));if(!r.length)return function(){};let e=r.map(function(i){return Array.from(i.querySelectorAll("textPath")).map(function(a){return a.textContent})}),o=r.map(oo);return o.forEach(function(i){gsap.set(i,{fillOpacity:0})}),wt.set(n,{wrap:t,lines:r,lineChars:o}),function(){wt.delete(n),r.forEach(function(i,a){i.querySelectorAll("textPath").forEach(function(s,l){s.textContent=e[a][l]})})}}function Hn(n,t){return n.lines.forEach(function(r,e){let o=n.lineChars[e];o.length&&t.fromTo(o,{fillOpacity:0},{fillOpacity:1,stagger:{amount:.7,from:"start"},duration:.7/o.length,ease:"steps(1)"},(parseFloat(r.dataset.at)||0)*.7)}),t}function _n(n,t){let r=wt.get(n);return r&&t.contains(r.wrap)?Hn(r,gsap.timeline()):null}function On(n){let t=wt.get(n);if(!t||t.wrap.closest('[data-scroll-driven="wrap"]'))return function(){};let r=Hn(t,gsap.timeline({scrollTrigger:{trigger:t.wrap,start:"top top",end:"+="+ro,pin:!0,scrub:!0}}));return function(){r.scrollTrigger&&r.scrollTrigger.kill(!0),r.kill()}}var Ce=170,Ct=[[0,[0,1]],[0,[1,1]],[0,[2,4,4,4]],[0,[3,6,6,6]],[0,[2,4,4,5]],[0,[3,6,6,7]],[1,[0,0]],[1,[1,2]],[1,[2,3,4,4]],[1,[3,5,5,5]],[1,[3,7,7,7]],[1,[3,5,5,6]],[2,[0,0]],[2,[1,2]],[2,[2,3,4,4]],[2,[3,5,5,5]],[2,[3,7,7,7]],[2,[3,5,5,6]],[3,[0,1]],[3,[1,1]],[3,[2,3,4,4]],[3,[3,5,5,5]],[3,[3,7,7,7]],[3,[3,5,5,6]]],$t="sine.inOut",ao=1,Bn={stagger:40},jt=[{at:0,cols:{1:[130,480],2:[110,500],3:[50,560],4:[90,540],5:[20,600],6:[50,580],7:[0,620]}},{at:0,cols:{4:[30,480]}},{at:0,cols:{5:[0,500],6:[60,460],7:[20,520]}}],St={duration:935,ease:"sine.in"},pt={at:.6,duration:170,stagger:40,ease:"expo.out"},io=100,At=.5,so=680,qn="http://www.w3.org/2000/svg",Kt=new WeakMap;function Gn(n){let t=n.querySelector('[data-scroll-driven="wrap"]'),r=t&&t.querySelector('[data-scroll-driven="stage"]');if(!r||getComputedStyle(t).display==="none")return function(){};let e=document.createElementNS(qn,"svg");e.setAttribute("aria-hidden","true"),e.setAttribute("fill","currentColor"),e.style.cssText="display:block;position:absolute;left:0;top:-100lvh;width:100%;height:calc(100% + 100lvh);overflow:hidden;pointer-events:none";let o=document.createElementNS(qn,"path");e.appendChild(o),r.appendChild(e);let i=Ct.map(function([,l]){return{x:l[0]*Ce,y:-Ce,a:0,b:0,o:l.length===2}}),a=Array.from(t.querySelectorAll('[data-scroll-driven="om"]')).map(function(l){return SplitText.create(l,{type:"lines",mask:"lines",aria:"none"})}),s=a.flatMap(function(l){return l.lines});return gsap.set(s,{yPercent:110}),Kt.set(n,{wrap:t,stage:r,svg:e,path:o,blocks:i,omLines:s}),function(){Kt.delete(n),e.remove(),a.forEach(function(l){l.revert()})}}function Wn(n){let t=Kt.get(n);if(!t)return function(){};let r={w:0,h:0,top:0,W:0,H:0},e=function(){let u=t.stage.getBoundingClientRect(),h=t.svg.getBoundingClientRect();r.w=u.width,r.h=u.height,r.top=u.top-h.top,r.W=h.width,r.H=h.height},o={v:0},i={v:0},a=0,s=function(){let u=r.w/1360,h=o.v*a,S="";t.blocks.forEach(function(P){let m=Math.max(P.y,0),T=Math.min(P.y+Ce,680);if(T<=m)return;let D=(P.x+P.a+P.b)*u,j=r.top+m*u-(P.o?h:0),E=(T-m)*u;S+="M"+D.toFixed(2)+" "+j.toFixed(2)+"h"+(Ce*u).toFixed(2)+"v"+E.toFixed(2)+"h"+(-Ce*u).toFixed(2)+"Z"}),t.path.setAttribute("d",S)},l=function(){let u=t.stage.clientWidth,h=t.stage.clientHeight,S=u*.75,P=h*.5,m=i.v*Math.hypot(S,P)*1.01;t.stage.style.clipPath=m>0?'path(evenodd, "M-1 -1H'+(u+1)+"V"+(h+1)+"H-1Z M"+(S-m).toFixed(2)+" "+P+" a"+m.toFixed(2)+" "+m.toFixed(2)+" 0 1 0 "+(2*m).toFixed(2)+" 0 a"+m.toFixed(2)+" "+m.toFixed(2)+" 0 1 0 "+(-2*m).toFixed(2)+' 0Z")':""},d=!0,f=function(){d=!0},b=function(){d&&(d=!1,s())},c=gsap.context(function(){let u=function(){return t.stage.clientWidth/1360},h=function(){let A=document.querySelector("[data-menu-status]"),X=A?A.getBoundingClientRect().bottom:0;return Math.max(window.innerHeight-t.wrap.offsetHeight,X)},S=function(){return Math.ceil(h()+t.stage.getBoundingClientRect().height)},P=Ce,m=gsap.timeline({paused:!0,onUpdate:f});jt.slice(1).forEach(function(A,X){let q=X+1;Ct.forEach(function([,y],x){if(y.length<q+2||y[q]===y[q+1])return;let[v,U]=A.cols[y[q+1]];m.fromTo(t.blocks[x],{b:(y[q]-y[1])*Ce},{b:(y[q+1]-y[1])*Ce,duration:U,ease:$t,immediateRender:!1},P+A.at+v)})});let T=m.duration(),D=gsap.timeline({paused:!0});D.fromTo(i,{v:0},{v:1,duration:St.duration,ease:St.ease,immediateRender:!1,onUpdate:l},0),t.omLines.length&&D.fromTo(t.omLines,{yPercent:110},{yPercent:0,duration:pt.duration,stagger:pt.stagger,ease:pt.ease,immediateRender:!1},pt.at*St.duration);let j=T-P+pt.at*St.duration+io,E=_n(n,t.wrap);E&&E.pause();let G=function(){return Math.ceil(h())},V=function(){return G()+so*u()},_=function(){return V()+S()},C=function(){let A=_()+(Math.max(m.duration(),T+D.duration())-P)*u();return E?Math.max(A,_()+j*u()+1.5*window.innerHeight):A},O=ScrollTrigger.create({trigger:t.wrap,start:function(){return"clamp(top "+h()+"px)"},end:function(){return"+="+C()},pin:!0,onRefresh:function(){e(),a=S(),s()}}),N=function(A){return function(){return O.start+A()}},W=function(){return window.innerHeight*ao-h()};[0,1,2,3].forEach(function(A){let X=gsap.timeline({onUpdate:f,scrollTrigger:{trigger:t.wrap,start:function(){return O.start-W()+A*Bn.stagger*u()},end:function(){return O.start-(3-A)*Bn.stagger*u()},scrub:!0}});Ct.forEach(function([q,y],x){y[0]===A&&X.fromTo(t.blocks[x],{y:-Ce},{y:q*Ce,duration:1,ease:$t,immediateRender:!1},0)})});let I=gsap.timeline({onUpdate:f});Ct.forEach(function([,A],X){if(A[0]===A[1])return;let[q,y]=jt[0].cols[A[1]];I.fromTo(t.blocks[X],{a:0},{a:(A[1]-A[0])*Ce,duration:y,ease:$t,immediateRender:!1},jt[0].at+q)}),ScrollTrigger.create({animation:I,trigger:t.wrap,start:N(G),end:N(function(){return G()+I.duration()*u()}),scrub:At}),gsap.fromTo(o,{v:0},{v:1,ease:"none",immediateRender:!1,onUpdate:f,scrollTrigger:{trigger:t.wrap,start:N(V),end:N(_),scrub:At}}),ScrollTrigger.create({animation:m,trigger:t.wrap,start:N(function(){return _()-P*u()}),end:N(function(){return _()+(m.duration()-P)*u()}),scrub:At}),ScrollTrigger.create({animation:D,trigger:t.wrap,start:N(function(){return _()+(T-P)*u()}),end:N(function(){return _()+(T-P+D.duration())*u()}),scrub:!0,onRefresh:l}),E&&ScrollTrigger.create({animation:E,trigger:t.wrap,start:N(function(){return _()+j*u()}),end:N(function(){return _()+j*u()+1.5*window.innerHeight}),scrub:At})});return gsap.ticker.add(b),function(){gsap.ticker.remove(b),c.revert()}}var Te=1920,Me=1080,Zt="#E5E5E5",Jt="#000000",Nn="http://www.w3.org/2000/svg";function Xn(n){let t=n.querySelector("[data-house]");if(!t)return;let r=document.createElementNS(Nn,"svg");r.setAttribute("viewBox",`0 0 ${Te} ${Me}`),r.setAttribute("preserveAspectRatio","none"),r.setAttribute("aria-hidden","true"),r.style.cssText="display:block;width:100%;height:100%;";let e=(v,U)=>{let R=document.createElementNS(Nn,v);return R.setAttribute("fill",U),r.appendChild(R),R},o=e("polygon",Zt),i=e("polygon",Jt),a=e("rect",Jt),s=e("rect",Zt),l=e("rect",Zt),d=e("rect",Jt);[a,s,l,d].forEach(v=>v.setAttribute("shape-rendering","crispEdges")),t.appendChild(r);let f=(v,U,R,ee,te)=>{v.setAttribute("x",U),v.setAttribute("y",R),v.setAttribute("width",Math.max(0,ee)),v.setAttribute("height",Math.max(0,te))},b={x:Te*(2/3),y:Me*(1/3)},c=.1,u=.9,h={x:b.x,y:b.y},S={x:b.x,y:b.y},P={x:b.x,y:b.y},m=!1,T=()=>gsap.to(P,{x:gsap.utils.random(Te*.327,Te*.807),duration:gsap.utils.random(4,7),ease:"sine.inOut",onComplete:T}),D=()=>gsap.to(P,{y:gsap.utils.random(Me*.193,Me*.673),duration:gsap.utils.random(2,4),ease:"sine.inOut",onComplete:D});T(),D();function j(){let v=gsap.utils.clamp(Te*c,Te*u,h.x),U=Te-v,R=gsap.utils.clamp(Me*c,Me*u,h.y),ee=Me-R;o.setAttribute("points",`0,${R} ${v},0 ${Te},${R} ${Te},${Me} 0,${Me}`),i.setAttribute("points",`${Te},${R} ${v},0 ${v},${R}`),f(a,0,R,v,ee);let te=v*.25,z=ee*(2/3);f(s,v/2-te/2,R+ee-z,te,z),f(l,v,R,U,ee);let H=U*.5,F=ee/3;f(d,v+U/2-H/2,R+ee/2-F/2,H,F)}let E=.1,G=.03;function V(){let U=1-Math.pow(1-(m?E:G),gsap.ticker.deltaRatio(60)),R=m?S:P;h.x+=(R.x-h.x)*U,h.y+=(R.y-h.y)*U,j()}let _=(v,U)=>{let R=t.getBoundingClientRect();!R.width||!R.height||(S.x=gsap.utils.clamp(0,Te,(v-R.left)/R.width*Te),S.y=gsap.utils.clamp(0,Me,(U-R.top)/R.height*Me),m=!0)},C=()=>{m=!1},O=(v,U)=>{let R=t.getBoundingClientRect();v>=R.left&&v<=R.right&&U>=R.top&&U<=R.bottom?_(v,U):C()},W=window.matchMedia("(hover: hover) and (pointer: fine)").matches?_e(O):null,I=v=>{let U=v.touches[0];U&&_(U.clientX,U.clientY)},A={passive:!0};t.addEventListener("touchstart",I,A),t.addEventListener("touchmove",I,A),t.addEventListener("touchend",C,A),t.addEventListener("touchcancel",C,A);let X=!1,q=()=>{X||(X=!0,gsap.ticker.add(V))},y=()=>{X&&(X=!1,gsap.ticker.remove(V))},x=ScrollTrigger.create({trigger:t,start:"top bottom",end:"bottom top",onToggle:v=>v.isActive?q():y()});return j(),q(),function(){y(),x.kill(),gsap.killTweensOf(P),W&&W(),t.removeEventListener("touchstart",I,A),t.removeEventListener("touchmove",I,A),t.removeEventListener("touchend",C,A),t.removeEventListener("touchcancel",C,A),r.remove()}}var co="http://www.w3.org/2000/svg";var lo=4.1343749999999995,uo="#AFAFAF",vo="#000000",fo=5e3,po=[{deg:0,dx:1,dy:0},{deg:90,dx:0,dy:1},{deg:180,dx:-1,dy:0},{deg:270,dx:0,dy:-1}],mo=0,Yn=(n,t)=>{if(n<0||t<0||n>=20||t>=20)return!1;let r=20/2;return Math.hypot(n+.5-r,t+.5-r)<=r},De=(n,t)=>{let r=document.createElementNS(co,n);return Object.keys(t).forEach(e=>r.setAttribute(e,t[e])),r};function $n(n){let t=n.querySelectorAll("[data-pulse-dots]");if(!t.length)return;let r=[];return t.forEach(e=>{let o="pulse-dots-liquid-"+ ++mo;e.setAttribute("data-pulse-dots-paused","");let i=De("svg",{class:"pulse-dots__svg",viewBox:"0 0 1000 1000","aria-hidden":"true"});i.style.setProperty("--pd-step",`${31.5}px`);let a=De("filter",{id:o,filterUnits:"userSpaceOnUse",x:0,y:0,width:1e3,height:1e3});a.append(De("feGaussianBlur",{in:"SourceGraphic",stdDeviation:lo.toFixed(2)}),De("feColorMatrix",{values:"1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 20 -10"}));let s=De("defs",{});s.appendChild(a);let l=De("rect",{width:1e3,height:1e3,fill:uo}),d=De("g",{filter:`url(#${o})`,fill:vo});for(let b=0;b<20;b++)for(let c=0;c<20;c++){if(!Yn(c,b))continue;let u=po.filter(T=>Yn(c+T.dx,b+T.dy)),h=u[Math.floor(Math.random()*u.length)],S=185+c*31.5+27.5625/2,P=185+b*31.5+27.5625/2,m=De("g",{transform:`rotate(${h.deg} ${S} ${P})`});m.style.setProperty("--anim-delay",`-${Math.floor(Math.random()*fo)}ms`),m.append(De("circle",{class:"pulse-dots__dot is--first",cx:S,cy:P,r:27.5625/2}),De("circle",{class:"pulse-dots__dot is--last",cx:S,cy:P,r:27.5625/2})),d.appendChild(m)}i.append(s,l,d),e.appendChild(i);let f=ScrollTrigger.create({trigger:e,start:"top bottom",end:"bottom top",onToggle:b=>e.toggleAttribute("data-pulse-dots-paused",!b.isActive)});e.toggleAttribute("data-pulse-dots-paused",!f.isActive),r.push(()=>{f.kill(),e.removeAttribute("data-pulse-dots-paused"),i.remove()})}),()=>r.forEach(e=>e())}var Mt=`#version 300 es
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
}`;var Qt=60,ho=1.5,xo=1,or=150,en=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);function ar(n){let t=n.querySelector("[data-dots-fx]");if(!t||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let r=document.createElement("canvas");r.setAttribute("aria-hidden","true"),Object.assign(r.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block"}),getComputedStyle(t).position==="static"&&(t.style.position="relative"),t.appendChild(r);let e=r.getContext("webgl2",{antialias:!1,alpha:!1,premultipliedAlpha:!1});if(!e){r.remove();return}let o=!!e.getExtension("EXT_color_buffer_float"),i=e.getExtension("KHR_parallel_shader_compile");function a(z,H){let F=e.createShader(z);return e.shaderSource(F,H),e.compileShader(F),F}let s=[];function l(z,H=jn){let F=e.createProgram(),J=a(e.VERTEX_SHADER,H),Q=a(e.FRAGMENT_SHADER,z);e.attachShader(F,J),e.attachShader(F,Q),e.bindAttribLocation(F,0,"aVertexPosition"),e.bindAttribLocation(F,1,"aTextureCoord"),e.linkProgram(F);let se={p:F,v:J,f:Q,loc:{}};return s.push(se),se}function d(z){let{p:H,v:F,f:J}=z;e.getProgramParameter(H,e.LINK_STATUS)||console.error("[dots-fx]",e.getProgramInfoLog(H),e.getShaderInfoLog(F),e.getShaderInfoLog(J));let Q=e.getProgramParameter(H,e.ACTIVE_UNIFORMS);for(let se=0;se<Q;se++){let $=e.getActiveUniform(H,se);z.loc[$.name]=e.getUniformLocation(H,$.name)}e.deleteShader(F),e.deleteShader(J)}let f={bg:l(Kn,Mt),shapes:Zn.map(z=>l(z,Jn)),trailSim:l(er,Mt),trail:l(Qn),blur:tr.map(z=>l(z)),bloom:nr.map(z=>l(z)),gmap:l(rr,Mt)},b=e.createVertexArray();e.bindVertexArray(b);let c=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,c),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,3,e.FLOAT,!1,0,0);let u=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,u),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,0,0);let h=[];function S(z,H,F=!1){let J=e.createTexture();e.bindTexture(e.TEXTURE_2D,J),F&&o?e.texImage2D(e.TEXTURE_2D,0,e.RGBA16F,z,H,0,e.RGBA,e.HALF_FLOAT,null):e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,z,H,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);let Q=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,Q),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,J,0),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT);let se={tex:J,fb:Q,w:z,h:H};return h.push(se),se}function P(){h.forEach(z=>{e.deleteTexture(z.tex),e.deleteFramebuffer(z.fb)}),h.length=0}function m(z,H,F,J){e.useProgram(z.p);let Q=H?H.w:r.width,se=H?H.h:r.height;e.bindFramebuffer(e.FRAMEBUFFER,H?H.fb:null),e.viewport(0,0,Q,se);let $=z.loc;$.uMVMatrix&&e.uniformMatrix4fv($.uMVMatrix,!1,en),$.uPMatrix&&e.uniformMatrix4fv($.uPMatrix,!1,en),$.uTextureMatrix&&e.uniformMatrix4fv($.uTextureMatrix,!1,en),$.uResolution&&e.uniform2f($.uResolution,Q,se),$.uArtboardResolution&&e.uniform2f($.uArtboardResolution,1920,1920),$.uAspectRatio&&e.uniform1f($.uAspectRatio,1),$.uMousePos&&e.uniform2f($.uMousePos,T.x,T.y),$.uIsMask&&e.uniform1i($.uIsMask,0),$.uParentTrackMouse&&e.uniform1f($.uParentTrackMouse,0);let Pe=0;Object.keys(F).forEach(fe=>{$[fe]&&(e.activeTexture(e.TEXTURE0+Pe),e.bindTexture(e.TEXTURE_2D,F[fe].tex),e.uniform1i($[fe],Pe),Pe++)}),Object.keys(J||{}).forEach(fe=>{if(!$[fe])return;let Re=J[fe];Array.isArray(Re)?e.uniform2f($[fe],Re[0],Re[1]):e.uniform1f($[fe],Re)}),e.drawArrays(e.TRIANGLE_STRIP,0,4)}let T={x:.5,y:.5},D={x:.5,y:.5},j=0,E=null,G=0;function V(){P();let z=Math.min(ho,window.devicePixelRatio||1),H=Math.max(1,Math.round(t.clientWidth*z)),F=Math.max(1,Math.round(t.clientHeight*z));r.width=H,r.height=F;let J=$=>[Math.max(1,Math.round(H*$)),Math.max(1,Math.round(F*$))];E={a:S(H,F),b:S(H,F),pp:[S(...J(.5),!0),S(...J(.5),!0)],trail:S(H,F),blur1:S(...J(1)),blur2:S(...J(1)),blur3:S(...J(1)),blur4:S(...J(1)),bth:S(...J(1)),bd1:S(...J(1)),bd2:S(...J(1)),bs1:S(...J(1)),bs2:S(...J(1)),bloom:S(H,F)},m(f.bg,E.a,{});let Q=E.a,se=E.b;f.shapes.forEach($=>{m($,se,{uBgTexture:Q});let Pe=Q;Q=se,se=Pe}),E.base=Q,G=0}function _(){if(!E)return;let z=E.pp[G],H=E.pp[1-G];m(f.trailSim,H,{uPingPongTexture:z},{uTime:j,uPreviousMousePos:[D.x,D.y]}),G=1-G,m(f.trail,E.trail,{uTexture:E.base,uPingPongTexture:H}),m(f.blur[0],E.blur1,{uTexture:E.trail}),m(f.blur[1],E.blur2,{uTexture:E.blur1}),m(f.blur[2],E.blur3,{uTexture:E.blur2}),m(f.blur[3],E.blur4,{uTexture:E.blur3});let F=E.blur4;m(f.bloom[0],E.bth,{uTexture:F}),m(f.bloom[1],E.bd1,{uTexture:E.bth}),m(f.bloom[2],E.bd2,{uTexture:E.bd1,uBgTexture:F}),m(f.bloom[3],E.bs1,{uTexture:E.bd2}),m(f.bloom[4],E.bs2,{uTexture:E.bs1,uBgTexture:F}),m(f.bloom[5],E.bloom,{uTexture:E.bs2,uBgTexture:F}),m(f.gmap,null,{uTexture:E.bloom},{uTime:0}),D.x=T.x,D.y=T.y}let C=or,N=_e((z,H)=>{let F=r.getBoundingClientRect();!F.width||!F.height||(T.x=(z-F.left)/F.width,T.y=1-(H-F.top)/F.height,C=0,q())}),W=null,I=0,A=!1;function X(z){if(!A||C>=or){W=null;return}if(W=requestAnimationFrame(X),z-I<1e3/Qt-1)return;let H=I?Math.min(z-I,100):1e3/Qt;I=z,j+=xo*(H/(1e3/Qt)),_(),C++}function q(){U&&A&&!W&&(D.x=T.x,D.y=T.y,I=0,W=requestAnimationFrame(X))}let y=new IntersectionObserver(([z])=>{A=z.isIntersecting,A?q():W&&(cancelAnimationFrame(W),W=null)});y.observe(t);let x=null,v=new ResizeObserver(()=>{clearTimeout(x),x=setTimeout(()=>{U&&(V(),_())},60)});v.observe(t);let U=!1,R=null;function ee(){R=null,s.forEach(d),U=!0,V(),_()}function te(){s.every(z=>e.getProgramParameter(z.p,i.COMPLETION_STATUS_KHR))?ee():R=requestAnimationFrame(te)}return i?R=requestAnimationFrame(te):ee(),function(){R&&cancelAnimationFrame(R),W&&cancelAnimationFrame(W),W=null,clearTimeout(x),y.disconnect(),v.disconnect(),N(),P(),s.forEach(F=>e.deleteProgram(F.p)),e.deleteBuffer(c),e.deleteBuffer(u),e.deleteVertexArray(b);let H=e.getExtension("WEBGL_lose_context");H&&H.loseContext(),r.remove()}}var bo="#BBC0C8",Po="#FFFFFF";var tn='"Suisseintl Book", Arial, sans-serif';var ir=[{r:650,start:-47.2},{r:625,start:-2.2},{r:600,start:147.8},{r:575,start:-32.2},{r:550,start:27.8}],yo=3,Eo=1.325,mt=5,To=.4,sr=20,wo=2;function cr(n){let t=n.querySelectorAll("[data-text-rings]");if(!t.length)return;let r=[],e=gsap.parseEase("power1.inOut"),o=i=>{let a=(i%mt+mt)%mt/mt;return a<.4?1-e(a/.4):a<.6?0:e((a-.6)/.4)};return t.forEach(i=>{let a=(i.getAttribute("data-text")||"").trim();if(!a)return;let s=Array.from(Array(yo).fill(a).join(" ").toUpperCase()),l=window.matchMedia("(prefers-reduced-motion: reduce)").matches,d=document.createElement("canvas");d.setAttribute("aria-hidden","true"),Object.assign(d.style,{display:"block",width:"100%",height:"100%"}),i.appendChild(d);let f=d.getContext("2d"),b=[],c=0,u=new Map,h=2;function S(){f.font=`24px ${tn}`,b=s.map(I=>f.measureText(I).width),c=(3363-b.reduce((I,A)=>I+A,0))/(s.length-1)}let P=null;function m(){u=new Map,f.font=`24px ${tn}`;let W=24,I=24*.35,A=[...new Set(s)].filter(x=>x!==" ").map(x=>({ch:x,w:f.measureText(x).width})),X=Math.ceil((W+I+h*2)*T),q=0;A.forEach(x=>{x.sx=q,x.sw=Math.ceil((x.w+h*2)*T),q+=x.sw+2}),P=document.createElement("canvas"),P.width=Math.max(1,q),P.height=Math.max(1,X);let y=P.getContext("2d");y.font=`${24*T}px ${tn}`,y.fillStyle=Po,y.textBaseline="alphabetic",A.forEach(x=>{y.fillText(x.ch,x.sx+h*T,(h+W)*T),u.set(x.ch,{sx:x.sx,sw:x.sw,x:-x.w/2-h,y:-W-h,w:x.sw/T,h:X/T})})}let T=1;function D(){let W=Math.min(wo,window.devicePixelRatio||1),I=i.clientWidth;d.width=Math.max(1,Math.round(I*W)),d.height=Math.max(1,Math.round(i.clientHeight*W)),T=d.width/1920}let j=0;function E(){f.setTransform(1,0,0,1,0,0),f.fillStyle=bo,f.fillRect(0,0,d.width,d.height);let W=l?0:e(j%sr/sr)*Math.PI*2;ir.forEach((I,A)=>{let X=ir.length-1-A,q=l?0:o(j-mt+X*To),y=c+q*Eo*24,x=2*Math.PI*I.r,v=I.start*Math.PI/180+W,U=0;for(let R=0;R<s.length;R++){let ee=b[R];if(U+ee>x)break;let te=u.get(s[R]);if(te){let z=v+(U+ee/2)/I.r,H=Math.cos(z),F=Math.sin(z);f.setTransform(-F*T,H*T,-H*T,-F*T,(960+I.r*H)*T,(960+I.r*F)*T),f.drawImage(P,te.sx,0,te.sw,P.height,te.x,te.y,te.w,te.h)}U+=ee+y}})}let G=(W,I)=>{j+=I/1e3,E()},V=!1,_=()=>{!V&&!l&&(V=!0,gsap.ticker.add(G))},C=()=>{V&&(V=!1,gsap.ticker.remove(G))},O=new ResizeObserver(()=>{D(),m(),E()});O.observe(i),D(),S(),m(),E(),document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>{S(),m(),E()});let N=ScrollTrigger.create({trigger:i,start:"top bottom",end:"bottom top",onToggle:W=>W.isActive?_():C()});N.isActive&&_(),r.push(()=>{C(),N.kill(),O.disconnect(),d.remove()})}),()=>r.forEach(i=>i())}var Ze={radius:4,ease:.12,followEase:.2,ragged:.6,maxSide:.85},lr=n=>{let t=Math.sin(n*127.1+311.7)*43758.5453;return t-Math.floor(t)},So=n=>{let t=Math.floor(n),r=n-t,e=r*r*(3-2*r);return lr(t)*(1-e)+lr(t+1)*e};function ur(n){let t=n.querySelector("[data-type-field]");if(!t||!window.matchMedia("(min-width: 992px) and (hover: hover) and (pointer: fine)").matches)return;let r=t.getAttribute("data-text");if(!r||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let e=t.parentElement,o=[],i=null,a=0,s=18,l=0,d=0,f=0,b=-1e5,c=-1e5,u=!1,h=!1;function S(){i&&i.revert(),t.textContent="";let C=getComputedStyle(t);a=parseFloat(C.paddingTop),s=parseFloat(C.lineHeight),l=t.offsetHeight;let O=Math.max(1,Math.floor((l-a-parseFloat(C.paddingBottom))/s)),N=document.createDocumentFragment();for(let W=0;W<O;W++){let I=document.createElement("div");I.className="type-field__row",I.textContent=r,N.appendChild(I)}t.appendChild(N),t.setAttribute("aria-hidden","true"),i=SplitText.create(t.children,{type:"chars",charsClass:"type-field__char",aria:"hidden",autoSplit:!0,onSplit(){o=[...t.children].map((W,I)=>({chars:W.querySelectorAll(".type-field__char"),cur:o[I]?o[I].cur:0,drawn:0}))}})}function P(C){let O=Math.max(0,Math.min(C.chars.length,Math.round(C.cur)));if(O===C.drawn)return;let N=Math.min(O,C.drawn),W=Math.max(O,C.drawn);for(let I=N;I<W;I++)C.chars[I].style.visibility=I<O?"visible":"hidden";C.drawn=O}function m(C,O){if(!o.length)return;let N=Math.min(O,50)/16.667,W=x=>1-Math.pow(1-x,N),I=ve.scroll,A=Math.min(Math.max(d-I,0),f-I-l);c+=(b-A-a-c)*W(Ze.followEase);let X=Math.floor(c/s),q=I*.004,y=u&&b>=d-I&&b<=f-I;for(let x=0;x<o.length;x++){let v=o[x],U=v.chars.length,R=Math.abs(x-X),ee=0;if(y){if(R===0)ee=U;else if(R<=Ze.radius){let te=1-R/(Ze.radius+1);ee=1+Math.min(Ze.maxSide,te*(1-Ze.ragged/2+Ze.ragged*So(x*1.3+q)))*(U-1)}}v.cur+=(ee-v.cur)*W(Ze.ease),P(v)}}function T(){h||(gsap.ticker.add(m),h=!0)}function D(){h&&(gsap.ticker.remove(m),h=!1)}let j=_e((C,O)=>{c<-1e4&&(c=O),b=O,u=!0}),E=()=>{u=!1};document.documentElement.addEventListener("mouseleave",E),S();let G=ScrollTrigger.create({trigger:e,start:"top bottom",end:"bottom top",onRefresh(C){d=C.start+window.innerHeight,f=C.end},onToggle(C){C.isActive?T():D()}});G.isActive&&T();let V,_=()=>{clearTimeout(V),V=setTimeout(()=>{Math.floor((t.offsetHeight-a-parseFloat(getComputedStyle(t).paddingBottom))/s)!==o.length&&(S(),ScrollTrigger.refresh())},150)};return window.addEventListener("resize",_),function(){D(),clearTimeout(V),j(),document.documentElement.removeEventListener("mouseleave",E),window.removeEventListener("resize",_),G.kill(),i&&i.revert(),t.textContent="",t.removeAttribute("aria-hidden")}}var vr={duration:.5,ease:"power3"};function dr(n){let t=n.querySelectorAll("[data-cursor-label]");if(!t.length||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let r=[];if(t.forEach(e=>{let o=e.querySelector("[data-cursor-label-item]");if(!o)return;let i=gsap.quickTo(o,"x",vr),a=gsap.quickTo(o,"y",vr),s=0,l=0,d=!1,f=new ResizeObserver(()=>{s=o.offsetWidth,l=o.offsetHeight});f.observe(o),s=o.offsetWidth,l=o.offsetHeight;let c=_e((h,S)=>{let P=e.getBoundingClientRect();if(!(h>=P.left&&h<=P.right&&S>=P.top&&S<=P.bottom)){d&&(d=!1,e.dispatchEvent(new CustomEvent("cursorlabel:leave")));return}let T=gsap.utils.clamp(0,Math.max(0,P.width-s),h-P.left-s/2),D=gsap.utils.clamp(0,Math.max(0,P.height-l),S-P.top-l/2);if(!d){d=!0,i(T,T),a(D,D),e.dispatchEvent(new CustomEvent("cursorlabel:enter"));return}i(T),a(D)}),u=()=>{d&&(d=!1,e.dispatchEvent(new CustomEvent("cursorlabel:leave")))};document.documentElement.addEventListener("mouseleave",u),r.push(()=>{c(),document.documentElement.removeEventListener("mouseleave",u),f.disconnect(),gsap.killTweensOf(o),gsap.set(o,{clearProps:"transform"})})}),!!r.length)return()=>r.forEach(e=>e())}var Ao=["#555555","#727272","#838383","#B1B1B1","#D3D3D3","#E5E5E5"],Co=["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","0","1","2","3","4","5","6","7","8","9","<",">","%","&","@","!","#","$","^","*","(",")","-","_","+","=","{","}","[","]","|","\\",":",";",'"',"?","/","~","`"],Mo="#FFFFFF";var fr="power3.out";function pr(n){let t=n.querySelectorAll("[data-scramble-hover] [data-split]");if(!t.length||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let r=[];return t.forEach(e=>{let o=[],i=[],a=[];function s(){if(i.length&&i[0].isConnected)return;let b=e.querySelectorAll(":scope > div > div");o=(b.length?[...b]:[e]).map(u=>SplitText.create(u,{type:"chars",aria:"none"})),i=o.flatMap(u=>u.chars),a=b.length?[...e.children].map(u=>({el:u,overflow:u.style.overflow})):[],i.forEach(u=>{u.dataset.orig=u.textContent})}function l(b){b.textContent=b.dataset.orig,b.style.border=""}let d=()=>{s(),a.forEach(c=>{c.el.style.overflow="visible"});let b=(i.length-1)/2;i.forEach((c,u)=>{gsap.to(c,{color:Mo,ease:fr,duration:.3,delay:Math.abs(u-b)*.03,overwrite:"auto",onStart:()=>{let h=gsap.utils.random(["0","1"]),S=gsap.utils.random(["0","1","2"]);h==1&&(c.textContent=gsap.utils.random(Co)),S==1&&(c.style.border=`1px solid ${gsap.utils.random(Ao)}`)}})})},f=()=>{if(!i.length)return;let b=getComputedStyle(e).color,c=(i.length-1)/2;a.forEach(u=>{u.el.style.overflow=u.overflow}),i.forEach((u,h)=>{gsap.to(u,{color:b,ease:fr,duration:.3,delay:Math.abs(h-c)*.03,overwrite:"auto",onStart:()=>l(u)})})};e.addEventListener("mouseenter",d),e.addEventListener("mouseleave",f),r.push(()=>{e.removeEventListener("mouseenter",d),e.removeEventListener("mouseleave",f),gsap.killTweensOf(i),o.forEach(b=>b.revert()),o=[],i=[],a=[]})}),()=>r.forEach(e=>e())}var mr="http://www.w3.org/2000/svg";var Ro=[[1,0],[0,1],[2,1],[0,2],[2,2],[1,3]],gr=[[0,[4,4,4]],[0,[6,6,6]],[0,[4,4,5]],[0,[6,6,7]],[1,[3,4,4]],[1,[5,5,5]],[1,[7,7,7]],[1,[5,5,6]],[2,[3,4,4]],[2,[5,5,5]],[2,[7,7,7]],[2,[5,5,6]],[3,[3,4,4]],[3,[5,5,5]],[3,[7,7,7]],[3,[5,5,6]]],Fo=[{4:[30,480]},{5:[0,500],6:[60,460],7:[20,520]}],zo=.5,hr=new WeakMap;function xr(n){let t=Array.from(n.querySelectorAll("[data-info-logo]"));if(!t.length)return function(){};let r=t.map(function(e){let o=document.createElementNS(mr,"svg");o.setAttribute("aria-hidden","true"),o.setAttribute("fill","currentColor"),o.style.cssText="display:block;position:absolute;left:0;top:-100lvh;width:100%;height:calc(100% + 100lvh);overflow:hidden;pointer-events:none";let i=document.createElementNS(mr,"path");o.appendChild(i),e.insertBefore(o,e.firstChild);let a={svg:o,m:gr.map(function([s,l]){return{x:l[0]*170,y:s*170}}),o:Ro.map(function([s,l]){return{x:s*170,y:l*170}}),lift:{v:0},liftPx:0,size:{w:0,top:0},dirty:!0};return a.measure=function(){let s=e.getBoundingClientRect(),l=o.getBoundingClientRect();a.size.w=s.width,a.size.top=s.top-l.top,a.dirty=!0},a.draw=function(){let s=a.size.w/1360,l=(170*s).toFixed(2),d=a.lift.v*a.liftPx,f="",b=function(c,u){f+="M"+(c.x*s).toFixed(2)+" "+(a.size.top+c.y*s-u).toFixed(2)+"h"+l+"v"+l+"h-"+l+"Z"};a.m.forEach(function(c){b(c,0)}),a.o.forEach(function(c){b(c,d)}),i.setAttribute("d",f)},a.render=function(){a.dirty&&(a.dirty=!1,a.draw())},a.observer=new ResizeObserver(a.measure),a.observer.observe(e),gsap.ticker.add(a.render),hr.set(e,a),a});return function(){r.forEach(function(e){e.observer.disconnect(),gsap.ticker.remove(e.render),e.svg.remove()})}}function br(n){let t=Array.from(n.querySelectorAll("[data-info-logo]"));if(!t.length)return function(){};let r=gsap.matchMedia();return r.add("(min-width: 1280px)",function(){t.filter(function(e){return e.getClientRects().length}).forEach(Lo)}),function(){r.revert()}}function Lo(n){let t=n.parentElement,r=hr.get(n);if(!r)return;let e=Array.from(n.querySelectorAll("[data-info-logo-layer]")),o=function(){r.dirty=!0};function i(){return n.offsetWidth/1360}function a(){let u=document.querySelector("[data-menu-status]"),h=u?u.getBoundingClientRect().bottom:0;return Math.max(window.innerHeight-t.offsetHeight,h)}function s(){let u=n.getBoundingClientRect(),h=t.getBoundingClientRect();return Math.ceil(a()+(u.bottom-h.top))}let l=gsap.timeline({paused:!0,onUpdate:o});Fo.forEach(function(u,h){gr.forEach(function([,S],P){if(S[h]===S[h+1])return;let[m,T]=u[S[h+1]];l.fromTo(r.m[P],{x:S[h]*170},{x:S[h+1]*170,duration:T,ease:"sine.inOut",immediateRender:!1},m)})});let d=gsap.timeline({paused:!0}),f=l.duration();e.forEach(function(u,h){d.set(u,{visibility:"visible"},f+(1+1*h)*170)}),d.to({},{duration:e.length?340:0},Math.max(d.duration(),f));let b=function(){return Math.max(d.duration(),f)},c=ScrollTrigger.create({trigger:t,start:function(){return"clamp(top "+a()+"px)"},end:function(){return"+="+(s()+b()*i())},pin:!0,onRefresh:function(){r.measure(),r.liftPx=s()}});gsap.fromTo(r.lift,{v:0},{v:1,ease:"none",immediateRender:!1,onUpdate:o,scrollTrigger:{trigger:t,start:function(){return c.start},end:function(){return c.start+s()},scrub:!0}}),ScrollTrigger.create({animation:l,trigger:t,start:function(){return c.start+s()},end:function(){return c.start+s()+f*i()},scrub:zo}),e.length&&ScrollTrigger.create({animation:d,trigger:t,start:function(){return c.start+s()},end:function(){return c.start+s()+d.duration()*i()},scrub:!0})}function nn(n,t){let r=null;ie(Cn(n)),ie(Xn(n)),ie(pr(n)),ie(Gn(n)),ie(In(n)),ie(xr(n)),ie(Mn(n));let e=document.querySelector("[data-load-wrap]");return e&&(r=t&&!sessionStorage.getItem("visited")?Rn(n):null,r?ie(function(){r.kill()}):(gsap.set(e,{display:"none"}),gsap.set("[data-load-reset]",{autoAlpha:1}))),ie(Ln(n)),ie(Dn(n)),ie(Pt(n)),bt(n),ie(Un(n)),r}function Rt(n){if(ie(Wn(n)),ie(br(n)),ie(On(n)),n.querySelector("[data-flip-element]")){let t=gsap.matchMedia();t.add("(min-width: 992px)",()=>kn(n)),ie(()=>t.revert())}ie(at(n.querySelector("[data-type-field]"),()=>ur(n))),ie(dr(n)),ie(at(n.querySelector("[data-pulse-dots]"),()=>$n(n))),ie(ar(n)),ie(cr(n)),ScrollTrigger.sort()}var Do={lines:{duration:.8,stagger:.08},words:{duration:.6,stagger:.06},chars:{duration:.4,stagger:.01}};function Ft(n){var t=[];return n.querySelectorAll("[data-split]").forEach(function(r){var e=r.dataset.splitReveal||"lines",o=e==="lines"?"lines":e==="words"?"lines, words":"lines, words, chars";t.push(SplitText.create(r,{type:o,mask:"lines",autoSplit:!0,reduceWhiteSpace:!1,aria:e==="lines"?"none":"auto",deepSlice:!1,onSplit:function(i){gsap.set(r,{autoAlpha:1});var a=Do[e],s={yPercent:110,duration:a.duration,stagger:a.stagger,ease:"expo.out"};return r._splitInVP===void 0&&(r._splitInVP=ScrollTrigger.isInViewport(r)),r._splitInVP?s.delay=.5:s.scrollTrigger={trigger:r,start:"clamp(top 75%)",once:!0},gsap.from(i[e],s)}}))}),function(){t.forEach(function(r){r.revert()})}}var wr=Ir(Pr());var yr=window.matchMedia("(prefers-reduced-motion: reduce)"),an=.9;function Er(n){let t=document.querySelector("[data-transition-wrap]"),r=t&&t.querySelector("[data-transition-dark]"),e=gsap.timeline({onComplete:()=>{n.remove(),t&&gsap.set(t,{clearProps:"zIndex"})}});if(yr.matches||!r)return e.set(n,{autoAlpha:0});e.set(t,{zIndex:2}),e.fromTo(r,{autoAlpha:0},{autoAlpha:xt,duration:an,ease:Le},0);let o=gsap.getProperty(n,"y");return e.fromTo(n,{y:o},{y:o-window.innerHeight*.25,duration:an,ease:Le},0),e.set(r,{autoAlpha:0}),e}function sn(n,t,r="100vh"){let e=gsap.timeline();return yr.matches?e.set(n,{autoAlpha:1}):(e.set(n,{zIndex:3},0),e.fromTo(n,{y:r},{y:"0vh",duration:an,ease:Le},0)),e.add("pageReady"),e.call(function(){gsap.set(n,{clearProps:"zIndex"}),t(n)},null,"pageReady"),new Promise(o=>{e.call(o,null,"pageReady")})}function cn(n,t,r){let e=document.querySelector("[data-transition-wrap]"),o=e&&e.querySelector("[data-transition-dark]");e&&gsap.set(e,{zIndex:2}),gsap.set(n,{position:"relative"});let i=sn(n,t,r);return document.documentElement.classList.add("is--entered"),i.then(function(){o&&gsap.set(o,{autoAlpha:0}),e&&gsap.set(e,{clearProps:"zIndex"})})}var Je=null,ln=!1;function un(n){gsap.set(n,{clearProps:"position,top,left,right,transform"}),window.scrollTo(0,0),ve.scrollTo(0,{immediate:!0,force:!0}),ve.resize()}function Uo(n){let t=n.querySelector("h1")||n;t.hasAttribute("tabindex")||t.setAttribute("tabindex","-1"),t.focus({preventScroll:!0})}var Tr={sync:!0,beforeLeave(n){ln=qt({keepCurtain:!0}),ve.stop(),Je||(Je=Bt()),ScrollTrigger.getAll().forEach(function(t){t.kill(!1)}),gsap.set(n.current.container,{y:-window.scrollY}),window.scrollTo(0,0),ve.scrollTo(0,{immediate:!0,force:!0})},beforeEnter(n){Je||(Je=Bt()),gsap.set(n.next.container,{position:"fixed",top:0,left:0,right:0}),gn(),nn(n.next.container,!1)},leave(n){return Er(n.current.container,n.next.container)},enter(n){return ln&&(fn(),ln=!1),ie(Ft(n.next.container)),sn(n.next.container,un)},afterLeave(){Je&&(Je(),Je=null)},afterEnter(n){hn(n),Rt(n.next.container),ve.start(),ScrollTrigger.refresh(),Uo(n.next.container)}};document.addEventListener("DOMContentLoaded",function(){barba.use(wr.default),barba.init({preventRunning:!0,timeout:7e3,prevent:function({el:n}){if(!n||!n.href)return!1;let t=new URL(n.href,location.href);return!!t.hash&&t.pathname===location.pathname},transitions:[{name:"default",...Tr,once(n){let t=document.querySelector("[data-menu-status]");pn(),mn(),t&&(bt(t),Pt(t)),document.querySelector("[data-load-wrap]")||sessionStorage.setItem("visited","1");let r=n.next.container,e=nn(r,!0);e?(e.pause(0),requestAnimationFrame(function(){requestAnimationFrame(function(){gsap.ticker.lagSmoothing(50,17),e.play()})}),e.call(function(){let o=document.querySelector("[data-load-bg]");ie(Ft(r)),cn(r,function(i){un(i),Rt(i),ScrollTrigger.refresh(),gsap.delayedCall(0,function(){gsap.ticker.lagSmoothing(0),ve.start()})},o?o.offsetHeight:void 0)},null,"hideContent")):(ve.stop(),requestAnimationFrame(function(){requestAnimationFrame(function(){gsap.ticker.lagSmoothing(50,17),ie(Ft(r)),cn(r,function(o){un(o),Rt(o),ScrollTrigger.refresh(),gsap.delayedCall(0,function(){gsap.ticker.lagSmoothing(0),ve.start()})})})}))}},{name:"self",...Tr}]}),window.addEventListener("pageshow",function(n){n.persisted&&ScrollTrigger.refresh()})});})();
