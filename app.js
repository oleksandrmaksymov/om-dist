(()=>{var Ir=Object.create;var Qt=Object.defineProperty;var Or=Object.getOwnPropertyDescriptor;var Br=Object.getOwnPropertyNames;var Vr=Object.getPrototypeOf,qr=Object.prototype.hasOwnProperty;var Hr=(r,n)=>()=>(n||r((n={exports:{}}).exports,n),n.exports);var Gr=(r,n,e,t)=>{if(n&&typeof n=="object"||typeof n=="function")for(let o of Br(n))!qr.call(r,o)&&o!==e&&Qt(r,o,{get:()=>n[o],enumerable:!(t=Or(n,o))||t.enumerable});return r};var Nr=(r,n,e)=>(e=r!=null?Ir(Vr(r)):{},Gr(n||!r||!r.__esModule?Qt(e,"default",{value:r,enumerable:!0}):e,r));var xr=Hr((wt,Rt)=>{(function(r,n){typeof wt=="object"&&typeof Rt!="undefined"?Rt.exports=n():typeof define=="function"&&define.amd?define(n):(r||self).barbaPrefetch=n()})(wt,function(){var r=window.requestIdleCallback||function(n){var e=Date.now();return setTimeout(function(){n({didTimeout:!1,timeRemaining:function(){return Math.max(0,50-(Date.now()-e))}})},1)};return new((function(){function n(){this.name="@barba/prefetch",this.version="2.2.0",this.barba=void 0,this.logger=void 0,this.observer=void 0,this.root=void 0,this.timeout=void 0,this.limit=void 0,this.toPrefetch=new Set}var e=n.prototype;return e.install=function(t,o){var i=o===void 0?{}:o,a=i.root,s=a===void 0?document.body:a,u=i.timeout,c=u===void 0?2e3:u,l=i.limit,f=l===void 0?0:l;this.logger=new t.Logger(this.name),this.logger.info(this.version),this.barba=t,this.root=s,this.timeout=c,this.limit=f},e.init=function(){var t=this;this.barba.prefetchIgnore?this.logger.warn("barba.prefetchIgnore is enabled"):this.barba.cacheIgnore?this.logger.warn("barba.cacheIgnore is enabled"):(this.observer=new IntersectionObserver(function(o){o.forEach(function(i){if(i.isIntersecting){var a=i.target,s=t.barba.url.getAbsoluteHref(t.barba.dom.getHref(a));t.toPrefetch.has(s)&&(t.observer.unobserve(a),t.barba.cache.has(s)?t.barba.cache.update(s,{action:"prefetch"}):t.barba.cache.set(s,t.barba.request(s,t.barba.timeout,t.barba.onRequestError.bind(t.barba,"barba"),t.barba.cache,t.barba.headers).catch(function(u){t.logger.error(u)}),"prefetch","pending"))}})}),this.observe(),this.barba.hooks.after(this.observe,this))},e.observe=function(){var t=this;r(function(){var o=Array.from(t.root.querySelectorAll("a"));t.limit>0&&(o=o.slice(0,t.limit)),o.forEach(function(i){var a=i,s=t.barba.dom.getHref(a);t.barba.cache.has(s)||t.barba.prevent.checkHref(s)||t.barba.prevent.checkLink(a,{},s)||(t.observer.observe(i),t.toPrefetch.add(s))})},{timeout:this.timeout})},n})())})});gsap.registerPlugin(ScrollTrigger,Flip,SplitText,CustomEase);CustomEase.create("loader","0.65, 0.01, 0.05, 0.99");CustomEase.create("osmo","0.625, 0.05, 0, 1");ScrollTrigger.config({ignoreMobileResize:!0});var J=new Lenis({lerp:.08,wheelMultiplier:1});J.on("scroll",ScrollTrigger.update);gsap.ticker.add(r=>{J.raf(r*1e3)});gsap.ticker.lagSmoothing(0);var at=[],st=!1;function ct(){return st}function K(r){typeof r=="function"&&at.push(r)}function lt(){let r=at,n=ScrollTrigger.getAll();return at=[],st=!0,function(){r.forEach(function(t){try{t()}catch(o){console.error(o)}}),n.forEach(function(t){t.kill()}),window._flipProgress=0,st=!1}}var Wr="0.7, 0.05, 0.13, 1";CustomEase.create("parallax",Wr);var ve="parallax",ke=.8;var Xr="polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",en="polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",Pe=null,ut=function(){return!1};function tn(){Pe&&gsap.timeline().to(Pe,{clipPath:en,duration:.9,ease:ve,overwrite:!0},0).fromTo(Pe,{filter:"brightness(1)"},{filter:"brightness("+(1-ke)+")",duration:.9,ease:ve},0).set(Pe,{clearProps:"filter"})}function nn(){let r=document.querySelector("[data-menu-button]"),n=document.querySelector("[data-menu-status]");if(!r||!n)return;Pe=n.querySelector(".nav-bg"),r.setAttribute("aria-expanded","false"),r.setAttribute("aria-controls","mobile-navigation"),n.setAttribute("id","mobile-navigation"),n.setAttribute("role","navigation"),n.setAttribute("aria-label","Main navigation");function e(o){n.dataset.menuStatus=o?"open":"closed",r.setAttribute("aria-expanded",o),o?(J.stop(),document.body.style.overflow="hidden"):(J.start(),document.body.style.overflow="")}function t(o){Pe&&gsap.to(Pe,{clipPath:o?Xr:en,duration:.9,ease:ve,overwrite:!0})}r.addEventListener("click",function(){let o=n.dataset.menuStatus!=="open";e(o),t(o)}),ut=function(o){return n.dataset.menuStatus!=="open"?!1:(e(!1),o&&o.keepCurtain||t(!1),!0)}}function rn(){window.matchMedia("(hover: hover)").matches&&(document.addEventListener("mouseenter",function(r){var n=r.target.closest&&r.target.closest(".heading-link");n&&(n.style.animation="none",n.offsetHeight,n.style.animation="heading-swipe-out 0.8s cubic-bezier(0.525, 0, 0, 1)")},!0),document.addEventListener("mouseleave",function(r){var n=r.target.closest&&r.target.closest(".heading-link");n&&(n.style.animation="none",n.offsetHeight,n.style.animation="heading-swipe-in 0.8s cubic-bezier(0.525, 0, 0, 1)")},!0))}function on(){let r=function(e){return e.replace(/\/$/,"")||"/"},n=r(location.pathname);document.querySelectorAll("[data-menu-status] a[href]").forEach(function(e){let t=new URL(e.href,location.href),o=t.origin===location.origin&&r(t.pathname)===n&&!t.hash;e.classList.toggle("w--current",o),o?e.setAttribute("aria-current","page"):e.removeAttribute("aria-current")})}function an(r){let e=new DOMParser().parseFromString(r.next.html,"text/html").documentElement.getAttribute("data-wf-page");if(e&&document.documentElement.setAttribute("data-wf-page",e),window.Webflow){window.Webflow.destroy(),window.Webflow.ready();let t=window.Webflow.require("ix2");t&&t.init()}}function Ie(r){let n=r.querySelectorAll(".copy-email-button");if(!n.length)return;let e=o=>{let i=o.getAttribute("data-copy-email")||o.querySelector("[data-copy-email-element]").textContent.trim();if(!i)return;let a=()=>{window.location.href="mailto:"+i};if(!navigator.clipboard||!navigator.clipboard.writeText){a();return}navigator.clipboard.writeText(i).then(()=>{o.setAttribute("data-copy-button","copied"),o.setAttribute("aria-label","Email copied to clipboard!")},a)},t=o=>{(o.type==="click"||o.type==="keydown"&&(o.key==="Enter"||o.key===" "))&&(o.preventDefault(),e(o.currentTarget))};n.forEach(o=>{o.addEventListener("click",t),o.addEventListener("keydown",t),o.addEventListener("mouseleave",()=>{o.removeAttribute("data-copy-button"),o.blur(),o.setAttribute("aria-label","Copy email to clipboard")}),o.addEventListener("blur",()=>{o.removeAttribute("data-copy-button"),o.setAttribute("aria-label","Copy email to clipboard")})})}function Oe(r){let n=r.querySelector("[data-clock]");if(!n)return;function e(){let o=new Date,i=o.toLocaleTimeString("en-GB",{timeZone:"Europe/Kyiv",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1}),s=o.toLocaleString("en-GB",{timeZone:"Europe/Kyiv",timeZoneName:"short"}).split(" ").pop();n.textContent=i+" "+s}e();let t=setInterval(e,1e3);return function(){clearInterval(t)}}function we(r,n,e="100% 0px"){if(!r)return;let t=!1,o=null,i=new IntersectionObserver(a=>{t||!a.some(s=>s.isIntersecting)||(t=!0,i.disconnect(),o=n())},{rootMargin:e});return i.observe(r),()=>{i.disconnect(),typeof o=="function"&&o()}}var dt={};function sn(r){return dt[r]||(dt[r]=new Promise(function(n,e){let t=document.createElement("script");t.src=r,t.onload=n,t.onerror=e,document.head.appendChild(t)})),dt[r]}var ye={x:0,y:0,known:!1};window.addEventListener("pointermove",r=>{ye.x=r.clientX,ye.y=r.clientY,ye.known=!0},{passive:!0});function cn(){return ye}function ge(r){let n=t=>r(t.clientX,t.clientY),e=()=>{ye.known&&r(ye.x,ye.y)};return window.addEventListener("pointermove",n,{passive:!0}),window.addEventListener("scroll",e,{passive:!0}),function(){window.removeEventListener("pointermove",n),window.removeEventListener("scroll",e)}}var Se=new Map,ln=new WeakMap,vt=new Map;function un(r,n,e){var t=512,o=Math.min(t/n.w,t/n.h)*.9;r.save(),r.translate((t-n.w*o)/2,(t-n.h*o)/2),r.scale(o,o),r.fillStyle="white";for(var i=0;i<n.shapes.length;i++){var a=n.shapes[i];a.t==="path"?r.fill(new Path2D(a.d)):a.t==="rect"?r.fillRect(a.x,a.y,a.w,a.h):(r.beginPath(),r.arc(a.cx,a.cy,a.r,0,Math.PI*2),r.fill())}r.restore();for(var s=r.getImageData(0,0,t,t).data,u=new Uint32Array(t*t),c=0,l=0;l<t*t;l++)s[l*4+3]>30&&(u[c++]=l);if(!c)return new Float32Array(0);for(var f=new Float32Array(e*4),x=0;x<e;x++){var g=u[Math.floor(Math.random()*c)],v=g%t,d=(g-v)/t,A=s[g*4+3]/255,p=x*4;f[p]=(v-t/2)*1.2+(Math.random()-.5)*1.65,f[p+1]=-(d-t/2)*1.2+(Math.random()-.5)*1.65,f[p+2]=(Math.random()-.5)*37*A,f[p+3]=A}return f}function dn(r){for(var n=Math.PI*2,e=r.length/4,t=new Float32Array(e*4),o=new Float32Array(e*4),i=0;i<e;i++){var a=i*4;t[a]=r[a],t[a+1]=r[a+1]+40,t[a+2]=r[a+2],o[a]=r[a],o[a+1]=r[a+1],o[a+2]=r[a+2],o[a+3]=i*.01%n}return{init:t,tgt:o}}function ft(r,n){for(var e=Math.PI*2,t=r*r,o=new Float32Array(t*4),i=new Float32Array(t*4),a=new Float32Array(n*2),s=0;s<t;s++){var u=s*1.37,c=s*4;o[c]=u%e,o[c+1]=u*.7%e,o[c+2]=u*2.3%e,o[c+3]=u*1.5%e,i[c]=u*1.1%e,i[c+1]=(s*2654435761&65535)/65535,i[c+2]=(s*48271&65535)/65535,i[c+3]=(s*16807&65535)/65535,s<n&&(a[s*2]=(s%r+.5)/r,a[s*2+1]=(Math.floor(s/r)+.5)/r)}return{p1:o,p2:i,ref:a}}var Yr="var R="+un+",P="+dn+",S="+ft+';self.onmessage=function(e){var m=e.data,o={id:m.id},t=[];try{if(m.geo){o.pts=R(new OffscreenCanvas(512,512).getContext("2d"),m.geo,m.count);t.push(o.pts.buffer);if(o.pts.length){var q=P(o.pts);o.init=q.init;o.tgt=q.tgt;t.push(q.init.buffer,q.tgt.buffer);}}if(m.W){var s=S(m.W,m.count);o.p1=s.p1;o.p2=s.p2;o.ref=s.ref;t.push(s.p1.buffer,s.p2.buffer,s.ref.buffer);}}catch(x){o.error=String(x);t=[];}self.postMessage(o,t);};',he=null,Ce=new Map,Kr=1;function vn(r){if(he===null)try{if(typeof Worker=="undefined"||typeof OffscreenCanvas=="undefined")throw new Error("no worker");he=new Worker(URL.createObjectURL(new Blob([Yr],{type:"text/javascript"}))),he.onmessage=function(n){var e=Ce.get(n.data.id);e&&(Ce.delete(n.data.id),n.data.error?e.reject(new Error(n.data.error)):e.resolve(n.data))},he.onerror=function(n){n&&n.preventDefault&&n.preventDefault(),he=!1,Ce.forEach(function(e){e.reject(new Error("worker error"))}),Ce.clear()}}catch(n){he=!1}return he?new Promise(function(n,e){var t=Kr++;Ce.set(t,{resolve:n,reject:e}),r.id=t,he.postMessage(r)}):Promise.reject(new Error("no worker"))}function jr(r){var n=new DOMParser().parseFromString(r,"image/svg+xml"),e=n.querySelector("svg");if(!e)return null;var t=parseFloat(e.getAttribute("width")||512),o=parseFloat(e.getAttribute("height")||512),i=e.getAttribute("viewBox");if(i){var a=i.split(/[\s,]+/);t=+a[2],o=+a[3]}var s=[];return n.querySelectorAll("path,rect,circle").forEach(function(u){var c=function(f){return+u.getAttribute(f)||0};if(u.tagName==="path"){var l=u.getAttribute("d");l&&s.push({t:"path",d:l})}else u.tagName==="rect"?s.push({t:"rect",x:c("x"),y:c("y"),w:c("width"),h:c("height")}):u.tagName==="circle"&&s.push({t:"circle",cx:c("cx"),cy:c("cy"),r:c("r")})}),{w:t,h:o,shapes:s}}function $r(r,n){try{var e=document.createElement("canvas");return e.width=e.height=512,un(e.getContext("2d"),r,n)}catch(t){return console.error(t),new Float32Array(0)}}function mt(r,n){var e=n+"|"+r,t=Se.get(e);if(t)return t;var o=null;try{o=jr(r)}catch(a){console.error(a)}if(!o)return Promise.resolve(new Float32Array(0));var i=vn({geo:o,count:n}).then(function(a){return a.pts.length&&ln.set(a.pts,{init:a.init,tgt:a.tgt}),a.pts},function(){return $r(o,n)}).then(function(a){return!a.length&&Se.get(e)===i&&Se.delete(e),a});return Se.size>=4&&Se.delete(Se.keys().next().value),Se.set(e,i),i}function fn(r){var n=Math.ceil(Math.sqrt(r)),e=n+"|"+r,t=vt.get(e);return t||(t={data:null},t.promise=vn({W:n,count:r}).then(function(o){return{p1:o.p1,p2:o.p2,ref:o.ref}},function(){return ft(n,r)}).then(function(o){return t.data=o,o}),vt.set(e,t)),t.promise}function Zr(r,n){var e=vt.get(r+"|"+n);return e&&e.data?e.data:ft(r,n)}function Jr(r){return ln.get(r)||dn(r)}var mn=[];function pn(){for(var r=mn,n=null;r.length&&!n;){var e=r.pop();e.renderer.getContext().isContextLost()?xn(e):n=e}return n||(n={renderer:new THREE.WebGLRenderer({antialias:!1,alpha:!0,powerPreference:"high-performance"}),mat:null,dustMat:null}),n}function gn(r,n,e){var t=r.renderer;t.setDrawingBufferSize(n,e,2),t.setClearColor(0,1),t.toneMapping=THREE.ACESFilmicToneMapping,t.toneMappingExposure=1.4,t.domElement.style.width="100%",t.domElement.style.height="100%"}function hn(r){var n=r.renderer;n.domElement.parentNode&&n.domElement.parentNode.removeChild(n.domElement),n.renderLists.dispose();var e=mn;if(e.length>=1){xn(r);return}n.setSize(1,1,!1),e.push(r)}function xn(r){r.sim&&r.sim.dispose(),r.mat&&r.mat.dispose(),r.dustMat&&(r.dustMat.map&&r.dustMat.map.dispose(),r.dustMat.dispose()),r.renderer.dispose(),r.renderer.forceContextLoss()}var Qr=.03,eo=.95,to=.005,no="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",ro=["precision highp float; precision highp sampler2D;","uniform sampler2D tPos, tVel, tTgt, tP1, tP2;","uniform float time, gravity, wind, friction;","uniform float mouseOn, radius, mouseVelLen; uniform vec3 mousePos; uniform vec2 mouseVel;","varying vec2 vUv;","void main(){","  vec3 p = texture2D(tPos, vUv).xyz; vec3 v = texture2D(tVel, vUv).xyz;","  vec4 T = texture2D(tTgt, vUv); vec4 a = texture2D(tP1, vUv); vec4 b = texture2D(tP2, vUv);","  v.x += sin(time*0.4 + a.x)*0.008 + sin(time*1.1 + a.z)*0.003;","  v.y += cos(time*0.35 + a.y)*0.008 + sin(time*0.9 + a.w)*0.004;","  v.z += sin(time*0.25 + b.x)*0.004;","  v.y -= gravity*0.06;","  v.x += sin(time*0.25 + p.y*0.008)*wind*0.6;","  v.z += cos(time*0.3 + p.x*0.008)*wind*0.3;","  if (mouseOn > 0.5) {","    vec3 m = p - mousePos; float dsq = dot(m, m);","    if (dsq < radius*radius && dsq > 0.25) {","      float md = sqrt(dsq), norm = md/radius, ps = b.y, sens = 0.6 + ps*0.8;","      float pf = pow(max(1.0 - norm, 0.0), 1.5 + ps), sp = 1.0 + min(mouseVelLen*0.12, 1.0), f = pf*sens*1.2*sp, inv = 1.0/md;","      v.x += m.x*inv*f; v.y += m.y*inv*f; v.z += m.z*inv*f*0.2;","      float mp = 0.02 + ps*0.06;","      v.x += mouseVel.x*pf*mp; v.y += mouseVel.y*pf*mp;","      float scc = pf*0.15;","      v.x += (ps - 0.5)*scc; v.y += (b.z - 0.5)*scc;","    }","  }","  vec3 d = vec3(T.x, T.y + 40.0, T.z) - p; float dist2 = length(d);","  float rb = 0.003 + b.z*0.003, db = 1.0 + min(dist2*0.002, 0.5);","  v += d*(rb*db);","  v *= friction*(0.92 + b.w*0.06);","  gl_FragColor = vec4(v, 1.0);","}"].join(`
`),oo=["precision highp float; precision highp sampler2D;","uniform sampler2D tPos, tVel; varying vec2 vUv;","void main(){ gl_FragColor = vec4(texture2D(tPos, vUv).xyz + texture2D(tVel, vUv).xyz, 1.0); }"].join(`
`),io=["precision highp float; precision highp sampler2D;","uniform sampler2D tSrc; varying vec2 vUv;","void main(){ gl_FragColor = texture2D(tSrc, vUv); }"].join(`
`),ao=["precision highp sampler2D;","attribute float size; attribute vec2 ref;","uniform sampler2D tPos, tVel, tTgt; uniform float uTime;","varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;","void main() {","  vec3 pos = texture2D(tPos, ref).xyz; vec3 vel = texture2D(tVel, ref).xyz; vec4 T = texture2D(tTgt, ref);","  float d2 = length(pos - T.xyz);","  vColor = color; vAlpha = 0.15 + 0.55*(1.0 - min(d2*0.005, 1.0)) + sin(uTime*1.5 + T.w)*0.05;","  vec4 mvPos = modelViewMatrix * vec4(pos,1.0);","  vDist = -mvPos.z;","  vec3 velW = mat3(modelViewMatrix) * vel;","  float spd = length(velW); vSpeed = min(spd*0.6,1.0);","  float baseSize = size*(400.0/-mvPos.z);","  gl_PointSize = baseSize*(1.0+vSpeed*2.5);","  vStretchDir = spd > 0.001 ? normalize(velW.xy) : vec2(0,1);","  gl_Position = projectionMatrix * mvPos;","}"].join(`
`),so=["varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;","void main() {","  vec2 c = gl_PointCoord-vec2(0.5);","  float along = dot(c,vStretchDir), perp = length(c-along*vStretchDir);","  float dist = length(vec2(along, perp*(1.0+vSpeed*2.5)));","  if(dist>0.5) discard;","  float glow = exp(-dist*4.0)*0.8, core = smoothstep(0.5,0.0,dist);","  float heat = 1.0+vSpeed*0.6;","  vec3 col = mix(vColor, vColor*1.4*heat, glow+vSpeed*0.3);","  col = mix(vec3(0.02,0.015,0.01), col, exp(-vDist*0.001));","  gl_FragColor = vec4(col, vAlpha*(core+glow*0.5)*mix(1.0,0.7,vSpeed*smoothstep(0.0,0.5,dist)));","}"].join(`
`);function Be(r,n){var e=new THREE.DataTexture(r,n,n,THREE.RGBAFormat,THREE.FloatType);return e.minFilter=e.magFilter=THREE.NearestFilter,e.needsUpdate=!0,e}function bn(r,n){if(r.sim!==void 0)return r.sim;var e=r.renderer;if(!e.capabilities.isWebGL2||!e.extensions.get("EXT_color_buffer_float"))return r.sim=null,null;var t=Math.ceil(Math.sqrt(n)),o=t*t,i=function(){return new THREE.WebGLRenderTarget(t,t,{type:THREE.FloatType,format:THREE.RGBAFormat,minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,depthBuffer:!1,stencilBuffer:!1})},a=[i(),i()],s=[i(),i()],u=0,c=Zr(t,n),l=c.p1,f=c.p2,x=c.ref,g=Be(l,t),v=Be(f,t),d=new Float32Array(o*4),A=Be(d,t),p=new Float32Array(o*4),C=Be(p,t),O=new THREE.Scene,V=new THREE.Camera,w=new THREE.Mesh(new THREE.PlaneGeometry(2,2),null);w.frustumCulled=!1,O.add(w);var G=function(m,h){return new THREE.ShaderMaterial({vertexShader:no,fragmentShader:m,uniforms:h,depthTest:!1,depthWrite:!1,blending:THREE.NoBlending,toneMapped:!1})},b=G(ro,{tPos:{value:null},tVel:{value:null},tTgt:{value:A},tP1:{value:g},tP2:{value:v},time:{value:0},gravity:{value:Qr},wind:{value:to},friction:{value:eo},mouseOn:{value:0},radius:{value:120},mouseVelLen:{value:0},mousePos:{value:new THREE.Vector3},mouseVel:{value:new THREE.Vector2}}),N=G(oo,{tPos:{value:null},tVel:{value:null}}),F=G(io,{tSrc:{value:null}}),_=new THREE.ShaderMaterial({vertexShader:ao,fragmentShader:so,uniforms:{tPos:{value:null},tVel:{value:null},tTgt:{value:A},uTime:{value:0}},transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0});function X(m,h){w.material=m,e.setRenderTarget(h),e.render(O,V)}function E(){_.uniforms.tPos.value=a[u].texture,_.uniforms.tVel.value=s[u].texture}var T={material:_,refAttribute:function(){return new THREE.BufferAttribute(x,2)},setPoints:function(m,h){var U=Jr(m);p.fill(0),d.fill(0),p.set(U.init.subarray(0,h*4)),d.set(U.tgt.subarray(0,h*4)),C.needsUpdate=!0,A.needsUpdate=!0;var I=e.getRenderTarget();u=0,F.uniforms.tSrc.value=C,X(F,a[0]),e.setRenderTarget(s[0]),e.clear(!0,!1,!1),e.setRenderTarget(I),E()},step:function(m,h){var U=e.getRenderTarget(),I=b.uniforms;I.time.value=m,h?(I.mouseOn.value=1,I.radius.value=h.radius,I.mousePos.value.copy(h.pos),I.mouseVel.value.set(h.vel.x,h.vel.y),I.mouseVelLen.value=h.vel.length()):I.mouseOn.value=0;var B=1-u;I.tPos.value=a[u].texture,I.tVel.value=s[u].texture,X(b,s[B]),N.uniforms.tPos.value=a[u].texture,N.uniforms.tVel.value=s[B].texture,X(N,a[B]),u=B,e.setRenderTarget(U),_.uniforms.uTime.value=m,E()},upload:function(){[g,v,A,C].forEach(function(m){e.initTexture(m)})},compile:function(m){var h=w.material;w.material=[F,b,N][m],e.compile(O,V),w.material=h},dispose:function(){a.concat(s).forEach(function(m){m.dispose()}),[g,v,A,C].forEach(function(m){m.dispose()}),[b,N,F,_].forEach(function(m){m.dispose()}),w.geometry.dispose()}};return r.sim=T,T}var pt=8e4,fe=pt,co=.03,lo=.95,Pn=.005,uo=Math.PI*2/6,Ve=120,Tn='<svg width="1900" height="960" viewBox="0 0 1900 960" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M960 0C960 780 1120 940 1900 940V960H0V940C780 940 940 780 940 0H960Z" fill="white"/></svg>',vo=`attribute float size; attribute float alpha; attribute vec3 velocity;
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
}`,fo=`varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;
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
}`;function se(){return new Promise(function(r){requestAnimationFrame(function(){setTimeout(r,0)})})}function yn(r,n){var e=n.isTouch,t=e&&n.control!=="flip"?"spin":n.control,o=t!=="spin",i=new THREE.Scene,a=new THREE.PerspectiveCamera(50,n.aspect,1,5e3);a.position.set(0,0,700);var s=null,u=null,c=null;i.add(new THREE.AmbientLight(2760464,1));var l=new THREE.PointLight(16107370,3,1400);l.position.set(300,350,400),i.add(l);var f=new THREE.PointLight(13931578,2.4,1200);f.position.set(-300,-100,300),i.add(f);var x=new THREE.PointLight(5913114,1.2,900);x.position.set(0,200,-300),i.add(x);var g=new THREE.PointLight(16750916,1.3,600);g.position.set(0,-250,200),i.add(g);var v=0,d=0,A=0,p=0,C=!1,O=0,V=0,w=new THREE.Vector2(9999,9999),G=new THREE.Raycaster,b=new THREE.Vector3(9999,9999,0),N=new THREE.Vector3(9999,9999,0),F=new THREE.Vector3,_=!1,X=0,E=0,T=null,m,h,U,I,B,R,q=0,M=!1,W=0,j=null,S=t==="flip"?"spin":t,z=[new THREE.Color(13684943),new THREE.Color(13355977),new THREE.Color(14013908),new THREE.Color(13027013),new THREE.Color(14342873),new THREE.Color(12632255),new THREE.Color(12105911),new THREE.Color(13487564)];function L(){return _&&(t!=="flip"||S==="interactive")}function Y(){var P=new THREE.BufferGeometry;m=new Float32Array(fe*3),h=new Float32Array(fe*3),U=new Float32Array(fe*3),I=new Float32Array(fe*3),B=new Float32Array(fe),R=new Float32Array(fe),P.setAttribute("position",new THREE.BufferAttribute(m,3)),P.setAttribute("color",new THREE.BufferAttribute(I,3)),P.setAttribute("size",new THREE.BufferAttribute(B,1)),P.setAttribute("alpha",new THREE.BufferAttribute(R,1)),P.setAttribute("velocity",new THREE.BufferAttribute(h,3)),c=bn(s,fe),c&&P.setAttribute("ref",c.refAttribute());var k=c?c.material:s.mat||(s.mat=new THREE.ShaderMaterial({vertexShader:vo,fragmentShader:fo,transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0}));T=new THREE.Points(P,k),c&&(T.frustumCulled=!1),i.add(T)}function Q(P){q=P.length/4;for(var k=0;k<q;k++){var D=k*3,y=k*4,$=P[y],ee=P[y+1],ue=P[y+2],de=P[y+3];m[D]=$,m[D+1]=ee+40,m[D+2]=ue,h[D]=h[D+1]=h[D+2]=0,U[D]=$,U[D+1]=ee,U[D+2]=ue;var ie=z[Math.floor(Math.random()*z.length)],ae=.7+Math.random()*.4;I[D]=ie.r*ae,I[D+1]=ie.g*ae,I[D+2]=ie.b*ae,B[k]=1.8+Math.random()*3.8,R[k]=.3+(de||.7)*.75}c&&c.setPoints(P,q),T.geometry.setDrawRange(0,q),["position","color","size","alpha"].forEach(function(pe){T.geometry.attributes[pe].needsUpdate=!0}),M=!0}function Z(P){return mt(P,Math.min(fe,pt)).then(function(k){k.length&&T&&Q(k)})}function H(P){if(!(!M||!q)){W+=P;var k=L();if(c){c.step(W,k?{pos:b,vel:F,radius:Ve}:null);return}for(var D=0;D<q;D++){var y=D*3,$=D*1.37;if(h[y]+=Math.sin(W*.4+$)*.008+Math.sin(W*1.1+$*2.3)*.003,h[y+1]+=Math.cos(W*.35+$*.7)*.008+Math.sin(W*.9+$*1.5)*.004,h[y+2]+=Math.sin(W*.25+$*1.1)*.004,h[y+1]-=co*.06,h[y]+=Math.sin(W*.25+m[y+1]*.008)*Pn*.6,h[y+2]+=Math.cos(W*.3+m[y]*.008)*Pn*.3,k){var ee=m[y]-b.x,ue=m[y+1]-b.y,de=m[y+2]-b.z,ie=ee*ee+ue*ue+de*de,ae=Ve*Ve;if(ie<ae&&ie>.25){var pe=Math.sqrt(ie),Ar=pe/Ve,De=(D*2654435761&65535)/65535,wr=.6+De*.8,_e=Math.pow(1-Ar,1.5+De),Rr=1+Math.min(F.length()*.12,1),Qe=_e*wr*1.2*Rr,et=1/pe;h[y]+=ee*et*Qe,h[y+1]+=ue*et*Qe,h[y+2]+=de*et*Qe*.2;var Zt=.02+De*.06;h[y]+=F.x*_e*Zt,h[y+1]+=F.y*_e*Zt;var Jt=_e*.15;h[y]+=(De-.5)*Jt,h[y+1]+=((D*48271&65535)/65535-.5)*Jt}}var Cr=U[y],Mr=U[y+1]+40,Fr=U[y+2],tt=Cr-m[y],nt=Mr-m[y+1],rt=Fr-m[y+2],zr=Math.sqrt(tt*tt+nt*nt+rt*rt),Lr=(D*48271&65535)/65535,Ur=.003+Lr*.003,Dr=1+Math.min(zr*.002,.5),ot=Ur*Dr;h[y]+=tt*ot,h[y+1]+=nt*ot,h[y+2]+=rt*ot;var _r=(D*16807&65535)/65535,it=lo*(.92+_r*.06);h[y]*=it,h[y+1]*=it,h[y+2]*=it,m[y]+=h[y],m[y+1]+=h[y+1],m[y+2]+=h[y+2];var kr=Math.sqrt(Math.pow(m[y]-U[y],2)+Math.pow(m[y+1]-U[y+1],2)+Math.pow(m[y+2]-U[y+2],2));R[D]=.15+.55*(1-Math.min(kr*.005,1))+Math.sin(W*1.5+D*.01)*.05}T.geometry.attributes.position.needsUpdate=!0,T.geometry.attributes.alpha.needsUpdate=!0,T.geometry.attributes.velocity.needsUpdate=!0}}var xe=new THREE.Matrix4,le=new THREE.Plane().setFromNormalAndCoplanarPoint(new THREE.Vector3(0,0,1),new THREE.Vector3),be=new THREE.Vector3;function Ut(P,k){if(u){var D=u.domElement.getBoundingClientRect();if(!(D.width===0||D.height===0)&&(w.set((P-D.left)/D.width*2-1,-((k-D.top)/D.height)*2+1),G.setFromCamera(w,a),G.ray.intersectPlane(le,be))){N.copy(b),T&&b.copy(be).applyMatrix4(xe.copy(T.matrixWorld).invert()),F.subVectors(b,N);var y=F.length();y>15&&F.multiplyScalar(15/y)}}}var Dt=n.hitEl?n.hitEl():r;function Le(P,k){var D=Dt.getBoundingClientRect();return P>=D.left&&P<=D.right&&k>=D.top&&k<=D.bottom}function _t(){return!e&&(t==="interactive"||t==="flip"&&S==="interactive")}var Ue=r.querySelector("#logo-coords"),kt=r.querySelector("#logo-drag-label"),It=!1;n.overlay==="hide"&&r.querySelectorAll("#logo-coords, #logo-drag-label").forEach(function(P){P.parentElement.style.display="none"});function Ot(P){It=P;var k=P?"translateY(0)":"translateY(100%)";kt&&(kt.style.transform=k),Ue&&(Ue.style.transform=k)}function Bt(P){if(X=P.clientX,E=P.clientY,!_t()){_=!1,b.set(9999,9999,0);return}if(Le(P.clientX,P.clientY)){_=!0,Ut(P.clientX,P.clientY);var k=Dt.getBoundingClientRect(),D=Math.round(P.clientX-k.left),y=Math.round(P.clientY-k.top);Ue&&(Ue.textContent="X: "+D+"PX    Y: "+y+"PX")}else _=!1,b.set(9999,9999,0);C&&(v+=(P.clientX-O)*.005,A+=(P.clientY-V)*.005,A=Math.max(-Math.PI/2,Math.min(Math.PI/2,A)),O=P.clientX,V=P.clientY)}function Vt(P){_t()&&Le(P.clientX,P.clientY)&&(C=!0,O=P.clientX,V=P.clientY)}function qt(){C=!1,v=0,A=0,d=d%(Math.PI*2),d>Math.PI&&(d-=Math.PI*2),d<-Math.PI&&(d+=Math.PI*2)}var Ht=o&&!e;Ht&&(window.addEventListener("mousemove",Bt),window.addEventListener("mousedown",Vt),window.addEventListener("mouseup",qt));var $e=!1,Ze=null,Gt=0;function Nt(){if($e=!0,clearTimeout(Ze),Ze=setTimeout(function(){$e=!1},150),!(!o||t==="interactive"&&e)){var P=cn();P.known&&(X=P.x,E=P.y),Le(X,E)?(_=!0,Ut(X,E)):(_=!1,b.set(9999,9999,0))}}window.addEventListener("scroll",Nt,{passive:!0});function Sr(){for(var P=4e3,k=new THREE.BufferGeometry,D=new Float32Array(P*3),y=new Float32Array(P*3),$=0;$<P;$++){D[$*3]=(Math.random()-.5)*2200,D[$*3+1]=(Math.random()-.5)*1800,D[$*3+2]=-200-Math.random()*1800;var ee=z[Math.floor(Math.random()*z.length)],ue=.2+Math.random()*.3;y[$*3]=ee.r*ue,y[$*3+1]=ee.g*ue,y[$*3+2]=ee.b*ue}if(k.setAttribute("position",new THREE.BufferAttribute(D,3)),k.setAttribute("color",new THREE.BufferAttribute(y,3)),!s.dustMat){var de=document.createElement("canvas");de.width=de.height=32;var ie=de.getContext("2d"),ae=ie.createRadialGradient(16,16,0,16,16,16);ae.addColorStop(0,"rgba(255,255,255,1)"),ae.addColorStop(.3,"rgba(255,255,255,0.6)"),ae.addColorStop(.7,"rgba(255,255,255,0.15)"),ae.addColorStop(1,"rgba(255,255,255,0)"),ie.fillStyle=ae,ie.fillRect(0,0,32,32),s.dustMat=new THREE.PointsMaterial({size:1.5,map:new THREE.CanvasTexture(de),transparent:!0,opacity:.15,vertexColors:!0,blending:THREE.AdditiveBlending,depthWrite:!1,sizeAttenuation:!0})}var pe=new THREE.Points(k,s.dustMat);return pe.userData={positions:D,count:P},i.add(pe),pe}var me=null,Je=null;function Er(){if(t==="flip"){if(e){S="spin";return}if(Je===null){var P=document.querySelector(".scaling-element-video");Je=P&&getComputedStyle(P).display!=="none"}if(!Je){S="spin";return}var k=window._flipProgress||0;k>.85?S="interactive":k>.7?S="transition":S="spin"}}var Wt=S,Xt=n.startVisible,Yt=!1,Kt=new IntersectionObserver(function(P){Xt=P[0].isIntersecting,n.overlay==="reveal"&&P[0].isIntersecting&&!Yt&&!e&&(Yt=!0,Ot(!0))},{threshold:n.visibleThreshold});Kt.observe(r);var jt=new THREE.Clock;function $t(){if(j=requestAnimationFrame($t),!!Xt){Gt++;var P=Math.min(jt.getDelta(),.05),k=jt.elapsedTime;if(t==="flip"){Er(),Wt==="interactive"&&S!=="interactive"&&(_=!1,b.set(9999,9999,0),C=!1);var D=S==="transition"||S==="interactive";D!==It&&Ot(D),Wt=S,_&&!Le(X,E)&&(_=!1,b.set(9999,9999,0))}if(S==="spin")d+=uo*P,p+=(0-p)*.05;else if(S==="transition")d=d%(Math.PI*2),d>Math.PI&&(d-=Math.PI*2),d<-Math.PI&&(d+=Math.PI*2),d+=(0-d)*.025,p+=(0-p)*.025;else{var y=v-d;y=y%(Math.PI*2),y>Math.PI&&(y-=Math.PI*2),y<-Math.PI&&(y+=Math.PI*2),d+=y*.12,p+=(A-p)*.12}if(T&&(T.rotation.x=p,T.rotation.y=d,T.scale.setScalar(n.scale),T.position.y=n.posY),me){for(var $=me.userData.positions,ee=0;ee<me.userData.count;ee++)$[ee*3+1]+=Math.sin(k*.2+ee)*.05,$[ee*3]+=Math.cos(k*.15+ee*.5)*.03;me.geometry.attributes.position.needsUpdate=!0,me.rotation.y+=1e-4,me.position.x=-d*35*.35,me.position.y=p*28*.35}l.position.x=300+Math.sin(k*.3)*100,l.position.y=350+Math.cos(k*.2)*80,f.intensity=2+Math.sin(k*.5)*.4,g.intensity=.8+Math.sin(k*.4+1)*.3,!(n.touchFrameSkip&&e&&$e&&Gt%4!==0)&&(H(P),u.render(i,a))}}var re=!1;return(async function(){if(await se(),!re&&(s=pn(),u=s.renderer,await se(),!re&&(gn(s,n.width,n.height),r.appendChild(u.domElement),await se(),!re&&(await Promise.all([fn(fe),mt(Tn,Math.min(fe,pt))]),await se(),!re&&(Y(),await se(),!re&&(c&&c.upload(),await se(),!re)))))){for(var k=0;k<3;k++)if(c&&c.compile(k),await se(),re)return;await Z(Tn),await se(),!re&&(u.compile(i,a),await se(),!re&&(me=e&&!n.dustOnTouch?null:Sr(),await se(),!re&&(me&&u.compile(i,a),await se(),!re&&$t())))}})(),function(){re=!0,cancelAnimationFrame(j),Ht&&(window.removeEventListener("mousemove",Bt),window.removeEventListener("mousedown",Vt),window.removeEventListener("mouseup",qt)),window.removeEventListener("scroll",Nt),clearTimeout(Ze),Kt.disconnect(),i.traverse(function(P){P.geometry&&P.geometry.dispose()}),s&&hn(s),T=null}}var mo="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js",po={home:{control:"flip",aspect:16/9,width:1920,height:1080,scale:1,posY:-15,dustOnTouch:!0,overlay:"mode",visibleThreshold:0,startVisible:!0,touchFrameSkip:!0,isTouch:function(){return"ontouchstart"in window||navigator.maxTouchPoints>0}},case:{control:"interactive",aspect:16/9,width:1920,height:1080,scale:1,posY:-15,dustOnTouch:!1,overlay:"reveal",visibleThreshold:.1,startVisible:!0,touchFrameSkip:!0,isTouch:function(){return!window.matchMedia("(hover: hover) and (pointer: fine)").matches}},card:{control:"spin",aspect:1,width:1080,height:1080,scale:.85,posY:5,dustOnTouch:!0,overlay:"hide",visibleThreshold:0,startVisible:!1,touchFrameSkip:!1,isTouch:function(){return!1}}};function gt(r,n){let e=!1,t=null;return sn(mo).then(function(){return new Promise(function(o){requestAnimationFrame(function(){setTimeout(o,0)})})}).then(function(){if(e)return;let o=po[n];t=yn(r,Object.assign({},o,{isTouch:o.isTouch(),hitEl:n==="home"?function(){return r.closest('[data-flip-element="target"]')||r}:null}))}),function(){e=!0,t&&t()}}function Sn(r){let n=r.querySelector("#logo-canvas-container");return n?n.closest('[data-flip-element="target"]')?gt(n,"home"):we(n,function(){return gt(n,"case")}):void 0}function En(r){let n=r.querySelector("#axion-card");if(n)return we(n,function(){return gt(n,"card")})}function An(r){let n=document.querySelector("[data-load-wrap]");if(!n)return null;J.stop();let e=n.querySelector("[data-load-bg]"),t=n.querySelector("[data-load-progress]"),o=n.querySelector("[data-load-logo]"),i=Array.from(n.querySelectorAll("[data-load-text]")),a=Array.from(n.querySelectorAll("[data-load-reset]:not([data-load-text])")),s=gsap.timeline({defaults:{ease:"loader",duration:3}}).set(n,{display:"block"}).to(t,{scaleX:1}).to(o,{clipPath:"inset(0% 0% 0% 0%)"},"<").to(n.querySelector(".loader__text-wrap"),{autoAlpha:0,duration:.5}).to(t,{scaleX:0,transformOrigin:"right center",duration:.5},"<").add("hideContent","<").fromTo(n,{clipPath:"polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)"},{clipPath:"polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",duration:.9,ease:ve},"hideContent").set(n,{display:"none"}).call(()=>{sessionStorage.setItem("visited","1")});if(a.length&&s.set(a,{autoAlpha:1},0),i.length>=2){let u=new SplitText(i[0],{type:"lines,chars",mask:"lines",aria:"hidden"}),c=new SplitText(i[1],{type:"lines,chars",mask:"lines",aria:"hidden"});gsap.set([u.chars,c.chars],{autoAlpha:0,yPercent:125}),gsap.set(i,{autoAlpha:1}),s.to(u.chars,{autoAlpha:1,yPercent:0,duration:.6,stagger:{each:.02}},0),s.to(u.chars,{autoAlpha:0,yPercent:-125,duration:.4,stagger:{each:.02}},">+=0.4"),s.to(c.chars,{autoAlpha:1,yPercent:0,duration:.6,stagger:{each:.02}},"<"),s.to(c.chars,{autoAlpha:0,yPercent:-125,duration:.4,stagger:{each:.02}},"hideContent-=0.5")}return s}var ne={duration:.8,ease:"expo.out"},ht=.08,go={dark:{bar:"#000000",text:"#FFFFFF",hoverText:"#000000"},light:{bar:"#E5E5E5",text:"#000000",hoverText:"#000000"}},wn={right:{prop:"scaleX",origin:"left center"},left:{prop:"scaleX",origin:"right center"},up:{prop:"scaleY",origin:"center bottom"},down:{prop:"scaleY",origin:"center top"}};function Rn(r,n){var e=(1-n)*100+"%";return r==="left"?"inset(0% 0% 0% "+e+")":r==="up"?"inset("+e+" 0% 0% 0%)":r==="down"?"inset(0% 0% "+e+" 0%)":"inset(0% "+e+" 0% 0%)"}function ho(r,n){var e=document.createElement("div");return e.className="highlight-marker-bar",Object.assign(e.style,{backgroundColor:r,transformOrigin:n}),e}function Cn(r){var n=r.querySelectorAll("[data-highlight-marker-reveal]");if(!n.length)return function(){};var e=[],t=window.matchMedia("(hover: hover) and (pointer: fine)").matches;return n.forEach(function(o){var i=o.getAttribute("data-marker-direction")||"right",a=o.getAttribute("data-marker-theme")||"#000000",s=o.getAttribute("data-marker-scroll-start")||"top 90%",u=a.startsWith("--")&&getComputedStyle(document.body).getPropertyValue(a).trim()||a,c=wn[i]||wn.right,l=go[o.getAttribute("data-highlight-marker-reveal")]||null;l&&(u=l.bar);var f=o.closest("[data-cursor-label]"),x={timeline:null,scrollTrigger:null,split:null,listeners:[]},g=!1,v=SplitText.create(o,{type:"lines",linesClass:"highlight-marker-line",aria:"none",autoSplit:!0,onSplit:function(d){x.timeline&&x.timeline.kill(),x.scrollTrigger&&x.scrollTrigger.kill(),o.querySelectorAll(".highlight-marker-bar").forEach(function(b){b.remove()}),x.listeners.forEach(function(b){b.el.removeEventListener(b.type,b.fn)}),x.listeners=[],g=!1;var A=d.lines,p=gsap.timeline({paused:!0,onComplete:function(){g=!0}});if(A.forEach(function(b,N){gsap.set(b,{position:"relative",overflow:"hidden"});var F=ho(u,c.origin);gsap.set(F,{[c.prop]:0}),b.appendChild(F),l&&(gsap.set(b,{zIndex:0,color:l.text}),gsap.set(F,{zIndex:-1})),p.to(F,{[c.prop]:1,duration:ne.duration,ease:ne.ease},N*ht);var _=function(){g&&(gsap.to(F,{[c.prop]:0,duration:ne.duration,ease:ne.ease}),l&&gsap.to(b,{color:l.hoverText,duration:ne.duration,ease:ne.ease}))},X=function(){g&&(gsap.to(F,{[c.prop]:1,duration:ne.duration,ease:ne.ease}),l&&gsap.to(b,{color:l.text,duration:ne.duration,ease:ne.ease}))};!l&&t&&(b.addEventListener("mouseenter",_),b.addEventListener("mouseleave",X),x.listeners.push({el:b,type:"mouseenter",fn:_},{el:b,type:"mouseleave",fn:X}))}),x.timeline=p,f){p.kill();var C=o.querySelectorAll(".highlight-marker-bar");gsap.set(A,{clipPath:Rn(i,0)});var O=function(b){gsap.to(C,{[c.prop]:b,duration:ne.duration,ease:ne.ease,stagger:ht,overwrite:!0}),gsap.to(A,{clipPath:Rn(i,b),duration:ne.duration,ease:ne.ease,stagger:ht,overwrite:!0})},V=function(){O(1)},w=function(){O(0)};f.addEventListener("cursorlabel:enter",V),f.addEventListener("cursorlabel:leave",w),x.listeners.push({el:f,type:"cursorlabel:enter",fn:V},{el:f,type:"cursorlabel:leave",fn:w});return}var G=ScrollTrigger.create({trigger:o,start:s,once:!0,onEnter:function(){p.play()}});x.scrollTrigger=G}});x.split=v,e.push(x)}),function(){e.forEach(function(o){o.timeline&&o.timeline.kill(),o.scrollTrigger&&o.scrollTrigger.kill(),o.listeners.forEach(function(i){i.el.removeEventListener(i.type,i.fn)}),o.split&&o.split.revert()})}}function Mn(r){if(!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let n=.4,e=.4,t=5,o=r.querySelector("[data-cursor-marquee-status]");if(!o)return;let i=o.querySelectorAll("[data-cursor-marquee-text-target]"),a=r.querySelectorAll("[data-cursor-marquee-text]");if(!a.length)return;let s=gsap.quickTo(o,"x",{duration:e,ease:"power3"}),u=gsap.quickTo(o,"y",{duration:e,ease:"power3"}),c=null,l=f=>{s(f.clientX),u(f.clientY)};return window.addEventListener("pointermove",l,{passive:!0}),a.forEach(f=>{f.addEventListener("mouseenter",()=>{c&&clearTimeout(c);let x=f.getAttribute("data-cursor-marquee-text")||"",g=(x.length||1)/t;i.forEach(v=>{v.textContent=x,v.style.animationPlayState="running",v.style.animationDuration=g+"s"}),o.setAttribute("data-cursor-marquee-status","active")}),f.addEventListener("mouseleave",()=>{o.setAttribute("data-cursor-marquee-status","not-active"),c&&clearTimeout(c),c=setTimeout(()=>{i.forEach(x=>{x.style.animationPlayState="paused"})},n*1e3)})}),o.setAttribute("data-cursor-marquee-status","not-active"),function(){window.removeEventListener("pointermove",l),clearTimeout(c),gsap.killTweensOf(o)}}function Fn(r){let n=[...r.querySelectorAll("video[autoplay]")];if(!n.length)return;let e=o=>{let i=o.play();i&&i.catch&&i.catch(function(){})},t=new IntersectionObserver(o=>{o.forEach(i=>{let a=i.target;i.isIntersecting?e(a):a.paused||a.pause()})},{rootMargin:"100% 0px"});return n.forEach(o=>{o.muted=!0,t.observe(o)}),()=>t.disconnect()}function zn(r){let n=r.querySelectorAll("[data-flip-element='wrapper']"),e=r.querySelector("[data-flip-element='target']");if(n.length<2||!e)return;let t;function o(){t&&(t.kill(),gsap.set(e,{clearProps:"all"})),t=gsap.timeline({scrollTrigger:{trigger:n[0],start:"center center",endTrigger:n[n.length-1],end:"center center",scrub:.25,onUpdate:function(s){window._flipProgress=s.progress}}}),n.forEach(function(s,u){let c=u+1;if(c<n.length){let l=n[c],f=l.getBoundingClientRect(),x=s.getBoundingClientRect(),g=f.top+window.pageYOffset+l.offsetHeight/2,v=x.top+window.pageYOffset+s.offsetHeight/2,d=g-v;t.add(Flip.fit(e,l,{duration:d,ease:"none"}))}})}o();let i,a=function(){clearTimeout(i),!ct()&&(i=setTimeout(function(){ct()||o()},100))};return window.addEventListener("resize",a),function(){clearTimeout(i),window.removeEventListener("resize",a),t&&t.kill(),window._flipProgress=0}}var xo="150%";function bo(r){let n=[];return r.querySelectorAll("textPath").forEach(function(e){let t=e.textContent;e.textContent="";for(let o of t){if(o===" "){e.append(" ");continue}let i=document.createElementNS("http://www.w3.org/2000/svg","tspan");i.textContent=o,e.append(i),n.push(i)}}),n}var qe=new WeakMap;function Ln(r){let n=r.querySelector('[data-circular-text="wrap"]');if(!n)return function(){};let e=Array.from(n.querySelectorAll('[data-circular-text="svg"] [data-circular-text="line"]'));if(!e.length)return function(){};let t=e.map(function(i){return Array.from(i.querySelectorAll("textPath")).map(function(a){return a.textContent})}),o=e.map(bo);return o.forEach(function(i){gsap.set(i,{fillOpacity:0})}),qe.set(r,{wrap:n,lines:e,lineChars:o}),function(){qe.delete(r),e.forEach(function(i,a){i.querySelectorAll("textPath").forEach(function(s,u){s.textContent=t[a][u]})})}}function Un(r,n){return r.lines.forEach(function(e,t){let o=r.lineChars[t];o.length&&n.fromTo(o,{fillOpacity:0},{fillOpacity:1,stagger:{amount:.7,from:"start"},duration:.7/o.length,ease:"steps(1)"},(parseFloat(e.dataset.at)||0)*.7)}),n}function Dn(r,n){let e=qe.get(r);return e&&n.contains(e.wrap)?Un(e,gsap.timeline()):null}function _n(r){let n=qe.get(r);if(!n||n.wrap.closest('[data-scroll-driven="wrap"]'))return function(){};let e=Un(n,gsap.timeline({scrollTrigger:{trigger:n.wrap,start:"top top",end:"+="+xo,pin:!0,scrub:!0}}));return function(){e.scrollTrigger&&e.scrollTrigger.kill(!0),e.kill()}}var Re="sine.inOut";var He=[{4:[30,480]},{5:[0,500],6:[60,460],7:[20,520]}],kn="http://www.w3.org/2000/svg";function Ge(r){let n=document.querySelector("[data-menu-status]"),e=n?n.getBoundingClientRect().bottom:0;return Math.max(window.innerHeight-r.offsetHeight,e)}function Ne(r,n){let e=document.createElementNS(kn,"svg");e.setAttribute("aria-hidden","true"),e.setAttribute("fill","currentColor"),e.style.cssText="display:block;position:absolute;left:0;top:-100lvh;width:100%;height:calc(100% + 100lvh);overflow:hidden;pointer-events:none";let t=document.createElementNS(kn,"path");e.appendChild(t),r.insertBefore(e,r.firstChild);let o={svg:e,blocks:n,lift:{v:0},liftPx:0},i={w:0,top:0},a=!0;o.mark=function(){a=!0},o.measure=function(){let l=r.getBoundingClientRect(),f=e.getBoundingClientRect();i.w=l.width,i.top=l.top-f.top,a=!0};let s=function(){let l=i.w/1360,f=(170*l).toFixed(2),x=o.lift.v*o.liftPx,g="";o.blocks.forEach(function(v){let d=Math.max(v.y,0),A=v.y+170-d;if(A<=0)return;let p=(v.x+(v.a||0)+(v.b||0))*l;g+="M"+p.toFixed(2)+" "+(i.top+d*l-(v.o?x:0)).toFixed(2)+"h"+f+"v"+(A*l).toFixed(2)+"h-"+f+"Z"}),t.getAttribute("d")!==g&&t.setAttribute("d",g)},u=function(){a&&(a=!1,s())},c=new ResizeObserver(o.measure);return c.observe(r),gsap.ticker.add(u),o.destroy=function(){c.disconnect(),gsap.ticker.remove(u),e.remove()},o}var Xe=[[0,[0,1]],[0,[1,1]],[0,[2,4,4,4]],[0,[3,6,6,6]],[0,[2,4,4,5]],[0,[3,6,6,7]],[1,[0,0]],[1,[1,2]],[1,[2,3,4,4]],[1,[3,5,5,5]],[1,[3,7,7,7]],[1,[3,5,5,6]],[2,[0,0]],[2,[1,2]],[2,[2,3,4,4]],[2,[3,5,5,5]],[2,[3,7,7,7]],[2,[3,5,5,6]],[3,[0,1]],[3,[1,1]],[3,[2,3,4,4]],[3,[3,5,5,5]],[3,[3,7,7,7]],[3,[3,5,5,6]]],Po=1,On={stagger:40},To={1:[130,480],2:[110,500],3:[50,560],4:[90,540],5:[20,600],6:[50,580],7:[0,620]},We={duration:935,ease:"sine.in"},Me={at:.6,duration:170,stagger:40,ease:"expo.out"},yo=100,So=680,xt=new WeakMap;function Bn(r){let n=r.querySelector('[data-scroll-driven="wrap"]'),e=n&&n.querySelector('[data-scroll-driven="stage"]');if(!e||getComputedStyle(n).display==="none")return function(){};let t="rgb(255, 255, 255)";for(let c=n.parentElement;c;c=c.parentElement){let l=getComputedStyle(c).backgroundColor;if(l&&l!=="transparent"&&l!=="rgba(0, 0, 0, 0)"){t=l;break}}let o=document.createElement("div");o.setAttribute("aria-hidden","true"),o.style.cssText="position:absolute;inset:0;pointer-events:none;background:"+t+";clip-path:circle(0px at 75% 50%)",e.appendChild(o);let i=Ne(e,Xe.map(function([,c]){return{x:c[0]*170,y:-170,a:0,b:0,o:c.length===2}})),a=r.querySelector('[data-scroll-driven="image"]'),s=Array.from(n.querySelectorAll('[data-scroll-driven="om"]')).map(function(c){return SplitText.create(c,{type:"lines",mask:"lines",aria:"none"})}),u=s.flatMap(function(c){return c.lines});return gsap.set(u,{yPercent:110}),xt.set(r,{wrap:n,stage:e,fig:i,image:a,reveal:o,omLines:u}),function(){xt.delete(r),i.destroy(),o.remove(),s.forEach(function(c){c.revert()})}}function Vn(r){let n=xt.get(r);if(!n)return function(){};let e=n.fig,t=e.mark,o=gsap.context(function(){let i=function(){return n.stage.clientWidth/1360},a=function(){return Ge(n.wrap)},s=function(){return Math.ceil(a()+n.stage.getBoundingClientRect().height)},u=170,c=gsap.timeline({paused:!0,onUpdate:t});He.forEach(function(b,N){let F=N+1;Xe.forEach(function([,_],X){if(_.length<F+2||_[F]===_[F+1])return;let[E,T]=b[_[F+1]];c.fromTo(e.blocks[X],{b:(_[F]-_[1])*170},{b:(_[F+1]-_[1])*170,duration:T,ease:Re,immediateRender:!1},u+E)})});let l=c.duration(),f=gsap.timeline({paused:!0}),x=function(){return Math.ceil(Math.hypot(n.stage.clientWidth*.75,n.stage.clientHeight*.5))+2};f.fromTo(n.reveal,{clipPath:"circle(0px at 75% 50%)"},{clipPath:function(){return"circle("+x()+"px at 75% 50%)"},duration:We.duration,ease:We.ease,immediateRender:!1},0),n.omLines.length&&f.fromTo(n.omLines,{yPercent:110},{yPercent:0,duration:Me.duration,stagger:Me.stagger,ease:Me.ease,immediateRender:!1},Me.at*We.duration);let g=l-u+Me.at*We.duration+yo,v=Dn(r,n.wrap);v&&v.pause();let d=function(){return Math.ceil(a())*(n.image?2:1)},A=function(){return d()+So*i()},p=function(){return A()+s()},C=function(){let b=p()+(Math.max(c.duration(),l+f.duration())-u)*i();return v?Math.max(b,p()+g*i()+1.5*window.innerHeight):b},O=ScrollTrigger.create({trigger:n.wrap,start:function(){return"clamp(top "+a()+"px)"},end:function(){return"+="+C()},pin:!0,onRefresh:function(){e.measure(),e.liftPx=s()}}),V=function(b){return function(){return O.start+b()}},w=function(){return window.innerHeight*Po-a()};[0,1,2,3].forEach(function(b){let N=gsap.timeline({onUpdate:t,scrollTrigger:{trigger:n.wrap,start:function(){return O.start-w()+b*On.stagger*i()},end:function(){return O.start-(3-b)*On.stagger*i()},scrub:!0}});Xe.forEach(function([F,_],X){_[0]===b&&N.fromTo(e.blocks[X],{y:-170},{y:F*170,duration:1,ease:Re,immediateRender:!1},0)})}),n.image&&gsap.fromTo(n.image,{y:0},{y:function(){return Math.ceil(a())},ease:"power1.out",immediateRender:!1,scrollTrigger:{trigger:n.wrap,start:function(){return O.start},end:V(d),scrub:!0,invalidateOnRefresh:!0}});let G=gsap.timeline({onUpdate:t});Xe.forEach(function([,b],N){if(b[0]===b[1])return;let[F,_]=To[b[1]];G.fromTo(e.blocks[N],{a:0},{a:(b[1]-b[0])*170,duration:_,ease:Re,immediateRender:!1},F)}),ScrollTrigger.create({animation:G,trigger:n.wrap,start:V(d),end:V(function(){return d()+G.duration()*i()}),scrub:.8}),gsap.fromTo(e.lift,{v:0},{v:1,ease:"none",immediateRender:!1,onUpdate:t,scrollTrigger:{trigger:n.wrap,start:V(A),end:V(p),scrub:!0}}),ScrollTrigger.create({animation:c,trigger:n.wrap,start:V(function(){return p()-u*i()}),end:V(function(){return p()+(c.duration()-u)*i()}),scrub:.8}),ScrollTrigger.create({animation:f,trigger:n.wrap,start:V(function(){return p()+(l-u)*i()}),end:V(function(){return p()+(l-u+f.duration())*i()}),scrub:!0,invalidateOnRefresh:!0}),v&&ScrollTrigger.create({animation:v,trigger:n.wrap,start:V(function(){return p()+g*i()}),end:V(function(){return p()+g*i()+1.5*window.innerHeight}),scrub:.8})});return function(){o.revert()}}var oe=1920,ce=1080,bt="#E5E5E5",Pt="#000000",qn="http://www.w3.org/2000/svg";function Hn(r){let n=r.querySelector("[data-house]");if(!n)return;let e=document.createElementNS(qn,"svg");e.setAttribute("viewBox",`0 0 ${oe} ${ce}`),e.setAttribute("preserveAspectRatio","none"),e.setAttribute("aria-hidden","true"),e.style.cssText="display:block;width:100%;height:100%;";let t=(R,q)=>{let M=document.createElementNS(qn,R);return M.setAttribute("fill",q),e.appendChild(M),M},o=t("polygon",bt),i=t("polygon",Pt),a=t("rect",Pt),s=t("rect",bt),u=t("rect",bt),c=t("rect",Pt);[a,s,u,c].forEach(R=>R.setAttribute("shape-rendering","crispEdges")),n.appendChild(e);let l=(R,q,M,W,j)=>{R.setAttribute("x",q),R.setAttribute("y",M),R.setAttribute("width",Math.max(0,W)),R.setAttribute("height",Math.max(0,j))},f={x:oe*(2/3),y:ce*(1/3)},x=.1,g=.9,v={x:f.x,y:f.y},d={x:f.x,y:f.y},A={x:f.x,y:f.y},p=!1,C=()=>gsap.to(A,{x:gsap.utils.random(oe*.327,oe*.807),duration:gsap.utils.random(4,7),ease:"sine.inOut",onComplete:C}),O=()=>gsap.to(A,{y:gsap.utils.random(ce*.193,ce*.673),duration:gsap.utils.random(2,4),ease:"sine.inOut",onComplete:O});C(),O();function V(){let R=gsap.utils.clamp(oe*x,oe*g,v.x),q=oe-R,M=gsap.utils.clamp(ce*x,ce*g,v.y),W=ce-M;o.setAttribute("points",`0,${M} ${R},0 ${oe},${M} ${oe},${ce} 0,${ce}`),i.setAttribute("points",`${oe},${M} ${R},0 ${R},${M}`),l(a,0,M,R,W);let j=R*.25,S=W*(2/3);l(s,R/2-j/2,M+W-S,j,S),l(u,R,M,q,W);let z=q*.5,L=W/3;l(c,R+q/2-z/2,M+W/2-L/2,z,L)}let w=.1,G=.03;function b(){let q=1-Math.pow(1-(p?w:G),gsap.ticker.deltaRatio(60)),M=p?d:A;v.x+=(M.x-v.x)*q,v.y+=(M.y-v.y)*q,V()}let N=(R,q)=>{let M=n.getBoundingClientRect();!M.width||!M.height||(d.x=gsap.utils.clamp(0,oe,(R-M.left)/M.width*oe),d.y=gsap.utils.clamp(0,ce,(q-M.top)/M.height*ce),p=!0)},F=()=>{p=!1},_=(R,q)=>{let M=n.getBoundingClientRect();R>=M.left&&R<=M.right&&q>=M.top&&q<=M.bottom?N(R,q):F()},E=window.matchMedia("(hover: hover) and (pointer: fine)").matches?ge(_):null,T=R=>{let q=R.touches[0];q&&N(q.clientX,q.clientY)},m={passive:!0};n.addEventListener("touchstart",T,m),n.addEventListener("touchmove",T,m),n.addEventListener("touchend",F,m),n.addEventListener("touchcancel",F,m);let h=!1,U=()=>{h||(h=!0,gsap.ticker.add(b))},I=()=>{h&&(h=!1,gsap.ticker.remove(b))},B=ScrollTrigger.create({trigger:n,start:"top bottom",end:"bottom top",onToggle:R=>R.isActive?U():I()});return V(),U(),function(){I(),B.kill(),gsap.killTweensOf(A),E&&E(),n.removeEventListener("touchstart",T,m),n.removeEventListener("touchmove",T,m),n.removeEventListener("touchend",F,m),n.removeEventListener("touchcancel",F,m),e.remove()}}var Eo=4.1343749999999995,Ao=[175/255,175/255,175/255],Gn=5e3,wo=5e3,Ro=[[1,0],[0,1],[-1,0],[0,-1]],Co=[[0,0,0],[.1,1,0],[.2,1,0],[.3,1,1],[.4,0,1],[1,0,1]],Mo=[[0,0,0],[.1,1,0],[.2,1,1],[.3,1,1],[.4,0,1],[1,0,1]];function Fo(r){let n=r;for(let e=0;e<6;e++){let t=1.26*n*(1-n)*(1-n)+1.7399999999999998*n*n*(1-n)+n*n*n-r,o=3*.42*(1-n)*(1-3*n)+3*.58*n*(2-3*n)+3*n*n;if(Math.abs(t)<1e-5||o===0)break;n-=t/o}return 3*n*n*(1-n)+n*n*n}function zo(r,n,e){for(let t=1;t<r.length;t++)if(n<=r[t][0]){let o=r[t-1],i=r[t],a=Fo((n-o[0])/(i[0]-o[0]));e[0]=o[1]+(i[1]-o[1])*a,e[1]=o[2]+(i[2]-o[2])*a;return}e[0]=r[r.length-1][1],e[1]=r[r.length-1][2]}var Nn=(r,n)=>{if(r<0||n<0||r>=20||n>=20)return!1;let e=20/2;return Math.hypot(r+.5-e,n+.5-e)<=e};function Lo(){let r=[];for(let n=0;n<20;n++)for(let e=0;e<20;e++){if(!Nn(e,n))continue;let t=Ro.filter(i=>Nn(e+i[0],n+i[1])),o=t[Math.floor(Math.random()*t.length)];r.push({cx:185+e*31.5+27.5625/2,cy:185+n*31.5+27.5625/2,dx:o[0],dy:o[1],delay:Math.floor(Math.random()*wo)})}return r}var Uo=`#version 300 es
in vec2 aCorner; in vec3 aDot;            // corner of a unit quad; dot center (px) + radius (px)
uniform vec2 uSize;
out vec2 vLocal; out float vR;
void main() {
  vec2 p = aDot.xy + aCorner * (aDot.z + 1.0);
  vLocal = aCorner * (aDot.z + 1.0); vR = aDot.z;
  gl_Position = vec4(p / uSize * 2.0 - 1.0, 0.0, 1.0);
  gl_Position.y = -gl_Position.y;
}`,Do=`#version 300 es
precision highp float;
in vec2 vLocal; in float vR; out vec4 o;
void main() {
  float a = clamp(vR - length(vLocal) + 0.5, 0.0, 1.0);   // antialiased circle edge
  o = vec4(a, 0.0, 0.0, a);
}`,Wn=`#version 300 es
in vec2 aPos; out vec2 vUv;
void main() { vUv = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }`,_o=`#version 300 es
precision highp float;
in vec2 vUv; out vec4 o;
uniform sampler2D uTex; uniform vec2 uDir; uniform float uWeights[64]; uniform int uTaps;
void main() {
  float a = texture(uTex, vUv).r * uWeights[0];
  for (int i = 1; i < 64; i++) {
    if (i >= uTaps) break;
    a += (texture(uTex, vUv + uDir * float(i)).r + texture(uTex, vUv - uDir * float(i)).r) * uWeights[i];
  }
  o = vec4(a, 0.0, 0.0, 1.0);
}`,ko=`#version 300 es
precision highp float;
in vec2 vUv; out vec4 o;
uniform sampler2D uTex; uniform vec3 uBg;
void main() {
  float a = clamp(20.0 * texture(uTex, vUv).r - 10.0, 0.0, 1.0);   // feColorMatrix alpha row: 0 0 0 20 \u221210
  o = vec4(mix(uBg, vec3(0.0), a), 1.0);                            // black dots over the grey background
}`;function Tt(r,n,e){let t=r.createProgram();return[[r.VERTEX_SHADER,n],[r.FRAGMENT_SHADER,e]].forEach(([o,i])=>{let a=r.createShader(o);r.shaderSource(a,i),r.compileShader(a),r.attachShader(t,a)}),r.linkProgram(t),t}function Xn(r,n,e){let t=r.createTexture();r.bindTexture(r.TEXTURE_2D,t),r.texImage2D(r.TEXTURE_2D,0,r.RGBA8,n,e,0,r.RGBA,r.UNSIGNED_BYTE,null),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE);let o=r.createFramebuffer();return r.bindFramebuffer(r.FRAMEBUFFER,o),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,t,0),{tex:t,fb:o}}function Io(r){let n=document.createElement("canvas");n.className="pulse-dots__canvas",n.setAttribute("aria-hidden","true"),n.style.cssText="display:block;width:100%;height:100%;";let e=n.getContext("webgl2",{antialias:!1,alpha:!1,premultipliedAlpha:!1});if(!e)return null;r.appendChild(n);let t=Lo(),o=t.length*2,i=new Float32Array(o*3),a=Tt(e,Uo,Do),s=Tt(e,Wn,_o),u=Tt(e,Wn,ko),c=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,c),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW);let l=e.createBuffer(),f=e.createVertexArray();e.bindVertexArray(f);let x=e.getAttribLocation(a,"aCorner");e.bindBuffer(e.ARRAY_BUFFER,c),e.enableVertexAttribArray(x),e.vertexAttribPointer(x,2,e.FLOAT,!1,0,0),x=e.getAttribLocation(a,"aDot"),e.bindBuffer(e.ARRAY_BUFFER,l),e.bufferData(e.ARRAY_BUFFER,i.byteLength,e.DYNAMIC_DRAW),e.enableVertexAttribArray(x),e.vertexAttribPointer(x,3,e.FLOAT,!1,0,0),e.vertexAttribDivisor(x,1);let g=e.createVertexArray();e.bindVertexArray(g),[s,u].forEach(m=>{let h=e.getAttribLocation(m,"aPos");e.bindBuffer(e.ARRAY_BUFFER,c),e.enableVertexAttribArray(h),e.vertexAttribPointer(h,2,e.FLOAT,!1,0,0)}),e.bindVertexArray(null);let v=0,d=0,A=1,p=null,C=null,O=new Float32Array(64),V=1;function w(){let m=Math.min(window.devicePixelRatio||1,2),h=Math.max(1,Math.round(r.clientWidth*m)),U=Math.max(1,Math.round(r.clientHeight*m));if(h===v&&U===d)return;v=h,d=U,n.width=v,n.height=d,A=v/1e3,[p,C].forEach(R=>{R&&(e.deleteTexture(R.tex),e.deleteFramebuffer(R.fb))}),p=Xn(e,v,d),C=Xn(e,v,d);let I=Eo*A;V=Math.min(64,Math.ceil(I*3)+1);let B=0;O=new Float32Array(64);for(let R=0;R<V;R++)O[R]=Math.exp(-(R*R)/(2*I*I)),B+=R===0?O[R]:2*O[R];for(let R=0;R<V;R++)O[R]/=B}let G=[0,0];function b(m){w();let h=0;for(let U of t)for(let I of[Co,Mo]){let B=(m+U.delay)%Gn/Gn;zo(I,B,G),i[h++]=(U.cx+U.dx*G[1]*31.5)*A,i[h++]=(U.cy+U.dy*G[1]*31.5)*A,i[h++]=27.5625/2*G[0]*A}e.viewport(0,0,v,d),e.bindFramebuffer(e.FRAMEBUFFER,p.fb),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.useProgram(a),e.uniform2f(e.getUniformLocation(a,"uSize"),v,d),e.bindVertexArray(f),e.bindBuffer(e.ARRAY_BUFFER,l),e.bufferSubData(e.ARRAY_BUFFER,0,i),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,o),e.disable(e.BLEND),e.useProgram(s),e.bindVertexArray(g),e.uniform1fv(e.getUniformLocation(s,"uWeights"),O),e.uniform1i(e.getUniformLocation(s,"uTaps"),V),e.activeTexture(e.TEXTURE0),e.uniform1i(e.getUniformLocation(s,"uTex"),0),e.bindFramebuffer(e.FRAMEBUFFER,C.fb),e.bindTexture(e.TEXTURE_2D,p.tex),e.uniform2f(e.getUniformLocation(s,"uDir"),1/v,0),e.drawArrays(e.TRIANGLE_STRIP,0,4),e.bindFramebuffer(e.FRAMEBUFFER,p.fb),e.bindTexture(e.TEXTURE_2D,C.tex),e.uniform2f(e.getUniformLocation(s,"uDir"),0,1/d),e.drawArrays(e.TRIANGLE_STRIP,0,4),e.bindFramebuffer(e.FRAMEBUFFER,null),e.useProgram(u),e.bindTexture(e.TEXTURE_2D,p.tex),e.uniform1i(e.getUniformLocation(u,"uTex"),0),e.uniform3fv(e.getUniformLocation(u,"uBg"),Ao),e.drawArrays(e.TRIANGLE_STRIP,0,4)}let N=window.matchMedia("(prefers-reduced-motion: reduce)").matches,F=0,_=!1,X=performance.now();function E(m){F=requestAnimationFrame(E),b(m-X)}let T=new IntersectionObserver(m=>{_=m[0].isIntersecting,cancelAnimationFrame(F),_&&!N?F=requestAnimationFrame(E):_&&b(0)},{threshold:0});return T.observe(r),()=>{T.disconnect(),cancelAnimationFrame(F);let m=e.getExtension("WEBGL_lose_context");m&&m.loseContext(),n.remove()}}function Yn(r){let n=r.querySelectorAll("[data-pulse-dots]");if(!n.length)return;let e=[];return n.forEach(t=>{let o=Io(t);o&&e.push(o)}),()=>e.forEach(t=>t())}var Ye=`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision mediump float;in vec3 aVertexPosition;
in vec2 aTextureCoord;uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;out vec2 vTextureCoord;
out vec3 vVertexPosition;void main() {
gl_Position = uPMatrix * uMVMatrix * vec4(aVertexPosition, 1.0);
vTextureCoord = aTextureCoord;
}`,Kn=`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision mediump float;in vec3 aVertexPosition;
in vec2 aTextureCoord;uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
uniform mat4 uTextureMatrix;out vec2 vTextureCoord;
out vec3 vVertexPosition;void main() {
gl_Position = uPMatrix * uMVMatrix * vec4(aVertexPosition, 1.0);
vTextureCoord = (uTextureMatrix * vec4(aTextureCoord, 0.0, 1.0)).xy;
}`,jn=`#version 300 es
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
}`,$n=[`#version 300 es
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
}`],Zn=`#version 300 es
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
}`,Jn=`#version 300 es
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
}fragColor = color;}`,Qn=`#version 300 es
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
}`,er=[`#version 300 es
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
fragColor = color;}`],tr=[`#version 300 es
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
}`],nr=`#version 300 es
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
}`;var yt=60,Bo=1.5,Vo=1,rr=150,St=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);function or(r){let n=r.querySelector("[data-dots-fx]");if(!n||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let e=document.createElement("canvas");e.setAttribute("aria-hidden","true"),Object.assign(e.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block"}),getComputedStyle(n).position==="static"&&(n.style.position="relative"),n.appendChild(e);let t=e.getContext("webgl2",{antialias:!1,alpha:!1,premultipliedAlpha:!1});if(!t){e.remove();return}let o=!!t.getExtension("EXT_color_buffer_float"),i=t.getExtension("KHR_parallel_shader_compile");function a(S,z){let L=t.createShader(S);return t.shaderSource(L,z),t.compileShader(L),L}let s=[];function u(S,z=Kn){let L=t.createProgram(),Y=a(t.VERTEX_SHADER,z),Q=a(t.FRAGMENT_SHADER,S);t.attachShader(L,Y),t.attachShader(L,Q),t.bindAttribLocation(L,0,"aVertexPosition"),t.bindAttribLocation(L,1,"aTextureCoord"),t.linkProgram(L);let Z={p:L,v:Y,f:Q,loc:{}};return s.push(Z),Z}function c(S){let{p:z,v:L,f:Y}=S;t.getProgramParameter(z,t.LINK_STATUS)||console.error("[dots-fx]",t.getProgramInfoLog(z),t.getShaderInfoLog(L),t.getShaderInfoLog(Y));let Q=t.getProgramParameter(z,t.ACTIVE_UNIFORMS);for(let Z=0;Z<Q;Z++){let H=t.getActiveUniform(z,Z);S.loc[H.name]=t.getUniformLocation(z,H.name)}t.deleteShader(L),t.deleteShader(Y)}let l={bg:u(jn,Ye),shapes:$n.map(S=>u(S,Zn)),trailSim:u(Qn,Ye),trail:u(Jn),blur:er.map(S=>u(S)),bloom:tr.map(S=>u(S)),gmap:u(nr,Ye)},f=t.createVertexArray();t.bindVertexArray(f);let x=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,x),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,3,t.FLOAT,!1,0,0);let g=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,g),t.bufferData(t.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),t.STATIC_DRAW),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,2,t.FLOAT,!1,0,0);let v=[];function d(S,z,L=!1){let Y=t.createTexture();t.bindTexture(t.TEXTURE_2D,Y),L&&o?t.texImage2D(t.TEXTURE_2D,0,t.RGBA16F,S,z,0,t.RGBA,t.HALF_FLOAT,null):t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,S,z,0,t.RGBA,t.UNSIGNED_BYTE,null),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE);let Q=t.createFramebuffer();t.bindFramebuffer(t.FRAMEBUFFER,Q),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Y,0),t.clearColor(0,0,0,1),t.clear(t.COLOR_BUFFER_BIT);let Z={tex:Y,fb:Q,w:S,h:z};return v.push(Z),Z}function A(){v.forEach(S=>{t.deleteTexture(S.tex),t.deleteFramebuffer(S.fb)}),v.length=0}function p(S,z,L,Y){t.useProgram(S.p);let Q=z?z.w:e.width,Z=z?z.h:e.height;t.bindFramebuffer(t.FRAMEBUFFER,z?z.fb:null),t.viewport(0,0,Q,Z);let H=S.loc;H.uMVMatrix&&t.uniformMatrix4fv(H.uMVMatrix,!1,St),H.uPMatrix&&t.uniformMatrix4fv(H.uPMatrix,!1,St),H.uTextureMatrix&&t.uniformMatrix4fv(H.uTextureMatrix,!1,St),H.uResolution&&t.uniform2f(H.uResolution,Q,Z),H.uArtboardResolution&&t.uniform2f(H.uArtboardResolution,1920,1920),H.uAspectRatio&&t.uniform1f(H.uAspectRatio,1),H.uMousePos&&t.uniform2f(H.uMousePos,C.x,C.y),H.uIsMask&&t.uniform1i(H.uIsMask,0),H.uParentTrackMouse&&t.uniform1f(H.uParentTrackMouse,0);let xe=0;Object.keys(L).forEach(le=>{H[le]&&(t.activeTexture(t.TEXTURE0+xe),t.bindTexture(t.TEXTURE_2D,L[le].tex),t.uniform1i(H[le],xe),xe++)}),Object.keys(Y||{}).forEach(le=>{if(!H[le])return;let be=Y[le];Array.isArray(be)?t.uniform2f(H[le],be[0],be[1]):t.uniform1f(H[le],be)}),t.drawArrays(t.TRIANGLE_STRIP,0,4)}let C={x:.5,y:.5},O={x:.5,y:.5},V=0,w=null,G=0;function b(){A();let S=Math.min(Bo,window.devicePixelRatio||1),z=Math.max(1,Math.round(n.clientWidth*S)),L=Math.max(1,Math.round(n.clientHeight*S));e.width=z,e.height=L;let Y=H=>[Math.max(1,Math.round(z*H)),Math.max(1,Math.round(L*H))];w={a:d(z,L),b:d(z,L),pp:[d(...Y(.5),!0),d(...Y(.5),!0)],trail:d(z,L),blur1:d(...Y(1)),blur2:d(...Y(1)),blur3:d(...Y(1)),blur4:d(...Y(1)),bth:d(...Y(1)),bd1:d(...Y(1)),bd2:d(...Y(1)),bs1:d(...Y(1)),bs2:d(...Y(1)),bloom:d(z,L)},p(l.bg,w.a,{});let Q=w.a,Z=w.b;l.shapes.forEach(H=>{p(H,Z,{uBgTexture:Q});let xe=Q;Q=Z,Z=xe}),w.base=Q,G=0}function N(){if(!w)return;let S=w.pp[G],z=w.pp[1-G];p(l.trailSim,z,{uPingPongTexture:S},{uTime:V,uPreviousMousePos:[O.x,O.y]}),G=1-G,p(l.trail,w.trail,{uTexture:w.base,uPingPongTexture:z}),p(l.blur[0],w.blur1,{uTexture:w.trail}),p(l.blur[1],w.blur2,{uTexture:w.blur1}),p(l.blur[2],w.blur3,{uTexture:w.blur2}),p(l.blur[3],w.blur4,{uTexture:w.blur3});let L=w.blur4;p(l.bloom[0],w.bth,{uTexture:L}),p(l.bloom[1],w.bd1,{uTexture:w.bth}),p(l.bloom[2],w.bd2,{uTexture:w.bd1,uBgTexture:L}),p(l.bloom[3],w.bs1,{uTexture:w.bd2}),p(l.bloom[4],w.bs2,{uTexture:w.bs1,uBgTexture:L}),p(l.bloom[5],w.bloom,{uTexture:w.bs2,uBgTexture:L}),p(l.gmap,null,{uTexture:w.bloom},{uTime:0}),O.x=C.x,O.y=C.y}let F=rr,X=ge((S,z)=>{let L=e.getBoundingClientRect();!L.width||!L.height||(C.x=(S-L.left)/L.width,C.y=1-(z-L.top)/L.height,F=0,U())}),E=null,T=0,m=!1;function h(S){if(!m||F>=rr){E=null;return}if(E=requestAnimationFrame(h),S-T<1e3/yt-1)return;let z=T?Math.min(S-T,100):1e3/yt;T=S,V+=Vo*(z/(1e3/yt)),N(),F++}function U(){q&&m&&!E&&(O.x=C.x,O.y=C.y,T=0,E=requestAnimationFrame(h))}let I=new IntersectionObserver(([S])=>{m=S.isIntersecting,m?U():E&&(cancelAnimationFrame(E),E=null)});I.observe(n);let B=null,R=new ResizeObserver(()=>{clearTimeout(B),B=setTimeout(()=>{q&&(b(),N())},60)});R.observe(n);let q=!1,M=null;function W(){M=null,s.forEach(c),q=!0,b(),N()}function j(){s.every(S=>t.getProgramParameter(S.p,i.COMPLETION_STATUS_KHR))?W():M=requestAnimationFrame(j)}return i?M=requestAnimationFrame(j):W(),function(){M&&cancelAnimationFrame(M),E&&cancelAnimationFrame(E),E=null,clearTimeout(B),I.disconnect(),R.disconnect(),X(),A(),s.forEach(L=>t.deleteProgram(L.p)),t.deleteBuffer(x),t.deleteBuffer(g),t.deleteVertexArray(f);let z=t.getExtension("WEBGL_lose_context");z&&z.loseContext(),e.remove()}}var qo="#BBC0C8",Ho="#FFFFFF";var Et='"Suisseintl Book", Arial, sans-serif';var ir=[{r:650,start:-47.2},{r:625,start:-2.2},{r:600,start:147.8},{r:575,start:-32.2},{r:550,start:27.8}],Go=3,No=1.325,ze=5,Wo=.4,ar=20,Xo=2;function sr(r){let n=r.querySelectorAll("[data-text-rings]");if(!n.length)return;let e=[],t=gsap.parseEase("power1.inOut"),o=i=>{let a=(i%ze+ze)%ze/ze;return a<.4?1-t(a/.4):a<.6?0:t((a-.6)/.4)};return n.forEach(i=>{let a=(i.getAttribute("data-text")||"").trim();if(!a)return;let s=Array.from(Array(Go).fill(a).join(" ").toUpperCase()),u=window.matchMedia("(prefers-reduced-motion: reduce)").matches,c=document.createElement("canvas");c.setAttribute("aria-hidden","true"),Object.assign(c.style,{display:"block",width:"100%",height:"100%"}),i.appendChild(c);let l=c.getContext("2d"),f=[],x=0,g=new Map,v=2;function d(){l.font=`24px ${Et}`,f=s.map(T=>l.measureText(T).width),x=(3363-f.reduce((T,m)=>T+m,0))/(s.length-1)}let A=null;function p(){g=new Map,l.font=`24px ${Et}`;let E=24,T=24*.35,m=[...new Set(s)].filter(B=>B!==" ").map(B=>({ch:B,w:l.measureText(B).width})),h=Math.ceil((E+T+v*2)*C),U=0;m.forEach(B=>{B.sx=U,B.sw=Math.ceil((B.w+v*2)*C),U+=B.sw+2}),A=document.createElement("canvas"),A.width=Math.max(1,U),A.height=Math.max(1,h);let I=A.getContext("2d");I.font=`${24*C}px ${Et}`,I.fillStyle=Ho,I.textBaseline="alphabetic",m.forEach(B=>{I.fillText(B.ch,B.sx+v*C,(v+E)*C),g.set(B.ch,{sx:B.sx,sw:B.sw,x:-B.w/2-v,y:-E-v,w:B.sw/C,h:h/C})})}let C=1;function O(){let E=Math.min(Xo,window.devicePixelRatio||1),T=i.clientWidth;c.width=Math.max(1,Math.round(T*E)),c.height=Math.max(1,Math.round(i.clientHeight*E)),C=c.width/1920}let V=0;function w(){l.setTransform(1,0,0,1,0,0),l.fillStyle=qo,l.fillRect(0,0,c.width,c.height);let E=u?0:t(V%ar/ar)*Math.PI*2;ir.forEach((T,m)=>{let h=ir.length-1-m,U=u?0:o(V-ze+h*Wo),I=x+U*No*24,B=2*Math.PI*T.r,R=T.start*Math.PI/180+E,q=0;for(let M=0;M<s.length;M++){let W=f[M];if(q+W>B)break;let j=g.get(s[M]);if(j){let S=R+(q+W/2)/T.r,z=Math.cos(S),L=Math.sin(S);l.setTransform(-L*C,z*C,-z*C,-L*C,(960+T.r*z)*C,(960+T.r*L)*C),l.drawImage(A,j.sx,0,j.sw,A.height,j.x,j.y,j.w,j.h)}q+=W+I}})}let G=(E,T)=>{V+=T/1e3,w()},b=!1,N=()=>{!b&&!u&&(b=!0,gsap.ticker.add(G))},F=()=>{b&&(b=!1,gsap.ticker.remove(G))},_=new ResizeObserver(()=>{O(),p(),w()});_.observe(i),O(),d(),p(),w(),document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>{d(),p(),w()});let X=ScrollTrigger.create({trigger:i,start:"top bottom",end:"bottom top",onToggle:E=>E.isActive?N():F()});X.isActive&&N(),e.push(()=>{F(),X.kill(),_.disconnect(),c.remove()})}),()=>e.forEach(i=>i())}var Ee={radius:4,ease:.12,followEase:.2,ragged:.6,maxSide:.85},cr=r=>{let n=Math.sin(r*127.1+311.7)*43758.5453;return n-Math.floor(n)},Yo=r=>{let n=Math.floor(r),e=r-n,t=e*e*(3-2*e);return cr(n)*(1-t)+cr(n+1)*t};function lr(r){let n=r.querySelector("[data-type-field]");if(!n||!window.matchMedia("(min-width: 992px) and (hover: hover) and (pointer: fine)").matches)return;let e=n.getAttribute("data-text");if(!e||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let t=n.parentElement,o=[],i=Array.from(e),a=[0];i.forEach((E,T)=>{E.trim()&&a.push(T+1)});let s=a.length-1,u=E=>i.slice(0,a[E]).join(""),c=0,l=18,f=0,x=0,g=0,v=-1e5,d=-1e5,A=!1,p=!1;function C(){n.textContent="";let E=getComputedStyle(n);c=parseFloat(E.paddingTop),l=parseFloat(E.lineHeight),f=n.offsetHeight;let T=Math.max(1,Math.floor((f-c-parseFloat(E.paddingBottom))/l)),m=document.createDocumentFragment(),h=[];for(let U=0;U<T;U++){let I=document.createElement("div");I.className="type-field__row",m.appendChild(I),h.push({el:I,cur:o[U]?o[U].cur:0,drawn:0})}n.appendChild(m),n.setAttribute("aria-hidden","true"),o=h}function O(E){let T=Math.max(0,Math.min(s,Math.round(E.cur)));T!==E.drawn&&(E.el.textContent=u(T),E.drawn=T)}function V(E,T){if(!o.length)return;let m=Math.min(T,50)/16.667,h=M=>1-Math.pow(1-M,m),U=J.scroll,I=Math.min(Math.max(x-U,0),g-U-f);d+=(v-I-c-d)*h(Ee.followEase);let B=Math.floor(d/l),R=U*.004,q=A&&v>=x-U&&v<=g-U;for(let M=0;M<o.length;M++){let W=o[M],j=Math.abs(M-B),S=0;if(q){if(j===0)S=s;else if(j<=Ee.radius){let z=1-j/(Ee.radius+1);S=1+Math.min(Ee.maxSide,z*(1-Ee.ragged/2+Ee.ragged*Yo(M*1.3+R)))*(s-1)}}W.cur+=(S-W.cur)*h(Ee.ease),O(W)}}function w(){p||(gsap.ticker.add(V),p=!0)}function G(){p&&(gsap.ticker.remove(V),p=!1)}let b=ge((E,T)=>{d<-1e4&&(d=T),v=T,A=!0}),N=()=>{A=!1};document.documentElement.addEventListener("mouseleave",N),C();let F=ScrollTrigger.create({trigger:t,start:"top bottom",end:"bottom top",onRefresh(E){x=E.start+window.innerHeight,g=E.end},onToggle(E){E.isActive?w():G()}});F.isActive&&w();let _,X=()=>{clearTimeout(_),_=setTimeout(()=>{Math.floor((n.offsetHeight-c-parseFloat(getComputedStyle(n).paddingBottom))/l)!==o.length&&(C(),ScrollTrigger.refresh())},150)};return window.addEventListener("resize",X),function(){G(),clearTimeout(_),b(),document.documentElement.removeEventListener("mouseleave",N),window.removeEventListener("resize",X),F.kill(),n.textContent="",n.removeAttribute("aria-hidden")}}var ur={duration:.5,ease:"power3"};function dr(r){let n=r.querySelectorAll("[data-cursor-label]");if(!n.length||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let e=[];if(n.forEach(t=>{let o=t.querySelector("[data-cursor-label-item]");if(!o)return;let i=gsap.quickTo(o,"x",ur),a=gsap.quickTo(o,"y",ur),s=0,u=0,c=!1,l=new ResizeObserver(()=>{s=o.offsetWidth,u=o.offsetHeight});l.observe(o),s=o.offsetWidth,u=o.offsetHeight;let x=ge((v,d)=>{let A=t.getBoundingClientRect();if(!(v>=A.left&&v<=A.right&&d>=A.top&&d<=A.bottom)){c&&(c=!1,t.dispatchEvent(new CustomEvent("cursorlabel:leave")));return}let C=gsap.utils.clamp(0,Math.max(0,A.width-s),v-A.left-s/2),O=gsap.utils.clamp(0,Math.max(0,A.height-u),d-A.top-u/2);if(!c){c=!0,i(C,C),a(O,O),t.dispatchEvent(new CustomEvent("cursorlabel:enter"));return}i(C),a(O)}),g=()=>{c&&(c=!1,t.dispatchEvent(new CustomEvent("cursorlabel:leave")))};document.documentElement.addEventListener("mouseleave",g),e.push(()=>{x(),document.documentElement.removeEventListener("mouseleave",g),l.disconnect(),gsap.killTweensOf(o),gsap.set(o,{clearProps:"transform"})})}),!!e.length)return()=>e.forEach(t=>t())}var Ko=["#555555","#727272","#838383","#B1B1B1","#D3D3D3","#E5E5E5"],jo=["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","0","1","2","3","4","5","6","7","8","9","<",">","%","&","@","!","#","$","^","*","(",")","-","_","+","=","{","}","[","]","|","\\",":",";",'"',"?","/","~","`"],$o="#FFFFFF";var vr="power3.out";function fr(r){let n=r.querySelectorAll("[data-scramble-hover] [data-split]");if(!n.length||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let e=[];return n.forEach(t=>{let o=[],i=[],a=[];function s(){if(i.length&&i[0].isConnected)return;let f=t.querySelectorAll(":scope > div > div");o=(f.length?[...f]:[t]).map(g=>SplitText.create(g,{type:"chars",aria:"none"})),i=o.flatMap(g=>g.chars),a=f.length?[...t.children].map(g=>({el:g,overflow:g.style.overflow})):[],i.forEach(g=>{g.dataset.orig=g.textContent})}function u(f){f.textContent=f.dataset.orig,f.style.border=""}let c=()=>{s(),a.forEach(x=>{x.el.style.overflow="visible"});let f=(i.length-1)/2;i.forEach((x,g)=>{gsap.to(x,{color:$o,ease:vr,duration:.3,delay:Math.abs(g-f)*.03,overwrite:"auto",onStart:()=>{let v=gsap.utils.random(["0","1"]),d=gsap.utils.random(["0","1","2"]);v==1&&(x.textContent=gsap.utils.random(jo)),d==1&&(x.style.border=`1px solid ${gsap.utils.random(Ko)}`)}})})},l=()=>{if(!i.length)return;let f=getComputedStyle(t).color,x=(i.length-1)/2;a.forEach(g=>{g.el.style.overflow=g.overflow}),i.forEach((g,v)=>{gsap.to(g,{color:f,ease:vr,duration:.3,delay:Math.abs(v-x)*.03,overwrite:"auto",onStart:()=>u(g)})})};t.addEventListener("mouseenter",c),t.addEventListener("mouseleave",l),e.push(()=>{t.removeEventListener("mouseenter",c),t.removeEventListener("mouseleave",l),gsap.killTweensOf(i),o.forEach(f=>f.revert()),o=[],i=[],a=[]})}),()=>e.forEach(t=>t())}var Zo=1,Jo=1,Qo=2,ei=[[1,0],[0,1],[2,1],[0,2],[2,2],[1,3]],mr=[[0,[4,4,4]],[0,[6,6,6]],[0,[4,4,5]],[0,[6,6,7]],[1,[3,4,4]],[1,[5,5,5]],[1,[7,7,7]],[1,[5,5,6]],[2,[3,4,4]],[2,[5,5,5]],[2,[7,7,7]],[2,[5,5,6]],[3,[3,4,4]],[3,[5,5,5]],[3,[7,7,7]],[3,[5,5,6]]],pr=new WeakMap;function gr(r){let n=Array.from(r.querySelectorAll("[data-info-logo]"));if(!n.length)return function(){};let e=n.map(function(t){let o=mr.map(function([a,s]){return{x:s[0]*170,y:a*170,o:!1}}).concat(ei.map(function([a,s]){return{x:a*170,y:s*170,o:!0}})),i=Ne(t,o);return pr.set(t,i),i});return function(){e.forEach(function(t){t.destroy()})}}function hr(r){let n=Array.from(r.querySelectorAll("[data-info-logo]"));if(!n.length)return function(){};let e=gsap.matchMedia();return e.add("(min-width: 1280px)",function(){n.filter(function(t){return t.getClientRects().length}).forEach(ti)}),function(){e.revert()}}function ti(r){let n=r.parentElement,e=pr.get(r);if(!e)return;let t=Array.from(r.querySelectorAll("[data-info-logo-layer]")),o=e.mark;function i(){return r.offsetWidth/1360}function a(){return Ge(n)}function s(){let g=r.getBoundingClientRect(),v=n.getBoundingClientRect();return Math.ceil(a()+(g.bottom-v.top))}let u=gsap.timeline({paused:!0,onUpdate:o});He.forEach(function(g,v){mr.forEach(function([,d],A){if(d[v]===d[v+1])return;let[p,C]=g[d[v+1]];u.fromTo(e.blocks[A],{x:d[v]*170},{x:d[v+1]*170,duration:C,ease:Re,immediateRender:!1},p)})});let c=gsap.timeline({paused:!0}),l=u.duration();t.forEach(function(g,v){c.set(g,{visibility:"visible"},l+(Zo+Jo*v)*170)}),c.to({},{duration:t.length?Qo*170:0},Math.max(c.duration(),l));let f=function(){return Math.max(c.duration(),l)},x=ScrollTrigger.create({trigger:n,start:function(){return"clamp(top "+a()+"px)"},end:function(){return"+="+(s()+f()*i())},pin:!0,onRefresh:function(){e.measure(),e.liftPx=s()}});gsap.fromTo(e.lift,{v:0},{v:1,ease:"none",immediateRender:!1,onUpdate:o,scrollTrigger:{trigger:n,start:function(){return x.start},end:function(){return x.start+s()},scrub:!0}}),ScrollTrigger.create({animation:u,trigger:n,start:function(){return x.start+s()},end:function(){return x.start+s()+l*i()},scrub:.8}),t.length&&ScrollTrigger.create({animation:c,trigger:n,start:function(){return x.start+s()},end:function(){return x.start+s()+c.duration()*i()},scrub:!0})}function At(r,n){let e=null;K(Sn(r)),K(Hn(r)),K(fr(r)),K(Bn(r)),K(Ln(r)),K(gr(r)),K(En(r));let t=document.querySelector("[data-load-wrap]");return t&&(e=n&&!sessionStorage.getItem("visited")?An(r):null,e?K(function(){e.kill()}):(gsap.set(t,{display:"none"}),gsap.set("[data-load-reset]",{autoAlpha:1}))),K(Cn(r)),K(Mn(r)),K(Oe(r)),Ie(r),K(Fn(r)),e}function Ke(r){if(K(Vn(r)),K(hr(r)),K(_n(r)),r.querySelector("[data-flip-element]")){let n=gsap.matchMedia();n.add("(min-width: 992px)",()=>zn(r)),K(()=>n.revert())}K(we(r.querySelector("[data-type-field]"),()=>lr(r))),K(dr(r)),K(we(r.querySelector("[data-pulse-dots]"),()=>Yn(r))),K(or(r)),K(sr(r)),ScrollTrigger.sort()}var ni={lines:{duration:.8,stagger:.08},words:{duration:.6,stagger:.06},chars:{duration:.4,stagger:.01}};function je(r){var n=[];return r.querySelectorAll("[data-split]").forEach(function(e){var t=e.dataset.splitReveal||"lines",o=t==="lines"?"lines":t==="words"?"lines, words":"lines, words, chars";n.push(SplitText.create(e,{type:o,mask:"lines",autoSplit:!0,reduceWhiteSpace:!1,aria:t==="lines"?"none":"auto",deepSlice:!1,onSplit:function(i){gsap.set(e,{autoAlpha:1});var a=ni[t],s={yPercent:110,duration:a.duration,stagger:a.stagger,ease:"expo.out"};return e._splitInVP===void 0&&(e._splitInVP=ScrollTrigger.isInViewport(e)),e._splitInVP?s.delay=.5:s.scrollTrigger={trigger:e,start:"clamp(top 75%)",once:!0},gsap.from(i[t],s)}}))}),function(){n.forEach(function(e){e.revert()})}}var yr=Nr(xr());var br=window.matchMedia("(prefers-reduced-motion: reduce)"),Ct=.9;function Pr(r){let n=document.querySelector("[data-transition-wrap]"),e=n&&n.querySelector("[data-transition-dark]"),t=gsap.timeline({onComplete:()=>{r.remove(),n&&gsap.set(n,{clearProps:"zIndex"})}});if(br.matches||!e)return t.set(r,{autoAlpha:0});t.set(n,{zIndex:2}),t.fromTo(e,{autoAlpha:0},{autoAlpha:ke,duration:Ct,ease:ve},0);let o=gsap.getProperty(r,"y");return t.fromTo(r,{y:o},{y:o-window.innerHeight*.25,duration:Ct,ease:ve},0),t.set(e,{autoAlpha:0}),t}function Mt(r,n,e="100vh"){let t=gsap.timeline();return br.matches?t.set(r,{autoAlpha:1}):(t.set(r,{zIndex:3},0),t.fromTo(r,{y:e},{y:"0vh",duration:Ct,ease:ve},0)),t.add("pageReady"),t.call(function(){gsap.set(r,{clearProps:"zIndex"}),n(r)},null,"pageReady"),new Promise(o=>{t.call(o,null,"pageReady")})}function Ft(r,n,e){let t=document.querySelector("[data-transition-wrap]"),o=t&&t.querySelector("[data-transition-dark]");t&&gsap.set(t,{zIndex:2}),gsap.set(r,{position:"relative"});let i=Mt(r,n,e);return document.documentElement.classList.add("is--entered"),i.then(function(){o&&gsap.set(o,{autoAlpha:0}),t&&gsap.set(t,{clearProps:"zIndex"})})}var Ae=null,zt=!1;function Lt(r){gsap.set(r,{clearProps:"position,top,left,right,transform"}),window.scrollTo(0,0),J.scrollTo(0,{immediate:!0,force:!0}),J.resize()}function ri(r){let n=r.querySelector("h1")||r;n.hasAttribute("tabindex")||n.setAttribute("tabindex","-1"),n.focus({preventScroll:!0})}var Tr={sync:!0,beforeLeave(r){zt=ut({keepCurtain:!0}),J.stop(),Ae||(Ae=lt()),ScrollTrigger.getAll().forEach(function(n){n.kill(!1)}),gsap.set(r.current.container,{y:-window.scrollY}),window.scrollTo(0,0),J.scrollTo(0,{immediate:!0,force:!0})},beforeEnter(r){Ae||(Ae=lt()),gsap.set(r.next.container,{position:"fixed",top:0,left:0,right:0}),on(),At(r.next.container,!1)},leave(r){return Pr(r.current.container,r.next.container)},enter(r){return zt&&(tn(),zt=!1),K(je(r.next.container)),Mt(r.next.container,Lt)},afterLeave(){Ae&&(Ae(),Ae=null)},afterEnter(r){an(r),Ke(r.next.container),J.start(),ScrollTrigger.refresh(),ri(r.next.container)}};document.addEventListener("DOMContentLoaded",function(){barba.use(yr.default),barba.init({preventRunning:!0,timeout:7e3,prevent:function({el:r}){if(!r||!r.href)return!1;let n=new URL(r.href,location.href);return!!n.hash&&n.pathname===location.pathname},transitions:[{name:"default",...Tr,once(r){let n=document.querySelector("[data-menu-status]");nn(),rn(),n&&(Ie(n),Oe(n)),document.querySelector("[data-load-wrap]")||sessionStorage.setItem("visited","1");let e=r.next.container,t=At(e,!0);t?(t.pause(0),requestAnimationFrame(function(){requestAnimationFrame(function(){gsap.ticker.lagSmoothing(50,17),t.play()})}),t.call(function(){let o=document.querySelector("[data-load-bg]");K(je(e)),Ft(e,function(i){Lt(i),Ke(i),ScrollTrigger.refresh(),gsap.delayedCall(0,function(){gsap.ticker.lagSmoothing(0),J.start()})},o?o.offsetHeight:void 0)},null,"hideContent")):(J.stop(),requestAnimationFrame(function(){requestAnimationFrame(function(){gsap.ticker.lagSmoothing(50,17),K(je(e)),Ft(e,function(o){Lt(o),Ke(o),ScrollTrigger.refresh(),gsap.delayedCall(0,function(){gsap.ticker.lagSmoothing(0),J.start()})})})}))}},{name:"self",...Tr}]}),window.addEventListener("pageshow",function(r){r.persisted&&ScrollTrigger.refresh()})});})();
