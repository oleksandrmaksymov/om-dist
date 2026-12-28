(()=>{var Ir=Object.create;var Qt=Object.defineProperty;var Or=Object.getOwnPropertyDescriptor;var Br=Object.getOwnPropertyNames;var Vr=Object.getPrototypeOf,qr=Object.prototype.hasOwnProperty;var Hr=(r,n)=>()=>(n||r((n={exports:{}}).exports,n),n.exports);var Gr=(r,n,e,t)=>{if(n&&typeof n=="object"||typeof n=="function")for(let o of Br(n))!qr.call(r,o)&&o!==e&&Qt(r,o,{get:()=>n[o],enumerable:!(t=Or(n,o))||t.enumerable});return r};var Nr=(r,n,e)=>(e=r!=null?Ir(Vr(r)):{},Gr(n||!r||!r.__esModule?Qt(e,"default",{value:r,enumerable:!0}):e,r));var xr=Hr((At,Rt)=>{(function(r,n){typeof At=="object"&&typeof Rt!="undefined"?Rt.exports=n():typeof define=="function"&&define.amd?define(n):(r||self).barbaPrefetch=n()})(At,function(){var r=window.requestIdleCallback||function(n){var e=Date.now();return setTimeout(function(){n({didTimeout:!1,timeRemaining:function(){return Math.max(0,50-(Date.now()-e))}})},1)};return new((function(){function n(){this.name="@barba/prefetch",this.version="2.2.0",this.barba=void 0,this.logger=void 0,this.observer=void 0,this.root=void 0,this.timeout=void 0,this.limit=void 0,this.toPrefetch=new Set}var e=n.prototype;return e.install=function(t,o){var i=o===void 0?{}:o,a=i.root,s=a===void 0?document.body:a,d=i.timeout,c=d===void 0?2e3:d,l=i.limit,u=l===void 0?0:l;this.logger=new t.Logger(this.name),this.logger.info(this.version),this.barba=t,this.root=s,this.timeout=c,this.limit=u},e.init=function(){var t=this;this.barba.prefetchIgnore?this.logger.warn("barba.prefetchIgnore is enabled"):this.barba.cacheIgnore?this.logger.warn("barba.cacheIgnore is enabled"):(this.observer=new IntersectionObserver(function(o){o.forEach(function(i){if(i.isIntersecting){var a=i.target,s=t.barba.url.getAbsoluteHref(t.barba.dom.getHref(a));t.toPrefetch.has(s)&&(t.observer.unobserve(a),t.barba.cache.has(s)?t.barba.cache.update(s,{action:"prefetch"}):t.barba.cache.set(s,t.barba.request(s,t.barba.timeout,t.barba.onRequestError.bind(t.barba,"barba"),t.barba.cache,t.barba.headers).catch(function(d){t.logger.error(d)}),"prefetch","pending"))}})}),this.observe(),this.barba.hooks.after(this.observe,this))},e.observe=function(){var t=this;r(function(){var o=Array.from(t.root.querySelectorAll("a"));t.limit>0&&(o=o.slice(0,t.limit)),o.forEach(function(i){var a=i,s=t.barba.dom.getHref(a);t.barba.cache.has(s)||t.barba.prevent.checkHref(s)||t.barba.prevent.checkLink(a,{},s)||(t.observer.observe(i),t.toPrefetch.add(s))})},{timeout:this.timeout})},n})())})});gsap.registerPlugin(ScrollTrigger,Flip,SplitText,CustomEase);CustomEase.create("loader","0.65, 0.01, 0.05, 0.99");CustomEase.create("osmo","0.625, 0.05, 0, 1");ScrollTrigger.config({ignoreMobileResize:!0});var J=new Lenis({duration:1.2,wheelMultiplier:1});J.on("scroll",ScrollTrigger.update);gsap.ticker.add(r=>{J.raf(r*1e3)});gsap.ticker.lagSmoothing(0);var at=[],st=!1;function ct(){return st}function K(r){typeof r=="function"&&at.push(r)}function lt(){let r=at,n=ScrollTrigger.getAll();return at=[],st=!0,function(){r.forEach(function(t){try{t()}catch(o){console.error(o)}}),n.forEach(function(t){t.kill()}),window._flipProgress=0,st=!1}}var Wr="0.7, 0.05, 0.13, 1";CustomEase.create("parallax",Wr);var ve="parallax",ke=.8;var Xr="polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",en="polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",Pe=null,ut=function(){return!1};function tn(){Pe&&gsap.timeline().to(Pe,{clipPath:en,duration:.9,ease:ve,overwrite:!0},0).fromTo(Pe,{filter:"brightness(1)"},{filter:"brightness("+(1-ke)+")",duration:.9,ease:ve},0).set(Pe,{clearProps:"filter"})}function nn(){let r=document.querySelector("[data-menu-button]"),n=document.querySelector("[data-menu-status]");if(!r||!n)return;Pe=n.querySelector(".nav-bg"),r.setAttribute("aria-expanded","false"),r.setAttribute("aria-controls","mobile-navigation"),n.setAttribute("id","mobile-navigation"),n.setAttribute("role","navigation"),n.setAttribute("aria-label","Main navigation");function e(o){n.dataset.menuStatus=o?"open":"closed",r.setAttribute("aria-expanded",o),o?(J.stop(),document.body.style.overflow="hidden"):(J.start(),document.body.style.overflow="")}function t(o){Pe&&gsap.to(Pe,{clipPath:o?Xr:en,duration:.9,ease:ve,overwrite:!0})}r.addEventListener("click",function(){let o=n.dataset.menuStatus!=="open";e(o),t(o)}),ut=function(o){return n.dataset.menuStatus!=="open"?!1:(e(!1),o&&o.keepCurtain||t(!1),!0)}}function rn(){window.matchMedia("(hover: hover)").matches&&(document.addEventListener("mouseenter",function(r){var n=r.target.closest&&r.target.closest(".heading-link");n&&(n.style.animation="none",n.offsetHeight,n.style.animation="heading-swipe-out 0.8s cubic-bezier(0.525, 0, 0, 1)")},!0),document.addEventListener("mouseleave",function(r){var n=r.target.closest&&r.target.closest(".heading-link");n&&(n.style.animation="none",n.offsetHeight,n.style.animation="heading-swipe-in 0.8s cubic-bezier(0.525, 0, 0, 1)")},!0))}function on(){let r=function(e){return e.replace(/\/$/,"")||"/"},n=r(location.pathname);document.querySelectorAll("[data-menu-status] a[href]").forEach(function(e){let t=new URL(e.href,location.href),o=t.origin===location.origin&&r(t.pathname)===n&&!t.hash;e.classList.toggle("w--current",o),o?e.setAttribute("aria-current","page"):e.removeAttribute("aria-current")})}function an(r){let e=new DOMParser().parseFromString(r.next.html,"text/html").documentElement.getAttribute("data-wf-page");if(e&&document.documentElement.setAttribute("data-wf-page",e),window.Webflow){window.Webflow.destroy(),window.Webflow.ready();let t=window.Webflow.require("ix2");t&&t.init()}}function Ie(r){let n=r.querySelectorAll(".copy-email-button");if(!n.length)return;let e=o=>{let i=o.getAttribute("data-copy-email")||o.querySelector("[data-copy-email-element]").textContent.trim();if(!i)return;let a=()=>{window.location.href="mailto:"+i};if(!navigator.clipboard||!navigator.clipboard.writeText){a();return}navigator.clipboard.writeText(i).then(()=>{o.setAttribute("data-copy-button","copied"),o.setAttribute("aria-label","Email copied to clipboard!")},a)},t=o=>{(o.type==="click"||o.type==="keydown"&&(o.key==="Enter"||o.key===" "))&&(o.preventDefault(),e(o.currentTarget))};n.forEach(o=>{o.addEventListener("click",t),o.addEventListener("keydown",t),o.addEventListener("mouseleave",()=>{o.removeAttribute("data-copy-button"),o.blur(),o.setAttribute("aria-label","Copy email to clipboard")}),o.addEventListener("blur",()=>{o.removeAttribute("data-copy-button"),o.setAttribute("aria-label","Copy email to clipboard")})})}function Oe(r){let n=r.querySelector("[data-clock]");if(!n)return;function e(){let o=new Date,i=o.toLocaleTimeString("en-GB",{timeZone:"Europe/Kyiv",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1}),s=o.toLocaleString("en-GB",{timeZone:"Europe/Kyiv",timeZoneName:"short"}).split(" ").pop();n.textContent=i+" "+s}e();let t=setInterval(e,1e3);return function(){clearInterval(t)}}function Ae(r,n,e="100% 0px"){if(!r)return;let t=!1,o=null,i=new IntersectionObserver(a=>{t||!a.some(s=>s.isIntersecting)||(t=!0,i.disconnect(),o=n())},{rootMargin:e});return i.observe(r),()=>{i.disconnect(),typeof o=="function"&&o()}}var dt={};function sn(r){return dt[r]||(dt[r]=new Promise(function(n,e){let t=document.createElement("script");t.src=r,t.onload=n,t.onerror=e,document.head.appendChild(t)})),dt[r]}var ye={x:0,y:0,known:!1};window.addEventListener("pointermove",r=>{ye.x=r.clientX,ye.y=r.clientY,ye.known=!0},{passive:!0});function cn(){return ye}function ge(r){let n=t=>r(t.clientX,t.clientY),e=()=>{ye.known&&r(ye.x,ye.y)};return window.addEventListener("pointermove",n,{passive:!0}),window.addEventListener("scroll",e,{passive:!0}),function(){window.removeEventListener("pointermove",n),window.removeEventListener("scroll",e)}}var Se=new Map,ln=new WeakMap,vt=new Map;function un(r,n,e){var t=512,o=Math.min(t/n.w,t/n.h)*.9;r.save(),r.translate((t-n.w*o)/2,(t-n.h*o)/2),r.scale(o,o),r.fillStyle="white";for(var i=0;i<n.shapes.length;i++){var a=n.shapes[i];a.t==="path"?r.fill(new Path2D(a.d)):a.t==="rect"?r.fillRect(a.x,a.y,a.w,a.h):(r.beginPath(),r.arc(a.cx,a.cy,a.r,0,Math.PI*2),r.fill())}r.restore();for(var s=r.getImageData(0,0,t,t).data,d=new Uint32Array(t*t),c=0,l=0;l<t*t;l++)s[l*4+3]>30&&(d[c++]=l);if(!c)return new Float32Array(0);for(var u=new Float32Array(e*4),g=0;g<e;g++){var f=d[Math.floor(Math.random()*c)],p=f%t,v=(f-p)/t,h=s[f*4+3]/255,P=g*4;u[P]=(p-t/2)*1.2+(Math.random()-.5)*1.65,u[P+1]=-(v-t/2)*1.2+(Math.random()-.5)*1.65,u[P+2]=(Math.random()-.5)*37*h,u[P+3]=h}return u}function dn(r){for(var n=Math.PI*2,e=r.length/4,t=new Float32Array(e*4),o=new Float32Array(e*4),i=0;i<e;i++){var a=i*4;t[a]=r[a],t[a+1]=r[a+1]+40,t[a+2]=r[a+2],o[a]=r[a],o[a+1]=r[a+1],o[a+2]=r[a+2],o[a+3]=i*.01%n}return{init:t,tgt:o}}function ft(r,n){for(var e=Math.PI*2,t=r*r,o=new Float32Array(t*4),i=new Float32Array(t*4),a=new Float32Array(n*2),s=0;s<t;s++){var d=s*1.37,c=s*4;o[c]=d%e,o[c+1]=d*.7%e,o[c+2]=d*2.3%e,o[c+3]=d*1.5%e,i[c]=d*1.1%e,i[c+1]=(s*2654435761&65535)/65535,i[c+2]=(s*48271&65535)/65535,i[c+3]=(s*16807&65535)/65535,s<n&&(a[s*2]=(s%r+.5)/r,a[s*2+1]=(Math.floor(s/r)+.5)/r)}return{p1:o,p2:i,ref:a}}var Yr="var R="+un+",P="+dn+",S="+ft+';self.onmessage=function(e){var m=e.data,o={id:m.id},t=[];try{if(m.geo){o.pts=R(new OffscreenCanvas(512,512).getContext("2d"),m.geo,m.count);t.push(o.pts.buffer);if(o.pts.length){var q=P(o.pts);o.init=q.init;o.tgt=q.tgt;t.push(q.init.buffer,q.tgt.buffer);}}if(m.W){var s=S(m.W,m.count);o.p1=s.p1;o.p2=s.p2;o.ref=s.ref;t.push(s.p1.buffer,s.p2.buffer,s.ref.buffer);}}catch(x){o.error=String(x);t=[];}self.postMessage(o,t);};',he=null,Ce=new Map,Kr=1;function vn(r){if(he===null)try{if(typeof Worker=="undefined"||typeof OffscreenCanvas=="undefined")throw new Error("no worker");he=new Worker(URL.createObjectURL(new Blob([Yr],{type:"text/javascript"}))),he.onmessage=function(n){var e=Ce.get(n.data.id);e&&(Ce.delete(n.data.id),n.data.error?e.reject(new Error(n.data.error)):e.resolve(n.data))},he.onerror=function(n){n&&n.preventDefault&&n.preventDefault(),he=!1,Ce.forEach(function(e){e.reject(new Error("worker error"))}),Ce.clear()}}catch(n){he=!1}return he?new Promise(function(n,e){var t=Kr++;Ce.set(t,{resolve:n,reject:e}),r.id=t,he.postMessage(r)}):Promise.reject(new Error("no worker"))}function jr(r){var n=new DOMParser().parseFromString(r,"image/svg+xml"),e=n.querySelector("svg");if(!e)return null;var t=parseFloat(e.getAttribute("width")||512),o=parseFloat(e.getAttribute("height")||512),i=e.getAttribute("viewBox");if(i){var a=i.split(/[\s,]+/);t=+a[2],o=+a[3]}var s=[];return n.querySelectorAll("path,rect,circle").forEach(function(d){var c=function(u){return+d.getAttribute(u)||0};if(d.tagName==="path"){var l=d.getAttribute("d");l&&s.push({t:"path",d:l})}else d.tagName==="rect"?s.push({t:"rect",x:c("x"),y:c("y"),w:c("width"),h:c("height")}):d.tagName==="circle"&&s.push({t:"circle",cx:c("cx"),cy:c("cy"),r:c("r")})}),{w:t,h:o,shapes:s}}function $r(r,n){try{var e=document.createElement("canvas");return e.width=e.height=512,un(e.getContext("2d"),r,n)}catch(t){return console.error(t),new Float32Array(0)}}function mt(r,n){var e=n+"|"+r,t=Se.get(e);if(t)return t;var o=null;try{o=jr(r)}catch(a){console.error(a)}if(!o)return Promise.resolve(new Float32Array(0));var i=vn({geo:o,count:n}).then(function(a){return a.pts.length&&ln.set(a.pts,{init:a.init,tgt:a.tgt}),a.pts},function(){return $r(o,n)}).then(function(a){return!a.length&&Se.get(e)===i&&Se.delete(e),a});return Se.size>=4&&Se.delete(Se.keys().next().value),Se.set(e,i),i}function fn(r){var n=Math.ceil(Math.sqrt(r)),e=n+"|"+r,t=vt.get(e);return t||(t={data:null},t.promise=vn({W:n,count:r}).then(function(o){return{p1:o.p1,p2:o.p2,ref:o.ref}},function(){return ft(n,r)}).then(function(o){return t.data=o,o}),vt.set(e,t)),t.promise}function Zr(r,n){var e=vt.get(r+"|"+n);return e&&e.data?e.data:ft(r,n)}function Jr(r){return ln.get(r)||dn(r)}var mn=[];function pn(){for(var r=mn,n=null;r.length&&!n;){var e=r.pop();e.renderer.getContext().isContextLost()?xn(e):n=e}return n||(n={renderer:new THREE.WebGLRenderer({antialias:!1,alpha:!0,powerPreference:"high-performance"}),mat:null,dustMat:null}),n}function gn(r,n,e){var t=r.renderer;t.setDrawingBufferSize(n,e,2),t.setClearColor(0,1),t.toneMapping=THREE.ACESFilmicToneMapping,t.toneMappingExposure=1.4,t.domElement.style.width="100%",t.domElement.style.height="100%"}function hn(r){var n=r.renderer;n.domElement.parentNode&&n.domElement.parentNode.removeChild(n.domElement),n.renderLists.dispose();var e=mn;if(e.length>=1){xn(r);return}n.setSize(1,1,!1),e.push(r)}function xn(r){r.sim&&r.sim.dispose(),r.mat&&r.mat.dispose(),r.dustMat&&(r.dustMat.map&&r.dustMat.map.dispose(),r.dustMat.dispose()),r.renderer.dispose(),r.renderer.forceContextLoss()}var Qr=.03,eo=.95,to=.005,no="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",ro=["precision highp float; precision highp sampler2D;","uniform sampler2D tPos, tVel, tTgt, tP1, tP2;","uniform float time, gravity, wind, friction;","uniform float mouseOn, radius, mouseVelLen; uniform vec3 mousePos; uniform vec2 mouseVel;","varying vec2 vUv;","void main(){","  vec3 p = texture2D(tPos, vUv).xyz; vec3 v = texture2D(tVel, vUv).xyz;","  vec4 T = texture2D(tTgt, vUv); vec4 a = texture2D(tP1, vUv); vec4 b = texture2D(tP2, vUv);","  v.x += sin(time*0.4 + a.x)*0.008 + sin(time*1.1 + a.z)*0.003;","  v.y += cos(time*0.35 + a.y)*0.008 + sin(time*0.9 + a.w)*0.004;","  v.z += sin(time*0.25 + b.x)*0.004;","  v.y -= gravity*0.06;","  v.x += sin(time*0.25 + p.y*0.008)*wind*0.6;","  v.z += cos(time*0.3 + p.x*0.008)*wind*0.3;","  if (mouseOn > 0.5) {","    vec3 m = p - mousePos; float dsq = dot(m, m);","    if (dsq < radius*radius && dsq > 0.25) {","      float md = sqrt(dsq), norm = md/radius, ps = b.y, sens = 0.6 + ps*0.8;","      float pf = pow(max(1.0 - norm, 0.0), 1.5 + ps), sp = 1.0 + min(mouseVelLen*0.12, 1.0), f = pf*sens*1.2*sp, inv = 1.0/md;","      v.x += m.x*inv*f; v.y += m.y*inv*f; v.z += m.z*inv*f*0.2;","      float mp = 0.02 + ps*0.06;","      v.x += mouseVel.x*pf*mp; v.y += mouseVel.y*pf*mp;","      float scc = pf*0.15;","      v.x += (ps - 0.5)*scc; v.y += (b.z - 0.5)*scc;","    }","  }","  vec3 d = vec3(T.x, T.y + 40.0, T.z) - p; float dist2 = length(d);","  float rb = 0.003 + b.z*0.003, db = 1.0 + min(dist2*0.002, 0.5);","  v += d*(rb*db);","  v *= friction*(0.92 + b.w*0.06);","  gl_FragColor = vec4(v, 1.0);","}"].join(`
`),oo=["precision highp float; precision highp sampler2D;","uniform sampler2D tPos, tVel; varying vec2 vUv;","void main(){ gl_FragColor = vec4(texture2D(tPos, vUv).xyz + texture2D(tVel, vUv).xyz, 1.0); }"].join(`
`),io=["precision highp float; precision highp sampler2D;","uniform sampler2D tSrc; varying vec2 vUv;","void main(){ gl_FragColor = texture2D(tSrc, vUv); }"].join(`
`),ao=["precision highp sampler2D;","attribute float size; attribute vec2 ref;","uniform sampler2D tPos, tVel, tTgt; uniform float uTime;","varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;","void main() {","  vec3 pos = texture2D(tPos, ref).xyz; vec3 vel = texture2D(tVel, ref).xyz; vec4 T = texture2D(tTgt, ref);","  float d2 = length(pos - T.xyz);","  vColor = color; vAlpha = 0.15 + 0.55*(1.0 - min(d2*0.005, 1.0)) + sin(uTime*1.5 + T.w)*0.05;","  vec4 mvPos = modelViewMatrix * vec4(pos,1.0);","  vDist = -mvPos.z;","  vec3 velW = mat3(modelViewMatrix) * vel;","  float spd = length(velW); vSpeed = min(spd*0.6,1.0);","  float baseSize = size*(400.0/-mvPos.z);","  gl_PointSize = baseSize*(1.0+vSpeed*2.5);","  vStretchDir = spd > 0.001 ? normalize(velW.xy) : vec2(0,1);","  gl_Position = projectionMatrix * mvPos;","}"].join(`
`),so=["varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;","void main() {","  vec2 c = gl_PointCoord-vec2(0.5);","  float along = dot(c,vStretchDir), perp = length(c-along*vStretchDir);","  float dist = length(vec2(along, perp*(1.0+vSpeed*2.5)));","  if(dist>0.5) discard;","  float glow = exp(-dist*4.0)*0.8, core = smoothstep(0.5,0.0,dist);","  float heat = 1.0+vSpeed*0.6;","  vec3 col = mix(vColor, vColor*1.4*heat, glow+vSpeed*0.3);","  col = mix(vec3(0.02,0.015,0.01), col, exp(-vDist*0.001));","  gl_FragColor = vec4(col, vAlpha*(core+glow*0.5)*mix(1.0,0.7,vSpeed*smoothstep(0.0,0.5,dist)));","}"].join(`
`);function Be(r,n){var e=new THREE.DataTexture(r,n,n,THREE.RGBAFormat,THREE.FloatType);return e.minFilter=e.magFilter=THREE.NearestFilter,e.needsUpdate=!0,e}function bn(r,n){if(r.sim!==void 0)return r.sim;var e=r.renderer;if(!e.capabilities.isWebGL2||!e.extensions.get("EXT_color_buffer_float"))return r.sim=null,null;var t=Math.ceil(Math.sqrt(n)),o=t*t,i=function(){return new THREE.WebGLRenderTarget(t,t,{type:THREE.FloatType,format:THREE.RGBAFormat,minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,depthBuffer:!1,stencilBuffer:!1})},a=[i(),i()],s=[i(),i()],d=0,c=Zr(t,n),l=c.p1,u=c.p2,g=c.ref,f=Be(l,t),p=Be(u,t),v=new Float32Array(o*4),h=Be(v,t),P=new Float32Array(o*4),R=Be(P,t),D=new THREE.Scene,N=new THREE.Camera,y=new THREE.Mesh(new THREE.PlaneGeometry(2,2),null);y.frustumCulled=!1,D.add(y);var V=function(b,m){return new THREE.ShaderMaterial({vertexShader:no,fragmentShader:b,uniforms:m,depthTest:!1,depthWrite:!1,blending:THREE.NoBlending,toneMapped:!1})},w=V(ro,{tPos:{value:null},tVel:{value:null},tTgt:{value:h},tP1:{value:f},tP2:{value:p},time:{value:0},gravity:{value:Qr},wind:{value:to},friction:{value:eo},mouseOn:{value:0},radius:{value:120},mouseVelLen:{value:0},mousePos:{value:new THREE.Vector3},mouseVel:{value:new THREE.Vector2}}),q=V(oo,{tPos:{value:null},tVel:{value:null}}),z=V(io,{tSrc:{value:null}}),H=new THREE.ShaderMaterial({vertexShader:ao,fragmentShader:so,uniforms:{tPos:{value:null},tVel:{value:null},tTgt:{value:h},uTime:{value:0}},transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0});function X(b,m){y.material=b,e.setRenderTarget(m),e.render(D,N)}function A(){H.uniforms.tPos.value=a[d].texture,H.uniforms.tVel.value=s[d].texture}var S={material:H,refAttribute:function(){return new THREE.BufferAttribute(g,2)},setPoints:function(b,m){var U=Jr(b);P.fill(0),v.fill(0),P.set(U.init.subarray(0,m*4)),v.set(U.tgt.subarray(0,m*4)),R.needsUpdate=!0,h.needsUpdate=!0;var I=e.getRenderTarget();d=0,z.uniforms.tSrc.value=R,X(z,a[0]),e.setRenderTarget(s[0]),e.clear(!0,!1,!1),e.setRenderTarget(I),A()},step:function(b,m){var U=e.getRenderTarget(),I=w.uniforms;I.time.value=b,m?(I.mouseOn.value=1,I.radius.value=m.radius,I.mousePos.value.copy(m.pos),I.mouseVel.value.set(m.vel.x,m.vel.y),I.mouseVelLen.value=m.vel.length()):I.mouseOn.value=0;var B=1-d;I.tPos.value=a[d].texture,I.tVel.value=s[d].texture,X(w,s[B]),q.uniforms.tPos.value=a[d].texture,q.uniforms.tVel.value=s[B].texture,X(q,a[B]),d=B,e.setRenderTarget(U),H.uniforms.uTime.value=b,A()},upload:function(){[f,p,h,R].forEach(function(b){e.initTexture(b)})},compile:function(b){var m=y.material;y.material=[z,w,q][b],e.compile(D,N),y.material=m},dispose:function(){a.concat(s).forEach(function(b){b.dispose()}),[f,p,h,R].forEach(function(b){b.dispose()}),[w,q,z,H].forEach(function(b){b.dispose()}),y.geometry.dispose()}};return r.sim=S,S}var pt=8e4,fe=pt,co=.03,lo=.95,Pn=.005,uo=Math.PI*2/6,Ve=120,Tn='<svg width="1900" height="960" viewBox="0 0 1900 960" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M960 0C960 780 1120 940 1900 940V960H0V940C780 940 940 780 940 0H960Z" fill="white"/></svg>',vo=`attribute float size; attribute float alpha; attribute vec3 velocity;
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
}`;function se(){return new Promise(function(r){requestAnimationFrame(function(){setTimeout(r,0)})})}function yn(r,n){var e=n.isTouch,t=e&&n.control!=="flip"?"spin":n.control,o=t!=="spin",i=new THREE.Scene,a=new THREE.PerspectiveCamera(50,n.aspect,1,5e3);a.position.set(0,0,700);var s=null,d=null,c=null;i.add(new THREE.AmbientLight(2760464,1));var l=new THREE.PointLight(16107370,3,1400);l.position.set(300,350,400),i.add(l);var u=new THREE.PointLight(13931578,2.4,1200);u.position.set(-300,-100,300),i.add(u);var g=new THREE.PointLight(5913114,1.2,900);g.position.set(0,200,-300),i.add(g);var f=new THREE.PointLight(16750916,1.3,600);f.position.set(0,-250,200),i.add(f);var p=0,v=0,h=0,P=0,R=!1,D=0,N=0,y=new THREE.Vector2(9999,9999),V=new THREE.Raycaster,w=new THREE.Vector3(9999,9999,0),q=new THREE.Vector3(9999,9999,0),z=new THREE.Vector3,H=!1,X=0,A=0,S=null,b,m,U,I,B,_,C=0,M=!1,W=0,j=null,E=t==="flip"?"spin":t,F=[new THREE.Color(13684943),new THREE.Color(13355977),new THREE.Color(14013908),new THREE.Color(13027013),new THREE.Color(14342873),new THREE.Color(12632255),new THREE.Color(12105911),new THREE.Color(13487564)];function L(){return H&&(t!=="flip"||E==="interactive")}function Y(){var x=new THREE.BufferGeometry;b=new Float32Array(fe*3),m=new Float32Array(fe*3),U=new Float32Array(fe*3),I=new Float32Array(fe*3),B=new Float32Array(fe),_=new Float32Array(fe),x.setAttribute("position",new THREE.BufferAttribute(b,3)),x.setAttribute("color",new THREE.BufferAttribute(I,3)),x.setAttribute("size",new THREE.BufferAttribute(B,1)),x.setAttribute("alpha",new THREE.BufferAttribute(_,1)),x.setAttribute("velocity",new THREE.BufferAttribute(m,3)),c=bn(s,fe),c&&x.setAttribute("ref",c.refAttribute());var O=c?c.material:s.mat||(s.mat=new THREE.ShaderMaterial({vertexShader:vo,fragmentShader:fo,transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0}));S=new THREE.Points(x,O),c&&(S.frustumCulled=!1),i.add(S)}function Q(x){C=x.length/4;for(var O=0;O<C;O++){var k=O*3,T=O*4,$=x[T],ee=x[T+1],ue=x[T+2],de=x[T+3];b[k]=$,b[k+1]=ee+40,b[k+2]=ue,m[k]=m[k+1]=m[k+2]=0,U[k]=$,U[k+1]=ee,U[k+2]=ue;var ie=F[Math.floor(Math.random()*F.length)],ae=.7+Math.random()*.4;I[k]=ie.r*ae,I[k+1]=ie.g*ae,I[k+2]=ie.b*ae,B[O]=1.8+Math.random()*3.8,_[O]=.3+(de||.7)*.75}c&&c.setPoints(x,C),S.geometry.setDrawRange(0,C),["position","color","size","alpha"].forEach(function(pe){S.geometry.attributes[pe].needsUpdate=!0}),M=!0}function Z(x){return mt(x,Math.min(fe,pt)).then(function(O){O.length&&S&&Q(O)})}function G(x){if(!(!M||!C)){W+=x;var O=L();if(c){c.step(W,O?{pos:w,vel:z,radius:Ve}:null);return}for(var k=0;k<C;k++){var T=k*3,$=k*1.37;if(m[T]+=Math.sin(W*.4+$)*.008+Math.sin(W*1.1+$*2.3)*.003,m[T+1]+=Math.cos(W*.35+$*.7)*.008+Math.sin(W*.9+$*1.5)*.004,m[T+2]+=Math.sin(W*.25+$*1.1)*.004,m[T+1]-=co*.06,m[T]+=Math.sin(W*.25+b[T+1]*.008)*Pn*.6,m[T+2]+=Math.cos(W*.3+b[T]*.008)*Pn*.3,O){var ee=b[T]-w.x,ue=b[T+1]-w.y,de=b[T+2]-w.z,ie=ee*ee+ue*ue+de*de,ae=Ve*Ve;if(ie<ae&&ie>.25){var pe=Math.sqrt(ie),wr=pe/Ve,De=(k*2654435761&65535)/65535,Ar=.6+De*.8,_e=Math.pow(1-wr,1.5+De),Rr=1+Math.min(z.length()*.12,1),Qe=_e*Ar*1.2*Rr,et=1/pe;m[T]+=ee*et*Qe,m[T+1]+=ue*et*Qe,m[T+2]+=de*et*Qe*.2;var Zt=.02+De*.06;m[T]+=z.x*_e*Zt,m[T+1]+=z.y*_e*Zt;var Jt=_e*.15;m[T]+=(De-.5)*Jt,m[T+1]+=((k*48271&65535)/65535-.5)*Jt}}var Cr=U[T],Mr=U[T+1]+40,Fr=U[T+2],tt=Cr-b[T],nt=Mr-b[T+1],rt=Fr-b[T+2],zr=Math.sqrt(tt*tt+nt*nt+rt*rt),Lr=(k*48271&65535)/65535,Ur=.003+Lr*.003,Dr=1+Math.min(zr*.002,.5),ot=Ur*Dr;m[T]+=tt*ot,m[T+1]+=nt*ot,m[T+2]+=rt*ot;var _r=(k*16807&65535)/65535,it=lo*(.92+_r*.06);m[T]*=it,m[T+1]*=it,m[T+2]*=it,b[T]+=m[T],b[T+1]+=m[T+1],b[T+2]+=m[T+2];var kr=Math.sqrt(Math.pow(b[T]-U[T],2)+Math.pow(b[T+1]-U[T+1],2)+Math.pow(b[T+2]-U[T+2],2));_[k]=.15+.55*(1-Math.min(kr*.005,1))+Math.sin(W*1.5+k*.01)*.05}S.geometry.attributes.position.needsUpdate=!0,S.geometry.attributes.alpha.needsUpdate=!0,S.geometry.attributes.velocity.needsUpdate=!0}}var xe=new THREE.Matrix4,le=new THREE.Plane().setFromNormalAndCoplanarPoint(new THREE.Vector3(0,0,1),new THREE.Vector3),be=new THREE.Vector3;function Ut(x,O){if(d){var k=d.domElement.getBoundingClientRect();if(!(k.width===0||k.height===0)&&(y.set((x-k.left)/k.width*2-1,-((O-k.top)/k.height)*2+1),V.setFromCamera(y,a),V.ray.intersectPlane(le,be))){q.copy(w),S&&w.copy(be).applyMatrix4(xe.copy(S.matrixWorld).invert()),z.subVectors(w,q);var T=z.length();T>15&&z.multiplyScalar(15/T)}}}var Dt=n.hitEl?n.hitEl():r;function Le(x,O){var k=Dt.getBoundingClientRect();return x>=k.left&&x<=k.right&&O>=k.top&&O<=k.bottom}function _t(){return!e&&(t==="interactive"||t==="flip"&&E==="interactive")}var Ue=r.querySelector("#logo-coords"),kt=r.querySelector("#logo-drag-label"),It=!1;n.overlay==="hide"&&r.querySelectorAll("#logo-coords, #logo-drag-label").forEach(function(x){x.parentElement.style.display="none"});function Ot(x){It=x;var O=x?"translateY(0)":"translateY(100%)";kt&&(kt.style.transform=O),Ue&&(Ue.style.transform=O)}function Bt(x){if(X=x.clientX,A=x.clientY,!_t()){H=!1,w.set(9999,9999,0);return}if(Le(x.clientX,x.clientY)){H=!0,Ut(x.clientX,x.clientY);var O=Dt.getBoundingClientRect(),k=Math.round(x.clientX-O.left),T=Math.round(x.clientY-O.top);Ue&&(Ue.textContent="X: "+k+"PX    Y: "+T+"PX")}else H=!1,w.set(9999,9999,0);R&&(p+=(x.clientX-D)*.005,h+=(x.clientY-N)*.005,h=Math.max(-Math.PI/2,Math.min(Math.PI/2,h)),D=x.clientX,N=x.clientY)}function Vt(x){_t()&&Le(x.clientX,x.clientY)&&(R=!0,D=x.clientX,N=x.clientY)}function qt(){R=!1,p=0,h=0,v=v%(Math.PI*2),v>Math.PI&&(v-=Math.PI*2),v<-Math.PI&&(v+=Math.PI*2)}var Ht=o&&!e;Ht&&(window.addEventListener("mousemove",Bt),window.addEventListener("mousedown",Vt),window.addEventListener("mouseup",qt));var $e=!1,Ze=null,Gt=0;function Nt(){if($e=!0,clearTimeout(Ze),Ze=setTimeout(function(){$e=!1},150),!(!o||t==="interactive"&&e)){var x=cn();x.known&&(X=x.x,A=x.y),Le(X,A)?(H=!0,Ut(X,A)):(H=!1,w.set(9999,9999,0))}}window.addEventListener("scroll",Nt,{passive:!0});function Sr(){for(var x=4e3,O=new THREE.BufferGeometry,k=new Float32Array(x*3),T=new Float32Array(x*3),$=0;$<x;$++){k[$*3]=(Math.random()-.5)*2200,k[$*3+1]=(Math.random()-.5)*1800,k[$*3+2]=-200-Math.random()*1800;var ee=F[Math.floor(Math.random()*F.length)],ue=.2+Math.random()*.3;T[$*3]=ee.r*ue,T[$*3+1]=ee.g*ue,T[$*3+2]=ee.b*ue}if(O.setAttribute("position",new THREE.BufferAttribute(k,3)),O.setAttribute("color",new THREE.BufferAttribute(T,3)),!s.dustMat){var de=document.createElement("canvas");de.width=de.height=32;var ie=de.getContext("2d"),ae=ie.createRadialGradient(16,16,0,16,16,16);ae.addColorStop(0,"rgba(255,255,255,1)"),ae.addColorStop(.3,"rgba(255,255,255,0.6)"),ae.addColorStop(.7,"rgba(255,255,255,0.15)"),ae.addColorStop(1,"rgba(255,255,255,0)"),ie.fillStyle=ae,ie.fillRect(0,0,32,32),s.dustMat=new THREE.PointsMaterial({size:1.5,map:new THREE.CanvasTexture(de),transparent:!0,opacity:.15,vertexColors:!0,blending:THREE.AdditiveBlending,depthWrite:!1,sizeAttenuation:!0})}var pe=new THREE.Points(O,s.dustMat);return pe.userData={positions:k,count:x},i.add(pe),pe}var me=null,Je=null;function Er(){if(t==="flip"){if(e){E="spin";return}if(Je===null){var x=document.querySelector(".scaling-element-video");Je=x&&getComputedStyle(x).display!=="none"}if(!Je){E="spin";return}var O=window._flipProgress||0;O>.85?E="interactive":O>.7?E="transition":E="spin"}}var Wt=E,Xt=n.startVisible,Yt=!1,Kt=new IntersectionObserver(function(x){Xt=x[0].isIntersecting,n.overlay==="reveal"&&x[0].isIntersecting&&!Yt&&!e&&(Yt=!0,Ot(!0))},{threshold:n.visibleThreshold});Kt.observe(r);var jt=new THREE.Clock;function $t(){if(j=requestAnimationFrame($t),!!Xt){Gt++;var x=Math.min(jt.getDelta(),.05),O=jt.elapsedTime;if(t==="flip"){Er(),Wt==="interactive"&&E!=="interactive"&&(H=!1,w.set(9999,9999,0),R=!1);var k=E==="transition"||E==="interactive";k!==It&&Ot(k),Wt=E,H&&!Le(X,A)&&(H=!1,w.set(9999,9999,0))}if(E==="spin")v+=uo*x,P+=(0-P)*.05;else if(E==="transition")v=v%(Math.PI*2),v>Math.PI&&(v-=Math.PI*2),v<-Math.PI&&(v+=Math.PI*2),v+=(0-v)*.025,P+=(0-P)*.025;else{var T=p-v;T=T%(Math.PI*2),T>Math.PI&&(T-=Math.PI*2),T<-Math.PI&&(T+=Math.PI*2),v+=T*.12,P+=(h-P)*.12}if(S&&(S.rotation.x=P,S.rotation.y=v,S.scale.setScalar(n.scale),S.position.y=n.posY),me){for(var $=me.userData.positions,ee=0;ee<me.userData.count;ee++)$[ee*3+1]+=Math.sin(O*.2+ee)*.05,$[ee*3]+=Math.cos(O*.15+ee*.5)*.03;me.geometry.attributes.position.needsUpdate=!0,me.rotation.y+=1e-4,me.position.x=-v*35*.35,me.position.y=P*28*.35}l.position.x=300+Math.sin(O*.3)*100,l.position.y=350+Math.cos(O*.2)*80,u.intensity=2+Math.sin(O*.5)*.4,f.intensity=.8+Math.sin(O*.4+1)*.3,!(n.touchFrameSkip&&e&&$e&&Gt%4!==0)&&(G(x),d.render(i,a))}}var re=!1;return(async function(){if(await se(),!re&&(s=pn(),d=s.renderer,await se(),!re&&(gn(s,n.width,n.height),r.appendChild(d.domElement),await se(),!re&&(await Promise.all([fn(fe),mt(Tn,Math.min(fe,pt))]),await se(),!re&&(Y(),await se(),!re&&(c&&c.upload(),await se(),!re)))))){for(var O=0;O<3;O++)if(c&&c.compile(O),await se(),re)return;await Z(Tn),await se(),!re&&(d.compile(i,a),await se(),!re&&(me=e&&!n.dustOnTouch?null:Sr(),await se(),!re&&(me&&d.compile(i,a),await se(),!re&&$t())))}})(),function(){re=!0,cancelAnimationFrame(j),Ht&&(window.removeEventListener("mousemove",Bt),window.removeEventListener("mousedown",Vt),window.removeEventListener("mouseup",qt)),window.removeEventListener("scroll",Nt),clearTimeout(Ze),Kt.disconnect(),i.traverse(function(x){x.geometry&&x.geometry.dispose()}),s&&hn(s),S=null}}var mo="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js",po={home:{control:"flip",aspect:16/9,width:1920,height:1080,scale:1,posY:-15,dustOnTouch:!0,overlay:"mode",visibleThreshold:0,startVisible:!0,touchFrameSkip:!0,isTouch:function(){return"ontouchstart"in window||navigator.maxTouchPoints>0}},case:{control:"interactive",aspect:16/9,width:1920,height:1080,scale:1,posY:-15,dustOnTouch:!1,overlay:"reveal",visibleThreshold:.1,startVisible:!0,touchFrameSkip:!0,isTouch:function(){return!window.matchMedia("(hover: hover) and (pointer: fine)").matches}},card:{control:"spin",aspect:1,width:1080,height:1080,scale:.85,posY:5,dustOnTouch:!0,overlay:"hide",visibleThreshold:0,startVisible:!1,touchFrameSkip:!1,isTouch:function(){return!1}}};function gt(r,n){let e=!1,t=null;return sn(mo).then(function(){return new Promise(function(o){requestAnimationFrame(function(){setTimeout(o,0)})})}).then(function(){if(e)return;let o=po[n];t=yn(r,Object.assign({},o,{isTouch:o.isTouch(),hitEl:n==="home"?function(){return r.closest('[data-flip-element="target"]')||r}:null}))}),function(){e=!0,t&&t()}}function Sn(r){let n=r.querySelector("#logo-canvas-container");return n?n.closest('[data-flip-element="target"]')?gt(n,"home"):Ae(n,function(){return gt(n,"case")}):void 0}function En(r){let n=r.querySelector("#axion-card");if(n)return Ae(n,function(){return gt(n,"card")})}function wn(r){let n=document.querySelector("[data-load-wrap]");if(!n)return null;J.stop();let e=n.querySelector("[data-load-bg]"),t=n.querySelector("[data-load-progress]"),o=n.querySelector("[data-load-logo]"),i=Array.from(n.querySelectorAll("[data-load-text]")),a=Array.from(n.querySelectorAll("[data-load-reset]:not([data-load-text])")),s=gsap.timeline({defaults:{ease:"loader",duration:3}}).set(n,{display:"block"}).to(t,{scaleX:1}).to(o,{clipPath:"inset(0% 0% 0% 0%)"},"<").to(n.querySelector(".loader__text-wrap"),{autoAlpha:0,duration:.5}).to(t,{scaleX:0,transformOrigin:"right center",duration:.5},"<").add("hideContent","<").fromTo(n,{clipPath:"polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)"},{clipPath:"polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",duration:.9,ease:ve},"hideContent").set(n,{display:"none"}).call(()=>{sessionStorage.setItem("visited","1")});if(a.length&&s.set(a,{autoAlpha:1},0),i.length>=2){let d=new SplitText(i[0],{type:"lines,chars",mask:"lines",aria:"hidden"}),c=new SplitText(i[1],{type:"lines,chars",mask:"lines",aria:"hidden"});gsap.set([d.chars,c.chars],{autoAlpha:0,yPercent:125}),gsap.set(i,{autoAlpha:1}),s.to(d.chars,{autoAlpha:1,yPercent:0,duration:.6,stagger:{each:.02}},0),s.to(d.chars,{autoAlpha:0,yPercent:-125,duration:.4,stagger:{each:.02}},">+=0.4"),s.to(c.chars,{autoAlpha:1,yPercent:0,duration:.6,stagger:{each:.02}},"<"),s.to(c.chars,{autoAlpha:0,yPercent:-125,duration:.4,stagger:{each:.02}},"hideContent-=0.5")}return s}var ne={duration:.8,ease:"expo.out"},ht=.08,go={dark:{bar:"#000000",text:"#FFFFFF",hoverText:"#000000"},light:{bar:"#E5E5E5",text:"#000000",hoverText:"#000000"}},An={right:{prop:"scaleX",origin:"left center"},left:{prop:"scaleX",origin:"right center"},up:{prop:"scaleY",origin:"center bottom"},down:{prop:"scaleY",origin:"center top"}};function Rn(r,n){var e=(1-n)*100+"%";return r==="left"?"inset(0% 0% 0% "+e+")":r==="up"?"inset("+e+" 0% 0% 0%)":r==="down"?"inset(0% 0% "+e+" 0%)":"inset(0% "+e+" 0% 0%)"}function ho(r,n){var e=document.createElement("div");return e.className="highlight-marker-bar",Object.assign(e.style,{backgroundColor:r,transformOrigin:n}),e}function Cn(r){var n=r.querySelectorAll("[data-highlight-marker-reveal]");if(!n.length)return function(){};var e=[],t=window.matchMedia("(hover: hover) and (pointer: fine)").matches;return n.forEach(function(o){var i=o.getAttribute("data-marker-direction")||"right",a=o.getAttribute("data-marker-theme")||"#000000",s=o.getAttribute("data-marker-scroll-start")||"top 90%",d=a.startsWith("--")&&getComputedStyle(document.body).getPropertyValue(a).trim()||a,c=An[i]||An.right,l=go[o.getAttribute("data-highlight-marker-reveal")]||null;l&&(d=l.bar);var u=o.closest("[data-cursor-label]"),g={timeline:null,scrollTrigger:null,split:null,listeners:[]},f=!1,p=SplitText.create(o,{type:"lines",linesClass:"highlight-marker-line",aria:"none",autoSplit:!0,onSplit:function(v){g.timeline&&g.timeline.kill(),g.scrollTrigger&&g.scrollTrigger.kill(),o.querySelectorAll(".highlight-marker-bar").forEach(function(w){w.remove()}),g.listeners.forEach(function(w){w.el.removeEventListener(w.type,w.fn)}),g.listeners=[],f=!1;var h=v.lines,P=gsap.timeline({paused:!0,onComplete:function(){f=!0}});if(h.forEach(function(w,q){gsap.set(w,{position:"relative",overflow:"hidden"});var z=ho(d,c.origin);gsap.set(z,{[c.prop]:0}),w.appendChild(z),l&&(gsap.set(w,{zIndex:0,color:l.text}),gsap.set(z,{zIndex:-1})),P.to(z,{[c.prop]:1,duration:ne.duration,ease:ne.ease},q*ht);var H=function(){f&&(gsap.to(z,{[c.prop]:0,duration:ne.duration,ease:ne.ease}),l&&gsap.to(w,{color:l.hoverText,duration:ne.duration,ease:ne.ease}))},X=function(){f&&(gsap.to(z,{[c.prop]:1,duration:ne.duration,ease:ne.ease}),l&&gsap.to(w,{color:l.text,duration:ne.duration,ease:ne.ease}))};!l&&t&&(w.addEventListener("mouseenter",H),w.addEventListener("mouseleave",X),g.listeners.push({el:w,type:"mouseenter",fn:H},{el:w,type:"mouseleave",fn:X}))}),g.timeline=P,u){P.kill();var R=o.querySelectorAll(".highlight-marker-bar");gsap.set(h,{clipPath:Rn(i,0)});var D=function(w){gsap.to(R,{[c.prop]:w,duration:ne.duration,ease:ne.ease,stagger:ht,overwrite:!0}),gsap.to(h,{clipPath:Rn(i,w),duration:ne.duration,ease:ne.ease,stagger:ht,overwrite:!0})},N=function(){D(1)},y=function(){D(0)};u.addEventListener("cursorlabel:enter",N),u.addEventListener("cursorlabel:leave",y),g.listeners.push({el:u,type:"cursorlabel:enter",fn:N},{el:u,type:"cursorlabel:leave",fn:y});return}var V=ScrollTrigger.create({trigger:o,start:s,once:!0,onEnter:function(){P.play()}});g.scrollTrigger=V}});g.split=p,e.push(g)}),function(){e.forEach(function(o){o.timeline&&o.timeline.kill(),o.scrollTrigger&&o.scrollTrigger.kill(),o.listeners.forEach(function(i){i.el.removeEventListener(i.type,i.fn)}),o.split&&o.split.revert()})}}function Mn(r){if(!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let n=.4,e=.4,t=5,o=r.querySelector("[data-cursor-marquee-status]");if(!o)return;let i=o.querySelectorAll("[data-cursor-marquee-text-target]"),a=r.querySelectorAll("[data-cursor-marquee-text]");if(!a.length)return;let s=gsap.quickTo(o,"x",{duration:e,ease:"power3"}),d=gsap.quickTo(o,"y",{duration:e,ease:"power3"}),c=null,l=u=>{s(u.clientX),d(u.clientY)};return window.addEventListener("pointermove",l,{passive:!0}),a.forEach(u=>{u.addEventListener("mouseenter",()=>{c&&clearTimeout(c);let g=u.getAttribute("data-cursor-marquee-text")||"",f=(g.length||1)/t;i.forEach(p=>{p.textContent=g,p.style.animationPlayState="running",p.style.animationDuration=f+"s"}),o.setAttribute("data-cursor-marquee-status","active")}),u.addEventListener("mouseleave",()=>{o.setAttribute("data-cursor-marquee-status","not-active"),c&&clearTimeout(c),c=setTimeout(()=>{i.forEach(g=>{g.style.animationPlayState="paused"})},n*1e3)})}),o.setAttribute("data-cursor-marquee-status","not-active"),function(){window.removeEventListener("pointermove",l),clearTimeout(c),gsap.killTweensOf(o)}}function Fn(r){let n=[...r.querySelectorAll("video[autoplay]")];if(!n.length)return;let e=i=>{let a=i.play();a&&a.catch&&a.catch(function(){})},t=new IntersectionObserver(i=>{i.forEach(a=>{a.isIntersecting&&(a.target.preload="auto",t.unobserve(a.target))})},{rootMargin:"100% 0px"}),o=new IntersectionObserver(i=>{i.forEach(a=>{let s=a.target;a.isIntersecting?e(s):s.pause()})});return n.forEach(i=>{i.muted=!0,t.observe(i),o.observe(i)}),()=>{t.disconnect(),o.disconnect()}}function zn(r){let n=r.querySelectorAll("[data-flip-element='wrapper']"),e=r.querySelector("[data-flip-element='target']");if(n.length<2||!e)return;let t;function o(){t&&(t.kill(),gsap.set(e,{clearProps:"all"})),t=gsap.timeline({scrollTrigger:{trigger:n[0],start:"center center",endTrigger:n[n.length-1],end:"center center",scrub:.25,onUpdate:function(s){window._flipProgress=s.progress}}}),n.forEach(function(s,d){let c=d+1;if(c<n.length){let l=n[c],u=l.getBoundingClientRect(),g=s.getBoundingClientRect(),f=u.top+window.pageYOffset+l.offsetHeight/2,p=g.top+window.pageYOffset+s.offsetHeight/2,v=f-p;t.add(Flip.fit(e,l,{duration:v,ease:"none"}))}})}o();let i,a=function(){clearTimeout(i),!ct()&&(i=setTimeout(function(){ct()||o()},100))};return window.addEventListener("resize",a),function(){clearTimeout(i),window.removeEventListener("resize",a),t&&t.kill(),window._flipProgress=0}}var xo="150%";function bo(r){let n=[];return r.querySelectorAll("textPath").forEach(function(e){let t=e.textContent;e.textContent="";for(let o of t){if(o===" "){e.append(" ");continue}let i=document.createElementNS("http://www.w3.org/2000/svg","tspan");i.textContent=o,e.append(i),n.push(i)}}),n}var qe=new WeakMap;function Ln(r){let n=r.querySelector('[data-circular-text="wrap"]');if(!n)return function(){};let e=Array.from(n.querySelectorAll('[data-circular-text="svg"] [data-circular-text="line"]'));if(!e.length)return function(){};let t=e.map(function(i){return Array.from(i.querySelectorAll("textPath")).map(function(a){return a.textContent})}),o=e.map(bo);return o.forEach(function(i){gsap.set(i,{fillOpacity:0})}),qe.set(r,{wrap:n,lines:e,lineChars:o}),function(){qe.delete(r),e.forEach(function(i,a){i.querySelectorAll("textPath").forEach(function(s,d){s.textContent=t[a][d]})})}}function Un(r,n){return r.lines.forEach(function(e,t){let o=r.lineChars[t];o.length&&n.fromTo(o,{fillOpacity:0},{fillOpacity:1,stagger:{amount:.7,from:"start"},duration:.7/o.length,ease:"steps(1)"},(parseFloat(e.dataset.at)||0)*.7)}),n}function Dn(r,n){let e=qe.get(r);return e&&n.contains(e.wrap)?Un(e,gsap.timeline()):null}function _n(r){let n=qe.get(r);if(!n||n.wrap.closest('[data-scroll-driven="wrap"]'))return function(){};let e=Un(n,gsap.timeline({scrollTrigger:{trigger:n.wrap,start:"top top",end:"+="+xo,pin:!0,scrub:!0}}));return function(){e.scrollTrigger&&e.scrollTrigger.kill(!0),e.kill()}}var Re="sine.inOut";var He=[{4:[30,480]},{5:[0,500],6:[60,460],7:[20,520]}],kn="http://www.w3.org/2000/svg";function Ge(r){let n=document.querySelector("[data-menu-status]"),e=n?n.getBoundingClientRect().bottom:0;return Math.max(window.innerHeight-r.offsetHeight,e)}function Ne(r,n){let e=document.createElementNS(kn,"svg");e.setAttribute("aria-hidden","true"),e.setAttribute("fill","currentColor"),e.style.cssText="display:block;position:absolute;left:0;top:-100lvh;width:100%;height:calc(100% + 100lvh);overflow:hidden;pointer-events:none";let t=document.createElementNS(kn,"path");e.appendChild(t),r.insertBefore(e,r.firstChild);let o={svg:e,blocks:n,lift:{v:0},liftPx:0},i={w:0,top:0},a=!0;o.mark=function(){a=!0},o.measure=function(){let l=r.getBoundingClientRect(),u=e.getBoundingClientRect();i.w=l.width,i.top=l.top-u.top,a=!0};let s=function(){let l=i.w/1360,u=(170*l).toFixed(2),g=o.lift.v*o.liftPx,f="";o.blocks.forEach(function(p){let v=Math.max(p.y,0),h=p.y+170-v;if(h<=0)return;let P=(p.x+(p.a||0)+(p.b||0))*l;f+="M"+P.toFixed(2)+" "+(i.top+v*l-(p.o?g:0)).toFixed(2)+"h"+u+"v"+(h*l).toFixed(2)+"h-"+u+"Z"}),t.getAttribute("d")!==f&&t.setAttribute("d",f)},d=function(){a&&(a=!1,s())},c=new ResizeObserver(o.measure);return c.observe(r),gsap.ticker.add(d),o.destroy=function(){c.disconnect(),gsap.ticker.remove(d),e.remove()},o}var Xe=[[0,[0,1]],[0,[1,1]],[0,[2,4,4,4]],[0,[3,6,6,6]],[0,[2,4,4,5]],[0,[3,6,6,7]],[1,[0,0]],[1,[1,2]],[1,[2,3,4,4]],[1,[3,5,5,5]],[1,[3,7,7,7]],[1,[3,5,5,6]],[2,[0,0]],[2,[1,2]],[2,[2,3,4,4]],[2,[3,5,5,5]],[2,[3,7,7,7]],[2,[3,5,5,6]],[3,[0,1]],[3,[1,1]],[3,[2,3,4,4]],[3,[3,5,5,5]],[3,[3,7,7,7]],[3,[3,5,5,6]]],Po=1,On={stagger:40},To={1:[130,480],2:[110,500],3:[50,560],4:[90,540],5:[20,600],6:[50,580],7:[0,620]},We={duration:935,ease:"sine.in"},Me={at:.6,duration:170,stagger:40,ease:"expo.out"},yo=100,So=680,xt=new WeakMap;function Bn(r){let n=r.querySelector('[data-scroll-driven="wrap"]'),e=n&&n.querySelector('[data-scroll-driven="stage"]');if(!e||getComputedStyle(n).display==="none")return function(){};let t="rgb(255, 255, 255)";for(let u=n.parentElement;u;u=u.parentElement){let g=getComputedStyle(u).backgroundColor;if(g&&g!=="transparent"&&g!=="rgba(0, 0, 0, 0)"){t=g;break}}let o=document.createElement("div");o.setAttribute("aria-hidden","true"),o.style.cssText="position:absolute;inset:0;pointer-events:none;overflow:hidden";let i=document.createElement("div");i.style.cssText="position:absolute;left:75%;top:50%;border-radius:50%;background:"+t,o.appendChild(i),e.appendChild(o);let a=function(){let u=Math.ceil(Math.hypot(e.clientWidth*.75,e.clientHeight*.5))+2;i.style.width=i.style.height=2*u+"px",i.style.margin=-u+"px 0 0 "+-u+"px"};a(),gsap.set(i,{scale:0});let s=Ne(e,Xe.map(function([,u]){return{x:u[0]*170,y:-170,a:0,b:0,o:u.length===2}})),d=r.querySelector('[data-scroll-driven="image"]'),c=Array.from(n.querySelectorAll('[data-scroll-driven="om"]')).map(function(u){return SplitText.create(u,{type:"lines",mask:"lines",aria:"none"})}),l=c.flatMap(function(u){return u.lines});return gsap.set(l,{yPercent:110}),xt.set(r,{wrap:n,stage:e,fig:s,image:d,reveal:o,disc:i,sizeDisc:a,omLines:l}),function(){xt.delete(r),s.destroy(),o.remove(),c.forEach(function(u){u.revert()})}}function Vn(r){let n=xt.get(r);if(!n)return function(){};let e=n.fig,t=e.mark,o=gsap.context(function(){let i=function(){return n.stage.clientWidth/1360},a=function(){return Ge(n.wrap)},s=function(){return Math.ceil(a()+n.stage.getBoundingClientRect().height)},d=170,c=gsap.timeline({paused:!0,onUpdate:t});He.forEach(function(V,w){let q=w+1;Xe.forEach(function([,z],H){if(z.length<q+2||z[q]===z[q+1])return;let[X,A]=V[z[q+1]];c.fromTo(e.blocks[H],{b:(z[q]-z[1])*170},{b:(z[q+1]-z[1])*170,duration:A,ease:Re,immediateRender:!1},d+X)})});let l=c.duration(),u=gsap.timeline({paused:!0});u.fromTo(n.disc,{scale:0},{scale:1,duration:We.duration,ease:We.ease,immediateRender:!1},0),n.omLines.length&&u.fromTo(n.omLines,{yPercent:110},{yPercent:0,duration:Me.duration,stagger:Me.stagger,ease:Me.ease,immediateRender:!1},Me.at*We.duration);let g=l-d+Me.at*We.duration+yo,f=Dn(r,n.wrap);f&&f.pause();let p=function(){return Math.ceil(a())*(n.image?2:1)},v=function(){return p()+So*i()},h=function(){return v()+s()},P=function(){let V=h()+(Math.max(c.duration(),l+u.duration())-d)*i();return f?Math.max(V,h()+g*i()+1.5*window.innerHeight):V},R=ScrollTrigger.create({trigger:n.wrap,start:function(){return"clamp(top "+a()+"px)"},end:function(){return"+="+P()},pin:!0,onRefresh:function(){e.measure(),e.liftPx=s()}}),D=function(V){return function(){return R.start+V()}},N=function(){return window.innerHeight*Po-a()};[0,1,2,3].forEach(function(V){let w=gsap.timeline({onUpdate:t,scrollTrigger:{trigger:n.wrap,start:function(){return R.start-N()+V*On.stagger*i()},end:function(){return R.start-(3-V)*On.stagger*i()},scrub:!0}});Xe.forEach(function([q,z],H){z[0]===V&&w.fromTo(e.blocks[H],{y:-170},{y:q*170,duration:1,ease:Re,immediateRender:!1},0)})}),n.image&&gsap.fromTo(n.image,{y:0},{y:function(){return Math.ceil(a())},ease:"power1.out",immediateRender:!1,scrollTrigger:{trigger:n.wrap,start:function(){return R.start},end:D(p),scrub:!0,invalidateOnRefresh:!0}});let y=gsap.timeline({onUpdate:t});Xe.forEach(function([,V],w){if(V[0]===V[1])return;let[q,z]=To[V[1]];y.fromTo(e.blocks[w],{a:0},{a:(V[1]-V[0])*170,duration:z,ease:Re,immediateRender:!1},q)}),ScrollTrigger.create({animation:y,trigger:n.wrap,start:D(p),end:D(function(){return p()+y.duration()*i()}),scrub:.8}),gsap.fromTo(e.lift,{v:0},{v:1,ease:"none",immediateRender:!1,onUpdate:t,scrollTrigger:{trigger:n.wrap,start:D(v),end:D(h),scrub:!0}}),ScrollTrigger.create({animation:c,trigger:n.wrap,start:D(function(){return h()-d*i()}),end:D(function(){return h()+(c.duration()-d)*i()}),scrub:.8}),ScrollTrigger.create({animation:u,trigger:n.wrap,start:D(function(){return h()+(l-d)*i()}),end:D(function(){return h()+(l-d+u.duration())*i()}),scrub:!0,onRefresh:n.sizeDisc}),f&&ScrollTrigger.create({animation:f,trigger:n.wrap,start:D(function(){return h()+g*i()}),end:D(function(){return h()+g*i()+1.5*window.innerHeight}),scrub:.8})});return function(){o.revert()}}var oe=1920,ce=1080,bt="#E5E5E5",Pt="#000000",qn="http://www.w3.org/2000/svg";function Hn(r){let n=r.querySelector("[data-house]");if(!n)return;let e=document.createElementNS(qn,"svg");e.setAttribute("viewBox",`0 0 ${oe} ${ce}`),e.setAttribute("preserveAspectRatio","none"),e.setAttribute("aria-hidden","true"),e.style.cssText="display:block;width:100%;height:100%;";let t=(_,C)=>{let M=document.createElementNS(qn,_);return M.setAttribute("fill",C),e.appendChild(M),M},o=t("polygon",bt),i=t("polygon",Pt),a=t("rect",Pt),s=t("rect",bt),d=t("rect",bt),c=t("rect",Pt);[a,s,d,c].forEach(_=>_.setAttribute("shape-rendering","crispEdges")),n.appendChild(e);let l=(_,C,M,W,j)=>{_.setAttribute("x",C),_.setAttribute("y",M),_.setAttribute("width",Math.max(0,W)),_.setAttribute("height",Math.max(0,j))},u={x:oe*(2/3),y:ce*(1/3)},g=.1,f=.9,p={x:u.x,y:u.y},v={x:u.x,y:u.y},h={x:u.x,y:u.y},P=!1,R=()=>gsap.to(h,{x:gsap.utils.random(oe*.327,oe*.807),duration:gsap.utils.random(4,7),ease:"sine.inOut",onComplete:R}),D=()=>gsap.to(h,{y:gsap.utils.random(ce*.193,ce*.673),duration:gsap.utils.random(2,4),ease:"sine.inOut",onComplete:D});R(),D();function N(){let _=gsap.utils.clamp(oe*g,oe*f,p.x),C=oe-_,M=gsap.utils.clamp(ce*g,ce*f,p.y),W=ce-M;o.setAttribute("points",`0,${M} ${_},0 ${oe},${M} ${oe},${ce} 0,${ce}`),i.setAttribute("points",`${oe},${M} ${_},0 ${_},${M}`),l(a,0,M,_,W);let j=_*.25,E=W*(2/3);l(s,_/2-j/2,M+W-E,j,E),l(d,_,M,C,W);let F=C*.5,L=W/3;l(c,_+C/2-F/2,M+W/2-L/2,F,L)}let y=.1,V=.03;function w(){let C=1-Math.pow(1-(P?y:V),gsap.ticker.deltaRatio(60)),M=P?v:h;p.x+=(M.x-p.x)*C,p.y+=(M.y-p.y)*C,N()}let q=(_,C)=>{let M=n.getBoundingClientRect();!M.width||!M.height||(v.x=gsap.utils.clamp(0,oe,(_-M.left)/M.width*oe),v.y=gsap.utils.clamp(0,ce,(C-M.top)/M.height*ce),P=!0)},z=()=>{P=!1},H=(_,C)=>{let M=n.getBoundingClientRect();_>=M.left&&_<=M.right&&C>=M.top&&C<=M.bottom?q(_,C):z()},A=window.matchMedia("(hover: hover) and (pointer: fine)").matches?ge(H):null,S=_=>{let C=_.touches[0];C&&q(C.clientX,C.clientY)},b={passive:!0};n.addEventListener("touchstart",S,b),n.addEventListener("touchmove",S,b),n.addEventListener("touchend",z,b),n.addEventListener("touchcancel",z,b);let m=!1,U=()=>{m||(m=!0,gsap.ticker.add(w))},I=()=>{m&&(m=!1,gsap.ticker.remove(w))},B=ScrollTrigger.create({trigger:n,start:"top bottom",end:"bottom top",onToggle:_=>_.isActive?U():I()});return N(),U(),function(){I(),B.kill(),gsap.killTweensOf(h),A&&A(),n.removeEventListener("touchstart",S,b),n.removeEventListener("touchmove",S,b),n.removeEventListener("touchend",z,b),n.removeEventListener("touchcancel",z,b),e.remove()}}var Eo=4.1343749999999995,wo=[175/255,175/255,175/255],Gn=5e3,Ao=5e3,Ro=[[1,0],[0,1],[-1,0],[0,-1]],Co=[[0,0,0],[.1,1,0],[.2,1,0],[.3,1,1],[.4,0,1],[1,0,1]],Mo=[[0,0,0],[.1,1,0],[.2,1,1],[.3,1,1],[.4,0,1],[1,0,1]];function Fo(r){let n=r;for(let e=0;e<6;e++){let t=1.26*n*(1-n)*(1-n)+1.7399999999999998*n*n*(1-n)+n*n*n-r,o=3*.42*(1-n)*(1-3*n)+3*.58*n*(2-3*n)+3*n*n;if(Math.abs(t)<1e-5||o===0)break;n-=t/o}return 3*n*n*(1-n)+n*n*n}function zo(r,n,e){for(let t=1;t<r.length;t++)if(n<=r[t][0]){let o=r[t-1],i=r[t],a=Fo((n-o[0])/(i[0]-o[0]));e[0]=o[1]+(i[1]-o[1])*a,e[1]=o[2]+(i[2]-o[2])*a;return}e[0]=r[r.length-1][1],e[1]=r[r.length-1][2]}var Nn=(r,n)=>{if(r<0||n<0||r>=20||n>=20)return!1;let e=20/2;return Math.hypot(r+.5-e,n+.5-e)<=e};function Lo(){let r=[];for(let n=0;n<20;n++)for(let e=0;e<20;e++){if(!Nn(e,n))continue;let t=Ro.filter(i=>Nn(e+i[0],n+i[1])),o=t[Math.floor(Math.random()*t.length)];r.push({cx:185+e*31.5+27.5625/2,cy:185+n*31.5+27.5625/2,dx:o[0],dy:o[1],delay:Math.floor(Math.random()*Ao)})}return r}var Uo=`#version 300 es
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
}`;function Tt(r,n,e){let t=r.createProgram();return[[r.VERTEX_SHADER,n],[r.FRAGMENT_SHADER,e]].forEach(([o,i])=>{let a=r.createShader(o);r.shaderSource(a,i),r.compileShader(a),r.attachShader(t,a)}),r.linkProgram(t),t}function Xn(r,n,e){let t=r.createTexture();r.bindTexture(r.TEXTURE_2D,t),r.texImage2D(r.TEXTURE_2D,0,r.RGBA8,n,e,0,r.RGBA,r.UNSIGNED_BYTE,null),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE);let o=r.createFramebuffer();return r.bindFramebuffer(r.FRAMEBUFFER,o),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,t,0),{tex:t,fb:o}}function Io(r){let n=document.createElement("canvas");n.className="pulse-dots__canvas",n.setAttribute("aria-hidden","true"),n.style.cssText="display:block;width:100%;height:100%;";let e=n.getContext("webgl2",{antialias:!1,alpha:!1,premultipliedAlpha:!1});if(!e)return null;r.appendChild(n);let t=Lo(),o=t.length*2,i=new Float32Array(o*3),a=Tt(e,Uo,Do),s=Tt(e,Wn,_o),d=Tt(e,Wn,ko),c={size:e.getUniformLocation(a,"uSize"),weights:e.getUniformLocation(s,"uWeights"),taps:e.getUniformLocation(s,"uTaps"),blurTex:e.getUniformLocation(s,"uTex"),dir:e.getUniformLocation(s,"uDir"),outTex:e.getUniformLocation(d,"uTex"),bg:e.getUniformLocation(d,"uBg")},l=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,l),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW);let u=e.createBuffer(),g=e.createVertexArray();e.bindVertexArray(g);let f=e.getAttribLocation(a,"aCorner");e.bindBuffer(e.ARRAY_BUFFER,l),e.enableVertexAttribArray(f),e.vertexAttribPointer(f,2,e.FLOAT,!1,0,0),f=e.getAttribLocation(a,"aDot"),e.bindBuffer(e.ARRAY_BUFFER,u),e.bufferData(e.ARRAY_BUFFER,i.byteLength,e.DYNAMIC_DRAW),e.enableVertexAttribArray(f),e.vertexAttribPointer(f,3,e.FLOAT,!1,0,0),e.vertexAttribDivisor(f,1);let p=e.createVertexArray();e.bindVertexArray(p),[s,d].forEach(m=>{let U=e.getAttribLocation(m,"aPos");e.bindBuffer(e.ARRAY_BUFFER,l),e.enableVertexAttribArray(U),e.vertexAttribPointer(U,2,e.FLOAT,!1,0,0)}),e.bindVertexArray(null);let v=0,h=0,P=1,R=null,D=null,N=new Float32Array(64),y=1;function V(){let m=Math.min(window.devicePixelRatio||1,2),U=Math.max(1,Math.round(r.clientWidth*m)),I=Math.max(1,Math.round(r.clientHeight*m));if(U===v&&I===h)return;v=U,h=I,n.width=v,n.height=h,P=v/1e3,[R,D].forEach(C=>{C&&(e.deleteTexture(C.tex),e.deleteFramebuffer(C.fb))}),R=Xn(e,v,h),D=Xn(e,v,h);let B=Eo*P;y=Math.min(64,Math.ceil(B*3)+1);let _=0;N=new Float32Array(64);for(let C=0;C<y;C++)N[C]=Math.exp(-(C*C)/(2*B*B)),_+=C===0?N[C]:2*N[C];for(let C=0;C<y;C++)N[C]/=_}let w=[0,0];function q(m){V();let U=0;for(let I of t)for(let B of[Co,Mo]){let _=(m+I.delay)%Gn/Gn;zo(B,_,w),i[U++]=(I.cx+I.dx*w[1]*31.5)*P,i[U++]=(I.cy+I.dy*w[1]*31.5)*P,i[U++]=27.5625/2*w[0]*P}e.viewport(0,0,v,h),e.bindFramebuffer(e.FRAMEBUFFER,R.fb),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.useProgram(a),e.uniform2f(c.size,v,h),e.bindVertexArray(g),e.bindBuffer(e.ARRAY_BUFFER,u),e.bufferSubData(e.ARRAY_BUFFER,0,i),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,o),e.disable(e.BLEND),e.useProgram(s),e.bindVertexArray(p),e.uniform1fv(c.weights,N),e.uniform1i(c.taps,y),e.activeTexture(e.TEXTURE0),e.uniform1i(c.blurTex,0),e.bindFramebuffer(e.FRAMEBUFFER,D.fb),e.bindTexture(e.TEXTURE_2D,R.tex),e.uniform2f(c.dir,1/v,0),e.drawArrays(e.TRIANGLE_STRIP,0,4),e.bindFramebuffer(e.FRAMEBUFFER,R.fb),e.bindTexture(e.TEXTURE_2D,D.tex),e.uniform2f(c.dir,0,1/h),e.drawArrays(e.TRIANGLE_STRIP,0,4),e.bindFramebuffer(e.FRAMEBUFFER,null),e.useProgram(d),e.bindTexture(e.TEXTURE_2D,R.tex),e.uniform1i(c.outTex,0),e.uniform3fv(c.bg,wo),e.drawArrays(e.TRIANGLE_STRIP,0,4)}let z=window.matchMedia("(prefers-reduced-motion: reduce)").matches,H=0,X=!1,A=performance.now();function S(m){H=requestAnimationFrame(S),q(m-A)}let b=new IntersectionObserver(m=>{X=m[0].isIntersecting,cancelAnimationFrame(H),X&&!z?H=requestAnimationFrame(S):X&&q(0)},{threshold:0});return b.observe(r),q(0),()=>{b.disconnect(),cancelAnimationFrame(H);let m=e.getExtension("WEBGL_lose_context");m&&m.loseContext(),n.remove()}}function Yn(r){let n=r.querySelectorAll("[data-pulse-dots]");if(!n.length)return;let e=[];return n.forEach(t=>{let o=Io(t);o&&e.push(o)}),()=>e.forEach(t=>t())}var Ye=`#version 300 es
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
}`;var yt=60,Bo=1.5,Vo=1,rr=150,St=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);function or(r){let n=r.querySelector("[data-dots-fx]");if(!n||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let e=document.createElement("canvas");e.setAttribute("aria-hidden","true"),Object.assign(e.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block"}),getComputedStyle(n).position==="static"&&(n.style.position="relative"),n.appendChild(e);let t=e.getContext("webgl2",{antialias:!1,alpha:!1,premultipliedAlpha:!1});if(!t){e.remove();return}let o=!!t.getExtension("EXT_color_buffer_float"),i=t.getExtension("KHR_parallel_shader_compile");function a(E,F){let L=t.createShader(E);return t.shaderSource(L,F),t.compileShader(L),L}let s=[];function d(E,F=Kn){let L=t.createProgram(),Y=a(t.VERTEX_SHADER,F),Q=a(t.FRAGMENT_SHADER,E);t.attachShader(L,Y),t.attachShader(L,Q),t.bindAttribLocation(L,0,"aVertexPosition"),t.bindAttribLocation(L,1,"aTextureCoord"),t.linkProgram(L);let Z={p:L,v:Y,f:Q,loc:{}};return s.push(Z),Z}function c(E){let{p:F,v:L,f:Y}=E;t.getProgramParameter(F,t.LINK_STATUS)||console.error("[dots-fx]",t.getProgramInfoLog(F),t.getShaderInfoLog(L),t.getShaderInfoLog(Y));let Q=t.getProgramParameter(F,t.ACTIVE_UNIFORMS);for(let Z=0;Z<Q;Z++){let G=t.getActiveUniform(F,Z);E.loc[G.name]=t.getUniformLocation(F,G.name)}t.deleteShader(L),t.deleteShader(Y)}let l={bg:d(jn,Ye),shapes:$n.map(E=>d(E,Zn)),trailSim:d(Qn,Ye),trail:d(Jn),blur:er.map(E=>d(E)),bloom:tr.map(E=>d(E)),gmap:d(nr,Ye)},u=t.createVertexArray();t.bindVertexArray(u);let g=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,g),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,3,t.FLOAT,!1,0,0);let f=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,f),t.bufferData(t.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),t.STATIC_DRAW),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,2,t.FLOAT,!1,0,0);let p=[];function v(E,F,L=!1){let Y=t.createTexture();t.bindTexture(t.TEXTURE_2D,Y),L&&o?t.texImage2D(t.TEXTURE_2D,0,t.RGBA16F,E,F,0,t.RGBA,t.HALF_FLOAT,null):t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,E,F,0,t.RGBA,t.UNSIGNED_BYTE,null),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE);let Q=t.createFramebuffer();t.bindFramebuffer(t.FRAMEBUFFER,Q),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Y,0),t.clearColor(0,0,0,1),t.clear(t.COLOR_BUFFER_BIT);let Z={tex:Y,fb:Q,w:E,h:F};return p.push(Z),Z}function h(){p.forEach(E=>{t.deleteTexture(E.tex),t.deleteFramebuffer(E.fb)}),p.length=0}function P(E,F,L,Y){t.useProgram(E.p);let Q=F?F.w:e.width,Z=F?F.h:e.height;t.bindFramebuffer(t.FRAMEBUFFER,F?F.fb:null),t.viewport(0,0,Q,Z);let G=E.loc;G.uMVMatrix&&t.uniformMatrix4fv(G.uMVMatrix,!1,St),G.uPMatrix&&t.uniformMatrix4fv(G.uPMatrix,!1,St),G.uTextureMatrix&&t.uniformMatrix4fv(G.uTextureMatrix,!1,St),G.uResolution&&t.uniform2f(G.uResolution,Q,Z),G.uArtboardResolution&&t.uniform2f(G.uArtboardResolution,1920,1920),G.uAspectRatio&&t.uniform1f(G.uAspectRatio,1),G.uMousePos&&t.uniform2f(G.uMousePos,R.x,R.y),G.uIsMask&&t.uniform1i(G.uIsMask,0),G.uParentTrackMouse&&t.uniform1f(G.uParentTrackMouse,0);let xe=0;Object.keys(L).forEach(le=>{G[le]&&(t.activeTexture(t.TEXTURE0+xe),t.bindTexture(t.TEXTURE_2D,L[le].tex),t.uniform1i(G[le],xe),xe++)}),Object.keys(Y||{}).forEach(le=>{if(!G[le])return;let be=Y[le];Array.isArray(be)?t.uniform2f(G[le],be[0],be[1]):t.uniform1f(G[le],be)}),t.drawArrays(t.TRIANGLE_STRIP,0,4)}let R={x:.5,y:.5},D={x:.5,y:.5},N=0,y=null,V=0;function w(){h();let E=Math.min(Bo,window.devicePixelRatio||1),F=Math.max(1,Math.round(n.clientWidth*E)),L=Math.max(1,Math.round(n.clientHeight*E));e.width=F,e.height=L;let Y=G=>[Math.max(1,Math.round(F*G)),Math.max(1,Math.round(L*G))];y={a:v(F,L),b:v(F,L),pp:[v(...Y(.5),!0),v(...Y(.5),!0)],trail:v(F,L),blur1:v(...Y(1)),blur2:v(...Y(1)),blur3:v(...Y(1)),blur4:v(...Y(1)),bth:v(...Y(1)),bd1:v(...Y(1)),bd2:v(...Y(1)),bs1:v(...Y(1)),bs2:v(...Y(1)),bloom:v(F,L)},P(l.bg,y.a,{});let Q=y.a,Z=y.b;l.shapes.forEach(G=>{P(G,Z,{uBgTexture:Q});let xe=Q;Q=Z,Z=xe}),y.base=Q,V=0}function q(){if(!y)return;let E=y.pp[V],F=y.pp[1-V];P(l.trailSim,F,{uPingPongTexture:E},{uTime:N,uPreviousMousePos:[D.x,D.y]}),V=1-V,P(l.trail,y.trail,{uTexture:y.base,uPingPongTexture:F}),P(l.blur[0],y.blur1,{uTexture:y.trail}),P(l.blur[1],y.blur2,{uTexture:y.blur1}),P(l.blur[2],y.blur3,{uTexture:y.blur2}),P(l.blur[3],y.blur4,{uTexture:y.blur3});let L=y.blur4;P(l.bloom[0],y.bth,{uTexture:L}),P(l.bloom[1],y.bd1,{uTexture:y.bth}),P(l.bloom[2],y.bd2,{uTexture:y.bd1,uBgTexture:L}),P(l.bloom[3],y.bs1,{uTexture:y.bd2}),P(l.bloom[4],y.bs2,{uTexture:y.bs1,uBgTexture:L}),P(l.bloom[5],y.bloom,{uTexture:y.bs2,uBgTexture:L}),P(l.gmap,null,{uTexture:y.bloom},{uTime:0}),D.x=R.x,D.y=R.y}let z=rr,X=ge((E,F)=>{let L=e.getBoundingClientRect();!L.width||!L.height||(R.x=(E-L.left)/L.width,R.y=1-(F-L.top)/L.height,z=0,U())}),A=null,S=0,b=!1;function m(E){if(!b||z>=rr){A=null;return}if(A=requestAnimationFrame(m),E-S<1e3/yt-1)return;let F=S?Math.min(E-S,100):1e3/yt;S=E,N+=Vo*(F/(1e3/yt)),q(),z++}function U(){C&&b&&!A&&(D.x=R.x,D.y=R.y,S=0,A=requestAnimationFrame(m))}let I=new IntersectionObserver(([E])=>{b=E.isIntersecting,b?U():A&&(cancelAnimationFrame(A),A=null)});I.observe(n);let B=null,_=new ResizeObserver(()=>{clearTimeout(B),B=setTimeout(()=>{C&&(w(),q())},60)});_.observe(n);let C=!1,M=null;function W(){M=null,s.forEach(c),C=!0,w(),q()}function j(){s.every(E=>t.getProgramParameter(E.p,i.COMPLETION_STATUS_KHR))?W():M=requestAnimationFrame(j)}return i?M=requestAnimationFrame(j):W(),function(){M&&cancelAnimationFrame(M),A&&cancelAnimationFrame(A),A=null,clearTimeout(B),I.disconnect(),_.disconnect(),X(),h(),s.forEach(L=>t.deleteProgram(L.p)),t.deleteBuffer(g),t.deleteBuffer(f),t.deleteVertexArray(u);let F=t.getExtension("WEBGL_lose_context");F&&F.loseContext(),e.remove()}}var qo="#BBC0C8",Ho="#FFFFFF";var Et='"Suisseintl Book", Arial, sans-serif';var ir=[{r:650,start:-47.2},{r:625,start:-2.2},{r:600,start:147.8},{r:575,start:-32.2},{r:550,start:27.8}],Go=3,No=1.325,ze=5,Wo=.4,ar=20,Xo=2;function sr(r){let n=r.querySelectorAll("[data-text-rings]");if(!n.length)return;let e=[],t=gsap.parseEase("power1.inOut"),o=i=>{let a=(i%ze+ze)%ze/ze;return a<.4?1-t(a/.4):a<.6?0:t((a-.6)/.4)};return n.forEach(i=>{let a=(i.getAttribute("data-text")||"").trim();if(!a)return;let s=Array.from(Array(Go).fill(a).join(" ").toUpperCase()),d=window.matchMedia("(prefers-reduced-motion: reduce)").matches,c=document.createElement("canvas");c.setAttribute("aria-hidden","true"),Object.assign(c.style,{display:"block",width:"100%",height:"100%"}),i.appendChild(c);let l=c.getContext("2d"),u=[],g=0,f=new Map,p=2;function v(){l.font=`24px ${Et}`,u=s.map(S=>l.measureText(S).width),g=(3363-u.reduce((S,b)=>S+b,0))/(s.length-1)}let h=null;function P(){f=new Map,l.font=`24px ${Et}`;let A=24,S=24*.35,b=[...new Set(s)].filter(B=>B!==" ").map(B=>({ch:B,w:l.measureText(B).width})),m=Math.ceil((A+S+p*2)*R),U=0;b.forEach(B=>{B.sx=U,B.sw=Math.ceil((B.w+p*2)*R),U+=B.sw+2}),h=document.createElement("canvas"),h.width=Math.max(1,U),h.height=Math.max(1,m);let I=h.getContext("2d");I.font=`${24*R}px ${Et}`,I.fillStyle=Ho,I.textBaseline="alphabetic",b.forEach(B=>{I.fillText(B.ch,B.sx+p*R,(p+A)*R),f.set(B.ch,{sx:B.sx,sw:B.sw,x:-B.w/2-p,y:-A-p,w:B.sw/R,h:m/R})})}let R=1;function D(){let A=Math.min(Xo,window.devicePixelRatio||1),S=i.clientWidth;c.width=Math.max(1,Math.round(S*A)),c.height=Math.max(1,Math.round(i.clientHeight*A)),R=c.width/1920}let N=0;function y(){l.setTransform(1,0,0,1,0,0),l.fillStyle=qo,l.fillRect(0,0,c.width,c.height);let A=d?0:t(N%ar/ar)*Math.PI*2;ir.forEach((S,b)=>{let m=ir.length-1-b,U=d?0:o(N-ze+m*Wo),I=g+U*No*24,B=2*Math.PI*S.r,_=S.start*Math.PI/180+A,C=0;for(let M=0;M<s.length;M++){let W=u[M];if(C+W>B)break;let j=f.get(s[M]);if(j){let E=_+(C+W/2)/S.r,F=Math.cos(E),L=Math.sin(E);l.setTransform(-L*R,F*R,-F*R,-L*R,(960+S.r*F)*R,(960+S.r*L)*R),l.drawImage(h,j.sx,0,j.sw,h.height,j.x,j.y,j.w,j.h)}C+=W+I}})}let V=(A,S)=>{N+=S/1e3,y()},w=!1,q=()=>{!w&&!d&&(w=!0,gsap.ticker.add(V))},z=()=>{w&&(w=!1,gsap.ticker.remove(V))},H=new ResizeObserver(()=>{D(),P(),y()});H.observe(i),D(),v(),P(),y(),document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>{v(),P(),y()});let X=ScrollTrigger.create({trigger:i,start:"top bottom",end:"bottom top",onToggle:A=>A.isActive?q():z()});X.isActive&&q(),e.push(()=>{z(),X.kill(),H.disconnect(),c.remove()})}),()=>e.forEach(i=>i())}var Ee={radius:4,ease:.12,followEase:.2,ragged:.6,maxSide:.85},cr=r=>{let n=Math.sin(r*127.1+311.7)*43758.5453;return n-Math.floor(n)},Yo=r=>{let n=Math.floor(r),e=r-n,t=e*e*(3-2*e);return cr(n)*(1-t)+cr(n+1)*t};function lr(r){let n=r.querySelector("[data-type-field]");if(!n||!window.matchMedia("(min-width: 992px) and (hover: hover) and (pointer: fine)").matches)return;let e=n.getAttribute("data-text");if(!e||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let t=n.parentElement,o=[],i=Array.from(e),a=[0];i.forEach((A,S)=>{A.trim()&&a.push(S+1)});let s=a.length-1,d=A=>i.slice(0,a[A]).join(""),c=0,l=18,u=0,g=0,f=0,p=-1e5,v=-1e5,h=!1,P=!1;function R(){n.textContent="";let A=getComputedStyle(n);c=parseFloat(A.paddingTop),l=parseFloat(A.lineHeight),u=n.offsetHeight;let S=Math.max(1,Math.floor((u-c-parseFloat(A.paddingBottom))/l)),b=document.createDocumentFragment(),m=[];for(let U=0;U<S;U++){let I=document.createElement("div");I.className="type-field__row",b.appendChild(I),m.push({el:I,cur:o[U]?o[U].cur:0,drawn:0})}n.appendChild(b),n.setAttribute("aria-hidden","true"),o=m}function D(A){let S=Math.max(0,Math.min(s,Math.round(A.cur)));S!==A.drawn&&(A.el.textContent=d(S),A.drawn=S)}function N(A,S){if(!o.length)return;let b=Math.min(S,50)/16.667,m=M=>1-Math.pow(1-M,b),U=J.scroll,I=Math.min(Math.max(g-U,0),f-U-u);v+=(p-I-c-v)*m(Ee.followEase);let B=Math.floor(v/l),_=U*.004,C=h&&p>=g-U&&p<=f-U;for(let M=0;M<o.length;M++){let W=o[M],j=Math.abs(M-B),E=0;if(C){if(j===0)E=s;else if(j<=Ee.radius){let F=1-j/(Ee.radius+1);E=1+Math.min(Ee.maxSide,F*(1-Ee.ragged/2+Ee.ragged*Yo(M*1.3+_)))*(s-1)}}W.cur+=(E-W.cur)*m(Ee.ease),D(W)}}function y(){P||(gsap.ticker.add(N),P=!0)}function V(){P&&(gsap.ticker.remove(N),P=!1)}let w=ge((A,S)=>{v<-1e4&&(v=S),p=S,h=!0}),q=()=>{h=!1};document.documentElement.addEventListener("mouseleave",q),R();let z=ScrollTrigger.create({trigger:t,start:"top bottom",end:"bottom top",onRefresh(A){g=A.start+window.innerHeight,f=A.end},onToggle(A){A.isActive?y():V()}});z.isActive&&y();let H,X=()=>{clearTimeout(H),H=setTimeout(()=>{Math.floor((n.offsetHeight-c-parseFloat(getComputedStyle(n).paddingBottom))/l)!==o.length&&(R(),ScrollTrigger.refresh())},150)};return window.addEventListener("resize",X),function(){V(),clearTimeout(H),w(),document.documentElement.removeEventListener("mouseleave",q),window.removeEventListener("resize",X),z.kill(),n.textContent="",n.removeAttribute("aria-hidden")}}var ur={duration:.5,ease:"power3"};function dr(r){let n=r.querySelectorAll("[data-cursor-label]");if(!n.length||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let e=[];if(n.forEach(t=>{let o=t.querySelector("[data-cursor-label-item]");if(!o)return;let i=gsap.quickTo(o,"x",ur),a=gsap.quickTo(o,"y",ur),s=0,d=0,c=!1,l=new ResizeObserver(()=>{s=o.offsetWidth,d=o.offsetHeight});l.observe(o),s=o.offsetWidth,d=o.offsetHeight;let g=ge((p,v)=>{let h=t.getBoundingClientRect();if(!(p>=h.left&&p<=h.right&&v>=h.top&&v<=h.bottom)){c&&(c=!1,t.dispatchEvent(new CustomEvent("cursorlabel:leave")));return}let R=gsap.utils.clamp(0,Math.max(0,h.width-s),p-h.left-s/2),D=gsap.utils.clamp(0,Math.max(0,h.height-d),v-h.top-d/2);if(!c){c=!0,i(R,R),a(D,D),t.dispatchEvent(new CustomEvent("cursorlabel:enter"));return}i(R),a(D)}),f=()=>{c&&(c=!1,t.dispatchEvent(new CustomEvent("cursorlabel:leave")))};document.documentElement.addEventListener("mouseleave",f),e.push(()=>{g(),document.documentElement.removeEventListener("mouseleave",f),l.disconnect(),gsap.killTweensOf(o),gsap.set(o,{clearProps:"transform"})})}),!!e.length)return()=>e.forEach(t=>t())}var Ko=["#555555","#727272","#838383","#B1B1B1","#D3D3D3","#E5E5E5"],jo=["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","0","1","2","3","4","5","6","7","8","9","<",">","%","&","@","!","#","$","^","*","(",")","-","_","+","=","{","}","[","]","|","\\",":",";",'"',"?","/","~","`"],$o="#FFFFFF";var vr="power3.out";function fr(r){let n=r.querySelectorAll("[data-scramble-hover] [data-split]");if(!n.length||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let e=[];return n.forEach(t=>{let o=[],i=[],a=[];function s(){if(i.length&&i[0].isConnected)return;let u=t.querySelectorAll(":scope > div > div");o=(u.length?[...u]:[t]).map(f=>SplitText.create(f,{type:"chars",aria:"none"})),i=o.flatMap(f=>f.chars),a=u.length?[...t.children].map(f=>({el:f,overflow:f.style.overflow})):[],i.forEach(f=>{f.dataset.orig=f.textContent})}function d(u){u.textContent=u.dataset.orig,u.style.border=""}let c=()=>{s(),a.forEach(g=>{g.el.style.overflow="visible"});let u=(i.length-1)/2;i.forEach((g,f)=>{gsap.to(g,{color:$o,ease:vr,duration:.3,delay:Math.abs(f-u)*.03,overwrite:"auto",onStart:()=>{let p=gsap.utils.random(["0","1"]),v=gsap.utils.random(["0","1","2"]);p==1&&(g.textContent=gsap.utils.random(jo)),v==1&&(g.style.border=`1px solid ${gsap.utils.random(Ko)}`)}})})},l=()=>{if(!i.length)return;let u=getComputedStyle(t).color,g=(i.length-1)/2;a.forEach(f=>{f.el.style.overflow=f.overflow}),i.forEach((f,p)=>{gsap.to(f,{color:u,ease:vr,duration:.3,delay:Math.abs(p-g)*.03,overwrite:"auto",onStart:()=>d(f)})})};t.addEventListener("mouseenter",c),t.addEventListener("mouseleave",l),e.push(()=>{t.removeEventListener("mouseenter",c),t.removeEventListener("mouseleave",l),gsap.killTweensOf(i),o.forEach(u=>u.revert()),o=[],i=[],a=[]})}),()=>e.forEach(t=>t())}var Zo=1,Jo=1,Qo=2,ei=[[1,0],[0,1],[2,1],[0,2],[2,2],[1,3]],mr=[[0,[4,4,4]],[0,[6,6,6]],[0,[4,4,5]],[0,[6,6,7]],[1,[3,4,4]],[1,[5,5,5]],[1,[7,7,7]],[1,[5,5,6]],[2,[3,4,4]],[2,[5,5,5]],[2,[7,7,7]],[2,[5,5,6]],[3,[3,4,4]],[3,[5,5,5]],[3,[7,7,7]],[3,[5,5,6]]],pr=new WeakMap;function gr(r){let n=Array.from(r.querySelectorAll("[data-info-logo]"));if(!n.length)return function(){};let e=n.map(function(t){let o=mr.map(function([a,s]){return{x:s[0]*170,y:a*170,o:!1}}).concat(ei.map(function([a,s]){return{x:a*170,y:s*170,o:!0}})),i=Ne(t,o);return pr.set(t,i),i});return function(){e.forEach(function(t){t.destroy()})}}function hr(r){let n=Array.from(r.querySelectorAll("[data-info-logo]"));if(!n.length)return function(){};let e=gsap.matchMedia();return e.add("(min-width: 1280px)",function(){n.filter(function(t){return t.getClientRects().length}).forEach(ti)}),function(){e.revert()}}function ti(r){let n=r.parentElement,e=pr.get(r);if(!e)return;let t=Array.from(r.querySelectorAll("[data-info-logo-layer]")),o=e.mark;function i(){return r.offsetWidth/1360}function a(){return Ge(n)}function s(){let f=r.getBoundingClientRect(),p=n.getBoundingClientRect();return Math.ceil(a()+(f.bottom-p.top))}let d=gsap.timeline({paused:!0,onUpdate:o});He.forEach(function(f,p){mr.forEach(function([,v],h){if(v[p]===v[p+1])return;let[P,R]=f[v[p+1]];d.fromTo(e.blocks[h],{x:v[p]*170},{x:v[p+1]*170,duration:R,ease:Re,immediateRender:!1},P)})});let c=gsap.timeline({paused:!0}),l=d.duration();t.forEach(function(f,p){c.set(f,{visibility:"visible"},l+(Zo+Jo*p)*170)}),c.to({},{duration:t.length?Qo*170:0},Math.max(c.duration(),l));let u=function(){return Math.max(c.duration(),l)},g=ScrollTrigger.create({trigger:n,start:function(){return"clamp(top "+a()+"px)"},end:function(){return"+="+(s()+u()*i())},pin:!0,onRefresh:function(){e.measure(),e.liftPx=s()}});gsap.fromTo(e.lift,{v:0},{v:1,ease:"none",immediateRender:!1,onUpdate:o,scrollTrigger:{trigger:n,start:function(){return g.start},end:function(){return g.start+s()},scrub:!0}}),ScrollTrigger.create({animation:d,trigger:n,start:function(){return g.start+s()},end:function(){return g.start+s()+l*i()},scrub:.8}),t.length&&ScrollTrigger.create({animation:c,trigger:n,start:function(){return g.start+s()},end:function(){return g.start+s()+c.duration()*i()},scrub:!0})}function wt(r,n){let e=null;K(Sn(r)),K(Hn(r)),K(fr(r)),K(Bn(r)),K(Ln(r)),K(gr(r)),K(En(r));let t=document.querySelector("[data-load-wrap]");return t&&(e=n&&!sessionStorage.getItem("visited")?wn(r):null,e?K(function(){e.kill()}):(gsap.set(t,{display:"none"}),gsap.set("[data-load-reset]",{autoAlpha:1}))),K(Cn(r)),K(Mn(r)),K(Oe(r)),Ie(r),K(Fn(r)),e}function Ke(r){if(K(Vn(r)),K(hr(r)),K(_n(r)),r.querySelector("[data-flip-element]")){let n=gsap.matchMedia();n.add("(min-width: 992px)",()=>zn(r)),K(()=>n.revert())}K(Ae(r.querySelector("[data-type-field]"),()=>lr(r))),K(dr(r)),K(Ae(r.querySelector("[data-pulse-dots]"),()=>Yn(r))),K(or(r)),K(sr(r)),ScrollTrigger.sort()}var ni={lines:{duration:.8,stagger:.08},words:{duration:.6,stagger:.06},chars:{duration:.4,stagger:.01}};function je(r){var n=[];return r.querySelectorAll("[data-split]").forEach(function(e){var t=e.dataset.splitReveal||"lines",o=t==="lines"?"lines":t==="words"?"lines, words":"lines, words, chars";n.push(SplitText.create(e,{type:o,mask:"lines",linesClass:"line",autoSplit:!0,reduceWhiteSpace:!1,aria:t==="lines"?"none":"auto",deepSlice:!1,onSplit:function(i){gsap.set(e,{autoAlpha:1});var a=ni[t],s={yPercent:110,duration:a.duration,stagger:a.stagger,ease:"expo.out",force3D:!1};return e._splitInVP===void 0&&(e._splitInVP=ScrollTrigger.isInViewport(e)),e._splitInVP?s.delay=.5:s.scrollTrigger={trigger:e,start:"clamp(top 75%)",once:!0},gsap.from(i[t],s)}}))}),function(){n.forEach(function(e){e.revert()})}}var yr=Nr(xr());var br=window.matchMedia("(prefers-reduced-motion: reduce)"),Ct=.9;function Pr(r){let n=document.querySelector("[data-transition-wrap]"),e=n&&n.querySelector("[data-transition-dark]"),t=gsap.timeline({onComplete:()=>{r.remove(),n&&gsap.set(n,{clearProps:"zIndex"})}});if(br.matches||!e)return t.set(r,{autoAlpha:0});t.set(n,{zIndex:2}),t.fromTo(e,{autoAlpha:0},{autoAlpha:ke,duration:Ct,ease:ve},0);let o=gsap.getProperty(r,"y");return t.fromTo(r,{y:o},{y:o-window.innerHeight*.25,duration:Ct,ease:ve},0),t.set(e,{autoAlpha:0}),t}function Mt(r,n,e="100vh"){let t=gsap.timeline();return br.matches?t.set(r,{autoAlpha:1}):(t.set(r,{zIndex:3},0),t.fromTo(r,{y:e},{y:"0vh",duration:Ct,ease:ve},0)),t.add("pageReady"),t.call(function(){gsap.set(r,{clearProps:"zIndex"}),n(r)},null,"pageReady"),new Promise(o=>{t.call(o,null,"pageReady")})}function Ft(r,n,e){let t=document.querySelector("[data-transition-wrap]"),o=t&&t.querySelector("[data-transition-dark]");t&&gsap.set(t,{zIndex:2}),gsap.set(r,{position:"relative"});let i=Mt(r,n,e);return document.documentElement.classList.add("is--entered"),i.then(function(){o&&gsap.set(o,{autoAlpha:0}),t&&gsap.set(t,{clearProps:"zIndex"})})}var we=null,zt=!1;function Lt(r){gsap.set(r,{clearProps:"position,top,left,right,transform"}),window.scrollTo(0,0),J.scrollTo(0,{immediate:!0,force:!0}),J.resize()}function ri(r){let n=r.querySelector("h1")||r;n.hasAttribute("tabindex")||n.setAttribute("tabindex","-1"),n.focus({preventScroll:!0})}var Tr={sync:!0,beforeLeave(r){zt=ut({keepCurtain:!0}),J.stop(),we||(we=lt()),ScrollTrigger.getAll().forEach(function(n){n.kill(!1)}),gsap.set(r.current.container,{y:-window.scrollY}),window.scrollTo(0,0),J.scrollTo(0,{immediate:!0,force:!0})},beforeEnter(r){we||(we=lt()),gsap.set(r.next.container,{position:"fixed",top:0,left:0,right:0}),on(),wt(r.next.container,!1)},leave(r){return Pr(r.current.container,r.next.container)},enter(r){return zt&&(tn(),zt=!1),gsap.ticker.lagSmoothing(50,17),K(je(r.next.container)),Mt(r.next.container,Lt)},afterLeave(){we&&(we(),we=null)},afterEnter(r){an(r),Ke(r.next.container),J.start(),ScrollTrigger.refresh(),ri(r.next.container),gsap.delayedCall(0,function(){gsap.ticker.lagSmoothing(0)})}};document.addEventListener("DOMContentLoaded",function(){barba.use(yr.default),barba.init({preventRunning:!0,timeout:7e3,prevent:function({el:r}){if(!r||!r.href)return!1;let n=new URL(r.href,location.href);return!!n.hash&&n.pathname===location.pathname},transitions:[{name:"default",...Tr,once(r){let n=document.querySelector("[data-menu-status]");nn(),rn(),n&&(Ie(n),Oe(n)),document.querySelector("[data-load-wrap]")||sessionStorage.setItem("visited","1");let e=r.next.container,t=wt(e,!0);t?(t.pause(0),requestAnimationFrame(function(){requestAnimationFrame(function(){gsap.ticker.lagSmoothing(50,17),t.play()})}),t.call(function(){let o=document.querySelector("[data-load-bg]");K(je(e)),Ft(e,function(i){Lt(i),Ke(i),ScrollTrigger.refresh(),gsap.delayedCall(0,function(){gsap.ticker.lagSmoothing(0),J.start()})},o?o.offsetHeight:void 0)},null,"hideContent")):(J.stop(),requestAnimationFrame(function(){requestAnimationFrame(function(){gsap.ticker.lagSmoothing(50,17),K(je(e)),Ft(e,function(o){Lt(o),Ke(o),ScrollTrigger.refresh(),gsap.delayedCall(0,function(){gsap.ticker.lagSmoothing(0),J.start()})})})}))}},{name:"self",...Tr}]}),window.addEventListener("pageshow",function(r){r.persisted&&ScrollTrigger.refresh()})});})();
