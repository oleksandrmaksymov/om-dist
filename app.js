(()=>{var Rr=Object.create;var dn=Object.defineProperty;var Fr=Object.getOwnPropertyDescriptor;var zr=Object.getOwnPropertyNames;var Lr=Object.getPrototypeOf,Dr=Object.prototype.hasOwnProperty;var kr=(n,t)=>()=>(t||n((t={exports:{}}).exports,t),t.exports);var Ur=(n,t,r,e)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of zr(t))!Dr.call(n,o)&&o!==r&&dn(n,o,{get:()=>t[o],enumerable:!(e=Fr(t,o))||e.enumerable});return n};var Ir=(n,t,r)=>(r=n!=null?Rr(Lr(n)):{},Ur(t||!n||!n.__esModule?dn(r,"default",{value:n,enumerable:!0}):r,n));var Pr=kr((on,an)=>{(function(n,t){typeof on=="object"&&typeof an!="undefined"?an.exports=t():typeof define=="function"&&define.amd?define(t):(n||self).barbaPrefetch=t()})(on,function(){var n=window.requestIdleCallback||function(t){var r=Date.now();return setTimeout(function(){t({didTimeout:!1,timeRemaining:function(){return Math.max(0,50-(Date.now()-r))}})},1)};return new((function(){function t(){this.name="@barba/prefetch",this.version="2.2.0",this.barba=void 0,this.logger=void 0,this.observer=void 0,this.root=void 0,this.timeout=void 0,this.limit=void 0,this.toPrefetch=new Set}var r=t.prototype;return r.install=function(e,o){var i=o===void 0?{}:o,a=i.root,s=a===void 0?document.body:a,d=i.timeout,u=d===void 0?2e3:d,l=i.limit,p=l===void 0?0:l;this.logger=new e.Logger(this.name),this.logger.info(this.version),this.barba=e,this.root=s,this.timeout=u,this.limit=p},r.init=function(){var e=this;this.barba.prefetchIgnore?this.logger.warn("barba.prefetchIgnore is enabled"):this.barba.cacheIgnore?this.logger.warn("barba.cacheIgnore is enabled"):(this.observer=new IntersectionObserver(function(o){o.forEach(function(i){if(i.isIntersecting){var a=i.target,s=e.barba.url.getAbsoluteHref(e.barba.dom.getHref(a));e.toPrefetch.has(s)&&(e.observer.unobserve(a),e.barba.cache.has(s)?e.barba.cache.update(s,{action:"prefetch"}):e.barba.cache.set(s,e.barba.request(s,e.barba.timeout,e.barba.onRequestError.bind(e.barba,"barba"),e.barba.cache,e.barba.headers).catch(function(d){e.logger.error(d)}),"prefetch","pending"))}})}),this.observe(),this.barba.hooks.after(this.observe,this))},r.observe=function(){var e=this;n(function(){var o=Array.from(e.root.querySelectorAll("a"));e.limit>0&&(o=o.slice(0,e.limit)),o.forEach(function(i){var a=i,s=e.barba.dom.getHref(a);e.barba.cache.has(s)||e.barba.prevent.checkHref(s)||e.barba.prevent.checkLink(a,{},s)||(e.observer.observe(i),e.toPrefetch.add(s))})},{timeout:this.timeout})},t})())})});gsap.registerPlugin(ScrollTrigger,Flip,SplitText,CustomEase);CustomEase.create("loader","0.65, 0.01, 0.05, 0.99");CustomEase.create("osmo","0.625, 0.05, 0, 1");ScrollTrigger.config({ignoreMobileResize:!0});var ve=new Lenis({lerp:.08,wheelMultiplier:1});ve.on("scroll",ScrollTrigger.update);gsap.ticker.add(n=>{ve.raf(n*1e3)});gsap.ticker.lagSmoothing(0);var _t=[],Ot=!1;function Vt(){return Ot}function ie(n){typeof n=="function"&&_t.push(n)}function Bt(){let n=_t,t=ScrollTrigger.getAll();return _t=[],Ot=!0,function(){n.forEach(function(e){try{e()}catch(o){console.error(o)}}),t.forEach(function(e){e.kill()}),window._flipProgress=0,Ot=!1}}var Hr="0.7, 0.05, 0.13, 1";CustomEase.create("parallax",Hr);var Le="parallax",xt=.8;var _r="polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",fn="polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",Xe=null,qt=function(){return!1};function pn(){Xe&&gsap.timeline().to(Xe,{clipPath:fn,duration:.9,ease:Le,overwrite:!0},0).fromTo(Xe,{filter:"brightness(1)"},{filter:"brightness("+(1-xt)+")",duration:.9,ease:Le},0).set(Xe,{clearProps:"filter"})}function mn(){let n=document.querySelector("[data-menu-button]"),t=document.querySelector("[data-menu-status]");if(!n||!t)return;Xe=t.querySelector(".nav-bg"),n.setAttribute("aria-expanded","false"),n.setAttribute("aria-controls","mobile-navigation"),t.setAttribute("id","mobile-navigation"),t.setAttribute("role","navigation"),t.setAttribute("aria-label","Main navigation");function r(o){t.dataset.menuStatus=o?"open":"closed",n.setAttribute("aria-expanded",o),o?(ve.stop(),document.body.style.overflow="hidden"):(ve.start(),document.body.style.overflow="")}function e(o){Xe&&gsap.to(Xe,{clipPath:o?_r:fn,duration:.9,ease:Le,overwrite:!0})}n.addEventListener("click",function(){let o=t.dataset.menuStatus!=="open";r(o),e(o)}),qt=function(o){return t.dataset.menuStatus!=="open"?!1:(r(!1),o&&o.keepCurtain||e(!1),!0)}}function gn(){window.matchMedia("(hover: hover)").matches&&(document.addEventListener("mouseenter",function(n){var t=n.target.closest&&n.target.closest(".heading-link");t&&(t.style.animation="none",t.offsetHeight,t.style.animation="heading-swipe-out 0.8s cubic-bezier(0.525, 0, 0, 1)")},!0),document.addEventListener("mouseleave",function(n){var t=n.target.closest&&n.target.closest(".heading-link");t&&(t.style.animation="none",t.offsetHeight,t.style.animation="heading-swipe-in 0.8s cubic-bezier(0.525, 0, 0, 1)")},!0))}function hn(){let n=function(r){return r.replace(/\/$/,"")||"/"},t=n(location.pathname);document.querySelectorAll("[data-menu-status] a[href]").forEach(function(r){let e=new URL(r.href,location.href),o=e.origin===location.origin&&n(e.pathname)===t&&!e.hash;r.classList.toggle("w--current",o),o?r.setAttribute("aria-current","page"):r.removeAttribute("aria-current")})}function xn(n){let r=new DOMParser().parseFromString(n.next.html,"text/html").documentElement.getAttribute("data-wf-page");if(r&&document.documentElement.setAttribute("data-wf-page",r),window.Webflow){window.Webflow.destroy(),window.Webflow.ready();let e=window.Webflow.require("ix2");e&&e.init()}}function bt(n){let t=n.querySelectorAll(".copy-email-button");if(!t.length)return;let r=o=>{let i=o.getAttribute("data-copy-email")||o.querySelector("[data-copy-email-element]").textContent.trim();if(!i)return;let a=()=>{window.location.href="mailto:"+i};if(!navigator.clipboard||!navigator.clipboard.writeText){a();return}navigator.clipboard.writeText(i).then(()=>{o.setAttribute("data-copy-button","copied"),o.setAttribute("aria-label","Email copied to clipboard!")},a)},e=o=>{(o.type==="click"||o.type==="keydown"&&(o.key==="Enter"||o.key===" "))&&(o.preventDefault(),r(o.currentTarget))};t.forEach(o=>{o.addEventListener("click",e),o.addEventListener("keydown",e),o.addEventListener("mouseleave",()=>{o.removeAttribute("data-copy-button"),o.blur(),o.setAttribute("aria-label","Copy email to clipboard")}),o.addEventListener("blur",()=>{o.removeAttribute("data-copy-button"),o.setAttribute("aria-label","Copy email to clipboard")})})}function Pt(n){let t=n.querySelector("[data-clock]");if(!t)return;function r(){let o=new Date,i=o.toLocaleTimeString("en-GB",{timeZone:"Europe/Kyiv",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1}),s=o.toLocaleString("en-GB",{timeZone:"Europe/Kyiv",timeZoneName:"short"}).split(" ").pop();t.textContent=i+" "+s}r();let e=setInterval(r,1e3);return function(){clearInterval(e)}}function at(n,t,r="100% 0px"){if(!n)return;let e=!1,o=null,i=new IntersectionObserver(a=>{e||!a.some(s=>s.isIntersecting)||(e=!0,i.disconnect(),o=t())},{rootMargin:r});return i.observe(n),()=>{i.disconnect(),typeof o=="function"&&o()}}var $e={x:0,y:0,known:!1};window.addEventListener("pointermove",n=>{$e.x=n.clientX,$e.y=n.clientY,$e.known=!0},{passive:!0});function yt(){return $e}function _e(n){let t=e=>n(e.clientX,e.clientY),r=()=>{$e.known&&n($e.x,$e.y)};return window.addEventListener("pointermove",t,{passive:!0}),window.addEventListener("scroll",r,{passive:!0}),function(){window.removeEventListener("pointermove",t),window.removeEventListener("scroll",r)}}var je=new Map,bn=new WeakMap,Gt=new Map;function Pn(n,t,r){var e=512,o=Math.min(e/t.w,e/t.h)*.9;n.save(),n.translate((e-t.w*o)/2,(e-t.h*o)/2),n.scale(o,o),n.fillStyle="white";for(var i=0;i<t.shapes.length;i++){var a=t.shapes[i];a.t==="path"?n.fill(new Path2D(a.d)):a.t==="rect"?n.fillRect(a.x,a.y,a.w,a.h):(n.beginPath(),n.arc(a.cx,a.cy,a.r,0,Math.PI*2),n.fill())}n.restore();for(var s=n.getImageData(0,0,e,e).data,d=new Uint32Array(e*e),u=0,l=0;l<e*e;l++)s[l*4+3]>30&&(d[u++]=l);if(!u)return new Float32Array(0);for(var p=new Float32Array(r*4),c=0;c<r;c++){var m=d[Math.floor(Math.random()*u)],b=m%e,w=(m-b)/e,S=s[m*4+3]/255,x=c*4;p[x]=(b-e/2)*1.2+(Math.random()-.5)*1.65,p[x+1]=-(w-e/2)*1.2+(Math.random()-.5)*1.65,p[x+2]=(Math.random()-.5)*37*S,p[x+3]=S}return p}function yn(n){for(var t=Math.PI*2,r=n.length/4,e=new Float32Array(r*4),o=new Float32Array(r*4),i=0;i<r;i++){var a=i*4;e[a]=n[a],e[a+1]=n[a+1]+40,e[a+2]=n[a+2],o[a]=n[a],o[a+1]=n[a+1],o[a+2]=n[a+2],o[a+3]=i*.01%t}return{init:e,tgt:o}}function Wt(n,t){for(var r=Math.PI*2,e=n*n,o=new Float32Array(e*4),i=new Float32Array(e*4),a=new Float32Array(t*2),s=0;s<e;s++){var d=s*1.37,u=s*4;o[u]=d%r,o[u+1]=d*.7%r,o[u+2]=d*2.3%r,o[u+3]=d*1.5%r,i[u]=d*1.1%r,i[u+1]=(s*2654435761&65535)/65535,i[u+2]=(s*48271&65535)/65535,i[u+3]=(s*16807&65535)/65535,s<t&&(a[s*2]=(s%n+.5)/n,a[s*2+1]=(Math.floor(s/n)+.5)/n)}return{p1:o,p2:i,ref:a}}var Or="var R="+Pn+",P="+yn+",S="+Wt+';self.onmessage=function(e){var m=e.data,o={id:m.id},t=[];try{if(m.geo){o.pts=R(new OffscreenCanvas(512,512).getContext("2d"),m.geo,m.count);t.push(o.pts.buffer);if(o.pts.length){var q=P(o.pts);o.init=q.init;o.tgt=q.tgt;t.push(q.init.buffer,q.tgt.buffer);}}if(m.W){var s=S(m.W,m.count);o.p1=s.p1;o.p2=s.p2;o.ref=s.ref;t.push(s.p1.buffer,s.p2.buffer,s.ref.buffer);}}catch(x){o.error=String(x);t=[];}self.postMessage(o,t);};',Oe=null,ft=new Map,Vr=1;function En(n){if(Oe===null)try{if(typeof Worker=="undefined"||typeof OffscreenCanvas=="undefined")throw new Error("no worker");Oe=new Worker(URL.createObjectURL(new Blob([Or],{type:"text/javascript"}))),Oe.onmessage=function(t){var r=ft.get(t.data.id);r&&(ft.delete(t.data.id),t.data.error?r.reject(new Error(t.data.error)):r.resolve(t.data))},Oe.onerror=function(t){t&&t.preventDefault&&t.preventDefault(),Oe=!1,ft.forEach(function(r){r.reject(new Error("worker error"))}),ft.clear()}}catch(t){Oe=!1}return Oe?new Promise(function(t,r){var e=Vr++;ft.set(e,{resolve:t,reject:r}),n.id=e,Oe.postMessage(n)}):Promise.reject(new Error("no worker"))}function Br(n){var t=new DOMParser().parseFromString(n,"image/svg+xml"),r=t.querySelector("svg");if(!r)return null;var e=parseFloat(r.getAttribute("width")||512),o=parseFloat(r.getAttribute("height")||512),i=r.getAttribute("viewBox");if(i){var a=i.split(/[\s,]+/);e=+a[2],o=+a[3]}var s=[];return t.querySelectorAll("path,rect,circle").forEach(function(d){var u=function(p){return+d.getAttribute(p)||0};if(d.tagName==="path"){var l=d.getAttribute("d");l&&s.push({t:"path",d:l})}else d.tagName==="rect"?s.push({t:"rect",x:u("x"),y:u("y"),w:u("width"),h:u("height")}):d.tagName==="circle"&&s.push({t:"circle",cx:u("cx"),cy:u("cy"),r:u("r")})}),{w:e,h:o,shapes:s}}function qr(n,t){try{var r=document.createElement("canvas");return r.width=r.height=512,Pn(r.getContext("2d"),n,t)}catch(e){return console.error(e),new Float32Array(0)}}function Ke(n,t){var r=t+"|"+n,e=je.get(r);if(e)return e;var o=null;try{o=Br(n)}catch(a){console.error(a)}if(!o)return Promise.resolve(new Float32Array(0));var i=En({geo:o,count:t}).then(function(a){return a.pts.length&&bn.set(a.pts,{init:a.init,tgt:a.tgt}),a.pts},function(){return qr(o,t)}).then(function(a){return!a.length&&je.get(r)===i&&je.delete(r),a});return je.size>=4&&je.delete(je.keys().next().value),je.set(r,i),i}function Tn(n){var t=Math.ceil(Math.sqrt(n)),r=t+"|"+n,e=Gt.get(r);return e||(e={data:null},e.promise=En({W:t,count:n}).then(function(o){return{p1:o.p1,p2:o.p2,ref:o.ref}},function(){return Wt(t,n)}).then(function(o){return e.data=o,o}),Gt.set(r,e)),e.promise}function Gr(n,t){var r=Gt.get(n+"|"+t);return r&&r.data?r.data:Wt(n,t)}function Wr(n){return bn.get(n)||yn(n)}var Tt={};function it(n,t,r){for(var e=Tt[n]||(Tt[n]=[]),o=null;e.length&&!o;){var i=e.pop();i.renderer.getContext().isContextLost()?wn(i):o=i}o||(o={renderer:new THREE.WebGLRenderer({antialias:!1,alpha:!0,powerPreference:"high-performance"}),mat:null,dustMat:null});var a=o.renderer;return a.setPixelRatio(2),a.setSize(t,r,!1),a.setClearColor(0,1),a.toneMapping=THREE.ACESFilmicToneMapping,a.toneMappingExposure=1.4,a.domElement.style.width="100%",a.domElement.style.height="100%",o}function st(n,t){var r=t.renderer;r.domElement.parentNode&&r.domElement.parentNode.removeChild(r.domElement),r.renderLists.dispose();var e=Tt[n]||(Tt[n]=[]);if(e.length>=1){wn(t);return}r.setSize(1,1,!1),e.push(t)}function wn(n){n.sim&&n.sim.dispose(),n.mat&&n.mat.dispose(),n.dustMat&&(n.dustMat.map&&n.dustMat.map.dispose(),n.dustMat.dispose()),n.renderer.dispose(),n.renderer.forceContextLoss()}var Nr=.03,Xr=.95,Yr=.005,$r="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",jr=["precision highp float; precision highp sampler2D;","uniform sampler2D tPos, tVel, tTgt, tP1, tP2;","uniform float time, gravity, wind, friction;","uniform float mouseOn, radius, mouseVelLen; uniform vec3 mousePos; uniform vec2 mouseVel;","varying vec2 vUv;","void main(){","  vec3 p = texture2D(tPos, vUv).xyz; vec3 v = texture2D(tVel, vUv).xyz;","  vec4 T = texture2D(tTgt, vUv); vec4 a = texture2D(tP1, vUv); vec4 b = texture2D(tP2, vUv);","  v.x += sin(time*0.4 + a.x)*0.008 + sin(time*1.1 + a.z)*0.003;","  v.y += cos(time*0.35 + a.y)*0.008 + sin(time*0.9 + a.w)*0.004;","  v.z += sin(time*0.25 + b.x)*0.004;","  v.y -= gravity*0.06;","  v.x += sin(time*0.25 + p.y*0.008)*wind*0.6;","  v.z += cos(time*0.3 + p.x*0.008)*wind*0.3;","  if (mouseOn > 0.5) {","    vec3 m = p - mousePos; float dsq = dot(m, m);","    if (dsq < radius*radius && dsq > 0.25) {","      float md = sqrt(dsq), norm = md/radius, ps = b.y, sens = 0.6 + ps*0.8;","      float pf = pow(max(1.0 - norm, 0.0), 1.5 + ps), sp = 1.0 + min(mouseVelLen*0.12, 1.0), f = pf*sens*1.2*sp, inv = 1.0/md;","      v.x += m.x*inv*f; v.y += m.y*inv*f; v.z += m.z*inv*f*0.2;","      float mp = 0.02 + ps*0.06;","      v.x += mouseVel.x*pf*mp; v.y += mouseVel.y*pf*mp;","      float scc = pf*0.15;","      v.x += (ps - 0.5)*scc; v.y += (b.z - 0.5)*scc;","    }","  }","  vec3 d = vec3(T.x, T.y + 40.0, T.z) - p; float dist2 = length(d);","  float rb = 0.003 + b.z*0.003, db = 1.0 + min(dist2*0.002, 0.5);","  v += d*(rb*db);","  v *= friction*(0.92 + b.w*0.06);","  gl_FragColor = vec4(v, 1.0);","}"].join(`
`),Kr=["precision highp float; precision highp sampler2D;","uniform sampler2D tPos, tVel; varying vec2 vUv;","void main(){ gl_FragColor = vec4(texture2D(tPos, vUv).xyz + texture2D(tVel, vUv).xyz, 1.0); }"].join(`
`),Zr=["precision highp float; precision highp sampler2D;","uniform sampler2D tSrc; varying vec2 vUv;","void main(){ gl_FragColor = texture2D(tSrc, vUv); }"].join(`
`),Jr=["precision highp sampler2D;","attribute float size; attribute vec2 ref;","uniform sampler2D tPos, tVel, tTgt; uniform float uTime;","varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;","void main() {","  vec3 pos = texture2D(tPos, ref).xyz; vec3 vel = texture2D(tVel, ref).xyz; vec4 T = texture2D(tTgt, ref);","  float d2 = length(pos - T.xyz);","  vColor = color; vAlpha = 0.15 + 0.55*(1.0 - min(d2*0.005, 1.0)) + sin(uTime*1.5 + T.w)*0.05;","  vec4 mvPos = modelViewMatrix * vec4(pos,1.0);","  vDist = -mvPos.z;","  vec3 velW = mat3(modelViewMatrix) * vel;","  float spd = length(velW); vSpeed = min(spd*0.6,1.0);","  float baseSize = size*(400.0/-mvPos.z);","  gl_PointSize = baseSize*(1.0+vSpeed*2.5);","  vStretchDir = spd > 0.001 ? normalize(velW.xy) : vec2(0,1);","  gl_Position = projectionMatrix * mvPos;","}"].join(`
`),Qr=["varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;","void main() {","  vec2 c = gl_PointCoord-vec2(0.5);","  float along = dot(c,vStretchDir), perp = length(c-along*vStretchDir);","  float dist = length(vec2(along, perp*(1.0+vSpeed*2.5)));","  if(dist>0.5) discard;","  float glow = exp(-dist*4.0)*0.8, core = smoothstep(0.5,0.0,dist);","  float heat = 1.0+vSpeed*0.6;","  vec3 col = mix(vColor, vColor*1.4*heat, glow+vSpeed*0.3);","  col = mix(vec3(0.02,0.015,0.01), col, exp(-vDist*0.001));","  gl_FragColor = vec4(col, vAlpha*(core+glow*0.5)*mix(1.0,0.7,vSpeed*smoothstep(0.0,0.5,dist)));","}"].join(`
`);function Et(n,t){var r=new THREE.DataTexture(n,t,t,THREE.RGBAFormat,THREE.FloatType);return r.minFilter=r.magFilter=THREE.NearestFilter,r.needsUpdate=!0,r}function ct(n,t){if(n.sim!==void 0)return n.sim;var r=n.renderer;if(!r.capabilities.isWebGL2||!r.extensions.get("EXT_color_buffer_float"))return n.sim=null,null;var e=Math.ceil(Math.sqrt(t)),o=e*e,i=function(){return new THREE.WebGLRenderTarget(e,e,{type:THREE.FloatType,format:THREE.RGBAFormat,minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,depthBuffer:!1,stencilBuffer:!1})},a=[i(),i()],s=[i(),i()],d=0,u=Gr(e,t),l=u.p1,p=u.p2,c=u.ref,m=Et(l,e),b=Et(p,e),w=new Float32Array(o*4),S=Et(w,e),x=new Float32Array(o*4),P=Et(x,e),L=new THREE.Scene,$=new THREE.Camera,T=new THREE.Mesh(new THREE.PlaneGeometry(2,2),null);T.frustumCulled=!1,L.add(T);var _=function(U,G){return new THREE.ShaderMaterial({vertexShader:$r,fragmentShader:U,uniforms:G,depthTest:!1,depthWrite:!1,blending:THREE.NoBlending,toneMapped:!1})},B=_(jr,{tPos:{value:null},tVel:{value:null},tTgt:{value:S},tP1:{value:m},tP2:{value:b},time:{value:0},gravity:{value:Nr},wind:{value:Yr},friction:{value:Xr},mouseOn:{value:0},radius:{value:120},mouseVelLen:{value:0},mousePos:{value:new THREE.Vector3},mouseVel:{value:new THREE.Vector2}}),W=_(Kr,{tPos:{value:null},tVel:{value:null}}),y=_(Zr,{tSrc:{value:null}}),q=new THREE.ShaderMaterial({vertexShader:Jr,fragmentShader:Qr,uniforms:{tPos:{value:null},tVel:{value:null},tTgt:{value:S},uTime:{value:0}},transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0});function j(U,G){T.material=U,r.setRenderTarget(G),r.render(L,$)}function A(){q.uniforms.tPos.value=a[d].texture,q.uniforms.tVel.value=s[d].texture}var k={material:q,refAttribute:function(){return new THREE.BufferAttribute(c,2)},setPoints:function(U,G){var N=Wr(U);x.fill(0),w.fill(0),x.set(N.init.subarray(0,G*4)),w.set(N.tgt.subarray(0,G*4)),P.needsUpdate=!0,S.needsUpdate=!0;var C=r.getRenderTarget();d=0,y.uniforms.tSrc.value=P,j(y,a[0]),r.setRenderTarget(s[0]),r.clear(!0,!1,!1),r.setRenderTarget(C),A()},step:function(U,G){var N=r.getRenderTarget(),C=B.uniforms;C.time.value=U,G?(C.mouseOn.value=1,C.radius.value=G.radius,C.mousePos.value.copy(G.pos),C.mouseVel.value.set(G.vel.x,G.vel.y),C.mouseVelLen.value=G.vel.length()):C.mouseOn.value=0;var h=1-d;C.tPos.value=a[d].texture,C.tVel.value=s[d].texture,j(B,s[h]),W.uniforms.tPos.value=a[d].texture,W.uniforms.tVel.value=s[h].texture,j(W,a[h]),d=h,r.setRenderTarget(N),q.uniforms.uTime.value=U,A()},upload:function(){[m,b,S,P].forEach(function(U){r.initTexture(U)})},compile:function(U){var G=T.material;T.material=[y,B,W][U],r.compile(L,$),T.material=G},dispose:function(){a.concat(s).forEach(function(U){U.dispose()}),[m,b,S,P].forEach(function(U){U.dispose()}),[B,W,y,q].forEach(function(U){U.dispose()}),T.geometry.dispose()}};return n.sim=k,k}var Nt={};function Xt(n){return Nt[n]||(Nt[n]=new Promise(function(t,r){let e=document.createElement("script");e.src=n,e.onload=t,e.onerror=r,document.head.appendChild(e)})),Nt[n]}function Sn(n){var t=!window.matchMedia("(hover: hover) and (pointer: fine)").matches,r=new THREE.Scene,e=new THREE.PerspectiveCamera(50,16/9,1,5e3);e.position.set(0,0,700);var o=it("case",1920,1080),i=o.renderer,a=null;n.appendChild(i.domElement),r.add(new THREE.AmbientLight(2760464,1));var s=new THREE.PointLight(16107370,3,1400);s.position.set(300,350,400),r.add(s);var d=new THREE.PointLight(13931578,2.4,1200);d.position.set(-300,-100,300),r.add(d);var u=new THREE.PointLight(5913114,1.2,900);u.position.set(0,200,-300),r.add(u);var l=new THREE.PointLight(16750916,1.3,600);l.position.set(0,-250,200),r.add(l);var p=0,c=0,m=0,b=0,w=!1,S=0,x=0,P=Math.PI*2/6,L=new THREE.Vector2(9999,9999),$=new THREE.Raycaster,T=120,_=new THREE.Vector3(9999,9999,0),B=new THREE.Vector3(9999,9999,0),W=new THREE.Vector3,y=!1,q=0,j=0,A=8e4,k=.03,U=.95,G=.005,N=A,C=null,h,v,I,R,ee,te,z=0,O=!1,F=0,J=[new THREE.Color(13684943),new THREE.Color(13355977),new THREE.Color(14013908),new THREE.Color(13027013),new THREE.Color(14342873),new THREE.Color(12632255),new THREE.Color(12105911),new THREE.Color(13487564)];function Q(){var M=new THREE.BufferGeometry;h=new Float32Array(N*3),v=new Float32Array(N*3),I=new Float32Array(N*3),R=new Float32Array(N*3),ee=new Float32Array(N),te=new Float32Array(N),M.setAttribute("position",new THREE.BufferAttribute(h,3)),M.setAttribute("color",new THREE.BufferAttribute(R,3)),M.setAttribute("size",new THREE.BufferAttribute(ee,1)),M.setAttribute("alpha",new THREE.BufferAttribute(te,1)),M.setAttribute("velocity",new THREE.BufferAttribute(v,3));var V=`attribute float size; attribute float alpha; attribute vec3 velocity;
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
}`;a=ct(o,N),a&&M.setAttribute("ref",a.refAttribute());var ne=a?a.material:o.mat||(o.mat=new THREE.ShaderMaterial({vertexShader:V,fragmentShader:g,transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0}));C=new THREE.Points(M,ne),a&&(C.frustumCulled=!1),r.add(C)}function se(M,V){return Ke(M,V)}function Y(M){z=M.length/4;for(var V=0;V<z;V++){var g=V*3,ne=V*4,re=M[ne],be=M[ne+1],E=M[ne+2],H=M[ne+3];h[g]=re,h[g+1]=be+40,h[g+2]=E,v[g]=v[g+1]=v[g+2]=0,I[g]=re,I[g+1]=be,I[g+2]=E;var f=J[Math.floor(Math.random()*J.length)],X=.7+Math.random()*.4;R[g]=f.r*X,R[g+1]=f.g*X,R[g+2]=f.b*X,ee[V]=1.8+Math.random()*3.8,te[V]=.3+(H||.7)*.75}a&&a.setPoints(M,z),C.geometry.setDrawRange(0,z),["position","color","size","alpha"].forEach(function(oe){C.geometry.attributes[oe].needsUpdate=!0}),O=!0}function Pe(M){return se(M,Math.min(N,A)).then(function(V){V.length&&C&&Y(V)})}function fe(M){if(!(!O||!z)){if(F+=M,a){a.step(F,y?{pos:_,vel:W,radius:T}:null);return}for(var V=0;V<z;V++){var g=V*3,ne=V*1.37;if(v[g]+=Math.sin(F*.4+ne)*.008+Math.sin(F*1.1+ne*2.3)*.003,v[g+1]+=Math.cos(F*.35+ne*.7)*.008+Math.sin(F*.9+ne*1.5)*.004,v[g+2]+=Math.sin(F*.25+ne*1.1)*.004,v[g+1]-=k*.06,v[g]+=Math.sin(F*.25+h[g+1]*.008)*G*.6,v[g+2]+=Math.cos(F*.3+h[g]*.008)*G*.3,y){var re=h[g]-_.x,be=h[g+1]-_.y,E=h[g+2]-_.z,H=re*re+be*be+E*E,f=T*T;if(H<f&&H>.25){var X=Math.sqrt(H),oe=X/T,ae=(V*2654435761&65535)/65535,Ee=.6+ae*.8,me=Math.pow(1-oe,1.5+ae),Se=1+Math.min(W.length()*.12,1),de=me*Ee*1.2*Se,He=1/X;v[g]+=re*He*de,v[g+1]+=be*He*de,v[g+2]+=E*He*de*.2;var Ae=.02+ae*.06;v[g]+=W.x*me*Ae,v[g+1]+=W.y*me*Ae;var ht=me*.15;v[g]+=(ae-.5)*ht,v[g+1]+=((V*48271&65535)/65535-.5)*ht}}var nt=I[g],zt=I[g+1]+40,lt=I[g+2],We=nt-h[g],rt=zt-h[g+1],ot=lt-h[g+2],Lt=Math.sqrt(We*We+rt*rt+ot*ot),Dt=(V*48271&65535)/65535,kt=.003+Dt*.003,ut=1+Math.min(Lt*.002,.5),Ne=kt*ut;v[g]+=We*Ne,v[g+1]+=rt*Ne,v[g+2]+=ot*Ne;var vt=(V*16807&65535)/65535,dt=U*(.92+vt*.06);v[g]*=dt,v[g+1]*=dt,v[g+2]*=dt,h[g]+=v[g],h[g+1]+=v[g+1],h[g+2]+=v[g+2];var Ut=Math.sqrt(Math.pow(h[g]-I[g],2)+Math.pow(h[g+1]-I[g+1],2)+Math.pow(h[g+2]-I[g+2],2));te[V]=.15+.55*(1-Math.min(Ut*.005,1))+Math.sin(F*1.5+V*.01)*.05}C.geometry.attributes.position.needsUpdate=!0,C.geometry.attributes.alpha.needsUpdate=!0,C.geometry.attributes.velocity.needsUpdate=!0}}var Re=new THREE.Matrix4,Qe=new THREE.Plane().setFromNormalAndCoplanarPoint(new THREE.Vector3(0,0,1),new THREE.Vector3),Ve=new THREE.Vector3;function K(M,V){var g=i.domElement.getBoundingClientRect();if(!(g.width===0||g.height===0)&&(L.set((M-g.left)/g.width*2-1,-((V-g.top)/g.height)*2+1),$.setFromCamera(L,e),$.ray.intersectPlane(Qe,Ve))){B.copy(_),C&&_.copy(Ve).applyMatrix4(Re.copy(C.matrixWorld).invert()),W.subVectors(_,B);var ne=W.length();ne>15&&W.multiplyScalar(15/ne)}}function Z(M,V){var g=n.getBoundingClientRect();return M>=g.left&&M<=g.right&&V>=g.top&&V<=g.bottom}var D=n.querySelector("#logo-coords"),ue=n.querySelector("#logo-drag-label"),we=!1;if(!t){var Fe=function(M){q=M.clientX,j=M.clientY;var V=Z(M.clientX,M.clientY);if(V){y=!0,K(M.clientX,M.clientY);var g=n.getBoundingClientRect(),ne=Math.round(M.clientX-g.left),re=Math.round(M.clientY-g.top);D&&(D.textContent="X: "+ne+"PX    Y: "+re+"PX")}else y=!1,_.set(9999,9999,0);w&&(p+=(M.clientX-S)*.005,m+=(M.clientY-x)*.005,m=Math.max(-Math.PI/2,Math.min(Math.PI/2,m)),S=M.clientX,x=M.clientY)},ye=function(M){Z(M.clientX,M.clientY)&&(w=!0,S=M.clientX,x=M.clientY)},pe=function(){w=!1,p=0,m=0,c=c%(Math.PI*2),c>Math.PI&&(c-=Math.PI*2),c<-Math.PI&&(c+=Math.PI*2)};window.addEventListener("mousemove",Fe),window.addEventListener("mousedown",ye),window.addEventListener("mouseup",pe)}function ge(){for(var M=4e3,V=new THREE.BufferGeometry,g=new Float32Array(M*3),ne=new Float32Array(M*3),re=0;re<M;re++){g[re*3]=(Math.random()-.5)*2200,g[re*3+1]=(Math.random()-.5)*1800,g[re*3+2]=-200-Math.random()*1800;var be=J[Math.floor(Math.random()*J.length)],E=.2+Math.random()*.3;ne[re*3]=be.r*E,ne[re*3+1]=be.g*E,ne[re*3+2]=be.b*E}V.setAttribute("position",new THREE.BufferAttribute(g,3)),V.setAttribute("color",new THREE.BufferAttribute(ne,3));var H=document.createElement("canvas");H.width=H.height=32;var f=H.getContext("2d"),X=f.createRadialGradient(16,16,0,16,16,16);X.addColorStop(0,"rgba(255,255,255,1)"),X.addColorStop(.3,"rgba(255,255,255,0.6)"),X.addColorStop(.7,"rgba(255,255,255,0.15)"),X.addColorStop(1,"rgba(255,255,255,0)"),f.fillStyle=X,f.fillRect(0,0,32,32);var oe=o.dustMat||(o.dustMat=new THREE.PointsMaterial({size:1.5,map:new THREE.CanvasTexture(H),transparent:!0,opacity:.15,vertexColors:!0,blending:THREE.AdditiveBlending,depthWrite:!1,sizeAttenuation:!0})),ae=new THREE.Points(V,oe);return ae.userData={positions:g,count:M},r.add(ae),ae}var ce=null,ke='<svg width="1900" height="960" viewBox="0 0 1900 960" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M960 0C960 780 1120 940 1900 940V960H0V940C780 940 940 780 940 0H960Z" fill="white"/></svg>',Be=new THREE.Clock,qe=!0,et=new IntersectionObserver(function(M){qe=M[0].isIntersecting,M[0].isIntersecting&&!we&&!t&&(we=!0,D&&(D.style.transform="translateY(0)"),ue&&(ue.style.transform="translateY(0)"))},{threshold:.1});et.observe(n);var he=!1,Ge=null,Ue=0;function le(){if(he=!0,clearTimeout(Ge),Ge=setTimeout(function(){he=!1},150),!t){var M=yt();M.known&&(q=M.x,j=M.y);var V=Z(q,j);V?(y=!0,K(q,j)):(y=!1,_.set(9999,9999,0))}}window.addEventListener("scroll",le,{passive:!0});var tt=null;function gt(){if(tt=requestAnimationFrame(gt),!!qe){Ue++;var M=Math.min(Be.getDelta(),.05),V=Be.elapsedTime;if(t)c+=P*M;else{var g=p-c;g=g%(Math.PI*2),g>Math.PI&&(g-=Math.PI*2),g<-Math.PI&&(g+=Math.PI*2),c+=g*.12,b+=(m-b)*.12}if(C&&(C.rotation.x=b,C.rotation.y=c,C.position.y=-15),ce){for(var ne=ce.userData.positions,re=0;re<ce.userData.count;re++)ne[re*3+1]+=Math.sin(V*.2+re)*.05,ne[re*3]+=Math.cos(V*.15+re*.5)*.03;ce.geometry.attributes.position.needsUpdate=!0,ce.rotation.y+=1e-4,ce.position.x=-c*35*.35,ce.position.y=b*28*.35}s.position.x=300+Math.sin(V*.3)*100,s.position.y=350+Math.cos(V*.2)*80,d.intensity=2+Math.sin(V*.5)*.4,l.intensity=.8+Math.sin(V*.4+1)*.3,!(t&&he&&Ue%4!==0)&&(fe(M),i.render(r,e))}}var ze=!1;function Ie(){return new Promise(function(M){requestAnimationFrame(function(){setTimeout(M,0)})})}return(async function(){if(await Promise.all([Tn(N),Ke(ke,Math.min(N,A))]),await Ie(),!ze&&(Q(),await Ie(),!ze&&(a&&a.upload(),await Ie(),!ze))){for(var V=0;V<3;V++)if(a&&a.compile(V),await Ie(),ze)return;ce=t?null:ge(),await Pe(ke),await Ie(),!ze&&(i.compile(r,e),await Ie(),!ze&&gt())}})(),function(){ze=!0,cancelAnimationFrame(tt),t||(window.removeEventListener("mousemove",Fe),window.removeEventListener("mousedown",ye),window.removeEventListener("mouseup",pe)),window.removeEventListener("scroll",le),clearTimeout(Ge),et.disconnect(),r.traverse(function(M){M.geometry&&M.geometry.dispose()}),st("case",o),C=null}}function An(n){var t=new THREE.Scene,r=new THREE.PerspectiveCamera(50,1,1,5e3);r.position.set(0,0,700);var e=it("card",1080,1080),o=e.renderer,i=null;n.appendChild(o.domElement),t.add(new THREE.AmbientLight(2760464,1));var a=new THREE.PointLight(16107370,3,1400);a.position.set(300,350,400),t.add(a);var s=new THREE.PointLight(13931578,2.4,1200);s.position.set(-300,-100,300),t.add(s);var d=new THREE.PointLight(5913114,1.2,900);d.position.set(0,200,-300),t.add(d);var u=new THREE.PointLight(16750916,1.3,600);u.position.set(0,-250,200),t.add(u);var l=0,p=Math.PI*2/6,c=8e4,m=.03,b=.95,w=.005,S=c,x=null,P,L,$,T,_,B,W=0,y=!1,q=0,j=[new THREE.Color(13684943),new THREE.Color(13355977),new THREE.Color(14013908),new THREE.Color(13027013),new THREE.Color(14342873),new THREE.Color(12632255),new THREE.Color(12105911),new THREE.Color(13487564)];function A(){var K=new THREE.BufferGeometry;P=new Float32Array(S*3),L=new Float32Array(S*3),$=new Float32Array(S*3),T=new Float32Array(S*3),_=new Float32Array(S),B=new Float32Array(S),K.setAttribute("position",new THREE.BufferAttribute(P,3)),K.setAttribute("color",new THREE.BufferAttribute(T,3)),K.setAttribute("size",new THREE.BufferAttribute(_,1)),K.setAttribute("alpha",new THREE.BufferAttribute(B,1)),K.setAttribute("velocity",new THREE.BufferAttribute(L,3));var Z=`attribute float size; attribute float alpha; attribute vec3 velocity;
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
}`,D=`varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;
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
}`;i=ct(e,S),i&&K.setAttribute("ref",i.refAttribute());var ue=i?i.material:e.mat||(e.mat=new THREE.ShaderMaterial({vertexShader:Z,fragmentShader:D,transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0}));x=new THREE.Points(K,ue),i&&(x.frustumCulled=!1),t.add(x)}function k(K,Z){return Ke(K,Z)}function U(K){W=K.length/4;for(var Z=0;Z<W;Z++){var D=Z*3,ue=Z*4,we=K[ue],Fe=K[ue+1],ye=K[ue+2],pe=K[ue+3];P[D]=we,P[D+1]=Fe+40,P[D+2]=ye,L[D]=L[D+1]=L[D+2]=0,$[D]=we,$[D+1]=Fe,$[D+2]=ye;var ge=j[Math.floor(Math.random()*j.length)],ce=.7+Math.random()*.4;T[D]=ge.r*ce,T[D+1]=ge.g*ce,T[D+2]=ge.b*ce,_[Z]=1.8+Math.random()*3.8,B[Z]=.3+(pe||.7)*.75}i&&i.setPoints(K,W),x.geometry.setDrawRange(0,W),["position","color","size","alpha"].forEach(function(ke){x.geometry.attributes[ke].needsUpdate=!0}),y=!0}function G(K){return k(K,Math.min(S,c)).then(function(Z){Z.length&&x&&U(Z)})}function N(K){if(!(!y||!W)){if(q+=K,i){i.step(q,null);return}for(var Z=0;Z<W;Z++){var D=Z*3,ue=Z*1.37;L[D]+=Math.sin(q*.4+ue)*.008+Math.sin(q*1.1+ue*2.3)*.003,L[D+1]+=Math.cos(q*.35+ue*.7)*.008+Math.sin(q*.9+ue*1.5)*.004,L[D+2]+=Math.sin(q*.25+ue*1.1)*.004,L[D+1]-=m*.06,L[D]+=Math.sin(q*.25+P[D+1]*.008)*w*.6,L[D+2]+=Math.cos(q*.3+P[D]*.008)*w*.3;var we=$[D],Fe=$[D+1]+40,ye=$[D+2],pe=we-P[D],ge=Fe-P[D+1],ce=ye-P[D+2],ke=Math.sqrt(pe*pe+ge*ge+ce*ce),Be=(Z*48271&65535)/65535,qe=.003+Be*.003,et=1+Math.min(ke*.002,.5),he=qe*et;L[D]+=pe*he,L[D+1]+=ge*he,L[D+2]+=ce*he;var Ge=(Z*16807&65535)/65535,Ue=b*(.92+Ge*.06);L[D]*=Ue,L[D+1]*=Ue,L[D+2]*=Ue,P[D]+=L[D],P[D+1]+=L[D+1],P[D+2]+=L[D+2];var le=Math.sqrt(Math.pow(P[D]-$[D],2)+Math.pow(P[D+1]-$[D+1],2)+Math.pow(P[D+2]-$[D+2],2));B[Z]=.15+.55*(1-Math.min(le*.005,1))+Math.sin(q*1.5+Z*.01)*.05}x.geometry.attributes.position.needsUpdate=!0,x.geometry.attributes.alpha.needsUpdate=!0,x.geometry.attributes.velocity.needsUpdate=!0}}A();for(var C=4e3,h=new THREE.BufferGeometry,v=new Float32Array(C*3),I=new Float32Array(C*3),R=0;R<C;R++){v[R*3]=(Math.random()-.5)*2200,v[R*3+1]=(Math.random()-.5)*1800,v[R*3+2]=-200-Math.random()*1800;var ee=j[Math.floor(Math.random()*j.length)],te=.2+Math.random()*.3;I[R*3]=ee.r*te,I[R*3+1]=ee.g*te,I[R*3+2]=ee.b*te}h.setAttribute("position",new THREE.BufferAttribute(v,3)),h.setAttribute("color",new THREE.BufferAttribute(I,3));var z=document.createElement("canvas");z.width=z.height=32;var O=z.getContext("2d"),F=O.createRadialGradient(16,16,0,16,16,16);F.addColorStop(0,"rgba(255,255,255,1)"),F.addColorStop(.3,"rgba(255,255,255,0.6)"),F.addColorStop(.7,"rgba(255,255,255,0.15)"),F.addColorStop(1,"rgba(255,255,255,0)"),O.fillStyle=F,O.fillRect(0,0,32,32);var J=e.dustMat||(e.dustMat=new THREE.PointsMaterial({size:1.5,map:new THREE.CanvasTexture(z),transparent:!0,opacity:.15,vertexColors:!0,blending:THREE.AdditiveBlending,depthWrite:!1,sizeAttenuation:!0})),Q=new THREE.Points(h,J);t.add(Q);var se='<svg width="1900" height="960" viewBox="0 0 1900 960" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M960 0C960 780 1120 940 1900 940V960H0V940C780 940 940 780 940 0H960Z" fill="white"/></svg>';G(se);var Y=new THREE.Clock,Pe=!1,fe=new IntersectionObserver(function(K){Pe=K[0].isIntersecting},{threshold:0});fe.observe(n);var Re=n.querySelectorAll("#logo-coords, #logo-drag-label");Re.forEach(function(K){K.parentElement.style.display="none"});var Qe=null;function Ve(){if(Qe=requestAnimationFrame(Ve),!!Pe){var K=Math.min(Y.getDelta(),.05),Z=Y.elapsedTime;l+=p*K,x&&(x.rotation.y=l,x.position.y=5,x.scale.setScalar(.85));for(var D=0;D<C;D++)v[D*3+1]+=Math.sin(Z*.2+D)*.05,v[D*3]+=Math.cos(Z*.15+D*.5)*.03;h.attributes.position.needsUpdate=!0,Q.rotation.y+=1e-4,Q.position.x=-l*35*.35,a.position.x=300+Math.sin(Z*.3)*100,a.position.y=350+Math.cos(Z*.2)*80,s.intensity=2+Math.sin(Z*.5)*.4,u.intensity=.8+Math.sin(Z*.4+1)*.3,N(K),o.render(t,r)}}return Ve(),function(){cancelAnimationFrame(Qe),fe.disconnect(),t.traverse(function(K){K.geometry&&K.geometry.dispose()}),st("card",e),x=null}}var Cn="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";function Mn(n){let t=n.querySelector("#logo-canvas-container");if(!t)return;let r=!!t.closest('[data-flip-element="target"]');function e(){let o=!1,i=null;return Xt(Cn).then(function(){o||(i=r?eo(t):Sn(t))}),function(){o=!0,i&&i()}}return r?e():at(t,e)}function Rn(n){let t=n.querySelector("#axion-card");if(t)return at(t,function(){let r=!1,e=null;return Xt(Cn).then(function(){r||(e=An(t))}),function(){r=!0,e&&e()}})}function eo(n){var t="ontouchstart"in window||navigator.maxTouchPoints>0,r=new THREE.Scene,e=new THREE.PerspectiveCamera(50,16/9,1,5e3);e.position.set(0,0,700);var o=it("home",1920,1080),i=o.renderer,a=null;n.appendChild(i.domElement),r.add(new THREE.AmbientLight(2760464,1));var s=new THREE.PointLight(16107370,3,1400);s.position.set(300,350,400),r.add(s);var d=new THREE.PointLight(13931578,2.4,1200);d.position.set(-300,-100,300),r.add(d);var u=new THREE.PointLight(5913114,1.2,900);u.position.set(0,200,-300),r.add(u);var l=new THREE.PointLight(16750916,1.3,600);l.position.set(0,-250,200),r.add(l);var p=0,c=0,m=0,b=0,w=!1,S=0,x=0,P=Math.PI*2/6,L=new THREE.Vector2(9999,9999),$=new THREE.Raycaster,T=120,_=new THREE.Vector3(9999,9999,0),B=new THREE.Vector3(9999,9999,0),W=new THREE.Vector3,y=!1,q=0,j=0,A=8e4,k=.03,U=.95,G=.005,N=A,C=null,h,v,I,R,ee,te,z=0,O=!1,F=!1,J=0,Q=0,se=null,Y=[new THREE.Color(13684943),new THREE.Color(13355977),new THREE.Color(14013908),new THREE.Color(13027013),new THREE.Color(14342873),new THREE.Color(12632255),new THREE.Color(12105911),new THREE.Color(13487564)];function Pe(){var E=new THREE.BufferGeometry;h=new Float32Array(N*3),v=new Float32Array(N*3),I=new Float32Array(N*3),R=new Float32Array(N*3),ee=new Float32Array(N),te=new Float32Array(N),E.setAttribute("position",new THREE.BufferAttribute(h,3)),E.setAttribute("color",new THREE.BufferAttribute(R,3)),E.setAttribute("size",new THREE.BufferAttribute(ee,1)),E.setAttribute("alpha",new THREE.BufferAttribute(te,1)),E.setAttribute("velocity",new THREE.BufferAttribute(v,3));var H=`attribute float size; attribute float alpha; attribute vec3 velocity;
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
}`,f=`varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;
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
}`;a=ct(o,N),a&&E.setAttribute("ref",a.refAttribute());var X=a?a.material:o.mat||(o.mat=new THREE.ShaderMaterial({vertexShader:H,fragmentShader:f,transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0}));C=new THREE.Points(E,X),a&&(C.frustumCulled=!1),r.add(C)}function fe(E,H){return Ke(E,H)}function Re(E){z=E.length/4;for(var H=0;H<z;H++){var f=H*3,X=H*4,oe=E[X],ae=E[X+1],Ee=E[X+2],me=E[X+3];h[f]=oe,h[f+1]=ae+40,h[f+2]=Ee,v[f]=v[f+1]=v[f+2]=0,I[f]=oe,I[f+1]=ae,I[f+2]=Ee;var Se=Y[Math.floor(Math.random()*Y.length)],de=.7+Math.random()*.4;R[f]=Se.r*de,R[f+1]=Se.g*de,R[f+2]=Se.b*de,ee[H]=1.8+Math.random()*3.8,te[H]=.3+(me||.7)*.75}a&&a.setPoints(E,z),C.geometry.setDrawRange(0,z),["position","color","size","alpha"].forEach(function(He){C.geometry.attributes[He].needsUpdate=!0}),O=!0,F=!1,J=1}function Qe(E){return fe(E,Math.min(N,A)).then(function(H){H.length&&C&&Re(H)})}function Ve(E){if(!(!O||!z)){if(Q+=E,a){a.step(Q,y&&le==="interactive"?{pos:_,vel:W,radius:T}:null);return}for(var H=0;H<z;H++){var f=H*3,X=H*1.37;if(v[f]+=Math.sin(Q*.4+X)*.008+Math.sin(Q*1.1+X*2.3)*.003,v[f+1]+=Math.cos(Q*.35+X*.7)*.008+Math.sin(Q*.9+X*1.5)*.004,v[f+2]+=Math.sin(Q*.25+X*1.1)*.004,v[f+1]-=k*.06,v[f]+=Math.sin(Q*.25+h[f+1]*.008)*G*.6,v[f+2]+=Math.cos(Q*.3+h[f]*.008)*G*.3,y&&le==="interactive"){var oe=h[f]-_.x,ae=h[f+1]-_.y,Ee=h[f+2]-_.z,me=oe*oe+ae*ae+Ee*Ee,Se=T*T;if(me<Se&&me>.25){var de=Math.sqrt(me),He=de/T,Ae=(H*2654435761&65535)/65535,ht=.6+Ae*.8,nt=Math.pow(1-He,1.5+Ae),zt=1+Math.min(W.length()*.12,1),lt=nt*ht*1.2*zt,We=1/de;v[f]+=oe*We*lt,v[f+1]+=ae*We*lt,v[f+2]+=Ee*We*lt*.2;var rt=.02+Ae*.06;v[f]+=W.x*nt*rt,v[f+1]+=W.y*nt*rt;var ot=nt*.15;v[f]+=(Ae-.5)*ot,v[f+1]+=((H*48271&65535)/65535-.5)*ot}}var Lt=I[f],Dt=I[f+1]+40,kt=I[f+2],ut=Lt-h[f],Ne=Dt-h[f+1],vt=kt-h[f+2],dt=Math.sqrt(ut*ut+Ne*Ne+vt*vt),Ut=(H*48271&65535)/65535,Sr=.003+Ut*.003,Ar=1+Math.min(dt*.002,.5),It=Sr*Ar;v[f]+=ut*It,v[f+1]+=Ne*It,v[f+2]+=vt*It;var Cr=(H*16807&65535)/65535,Ht=U*(.92+Cr*.06);v[f]*=Ht,v[f+1]*=Ht,v[f+2]*=Ht,h[f]+=v[f],h[f+1]+=v[f+1],h[f+2]+=v[f+2];var Mr=Math.sqrt(Math.pow(h[f]-I[f],2)+Math.pow(h[f+1]-I[f+1],2)+Math.pow(h[f+2]-I[f+2],2));te[H]=.15+.55*(1-Math.min(Mr*.005,1))+Math.sin(Q*1.5+H*.01)*.05}C.geometry.attributes.position.needsUpdate=!0,C.geometry.attributes.alpha.needsUpdate=!0,C.geometry.attributes.velocity.needsUpdate=!0}}var K=new THREE.Matrix4,Z=new THREE.Plane().setFromNormalAndCoplanarPoint(new THREE.Vector3(0,0,1),new THREE.Vector3),D=new THREE.Vector3;function ue(E,H){var f=i.domElement.getBoundingClientRect();if(!(f.width===0||f.height===0)&&(L.set((E-f.left)/f.width*2-1,-((H-f.top)/f.height)*2+1),$.setFromCamera(L,e),$.ray.intersectPlane(Z,D))){B.copy(_),C&&_.copy(D).applyMatrix4(K.copy(C.matrixWorld).invert()),W.subVectors(_,B);var X=W.length();X>15&&W.multiplyScalar(15/X)}}var we=null;function Fe(){return we||(we=n.closest('[data-flip-element="target"]')||n),we}function ye(E,H){var f=Fe().getBoundingClientRect();return E>=f.left&&E<=f.right&&H>=f.top&&H<=f.bottom}var pe=n.querySelector("#logo-coords"),ge=n.querySelector("#logo-drag-label"),ce=!1;function ke(E){if(q=E.clientX,j=E.clientY,t||le!=="interactive"){y=!1,_.set(9999,9999,0);return}var H=ye(E.clientX,E.clientY);if(H){y=!0,ue(E.clientX,E.clientY);var f=Fe().getBoundingClientRect(),X=Math.round(E.clientX-f.left),oe=Math.round(E.clientY-f.top);pe&&(pe.textContent="X: "+X+"PX    Y: "+oe+"PX")}else y=!1,_.set(9999,9999,0);w&&(p+=(E.clientX-S)*.005,m+=(E.clientY-x)*.005,m=Math.max(-Math.PI/2,Math.min(Math.PI/2,m)),S=E.clientX,x=E.clientY)}function Be(E){t||le!=="interactive"||ye(E.clientX,E.clientY)&&(w=!0,S=E.clientX,x=E.clientY)}function qe(){t||(w=!1,p=0,m=0,c=c%(Math.PI*2),c>Math.PI&&(c-=Math.PI*2),c<-Math.PI&&(c+=Math.PI*2))}window.addEventListener("mousemove",ke),window.addEventListener("mousedown",Be),window.addEventListener("mouseup",qe);function et(){for(var E=4e3,H=new THREE.BufferGeometry,f=new Float32Array(E*3),X=new Float32Array(E*3),oe=0;oe<E;oe++){f[oe*3]=(Math.random()-.5)*2200,f[oe*3+1]=(Math.random()-.5)*1800,f[oe*3+2]=-200-Math.random()*1800;var ae=Y[Math.floor(Math.random()*Y.length)],Ee=.2+Math.random()*.3;X[oe*3]=ae.r*Ee,X[oe*3+1]=ae.g*Ee,X[oe*3+2]=ae.b*Ee}H.setAttribute("position",new THREE.BufferAttribute(f,3)),H.setAttribute("color",new THREE.BufferAttribute(X,3));var me=document.createElement("canvas");me.width=me.height=32;var Se=me.getContext("2d"),de=Se.createRadialGradient(16,16,0,16,16,16);de.addColorStop(0,"rgba(255,255,255,1)"),de.addColorStop(.3,"rgba(255,255,255,0.6)"),de.addColorStop(.7,"rgba(255,255,255,0.15)"),de.addColorStop(1,"rgba(255,255,255,0)"),Se.fillStyle=de,Se.fillRect(0,0,32,32);var He=o.dustMat||(o.dustMat=new THREE.PointsMaterial({size:1.5,map:new THREE.CanvasTexture(me),transparent:!0,opacity:.15,vertexColors:!0,blending:THREE.AdditiveBlending,depthWrite:!1,sizeAttenuation:!0})),Ae=new THREE.Points(H,He);return Ae.userData={positions:f,count:E},r.add(Ae),Ae}Pe();var he=et(),Ge='<svg width="1900" height="960" viewBox="0 0 1900 960" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M960 0C960 780 1120 940 1900 940V960H0V940C780 940 940 780 940 0H960Z" fill="white"/></svg>';Qe(Ge);var Ue=new THREE.Clock,le="spin",tt=null;function gt(){if(t){le="spin";return}if(tt===null){var E=document.querySelector(".scaling-element-video");tt=E&&getComputedStyle(E).display!=="none"}if(!tt){le="spin";return}var H=window._flipProgress||0;H>.85?le="interactive":H>.7?le="transition":le="spin"}var ze="spin",Ie=!0,M=new IntersectionObserver(function(E){Ie=E[0].isIntersecting},{threshold:0});M.observe(n);var V=!1,g=null,ne=0;function re(){V=!0,clearTimeout(g),g=setTimeout(function(){V=!1},150);var E=yt();E.known&&(q=E.x,j=E.y);var H=ye(q,j);H?(y=!0,ue(q,j)):(y=!1,_.set(9999,9999,0))}window.addEventListener("scroll",re,{passive:!0});function be(){if(se=requestAnimationFrame(be),!!Ie){ne++;var E=Math.min(Ue.getDelta(),.05),H=Ue.elapsedTime;gt(),ze==="interactive"&&le!=="interactive"&&(y=!1,_.set(9999,9999,0),w=!1);var f=le==="transition"||le==="interactive";if(f&&!ce?(ce=!0,ge&&(ge.style.transform="translateY(0)"),pe&&(pe.style.transform="translateY(0)")):!f&&ce&&(ce=!1,ge&&(ge.style.transform="translateY(100%)"),pe&&(pe.style.transform="translateY(100%)")),ze=le,y&&!ye(q,j)&&(y=!1,_.set(9999,9999,0)),le==="spin")c+=P*E,b+=(0-b)*.05;else if(le==="transition")c=c%(Math.PI*2),c>Math.PI&&(c-=Math.PI*2),c<-Math.PI&&(c+=Math.PI*2),c+=(0-c)*.025,b+=(0-b)*.025;else{var X=p-c;X=X%(Math.PI*2),X>Math.PI&&(X-=Math.PI*2),X<-Math.PI&&(X+=Math.PI*2),c+=X*.12,b+=(m-b)*.12}C&&(C.rotation.x=b,C.rotation.y=c,C.scale.setScalar(1),C.position.y=-15);for(var oe=he.userData.positions,ae=0;ae<he.userData.count;ae++)oe[ae*3+1]+=Math.sin(H*.2+ae)*.05,oe[ae*3]+=Math.cos(H*.15+ae*.5)*.03;he.geometry.attributes.position.needsUpdate=!0,he.rotation.y+=1e-4,he.position.x=-c*35*.35,he.position.y=b*28*.35,s.position.x=300+Math.sin(H*.3)*100,s.position.y=350+Math.cos(H*.2)*80,d.intensity=2+Math.sin(H*.5)*.4,l.intensity=.8+Math.sin(H*.4+1)*.3,!(t&&V&&ne%4!==0)&&(Ve(E),i.render(r,e))}}return be(),function(){cancelAnimationFrame(se),window.removeEventListener("mousemove",ke),window.removeEventListener("mousedown",Be),window.removeEventListener("mouseup",qe),window.removeEventListener("scroll",re),clearTimeout(g),M.disconnect(),r.traverse(function(E){E.geometry&&E.geometry.dispose()}),st("home",o),C=null}}function Fn(n){let t=document.querySelector("[data-load-wrap]");if(!t)return null;ve.stop();let r=t.querySelector("[data-load-bg]"),e=t.querySelector("[data-load-progress]"),o=t.querySelector("[data-load-logo]"),i=Array.from(t.querySelectorAll("[data-load-text]")),a=Array.from(t.querySelectorAll("[data-load-reset]:not([data-load-text])")),s=gsap.timeline({defaults:{ease:"loader",duration:3}}).set(t,{display:"block"}).to(e,{scaleX:1}).to(o,{clipPath:"inset(0% 0% 0% 0%)"},"<").to(t.querySelector(".loader__text-wrap"),{autoAlpha:0,duration:.5}).to(e,{scaleX:0,transformOrigin:"right center",duration:.5},"<").add("hideContent","<").fromTo(t,{clipPath:"polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)"},{clipPath:"polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",duration:.9,ease:Le},"hideContent").set(t,{display:"none"}).call(()=>{sessionStorage.setItem("visited","1")});if(a.length&&s.set(a,{autoAlpha:1},0),i.length>=2){let d=new SplitText(i[0],{type:"lines,chars",mask:"lines",aria:"hidden"}),u=new SplitText(i[1],{type:"lines,chars",mask:"lines",aria:"hidden"});gsap.set([d.chars,u.chars],{autoAlpha:0,yPercent:125}),gsap.set(i,{autoAlpha:1}),s.to(d.chars,{autoAlpha:1,yPercent:0,duration:.6,stagger:{each:.02}},0),s.to(d.chars,{autoAlpha:0,yPercent:-125,duration:.4,stagger:{each:.02}},">+=0.4"),s.to(u.chars,{autoAlpha:1,yPercent:0,duration:.6,stagger:{each:.02}},"<"),s.to(u.chars,{autoAlpha:0,yPercent:-125,duration:.4,stagger:{each:.02}},"hideContent-=0.5")}return s}var xe={duration:.8,ease:"expo.out"},Yt=.08,to={dark:{bar:"#000000",text:"#FFFFFF",hoverText:"#000000"},light:{bar:"#E5E5E5",text:"#000000",hoverText:"#000000"}},zn={right:{prop:"scaleX",origin:"left center"},left:{prop:"scaleX",origin:"right center"},up:{prop:"scaleY",origin:"center bottom"},down:{prop:"scaleY",origin:"center top"}};function Ln(n,t){var r=(1-t)*100+"%";return n==="left"?"inset(0% 0% 0% "+r+")":n==="up"?"inset("+r+" 0% 0% 0%)":n==="down"?"inset(0% 0% "+r+" 0%)":"inset(0% "+r+" 0% 0%)"}function no(n,t){var r=document.createElement("div");return r.className="highlight-marker-bar",Object.assign(r.style,{backgroundColor:n,transformOrigin:t}),r}function Dn(n){var t=n.querySelectorAll("[data-highlight-marker-reveal]");if(!t.length)return function(){};var r=[],e=window.matchMedia("(hover: hover) and (pointer: fine)").matches;return t.forEach(function(o){var i=o.getAttribute("data-marker-direction")||"right",a=o.getAttribute("data-marker-theme")||"#000000",s=o.getAttribute("data-marker-scroll-start")||"top 90%",d=a.startsWith("--")&&getComputedStyle(document.body).getPropertyValue(a).trim()||a,u=zn[i]||zn.right,l=to[o.getAttribute("data-highlight-marker-reveal")]||null;l&&(d=l.bar);var p=o.closest("[data-cursor-label]"),c={timeline:null,scrollTrigger:null,split:null,listeners:[]},m=!1,b=SplitText.create(o,{type:"lines",linesClass:"highlight-marker-line",aria:"none",autoSplit:!0,onSplit:function(w){c.timeline&&c.timeline.kill(),c.scrollTrigger&&c.scrollTrigger.kill(),o.querySelectorAll(".highlight-marker-bar").forEach(function(B){B.remove()}),c.listeners.forEach(function(B){B.el.removeEventListener(B.type,B.fn)}),c.listeners=[],m=!1;var S=w.lines,x=gsap.timeline({paused:!0,onComplete:function(){m=!0}});if(S.forEach(function(B,W){gsap.set(B,{position:"relative",overflow:"hidden"});var y=no(d,u.origin);gsap.set(y,{[u.prop]:0}),B.appendChild(y),l&&(gsap.set(B,{zIndex:0,color:l.text}),gsap.set(y,{zIndex:-1})),x.to(y,{[u.prop]:1,duration:xe.duration,ease:xe.ease},W*Yt);var q=function(){m&&(gsap.to(y,{[u.prop]:0,duration:xe.duration,ease:xe.ease}),l&&gsap.to(B,{color:l.hoverText,duration:xe.duration,ease:xe.ease}))},j=function(){m&&(gsap.to(y,{[u.prop]:1,duration:xe.duration,ease:xe.ease}),l&&gsap.to(B,{color:l.text,duration:xe.duration,ease:xe.ease}))};!l&&e&&(B.addEventListener("mouseenter",q),B.addEventListener("mouseleave",j),c.listeners.push({el:B,type:"mouseenter",fn:q},{el:B,type:"mouseleave",fn:j}))}),c.timeline=x,p){x.kill();var P=o.querySelectorAll(".highlight-marker-bar");gsap.set(S,{clipPath:Ln(i,0)});var L=function(B){gsap.to(P,{[u.prop]:B,duration:xe.duration,ease:xe.ease,stagger:Yt,overwrite:!0}),gsap.to(S,{clipPath:Ln(i,B),duration:xe.duration,ease:xe.ease,stagger:Yt,overwrite:!0})},$=function(){L(1)},T=function(){L(0)};p.addEventListener("cursorlabel:enter",$),p.addEventListener("cursorlabel:leave",T),c.listeners.push({el:p,type:"cursorlabel:enter",fn:$},{el:p,type:"cursorlabel:leave",fn:T});return}var _=ScrollTrigger.create({trigger:o,start:s,once:!0,onEnter:function(){x.play()}});c.scrollTrigger=_}});c.split=b,r.push(c)}),function(){r.forEach(function(o){o.timeline&&o.timeline.kill(),o.scrollTrigger&&o.scrollTrigger.kill(),o.listeners.forEach(function(i){i.el.removeEventListener(i.type,i.fn)}),o.split&&o.split.revert()})}}function kn(n){if(!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let t=.4,r=.4,e=5,o=n.querySelector("[data-cursor-marquee-status]");if(!o)return;let i=o.querySelectorAll("[data-cursor-marquee-text-target]"),a=n.querySelectorAll("[data-cursor-marquee-text]");if(!a.length)return;let s=gsap.quickTo(o,"x",{duration:r,ease:"power3"}),d=gsap.quickTo(o,"y",{duration:r,ease:"power3"}),u=null,l=p=>{s(p.clientX),d(p.clientY)};return window.addEventListener("pointermove",l,{passive:!0}),a.forEach(p=>{p.addEventListener("mouseenter",()=>{u&&clearTimeout(u);let c=p.getAttribute("data-cursor-marquee-text")||"",m=(c.length||1)/e;i.forEach(b=>{b.textContent=c,b.style.animationPlayState="running",b.style.animationDuration=m+"s"}),o.setAttribute("data-cursor-marquee-status","active")}),p.addEventListener("mouseleave",()=>{o.setAttribute("data-cursor-marquee-status","not-active"),u&&clearTimeout(u),u=setTimeout(()=>{i.forEach(c=>{c.style.animationPlayState="paused"})},t*1e3)})}),o.setAttribute("data-cursor-marquee-status","not-active"),function(){window.removeEventListener("pointermove",l),clearTimeout(u),gsap.killTweensOf(o)}}function Un(n){let t=[...n.querySelectorAll("video[autoplay]")];if(!t.length)return;let r=o=>{let i=o.play();i&&i.catch&&i.catch(function(){})},e=new IntersectionObserver(o=>{o.forEach(i=>{let a=i.target;i.isIntersecting?r(a):a.paused||a.pause()})},{rootMargin:"100% 0px"});return t.forEach(o=>{o.muted=!0,e.observe(o)}),()=>e.disconnect()}function In(n){let t=n.querySelectorAll("[data-flip-element='wrapper']"),r=n.querySelector("[data-flip-element='target']");if(t.length<2||!r)return;let e;function o(){e&&(e.kill(),gsap.set(r,{clearProps:"all"})),e=gsap.timeline({scrollTrigger:{trigger:t[0],start:"center center",endTrigger:t[t.length-1],end:"center center",scrub:.25,onUpdate:function(s){window._flipProgress=s.progress}}}),t.forEach(function(s,d){let u=d+1;if(u<t.length){let l=t[u],p=l.getBoundingClientRect(),c=s.getBoundingClientRect(),m=p.top+window.pageYOffset+l.offsetHeight/2,b=c.top+window.pageYOffset+s.offsetHeight/2,w=m-b;e.add(Flip.fit(r,l,{duration:w,ease:"none"}))}})}o();let i,a=function(){clearTimeout(i),!Vt()&&(i=setTimeout(function(){Vt()||o()},100))};return window.addEventListener("resize",a),function(){clearTimeout(i),window.removeEventListener("resize",a),e&&e.kill(),window._flipProgress=0}}var ro="150%";function oo(n){let t=[];return n.querySelectorAll("textPath").forEach(function(r){let e=r.textContent;r.textContent="";for(let o of e){if(o===" "){r.append(" ");continue}let i=document.createElementNS("http://www.w3.org/2000/svg","tspan");i.textContent=o,r.append(i),t.push(i)}}),t}var wt=new WeakMap;function Hn(n){let t=n.querySelector('[data-circular-text="wrap"]');if(!t)return function(){};let r=Array.from(t.querySelectorAll('[data-circular-text="svg"] [data-circular-text="line"]'));if(!r.length)return function(){};let e=r.map(function(i){return Array.from(i.querySelectorAll("textPath")).map(function(a){return a.textContent})}),o=r.map(oo);return o.forEach(function(i){gsap.set(i,{fillOpacity:0})}),wt.set(n,{wrap:t,lines:r,lineChars:o}),function(){wt.delete(n),r.forEach(function(i,a){i.querySelectorAll("textPath").forEach(function(s,d){s.textContent=e[a][d]})})}}function _n(n,t){return n.lines.forEach(function(r,e){let o=n.lineChars[e];o.length&&t.fromTo(o,{fillOpacity:0},{fillOpacity:1,stagger:{amount:.7,from:"start"},duration:.7/o.length,ease:"steps(1)"},(parseFloat(r.dataset.at)||0)*.7)}),t}function On(n,t){let r=wt.get(n);return r&&t.contains(r.wrap)?_n(r,gsap.timeline()):null}function Vn(n){let t=wt.get(n);if(!t||t.wrap.closest('[data-scroll-driven="wrap"]'))return function(){};let r=_n(t,gsap.timeline({scrollTrigger:{trigger:t.wrap,start:"top top",end:"+="+ro,pin:!0,scrub:!0}}));return function(){r.scrollTrigger&&r.scrollTrigger.kill(!0),r.kill()}}var Ce=170,Ct=[[0,[0,1]],[0,[1,1]],[0,[2,4,4,4]],[0,[3,6,6,6]],[0,[2,4,4,5]],[0,[3,6,6,7]],[1,[0,0]],[1,[1,2]],[1,[2,3,4,4]],[1,[3,5,5,5]],[1,[3,7,7,7]],[1,[3,5,5,6]],[2,[0,0]],[2,[1,2]],[2,[2,3,4,4]],[2,[3,5,5,5]],[2,[3,7,7,7]],[2,[3,5,5,6]],[3,[0,1]],[3,[1,1]],[3,[2,3,4,4]],[3,[3,5,5,5]],[3,[3,7,7,7]],[3,[3,5,5,6]]],$t="sine.inOut",ao=1,qn={stagger:40},jt=[{at:0,cols:{1:[130,480],2:[110,500],3:[50,560],4:[90,540],5:[20,600],6:[50,580],7:[0,620]}},{at:0,cols:{4:[30,480]}},{at:0,cols:{5:[0,500],6:[60,460],7:[20,520]}}],St={duration:935,ease:"sine.inOut"},pt={at:.6,duration:170,stagger:40,ease:"expo.out"},io=100,At=.5,so=680,Kt="http://www.w3.org/2000/svg",Zt=new WeakMap;function Gn(n){let t=n.querySelector('[data-scroll-driven="wrap"]'),r=t&&t.querySelector('[data-scroll-driven="stage"]');if(!r||getComputedStyle(t).display==="none")return function(){};let e=document.createElementNS(Kt,"svg");e.setAttribute("aria-hidden","true"),e.setAttribute("fill","currentColor"),e.style.cssText="display:block;position:absolute;left:0;top:-100lvh;width:100%;height:calc(100% + 100lvh);overflow:hidden;pointer-events:none";let o=document.createElementNS(Kt,"path");e.appendChild(o);let i=document.createElementNS(Kt,"circle"),a="rgb(255, 255, 255)";for(let l=t.parentElement;l;l=l.parentElement){let p=getComputedStyle(l).backgroundColor;if(p&&p!=="transparent"&&p!=="rgba(0, 0, 0, 0)"){a=p;break}}i.setAttribute("fill",a),i.setAttribute("r","0"),e.appendChild(i),r.appendChild(e);let s=Ct.map(function([,l]){return{x:l[0]*Ce,y:-Ce,a:0,b:0,o:l.length===2}}),d=Array.from(t.querySelectorAll('[data-scroll-driven="om"]')).map(function(l){return SplitText.create(l,{type:"lines",mask:"lines",aria:"none"})}),u=d.flatMap(function(l){return l.lines});return gsap.set(u,{yPercent:110}),Zt.set(n,{wrap:t,stage:r,svg:e,path:o,hole:i,blocks:s,omLines:u}),function(){Zt.delete(n),e.remove(),d.forEach(function(l){l.revert()})}}function Wn(n){let t=Zt.get(n);if(!t)return function(){};let r={w:0,h:0,top:0,W:0,H:0},e=function(){let c=t.stage.getBoundingClientRect(),m=t.svg.getBoundingClientRect();r.w=c.width,r.h=c.height,r.top=c.top-m.top,r.W=m.width,r.H=m.height},o={v:0},i={v:0},a=0,s=function(){let c=r.w/1360,m=o.v*a,b="";t.blocks.forEach(function(x){let P=Math.max(x.y,0),L=Math.min(x.y+Ce,680);if(L<=P)return;let $=(x.x+x.a+x.b)*c,T=r.top+P*c-(x.o?m:0),_=(L-P)*c;b+="M"+$.toFixed(2)+" "+T.toFixed(2)+"h"+(Ce*c).toFixed(2)+"v"+_.toFixed(2)+"h"+(-Ce*c).toFixed(2)+"Z"}),t.path.setAttribute("d",b);let w=r.w*.75,S=r.top+r.h*.5;t.hole.setAttribute("cx",w.toFixed(2)),t.hole.setAttribute("cy",S.toFixed(2)),t.hole.setAttribute("r",(i.v*Math.hypot(w,r.h*.5)*1.01).toFixed(2))},d=!0,u=function(){d=!0},l=function(){d&&(d=!1,s())},p=gsap.context(function(){let c=function(){return t.stage.clientWidth/1360},m=function(){let A=document.querySelector("[data-menu-status]"),k=A?A.getBoundingClientRect().bottom:0;return Math.max(window.innerHeight-t.wrap.offsetHeight,k)},b=function(){return Math.ceil(m()+t.stage.getBoundingClientRect().height)},w=Ce,S=gsap.timeline({paused:!0,onUpdate:u});jt.slice(1).forEach(function(A,k){let U=k+1;Ct.forEach(function([,G],N){if(G.length<U+2||G[U]===G[U+1])return;let[C,h]=A.cols[G[U+1]];S.fromTo(t.blocks[N],{b:(G[U]-G[1])*Ce},{b:(G[U+1]-G[1])*Ce,duration:h,ease:$t,immediateRender:!1},w+A.at+C)})});let x=S.duration();S.fromTo(i,{v:0},{v:1,duration:St.duration,ease:St.ease,immediateRender:!1},x),t.omLines.length&&S.fromTo(t.omLines,{yPercent:110},{yPercent:0,duration:pt.duration,stagger:pt.stagger,ease:pt.ease,immediateRender:!1},x+pt.at*St.duration);let P=x-w+pt.at*St.duration+io,L=On(n,t.wrap);L&&L.pause();let $=function(){return Math.ceil(m())},T=function(){return $()+so*c()},_=function(){return T()+b()},B=function(){let A=_()+(S.duration()-w)*c();return L?Math.max(A,_()+P*c()+1.5*window.innerHeight):A},W=ScrollTrigger.create({trigger:t.wrap,start:function(){return"clamp(top "+m()+"px)"},end:function(){return"+="+B()},pin:!0,onRefresh:function(){e(),a=b(),s()}}),y=function(A){return function(){return W.start+A()}},q=function(){return window.innerHeight*ao-m()};[0,1,2,3].forEach(function(A){let k=gsap.timeline({onUpdate:u,scrollTrigger:{trigger:t.wrap,start:function(){return W.start-q()+A*qn.stagger*c()},end:function(){return W.start-(3-A)*qn.stagger*c()},scrub:!0}});Ct.forEach(function([U,G],N){G[0]===A&&k.fromTo(t.blocks[N],{y:-Ce},{y:U*Ce,duration:1,ease:$t,immediateRender:!1},0)})});let j=gsap.timeline({onUpdate:u});Ct.forEach(function([,A],k){if(A[0]===A[1])return;let[U,G]=jt[0].cols[A[1]];j.fromTo(t.blocks[k],{a:0},{a:(A[1]-A[0])*Ce,duration:G,ease:$t,immediateRender:!1},jt[0].at+U)}),ScrollTrigger.create({animation:j,trigger:t.wrap,start:y($),end:y(function(){return $()+j.duration()*c()}),scrub:At}),gsap.fromTo(o,{v:0},{v:1,ease:"none",immediateRender:!1,onUpdate:u,scrollTrigger:{trigger:t.wrap,start:y(T),end:y(_),scrub:At}}),ScrollTrigger.create({animation:S,trigger:t.wrap,start:y(function(){return _()-w*c()}),end:y(function(){return _()+(S.duration()-w)*c()}),scrub:At}),L&&ScrollTrigger.create({animation:L,trigger:t.wrap,start:y(function(){return _()+P*c()}),end:y(function(){return _()+P*c()+1.5*window.innerHeight}),scrub:At})});return gsap.ticker.add(l),function(){gsap.ticker.remove(l),p.revert()}}var Te=1920,Me=1080,Jt="#E5E5E5",Qt="#000000",Nn="http://www.w3.org/2000/svg";function Xn(n){let t=n.querySelector("[data-house]");if(!t)return;let r=document.createElementNS(Nn,"svg");r.setAttribute("viewBox",`0 0 ${Te} ${Me}`),r.setAttribute("preserveAspectRatio","none"),r.setAttribute("aria-hidden","true"),r.style.cssText="display:block;width:100%;height:100%;";let e=(v,I)=>{let R=document.createElementNS(Nn,v);return R.setAttribute("fill",I),r.appendChild(R),R},o=e("polygon",Jt),i=e("polygon",Qt),a=e("rect",Qt),s=e("rect",Jt),d=e("rect",Jt),u=e("rect",Qt);[a,s,d,u].forEach(v=>v.setAttribute("shape-rendering","crispEdges")),t.appendChild(r);let l=(v,I,R,ee,te)=>{v.setAttribute("x",I),v.setAttribute("y",R),v.setAttribute("width",Math.max(0,ee)),v.setAttribute("height",Math.max(0,te))},p={x:Te*(2/3),y:Me*(1/3)},c=.1,m=.9,b={x:p.x,y:p.y},w={x:p.x,y:p.y},S={x:p.x,y:p.y},x=!1,P=()=>gsap.to(S,{x:gsap.utils.random(Te*.327,Te*.807),duration:gsap.utils.random(4,7),ease:"sine.inOut",onComplete:P}),L=()=>gsap.to(S,{y:gsap.utils.random(Me*.193,Me*.673),duration:gsap.utils.random(2,4),ease:"sine.inOut",onComplete:L});P(),L();function $(){let v=gsap.utils.clamp(Te*c,Te*m,b.x),I=Te-v,R=gsap.utils.clamp(Me*c,Me*m,b.y),ee=Me-R;o.setAttribute("points",`0,${R} ${v},0 ${Te},${R} ${Te},${Me} 0,${Me}`),i.setAttribute("points",`${Te},${R} ${v},0 ${v},${R}`),l(a,0,R,v,ee);let te=v*.25,z=ee*(2/3);l(s,v/2-te/2,R+ee-z,te,z),l(d,v,R,I,ee);let O=I*.5,F=ee/3;l(u,v+I/2-O/2,R+ee/2-F/2,O,F)}let T=.1,_=.03;function B(){let I=1-Math.pow(1-(x?T:_),gsap.ticker.deltaRatio(60)),R=x?w:S;b.x+=(R.x-b.x)*I,b.y+=(R.y-b.y)*I,$()}let W=(v,I)=>{let R=t.getBoundingClientRect();!R.width||!R.height||(w.x=gsap.utils.clamp(0,Te,(v-R.left)/R.width*Te),w.y=gsap.utils.clamp(0,Me,(I-R.top)/R.height*Me),x=!0)},y=()=>{x=!1},q=(v,I)=>{let R=t.getBoundingClientRect();v>=R.left&&v<=R.right&&I>=R.top&&I<=R.bottom?W(v,I):y()},A=window.matchMedia("(hover: hover) and (pointer: fine)").matches?_e(q):null,k=v=>{let I=v.touches[0];I&&W(I.clientX,I.clientY)},U={passive:!0};t.addEventListener("touchstart",k,U),t.addEventListener("touchmove",k,U),t.addEventListener("touchend",y,U),t.addEventListener("touchcancel",y,U);let G=!1,N=()=>{G||(G=!0,gsap.ticker.add(B))},C=()=>{G&&(G=!1,gsap.ticker.remove(B))},h=ScrollTrigger.create({trigger:t,start:"top bottom",end:"bottom top",onToggle:v=>v.isActive?N():C()});return $(),N(),function(){C(),h.kill(),gsap.killTweensOf(S),A&&A(),t.removeEventListener("touchstart",k,U),t.removeEventListener("touchmove",k,U),t.removeEventListener("touchend",y,U),t.removeEventListener("touchcancel",y,U),r.remove()}}var co="http://www.w3.org/2000/svg";var lo=4.1343749999999995,uo="#AFAFAF",vo="#000000",fo=5e3,po=[{deg:0,dx:1,dy:0},{deg:90,dx:0,dy:1},{deg:180,dx:-1,dy:0},{deg:270,dx:0,dy:-1}],mo=0,Yn=(n,t)=>{if(n<0||t<0||n>=20||t>=20)return!1;let r=20/2;return Math.hypot(n+.5-r,t+.5-r)<=r},De=(n,t)=>{let r=document.createElementNS(co,n);return Object.keys(t).forEach(e=>r.setAttribute(e,t[e])),r};function $n(n){let t=n.querySelectorAll("[data-pulse-dots]");if(!t.length)return;let r=[];return t.forEach(e=>{let o="pulse-dots-liquid-"+ ++mo;e.setAttribute("data-pulse-dots-paused","");let i=De("svg",{class:"pulse-dots__svg",viewBox:"0 0 1000 1000","aria-hidden":"true"});i.style.setProperty("--pd-step",`${31.5}px`);let a=De("filter",{id:o,filterUnits:"userSpaceOnUse",x:0,y:0,width:1e3,height:1e3});a.append(De("feGaussianBlur",{in:"SourceGraphic",stdDeviation:lo.toFixed(2)}),De("feColorMatrix",{values:"1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 20 -10"}));let s=De("defs",{});s.appendChild(a);let d=De("rect",{width:1e3,height:1e3,fill:uo}),u=De("g",{filter:`url(#${o})`,fill:vo});for(let p=0;p<20;p++)for(let c=0;c<20;c++){if(!Yn(c,p))continue;let m=po.filter(P=>Yn(c+P.dx,p+P.dy)),b=m[Math.floor(Math.random()*m.length)],w=185+c*31.5+27.5625/2,S=185+p*31.5+27.5625/2,x=De("g",{transform:`rotate(${b.deg} ${w} ${S})`});x.style.setProperty("--anim-delay",`-${Math.floor(Math.random()*fo)}ms`),x.append(De("circle",{class:"pulse-dots__dot is--first",cx:w,cy:S,r:27.5625/2}),De("circle",{class:"pulse-dots__dot is--last",cx:w,cy:S,r:27.5625/2})),u.appendChild(x)}i.append(s,d,u),e.appendChild(i);let l=ScrollTrigger.create({trigger:e,start:"top bottom",end:"bottom top",onToggle:p=>e.toggleAttribute("data-pulse-dots-paused",!p.isActive)});e.toggleAttribute("data-pulse-dots-paused",!l.isActive),r.push(()=>{l.kill(),e.removeAttribute("data-pulse-dots-paused"),i.remove()})}),()=>r.forEach(e=>e())}var Mt=`#version 300 es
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
}`;var en=60,ho=1.5,xo=1,or=150,tn=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);function ar(n){let t=n.querySelector("[data-dots-fx]");if(!t||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let r=document.createElement("canvas");r.setAttribute("aria-hidden","true"),Object.assign(r.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block"}),getComputedStyle(t).position==="static"&&(t.style.position="relative"),t.appendChild(r);let e=r.getContext("webgl2",{antialias:!1,alpha:!1,premultipliedAlpha:!1});if(!e){r.remove();return}let o=!!e.getExtension("EXT_color_buffer_float"),i=e.getExtension("KHR_parallel_shader_compile");function a(z,O){let F=e.createShader(z);return e.shaderSource(F,O),e.compileShader(F),F}let s=[];function d(z,O=jn){let F=e.createProgram(),J=a(e.VERTEX_SHADER,O),Q=a(e.FRAGMENT_SHADER,z);e.attachShader(F,J),e.attachShader(F,Q),e.bindAttribLocation(F,0,"aVertexPosition"),e.bindAttribLocation(F,1,"aTextureCoord"),e.linkProgram(F);let se={p:F,v:J,f:Q,loc:{}};return s.push(se),se}function u(z){let{p:O,v:F,f:J}=z;e.getProgramParameter(O,e.LINK_STATUS)||console.error("[dots-fx]",e.getProgramInfoLog(O),e.getShaderInfoLog(F),e.getShaderInfoLog(J));let Q=e.getProgramParameter(O,e.ACTIVE_UNIFORMS);for(let se=0;se<Q;se++){let Y=e.getActiveUniform(O,se);z.loc[Y.name]=e.getUniformLocation(O,Y.name)}e.deleteShader(F),e.deleteShader(J)}let l={bg:d(Kn,Mt),shapes:Zn.map(z=>d(z,Jn)),trailSim:d(er,Mt),trail:d(Qn),blur:tr.map(z=>d(z)),bloom:nr.map(z=>d(z)),gmap:d(rr,Mt)},p=e.createVertexArray();e.bindVertexArray(p);let c=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,c),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,3,e.FLOAT,!1,0,0);let m=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,m),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,0,0);let b=[];function w(z,O,F=!1){let J=e.createTexture();e.bindTexture(e.TEXTURE_2D,J),F&&o?e.texImage2D(e.TEXTURE_2D,0,e.RGBA16F,z,O,0,e.RGBA,e.HALF_FLOAT,null):e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,z,O,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);let Q=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,Q),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,J,0),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT);let se={tex:J,fb:Q,w:z,h:O};return b.push(se),se}function S(){b.forEach(z=>{e.deleteTexture(z.tex),e.deleteFramebuffer(z.fb)}),b.length=0}function x(z,O,F,J){e.useProgram(z.p);let Q=O?O.w:r.width,se=O?O.h:r.height;e.bindFramebuffer(e.FRAMEBUFFER,O?O.fb:null),e.viewport(0,0,Q,se);let Y=z.loc;Y.uMVMatrix&&e.uniformMatrix4fv(Y.uMVMatrix,!1,tn),Y.uPMatrix&&e.uniformMatrix4fv(Y.uPMatrix,!1,tn),Y.uTextureMatrix&&e.uniformMatrix4fv(Y.uTextureMatrix,!1,tn),Y.uResolution&&e.uniform2f(Y.uResolution,Q,se),Y.uArtboardResolution&&e.uniform2f(Y.uArtboardResolution,1920,1920),Y.uAspectRatio&&e.uniform1f(Y.uAspectRatio,1),Y.uMousePos&&e.uniform2f(Y.uMousePos,P.x,P.y),Y.uIsMask&&e.uniform1i(Y.uIsMask,0),Y.uParentTrackMouse&&e.uniform1f(Y.uParentTrackMouse,0);let Pe=0;Object.keys(F).forEach(fe=>{Y[fe]&&(e.activeTexture(e.TEXTURE0+Pe),e.bindTexture(e.TEXTURE_2D,F[fe].tex),e.uniform1i(Y[fe],Pe),Pe++)}),Object.keys(J||{}).forEach(fe=>{if(!Y[fe])return;let Re=J[fe];Array.isArray(Re)?e.uniform2f(Y[fe],Re[0],Re[1]):e.uniform1f(Y[fe],Re)}),e.drawArrays(e.TRIANGLE_STRIP,0,4)}let P={x:.5,y:.5},L={x:.5,y:.5},$=0,T=null,_=0;function B(){S();let z=Math.min(ho,window.devicePixelRatio||1),O=Math.max(1,Math.round(t.clientWidth*z)),F=Math.max(1,Math.round(t.clientHeight*z));r.width=O,r.height=F;let J=Y=>[Math.max(1,Math.round(O*Y)),Math.max(1,Math.round(F*Y))];T={a:w(O,F),b:w(O,F),pp:[w(...J(.5),!0),w(...J(.5),!0)],trail:w(O,F),blur1:w(...J(1)),blur2:w(...J(1)),blur3:w(...J(1)),blur4:w(...J(1)),bth:w(...J(1)),bd1:w(...J(1)),bd2:w(...J(1)),bs1:w(...J(1)),bs2:w(...J(1)),bloom:w(O,F)},x(l.bg,T.a,{});let Q=T.a,se=T.b;l.shapes.forEach(Y=>{x(Y,se,{uBgTexture:Q});let Pe=Q;Q=se,se=Pe}),T.base=Q,_=0}function W(){if(!T)return;let z=T.pp[_],O=T.pp[1-_];x(l.trailSim,O,{uPingPongTexture:z},{uTime:$,uPreviousMousePos:[L.x,L.y]}),_=1-_,x(l.trail,T.trail,{uTexture:T.base,uPingPongTexture:O}),x(l.blur[0],T.blur1,{uTexture:T.trail}),x(l.blur[1],T.blur2,{uTexture:T.blur1}),x(l.blur[2],T.blur3,{uTexture:T.blur2}),x(l.blur[3],T.blur4,{uTexture:T.blur3});let F=T.blur4;x(l.bloom[0],T.bth,{uTexture:F}),x(l.bloom[1],T.bd1,{uTexture:T.bth}),x(l.bloom[2],T.bd2,{uTexture:T.bd1,uBgTexture:F}),x(l.bloom[3],T.bs1,{uTexture:T.bd2}),x(l.bloom[4],T.bs2,{uTexture:T.bs1,uBgTexture:F}),x(l.bloom[5],T.bloom,{uTexture:T.bs2,uBgTexture:F}),x(l.gmap,null,{uTexture:T.bloom},{uTime:0}),L.x=P.x,L.y=P.y}let y=or,j=_e((z,O)=>{let F=r.getBoundingClientRect();!F.width||!F.height||(P.x=(z-F.left)/F.width,P.y=1-(O-F.top)/F.height,y=0,N())}),A=null,k=0,U=!1;function G(z){if(!U||y>=or){A=null;return}if(A=requestAnimationFrame(G),z-k<1e3/en-1)return;let O=k?Math.min(z-k,100):1e3/en;k=z,$+=xo*(O/(1e3/en)),W(),y++}function N(){I&&U&&!A&&(L.x=P.x,L.y=P.y,k=0,A=requestAnimationFrame(G))}let C=new IntersectionObserver(([z])=>{U=z.isIntersecting,U?N():A&&(cancelAnimationFrame(A),A=null)});C.observe(t);let h=null,v=new ResizeObserver(()=>{clearTimeout(h),h=setTimeout(()=>{I&&(B(),W())},60)});v.observe(t);let I=!1,R=null;function ee(){R=null,s.forEach(u),I=!0,B(),W()}function te(){s.every(z=>e.getProgramParameter(z.p,i.COMPLETION_STATUS_KHR))?ee():R=requestAnimationFrame(te)}return i?R=requestAnimationFrame(te):ee(),function(){R&&cancelAnimationFrame(R),A&&cancelAnimationFrame(A),A=null,clearTimeout(h),C.disconnect(),v.disconnect(),j(),S(),s.forEach(F=>e.deleteProgram(F.p)),e.deleteBuffer(c),e.deleteBuffer(m),e.deleteVertexArray(p);let O=e.getExtension("WEBGL_lose_context");O&&O.loseContext(),r.remove()}}var bo="#BBC0C8",Po="#FFFFFF";var nn='"Suisseintl Book", Arial, sans-serif';var ir=[{r:650,start:-47.2},{r:625,start:-2.2},{r:600,start:147.8},{r:575,start:-32.2},{r:550,start:27.8}],yo=3,Eo=1.325,mt=5,To=.4,sr=20,wo=2;function cr(n){let t=n.querySelectorAll("[data-text-rings]");if(!t.length)return;let r=[],e=gsap.parseEase("power1.inOut"),o=i=>{let a=(i%mt+mt)%mt/mt;return a<.4?1-e(a/.4):a<.6?0:e((a-.6)/.4)};return t.forEach(i=>{let a=(i.getAttribute("data-text")||"").trim();if(!a)return;let s=Array.from(Array(yo).fill(a).join(" ").toUpperCase()),d=window.matchMedia("(prefers-reduced-motion: reduce)").matches,u=document.createElement("canvas");u.setAttribute("aria-hidden","true"),Object.assign(u.style,{display:"block",width:"100%",height:"100%"}),i.appendChild(u);let l=u.getContext("2d"),p=[],c=0,m=new Map,b=2;function w(){l.font=`24px ${nn}`,p=s.map(k=>l.measureText(k).width),c=(3363-p.reduce((k,U)=>k+U,0))/(s.length-1)}let S=null;function x(){m=new Map,l.font=`24px ${nn}`;let A=24,k=24*.35,U=[...new Set(s)].filter(h=>h!==" ").map(h=>({ch:h,w:l.measureText(h).width})),G=Math.ceil((A+k+b*2)*P),N=0;U.forEach(h=>{h.sx=N,h.sw=Math.ceil((h.w+b*2)*P),N+=h.sw+2}),S=document.createElement("canvas"),S.width=Math.max(1,N),S.height=Math.max(1,G);let C=S.getContext("2d");C.font=`${24*P}px ${nn}`,C.fillStyle=Po,C.textBaseline="alphabetic",U.forEach(h=>{C.fillText(h.ch,h.sx+b*P,(b+A)*P),m.set(h.ch,{sx:h.sx,sw:h.sw,x:-h.w/2-b,y:-A-b,w:h.sw/P,h:G/P})})}let P=1;function L(){let A=Math.min(wo,window.devicePixelRatio||1),k=i.clientWidth;u.width=Math.max(1,Math.round(k*A)),u.height=Math.max(1,Math.round(i.clientHeight*A)),P=u.width/1920}let $=0;function T(){l.setTransform(1,0,0,1,0,0),l.fillStyle=bo,l.fillRect(0,0,u.width,u.height);let A=d?0:e($%sr/sr)*Math.PI*2;ir.forEach((k,U)=>{let G=ir.length-1-U,N=d?0:o($-mt+G*To),C=c+N*Eo*24,h=2*Math.PI*k.r,v=k.start*Math.PI/180+A,I=0;for(let R=0;R<s.length;R++){let ee=p[R];if(I+ee>h)break;let te=m.get(s[R]);if(te){let z=v+(I+ee/2)/k.r,O=Math.cos(z),F=Math.sin(z);l.setTransform(-F*P,O*P,-O*P,-F*P,(960+k.r*O)*P,(960+k.r*F)*P),l.drawImage(S,te.sx,0,te.sw,S.height,te.x,te.y,te.w,te.h)}I+=ee+C}})}let _=(A,k)=>{$+=k/1e3,T()},B=!1,W=()=>{!B&&!d&&(B=!0,gsap.ticker.add(_))},y=()=>{B&&(B=!1,gsap.ticker.remove(_))},q=new ResizeObserver(()=>{L(),x(),T()});q.observe(i),L(),w(),x(),T(),document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>{w(),x(),T()});let j=ScrollTrigger.create({trigger:i,start:"top bottom",end:"bottom top",onToggle:A=>A.isActive?W():y()});j.isActive&&W(),r.push(()=>{y(),j.kill(),q.disconnect(),u.remove()})}),()=>r.forEach(i=>i())}var Ze={radius:4,ease:.12,followEase:.2,ragged:.6,maxSide:.85},lr=n=>{let t=Math.sin(n*127.1+311.7)*43758.5453;return t-Math.floor(t)},So=n=>{let t=Math.floor(n),r=n-t,e=r*r*(3-2*r);return lr(t)*(1-e)+lr(t+1)*e};function ur(n){let t=n.querySelector("[data-type-field]");if(!t||!window.matchMedia("(min-width: 992px) and (hover: hover) and (pointer: fine)").matches)return;let r=t.getAttribute("data-text");if(!r||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let e=t.parentElement,o=[],i=null,a=0,s=18,d=0,u=0,l=0,p=-1e5,c=-1e5,m=!1,b=!1;function w(){i&&i.revert(),t.textContent="";let y=getComputedStyle(t);a=parseFloat(y.paddingTop),s=parseFloat(y.lineHeight),d=t.offsetHeight;let q=Math.max(1,Math.floor((d-a-parseFloat(y.paddingBottom))/s)),j=document.createDocumentFragment();for(let A=0;A<q;A++){let k=document.createElement("div");k.className="type-field__row",k.textContent=r,j.appendChild(k)}t.appendChild(j),t.setAttribute("aria-hidden","true"),i=SplitText.create(t.children,{type:"chars",charsClass:"type-field__char",aria:"hidden",autoSplit:!0,onSplit(){o=[...t.children].map((A,k)=>({chars:A.querySelectorAll(".type-field__char"),cur:o[k]?o[k].cur:0,drawn:0}))}})}function S(y){let q=Math.max(0,Math.min(y.chars.length,Math.round(y.cur)));if(q===y.drawn)return;let j=Math.min(q,y.drawn),A=Math.max(q,y.drawn);for(let k=j;k<A;k++)y.chars[k].style.visibility=k<q?"visible":"hidden";y.drawn=q}function x(y,q){if(!o.length)return;let j=Math.min(q,50)/16.667,A=h=>1-Math.pow(1-h,j),k=ve.scroll,U=Math.min(Math.max(u-k,0),l-k-d);c+=(p-U-a-c)*A(Ze.followEase);let G=Math.floor(c/s),N=k*.004,C=m&&p>=u-k&&p<=l-k;for(let h=0;h<o.length;h++){let v=o[h],I=v.chars.length,R=Math.abs(h-G),ee=0;if(C){if(R===0)ee=I;else if(R<=Ze.radius){let te=1-R/(Ze.radius+1);ee=1+Math.min(Ze.maxSide,te*(1-Ze.ragged/2+Ze.ragged*So(h*1.3+N)))*(I-1)}}v.cur+=(ee-v.cur)*A(Ze.ease),S(v)}}function P(){b||(gsap.ticker.add(x),b=!0)}function L(){b&&(gsap.ticker.remove(x),b=!1)}let $=_e((y,q)=>{c<-1e4&&(c=q),p=q,m=!0}),T=()=>{m=!1};document.documentElement.addEventListener("mouseleave",T),w();let _=ScrollTrigger.create({trigger:e,start:"top bottom",end:"bottom top",onRefresh(y){u=y.start+window.innerHeight,l=y.end},onToggle(y){y.isActive?P():L()}});_.isActive&&P();let B,W=()=>{clearTimeout(B),B=setTimeout(()=>{Math.floor((t.offsetHeight-a-parseFloat(getComputedStyle(t).paddingBottom))/s)!==o.length&&(w(),ScrollTrigger.refresh())},150)};return window.addEventListener("resize",W),function(){L(),clearTimeout(B),$(),document.documentElement.removeEventListener("mouseleave",T),window.removeEventListener("resize",W),_.kill(),i&&i.revert(),t.textContent="",t.removeAttribute("aria-hidden")}}var vr={duration:.5,ease:"power3"};function dr(n){let t=n.querySelectorAll("[data-cursor-label]");if(!t.length||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let r=[];if(t.forEach(e=>{let o=e.querySelector("[data-cursor-label-item]");if(!o)return;let i=gsap.quickTo(o,"x",vr),a=gsap.quickTo(o,"y",vr),s=0,d=0,u=!1,l=new ResizeObserver(()=>{s=o.offsetWidth,d=o.offsetHeight});l.observe(o),s=o.offsetWidth,d=o.offsetHeight;let c=_e((b,w)=>{let S=e.getBoundingClientRect();if(!(b>=S.left&&b<=S.right&&w>=S.top&&w<=S.bottom)){u&&(u=!1,e.dispatchEvent(new CustomEvent("cursorlabel:leave")));return}let P=gsap.utils.clamp(0,Math.max(0,S.width-s),b-S.left-s/2),L=gsap.utils.clamp(0,Math.max(0,S.height-d),w-S.top-d/2);if(!u){u=!0,i(P,P),a(L,L),e.dispatchEvent(new CustomEvent("cursorlabel:enter"));return}i(P),a(L)}),m=()=>{u&&(u=!1,e.dispatchEvent(new CustomEvent("cursorlabel:leave")))};document.documentElement.addEventListener("mouseleave",m),r.push(()=>{c(),document.documentElement.removeEventListener("mouseleave",m),l.disconnect(),gsap.killTweensOf(o),gsap.set(o,{clearProps:"transform"})})}),!!r.length)return()=>r.forEach(e=>e())}var Ao=["#555555","#727272","#838383","#B1B1B1","#D3D3D3","#E5E5E5"],Co=["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","0","1","2","3","4","5","6","7","8","9","<",">","%","&","@","!","#","$","^","*","(",")","-","_","+","=","{","}","[","]","|","\\",":",";",'"',"?","/","~","`"],Mo="#FFFFFF";var fr="power3.out";function pr(n){let t=n.querySelectorAll("[data-scramble-hover] [data-split]");if(!t.length||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let r=[];return t.forEach(e=>{let o=[],i=[],a=[];function s(){if(i.length&&i[0].isConnected)return;let p=e.querySelectorAll(":scope > div > div");o=(p.length?[...p]:[e]).map(m=>SplitText.create(m,{type:"chars",aria:"none"})),i=o.flatMap(m=>m.chars),a=p.length?[...e.children].map(m=>({el:m,overflow:m.style.overflow})):[],i.forEach(m=>{m.dataset.orig=m.textContent})}function d(p){p.textContent=p.dataset.orig,p.style.border=""}let u=()=>{s(),a.forEach(c=>{c.el.style.overflow="visible"});let p=(i.length-1)/2;i.forEach((c,m)=>{gsap.to(c,{color:Mo,ease:fr,duration:.3,delay:Math.abs(m-p)*.03,overwrite:"auto",onStart:()=>{let b=gsap.utils.random(["0","1"]),w=gsap.utils.random(["0","1","2"]);b==1&&(c.textContent=gsap.utils.random(Co)),w==1&&(c.style.border=`1px solid ${gsap.utils.random(Ao)}`)}})})},l=()=>{if(!i.length)return;let p=getComputedStyle(e).color,c=(i.length-1)/2;a.forEach(m=>{m.el.style.overflow=m.overflow}),i.forEach((m,b)=>{gsap.to(m,{color:p,ease:fr,duration:.3,delay:Math.abs(b-c)*.03,overwrite:"auto",onStart:()=>d(m)})})};e.addEventListener("mouseenter",u),e.addEventListener("mouseleave",l),r.push(()=>{e.removeEventListener("mouseenter",u),e.removeEventListener("mouseleave",l),gsap.killTweensOf(i),o.forEach(p=>p.revert()),o=[],i=[],a=[]})}),()=>r.forEach(e=>e())}var mr="http://www.w3.org/2000/svg";var Ro=[[1,0],[0,1],[2,1],[0,2],[2,2],[1,3]],gr=[[0,[4,4,4]],[0,[6,6,6]],[0,[4,4,5]],[0,[6,6,7]],[1,[3,4,4]],[1,[5,5,5]],[1,[7,7,7]],[1,[5,5,6]],[2,[3,4,4]],[2,[5,5,5]],[2,[7,7,7]],[2,[5,5,6]],[3,[3,4,4]],[3,[5,5,5]],[3,[7,7,7]],[3,[5,5,6]]],Fo=[{4:[30,480]},{5:[0,500],6:[60,460],7:[20,520]}],zo=.5,hr=new WeakMap;function xr(n){let t=Array.from(n.querySelectorAll("[data-info-logo]"));if(!t.length)return function(){};let r=t.map(function(e){let o=document.createElementNS(mr,"svg");o.setAttribute("aria-hidden","true"),o.setAttribute("fill","currentColor"),o.style.cssText="display:block;position:absolute;left:0;top:-100lvh;width:100%;height:calc(100% + 100lvh);overflow:hidden;pointer-events:none";let i=document.createElementNS(mr,"path");o.appendChild(i),e.insertBefore(o,e.firstChild);let a={svg:o,m:gr.map(function([s,d]){return{x:d[0]*170,y:s*170}}),o:Ro.map(function([s,d]){return{x:s*170,y:d*170}}),lift:{v:0},liftPx:0,size:{w:0,top:0},dirty:!0};return a.measure=function(){let s=e.getBoundingClientRect(),d=o.getBoundingClientRect();a.size.w=s.width,a.size.top=s.top-d.top,a.dirty=!0},a.draw=function(){let s=a.size.w/1360,d=(170*s).toFixed(2),u=a.lift.v*a.liftPx,l="",p=function(c,m){l+="M"+(c.x*s).toFixed(2)+" "+(a.size.top+c.y*s-m).toFixed(2)+"h"+d+"v"+d+"h-"+d+"Z"};a.m.forEach(function(c){p(c,0)}),a.o.forEach(function(c){p(c,u)}),i.setAttribute("d",l)},a.render=function(){a.dirty&&(a.dirty=!1,a.draw())},a.observer=new ResizeObserver(a.measure),a.observer.observe(e),gsap.ticker.add(a.render),hr.set(e,a),a});return function(){r.forEach(function(e){e.observer.disconnect(),gsap.ticker.remove(e.render),e.svg.remove()})}}function br(n){let t=Array.from(n.querySelectorAll("[data-info-logo]"));if(!t.length)return function(){};let r=gsap.matchMedia();return r.add("(min-width: 1280px)",function(){t.filter(function(e){return e.getClientRects().length}).forEach(Lo)}),function(){r.revert()}}function Lo(n){let t=n.parentElement,r=hr.get(n);if(!r)return;let e=Array.from(n.querySelectorAll("[data-info-logo-layer]")),o=function(){r.dirty=!0};function i(){return n.offsetWidth/1360}function a(){let m=document.querySelector("[data-menu-status]"),b=m?m.getBoundingClientRect().bottom:0;return Math.max(window.innerHeight-t.offsetHeight,b)}function s(){let m=n.getBoundingClientRect(),b=t.getBoundingClientRect();return Math.ceil(a()+(m.bottom-b.top))}let d=gsap.timeline({paused:!0,onUpdate:o});Fo.forEach(function(m,b){gr.forEach(function([,w],S){if(w[b]===w[b+1])return;let[x,P]=m[w[b+1]];d.fromTo(r.m[S],{x:w[b]*170},{x:w[b+1]*170,duration:P,ease:"sine.inOut",immediateRender:!1},x)})});let u=gsap.timeline({paused:!0}),l=d.duration();e.forEach(function(m,b){u.set(m,{visibility:"visible"},l+(1+1*b)*170)}),u.to({},{duration:e.length?340:0},Math.max(u.duration(),l));let p=function(){return Math.max(u.duration(),l)},c=ScrollTrigger.create({trigger:t,start:function(){return"clamp(top "+a()+"px)"},end:function(){return"+="+(s()+p()*i())},pin:!0,onRefresh:function(){r.measure(),r.liftPx=s()}});gsap.fromTo(r.lift,{v:0},{v:1,ease:"none",immediateRender:!1,onUpdate:o,scrollTrigger:{trigger:t,start:function(){return c.start},end:function(){return c.start+s()},scrub:!0}}),ScrollTrigger.create({animation:d,trigger:t,start:function(){return c.start+s()},end:function(){return c.start+s()+l*i()},scrub:zo}),e.length&&ScrollTrigger.create({animation:u,trigger:t,start:function(){return c.start+s()},end:function(){return c.start+s()+u.duration()*i()},scrub:!0})}function rn(n,t){let r=null;ie(Mn(n)),ie(Xn(n)),ie(pr(n)),ie(Gn(n)),ie(Hn(n)),ie(xr(n)),ie(Rn(n));let e=document.querySelector("[data-load-wrap]");return e&&(r=t&&!sessionStorage.getItem("visited")?Fn(n):null,r?ie(function(){r.kill()}):(gsap.set(e,{display:"none"}),gsap.set("[data-load-reset]",{autoAlpha:1}))),ie(Dn(n)),ie(kn(n)),ie(Pt(n)),bt(n),ie(Un(n)),r}function Rt(n){if(ie(Wn(n)),ie(br(n)),ie(Vn(n)),n.querySelector("[data-flip-element]")){let t=gsap.matchMedia();t.add("(min-width: 992px)",()=>In(n)),ie(()=>t.revert())}ie(at(n.querySelector("[data-type-field]"),()=>ur(n))),ie(dr(n)),ie(at(n.querySelector("[data-pulse-dots]"),()=>$n(n))),ie(ar(n)),ie(cr(n)),ScrollTrigger.sort()}var Do={lines:{duration:.8,stagger:.08},words:{duration:.6,stagger:.06},chars:{duration:.4,stagger:.01}};function Ft(n){var t=[];return n.querySelectorAll("[data-split]").forEach(function(r){var e=r.dataset.splitReveal||"lines",o=e==="lines"?"lines":e==="words"?"lines, words":"lines, words, chars";t.push(SplitText.create(r,{type:o,mask:"lines",autoSplit:!0,reduceWhiteSpace:!1,aria:e==="lines"?"none":"auto",deepSlice:!1,onSplit:function(i){gsap.set(r,{autoAlpha:1});var a=Do[e],s={yPercent:110,duration:a.duration,stagger:a.stagger,ease:"expo.out"};return r._splitInVP===void 0&&(r._splitInVP=ScrollTrigger.isInViewport(r)),r._splitInVP?s.delay=.5:s.scrollTrigger={trigger:r,start:"clamp(top 75%)",once:!0},gsap.from(i[e],s)}}))}),function(){t.forEach(function(r){r.revert()})}}var wr=Ir(Pr());var yr=window.matchMedia("(prefers-reduced-motion: reduce)"),sn=.9;function Er(n){let t=document.querySelector("[data-transition-wrap]"),r=t&&t.querySelector("[data-transition-dark]"),e=gsap.timeline({onComplete:()=>{n.remove(),t&&gsap.set(t,{clearProps:"zIndex"})}});if(yr.matches||!r)return e.set(n,{autoAlpha:0});e.set(t,{zIndex:2}),e.fromTo(r,{autoAlpha:0},{autoAlpha:xt,duration:sn,ease:Le},0);let o=gsap.getProperty(n,"y");return e.fromTo(n,{y:o},{y:o-window.innerHeight*.25,duration:sn,ease:Le},0),e.set(r,{autoAlpha:0}),e}function cn(n,t,r="100vh"){let e=gsap.timeline();return yr.matches?e.set(n,{autoAlpha:1}):(e.set(n,{zIndex:3},0),e.fromTo(n,{y:r},{y:"0vh",duration:sn,ease:Le},0)),e.add("pageReady"),e.call(function(){gsap.set(n,{clearProps:"zIndex"}),t(n)},null,"pageReady"),new Promise(o=>{e.call(o,null,"pageReady")})}function ln(n,t,r){let e=document.querySelector("[data-transition-wrap]"),o=e&&e.querySelector("[data-transition-dark]");e&&gsap.set(e,{zIndex:2}),gsap.set(n,{position:"relative"});let i=cn(n,t,r);return document.documentElement.classList.add("is--entered"),i.then(function(){o&&gsap.set(o,{autoAlpha:0}),e&&gsap.set(e,{clearProps:"zIndex"})})}var Je=null,un=!1;function vn(n){gsap.set(n,{clearProps:"position,top,left,right,transform"}),window.scrollTo(0,0),ve.scrollTo(0,{immediate:!0,force:!0}),ve.resize()}function ko(n){let t=n.querySelector("h1")||n;t.hasAttribute("tabindex")||t.setAttribute("tabindex","-1"),t.focus({preventScroll:!0})}var Tr={sync:!0,beforeLeave(n){un=qt({keepCurtain:!0}),ve.stop(),Je||(Je=Bt()),ScrollTrigger.getAll().forEach(function(t){t.kill(!1)}),gsap.set(n.current.container,{y:-window.scrollY}),window.scrollTo(0,0),ve.scrollTo(0,{immediate:!0,force:!0})},beforeEnter(n){Je||(Je=Bt()),gsap.set(n.next.container,{position:"fixed",top:0,left:0,right:0}),hn(),rn(n.next.container,!1)},leave(n){return Er(n.current.container,n.next.container)},enter(n){return un&&(pn(),un=!1),ie(Ft(n.next.container)),cn(n.next.container,vn)},afterLeave(){Je&&(Je(),Je=null)},afterEnter(n){xn(n),Rt(n.next.container),ve.start(),ScrollTrigger.refresh(),ko(n.next.container)}};document.addEventListener("DOMContentLoaded",function(){barba.use(wr.default),barba.init({preventRunning:!0,timeout:7e3,prevent:function({el:n}){if(!n||!n.href)return!1;let t=new URL(n.href,location.href);return!!t.hash&&t.pathname===location.pathname},transitions:[{name:"default",...Tr,once(n){let t=document.querySelector("[data-menu-status]");mn(),gn(),t&&(bt(t),Pt(t)),document.querySelector("[data-load-wrap]")||sessionStorage.setItem("visited","1");let r=n.next.container,e=rn(r,!0);e?(e.pause(0),requestAnimationFrame(function(){requestAnimationFrame(function(){gsap.ticker.lagSmoothing(50,17),e.play()})}),e.call(function(){let o=document.querySelector("[data-load-bg]");ie(Ft(r)),ln(r,function(i){vn(i),Rt(i),ScrollTrigger.refresh(),gsap.delayedCall(0,function(){gsap.ticker.lagSmoothing(0),ve.start()})},o?o.offsetHeight:void 0)},null,"hideContent")):(ve.stop(),requestAnimationFrame(function(){requestAnimationFrame(function(){gsap.ticker.lagSmoothing(50,17),ie(Ft(r)),ln(r,function(o){vn(o),Rt(o),ScrollTrigger.refresh(),gsap.delayedCall(0,function(){gsap.ticker.lagSmoothing(0),ve.start()})})})}))}},{name:"self",...Tr}]}),window.addEventListener("pageshow",function(n){n.persisted&&ScrollTrigger.refresh()})});})();
