(()=>{var Ir=Object.create;var Qt=Object.defineProperty;var Or=Object.getOwnPropertyDescriptor;var Br=Object.getOwnPropertyNames;var Vr=Object.getPrototypeOf,qr=Object.prototype.hasOwnProperty;var Hr=(r,n)=>()=>(n||r((n={exports:{}}).exports,n),n.exports);var Gr=(r,n,e,t)=>{if(n&&typeof n=="object"||typeof n=="function")for(let o of Br(n))!qr.call(r,o)&&o!==e&&Qt(r,o,{get:()=>n[o],enumerable:!(t=Or(n,o))||t.enumerable});return r};var Nr=(r,n,e)=>(e=r!=null?Ir(Vr(r)):{},Gr(n||!r||!r.__esModule?Qt(e,"default",{value:r,enumerable:!0}):e,r));var xr=Hr((At,Rt)=>{(function(r,n){typeof At=="object"&&typeof Rt!="undefined"?Rt.exports=n():typeof define=="function"&&define.amd?define(n):(r||self).barbaPrefetch=n()})(At,function(){var r=window.requestIdleCallback||function(n){var e=Date.now();return setTimeout(function(){n({didTimeout:!1,timeRemaining:function(){return Math.max(0,50-(Date.now()-e))}})},1)};return new((function(){function n(){this.name="@barba/prefetch",this.version="2.2.0",this.barba=void 0,this.logger=void 0,this.observer=void 0,this.root=void 0,this.timeout=void 0,this.limit=void 0,this.toPrefetch=new Set}var e=n.prototype;return e.install=function(t,o){var i=o===void 0?{}:o,s=i.root,a=s===void 0?document.body:s,l=i.timeout,c=l===void 0?2e3:l,u=i.limit,f=u===void 0?0:u;this.logger=new t.Logger(this.name),this.logger.info(this.version),this.barba=t,this.root=a,this.timeout=c,this.limit=f},e.init=function(){var t=this;this.barba.prefetchIgnore?this.logger.warn("barba.prefetchIgnore is enabled"):this.barba.cacheIgnore?this.logger.warn("barba.cacheIgnore is enabled"):(this.observer=new IntersectionObserver(function(o){o.forEach(function(i){if(i.isIntersecting){var s=i.target,a=t.barba.url.getAbsoluteHref(t.barba.dom.getHref(s));t.toPrefetch.has(a)&&(t.observer.unobserve(s),t.barba.cache.has(a)?t.barba.cache.update(a,{action:"prefetch"}):t.barba.cache.set(a,t.barba.request(a,t.barba.timeout,t.barba.onRequestError.bind(t.barba,"barba"),t.barba.cache,t.barba.headers).catch(function(l){t.logger.error(l)}),"prefetch","pending"))}})}),this.observe(),this.barba.hooks.after(this.observe,this))},e.observe=function(){var t=this;r(function(){var o=Array.from(t.root.querySelectorAll("a"));t.limit>0&&(o=o.slice(0,t.limit)),o.forEach(function(i){var s=i,a=t.barba.dom.getHref(s);t.barba.cache.has(a)||t.barba.prevent.checkHref(a)||t.barba.prevent.checkLink(s,{},a)||(t.observer.observe(i),t.toPrefetch.add(a))})},{timeout:this.timeout})},n})())})});gsap.registerPlugin(ScrollTrigger,Flip,SplitText,CustomEase);CustomEase.create("loader","0.65, 0.01, 0.05, 0.99");CustomEase.create("osmo","0.625, 0.05, 0, 1");ScrollTrigger.config({ignoreMobileResize:!0});var J=new Lenis({lerp:.08,wheelMultiplier:1,smoothWheel:!1});J.on("scroll",ScrollTrigger.update);gsap.ticker.add(r=>{J.raf(r*1e3)});gsap.ticker.lagSmoothing(0);var at=[],st=!1;function ct(){return st}function K(r){typeof r=="function"&&at.push(r)}function lt(){let r=at,n=ScrollTrigger.getAll();return at=[],st=!0,function(){r.forEach(function(t){try{t()}catch(o){console.error(o)}}),n.forEach(function(t){t.kill()}),window._flipProgress=0,st=!1}}var Wr="0.7, 0.05, 0.13, 1";CustomEase.create("parallax",Wr);var ve="parallax",ke=.8;var Xr="polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",en="polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",Pe=null,ut=function(){return!1};function tn(){Pe&&gsap.timeline().to(Pe,{clipPath:en,duration:.9,ease:ve,overwrite:!0},0).fromTo(Pe,{filter:"brightness(1)"},{filter:"brightness("+(1-ke)+")",duration:.9,ease:ve},0).set(Pe,{clearProps:"filter"})}function nn(){let r=document.querySelector("[data-menu-button]"),n=document.querySelector("[data-menu-status]");if(!r||!n)return;Pe=n.querySelector(".nav-bg"),r.setAttribute("aria-expanded","false"),r.setAttribute("aria-controls","mobile-navigation"),n.setAttribute("id","mobile-navigation"),n.setAttribute("role","navigation"),n.setAttribute("aria-label","Main navigation");function e(o){n.dataset.menuStatus=o?"open":"closed",r.setAttribute("aria-expanded",o),o?(J.stop(),document.body.style.overflow="hidden"):(J.start(),document.body.style.overflow="")}function t(o){Pe&&gsap.to(Pe,{clipPath:o?Xr:en,duration:.9,ease:ve,overwrite:!0})}r.addEventListener("click",function(){let o=n.dataset.menuStatus!=="open";e(o),t(o)}),ut=function(o){return n.dataset.menuStatus!=="open"?!1:(e(!1),o&&o.keepCurtain||t(!1),!0)}}function rn(){window.matchMedia("(hover: hover)").matches&&(document.addEventListener("mouseenter",function(r){var n=r.target.closest&&r.target.closest(".heading-link");n&&(n.style.animation="none",n.offsetHeight,n.style.animation="heading-swipe-out 0.8s cubic-bezier(0.525, 0, 0, 1)")},!0),document.addEventListener("mouseleave",function(r){var n=r.target.closest&&r.target.closest(".heading-link");n&&(n.style.animation="none",n.offsetHeight,n.style.animation="heading-swipe-in 0.8s cubic-bezier(0.525, 0, 0, 1)")},!0))}function on(){let r=function(e){return e.replace(/\/$/,"")||"/"},n=r(location.pathname);document.querySelectorAll("[data-menu-status] a[href]").forEach(function(e){let t=new URL(e.href,location.href),o=t.origin===location.origin&&r(t.pathname)===n&&!t.hash;e.classList.toggle("w--current",o),o?e.setAttribute("aria-current","page"):e.removeAttribute("aria-current")})}function an(r){let e=new DOMParser().parseFromString(r.next.html,"text/html").documentElement.getAttribute("data-wf-page");if(e&&document.documentElement.setAttribute("data-wf-page",e),window.Webflow){window.Webflow.destroy(),window.Webflow.ready();let t=window.Webflow.require("ix2");t&&t.init()}}function Ie(r){let n=r.querySelectorAll(".copy-email-button");if(!n.length)return;let e=o=>{let i=o.getAttribute("data-copy-email")||o.querySelector("[data-copy-email-element]").textContent.trim();if(!i)return;let s=()=>{window.location.href="mailto:"+i};if(!navigator.clipboard||!navigator.clipboard.writeText){s();return}navigator.clipboard.writeText(i).then(()=>{o.setAttribute("data-copy-button","copied"),o.setAttribute("aria-label","Email copied to clipboard!")},s)},t=o=>{(o.type==="click"||o.type==="keydown"&&(o.key==="Enter"||o.key===" "))&&(o.preventDefault(),e(o.currentTarget))};n.forEach(o=>{o.addEventListener("click",t),o.addEventListener("keydown",t),o.addEventListener("mouseleave",()=>{o.removeAttribute("data-copy-button"),o.blur(),o.setAttribute("aria-label","Copy email to clipboard")}),o.addEventListener("blur",()=>{o.removeAttribute("data-copy-button"),o.setAttribute("aria-label","Copy email to clipboard")})})}function Oe(r){let n=r.querySelector("[data-clock]");if(!n)return;function e(){let o=new Date,i=o.toLocaleTimeString("en-GB",{timeZone:"Europe/Kyiv",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1}),a=o.toLocaleString("en-GB",{timeZone:"Europe/Kyiv",timeZoneName:"short"}).split(" ").pop();n.textContent=i+" "+a}e();let t=setInterval(e,1e3);return function(){clearInterval(t)}}function Ae(r,n,e="100% 0px"){if(!r)return;let t=!1,o=null,i=new IntersectionObserver(s=>{t||!s.some(a=>a.isIntersecting)||(t=!0,i.disconnect(),o=n())},{rootMargin:e});return i.observe(r),()=>{i.disconnect(),typeof o=="function"&&o()}}var dt={};function sn(r){return dt[r]||(dt[r]=new Promise(function(n,e){let t=document.createElement("script");t.src=r,t.onload=n,t.onerror=e,document.head.appendChild(t)})),dt[r]}var ye={x:0,y:0,known:!1};window.addEventListener("pointermove",r=>{ye.x=r.clientX,ye.y=r.clientY,ye.known=!0},{passive:!0});function cn(){return ye}function ge(r){let n=t=>r(t.clientX,t.clientY),e=()=>{ye.known&&r(ye.x,ye.y)};return window.addEventListener("pointermove",n,{passive:!0}),window.addEventListener("scroll",e,{passive:!0}),function(){window.removeEventListener("pointermove",n),window.removeEventListener("scroll",e)}}var Se=new Map,ln=new WeakMap,vt=new Map;function un(r,n,e){var t=512,o=Math.min(t/n.w,t/n.h)*.9;r.save(),r.translate((t-n.w*o)/2,(t-n.h*o)/2),r.scale(o,o),r.fillStyle="white";for(var i=0;i<n.shapes.length;i++){var s=n.shapes[i];s.t==="path"?r.fill(new Path2D(s.d)):s.t==="rect"?r.fillRect(s.x,s.y,s.w,s.h):(r.beginPath(),r.arc(s.cx,s.cy,s.r,0,Math.PI*2),r.fill())}r.restore();for(var a=r.getImageData(0,0,t,t).data,l=new Uint32Array(t*t),c=0,u=0;u<t*t;u++)a[u*4+3]>30&&(l[c++]=u);if(!c)return new Float32Array(0);for(var f=new Float32Array(e*4),h=0;h<e;h++){var v=l[Math.floor(Math.random()*c)],m=v%t,d=(v-m)/t,y=a[v*4+3]/255,p=h*4;f[p]=(m-t/2)*1.2+(Math.random()-.5)*1.65,f[p+1]=-(d-t/2)*1.2+(Math.random()-.5)*1.65,f[p+2]=(Math.random()-.5)*37*y,f[p+3]=y}return f}function dn(r){for(var n=Math.PI*2,e=r.length/4,t=new Float32Array(e*4),o=new Float32Array(e*4),i=0;i<e;i++){var s=i*4;t[s]=r[s],t[s+1]=r[s+1]+40,t[s+2]=r[s+2],o[s]=r[s],o[s+1]=r[s+1],o[s+2]=r[s+2],o[s+3]=i*.01%n}return{init:t,tgt:o}}function ft(r,n){for(var e=Math.PI*2,t=r*r,o=new Float32Array(t*4),i=new Float32Array(t*4),s=new Float32Array(n*2),a=0;a<t;a++){var l=a*1.37,c=a*4;o[c]=l%e,o[c+1]=l*.7%e,o[c+2]=l*2.3%e,o[c+3]=l*1.5%e,i[c]=l*1.1%e,i[c+1]=(a*2654435761&65535)/65535,i[c+2]=(a*48271&65535)/65535,i[c+3]=(a*16807&65535)/65535,a<n&&(s[a*2]=(a%r+.5)/r,s[a*2+1]=(Math.floor(a/r)+.5)/r)}return{p1:o,p2:i,ref:s}}var Yr="var R="+un+",P="+dn+",S="+ft+';self.onmessage=function(e){var m=e.data,o={id:m.id},t=[];try{if(m.geo){o.pts=R(new OffscreenCanvas(512,512).getContext("2d"),m.geo,m.count);t.push(o.pts.buffer);if(o.pts.length){var q=P(o.pts);o.init=q.init;o.tgt=q.tgt;t.push(q.init.buffer,q.tgt.buffer);}}if(m.W){var s=S(m.W,m.count);o.p1=s.p1;o.p2=s.p2;o.ref=s.ref;t.push(s.p1.buffer,s.p2.buffer,s.ref.buffer);}}catch(x){o.error=String(x);t=[];}self.postMessage(o,t);};',he=null,Ce=new Map,Kr=1;function vn(r){if(he===null)try{if(typeof Worker=="undefined"||typeof OffscreenCanvas=="undefined")throw new Error("no worker");he=new Worker(URL.createObjectURL(new Blob([Yr],{type:"text/javascript"}))),he.onmessage=function(n){var e=Ce.get(n.data.id);e&&(Ce.delete(n.data.id),n.data.error?e.reject(new Error(n.data.error)):e.resolve(n.data))},he.onerror=function(n){n&&n.preventDefault&&n.preventDefault(),he=!1,Ce.forEach(function(e){e.reject(new Error("worker error"))}),Ce.clear()}}catch(n){he=!1}return he?new Promise(function(n,e){var t=Kr++;Ce.set(t,{resolve:n,reject:e}),r.id=t,he.postMessage(r)}):Promise.reject(new Error("no worker"))}function jr(r){var n=new DOMParser().parseFromString(r,"image/svg+xml"),e=n.querySelector("svg");if(!e)return null;var t=parseFloat(e.getAttribute("width")||512),o=parseFloat(e.getAttribute("height")||512),i=e.getAttribute("viewBox");if(i){var s=i.split(/[\s,]+/);t=+s[2],o=+s[3]}var a=[];return n.querySelectorAll("path,rect,circle").forEach(function(l){var c=function(f){return+l.getAttribute(f)||0};if(l.tagName==="path"){var u=l.getAttribute("d");u&&a.push({t:"path",d:u})}else l.tagName==="rect"?a.push({t:"rect",x:c("x"),y:c("y"),w:c("width"),h:c("height")}):l.tagName==="circle"&&a.push({t:"circle",cx:c("cx"),cy:c("cy"),r:c("r")})}),{w:t,h:o,shapes:a}}function $r(r,n){try{var e=document.createElement("canvas");return e.width=e.height=512,un(e.getContext("2d"),r,n)}catch(t){return console.error(t),new Float32Array(0)}}function mt(r,n){var e=n+"|"+r,t=Se.get(e);if(t)return t;var o=null;try{o=jr(r)}catch(s){console.error(s)}if(!o)return Promise.resolve(new Float32Array(0));var i=vn({geo:o,count:n}).then(function(s){return s.pts.length&&ln.set(s.pts,{init:s.init,tgt:s.tgt}),s.pts},function(){return $r(o,n)}).then(function(s){return!s.length&&Se.get(e)===i&&Se.delete(e),s});return Se.size>=4&&Se.delete(Se.keys().next().value),Se.set(e,i),i}function fn(r){var n=Math.ceil(Math.sqrt(r)),e=n+"|"+r,t=vt.get(e);return t||(t={data:null},t.promise=vn({W:n,count:r}).then(function(o){return{p1:o.p1,p2:o.p2,ref:o.ref}},function(){return ft(n,r)}).then(function(o){return t.data=o,o}),vt.set(e,t)),t.promise}function Zr(r,n){var e=vt.get(r+"|"+n);return e&&e.data?e.data:ft(r,n)}function Jr(r){return ln.get(r)||dn(r)}var mn=[];function pn(){for(var r=mn,n=null;r.length&&!n;){var e=r.pop();e.renderer.getContext().isContextLost()?xn(e):n=e}return n||(n={renderer:new THREE.WebGLRenderer({antialias:!1,alpha:!0,powerPreference:"high-performance"}),mat:null,dustMat:null}),n}function gn(r,n,e){var t=r.renderer;t.setDrawingBufferSize(n,e,2),t.setClearColor(0,1),t.toneMapping=THREE.ACESFilmicToneMapping,t.toneMappingExposure=1.4,t.domElement.style.width="100%",t.domElement.style.height="100%"}function hn(r){var n=r.renderer;n.domElement.parentNode&&n.domElement.parentNode.removeChild(n.domElement),n.renderLists.dispose();var e=mn;if(e.length>=1){xn(r);return}n.setSize(1,1,!1),e.push(r)}function xn(r){r.sim&&r.sim.dispose(),r.mat&&r.mat.dispose(),r.dustMat&&(r.dustMat.map&&r.dustMat.map.dispose(),r.dustMat.dispose()),r.renderer.dispose(),r.renderer.forceContextLoss()}var Qr=.03,eo=.95,to=.005,no="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",ro=["precision highp float; precision highp sampler2D;","uniform sampler2D tPos, tVel, tTgt, tP1, tP2;","uniform float time, gravity, wind, friction;","uniform float mouseOn, radius, mouseVelLen; uniform vec3 mousePos; uniform vec2 mouseVel;","varying vec2 vUv;","void main(){","  vec3 p = texture2D(tPos, vUv).xyz; vec3 v = texture2D(tVel, vUv).xyz;","  vec4 T = texture2D(tTgt, vUv); vec4 a = texture2D(tP1, vUv); vec4 b = texture2D(tP2, vUv);","  v.x += sin(time*0.4 + a.x)*0.008 + sin(time*1.1 + a.z)*0.003;","  v.y += cos(time*0.35 + a.y)*0.008 + sin(time*0.9 + a.w)*0.004;","  v.z += sin(time*0.25 + b.x)*0.004;","  v.y -= gravity*0.06;","  v.x += sin(time*0.25 + p.y*0.008)*wind*0.6;","  v.z += cos(time*0.3 + p.x*0.008)*wind*0.3;","  if (mouseOn > 0.5) {","    vec3 m = p - mousePos; float dsq = dot(m, m);","    if (dsq < radius*radius && dsq > 0.25) {","      float md = sqrt(dsq), norm = md/radius, ps = b.y, sens = 0.6 + ps*0.8;","      float pf = pow(max(1.0 - norm, 0.0), 1.5 + ps), sp = 1.0 + min(mouseVelLen*0.12, 1.0), f = pf*sens*1.2*sp, inv = 1.0/md;","      v.x += m.x*inv*f; v.y += m.y*inv*f; v.z += m.z*inv*f*0.2;","      float mp = 0.02 + ps*0.06;","      v.x += mouseVel.x*pf*mp; v.y += mouseVel.y*pf*mp;","      float scc = pf*0.15;","      v.x += (ps - 0.5)*scc; v.y += (b.z - 0.5)*scc;","    }","  }","  vec3 d = vec3(T.x, T.y + 40.0, T.z) - p; float dist2 = length(d);","  float rb = 0.003 + b.z*0.003, db = 1.0 + min(dist2*0.002, 0.5);","  v += d*(rb*db);","  v *= friction*(0.92 + b.w*0.06);","  gl_FragColor = vec4(v, 1.0);","}"].join(`
`),oo=["precision highp float; precision highp sampler2D;","uniform sampler2D tPos, tVel; varying vec2 vUv;","void main(){ gl_FragColor = vec4(texture2D(tPos, vUv).xyz + texture2D(tVel, vUv).xyz, 1.0); }"].join(`
`),io=["precision highp float; precision highp sampler2D;","uniform sampler2D tSrc; varying vec2 vUv;","void main(){ gl_FragColor = texture2D(tSrc, vUv); }"].join(`
`),ao=["precision highp sampler2D;","attribute float size; attribute vec2 ref;","uniform sampler2D tPos, tVel, tTgt; uniform float uTime;","varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;","void main() {","  vec3 pos = texture2D(tPos, ref).xyz; vec3 vel = texture2D(tVel, ref).xyz; vec4 T = texture2D(tTgt, ref);","  float d2 = length(pos - T.xyz);","  vColor = color; vAlpha = 0.15 + 0.55*(1.0 - min(d2*0.005, 1.0)) + sin(uTime*1.5 + T.w)*0.05;","  vec4 mvPos = modelViewMatrix * vec4(pos,1.0);","  vDist = -mvPos.z;","  vec3 velW = mat3(modelViewMatrix) * vel;","  float spd = length(velW); vSpeed = min(spd*0.6,1.0);","  float baseSize = size*(400.0/-mvPos.z);","  gl_PointSize = baseSize*(1.0+vSpeed*2.5);","  vStretchDir = spd > 0.001 ? normalize(velW.xy) : vec2(0,1);","  gl_Position = projectionMatrix * mvPos;","}"].join(`
`),so=["varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;","void main() {","  vec2 c = gl_PointCoord-vec2(0.5);","  float along = dot(c,vStretchDir), perp = length(c-along*vStretchDir);","  float dist = length(vec2(along, perp*(1.0+vSpeed*2.5)));","  if(dist>0.5) discard;","  float glow = exp(-dist*4.0)*0.8, core = smoothstep(0.5,0.0,dist);","  float heat = 1.0+vSpeed*0.6;","  vec3 col = mix(vColor, vColor*1.4*heat, glow+vSpeed*0.3);","  col = mix(vec3(0.02,0.015,0.01), col, exp(-vDist*0.001));","  gl_FragColor = vec4(col, vAlpha*(core+glow*0.5)*mix(1.0,0.7,vSpeed*smoothstep(0.0,0.5,dist)));","}"].join(`
`);function Be(r,n){var e=new THREE.DataTexture(r,n,n,THREE.RGBAFormat,THREE.FloatType);return e.minFilter=e.magFilter=THREE.NearestFilter,e.needsUpdate=!0,e}function bn(r,n){if(r.sim!==void 0)return r.sim;var e=r.renderer;if(!e.capabilities.isWebGL2||!e.extensions.get("EXT_color_buffer_float"))return r.sim=null,null;var t=Math.ceil(Math.sqrt(n)),o=t*t,i=function(){return new THREE.WebGLRenderTarget(t,t,{type:THREE.FloatType,format:THREE.RGBAFormat,minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,depthBuffer:!1,stencilBuffer:!1})},s=[i(),i()],a=[i(),i()],l=0,c=Zr(t,n),u=c.p1,f=c.p2,h=c.ref,v=Be(u,t),m=Be(f,t),d=new Float32Array(o*4),y=Be(d,t),p=new Float32Array(o*4),R=Be(p,t),V=new THREE.Scene,z=new THREE.Camera,P=new THREE.Mesh(new THREE.PlaneGeometry(2,2),null);P.frustumCulled=!1,V.add(P);var N=function(T,g){return new THREE.ShaderMaterial({vertexShader:no,fragmentShader:T,uniforms:g,depthTest:!1,depthWrite:!1,blending:THREE.NoBlending,toneMapped:!1})},x=N(ro,{tPos:{value:null},tVel:{value:null},tTgt:{value:y},tP1:{value:v},tP2:{value:m},time:{value:0},gravity:{value:Qr},wind:{value:to},friction:{value:eo},mouseOn:{value:0},radius:{value:120},mouseVelLen:{value:0},mousePos:{value:new THREE.Vector3},mouseVel:{value:new THREE.Vector2}}),H=N(oo,{tPos:{value:null},tVel:{value:null}}),U=N(io,{tSrc:{value:null}}),_=new THREE.ShaderMaterial({vertexShader:ao,fragmentShader:so,uniforms:{tPos:{value:null},tVel:{value:null},tTgt:{value:y},uTime:{value:0}},transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0});function X(T,g){P.material=T,e.setRenderTarget(g),e.render(V,z)}function A(){_.uniforms.tPos.value=s[l].texture,_.uniforms.tVel.value=a[l].texture}var S={material:_,refAttribute:function(){return new THREE.BufferAttribute(h,2)},setPoints:function(T,g){var D=Jr(T);p.fill(0),d.fill(0),p.set(D.init.subarray(0,g*4)),d.set(D.tgt.subarray(0,g*4)),R.needsUpdate=!0,y.needsUpdate=!0;var O=e.getRenderTarget();l=0,U.uniforms.tSrc.value=R,X(U,s[0]),e.setRenderTarget(a[0]),e.clear(!0,!1,!1),e.setRenderTarget(O),A()},step:function(T,g){var D=e.getRenderTarget(),O=x.uniforms;O.time.value=T,g?(O.mouseOn.value=1,O.radius.value=g.radius,O.mousePos.value.copy(g.pos),O.mouseVel.value.set(g.vel.x,g.vel.y),O.mouseVelLen.value=g.vel.length()):O.mouseOn.value=0;var q=1-l;O.tPos.value=s[l].texture,O.tVel.value=a[l].texture,X(x,a[q]),H.uniforms.tPos.value=s[l].texture,H.uniforms.tVel.value=a[q].texture,X(H,s[q]),l=q,e.setRenderTarget(D),_.uniforms.uTime.value=T,A()},upload:function(){[v,m,y,R].forEach(function(T){e.initTexture(T)})},compile:function(T){var g=P.material;P.material=[U,x,H][T],e.compile(V,z),P.material=g},dispose:function(){s.concat(a).forEach(function(T){T.dispose()}),[v,m,y,R].forEach(function(T){T.dispose()}),[x,H,U,_].forEach(function(T){T.dispose()}),P.geometry.dispose()}};return r.sim=S,S}var pt=8e4,fe=pt,co=.03,lo=.95,Pn=.005,uo=Math.PI*2/6,Ve=120,Tn='<svg width="1900" height="960" viewBox="0 0 1900 960" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M960 0C960 780 1120 940 1900 940V960H0V940C780 940 940 780 940 0H960Z" fill="white"/></svg>',vo=`attribute float size; attribute float alpha; attribute vec3 velocity;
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
}`;function se(){return new Promise(function(r){requestAnimationFrame(function(){setTimeout(r,0)})})}function yn(r,n){var e=n.isTouch,t=e&&n.control!=="flip"?"spin":n.control,o=t!=="spin",i=new THREE.Scene,s=new THREE.PerspectiveCamera(50,n.aspect,1,5e3);s.position.set(0,0,700);var a=null,l=null,c=null;i.add(new THREE.AmbientLight(2760464,1));var u=new THREE.PointLight(16107370,3,1400);u.position.set(300,350,400),i.add(u);var f=new THREE.PointLight(13931578,2.4,1200);f.position.set(-300,-100,300),i.add(f);var h=new THREE.PointLight(5913114,1.2,900);h.position.set(0,200,-300),i.add(h);var v=new THREE.PointLight(16750916,1.3,600);v.position.set(0,-250,200),i.add(v);var m=0,d=0,y=0,p=0,R=!1,V=0,z=0,P=new THREE.Vector2(9999,9999),N=new THREE.Raycaster,x=new THREE.Vector3(9999,9999,0),H=new THREE.Vector3(9999,9999,0),U=new THREE.Vector3,_=!1,X=0,A=0,S=null,T,g,D,O,q,k,C=0,M=!1,W=0,j=null,w=t==="flip"?"spin":t,F=[new THREE.Color(13684943),new THREE.Color(13355977),new THREE.Color(14013908),new THREE.Color(13027013),new THREE.Color(14342873),new THREE.Color(12632255),new THREE.Color(12105911),new THREE.Color(13487564)];function L(){return _&&(t!=="flip"||w==="interactive")}function Y(){var b=new THREE.BufferGeometry;T=new Float32Array(fe*3),g=new Float32Array(fe*3),D=new Float32Array(fe*3),O=new Float32Array(fe*3),q=new Float32Array(fe),k=new Float32Array(fe),b.setAttribute("position",new THREE.BufferAttribute(T,3)),b.setAttribute("color",new THREE.BufferAttribute(O,3)),b.setAttribute("size",new THREE.BufferAttribute(q,1)),b.setAttribute("alpha",new THREE.BufferAttribute(k,1)),b.setAttribute("velocity",new THREE.BufferAttribute(g,3)),c=bn(a,fe),c&&b.setAttribute("ref",c.refAttribute());var B=c?c.material:a.mat||(a.mat=new THREE.ShaderMaterial({vertexShader:vo,fragmentShader:fo,transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0}));S=new THREE.Points(b,B),c&&(S.frustumCulled=!1),i.add(S)}function Q(b){C=b.length/4;for(var B=0;B<C;B++){var I=B*3,E=B*4,$=b[E],ee=b[E+1],ue=b[E+2],de=b[E+3];T[I]=$,T[I+1]=ee+40,T[I+2]=ue,g[I]=g[I+1]=g[I+2]=0,D[I]=$,D[I+1]=ee,D[I+2]=ue;var ie=F[Math.floor(Math.random()*F.length)],ae=.7+Math.random()*.4;O[I]=ie.r*ae,O[I+1]=ie.g*ae,O[I+2]=ie.b*ae,q[B]=1.8+Math.random()*3.8,k[B]=.3+(de||.7)*.75}c&&c.setPoints(b,C),S.geometry.setDrawRange(0,C),["position","color","size","alpha"].forEach(function(pe){S.geometry.attributes[pe].needsUpdate=!0}),M=!0}function Z(b){return mt(b,Math.min(fe,pt)).then(function(B){B.length&&S&&Q(B)})}function G(b){if(!(!M||!C)){W+=b;var B=L();if(c){c.step(W,B?{pos:x,vel:U,radius:Ve}:null);return}for(var I=0;I<C;I++){var E=I*3,$=I*1.37;if(g[E]+=Math.sin(W*.4+$)*.008+Math.sin(W*1.1+$*2.3)*.003,g[E+1]+=Math.cos(W*.35+$*.7)*.008+Math.sin(W*.9+$*1.5)*.004,g[E+2]+=Math.sin(W*.25+$*1.1)*.004,g[E+1]-=co*.06,g[E]+=Math.sin(W*.25+T[E+1]*.008)*Pn*.6,g[E+2]+=Math.cos(W*.3+T[E]*.008)*Pn*.3,B){var ee=T[E]-x.x,ue=T[E+1]-x.y,de=T[E+2]-x.z,ie=ee*ee+ue*ue+de*de,ae=Ve*Ve;if(ie<ae&&ie>.25){var pe=Math.sqrt(ie),wr=pe/Ve,De=(I*2654435761&65535)/65535,Ar=.6+De*.8,_e=Math.pow(1-wr,1.5+De),Rr=1+Math.min(U.length()*.12,1),Qe=_e*Ar*1.2*Rr,et=1/pe;g[E]+=ee*et*Qe,g[E+1]+=ue*et*Qe,g[E+2]+=de*et*Qe*.2;var Zt=.02+De*.06;g[E]+=U.x*_e*Zt,g[E+1]+=U.y*_e*Zt;var Jt=_e*.15;g[E]+=(De-.5)*Jt,g[E+1]+=((I*48271&65535)/65535-.5)*Jt}}var Cr=D[E],Mr=D[E+1]+40,Fr=D[E+2],tt=Cr-T[E],nt=Mr-T[E+1],rt=Fr-T[E+2],zr=Math.sqrt(tt*tt+nt*nt+rt*rt),Lr=(I*48271&65535)/65535,Ur=.003+Lr*.003,Dr=1+Math.min(zr*.002,.5),ot=Ur*Dr;g[E]+=tt*ot,g[E+1]+=nt*ot,g[E+2]+=rt*ot;var _r=(I*16807&65535)/65535,it=lo*(.92+_r*.06);g[E]*=it,g[E+1]*=it,g[E+2]*=it,T[E]+=g[E],T[E+1]+=g[E+1],T[E+2]+=g[E+2];var kr=Math.sqrt(Math.pow(T[E]-D[E],2)+Math.pow(T[E+1]-D[E+1],2)+Math.pow(T[E+2]-D[E+2],2));k[I]=.15+.55*(1-Math.min(kr*.005,1))+Math.sin(W*1.5+I*.01)*.05}S.geometry.attributes.position.needsUpdate=!0,S.geometry.attributes.alpha.needsUpdate=!0,S.geometry.attributes.velocity.needsUpdate=!0}}var xe=new THREE.Matrix4,le=new THREE.Plane().setFromNormalAndCoplanarPoint(new THREE.Vector3(0,0,1),new THREE.Vector3),be=new THREE.Vector3;function Ut(b,B){if(l){var I=l.domElement.getBoundingClientRect();if(!(I.width===0||I.height===0)&&(P.set((b-I.left)/I.width*2-1,-((B-I.top)/I.height)*2+1),N.setFromCamera(P,s),N.ray.intersectPlane(le,be))){H.copy(x),S&&x.copy(be).applyMatrix4(xe.copy(S.matrixWorld).invert()),U.subVectors(x,H);var E=U.length();E>15&&U.multiplyScalar(15/E)}}}var Dt=n.hitEl?n.hitEl():r;function Le(b,B){var I=Dt.getBoundingClientRect();return b>=I.left&&b<=I.right&&B>=I.top&&B<=I.bottom}function _t(){return!e&&(t==="interactive"||t==="flip"&&w==="interactive")}var Ue=r.querySelector("#logo-coords"),kt=r.querySelector("#logo-drag-label"),It=!1;n.overlay==="hide"&&r.querySelectorAll("#logo-coords, #logo-drag-label").forEach(function(b){b.parentElement.style.display="none"});function Ot(b){It=b;var B=b?"translateY(0)":"translateY(100%)";kt&&(kt.style.transform=B),Ue&&(Ue.style.transform=B)}function Bt(b){if(X=b.clientX,A=b.clientY,!_t()){_=!1,x.set(9999,9999,0);return}if(Le(b.clientX,b.clientY)){_=!0,Ut(b.clientX,b.clientY);var B=Dt.getBoundingClientRect(),I=Math.round(b.clientX-B.left),E=Math.round(b.clientY-B.top);Ue&&(Ue.textContent="X: "+I+"PX    Y: "+E+"PX")}else _=!1,x.set(9999,9999,0);R&&(m+=(b.clientX-V)*.005,y+=(b.clientY-z)*.005,y=Math.max(-Math.PI/2,Math.min(Math.PI/2,y)),V=b.clientX,z=b.clientY)}function Vt(b){_t()&&Le(b.clientX,b.clientY)&&(R=!0,V=b.clientX,z=b.clientY)}function qt(){R=!1,m=0,y=0,d=d%(Math.PI*2),d>Math.PI&&(d-=Math.PI*2),d<-Math.PI&&(d+=Math.PI*2)}var Ht=o&&!e;Ht&&(window.addEventListener("mousemove",Bt),window.addEventListener("mousedown",Vt),window.addEventListener("mouseup",qt));var $e=!1,Ze=null,Gt=0;function Nt(){if($e=!0,clearTimeout(Ze),Ze=setTimeout(function(){$e=!1},150),!(!o||t==="interactive"&&e)){var b=cn();b.known&&(X=b.x,A=b.y),Le(X,A)?(_=!0,Ut(X,A)):(_=!1,x.set(9999,9999,0))}}window.addEventListener("scroll",Nt,{passive:!0});function Sr(){for(var b=4e3,B=new THREE.BufferGeometry,I=new Float32Array(b*3),E=new Float32Array(b*3),$=0;$<b;$++){I[$*3]=(Math.random()-.5)*2200,I[$*3+1]=(Math.random()-.5)*1800,I[$*3+2]=-200-Math.random()*1800;var ee=F[Math.floor(Math.random()*F.length)],ue=.2+Math.random()*.3;E[$*3]=ee.r*ue,E[$*3+1]=ee.g*ue,E[$*3+2]=ee.b*ue}if(B.setAttribute("position",new THREE.BufferAttribute(I,3)),B.setAttribute("color",new THREE.BufferAttribute(E,3)),!a.dustMat){var de=document.createElement("canvas");de.width=de.height=32;var ie=de.getContext("2d"),ae=ie.createRadialGradient(16,16,0,16,16,16);ae.addColorStop(0,"rgba(255,255,255,1)"),ae.addColorStop(.3,"rgba(255,255,255,0.6)"),ae.addColorStop(.7,"rgba(255,255,255,0.15)"),ae.addColorStop(1,"rgba(255,255,255,0)"),ie.fillStyle=ae,ie.fillRect(0,0,32,32),a.dustMat=new THREE.PointsMaterial({size:1.5,map:new THREE.CanvasTexture(de),transparent:!0,opacity:.15,vertexColors:!0,blending:THREE.AdditiveBlending,depthWrite:!1,sizeAttenuation:!0})}var pe=new THREE.Points(B,a.dustMat);return pe.userData={positions:I,count:b},i.add(pe),pe}var me=null,Je=null;function Er(){if(t==="flip"){if(e){w="spin";return}if(Je===null){var b=document.querySelector(".scaling-element-video");Je=b&&getComputedStyle(b).display!=="none"}if(!Je){w="spin";return}var B=window._flipProgress||0;B>.85?w="interactive":B>.7?w="transition":w="spin"}}var Wt=w,Xt=n.startVisible,Yt=!1,Kt=new IntersectionObserver(function(b){Xt=b[0].isIntersecting,n.overlay==="reveal"&&b[0].isIntersecting&&!Yt&&!e&&(Yt=!0,Ot(!0))},{threshold:n.visibleThreshold});Kt.observe(r);var jt=new THREE.Clock;function $t(){if(j=requestAnimationFrame($t),!!Xt){Gt++;var b=Math.min(jt.getDelta(),.05),B=jt.elapsedTime;if(t==="flip"){Er(),Wt==="interactive"&&w!=="interactive"&&(_=!1,x.set(9999,9999,0),R=!1);var I=w==="transition"||w==="interactive";I!==It&&Ot(I),Wt=w,_&&!Le(X,A)&&(_=!1,x.set(9999,9999,0))}if(w==="spin")d+=uo*b,p+=(0-p)*.05;else if(w==="transition")d=d%(Math.PI*2),d>Math.PI&&(d-=Math.PI*2),d<-Math.PI&&(d+=Math.PI*2),d+=(0-d)*.025,p+=(0-p)*.025;else{var E=m-d;E=E%(Math.PI*2),E>Math.PI&&(E-=Math.PI*2),E<-Math.PI&&(E+=Math.PI*2),d+=E*.12,p+=(y-p)*.12}if(S&&(S.rotation.x=p,S.rotation.y=d,S.scale.setScalar(n.scale),S.position.y=n.posY),me){for(var $=me.userData.positions,ee=0;ee<me.userData.count;ee++)$[ee*3+1]+=Math.sin(B*.2+ee)*.05,$[ee*3]+=Math.cos(B*.15+ee*.5)*.03;me.geometry.attributes.position.needsUpdate=!0,me.rotation.y+=1e-4,me.position.x=-d*35*.35,me.position.y=p*28*.35}u.position.x=300+Math.sin(B*.3)*100,u.position.y=350+Math.cos(B*.2)*80,f.intensity=2+Math.sin(B*.5)*.4,v.intensity=.8+Math.sin(B*.4+1)*.3,!(n.touchFrameSkip&&e&&$e&&Gt%4!==0)&&(G(b),l.render(i,s))}}var re=!1;return(async function(){if(await se(),!re&&(a=pn(),l=a.renderer,await se(),!re&&(gn(a,n.width,n.height),r.appendChild(l.domElement),await se(),!re&&(await Promise.all([fn(fe),mt(Tn,Math.min(fe,pt))]),await se(),!re&&(Y(),await se(),!re&&(c&&c.upload(),await se(),!re)))))){for(var B=0;B<3;B++)if(c&&c.compile(B),await se(),re)return;await Z(Tn),await se(),!re&&(l.compile(i,s),await se(),!re&&(me=e&&!n.dustOnTouch?null:Sr(),await se(),!re&&(me&&l.compile(i,s),await se(),!re&&$t())))}})(),function(){re=!0,cancelAnimationFrame(j),Ht&&(window.removeEventListener("mousemove",Bt),window.removeEventListener("mousedown",Vt),window.removeEventListener("mouseup",qt)),window.removeEventListener("scroll",Nt),clearTimeout(Ze),Kt.disconnect(),i.traverse(function(b){b.geometry&&b.geometry.dispose()}),a&&hn(a),S=null}}var mo="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js",po={home:{control:"flip",aspect:16/9,width:1920,height:1080,scale:1,posY:-15,dustOnTouch:!0,overlay:"mode",visibleThreshold:0,startVisible:!0,touchFrameSkip:!0,isTouch:function(){return"ontouchstart"in window||navigator.maxTouchPoints>0}},case:{control:"interactive",aspect:16/9,width:1920,height:1080,scale:1,posY:-15,dustOnTouch:!1,overlay:"reveal",visibleThreshold:.1,startVisible:!0,touchFrameSkip:!0,isTouch:function(){return!window.matchMedia("(hover: hover) and (pointer: fine)").matches}},card:{control:"spin",aspect:1,width:1080,height:1080,scale:.85,posY:5,dustOnTouch:!0,overlay:"hide",visibleThreshold:0,startVisible:!1,touchFrameSkip:!1,isTouch:function(){return!1}}};function gt(r,n){let e=!1,t=null;return sn(mo).then(function(){return new Promise(function(o){requestAnimationFrame(function(){setTimeout(o,0)})})}).then(function(){if(e)return;let o=po[n];t=yn(r,Object.assign({},o,{isTouch:o.isTouch(),hitEl:n==="home"?function(){return r.closest('[data-flip-element="target"]')||r}:null}))}),function(){e=!0,t&&t()}}function Sn(r){let n=r.querySelector("#logo-canvas-container");return n?n.closest('[data-flip-element="target"]')?gt(n,"home"):Ae(n,function(){return gt(n,"case")}):void 0}function En(r){let n=r.querySelector("#axion-card");if(n)return Ae(n,function(){return gt(n,"card")})}function wn(r){let n=document.querySelector("[data-load-wrap]");if(!n)return null;J.stop();let e=n.querySelector("[data-load-bg]"),t=n.querySelector("[data-load-progress]"),o=n.querySelector("[data-load-logo]"),i=Array.from(n.querySelectorAll("[data-load-text]")),s=Array.from(n.querySelectorAll("[data-load-reset]:not([data-load-text])")),a=gsap.timeline({defaults:{ease:"loader",duration:3}}).set(n,{display:"block"}).to(t,{scaleX:1}).to(o,{clipPath:"inset(0% 0% 0% 0%)"},"<").to(n.querySelector(".loader__text-wrap"),{autoAlpha:0,duration:.5}).to(t,{scaleX:0,transformOrigin:"right center",duration:.5},"<").add("hideContent","<").fromTo(n,{clipPath:"polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)"},{clipPath:"polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",duration:.9,ease:ve},"hideContent").set(n,{display:"none"}).call(()=>{sessionStorage.setItem("visited","1")});if(s.length&&a.set(s,{autoAlpha:1},0),i.length>=2){let l=new SplitText(i[0],{type:"lines,chars",mask:"lines",aria:"hidden"}),c=new SplitText(i[1],{type:"lines,chars",mask:"lines",aria:"hidden"});gsap.set([l.chars,c.chars],{autoAlpha:0,yPercent:125}),gsap.set(i,{autoAlpha:1}),a.to(l.chars,{autoAlpha:1,yPercent:0,duration:.6,stagger:{each:.02}},0),a.to(l.chars,{autoAlpha:0,yPercent:-125,duration:.4,stagger:{each:.02}},">+=0.4"),a.to(c.chars,{autoAlpha:1,yPercent:0,duration:.6,stagger:{each:.02}},"<"),a.to(c.chars,{autoAlpha:0,yPercent:-125,duration:.4,stagger:{each:.02}},"hideContent-=0.5")}return a}var ne={duration:.8,ease:"expo.out"},ht=.08,go={dark:{bar:"#000000",text:"#FFFFFF",hoverText:"#000000"},light:{bar:"#E5E5E5",text:"#000000",hoverText:"#000000"}},An={right:{prop:"scaleX",origin:"left center"},left:{prop:"scaleX",origin:"right center"},up:{prop:"scaleY",origin:"center bottom"},down:{prop:"scaleY",origin:"center top"}};function Rn(r,n){var e=(1-n)*100+"%";return r==="left"?"inset(0% 0% 0% "+e+")":r==="up"?"inset("+e+" 0% 0% 0%)":r==="down"?"inset(0% 0% "+e+" 0%)":"inset(0% "+e+" 0% 0%)"}function ho(r,n){var e=document.createElement("div");return e.className="highlight-marker-bar",Object.assign(e.style,{backgroundColor:r,transformOrigin:n}),e}function Cn(r){var n=r.querySelectorAll("[data-highlight-marker-reveal]");if(!n.length)return function(){};var e=[],t=window.matchMedia("(hover: hover) and (pointer: fine)").matches;return n.forEach(function(o){var i=o.getAttribute("data-marker-direction")||"right",s=o.getAttribute("data-marker-theme")||"#000000",a=o.getAttribute("data-marker-scroll-start")||"top 90%",l=s.startsWith("--")&&getComputedStyle(document.body).getPropertyValue(s).trim()||s,c=An[i]||An.right,u=go[o.getAttribute("data-highlight-marker-reveal")]||null;u&&(l=u.bar);var f=o.closest("[data-cursor-label]"),h={timeline:null,scrollTrigger:null,split:null,listeners:[]},v=!1,m=SplitText.create(o,{type:"lines",linesClass:"highlight-marker-line",aria:"none",autoSplit:!0,onSplit:function(d){h.timeline&&h.timeline.kill(),h.scrollTrigger&&h.scrollTrigger.kill(),o.querySelectorAll(".highlight-marker-bar").forEach(function(x){x.remove()}),h.listeners.forEach(function(x){x.el.removeEventListener(x.type,x.fn)}),h.listeners=[],v=!1;var y=d.lines,p=gsap.timeline({paused:!0,onComplete:function(){v=!0}});if(y.forEach(function(x,H){gsap.set(x,{position:"relative",overflow:"hidden"});var U=ho(l,c.origin);gsap.set(U,{[c.prop]:0}),x.appendChild(U),u&&(gsap.set(x,{zIndex:0,color:u.text}),gsap.set(U,{zIndex:-1})),p.to(U,{[c.prop]:1,duration:ne.duration,ease:ne.ease},H*ht);var _=function(){v&&(gsap.to(U,{[c.prop]:0,duration:ne.duration,ease:ne.ease}),u&&gsap.to(x,{color:u.hoverText,duration:ne.duration,ease:ne.ease}))},X=function(){v&&(gsap.to(U,{[c.prop]:1,duration:ne.duration,ease:ne.ease}),u&&gsap.to(x,{color:u.text,duration:ne.duration,ease:ne.ease}))};!u&&t&&(x.addEventListener("mouseenter",_),x.addEventListener("mouseleave",X),h.listeners.push({el:x,type:"mouseenter",fn:_},{el:x,type:"mouseleave",fn:X}))}),h.timeline=p,f){p.kill();var R=o.querySelectorAll(".highlight-marker-bar");gsap.set(y,{clipPath:Rn(i,0)});var V=function(x){gsap.to(R,{[c.prop]:x,duration:ne.duration,ease:ne.ease,stagger:ht,overwrite:!0}),gsap.to(y,{clipPath:Rn(i,x),duration:ne.duration,ease:ne.ease,stagger:ht,overwrite:!0})},z=function(){V(1)},P=function(){V(0)};f.addEventListener("cursorlabel:enter",z),f.addEventListener("cursorlabel:leave",P),h.listeners.push({el:f,type:"cursorlabel:enter",fn:z},{el:f,type:"cursorlabel:leave",fn:P});return}var N=ScrollTrigger.create({trigger:o,start:a,once:!0,onEnter:function(){p.play()}});h.scrollTrigger=N}});h.split=m,e.push(h)}),function(){e.forEach(function(o){o.timeline&&o.timeline.kill(),o.scrollTrigger&&o.scrollTrigger.kill(),o.listeners.forEach(function(i){i.el.removeEventListener(i.type,i.fn)}),o.split&&o.split.revert()})}}function Mn(r){if(!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let n=.4,e=.4,t=5,o=r.querySelector("[data-cursor-marquee-status]");if(!o)return;let i=o.querySelectorAll("[data-cursor-marquee-text-target]"),s=r.querySelectorAll("[data-cursor-marquee-text]");if(!s.length)return;let a=gsap.quickTo(o,"x",{duration:e,ease:"power3"}),l=gsap.quickTo(o,"y",{duration:e,ease:"power3"}),c=null,u=f=>{a(f.clientX),l(f.clientY)};return window.addEventListener("pointermove",u,{passive:!0}),s.forEach(f=>{f.addEventListener("mouseenter",()=>{c&&clearTimeout(c);let h=f.getAttribute("data-cursor-marquee-text")||"",v=(h.length||1)/t;i.forEach(m=>{m.textContent=h,m.style.animationPlayState="running",m.style.animationDuration=v+"s"}),o.setAttribute("data-cursor-marquee-status","active")}),f.addEventListener("mouseleave",()=>{o.setAttribute("data-cursor-marquee-status","not-active"),c&&clearTimeout(c),c=setTimeout(()=>{i.forEach(h=>{h.style.animationPlayState="paused"})},n*1e3)})}),o.setAttribute("data-cursor-marquee-status","not-active"),function(){window.removeEventListener("pointermove",u),clearTimeout(c),gsap.killTweensOf(o)}}function Fn(r){let n=[...r.querySelectorAll("video[autoplay]")];if(!n.length)return;let e=a=>{let l=a.play();l&&l.catch&&l.catch(function(){})},t=new Map,o=new Map,i=[],s=new IntersectionObserver(a=>{a.forEach(l=>{let c=o.get(l.target);l.isIntersecting?e(c):c.paused||c.pause()})},{rootMargin:"100% 0px"});return n.forEach(a=>{if(a.muted=!0,!("requestVideoFrameCallback"in HTMLVideoElement.prototype)){o.set(a,a),s.observe(a);return}let l=document.createElement("canvas");l.className=a.className;let c=a.getAttribute("style");c&&l.setAttribute("style",c),l.setAttribute("aria-hidden","true"),a.parentNode.insertBefore(l,a);let u=getComputedStyle(a).objectFit;a.style.cssText="position:absolute;left:0;top:0;width:1px;height:1px;opacity:0;pointer-events:none;";let f=l.getContext("2d",{alpha:!1}),h=0,v=0,m=()=>{let z=Math.min(window.devicePixelRatio||1,2);h=Math.max(1,Math.round(l.clientWidth*z)),v=Math.max(1,Math.round(l.clientHeight*z)),l.width!==h&&(l.width=h),l.height!==v&&(l.height=v)},d=()=>{let z=a.videoWidth,P=a.videoHeight;if(!z||!P)return;let N=u==="contain"?Math.min(h/z,v/P):Math.max(h/z,v/P),x=z*N,H=P*N;u==="contain"&&(f.fillStyle="#000",f.fillRect(0,0,h,v)),f.drawImage(a,(h-x)/2,(v-H)/2,x,H)};m();let y=!0,p=()=>{y&&(d(),a.requestVideoFrameCallback(p))};a.requestVideoFrameCallback(p);let R=()=>d();a.addEventListener("loadeddata",R);let V=new ResizeObserver(()=>{m(),d()});V.observe(l),o.set(l,a),s.observe(l),t.set(a,l),i.push(()=>{y=!1,V.disconnect(),a.removeEventListener("loadeddata",R)})}),()=>{s.disconnect(),i.forEach(a=>a())}}function zn(r){let n=r.querySelectorAll("[data-flip-element='wrapper']"),e=r.querySelector("[data-flip-element='target']");if(n.length<2||!e)return;let t;function o(){t&&(t.kill(),gsap.set(e,{clearProps:"all"})),t=gsap.timeline({scrollTrigger:{trigger:n[0],start:"center center",endTrigger:n[n.length-1],end:"center center",scrub:.25,onUpdate:function(a){window._flipProgress=a.progress}}}),n.forEach(function(a,l){let c=l+1;if(c<n.length){let u=n[c],f=u.getBoundingClientRect(),h=a.getBoundingClientRect(),v=f.top+window.pageYOffset+u.offsetHeight/2,m=h.top+window.pageYOffset+a.offsetHeight/2,d=v-m;t.add(Flip.fit(e,u,{duration:d,ease:"none"}))}})}o();let i,s=function(){clearTimeout(i),!ct()&&(i=setTimeout(function(){ct()||o()},100))};return window.addEventListener("resize",s),function(){clearTimeout(i),window.removeEventListener("resize",s),t&&t.kill(),window._flipProgress=0}}var xo="150%";function bo(r){let n=[];return r.querySelectorAll("textPath").forEach(function(e){let t=e.textContent;e.textContent="";for(let o of t){if(o===" "){e.append(" ");continue}let i=document.createElementNS("http://www.w3.org/2000/svg","tspan");i.textContent=o,e.append(i),n.push(i)}}),n}var qe=new WeakMap;function Ln(r){let n=r.querySelector('[data-circular-text="wrap"]');if(!n)return function(){};let e=Array.from(n.querySelectorAll('[data-circular-text="svg"] [data-circular-text="line"]'));if(!e.length)return function(){};let t=e.map(function(i){return Array.from(i.querySelectorAll("textPath")).map(function(s){return s.textContent})}),o=e.map(bo);return o.forEach(function(i){gsap.set(i,{fillOpacity:0})}),qe.set(r,{wrap:n,lines:e,lineChars:o}),function(){qe.delete(r),e.forEach(function(i,s){i.querySelectorAll("textPath").forEach(function(a,l){a.textContent=t[s][l]})})}}function Un(r,n){return r.lines.forEach(function(e,t){let o=r.lineChars[t];o.length&&n.fromTo(o,{fillOpacity:0},{fillOpacity:1,stagger:{amount:.7,from:"start"},duration:.7/o.length,ease:"steps(1)"},(parseFloat(e.dataset.at)||0)*.7)}),n}function Dn(r,n){let e=qe.get(r);return e&&n.contains(e.wrap)?Un(e,gsap.timeline()):null}function _n(r){let n=qe.get(r);if(!n||n.wrap.closest('[data-scroll-driven="wrap"]'))return function(){};let e=Un(n,gsap.timeline({scrollTrigger:{trigger:n.wrap,start:"top top",end:"+="+xo,pin:!0,scrub:!0}}));return function(){e.scrollTrigger&&e.scrollTrigger.kill(!0),e.kill()}}var Re="sine.inOut";var He=[{4:[30,480]},{5:[0,500],6:[60,460],7:[20,520]}],kn="http://www.w3.org/2000/svg";function Ge(r){let n=document.querySelector("[data-menu-status]"),e=n?n.getBoundingClientRect().bottom:0;return Math.max(window.innerHeight-r.offsetHeight,e)}function Ne(r,n){let e=document.createElementNS(kn,"svg");e.setAttribute("aria-hidden","true"),e.setAttribute("fill","currentColor"),e.style.cssText="display:block;position:absolute;left:0;top:-100lvh;width:100%;height:calc(100% + 100lvh);overflow:hidden;pointer-events:none";let t=document.createElementNS(kn,"path");e.appendChild(t),r.insertBefore(e,r.firstChild);let o={svg:e,blocks:n,lift:{v:0},liftPx:0},i={w:0,top:0},s=!0;o.mark=function(){s=!0},o.measure=function(){let u=r.getBoundingClientRect(),f=e.getBoundingClientRect();i.w=u.width,i.top=u.top-f.top,s=!0};let a=function(){let u=i.w/1360,f=(170*u).toFixed(2),h=o.lift.v*o.liftPx,v="";o.blocks.forEach(function(m){let d=Math.max(m.y,0),y=m.y+170-d;if(y<=0)return;let p=(m.x+(m.a||0)+(m.b||0))*u;v+="M"+p.toFixed(2)+" "+(i.top+d*u-(m.o?h:0)).toFixed(2)+"h"+f+"v"+(y*u).toFixed(2)+"h-"+f+"Z"}),t.getAttribute("d")!==v&&t.setAttribute("d",v)},l=function(){s&&(s=!1,a())},c=new ResizeObserver(o.measure);return c.observe(r),gsap.ticker.add(l),o.destroy=function(){c.disconnect(),gsap.ticker.remove(l),e.remove()},o}var Xe=[[0,[0,1]],[0,[1,1]],[0,[2,4,4,4]],[0,[3,6,6,6]],[0,[2,4,4,5]],[0,[3,6,6,7]],[1,[0,0]],[1,[1,2]],[1,[2,3,4,4]],[1,[3,5,5,5]],[1,[3,7,7,7]],[1,[3,5,5,6]],[2,[0,0]],[2,[1,2]],[2,[2,3,4,4]],[2,[3,5,5,5]],[2,[3,7,7,7]],[2,[3,5,5,6]],[3,[0,1]],[3,[1,1]],[3,[2,3,4,4]],[3,[3,5,5,5]],[3,[3,7,7,7]],[3,[3,5,5,6]]],Po=1,On={stagger:40},To={1:[130,480],2:[110,500],3:[50,560],4:[90,540],5:[20,600],6:[50,580],7:[0,620]},We={duration:935,ease:"sine.in"},Me={at:.6,duration:170,stagger:40,ease:"expo.out"},yo=100,So=680,xt=new WeakMap;function Bn(r){let n=r.querySelector('[data-scroll-driven="wrap"]'),e=n&&n.querySelector('[data-scroll-driven="stage"]');if(!e||getComputedStyle(n).display==="none")return function(){};let t="rgb(255, 255, 255)";for(let c=n.parentElement;c;c=c.parentElement){let u=getComputedStyle(c).backgroundColor;if(u&&u!=="transparent"&&u!=="rgba(0, 0, 0, 0)"){t=u;break}}let o=document.createElement("div");o.setAttribute("aria-hidden","true"),o.style.cssText="position:absolute;inset:0;pointer-events:none;background:"+t+";clip-path:circle(0px at 75% 50%)",e.appendChild(o);let i=Ne(e,Xe.map(function([,c]){return{x:c[0]*170,y:-170,a:0,b:0,o:c.length===2}})),s=r.querySelector('[data-scroll-driven="image"]'),a=Array.from(n.querySelectorAll('[data-scroll-driven="om"]')).map(function(c){return SplitText.create(c,{type:"lines",mask:"lines",aria:"none"})}),l=a.flatMap(function(c){return c.lines});return gsap.set(l,{yPercent:110}),xt.set(r,{wrap:n,stage:e,fig:i,image:s,reveal:o,omLines:l}),function(){xt.delete(r),i.destroy(),o.remove(),a.forEach(function(c){c.revert()})}}function Vn(r){let n=xt.get(r);if(!n)return function(){};let e=n.fig,t=e.mark,o=gsap.context(function(){let i=function(){return n.stage.clientWidth/1360},s=function(){return Ge(n.wrap)},a=function(){return Math.ceil(s()+n.stage.getBoundingClientRect().height)},l=170,c=gsap.timeline({paused:!0,onUpdate:t});He.forEach(function(x,H){let U=H+1;Xe.forEach(function([,_],X){if(_.length<U+2||_[U]===_[U+1])return;let[A,S]=x[_[U+1]];c.fromTo(e.blocks[X],{b:(_[U]-_[1])*170},{b:(_[U+1]-_[1])*170,duration:S,ease:Re,immediateRender:!1},l+A)})});let u=c.duration(),f=gsap.timeline({paused:!0}),h=function(){return Math.ceil(Math.hypot(n.stage.clientWidth*.75,n.stage.clientHeight*.5))+2};f.fromTo(n.reveal,{clipPath:"circle(0px at 75% 50%)"},{clipPath:function(){return"circle("+h()+"px at 75% 50%)"},duration:We.duration,ease:We.ease,immediateRender:!1},0),n.omLines.length&&f.fromTo(n.omLines,{yPercent:110},{yPercent:0,duration:Me.duration,stagger:Me.stagger,ease:Me.ease,immediateRender:!1},Me.at*We.duration);let v=u-l+Me.at*We.duration+yo,m=Dn(r,n.wrap);m&&m.pause();let d=function(){return Math.ceil(s())*(n.image?2:1)},y=function(){return d()+So*i()},p=function(){return y()+a()},R=function(){let x=p()+(Math.max(c.duration(),u+f.duration())-l)*i();return m?Math.max(x,p()+v*i()+1.5*window.innerHeight):x},V=ScrollTrigger.create({trigger:n.wrap,start:function(){return"clamp(top "+s()+"px)"},end:function(){return"+="+R()},pin:!0,onRefresh:function(){e.measure(),e.liftPx=a()}}),z=function(x){return function(){return V.start+x()}},P=function(){return window.innerHeight*Po-s()};[0,1,2,3].forEach(function(x){let H=gsap.timeline({onUpdate:t,scrollTrigger:{trigger:n.wrap,start:function(){return V.start-P()+x*On.stagger*i()},end:function(){return V.start-(3-x)*On.stagger*i()},scrub:!0}});Xe.forEach(function([U,_],X){_[0]===x&&H.fromTo(e.blocks[X],{y:-170},{y:U*170,duration:1,ease:Re,immediateRender:!1},0)})}),n.image&&gsap.fromTo(n.image,{y:0},{y:function(){return Math.ceil(s())},ease:"power1.out",immediateRender:!1,scrollTrigger:{trigger:n.wrap,start:function(){return V.start},end:z(d),scrub:!0,invalidateOnRefresh:!0}});let N=gsap.timeline({onUpdate:t});Xe.forEach(function([,x],H){if(x[0]===x[1])return;let[U,_]=To[x[1]];N.fromTo(e.blocks[H],{a:0},{a:(x[1]-x[0])*170,duration:_,ease:Re,immediateRender:!1},U)}),ScrollTrigger.create({animation:N,trigger:n.wrap,start:z(d),end:z(function(){return d()+N.duration()*i()}),scrub:.8}),gsap.fromTo(e.lift,{v:0},{v:1,ease:"none",immediateRender:!1,onUpdate:t,scrollTrigger:{trigger:n.wrap,start:z(y),end:z(p),scrub:!0}}),ScrollTrigger.create({animation:c,trigger:n.wrap,start:z(function(){return p()-l*i()}),end:z(function(){return p()+(c.duration()-l)*i()}),scrub:.8}),ScrollTrigger.create({animation:f,trigger:n.wrap,start:z(function(){return p()+(u-l)*i()}),end:z(function(){return p()+(u-l+f.duration())*i()}),scrub:!0,invalidateOnRefresh:!0}),m&&ScrollTrigger.create({animation:m,trigger:n.wrap,start:z(function(){return p()+v*i()}),end:z(function(){return p()+v*i()+1.5*window.innerHeight}),scrub:.8})});return function(){o.revert()}}var oe=1920,ce=1080,bt="#E5E5E5",Pt="#000000",qn="http://www.w3.org/2000/svg";function Hn(r){let n=r.querySelector("[data-house]");if(!n)return;let e=document.createElementNS(qn,"svg");e.setAttribute("viewBox",`0 0 ${oe} ${ce}`),e.setAttribute("preserveAspectRatio","none"),e.setAttribute("aria-hidden","true"),e.style.cssText="display:block;width:100%;height:100%;";let t=(k,C)=>{let M=document.createElementNS(qn,k);return M.setAttribute("fill",C),e.appendChild(M),M},o=t("polygon",bt),i=t("polygon",Pt),s=t("rect",Pt),a=t("rect",bt),l=t("rect",bt),c=t("rect",Pt);[s,a,l,c].forEach(k=>k.setAttribute("shape-rendering","crispEdges")),n.appendChild(e);let u=(k,C,M,W,j)=>{k.setAttribute("x",C),k.setAttribute("y",M),k.setAttribute("width",Math.max(0,W)),k.setAttribute("height",Math.max(0,j))},f={x:oe*(2/3),y:ce*(1/3)},h=.1,v=.9,m={x:f.x,y:f.y},d={x:f.x,y:f.y},y={x:f.x,y:f.y},p=!1,R=()=>gsap.to(y,{x:gsap.utils.random(oe*.327,oe*.807),duration:gsap.utils.random(4,7),ease:"sine.inOut",onComplete:R}),V=()=>gsap.to(y,{y:gsap.utils.random(ce*.193,ce*.673),duration:gsap.utils.random(2,4),ease:"sine.inOut",onComplete:V});R(),V();function z(){let k=gsap.utils.clamp(oe*h,oe*v,m.x),C=oe-k,M=gsap.utils.clamp(ce*h,ce*v,m.y),W=ce-M;o.setAttribute("points",`0,${M} ${k},0 ${oe},${M} ${oe},${ce} 0,${ce}`),i.setAttribute("points",`${oe},${M} ${k},0 ${k},${M}`),u(s,0,M,k,W);let j=k*.25,w=W*(2/3);u(a,k/2-j/2,M+W-w,j,w),u(l,k,M,C,W);let F=C*.5,L=W/3;u(c,k+C/2-F/2,M+W/2-L/2,F,L)}let P=.1,N=.03;function x(){let C=1-Math.pow(1-(p?P:N),gsap.ticker.deltaRatio(60)),M=p?d:y;m.x+=(M.x-m.x)*C,m.y+=(M.y-m.y)*C,z()}let H=(k,C)=>{let M=n.getBoundingClientRect();!M.width||!M.height||(d.x=gsap.utils.clamp(0,oe,(k-M.left)/M.width*oe),d.y=gsap.utils.clamp(0,ce,(C-M.top)/M.height*ce),p=!0)},U=()=>{p=!1},_=(k,C)=>{let M=n.getBoundingClientRect();k>=M.left&&k<=M.right&&C>=M.top&&C<=M.bottom?H(k,C):U()},A=window.matchMedia("(hover: hover) and (pointer: fine)").matches?ge(_):null,S=k=>{let C=k.touches[0];C&&H(C.clientX,C.clientY)},T={passive:!0};n.addEventListener("touchstart",S,T),n.addEventListener("touchmove",S,T),n.addEventListener("touchend",U,T),n.addEventListener("touchcancel",U,T);let g=!1,D=()=>{g||(g=!0,gsap.ticker.add(x))},O=()=>{g&&(g=!1,gsap.ticker.remove(x))},q=ScrollTrigger.create({trigger:n,start:"top bottom",end:"bottom top",onToggle:k=>k.isActive?D():O()});return z(),D(),function(){O(),q.kill(),gsap.killTweensOf(y),A&&A(),n.removeEventListener("touchstart",S,T),n.removeEventListener("touchmove",S,T),n.removeEventListener("touchend",U,T),n.removeEventListener("touchcancel",U,T),e.remove()}}var Eo=4.1343749999999995,wo=[175/255,175/255,175/255],Gn=5e3,Ao=5e3,Ro=[[1,0],[0,1],[-1,0],[0,-1]],Co=[[0,0,0],[.1,1,0],[.2,1,0],[.3,1,1],[.4,0,1],[1,0,1]],Mo=[[0,0,0],[.1,1,0],[.2,1,1],[.3,1,1],[.4,0,1],[1,0,1]];function Fo(r){let n=r;for(let e=0;e<6;e++){let t=1.26*n*(1-n)*(1-n)+1.7399999999999998*n*n*(1-n)+n*n*n-r,o=3*.42*(1-n)*(1-3*n)+3*.58*n*(2-3*n)+3*n*n;if(Math.abs(t)<1e-5||o===0)break;n-=t/o}return 3*n*n*(1-n)+n*n*n}function zo(r,n,e){for(let t=1;t<r.length;t++)if(n<=r[t][0]){let o=r[t-1],i=r[t],s=Fo((n-o[0])/(i[0]-o[0]));e[0]=o[1]+(i[1]-o[1])*s,e[1]=o[2]+(i[2]-o[2])*s;return}e[0]=r[r.length-1][1],e[1]=r[r.length-1][2]}var Nn=(r,n)=>{if(r<0||n<0||r>=20||n>=20)return!1;let e=20/2;return Math.hypot(r+.5-e,n+.5-e)<=e};function Lo(){let r=[];for(let n=0;n<20;n++)for(let e=0;e<20;e++){if(!Nn(e,n))continue;let t=Ro.filter(i=>Nn(e+i[0],n+i[1])),o=t[Math.floor(Math.random()*t.length)];r.push({cx:185+e*31.5+27.5625/2,cy:185+n*31.5+27.5625/2,dx:o[0],dy:o[1],delay:Math.floor(Math.random()*Ao)})}return r}var Uo=`#version 300 es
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
}`;function Tt(r,n,e){let t=r.createProgram();return[[r.VERTEX_SHADER,n],[r.FRAGMENT_SHADER,e]].forEach(([o,i])=>{let s=r.createShader(o);r.shaderSource(s,i),r.compileShader(s),r.attachShader(t,s)}),r.linkProgram(t),t}function Xn(r,n,e){let t=r.createTexture();r.bindTexture(r.TEXTURE_2D,t),r.texImage2D(r.TEXTURE_2D,0,r.RGBA8,n,e,0,r.RGBA,r.UNSIGNED_BYTE,null),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE);let o=r.createFramebuffer();return r.bindFramebuffer(r.FRAMEBUFFER,o),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,t,0),{tex:t,fb:o}}function Io(r){let n=document.createElement("canvas");n.className="pulse-dots__canvas",n.setAttribute("aria-hidden","true"),n.style.cssText="display:block;width:100%;height:100%;";let e=n.getContext("webgl2",{antialias:!1,alpha:!1,premultipliedAlpha:!1});if(!e)return null;r.appendChild(n);let t=Lo(),o=t.length*2,i=new Float32Array(o*3),s=Tt(e,Uo,Do),a=Tt(e,Wn,_o),l=Tt(e,Wn,ko),c={size:e.getUniformLocation(s,"uSize"),weights:e.getUniformLocation(a,"uWeights"),taps:e.getUniformLocation(a,"uTaps"),blurTex:e.getUniformLocation(a,"uTex"),dir:e.getUniformLocation(a,"uDir"),outTex:e.getUniformLocation(l,"uTex"),bg:e.getUniformLocation(l,"uBg")},u=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,u),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW);let f=e.createBuffer(),h=e.createVertexArray();e.bindVertexArray(h);let v=e.getAttribLocation(s,"aCorner");e.bindBuffer(e.ARRAY_BUFFER,u),e.enableVertexAttribArray(v),e.vertexAttribPointer(v,2,e.FLOAT,!1,0,0),v=e.getAttribLocation(s,"aDot"),e.bindBuffer(e.ARRAY_BUFFER,f),e.bufferData(e.ARRAY_BUFFER,i.byteLength,e.DYNAMIC_DRAW),e.enableVertexAttribArray(v),e.vertexAttribPointer(v,3,e.FLOAT,!1,0,0),e.vertexAttribDivisor(v,1);let m=e.createVertexArray();e.bindVertexArray(m),[a,l].forEach(g=>{let D=e.getAttribLocation(g,"aPos");e.bindBuffer(e.ARRAY_BUFFER,u),e.enableVertexAttribArray(D),e.vertexAttribPointer(D,2,e.FLOAT,!1,0,0)}),e.bindVertexArray(null);let d=0,y=0,p=1,R=null,V=null,z=new Float32Array(64),P=1;function N(){let g=Math.min(window.devicePixelRatio||1,2),D=Math.max(1,Math.round(r.clientWidth*g)),O=Math.max(1,Math.round(r.clientHeight*g));if(D===d&&O===y)return;d=D,y=O,n.width=d,n.height=y,p=d/1e3,[R,V].forEach(C=>{C&&(e.deleteTexture(C.tex),e.deleteFramebuffer(C.fb))}),R=Xn(e,d,y),V=Xn(e,d,y);let q=Eo*p;P=Math.min(64,Math.ceil(q*3)+1);let k=0;z=new Float32Array(64);for(let C=0;C<P;C++)z[C]=Math.exp(-(C*C)/(2*q*q)),k+=C===0?z[C]:2*z[C];for(let C=0;C<P;C++)z[C]/=k}let x=[0,0];function H(g){N();let D=0;for(let O of t)for(let q of[Co,Mo]){let k=(g+O.delay)%Gn/Gn;zo(q,k,x),i[D++]=(O.cx+O.dx*x[1]*31.5)*p,i[D++]=(O.cy+O.dy*x[1]*31.5)*p,i[D++]=27.5625/2*x[0]*p}e.viewport(0,0,d,y),e.bindFramebuffer(e.FRAMEBUFFER,R.fb),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.useProgram(s),e.uniform2f(c.size,d,y),e.bindVertexArray(h),e.bindBuffer(e.ARRAY_BUFFER,f),e.bufferSubData(e.ARRAY_BUFFER,0,i),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,o),e.disable(e.BLEND),e.useProgram(a),e.bindVertexArray(m),e.uniform1fv(c.weights,z),e.uniform1i(c.taps,P),e.activeTexture(e.TEXTURE0),e.uniform1i(c.blurTex,0),e.bindFramebuffer(e.FRAMEBUFFER,V.fb),e.bindTexture(e.TEXTURE_2D,R.tex),e.uniform2f(c.dir,1/d,0),e.drawArrays(e.TRIANGLE_STRIP,0,4),e.bindFramebuffer(e.FRAMEBUFFER,R.fb),e.bindTexture(e.TEXTURE_2D,V.tex),e.uniform2f(c.dir,0,1/y),e.drawArrays(e.TRIANGLE_STRIP,0,4),e.bindFramebuffer(e.FRAMEBUFFER,null),e.useProgram(l),e.bindTexture(e.TEXTURE_2D,R.tex),e.uniform1i(c.outTex,0),e.uniform3fv(c.bg,wo),e.drawArrays(e.TRIANGLE_STRIP,0,4)}let U=window.matchMedia("(prefers-reduced-motion: reduce)").matches,_=0,X=!1,A=performance.now();function S(g){_=requestAnimationFrame(S),H(g-A)}let T=new IntersectionObserver(g=>{X=g[0].isIntersecting,cancelAnimationFrame(_),X&&!U?_=requestAnimationFrame(S):X&&H(0)},{threshold:0});return T.observe(r),H(0),()=>{T.disconnect(),cancelAnimationFrame(_);let g=e.getExtension("WEBGL_lose_context");g&&g.loseContext(),n.remove()}}function Yn(r){let n=r.querySelectorAll("[data-pulse-dots]");if(!n.length)return;let e=[];return n.forEach(t=>{let o=Io(t);o&&e.push(o)}),()=>e.forEach(t=>t())}var Ye=`#version 300 es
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
}`;var yt=60,Bo=1.5,Vo=1,rr=150,St=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);function or(r){let n=r.querySelector("[data-dots-fx]");if(!n||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let e=document.createElement("canvas");e.setAttribute("aria-hidden","true"),Object.assign(e.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block"}),getComputedStyle(n).position==="static"&&(n.style.position="relative"),n.appendChild(e);let t=e.getContext("webgl2",{antialias:!1,alpha:!1,premultipliedAlpha:!1});if(!t){e.remove();return}let o=!!t.getExtension("EXT_color_buffer_float"),i=t.getExtension("KHR_parallel_shader_compile");function s(w,F){let L=t.createShader(w);return t.shaderSource(L,F),t.compileShader(L),L}let a=[];function l(w,F=Kn){let L=t.createProgram(),Y=s(t.VERTEX_SHADER,F),Q=s(t.FRAGMENT_SHADER,w);t.attachShader(L,Y),t.attachShader(L,Q),t.bindAttribLocation(L,0,"aVertexPosition"),t.bindAttribLocation(L,1,"aTextureCoord"),t.linkProgram(L);let Z={p:L,v:Y,f:Q,loc:{}};return a.push(Z),Z}function c(w){let{p:F,v:L,f:Y}=w;t.getProgramParameter(F,t.LINK_STATUS)||console.error("[dots-fx]",t.getProgramInfoLog(F),t.getShaderInfoLog(L),t.getShaderInfoLog(Y));let Q=t.getProgramParameter(F,t.ACTIVE_UNIFORMS);for(let Z=0;Z<Q;Z++){let G=t.getActiveUniform(F,Z);w.loc[G.name]=t.getUniformLocation(F,G.name)}t.deleteShader(L),t.deleteShader(Y)}let u={bg:l(jn,Ye),shapes:$n.map(w=>l(w,Zn)),trailSim:l(Qn,Ye),trail:l(Jn),blur:er.map(w=>l(w)),bloom:tr.map(w=>l(w)),gmap:l(nr,Ye)},f=t.createVertexArray();t.bindVertexArray(f);let h=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,h),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,3,t.FLOAT,!1,0,0);let v=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,v),t.bufferData(t.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),t.STATIC_DRAW),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,2,t.FLOAT,!1,0,0);let m=[];function d(w,F,L=!1){let Y=t.createTexture();t.bindTexture(t.TEXTURE_2D,Y),L&&o?t.texImage2D(t.TEXTURE_2D,0,t.RGBA16F,w,F,0,t.RGBA,t.HALF_FLOAT,null):t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,w,F,0,t.RGBA,t.UNSIGNED_BYTE,null),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE);let Q=t.createFramebuffer();t.bindFramebuffer(t.FRAMEBUFFER,Q),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Y,0),t.clearColor(0,0,0,1),t.clear(t.COLOR_BUFFER_BIT);let Z={tex:Y,fb:Q,w,h:F};return m.push(Z),Z}function y(){m.forEach(w=>{t.deleteTexture(w.tex),t.deleteFramebuffer(w.fb)}),m.length=0}function p(w,F,L,Y){t.useProgram(w.p);let Q=F?F.w:e.width,Z=F?F.h:e.height;t.bindFramebuffer(t.FRAMEBUFFER,F?F.fb:null),t.viewport(0,0,Q,Z);let G=w.loc;G.uMVMatrix&&t.uniformMatrix4fv(G.uMVMatrix,!1,St),G.uPMatrix&&t.uniformMatrix4fv(G.uPMatrix,!1,St),G.uTextureMatrix&&t.uniformMatrix4fv(G.uTextureMatrix,!1,St),G.uResolution&&t.uniform2f(G.uResolution,Q,Z),G.uArtboardResolution&&t.uniform2f(G.uArtboardResolution,1920,1920),G.uAspectRatio&&t.uniform1f(G.uAspectRatio,1),G.uMousePos&&t.uniform2f(G.uMousePos,R.x,R.y),G.uIsMask&&t.uniform1i(G.uIsMask,0),G.uParentTrackMouse&&t.uniform1f(G.uParentTrackMouse,0);let xe=0;Object.keys(L).forEach(le=>{G[le]&&(t.activeTexture(t.TEXTURE0+xe),t.bindTexture(t.TEXTURE_2D,L[le].tex),t.uniform1i(G[le],xe),xe++)}),Object.keys(Y||{}).forEach(le=>{if(!G[le])return;let be=Y[le];Array.isArray(be)?t.uniform2f(G[le],be[0],be[1]):t.uniform1f(G[le],be)}),t.drawArrays(t.TRIANGLE_STRIP,0,4)}let R={x:.5,y:.5},V={x:.5,y:.5},z=0,P=null,N=0;function x(){y();let w=Math.min(Bo,window.devicePixelRatio||1),F=Math.max(1,Math.round(n.clientWidth*w)),L=Math.max(1,Math.round(n.clientHeight*w));e.width=F,e.height=L;let Y=G=>[Math.max(1,Math.round(F*G)),Math.max(1,Math.round(L*G))];P={a:d(F,L),b:d(F,L),pp:[d(...Y(.5),!0),d(...Y(.5),!0)],trail:d(F,L),blur1:d(...Y(1)),blur2:d(...Y(1)),blur3:d(...Y(1)),blur4:d(...Y(1)),bth:d(...Y(1)),bd1:d(...Y(1)),bd2:d(...Y(1)),bs1:d(...Y(1)),bs2:d(...Y(1)),bloom:d(F,L)},p(u.bg,P.a,{});let Q=P.a,Z=P.b;u.shapes.forEach(G=>{p(G,Z,{uBgTexture:Q});let xe=Q;Q=Z,Z=xe}),P.base=Q,N=0}function H(){if(!P)return;let w=P.pp[N],F=P.pp[1-N];p(u.trailSim,F,{uPingPongTexture:w},{uTime:z,uPreviousMousePos:[V.x,V.y]}),N=1-N,p(u.trail,P.trail,{uTexture:P.base,uPingPongTexture:F}),p(u.blur[0],P.blur1,{uTexture:P.trail}),p(u.blur[1],P.blur2,{uTexture:P.blur1}),p(u.blur[2],P.blur3,{uTexture:P.blur2}),p(u.blur[3],P.blur4,{uTexture:P.blur3});let L=P.blur4;p(u.bloom[0],P.bth,{uTexture:L}),p(u.bloom[1],P.bd1,{uTexture:P.bth}),p(u.bloom[2],P.bd2,{uTexture:P.bd1,uBgTexture:L}),p(u.bloom[3],P.bs1,{uTexture:P.bd2}),p(u.bloom[4],P.bs2,{uTexture:P.bs1,uBgTexture:L}),p(u.bloom[5],P.bloom,{uTexture:P.bs2,uBgTexture:L}),p(u.gmap,null,{uTexture:P.bloom},{uTime:0}),V.x=R.x,V.y=R.y}let U=rr,X=ge((w,F)=>{let L=e.getBoundingClientRect();!L.width||!L.height||(R.x=(w-L.left)/L.width,R.y=1-(F-L.top)/L.height,U=0,D())}),A=null,S=0,T=!1;function g(w){if(!T||U>=rr){A=null;return}if(A=requestAnimationFrame(g),w-S<1e3/yt-1)return;let F=S?Math.min(w-S,100):1e3/yt;S=w,z+=Vo*(F/(1e3/yt)),H(),U++}function D(){C&&T&&!A&&(V.x=R.x,V.y=R.y,S=0,A=requestAnimationFrame(g))}let O=new IntersectionObserver(([w])=>{T=w.isIntersecting,T?D():A&&(cancelAnimationFrame(A),A=null)});O.observe(n);let q=null,k=new ResizeObserver(()=>{clearTimeout(q),q=setTimeout(()=>{C&&(x(),H())},60)});k.observe(n);let C=!1,M=null;function W(){M=null,a.forEach(c),C=!0,x(),H()}function j(){a.every(w=>t.getProgramParameter(w.p,i.COMPLETION_STATUS_KHR))?W():M=requestAnimationFrame(j)}return i?M=requestAnimationFrame(j):W(),function(){M&&cancelAnimationFrame(M),A&&cancelAnimationFrame(A),A=null,clearTimeout(q),O.disconnect(),k.disconnect(),X(),y(),a.forEach(L=>t.deleteProgram(L.p)),t.deleteBuffer(h),t.deleteBuffer(v),t.deleteVertexArray(f);let F=t.getExtension("WEBGL_lose_context");F&&F.loseContext(),e.remove()}}var qo="#BBC0C8",Ho="#FFFFFF";var Et='"Suisseintl Book", Arial, sans-serif';var ir=[{r:650,start:-47.2},{r:625,start:-2.2},{r:600,start:147.8},{r:575,start:-32.2},{r:550,start:27.8}],Go=3,No=1.325,ze=5,Wo=.4,ar=20,Xo=2;function sr(r){let n=r.querySelectorAll("[data-text-rings]");if(!n.length)return;let e=[],t=gsap.parseEase("power1.inOut"),o=i=>{let s=(i%ze+ze)%ze/ze;return s<.4?1-t(s/.4):s<.6?0:t((s-.6)/.4)};return n.forEach(i=>{let s=(i.getAttribute("data-text")||"").trim();if(!s)return;let a=Array.from(Array(Go).fill(s).join(" ").toUpperCase()),l=window.matchMedia("(prefers-reduced-motion: reduce)").matches,c=document.createElement("canvas");c.setAttribute("aria-hidden","true"),Object.assign(c.style,{display:"block",width:"100%",height:"100%"}),i.appendChild(c);let u=c.getContext("2d"),f=[],h=0,v=new Map,m=2;function d(){u.font=`24px ${Et}`,f=a.map(S=>u.measureText(S).width),h=(3363-f.reduce((S,T)=>S+T,0))/(a.length-1)}let y=null;function p(){v=new Map,u.font=`24px ${Et}`;let A=24,S=24*.35,T=[...new Set(a)].filter(q=>q!==" ").map(q=>({ch:q,w:u.measureText(q).width})),g=Math.ceil((A+S+m*2)*R),D=0;T.forEach(q=>{q.sx=D,q.sw=Math.ceil((q.w+m*2)*R),D+=q.sw+2}),y=document.createElement("canvas"),y.width=Math.max(1,D),y.height=Math.max(1,g);let O=y.getContext("2d");O.font=`${24*R}px ${Et}`,O.fillStyle=Ho,O.textBaseline="alphabetic",T.forEach(q=>{O.fillText(q.ch,q.sx+m*R,(m+A)*R),v.set(q.ch,{sx:q.sx,sw:q.sw,x:-q.w/2-m,y:-A-m,w:q.sw/R,h:g/R})})}let R=1;function V(){let A=Math.min(Xo,window.devicePixelRatio||1),S=i.clientWidth;c.width=Math.max(1,Math.round(S*A)),c.height=Math.max(1,Math.round(i.clientHeight*A)),R=c.width/1920}let z=0;function P(){u.setTransform(1,0,0,1,0,0),u.fillStyle=qo,u.fillRect(0,0,c.width,c.height);let A=l?0:t(z%ar/ar)*Math.PI*2;ir.forEach((S,T)=>{let g=ir.length-1-T,D=l?0:o(z-ze+g*Wo),O=h+D*No*24,q=2*Math.PI*S.r,k=S.start*Math.PI/180+A,C=0;for(let M=0;M<a.length;M++){let W=f[M];if(C+W>q)break;let j=v.get(a[M]);if(j){let w=k+(C+W/2)/S.r,F=Math.cos(w),L=Math.sin(w);u.setTransform(-L*R,F*R,-F*R,-L*R,(960+S.r*F)*R,(960+S.r*L)*R),u.drawImage(y,j.sx,0,j.sw,y.height,j.x,j.y,j.w,j.h)}C+=W+O}})}let N=(A,S)=>{z+=S/1e3,P()},x=!1,H=()=>{!x&&!l&&(x=!0,gsap.ticker.add(N))},U=()=>{x&&(x=!1,gsap.ticker.remove(N))},_=new ResizeObserver(()=>{V(),p(),P()});_.observe(i),V(),d(),p(),P(),document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>{d(),p(),P()});let X=ScrollTrigger.create({trigger:i,start:"top bottom",end:"bottom top",onToggle:A=>A.isActive?H():U()});X.isActive&&H(),e.push(()=>{U(),X.kill(),_.disconnect(),c.remove()})}),()=>e.forEach(i=>i())}var Ee={radius:4,ease:.12,followEase:.2,ragged:.6,maxSide:.85},cr=r=>{let n=Math.sin(r*127.1+311.7)*43758.5453;return n-Math.floor(n)},Yo=r=>{let n=Math.floor(r),e=r-n,t=e*e*(3-2*e);return cr(n)*(1-t)+cr(n+1)*t};function lr(r){let n=r.querySelector("[data-type-field]");if(!n||!window.matchMedia("(min-width: 992px) and (hover: hover) and (pointer: fine)").matches)return;let e=n.getAttribute("data-text");if(!e||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let t=n.parentElement,o=[],i=Array.from(e),s=[0];i.forEach((A,S)=>{A.trim()&&s.push(S+1)});let a=s.length-1,l=A=>i.slice(0,s[A]).join(""),c=0,u=18,f=0,h=0,v=0,m=-1e5,d=-1e5,y=!1,p=!1;function R(){n.textContent="";let A=getComputedStyle(n);c=parseFloat(A.paddingTop),u=parseFloat(A.lineHeight),f=n.offsetHeight;let S=Math.max(1,Math.floor((f-c-parseFloat(A.paddingBottom))/u)),T=document.createDocumentFragment(),g=[];for(let D=0;D<S;D++){let O=document.createElement("div");O.className="type-field__row",T.appendChild(O),g.push({el:O,cur:o[D]?o[D].cur:0,drawn:0})}n.appendChild(T),n.setAttribute("aria-hidden","true"),o=g}function V(A){let S=Math.max(0,Math.min(a,Math.round(A.cur)));S!==A.drawn&&(A.el.textContent=l(S),A.drawn=S)}function z(A,S){if(!o.length)return;let T=Math.min(S,50)/16.667,g=M=>1-Math.pow(1-M,T),D=J.scroll,O=Math.min(Math.max(h-D,0),v-D-f);d+=(m-O-c-d)*g(Ee.followEase);let q=Math.floor(d/u),k=D*.004,C=y&&m>=h-D&&m<=v-D;for(let M=0;M<o.length;M++){let W=o[M],j=Math.abs(M-q),w=0;if(C){if(j===0)w=a;else if(j<=Ee.radius){let F=1-j/(Ee.radius+1);w=1+Math.min(Ee.maxSide,F*(1-Ee.ragged/2+Ee.ragged*Yo(M*1.3+k)))*(a-1)}}W.cur+=(w-W.cur)*g(Ee.ease),V(W)}}function P(){p||(gsap.ticker.add(z),p=!0)}function N(){p&&(gsap.ticker.remove(z),p=!1)}let x=ge((A,S)=>{d<-1e4&&(d=S),m=S,y=!0}),H=()=>{y=!1};document.documentElement.addEventListener("mouseleave",H),R();let U=ScrollTrigger.create({trigger:t,start:"top bottom",end:"bottom top",onRefresh(A){h=A.start+window.innerHeight,v=A.end},onToggle(A){A.isActive?P():N()}});U.isActive&&P();let _,X=()=>{clearTimeout(_),_=setTimeout(()=>{Math.floor((n.offsetHeight-c-parseFloat(getComputedStyle(n).paddingBottom))/u)!==o.length&&(R(),ScrollTrigger.refresh())},150)};return window.addEventListener("resize",X),function(){N(),clearTimeout(_),x(),document.documentElement.removeEventListener("mouseleave",H),window.removeEventListener("resize",X),U.kill(),n.textContent="",n.removeAttribute("aria-hidden")}}var ur={duration:.5,ease:"power3"};function dr(r){let n=r.querySelectorAll("[data-cursor-label]");if(!n.length||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let e=[];if(n.forEach(t=>{let o=t.querySelector("[data-cursor-label-item]");if(!o)return;let i=gsap.quickTo(o,"x",ur),s=gsap.quickTo(o,"y",ur),a=0,l=0,c=!1,u=new ResizeObserver(()=>{a=o.offsetWidth,l=o.offsetHeight});u.observe(o),a=o.offsetWidth,l=o.offsetHeight;let h=ge((m,d)=>{let y=t.getBoundingClientRect();if(!(m>=y.left&&m<=y.right&&d>=y.top&&d<=y.bottom)){c&&(c=!1,t.dispatchEvent(new CustomEvent("cursorlabel:leave")));return}let R=gsap.utils.clamp(0,Math.max(0,y.width-a),m-y.left-a/2),V=gsap.utils.clamp(0,Math.max(0,y.height-l),d-y.top-l/2);if(!c){c=!0,i(R,R),s(V,V),t.dispatchEvent(new CustomEvent("cursorlabel:enter"));return}i(R),s(V)}),v=()=>{c&&(c=!1,t.dispatchEvent(new CustomEvent("cursorlabel:leave")))};document.documentElement.addEventListener("mouseleave",v),e.push(()=>{h(),document.documentElement.removeEventListener("mouseleave",v),u.disconnect(),gsap.killTweensOf(o),gsap.set(o,{clearProps:"transform"})})}),!!e.length)return()=>e.forEach(t=>t())}var Ko=["#555555","#727272","#838383","#B1B1B1","#D3D3D3","#E5E5E5"],jo=["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","0","1","2","3","4","5","6","7","8","9","<",">","%","&","@","!","#","$","^","*","(",")","-","_","+","=","{","}","[","]","|","\\",":",";",'"',"?","/","~","`"],$o="#FFFFFF";var vr="power3.out";function fr(r){let n=r.querySelectorAll("[data-scramble-hover] [data-split]");if(!n.length||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let e=[];return n.forEach(t=>{let o=[],i=[],s=[];function a(){if(i.length&&i[0].isConnected)return;let f=t.querySelectorAll(":scope > div > div");o=(f.length?[...f]:[t]).map(v=>SplitText.create(v,{type:"chars",aria:"none"})),i=o.flatMap(v=>v.chars),s=f.length?[...t.children].map(v=>({el:v,overflow:v.style.overflow})):[],i.forEach(v=>{v.dataset.orig=v.textContent})}function l(f){f.textContent=f.dataset.orig,f.style.border=""}let c=()=>{a(),s.forEach(h=>{h.el.style.overflow="visible"});let f=(i.length-1)/2;i.forEach((h,v)=>{gsap.to(h,{color:$o,ease:vr,duration:.3,delay:Math.abs(v-f)*.03,overwrite:"auto",onStart:()=>{let m=gsap.utils.random(["0","1"]),d=gsap.utils.random(["0","1","2"]);m==1&&(h.textContent=gsap.utils.random(jo)),d==1&&(h.style.border=`1px solid ${gsap.utils.random(Ko)}`)}})})},u=()=>{if(!i.length)return;let f=getComputedStyle(t).color,h=(i.length-1)/2;s.forEach(v=>{v.el.style.overflow=v.overflow}),i.forEach((v,m)=>{gsap.to(v,{color:f,ease:vr,duration:.3,delay:Math.abs(m-h)*.03,overwrite:"auto",onStart:()=>l(v)})})};t.addEventListener("mouseenter",c),t.addEventListener("mouseleave",u),e.push(()=>{t.removeEventListener("mouseenter",c),t.removeEventListener("mouseleave",u),gsap.killTweensOf(i),o.forEach(f=>f.revert()),o=[],i=[],s=[]})}),()=>e.forEach(t=>t())}var Zo=1,Jo=1,Qo=2,ei=[[1,0],[0,1],[2,1],[0,2],[2,2],[1,3]],mr=[[0,[4,4,4]],[0,[6,6,6]],[0,[4,4,5]],[0,[6,6,7]],[1,[3,4,4]],[1,[5,5,5]],[1,[7,7,7]],[1,[5,5,6]],[2,[3,4,4]],[2,[5,5,5]],[2,[7,7,7]],[2,[5,5,6]],[3,[3,4,4]],[3,[5,5,5]],[3,[7,7,7]],[3,[5,5,6]]],pr=new WeakMap;function gr(r){let n=Array.from(r.querySelectorAll("[data-info-logo]"));if(!n.length)return function(){};let e=n.map(function(t){let o=mr.map(function([s,a]){return{x:a[0]*170,y:s*170,o:!1}}).concat(ei.map(function([s,a]){return{x:s*170,y:a*170,o:!0}})),i=Ne(t,o);return pr.set(t,i),i});return function(){e.forEach(function(t){t.destroy()})}}function hr(r){let n=Array.from(r.querySelectorAll("[data-info-logo]"));if(!n.length)return function(){};let e=gsap.matchMedia();return e.add("(min-width: 1280px)",function(){n.filter(function(t){return t.getClientRects().length}).forEach(ti)}),function(){e.revert()}}function ti(r){let n=r.parentElement,e=pr.get(r);if(!e)return;let t=Array.from(r.querySelectorAll("[data-info-logo-layer]")),o=e.mark;function i(){return r.offsetWidth/1360}function s(){return Ge(n)}function a(){let v=r.getBoundingClientRect(),m=n.getBoundingClientRect();return Math.ceil(s()+(v.bottom-m.top))}let l=gsap.timeline({paused:!0,onUpdate:o});He.forEach(function(v,m){mr.forEach(function([,d],y){if(d[m]===d[m+1])return;let[p,R]=v[d[m+1]];l.fromTo(e.blocks[y],{x:d[m]*170},{x:d[m+1]*170,duration:R,ease:Re,immediateRender:!1},p)})});let c=gsap.timeline({paused:!0}),u=l.duration();t.forEach(function(v,m){c.set(v,{visibility:"visible"},u+(Zo+Jo*m)*170)}),c.to({},{duration:t.length?Qo*170:0},Math.max(c.duration(),u));let f=function(){return Math.max(c.duration(),u)},h=ScrollTrigger.create({trigger:n,start:function(){return"clamp(top "+s()+"px)"},end:function(){return"+="+(a()+f()*i())},pin:!0,onRefresh:function(){e.measure(),e.liftPx=a()}});gsap.fromTo(e.lift,{v:0},{v:1,ease:"none",immediateRender:!1,onUpdate:o,scrollTrigger:{trigger:n,start:function(){return h.start},end:function(){return h.start+a()},scrub:!0}}),ScrollTrigger.create({animation:l,trigger:n,start:function(){return h.start+a()},end:function(){return h.start+a()+u*i()},scrub:.8}),t.length&&ScrollTrigger.create({animation:c,trigger:n,start:function(){return h.start+a()},end:function(){return h.start+a()+c.duration()*i()},scrub:!0})}function wt(r,n){let e=null;K(Sn(r)),K(Hn(r)),K(fr(r)),K(Bn(r)),K(Ln(r)),K(gr(r)),K(En(r));let t=document.querySelector("[data-load-wrap]");return t&&(e=n&&!sessionStorage.getItem("visited")?wn(r):null,e?K(function(){e.kill()}):(gsap.set(t,{display:"none"}),gsap.set("[data-load-reset]",{autoAlpha:1}))),K(Cn(r)),K(Mn(r)),K(Oe(r)),Ie(r),K(Fn(r)),e}function Ke(r){if(K(Vn(r)),K(hr(r)),K(_n(r)),r.querySelector("[data-flip-element]")){let n=gsap.matchMedia();n.add("(min-width: 992px)",()=>zn(r)),K(()=>n.revert())}K(Ae(r.querySelector("[data-type-field]"),()=>lr(r))),K(dr(r)),K(Ae(r.querySelector("[data-pulse-dots]"),()=>Yn(r))),K(or(r)),K(sr(r)),ScrollTrigger.sort()}var ni={lines:{duration:.8,stagger:.08},words:{duration:.6,stagger:.06},chars:{duration:.4,stagger:.01}};function je(r){var n=[];return r.querySelectorAll("[data-split]").forEach(function(e){var t=e.dataset.splitReveal||"lines",o=t==="lines"?"lines":t==="words"?"lines, words":"lines, words, chars";n.push(SplitText.create(e,{type:o,mask:"lines",autoSplit:!0,reduceWhiteSpace:!1,aria:t==="lines"?"none":"auto",deepSlice:!1,onSplit:function(i){gsap.set(e,{autoAlpha:1});var s=ni[t],a={yPercent:110,duration:s.duration,stagger:s.stagger,ease:"expo.out"};return e._splitInVP===void 0&&(e._splitInVP=ScrollTrigger.isInViewport(e)),e._splitInVP?a.delay=.5:a.scrollTrigger={trigger:e,start:"clamp(top 75%)",once:!0},gsap.from(i[t],a)}}))}),function(){n.forEach(function(e){e.revert()})}}var yr=Nr(xr());var br=window.matchMedia("(prefers-reduced-motion: reduce)"),Ct=.9;function Pr(r){let n=document.querySelector("[data-transition-wrap]"),e=n&&n.querySelector("[data-transition-dark]"),t=gsap.timeline({onComplete:()=>{r.remove(),n&&gsap.set(n,{clearProps:"zIndex"})}});if(br.matches||!e)return t.set(r,{autoAlpha:0});t.set(n,{zIndex:2}),t.fromTo(e,{autoAlpha:0},{autoAlpha:ke,duration:Ct,ease:ve},0);let o=gsap.getProperty(r,"y");return t.fromTo(r,{y:o},{y:o-window.innerHeight*.25,duration:Ct,ease:ve},0),t.set(e,{autoAlpha:0}),t}function Mt(r,n,e="100vh"){let t=gsap.timeline();return br.matches?t.set(r,{autoAlpha:1}):(t.set(r,{zIndex:3},0),t.fromTo(r,{y:e},{y:"0vh",duration:Ct,ease:ve},0)),t.add("pageReady"),t.call(function(){gsap.set(r,{clearProps:"zIndex"}),n(r)},null,"pageReady"),new Promise(o=>{t.call(o,null,"pageReady")})}function Ft(r,n,e){let t=document.querySelector("[data-transition-wrap]"),o=t&&t.querySelector("[data-transition-dark]");t&&gsap.set(t,{zIndex:2}),gsap.set(r,{position:"relative"});let i=Mt(r,n,e);return document.documentElement.classList.add("is--entered"),i.then(function(){o&&gsap.set(o,{autoAlpha:0}),t&&gsap.set(t,{clearProps:"zIndex"})})}var we=null,zt=!1;function Lt(r){gsap.set(r,{clearProps:"position,top,left,right,transform"}),window.scrollTo(0,0),J.scrollTo(0,{immediate:!0,force:!0}),J.resize()}function ri(r){let n=r.querySelector("h1")||r;n.hasAttribute("tabindex")||n.setAttribute("tabindex","-1"),n.focus({preventScroll:!0})}var Tr={sync:!0,beforeLeave(r){zt=ut({keepCurtain:!0}),J.stop(),we||(we=lt()),ScrollTrigger.getAll().forEach(function(n){n.kill(!1)}),gsap.set(r.current.container,{y:-window.scrollY}),window.scrollTo(0,0),J.scrollTo(0,{immediate:!0,force:!0})},beforeEnter(r){we||(we=lt()),gsap.set(r.next.container,{position:"fixed",top:0,left:0,right:0}),on(),wt(r.next.container,!1)},leave(r){return Pr(r.current.container,r.next.container)},enter(r){return zt&&(tn(),zt=!1),K(je(r.next.container)),Mt(r.next.container,Lt)},afterLeave(){we&&(we(),we=null)},afterEnter(r){an(r),Ke(r.next.container),J.start(),ScrollTrigger.refresh(),ri(r.next.container)}};document.addEventListener("DOMContentLoaded",function(){barba.use(yr.default),barba.init({preventRunning:!0,timeout:7e3,prevent:function({el:r}){if(!r||!r.href)return!1;let n=new URL(r.href,location.href);return!!n.hash&&n.pathname===location.pathname},transitions:[{name:"default",...Tr,once(r){let n=document.querySelector("[data-menu-status]");nn(),rn(),n&&(Ie(n),Oe(n)),document.querySelector("[data-load-wrap]")||sessionStorage.setItem("visited","1");let e=r.next.container,t=wt(e,!0);t?(t.pause(0),requestAnimationFrame(function(){requestAnimationFrame(function(){gsap.ticker.lagSmoothing(50,17),t.play()})}),t.call(function(){let o=document.querySelector("[data-load-bg]");K(je(e)),Ft(e,function(i){Lt(i),Ke(i),ScrollTrigger.refresh(),gsap.delayedCall(0,function(){gsap.ticker.lagSmoothing(0),J.start()})},o?o.offsetHeight:void 0)},null,"hideContent")):(J.stop(),requestAnimationFrame(function(){requestAnimationFrame(function(){gsap.ticker.lagSmoothing(50,17),K(je(e)),Ft(e,function(o){Lt(o),Ke(o),ScrollTrigger.refresh(),gsap.delayedCall(0,function(){gsap.ticker.lagSmoothing(0),J.start()})})})}))}},{name:"self",...Tr}]}),window.addEventListener("pageshow",function(r){r.persisted&&ScrollTrigger.refresh()})});})();
