(()=>{var qr=Object.create;var en=Object.defineProperty;var Hr=Object.getOwnPropertyDescriptor;var Gr=Object.getOwnPropertyNames;var Nr=Object.getPrototypeOf,Wr=Object.prototype.hasOwnProperty;var Xr=(r,n)=>()=>(n||r((n={exports:{}}).exports,n),n.exports);var Yr=(r,n,t,e)=>{if(n&&typeof n=="object"||typeof n=="function")for(let o of Gr(n))!Wr.call(r,o)&&o!==t&&en(r,o,{get:()=>n[o],enumerable:!(e=Hr(n,o))||e.enumerable});return r};var Kr=(r,n,t)=>(t=r!=null?qr(Nr(r)):{},Yr(n||!r||!r.__esModule?en(t,"default",{value:r,enumerable:!0}):t,r));var yr=Xr((Rt,Ct)=>{(function(r,n){typeof Rt=="object"&&typeof Ct!="undefined"?Ct.exports=n():typeof define=="function"&&define.amd?define(n):(r||self).barbaPrefetch=n()})(Rt,function(){var r=window.requestIdleCallback||function(n){var t=Date.now();return setTimeout(function(){n({didTimeout:!1,timeRemaining:function(){return Math.max(0,50-(Date.now()-t))}})},1)};return new((function(){function n(){this.name="@barba/prefetch",this.version="2.2.0",this.barba=void 0,this.logger=void 0,this.observer=void 0,this.root=void 0,this.timeout=void 0,this.limit=void 0,this.toPrefetch=new Set}var t=n.prototype;return t.install=function(e,o){var i=o===void 0?{}:o,a=i.root,s=a===void 0?document.body:a,l=i.timeout,c=l===void 0?2e3:l,u=i.limit,d=u===void 0?0:u;this.logger=new e.Logger(this.name),this.logger.info(this.version),this.barba=e,this.root=s,this.timeout=c,this.limit=d},t.init=function(){var e=this;this.barba.prefetchIgnore?this.logger.warn("barba.prefetchIgnore is enabled"):this.barba.cacheIgnore?this.logger.warn("barba.cacheIgnore is enabled"):(this.observer=new IntersectionObserver(function(o){o.forEach(function(i){if(i.isIntersecting){var a=i.target,s=e.barba.url.getAbsoluteHref(e.barba.dom.getHref(a));e.toPrefetch.has(s)&&(e.observer.unobserve(a),e.barba.cache.has(s)?e.barba.cache.update(s,{action:"prefetch"}):e.barba.cache.set(s,e.barba.request(s,e.barba.timeout,e.barba.onRequestError.bind(e.barba,"barba"),e.barba.cache,e.barba.headers).catch(function(l){e.logger.error(l)}),"prefetch","pending"))}})}),this.observe(),this.barba.hooks.after(this.observe,this))},t.observe=function(){var e=this;r(function(){var o=Array.from(e.root.querySelectorAll("a"));e.limit>0&&(o=o.slice(0,e.limit)),o.forEach(function(i){var a=i,s=e.barba.dom.getHref(a);e.barba.cache.has(s)||e.barba.prevent.checkHref(s)||e.barba.prevent.checkLink(a,{},s)||(e.observer.observe(i),e.toPrefetch.add(s))})},{timeout:this.timeout})},n})())})});gsap.registerPlugin(ScrollTrigger,Flip,SplitText,CustomEase);CustomEase.create("loader","0.65, 0.01, 0.05, 0.99");CustomEase.create("osmo","0.625, 0.05, 0, 1");ScrollTrigger.config({ignoreMobileResize:!0});var jr=/^((?!chrome|chromium|crios|edg|fxios|opr|android).)*safari/i.test(navigator.userAgent),J=new Lenis({duration:jr?.6:1.2,wheelMultiplier:1});J.on("scroll",ScrollTrigger.update);gsap.ticker.add(r=>{J.raf(r*1e3)});gsap.ticker.lagSmoothing(0);var at=[],st=!1;function ct(){return st}function X(r){typeof r=="function"&&at.push(r)}function lt(){let r=at,n=ScrollTrigger.getAll();return at=[],st=!0,function(){r.forEach(function(e){try{e()}catch(o){console.error(o)}}),n.forEach(function(e){e.kill()}),window._flipProgress=0,st=!1}}var $r="0.7, 0.05, 0.13, 1";CustomEase.create("parallax",$r);var ve="parallax",_e=.8;var Zr="polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",tn="polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",Te=null,ut=function(){return!1};function nn(){Te&&gsap.timeline().to(Te,{clipPath:tn,duration:.9,ease:ve,overwrite:!0},0).fromTo(Te,{filter:"brightness(1)"},{filter:"brightness("+(1-_e)+")",duration:.9,ease:ve},0).set(Te,{clearProps:"filter"})}function rn(){let r=document.querySelector("[data-menu-button]"),n=document.querySelector("[data-menu-status]");if(!r||!n)return;Te=n.querySelector(".nav-bg"),r.setAttribute("aria-expanded","false"),r.setAttribute("aria-controls","mobile-navigation"),n.setAttribute("id","mobile-navigation"),n.setAttribute("role","navigation"),n.setAttribute("aria-label","Main navigation");function t(o){n.dataset.menuStatus=o?"open":"closed",r.setAttribute("aria-expanded",o),o?(J.stop(),document.body.style.overflow="hidden"):(J.start(),document.body.style.overflow="")}function e(o){Te&&gsap.to(Te,{clipPath:o?Zr:tn,duration:.9,ease:ve,overwrite:!0})}r.addEventListener("click",function(){let o=n.dataset.menuStatus!=="open";t(o),e(o)}),ut=function(o){return n.dataset.menuStatus!=="open"?!1:(t(!1),o&&o.keepCurtain||e(!1),!0)}}function on(){window.matchMedia("(hover: hover)").matches&&(document.addEventListener("mouseenter",function(r){var n=r.target.closest&&r.target.closest(".heading-link");n&&(n.style.animation="none",n.offsetHeight,n.style.animation="heading-swipe-out 0.8s cubic-bezier(0.525, 0, 0, 1)")},!0),document.addEventListener("mouseleave",function(r){var n=r.target.closest&&r.target.closest(".heading-link");n&&(n.style.animation="none",n.offsetHeight,n.style.animation="heading-swipe-in 0.8s cubic-bezier(0.525, 0, 0, 1)")},!0))}function an(){let r=function(t){return t.replace(/\/$/,"")||"/"},n=r(location.pathname);document.querySelectorAll("[data-menu-status] a[href]").forEach(function(t){let e=new URL(t.href,location.href),o=e.origin===location.origin&&r(e.pathname)===n&&!e.hash;t.classList.toggle("w--current",o),o?t.setAttribute("aria-current","page"):t.removeAttribute("aria-current")})}function sn(r){let t=new DOMParser().parseFromString(r.next.html,"text/html").documentElement.getAttribute("data-wf-page");if(t&&document.documentElement.setAttribute("data-wf-page",t),window.Webflow){window.Webflow.destroy(),window.Webflow.ready();let e=window.Webflow.require("ix2");e&&e.init()}}function ke(r){let n=r.querySelectorAll(".copy-email-button");if(!n.length)return;let t=o=>{let i=o.getAttribute("data-copy-email")||o.querySelector("[data-copy-email-element]").textContent.trim();if(!i)return;let a=()=>{window.location.href="mailto:"+i};if(!navigator.clipboard||!navigator.clipboard.writeText){a();return}navigator.clipboard.writeText(i).then(()=>{o.setAttribute("data-copy-button","copied"),o.setAttribute("aria-label","Email copied to clipboard!")},a)},e=o=>{(o.type==="click"||o.type==="keydown"&&(o.key==="Enter"||o.key===" "))&&(o.preventDefault(),t(o.currentTarget))};n.forEach(o=>{o.addEventListener("click",e),o.addEventListener("keydown",e),o.addEventListener("mouseleave",()=>{o.removeAttribute("data-copy-button"),o.blur(),o.setAttribute("aria-label","Copy email to clipboard")}),o.addEventListener("blur",()=>{o.removeAttribute("data-copy-button"),o.setAttribute("aria-label","Copy email to clipboard")})})}function Ie(r){let n=r.querySelector("[data-clock]");if(!n)return;function t(){let o=new Date,i=o.toLocaleTimeString("en-GB",{timeZone:"Europe/Kyiv",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1}),s=o.toLocaleString("en-GB",{timeZone:"Europe/Kyiv",timeZoneName:"short"}).split(" ").pop();n.textContent=i+" "+s}t();let e=setInterval(t,1e3);return function(){clearInterval(e)}}function Re(r,n,t="100% 0px"){if(!r)return;let e=!1,o=null,i=new IntersectionObserver(a=>{e||!a.some(s=>s.isIntersecting)||(e=!0,i.disconnect(),o=n())},{rootMargin:t});return i.observe(r),()=>{i.disconnect(),typeof o=="function"&&o()}}var dt={};function cn(r){return dt[r]||(dt[r]=new Promise(function(n,t){let e=document.createElement("script");e.src=r,e.onload=n,e.onerror=t,document.head.appendChild(e)})),dt[r]}var Ee={x:0,y:0,known:!1};window.addEventListener("pointermove",r=>{Ee.x=r.clientX,Ee.y=r.clientY,Ee.known=!0},{passive:!0});function ln(){return Ee}function he(r){let n=e=>r(e.clientX,e.clientY),t=()=>{Ee.known&&r(Ee.x,Ee.y)};return window.addEventListener("pointermove",n,{passive:!0}),window.addEventListener("scroll",t,{passive:!0}),function(){window.removeEventListener("pointermove",n),window.removeEventListener("scroll",t)}}var Se=new Map,un=new WeakMap,vt=new Map;function dn(r,n,t){var e=512,o=Math.min(e/n.w,e/n.h)*.9;r.save(),r.translate((e-n.w*o)/2,(e-n.h*o)/2),r.scale(o,o),r.fillStyle="white";for(var i=0;i<n.shapes.length;i++){var a=n.shapes[i];a.t==="path"?r.fill(new Path2D(a.d)):a.t==="rect"?r.fillRect(a.x,a.y,a.w,a.h):(r.beginPath(),r.arc(a.cx,a.cy,a.r,0,Math.PI*2),r.fill())}r.restore();for(var s=r.getImageData(0,0,e,e).data,l=new Uint32Array(e*e),c=0,u=0;u<e*e;u++)s[u*4+3]>30&&(l[c++]=u);if(!c)return new Float32Array(0);for(var d=new Float32Array(t*4),g=0;g<t;g++){var m=l[Math.floor(Math.random()*c)],b=m%e,f=(m-b)/e,E=s[m*4+3]/255,v=g*4;d[v]=(b-e/2)*1.2+(Math.random()-.5)*1.65,d[v+1]=-(f-e/2)*1.2+(Math.random()-.5)*1.65,d[v+2]=(Math.random()-.5)*37*E,d[v+3]=E}return d}function vn(r){for(var n=Math.PI*2,t=r.length/4,e=new Float32Array(t*4),o=new Float32Array(t*4),i=0;i<t;i++){var a=i*4;e[a]=r[a],e[a+1]=r[a+1]+40,e[a+2]=r[a+2],o[a]=r[a],o[a+1]=r[a+1],o[a+2]=r[a+2],o[a+3]=i*.01%n}return{init:e,tgt:o}}function ft(r,n){for(var t=Math.PI*2,e=r*r,o=new Float32Array(e*4),i=new Float32Array(e*4),a=new Float32Array(n*2),s=0;s<e;s++){var l=s*1.37,c=s*4;o[c]=l%t,o[c+1]=l*.7%t,o[c+2]=l*2.3%t,o[c+3]=l*1.5%t,i[c]=l*1.1%t,i[c+1]=(s*2654435761&65535)/65535,i[c+2]=(s*48271&65535)/65535,i[c+3]=(s*16807&65535)/65535,s<n&&(a[s*2]=(s%r+.5)/r,a[s*2+1]=(Math.floor(s/r)+.5)/r)}return{p1:o,p2:i,ref:a}}var Jr="var R="+dn+",P="+vn+",S="+ft+';self.onmessage=function(e){var m=e.data,o={id:m.id},t=[];try{if(m.geo){o.pts=R(new OffscreenCanvas(512,512).getContext("2d"),m.geo,m.count);t.push(o.pts.buffer);if(o.pts.length){var q=P(o.pts);o.init=q.init;o.tgt=q.tgt;t.push(q.init.buffer,q.tgt.buffer);}}if(m.W){var s=S(m.W,m.count);o.p1=s.p1;o.p2=s.p2;o.ref=s.ref;t.push(s.p1.buffer,s.p2.buffer,s.ref.buffer);}}catch(x){o.error=String(x);t=[];}self.postMessage(o,t);};',xe=null,Ce=new Map,Qr=1;function fn(r){if(xe===null)try{if(typeof Worker=="undefined"||typeof OffscreenCanvas=="undefined")throw new Error("no worker");xe=new Worker(URL.createObjectURL(new Blob([Jr],{type:"text/javascript"}))),xe.onmessage=function(n){var t=Ce.get(n.data.id);t&&(Ce.delete(n.data.id),n.data.error?t.reject(new Error(n.data.error)):t.resolve(n.data))},xe.onerror=function(n){n&&n.preventDefault&&n.preventDefault(),xe=!1,Ce.forEach(function(t){t.reject(new Error("worker error"))}),Ce.clear()}}catch(n){xe=!1}return xe?new Promise(function(n,t){var e=Qr++;Ce.set(e,{resolve:n,reject:t}),r.id=e,xe.postMessage(r)}):Promise.reject(new Error("no worker"))}function eo(r){var n=new DOMParser().parseFromString(r,"image/svg+xml"),t=n.querySelector("svg");if(!t)return null;var e=parseFloat(t.getAttribute("width")||512),o=parseFloat(t.getAttribute("height")||512),i=t.getAttribute("viewBox");if(i){var a=i.split(/[\s,]+/);e=+a[2],o=+a[3]}var s=[];return n.querySelectorAll("path,rect,circle").forEach(function(l){var c=function(d){return+l.getAttribute(d)||0};if(l.tagName==="path"){var u=l.getAttribute("d");u&&s.push({t:"path",d:u})}else l.tagName==="rect"?s.push({t:"rect",x:c("x"),y:c("y"),w:c("width"),h:c("height")}):l.tagName==="circle"&&s.push({t:"circle",cx:c("cx"),cy:c("cy"),r:c("r")})}),{w:e,h:o,shapes:s}}function to(r,n){try{var t=document.createElement("canvas");return t.width=t.height=512,dn(t.getContext("2d"),r,n)}catch(e){return console.error(e),new Float32Array(0)}}function mt(r,n){var t=n+"|"+r,e=Se.get(t);if(e)return e;var o=null;try{o=eo(r)}catch(a){console.error(a)}if(!o)return Promise.resolve(new Float32Array(0));var i=fn({geo:o,count:n}).then(function(a){return a.pts.length&&un.set(a.pts,{init:a.init,tgt:a.tgt}),a.pts},function(){return to(o,n)}).then(function(a){return!a.length&&Se.get(t)===i&&Se.delete(t),a});return Se.size>=4&&Se.delete(Se.keys().next().value),Se.set(t,i),i}function mn(r){var n=Math.ceil(Math.sqrt(r)),t=n+"|"+r,e=vt.get(t);return e||(e={data:null},e.promise=fn({W:n,count:r}).then(function(o){return{p1:o.p1,p2:o.p2,ref:o.ref}},function(){return ft(n,r)}).then(function(o){return e.data=o,o}),vt.set(t,e)),e.promise}function no(r,n){var t=vt.get(r+"|"+n);return t&&t.data?t.data:ft(r,n)}function ro(r){return un.get(r)||vn(r)}var pn=[];function gn(){for(var r=pn,n=null;r.length&&!n;){var t=r.pop();t.renderer.getContext().isContextLost()?bn(t):n=t}return n||(n={renderer:new THREE.WebGLRenderer({antialias:!1,alpha:!0,powerPreference:"high-performance"}),mat:null,dustMat:null}),n}function hn(r,n,t){var e=r.renderer;e.setDrawingBufferSize(n,t,2),e.setClearColor(0,1),e.toneMapping=THREE.ACESFilmicToneMapping,e.toneMappingExposure=1.4,e.domElement.style.width="100%",e.domElement.style.height="100%"}function xn(r){var n=r.renderer;n.domElement.parentNode&&n.domElement.parentNode.removeChild(n.domElement),n.renderLists.dispose();var t=pn;if(t.length>=1){bn(r);return}n.setSize(1,1,!1),t.push(r)}function bn(r){r.sim&&r.sim.dispose(),r.mat&&r.mat.dispose(),r.dustMat&&(r.dustMat.map&&r.dustMat.map.dispose(),r.dustMat.dispose()),r.renderer.dispose(),r.renderer.forceContextLoss()}var oo=.03,io=.95,ao=.005,so="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",co=["precision highp float; precision highp sampler2D;","uniform sampler2D tPos, tVel, tTgt, tP1, tP2;","uniform float time, gravity, wind, friction;","uniform float mouseOn, radius, mouseVelLen; uniform vec3 mousePos; uniform vec2 mouseVel;","varying vec2 vUv;","void main(){","  vec3 p = texture2D(tPos, vUv).xyz; vec3 v = texture2D(tVel, vUv).xyz;","  vec4 T = texture2D(tTgt, vUv); vec4 a = texture2D(tP1, vUv); vec4 b = texture2D(tP2, vUv);","  v.x += sin(time*0.4 + a.x)*0.008 + sin(time*1.1 + a.z)*0.003;","  v.y += cos(time*0.35 + a.y)*0.008 + sin(time*0.9 + a.w)*0.004;","  v.z += sin(time*0.25 + b.x)*0.004;","  v.y -= gravity*0.06;","  v.x += sin(time*0.25 + p.y*0.008)*wind*0.6;","  v.z += cos(time*0.3 + p.x*0.008)*wind*0.3;","  if (mouseOn > 0.5) {","    vec3 m = p - mousePos; float dsq = dot(m, m);","    if (dsq < radius*radius && dsq > 0.25) {","      float md = sqrt(dsq), norm = md/radius, ps = b.y, sens = 0.6 + ps*0.8;","      float pf = pow(max(1.0 - norm, 0.0), 1.5 + ps), sp = 1.0 + min(mouseVelLen*0.12, 1.0), f = pf*sens*1.2*sp, inv = 1.0/md;","      v.x += m.x*inv*f; v.y += m.y*inv*f; v.z += m.z*inv*f*0.2;","      float mp = 0.02 + ps*0.06;","      v.x += mouseVel.x*pf*mp; v.y += mouseVel.y*pf*mp;","      float scc = pf*0.15;","      v.x += (ps - 0.5)*scc; v.y += (b.z - 0.5)*scc;","    }","  }","  vec3 d = vec3(T.x, T.y + 40.0, T.z) - p; float dist2 = length(d);","  float rb = 0.003 + b.z*0.003, db = 1.0 + min(dist2*0.002, 0.5);","  v += d*(rb*db);","  v *= friction*(0.92 + b.w*0.06);","  gl_FragColor = vec4(v, 1.0);","}"].join(`
`),lo=["precision highp float; precision highp sampler2D;","uniform sampler2D tPos, tVel; varying vec2 vUv;","void main(){ gl_FragColor = vec4(texture2D(tPos, vUv).xyz + texture2D(tVel, vUv).xyz, 1.0); }"].join(`
`),uo=["precision highp float; precision highp sampler2D;","uniform sampler2D tSrc; varying vec2 vUv;","void main(){ gl_FragColor = texture2D(tSrc, vUv); }"].join(`
`),vo=["precision highp sampler2D;","attribute float size; attribute vec2 ref;","uniform sampler2D tPos, tVel, tTgt; uniform float uTime;","varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;","void main() {","  vec3 pos = texture2D(tPos, ref).xyz; vec3 vel = texture2D(tVel, ref).xyz; vec4 T = texture2D(tTgt, ref);","  float d2 = length(pos - T.xyz);","  vColor = color; vAlpha = 0.15 + 0.55*(1.0 - min(d2*0.005, 1.0)) + sin(uTime*1.5 + T.w)*0.05;","  vec4 mvPos = modelViewMatrix * vec4(pos,1.0);","  vDist = -mvPos.z;","  vec3 velW = mat3(modelViewMatrix) * vel;","  float spd = length(velW); vSpeed = min(spd*0.6,1.0);","  float baseSize = size*(400.0/-mvPos.z);","  gl_PointSize = baseSize*(1.0+vSpeed*2.5);","  vStretchDir = spd > 0.001 ? normalize(velW.xy) : vec2(0,1);","  gl_Position = projectionMatrix * mvPos;","}"].join(`
`),fo=["varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;","void main() {","  vec2 c = gl_PointCoord-vec2(0.5);","  float along = dot(c,vStretchDir), perp = length(c-along*vStretchDir);","  float dist = length(vec2(along, perp*(1.0+vSpeed*2.5)));","  if(dist>0.5) discard;","  float glow = exp(-dist*4.0)*0.8, core = smoothstep(0.5,0.0,dist);","  float heat = 1.0+vSpeed*0.6;","  vec3 col = mix(vColor, vColor*1.4*heat, glow+vSpeed*0.3);","  col = mix(vec3(0.02,0.015,0.01), col, exp(-vDist*0.001));","  gl_FragColor = vec4(col, vAlpha*(core+glow*0.5)*mix(1.0,0.7,vSpeed*smoothstep(0.0,0.5,dist)));","}"].join(`
`);function Oe(r,n){var t=new THREE.DataTexture(r,n,n,THREE.RGBAFormat,THREE.FloatType);return t.minFilter=t.magFilter=THREE.NearestFilter,t.needsUpdate=!0,t}function Pn(r,n){if(r.sim!==void 0)return r.sim;var t=r.renderer;if(!t.capabilities.isWebGL2||!t.extensions.get("EXT_color_buffer_float"))return r.sim=null,null;var e=Math.ceil(Math.sqrt(n)),o=e*e,i=function(){return new THREE.WebGLRenderTarget(e,e,{type:THREE.FloatType,format:THREE.RGBAFormat,minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,depthBuffer:!1,stencilBuffer:!1})},a=[i(),i()],s=[i(),i()],l=0,c=no(e,n),u=c.p1,d=c.p2,g=c.ref,m=Oe(u,e),b=Oe(d,e),f=new Float32Array(o*4),E=Oe(f,e),v=new Float32Array(o*4),A=Oe(v,e),O=new THREE.Scene,V=new THREE.Camera,S=new THREE.Mesh(new THREE.PlaneGeometry(2,2),null);S.frustumCulled=!1,O.add(S);var K=function(x,p){return new THREE.ShaderMaterial({vertexShader:so,fragmentShader:x,uniforms:p,depthTest:!1,depthWrite:!1,blending:THREE.NoBlending,toneMapped:!1})},R=K(co,{tPos:{value:null},tVel:{value:null},tTgt:{value:E},tP1:{value:m},tP2:{value:b},time:{value:0},gravity:{value:oo},wind:{value:ao},friction:{value:io},mouseOn:{value:0},radius:{value:120},mouseVelLen:{value:0},mousePos:{value:new THREE.Vector3},mouseVel:{value:new THREE.Vector2}}),N=K(lo,{tPos:{value:null},tVel:{value:null}}),B=K(uo,{tSrc:{value:null}}),q=new THREE.ShaderMaterial({vertexShader:vo,fragmentShader:fo,uniforms:{tPos:{value:null},tVel:{value:null},tTgt:{value:E},uTime:{value:0}},transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0});function Y(x,p){S.material=x,t.setRenderTarget(p),t.render(O,V)}function w(){q.uniforms.tPos.value=a[l].texture,q.uniforms.tVel.value=s[l].texture}var T={material:q,refAttribute:function(){return new THREE.BufferAttribute(g,2)},setPoints:function(x,p){var L=ro(x);v.fill(0),f.fill(0),v.set(L.init.subarray(0,p*4)),f.set(L.tgt.subarray(0,p*4)),A.needsUpdate=!0,E.needsUpdate=!0;var _=t.getRenderTarget();l=0,B.uniforms.tSrc.value=A,Y(B,a[0]),t.setRenderTarget(s[0]),t.clear(!0,!1,!1),t.setRenderTarget(_),w()},step:function(x,p){var L=t.getRenderTarget(),_=R.uniforms;_.time.value=x,p?(_.mouseOn.value=1,_.radius.value=p.radius,_.mousePos.value.copy(p.pos),_.mouseVel.value.set(p.vel.x,p.vel.y),_.mouseVelLen.value=p.vel.length()):_.mouseOn.value=0;var I=1-l;_.tPos.value=a[l].texture,_.tVel.value=s[l].texture,Y(R,s[I]),N.uniforms.tPos.value=a[l].texture,N.uniforms.tVel.value=s[I].texture,Y(N,a[I]),l=I,t.setRenderTarget(L),q.uniforms.uTime.value=x,w()},upload:function(){[m,b,E,A].forEach(function(x){t.initTexture(x)})},compile:function(x){var p=S.material;S.material=[B,R,N][x],t.compile(O,V),S.material=p},dispose:function(){a.concat(s).forEach(function(x){x.dispose()}),[m,b,E,A].forEach(function(x){x.dispose()}),[R,N,B,q].forEach(function(x){x.dispose()}),S.geometry.dispose()}};return r.sim=T,T}var pt=8e4,fe=pt,mo=.03,po=.95,Tn=.005,go=Math.PI*2/6,Be=120,yn='<svg width="1900" height="960" viewBox="0 0 1900 960" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M960 0C960 780 1120 940 1900 940V960H0V940C780 940 940 780 940 0H960Z" fill="white"/></svg>',ho=`attribute float size; attribute float alpha; attribute vec3 velocity;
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
}`,xo=`varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;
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
}`;function se(){return new Promise(function(r){requestAnimationFrame(function(){setTimeout(r,0)})})}function En(r,n){var t=n.isTouch,e=t&&n.control!=="flip"?"spin":n.control,o=e!=="spin",i=new THREE.Scene,a=new THREE.PerspectiveCamera(50,n.aspect,1,5e3);a.position.set(0,0,700);var s=null,l=null,c=null;i.add(new THREE.AmbientLight(2760464,1));var u=new THREE.PointLight(16107370,3,1400);u.position.set(300,350,400),i.add(u);var d=new THREE.PointLight(13931578,2.4,1200);d.position.set(-300,-100,300),i.add(d);var g=new THREE.PointLight(5913114,1.2,900);g.position.set(0,200,-300),i.add(g);var m=new THREE.PointLight(16750916,1.3,600);m.position.set(0,-250,200),i.add(m);var b=0,f=0,E=0,v=0,A=!1,O=0,V=0,S=new THREE.Vector2(9999,9999),K=new THREE.Raycaster,R=new THREE.Vector3(9999,9999,0),N=new THREE.Vector3(9999,9999,0),B=new THREE.Vector3,q=!1,Y=0,w=0,T=null,x,p,L,_,I,U,C=0,M=!1,G=0,j=null,y=e==="flip"?"spin":e,F=[new THREE.Color(13684943),new THREE.Color(13355977),new THREE.Color(14013908),new THREE.Color(13027013),new THREE.Color(14342873),new THREE.Color(12632255),new THREE.Color(12105911),new THREE.Color(13487564)];function z(){return q&&(e!=="flip"||y==="interactive")}function W(){var h=new THREE.BufferGeometry;x=new Float32Array(fe*3),p=new Float32Array(fe*3),L=new Float32Array(fe*3),_=new Float32Array(fe*3),I=new Float32Array(fe),U=new Float32Array(fe),h.setAttribute("position",new THREE.BufferAttribute(x,3)),h.setAttribute("color",new THREE.BufferAttribute(_,3)),h.setAttribute("size",new THREE.BufferAttribute(I,1)),h.setAttribute("alpha",new THREE.BufferAttribute(U,1)),h.setAttribute("velocity",new THREE.BufferAttribute(p,3)),c=Pn(s,fe),c&&h.setAttribute("ref",c.refAttribute());var k=c?c.material:s.mat||(s.mat=new THREE.ShaderMaterial({vertexShader:ho,fragmentShader:xo,transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0}));T=new THREE.Points(h,k),c&&(T.frustumCulled=!1),i.add(T)}function Q(h){C=h.length/4;for(var k=0;k<C;k++){var D=k*3,P=k*4,$=h[P],ee=h[P+1],ue=h[P+2],de=h[P+3];x[D]=$,x[D+1]=ee+40,x[D+2]=ue,p[D]=p[D+1]=p[D+2]=0,L[D]=$,L[D+1]=ee,L[D+2]=ue;var ie=F[Math.floor(Math.random()*F.length)],ae=.7+Math.random()*.4;_[D]=ie.r*ae,_[D+1]=ie.g*ae,_[D+2]=ie.b*ae,I[k]=1.8+Math.random()*3.8,U[k]=.3+(de||.7)*.75}c&&c.setPoints(h,C),T.geometry.setDrawRange(0,C),["position","color","size","alpha"].forEach(function(ge){T.geometry.attributes[ge].needsUpdate=!0}),M=!0}function Z(h){return mt(h,Math.min(fe,pt)).then(function(k){k.length&&T&&Q(k)})}function H(h){if(!(!M||!C)){G+=h;var k=z();if(c){c.step(G,k?{pos:R,vel:B,radius:Be}:null);return}for(var D=0;D<C;D++){var P=D*3,$=D*1.37;if(p[P]+=Math.sin(G*.4+$)*.008+Math.sin(G*1.1+$*2.3)*.003,p[P+1]+=Math.cos(G*.35+$*.7)*.008+Math.sin(G*.9+$*1.5)*.004,p[P+2]+=Math.sin(G*.25+$*1.1)*.004,p[P+1]-=mo*.06,p[P]+=Math.sin(G*.25+x[P+1]*.008)*Tn*.6,p[P+2]+=Math.cos(G*.3+x[P]*.008)*Tn*.3,k){var ee=x[P]-R.x,ue=x[P+1]-R.y,de=x[P+2]-R.z,ie=ee*ee+ue*ue+de*de,ae=Be*Be;if(ie<ae&&ie>.25){var ge=Math.sqrt(ie),Mr=ge/Be,Ue=(D*2654435761&65535)/65535,Fr=.6+Ue*.8,De=Math.pow(1-Mr,1.5+Ue),zr=1+Math.min(B.length()*.12,1),Qe=De*Fr*1.2*zr,et=1/ge;p[P]+=ee*et*Qe,p[P+1]+=ue*et*Qe,p[P+2]+=de*et*Qe*.2;var Jt=.02+Ue*.06;p[P]+=B.x*De*Jt,p[P+1]+=B.y*De*Jt;var Qt=De*.15;p[P]+=(Ue-.5)*Qt,p[P+1]+=((D*48271&65535)/65535-.5)*Qt}}var Lr=L[P],Ur=L[P+1]+40,Dr=L[P+2],tt=Lr-x[P],nt=Ur-x[P+1],rt=Dr-x[P+2],_r=Math.sqrt(tt*tt+nt*nt+rt*rt),kr=(D*48271&65535)/65535,Ir=.003+kr*.003,Or=1+Math.min(_r*.002,.5),ot=Ir*Or;p[P]+=tt*ot,p[P+1]+=nt*ot,p[P+2]+=rt*ot;var Br=(D*16807&65535)/65535,it=po*(.92+Br*.06);p[P]*=it,p[P+1]*=it,p[P+2]*=it,x[P]+=p[P],x[P+1]+=p[P+1],x[P+2]+=p[P+2];var Vr=Math.sqrt(Math.pow(x[P]-L[P],2)+Math.pow(x[P+1]-L[P+1],2)+Math.pow(x[P+2]-L[P+2],2));U[D]=.15+.55*(1-Math.min(Vr*.005,1))+Math.sin(G*1.5+D*.01)*.05}T.geometry.attributes.position.needsUpdate=!0,T.geometry.attributes.alpha.needsUpdate=!0,T.geometry.attributes.velocity.needsUpdate=!0}}var be=new THREE.Matrix4,le=new THREE.Plane().setFromNormalAndCoplanarPoint(new THREE.Vector3(0,0,1),new THREE.Vector3),Pe=new THREE.Vector3;function Dt(h,k){if(l){var D=l.domElement.getBoundingClientRect();if(!(D.width===0||D.height===0)&&(S.set((h-D.left)/D.width*2-1,-((k-D.top)/D.height)*2+1),K.setFromCamera(S,a),K.ray.intersectPlane(le,Pe))){N.copy(R),T&&R.copy(Pe).applyMatrix4(be.copy(T.matrixWorld).invert()),B.subVectors(R,N);var P=B.length();P>15&&B.multiplyScalar(15/P)}}}var _t=n.hitEl?n.hitEl():r;function ze(h,k){var D=_t.getBoundingClientRect();return h>=D.left&&h<=D.right&&k>=D.top&&k<=D.bottom}function kt(){return!t&&(e==="interactive"||e==="flip"&&y==="interactive")}var Le=r.querySelector("#logo-coords"),It=r.querySelector("#logo-drag-label"),Ot=!1;n.overlay==="hide"&&r.querySelectorAll("#logo-coords, #logo-drag-label").forEach(function(h){h.parentElement.style.display="none"});function Bt(h){Ot=h;var k=h?"translateY(0)":"translateY(100%)";It&&(It.style.transform=k),Le&&(Le.style.transform=k)}function Vt(h){if(Y=h.clientX,w=h.clientY,!kt()){q=!1,R.set(9999,9999,0);return}if(ze(h.clientX,h.clientY)){q=!0,Dt(h.clientX,h.clientY);var k=_t.getBoundingClientRect(),D=Math.round(h.clientX-k.left),P=Math.round(h.clientY-k.top);Le&&(Le.textContent="X: "+D+"PX    Y: "+P+"PX")}else q=!1,R.set(9999,9999,0);A&&(b+=(h.clientX-O)*.005,E+=(h.clientY-V)*.005,E=Math.max(-Math.PI/2,Math.min(Math.PI/2,E)),O=h.clientX,V=h.clientY)}function qt(h){kt()&&ze(h.clientX,h.clientY)&&(A=!0,O=h.clientX,V=h.clientY)}function Ht(){A=!1,b=0,E=0,f=f%(Math.PI*2),f>Math.PI&&(f-=Math.PI*2),f<-Math.PI&&(f+=Math.PI*2)}var Gt=o&&!t;Gt&&(window.addEventListener("mousemove",Vt),window.addEventListener("mousedown",qt),window.addEventListener("mouseup",Ht));var $e=!1,Ze=null,Nt=0;function Wt(){if($e=!0,clearTimeout(Ze),Ze=setTimeout(function(){$e=!1},150),!(!o||e==="interactive"&&t)){var h=ln();h.known&&(Y=h.x,w=h.y),ze(Y,w)?(q=!0,Dt(Y,w)):(q=!1,R.set(9999,9999,0))}}window.addEventListener("scroll",Wt,{passive:!0});function Rr(){for(var h=4e3,k=new THREE.BufferGeometry,D=new Float32Array(h*3),P=new Float32Array(h*3),$=0;$<h;$++){D[$*3]=(Math.random()-.5)*2200,D[$*3+1]=(Math.random()-.5)*1800,D[$*3+2]=-200-Math.random()*1800;var ee=F[Math.floor(Math.random()*F.length)],ue=.2+Math.random()*.3;P[$*3]=ee.r*ue,P[$*3+1]=ee.g*ue,P[$*3+2]=ee.b*ue}if(k.setAttribute("position",new THREE.BufferAttribute(D,3)),k.setAttribute("color",new THREE.BufferAttribute(P,3)),!s.dustMat){var de=document.createElement("canvas");de.width=de.height=32;var ie=de.getContext("2d"),ae=ie.createRadialGradient(16,16,0,16,16,16);ae.addColorStop(0,"rgba(255,255,255,1)"),ae.addColorStop(.3,"rgba(255,255,255,0.6)"),ae.addColorStop(.7,"rgba(255,255,255,0.15)"),ae.addColorStop(1,"rgba(255,255,255,0)"),ie.fillStyle=ae,ie.fillRect(0,0,32,32),s.dustMat=new THREE.PointsMaterial({size:1.5,map:new THREE.CanvasTexture(de),transparent:!0,opacity:.15,vertexColors:!0,blending:THREE.AdditiveBlending,depthWrite:!1,sizeAttenuation:!0})}var ge=new THREE.Points(k,s.dustMat);return ge.userData={positions:D,count:h},i.add(ge),ge}var pe=null,Je=null;function Cr(){if(e==="flip"){if(t){y="spin";return}if(Je===null){var h=document.querySelector(".scaling-element-video");Je=h&&getComputedStyle(h).display!=="none"}if(!Je){y="spin";return}var k=window._flipProgress||0;k>.85?y="interactive":k>.7?y="transition":y="spin"}}var Xt=y,Yt=n.startVisible,Kt=!1,jt=new IntersectionObserver(function(h){Yt=h[0].isIntersecting,n.overlay==="reveal"&&h[0].isIntersecting&&!Kt&&!t&&(Kt=!0,Bt(!0))},{threshold:n.visibleThreshold});jt.observe(r);var $t=new THREE.Clock;function Zt(){if(j=requestAnimationFrame(Zt),!!Yt){Nt++;var h=Math.min($t.getDelta(),.05),k=$t.elapsedTime;if(e==="flip"){Cr(),Xt==="interactive"&&y!=="interactive"&&(q=!1,R.set(9999,9999,0),A=!1);var D=y==="transition"||y==="interactive";D!==Ot&&Bt(D),Xt=y,q&&!ze(Y,w)&&(q=!1,R.set(9999,9999,0))}if(y==="spin")f+=go*h,v+=(0-v)*.05;else if(y==="transition")f=f%(Math.PI*2),f>Math.PI&&(f-=Math.PI*2),f<-Math.PI&&(f+=Math.PI*2),f+=(0-f)*.025,v+=(0-v)*.025;else{var P=b-f;P=P%(Math.PI*2),P>Math.PI&&(P-=Math.PI*2),P<-Math.PI&&(P+=Math.PI*2),f+=P*.12,v+=(E-v)*.12}if(T&&(T.rotation.x=v,T.rotation.y=f,T.scale.setScalar(n.scale),T.position.y=n.posY),pe){for(var $=pe.userData.positions,ee=0;ee<pe.userData.count;ee++)$[ee*3+1]+=Math.sin(k*.2+ee)*.05,$[ee*3]+=Math.cos(k*.15+ee*.5)*.03;pe.geometry.attributes.position.needsUpdate=!0,pe.rotation.y+=1e-4,pe.position.x=-f*35*.35,pe.position.y=v*28*.35}u.position.x=300+Math.sin(k*.3)*100,u.position.y=350+Math.cos(k*.2)*80,d.intensity=2+Math.sin(k*.5)*.4,m.intensity=.8+Math.sin(k*.4+1)*.3,!(n.touchFrameSkip&&t&&$e&&Nt%4!==0)&&(H(h),l.render(i,a))}}var ne=!1;return(async function(){if(await se(),!ne&&(s=gn(),l=s.renderer,await se(),!ne&&(hn(s,n.width,n.height),r.appendChild(l.domElement),await se(),!ne&&(await Promise.all([mn(fe),mt(yn,Math.min(fe,pt))]),await se(),!ne&&(W(),await se(),!ne&&(c&&c.upload(),await se(),!ne)))))){for(var k=0;k<3;k++)if(c&&c.compile(k),await se(),ne)return;await Z(yn),await se(),!ne&&(l.compile(i,a),await se(),!ne&&(pe=t&&!n.dustOnTouch?null:Rr(),await se(),!ne&&(pe&&l.compile(i,a),await se(),!ne&&Zt())))}})(),function(){ne=!0,cancelAnimationFrame(j),Gt&&(window.removeEventListener("mousemove",Vt),window.removeEventListener("mousedown",qt),window.removeEventListener("mouseup",Ht)),window.removeEventListener("scroll",Wt),clearTimeout(Ze),jt.disconnect(),i.traverse(function(h){h.geometry&&h.geometry.dispose()}),s&&xn(s),T=null}}var bo="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js",Po={home:{control:"flip",aspect:16/9,width:1920,height:1080,scale:1,posY:-15,dustOnTouch:!0,overlay:"mode",visibleThreshold:0,startVisible:!0,touchFrameSkip:!0,isTouch:function(){return"ontouchstart"in window||navigator.maxTouchPoints>0}},case:{control:"interactive",aspect:16/9,width:1920,height:1080,scale:1,posY:-15,dustOnTouch:!1,overlay:"reveal",visibleThreshold:.1,startVisible:!0,touchFrameSkip:!0,isTouch:function(){return!window.matchMedia("(hover: hover) and (pointer: fine)").matches}},card:{control:"spin",aspect:1,width:1080,height:1080,scale:.85,posY:5,dustOnTouch:!0,overlay:"hide",visibleThreshold:0,startVisible:!1,touchFrameSkip:!1,isTouch:function(){return!1}}};function gt(r,n){let t=!1,e=null;return cn(bo).then(function(){return new Promise(function(o){requestAnimationFrame(function(){setTimeout(o,0)})})}).then(function(){if(t)return;let o=Po[n];e=En(r,Object.assign({},o,{isTouch:o.isTouch(),hitEl:n==="home"?function(){return r.closest('[data-flip-element="target"]')||r}:null}))}),function(){t=!0,e&&e()}}function Sn(r){let n=r.querySelector("#logo-canvas-container");return n?n.closest('[data-flip-element="target"]')?gt(n,"home"):Re(n,function(){return gt(n,"case")}):void 0}function An(r){let n=r.querySelector("#axion-card");if(n)return Re(n,function(){return gt(n,"card")})}function wn(r){let n=document.querySelector("[data-load-wrap]");if(!n)return null;J.stop();let t=n.querySelector("[data-load-bg]"),e=n.querySelector("[data-load-progress]"),o=n.querySelector("[data-load-logo]"),i=Array.from(n.querySelectorAll("[data-load-text]")),a=Array.from(n.querySelectorAll("[data-load-reset]:not([data-load-text])")),s=gsap.timeline({defaults:{ease:"loader",duration:3}}).set(n,{display:"block"}).to(e,{scaleX:1}).to(o,{clipPath:"inset(0% 0% 0% 0%)"},"<").to(n.querySelector(".loader__text-wrap"),{autoAlpha:0,duration:.5}).to(e,{scaleX:0,transformOrigin:"right center",duration:.5},"<").add("hideContent","<").fromTo(n,{clipPath:"polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)"},{clipPath:"polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",duration:.9,ease:ve},"hideContent").set(n,{display:"none"}).call(()=>{sessionStorage.setItem("visited","1")});if(a.length&&s.set(a,{autoAlpha:1},0),i.length>=2){let l=new SplitText(i[0],{type:"lines,chars",mask:"lines",aria:"hidden"}),c=new SplitText(i[1],{type:"lines,chars",mask:"lines",aria:"hidden"});gsap.set([l.chars,c.chars],{autoAlpha:0,yPercent:125}),gsap.set(i,{autoAlpha:1}),s.to(l.chars,{autoAlpha:1,yPercent:0,duration:.6,stagger:{each:.02}},0),s.to(l.chars,{autoAlpha:0,yPercent:-125,duration:.4,stagger:{each:.02}},">+=0.4"),s.to(c.chars,{autoAlpha:1,yPercent:0,duration:.6,stagger:{each:.02}},"<"),s.to(c.chars,{autoAlpha:0,yPercent:-125,duration:.4,stagger:{each:.02}},"hideContent-=0.5")}return s}var te={duration:.8,ease:"expo.out"},ht=.08,To={dark:{bar:"#000000",text:"#FFFFFF",hoverText:"#000000"},light:{bar:"#E5E5E5",text:"#000000",hoverText:"#000000"}},Rn={right:{prop:"scaleX",origin:"left center"},left:{prop:"scaleX",origin:"right center"},up:{prop:"scaleY",origin:"center bottom"},down:{prop:"scaleY",origin:"center top"}};function Cn(r,n){var t=(1-n)*100+"%";return r==="left"?"inset(0% 0% 0% "+t+")":r==="up"?"inset("+t+" 0% 0% 0%)":r==="down"?"inset(0% 0% "+t+" 0%)":"inset(0% "+t+" 0% 0%)"}function yo(r,n){var t=document.createElement("div");return t.className="highlight-marker-bar",Object.assign(t.style,{backgroundColor:r,transformOrigin:n}),t}function Mn(r){var n=r.querySelectorAll("[data-highlight-marker-reveal]");if(!n.length)return function(){};var t=[],e=window.matchMedia("(hover: hover) and (pointer: fine)").matches;return n.forEach(function(o){var i=o.getAttribute("data-marker-direction")||"right",a=o.getAttribute("data-marker-theme")||"#000000",s=o.getAttribute("data-marker-scroll-start")||"top 90%",l=a.startsWith("--")&&getComputedStyle(document.body).getPropertyValue(a).trim()||a,c=Rn[i]||Rn.right,u=To[o.getAttribute("data-highlight-marker-reveal")]||null;u&&(l=u.bar);var d=o.closest("[data-cursor-label]"),g={timeline:null,scrollTrigger:null,split:null,listeners:[]},m=!1,b=SplitText.create(o,{type:"lines",linesClass:"highlight-marker-line",aria:"none",autoSplit:!0,onSplit:function(f){g.timeline&&g.timeline.kill(),g.scrollTrigger&&g.scrollTrigger.kill(),o.querySelectorAll(".highlight-marker-bar").forEach(function(R){R.remove()}),g.listeners.forEach(function(R){R.el.removeEventListener(R.type,R.fn)}),g.listeners=[],m=!1;var E=f.lines,v=gsap.timeline({paused:!0,onComplete:function(){m=!0}});if(E.forEach(function(R,N){gsap.set(R,{position:"relative",overflow:"hidden"});var B=yo(l,c.origin);gsap.set(B,{[c.prop]:0}),R.appendChild(B),u&&(gsap.set(R,{zIndex:0,color:u.text}),gsap.set(B,{zIndex:-1})),v.to(B,{[c.prop]:1,duration:te.duration,ease:te.ease},N*ht);var q=function(){m&&(gsap.to(B,{[c.prop]:0,duration:te.duration,ease:te.ease}),u&&gsap.to(R,{color:u.hoverText,duration:te.duration,ease:te.ease}))},Y=function(){m&&(gsap.to(B,{[c.prop]:1,duration:te.duration,ease:te.ease}),u&&gsap.to(R,{color:u.text,duration:te.duration,ease:te.ease}))};!u&&e&&(R.addEventListener("mouseenter",q),R.addEventListener("mouseleave",Y),g.listeners.push({el:R,type:"mouseenter",fn:q},{el:R,type:"mouseleave",fn:Y}))}),g.timeline=v,d){v.kill();var A=o.querySelectorAll(".highlight-marker-bar");gsap.set(E,{clipPath:Cn(i,0)});var O=function(R){gsap.to(A,{[c.prop]:R,duration:te.duration,ease:te.ease,stagger:ht,overwrite:!0}),gsap.to(E,{clipPath:Cn(i,R),duration:te.duration,ease:te.ease,stagger:ht,overwrite:!0})},V=function(){O(1)},S=function(){O(0)};d.addEventListener("cursorlabel:enter",V),d.addEventListener("cursorlabel:leave",S),g.listeners.push({el:d,type:"cursorlabel:enter",fn:V},{el:d,type:"cursorlabel:leave",fn:S});return}var K=ScrollTrigger.create({trigger:o,start:s,once:!0,onEnter:function(){v.play()}});g.scrollTrigger=K}});g.split=b,t.push(g)}),function(){t.forEach(function(o){o.timeline&&o.timeline.kill(),o.scrollTrigger&&o.scrollTrigger.kill(),o.listeners.forEach(function(i){i.el.removeEventListener(i.type,i.fn)}),o.split&&o.split.revert()})}}function Fn(r){if(!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let n=.4,t=.4,e=5,o=r.querySelector("[data-cursor-marquee-status]");if(!o)return;let i=o.querySelectorAll("[data-cursor-marquee-text-target]"),a=r.querySelectorAll("[data-cursor-marquee-text]");if(!a.length)return;let s=gsap.quickTo(o,"x",{duration:t,ease:"power3"}),l=gsap.quickTo(o,"y",{duration:t,ease:"power3"}),c=null,u=d=>{s(d.clientX),l(d.clientY)};return window.addEventListener("pointermove",u,{passive:!0}),a.forEach(d=>{d.addEventListener("mouseenter",()=>{c&&clearTimeout(c);let g=d.getAttribute("data-cursor-marquee-text")||"",m=(g.length||1)/e;i.forEach(b=>{b.textContent=g,b.style.animationPlayState="running",b.style.animationDuration=m+"s"}),o.setAttribute("data-cursor-marquee-status","active")}),d.addEventListener("mouseleave",()=>{o.setAttribute("data-cursor-marquee-status","not-active"),c&&clearTimeout(c),c=setTimeout(()=>{i.forEach(g=>{g.style.animationPlayState="paused"})},n*1e3)})}),o.setAttribute("data-cursor-marquee-status","not-active"),function(){window.removeEventListener("pointermove",u),clearTimeout(c),gsap.killTweensOf(o)}}function zn(r){let n=[...r.querySelectorAll("video[autoplay]")];if(!n.length)return;let t=i=>{let a=i.play();a&&a.catch&&a.catch(function(){})},e=new IntersectionObserver(i=>{i.forEach(a=>{a.isIntersecting&&(a.target.preload="auto",e.unobserve(a.target))})},{rootMargin:"100% 0px"}),o=new IntersectionObserver(i=>{i.forEach(a=>{let s=a.target;a.isIntersecting?t(s):s.pause()})});return n.forEach(i=>{i.muted=!0,e.observe(i),o.observe(i)}),()=>{e.disconnect(),o.disconnect()}}function Ln(r){let n=r.querySelectorAll("[data-flip-element='wrapper']"),t=r.querySelector("[data-flip-element='target']");if(n.length<2||!t)return;let e;function o(){e&&(e.kill(),gsap.set(t,{clearProps:"all"})),e=gsap.timeline({scrollTrigger:{trigger:n[0],start:"center center",endTrigger:n[n.length-1],end:"center center",scrub:.25,onUpdate:function(s){window._flipProgress=s.progress}}}),n.forEach(function(s,l){let c=l+1;if(c<n.length){let u=n[c],d=u.getBoundingClientRect(),g=s.getBoundingClientRect(),m=d.top+window.pageYOffset+u.offsetHeight/2,b=g.top+window.pageYOffset+s.offsetHeight/2,f=m-b;e.add(Flip.fit(t,u,{duration:f,ease:"none"}))}})}o();let i,a=function(){clearTimeout(i),!ct()&&(i=setTimeout(function(){ct()||o()},100))};return window.addEventListener("resize",a),function(){clearTimeout(i),window.removeEventListener("resize",a),e&&e.kill(),window._flipProgress=0}}var Eo="150%";function So(r){let n=[];return r.querySelectorAll("textPath").forEach(function(t){let e=t.textContent;t.textContent="";for(let o of e){if(o===" "){t.append(" ");continue}let i=document.createElementNS("http://www.w3.org/2000/svg","tspan");i.textContent=o,t.append(i),n.push(i)}}),n}var Ve=new WeakMap;function Un(r){let n=r.querySelector('[data-circular-text="wrap"]');if(!n)return function(){};let t=Array.from(n.querySelectorAll('[data-circular-text="svg"] [data-circular-text="line"]'));if(!t.length)return function(){};let e=t.map(function(i){return Array.from(i.querySelectorAll("textPath")).map(function(a){return a.textContent})}),o=t.map(So);return o.forEach(function(i){gsap.set(i,{fillOpacity:0})}),Ve.set(r,{wrap:n,lines:t,lineChars:o}),function(){Ve.delete(r),t.forEach(function(i,a){i.querySelectorAll("textPath").forEach(function(s,l){s.textContent=e[a][l]})})}}function Dn(r,n){return r.lines.forEach(function(t,e){let o=r.lineChars[e];o.length&&n.fromTo(o,{fillOpacity:0},{fillOpacity:1,stagger:{amount:.7,from:"start"},duration:.7/o.length,ease:"steps(1)"},(parseFloat(t.dataset.at)||0)*.7)}),n}function _n(r,n){let t=Ve.get(r);return t&&n.contains(t.wrap)?Dn(t,gsap.timeline()):null}function kn(r){let n=Ve.get(r);if(!n||n.wrap.closest('[data-scroll-driven="wrap"]'))return function(){};let t=Dn(n,gsap.timeline({scrollTrigger:{trigger:n.wrap,start:"top top",end:"+="+Eo,pin:!0,scrub:!0}}));return function(){t.scrollTrigger&&t.scrollTrigger.kill(!0),t.kill()}}var qe="sine.inOut";var Ao=[{4:[30,480]},{5:[0,500],6:[60,460],7:[20,520]}],In="http://www.w3.org/2000/svg";function xt(r){let n=document.querySelector("[data-menu-status]"),t=n?n.getBoundingClientRect().bottom:0;return Math.max(window.innerHeight-r.offsetHeight,t)}function He(r,n){let t=document.createElementNS(In,"svg");t.setAttribute("aria-hidden","true"),t.setAttribute("fill","currentColor"),t.style.cssText="display:block;position:absolute;left:0;top:-100lvh;width:100%;height:calc(100% + 100lvh);overflow:hidden;pointer-events:none";let e=document.createElementNS(In,"path");t.appendChild(e),r.insertBefore(t,r.firstChild);let o={svg:t,blocks:n,lift:{v:0},liftPx:0},i={w:0,top:0},a=!0;o.mark=function(){a=!0},o.measure=function(){let u=r.getBoundingClientRect(),d=t.getBoundingClientRect();i.w=u.width,i.top=u.top-d.top,a=!0};let s=function(){let u=i.w/1360,d=(170*u).toFixed(2),g=o.lift.v*o.liftPx,m="";o.blocks.forEach(function(b){let f=Math.max(b.y,0),E=b.y+170-f;if(E<=0)return;let v=(b.x+(b.a||0)+(b.b||0))*u;m+="M"+v.toFixed(2)+" "+(i.top+f*u-(b.o?g:0)).toFixed(2)+"h"+d+"v"+(E*u).toFixed(2)+"h-"+d+"Z"}),e.getAttribute("d")!==m&&e.setAttribute("d",m)},l=function(){a&&(a=!1,s())},c=new ResizeObserver(o.measure);return c.observe(r),gsap.ticker.add(l),o.destroy=function(){c.disconnect(),gsap.ticker.remove(l),t.remove()},o}var me=170;function Ge(r){let n=r.fig,t=function(){return r.grid.clientWidth/1360},e=function(){return xt(r.trigger)},o=function(){let c=r.grid.getBoundingClientRect(),u=r.trigger.getBoundingClientRect();return Math.ceil(e()+(c.bottom-u.top))},i=r.liftAt||function(){return 0},a=function(){return i()+o()},s=gsap.timeline({paused:!0,onUpdate:n.mark});Ao.forEach(function(c,u){r.mBlocks.forEach(function([d,g]){if(g[u]===g[u+1])return;let[m,b]=c[g[u+1]];s.fromTo(n.blocks[d],{b:(g[u]-g[0])*170},{b:(g[u+1]-g[0])*170,duration:b,ease:qe,immediateRender:!1},me+m)})});let l={sx:t,liftEnd:a,closed:s};return r.before&&r.before(l),l.pin=ScrollTrigger.create({trigger:r.trigger,start:function(){return"clamp(top "+e()+"px)"},end:function(){return"+="+r.end(l)},pin:!0,onRefresh:function(){n.measure(),n.liftPx=o()}}),l.at=function(c){return function(){return l.pin.start+c()}},gsap.timeline({scrollTrigger:{trigger:r.trigger,start:l.at(i),end:l.at(a),scrub:!0}}).fromTo(n.lift,{v:0},{v:1,ease:"none",immediateRender:!1,onUpdate:n.mark}),ScrollTrigger.create({animation:s,trigger:r.trigger,start:l.at(function(){return a()-me*t()}),end:l.at(function(){return a()+(s.duration()-me)*t()}),scrub:.8}),l}function On(r,n){let t="rgb(255, 255, 255)";for(let a=n.parentElement;a;a=a.parentElement){let s=getComputedStyle(a).backgroundColor;if(s&&s!=="transparent"&&s!=="rgba(0, 0, 0, 0)"){t=s;break}}let e=document.createElement("div");e.setAttribute("aria-hidden","true"),e.style.cssText="position:absolute;inset:0;pointer-events:none;overflow:hidden";let o=document.createElement("div");o.style.cssText="position:absolute;left:75%;top:50%;border-radius:50%;background:"+t,e.appendChild(o),r.appendChild(e);let i=function(){let a=Math.ceil(Math.hypot(r.clientWidth*.75,r.clientHeight*.5))+2;o.style.width=o.style.height=2*a+"px",o.style.margin=-a+"px 0 0 "+-a+"px"};return i(),gsap.set(o,{scale:0}),{el:e,disc:o,size:i}}var We=[[0,[0,1]],[0,[1,1]],[0,[2,4,4,4]],[0,[3,6,6,6]],[0,[2,4,4,5]],[0,[3,6,6,7]],[1,[0,0]],[1,[1,2]],[1,[2,3,4,4]],[1,[3,5,5,5]],[1,[3,7,7,7]],[1,[3,5,5,6]],[2,[0,0]],[2,[1,2]],[2,[2,3,4,4]],[2,[3,5,5,5]],[2,[3,7,7,7]],[2,[3,5,5,6]],[3,[0,1]],[3,[1,1]],[3,[2,3,4,4]],[3,[3,5,5,5]],[3,[3,7,7,7]],[3,[3,5,5,6]]],wo=1,qn={stagger:40},Ro={1:[130,480],2:[110,500],3:[50,560],4:[90,540],5:[20,600],6:[50,580],7:[0,620]},Ne={duration:935,ease:"sine.in"},Me={at:.6,duration:170,stagger:40,ease:"expo.out"},Co=100,Mo=680,bt=new WeakMap;function Hn(r){let n=r.querySelector('[data-scroll-driven="wrap"]'),t=n&&n.querySelector('[data-scroll-driven="stage"]');if(!t||getComputedStyle(n).display==="none")return function(){};let e=On(t,n),o=e.el,i=e.disc,a=e.size,s=He(t,We.map(function([,d]){return{x:d[0]*170,y:-170,a:0,b:0,o:d.length===2}})),l=r.querySelector('[data-scroll-driven="image"]'),c=Array.from(n.querySelectorAll('[data-scroll-driven="om"]')).map(function(d){return SplitText.create(d,{type:"lines",mask:"lines",aria:"none"})}),u=c.flatMap(function(d){return d.lines});return gsap.set(u,{yPercent:110}),bt.set(r,{wrap:n,stage:t,fig:s,image:l,reveal:o,disc:i,sizeDisc:a,omLines:u}),function(){bt.delete(r),s.destroy(),o.remove(),c.forEach(function(d){d.revert()})}}function Gn(r){let n=bt.get(r);if(!n)return function(){};let t=n.fig,e=t.mark,o=gsap.context(function(){let i=function(){return xt(n.wrap)},a=function(){return Math.ceil(i())*(n.image?2:1)},s,l,c=0,u=0,d=Ge({trigger:n.wrap,grid:n.stage,fig:t,mBlocks:We.map(function([,v],A){return[A,v.slice(1)]}).filter(function([,v]){return v.length===3}),liftAt:function(){return a()+Mo*n.stage.clientWidth/1360},before:function(v){c=v.closed.duration(),s=gsap.timeline({paused:!0}),s.fromTo(n.disc,{scale:0},{scale:1,duration:Ne.duration,ease:Ne.ease,immediateRender:!1},0),n.omLines.length&&s.fromTo(n.omLines,{yPercent:110},{yPercent:0,duration:Me.duration,stagger:Me.stagger,ease:Me.ease,immediateRender:!1},Me.at*Ne.duration),u=c-me+Me.at*Ne.duration+Co,l=_n(r,n.wrap),l&&l.pause()},end:function(v){let A=v.liftEnd()+(Math.max(v.closed.duration(),c+s.duration())-me)*v.sx();return l?Math.max(A,v.liftEnd()+u*v.sx()+1.5*window.innerHeight):A}}),g=d.sx,m=d.at,b=d.pin,f=function(){return window.innerHeight*wo-i()};[0,1,2,3].forEach(function(v){let A=gsap.timeline({onUpdate:e,scrollTrigger:{trigger:n.wrap,start:function(){return b.start-f()+v*qn.stagger*g()},end:function(){return b.start-(3-v)*qn.stagger*g()},scrub:!0}});We.forEach(function([O,V],S){V[0]===v&&A.fromTo(t.blocks[S],{y:-170},{y:O*170,duration:1,ease:qe,immediateRender:!1},0)})}),n.image&&gsap.timeline({scrollTrigger:{trigger:n.wrap,start:function(){return b.start},end:m(a),scrub:!0,invalidateOnRefresh:!0}}).fromTo(n.image,{y:0},{y:function(){return Math.ceil(i())},ease:"power1.out",immediateRender:!1});let E=gsap.timeline({onUpdate:e});We.forEach(function([,v],A){if(v[0]===v[1])return;let[O,V]=Ro[v[1]];E.fromTo(t.blocks[A],{a:0},{a:(v[1]-v[0])*170,duration:V,ease:qe,immediateRender:!1},O)}),ScrollTrigger.create({animation:E,trigger:n.wrap,start:m(a),end:m(function(){return a()+E.duration()*g()}),scrub:.8}),ScrollTrigger.create({animation:s,trigger:n.wrap,start:m(function(){return d.liftEnd()+(c-me)*g()}),end:m(function(){return d.liftEnd()+(c-me+s.duration())*g()}),scrub:!0,onRefresh:n.sizeDisc}),l&&ScrollTrigger.create({animation:l,trigger:n.wrap,start:m(function(){return d.liftEnd()+u*g()}),end:m(function(){return d.liftEnd()+u*g()+1.5*window.innerHeight}),scrub:.8})});return function(){o.revert()}}var oe=1920,ce=1080,Pt="#E5E5E5",Tt="#000000",Nn="http://www.w3.org/2000/svg";function Wn(r){let n=r.querySelector("[data-house]");if(!n)return;let t=document.createElementNS(Nn,"svg");t.setAttribute("viewBox",`0 0 ${oe} ${ce}`),t.setAttribute("preserveAspectRatio","none"),t.setAttribute("aria-hidden","true"),t.style.cssText="display:block;width:100%;height:100%;";let e=(U,C)=>{let M=document.createElementNS(Nn,U);return M.setAttribute("fill",C),t.appendChild(M),M},o=e("polygon",Pt),i=e("polygon",Tt),a=e("rect",Tt),s=e("rect",Pt),l=e("rect",Pt),c=e("rect",Tt);[a,s,l,c].forEach(U=>U.setAttribute("shape-rendering","crispEdges")),n.appendChild(t);let u=(U,C,M,G,j)=>{U.setAttribute("x",C),U.setAttribute("y",M),U.setAttribute("width",Math.max(0,G)),U.setAttribute("height",Math.max(0,j))},d={x:oe*(2/3),y:ce*(1/3)},g=.1,m=.9,b={x:d.x,y:d.y},f={x:d.x,y:d.y},E={x:d.x,y:d.y},v=!1,A=()=>gsap.to(E,{x:gsap.utils.random(oe*.327,oe*.807),duration:gsap.utils.random(4,7),ease:"sine.inOut",onComplete:A}),O=()=>gsap.to(E,{y:gsap.utils.random(ce*.193,ce*.673),duration:gsap.utils.random(2,4),ease:"sine.inOut",onComplete:O});A(),O();function V(){let U=gsap.utils.clamp(oe*g,oe*m,b.x),C=oe-U,M=gsap.utils.clamp(ce*g,ce*m,b.y),G=ce-M;o.setAttribute("points",`0,${M} ${U},0 ${oe},${M} ${oe},${ce} 0,${ce}`),i.setAttribute("points",`${oe},${M} ${U},0 ${U},${M}`),u(a,0,M,U,G);let j=U*.25,y=G*(2/3);u(s,U/2-j/2,M+G-y,j,y),u(l,U,M,C,G);let F=C*.5,z=G/3;u(c,U+C/2-F/2,M+G/2-z/2,F,z)}let S=.1,K=.03;function R(){let C=1-Math.pow(1-(v?S:K),gsap.ticker.deltaRatio(60)),M=v?f:E;b.x+=(M.x-b.x)*C,b.y+=(M.y-b.y)*C,V()}let N=(U,C)=>{let M=n.getBoundingClientRect();!M.width||!M.height||(f.x=gsap.utils.clamp(0,oe,(U-M.left)/M.width*oe),f.y=gsap.utils.clamp(0,ce,(C-M.top)/M.height*ce),v=!0)},B=()=>{v=!1},q=(U,C)=>{let M=n.getBoundingClientRect();U>=M.left&&U<=M.right&&C>=M.top&&C<=M.bottom?N(U,C):B()},w=window.matchMedia("(hover: hover) and (pointer: fine)").matches?he(q):null,T=U=>{let C=U.touches[0];C&&N(C.clientX,C.clientY)},x={passive:!0};n.addEventListener("touchstart",T,x),n.addEventListener("touchmove",T,x),n.addEventListener("touchend",B,x),n.addEventListener("touchcancel",B,x);let p=!1,L=()=>{p||(p=!0,gsap.ticker.add(R))},_=()=>{p&&(p=!1,gsap.ticker.remove(R))},I=ScrollTrigger.create({trigger:n,start:"top bottom",end:"bottom top",onToggle:U=>U.isActive?L():_()});return V(),L(),function(){_(),I.kill(),gsap.killTweensOf(E),w&&w(),n.removeEventListener("touchstart",T,x),n.removeEventListener("touchmove",T,x),n.removeEventListener("touchend",B,x),n.removeEventListener("touchcancel",B,x),t.remove()}}var Fo=4.1343749999999995,zo=[175/255,175/255,175/255],Xn=5e3,Lo=5e3,Uo=[[1,0],[0,1],[-1,0],[0,-1]],Do=[[0,0,0],[.1,1,0],[.2,1,0],[.3,1,1],[.4,0,1],[1,0,1]],_o=[[0,0,0],[.1,1,0],[.2,1,1],[.3,1,1],[.4,0,1],[1,0,1]];function ko(r){let n=r;for(let t=0;t<6;t++){let e=1.26*n*(1-n)*(1-n)+1.7399999999999998*n*n*(1-n)+n*n*n-r,o=3*.42*(1-n)*(1-3*n)+3*.58*n*(2-3*n)+3*n*n;if(Math.abs(e)<1e-5||o===0)break;n-=e/o}return 3*n*n*(1-n)+n*n*n}function Io(r,n,t){for(let e=1;e<r.length;e++)if(n<=r[e][0]){let o=r[e-1],i=r[e],a=ko((n-o[0])/(i[0]-o[0]));t[0]=o[1]+(i[1]-o[1])*a,t[1]=o[2]+(i[2]-o[2])*a;return}t[0]=r[r.length-1][1],t[1]=r[r.length-1][2]}var Yn=(r,n)=>{if(r<0||n<0||r>=20||n>=20)return!1;let t=20/2;return Math.hypot(r+.5-t,n+.5-t)<=t};function Oo(){let r=[];for(let n=0;n<20;n++)for(let t=0;t<20;t++){if(!Yn(t,n))continue;let e=Uo.filter(i=>Yn(t+i[0],n+i[1])),o=e[Math.floor(Math.random()*e.length)];r.push({cx:185+t*31.5+27.5625/2,cy:185+n*31.5+27.5625/2,dx:o[0],dy:o[1],delay:Math.floor(Math.random()*Lo)})}return r}var Bo=`#version 300 es
in vec2 aCorner; in vec3 aDot;            // corner of a unit quad; dot center (px) + radius (px)
uniform vec2 uSize;
out vec2 vLocal; out float vR;
void main() {
  vec2 p = aDot.xy + aCorner * (aDot.z + 1.0);
  vLocal = aCorner * (aDot.z + 1.0); vR = aDot.z;
  gl_Position = vec4(p / uSize * 2.0 - 1.0, 0.0, 1.0);
  gl_Position.y = -gl_Position.y;
}`,Vo=`#version 300 es
precision highp float;
in vec2 vLocal; in float vR; out vec4 o;
void main() {
  float a = clamp(vR - length(vLocal) + 0.5, 0.0, 1.0);   // antialiased circle edge
  o = vec4(a, 0.0, 0.0, a);
}`,Kn=`#version 300 es
in vec2 aPos; out vec2 vUv;
void main() { vUv = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }`,qo=`#version 300 es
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
}`,Ho=`#version 300 es
precision highp float;
in vec2 vUv; out vec4 o;
uniform sampler2D uTex; uniform vec3 uBg;
void main() {
  float a = clamp(20.0 * texture(uTex, vUv).r - 10.0, 0.0, 1.0);   // feColorMatrix alpha row: 0 0 0 20 \u221210
  o = vec4(mix(uBg, vec3(0.0), a), 1.0);                            // black dots over the grey background
}`;function yt(r,n,t){let e=r.createProgram();return[[r.VERTEX_SHADER,n],[r.FRAGMENT_SHADER,t]].forEach(([o,i])=>{let a=r.createShader(o);r.shaderSource(a,i),r.compileShader(a),r.attachShader(e,a)}),r.linkProgram(e),e}function jn(r,n,t){let e=r.createTexture();r.bindTexture(r.TEXTURE_2D,e),r.texImage2D(r.TEXTURE_2D,0,r.RGBA8,n,t,0,r.RGBA,r.UNSIGNED_BYTE,null),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE);let o=r.createFramebuffer();return r.bindFramebuffer(r.FRAMEBUFFER,o),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,e,0),{tex:e,fb:o}}function Go(r){let n=document.createElement("canvas");n.className="pulse-dots__canvas",n.setAttribute("aria-hidden","true"),n.style.cssText="display:block;width:100%;height:100%;";let t=n.getContext("webgl2",{antialias:!1,alpha:!1,premultipliedAlpha:!1});if(!t)return null;r.appendChild(n);let e=Oo(),o=e.length*2,i=new Float32Array(o*3),a=yt(t,Bo,Vo),s=yt(t,Kn,qo),l=yt(t,Kn,Ho),c={size:t.getUniformLocation(a,"uSize"),weights:t.getUniformLocation(s,"uWeights"),taps:t.getUniformLocation(s,"uTaps"),blurTex:t.getUniformLocation(s,"uTex"),dir:t.getUniformLocation(s,"uDir"),outTex:t.getUniformLocation(l,"uTex"),bg:t.getUniformLocation(l,"uBg")},u=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,u),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW);let d=t.createBuffer(),g=t.createVertexArray();t.bindVertexArray(g);let m=t.getAttribLocation(a,"aCorner");t.bindBuffer(t.ARRAY_BUFFER,u),t.enableVertexAttribArray(m),t.vertexAttribPointer(m,2,t.FLOAT,!1,0,0),m=t.getAttribLocation(a,"aDot"),t.bindBuffer(t.ARRAY_BUFFER,d),t.bufferData(t.ARRAY_BUFFER,i.byteLength,t.DYNAMIC_DRAW),t.enableVertexAttribArray(m),t.vertexAttribPointer(m,3,t.FLOAT,!1,0,0),t.vertexAttribDivisor(m,1);let b=t.createVertexArray();t.bindVertexArray(b),[s,l].forEach(p=>{let L=t.getAttribLocation(p,"aPos");t.bindBuffer(t.ARRAY_BUFFER,u),t.enableVertexAttribArray(L),t.vertexAttribPointer(L,2,t.FLOAT,!1,0,0)}),t.bindVertexArray(null);let f=0,E=0,v=1,A=null,O=null,V=new Float32Array(64),S=1;function K(){let p=Math.min(window.devicePixelRatio||1,2),L=Math.max(1,Math.round(r.clientWidth*p)),_=Math.max(1,Math.round(r.clientHeight*p));if(L===f&&_===E)return;f=L,E=_,n.width=f,n.height=E,v=f/1e3,[A,O].forEach(C=>{C&&(t.deleteTexture(C.tex),t.deleteFramebuffer(C.fb))}),A=jn(t,f,E),O=jn(t,f,E);let I=Fo*v;S=Math.min(64,Math.ceil(I*3)+1);let U=0;V=new Float32Array(64);for(let C=0;C<S;C++)V[C]=Math.exp(-(C*C)/(2*I*I)),U+=C===0?V[C]:2*V[C];for(let C=0;C<S;C++)V[C]/=U}let R=[0,0];function N(p){K();let L=0;for(let _ of e)for(let I of[Do,_o]){let U=(p+_.delay)%Xn/Xn;Io(I,U,R),i[L++]=(_.cx+_.dx*R[1]*31.5)*v,i[L++]=(_.cy+_.dy*R[1]*31.5)*v,i[L++]=27.5625/2*R[0]*v}t.viewport(0,0,f,E),t.bindFramebuffer(t.FRAMEBUFFER,A.fb),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.useProgram(a),t.uniform2f(c.size,f,E),t.bindVertexArray(g),t.bindBuffer(t.ARRAY_BUFFER,d),t.bufferSubData(t.ARRAY_BUFFER,0,i),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,o),t.disable(t.BLEND),t.useProgram(s),t.bindVertexArray(b),t.uniform1fv(c.weights,V),t.uniform1i(c.taps,S),t.activeTexture(t.TEXTURE0),t.uniform1i(c.blurTex,0),t.bindFramebuffer(t.FRAMEBUFFER,O.fb),t.bindTexture(t.TEXTURE_2D,A.tex),t.uniform2f(c.dir,1/f,0),t.drawArrays(t.TRIANGLE_STRIP,0,4),t.bindFramebuffer(t.FRAMEBUFFER,A.fb),t.bindTexture(t.TEXTURE_2D,O.tex),t.uniform2f(c.dir,0,1/E),t.drawArrays(t.TRIANGLE_STRIP,0,4),t.bindFramebuffer(t.FRAMEBUFFER,null),t.useProgram(l),t.bindTexture(t.TEXTURE_2D,A.tex),t.uniform1i(c.outTex,0),t.uniform3fv(c.bg,zo),t.drawArrays(t.TRIANGLE_STRIP,0,4)}let B=window.matchMedia("(prefers-reduced-motion: reduce)").matches,q=0,Y=!1,w=performance.now();function T(p){q=requestAnimationFrame(T),N(p-w)}let x=new IntersectionObserver(p=>{Y=p[0].isIntersecting,cancelAnimationFrame(q),Y&&!B?q=requestAnimationFrame(T):Y&&N(0)},{threshold:0});return x.observe(r),N(0),()=>{x.disconnect(),cancelAnimationFrame(q);let p=t.getExtension("WEBGL_lose_context");p&&p.loseContext(),n.remove()}}function $n(r){let n=r.querySelectorAll("[data-pulse-dots]");if(!n.length)return;let t=[];return n.forEach(e=>{let o=Go(e);o&&t.push(o)}),()=>t.forEach(e=>e())}var Xe=`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision mediump float;in vec3 aVertexPosition;
in vec2 aTextureCoord;uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;out vec2 vTextureCoord;
out vec3 vVertexPosition;void main() {
gl_Position = uPMatrix * uMVMatrix * vec4(aVertexPosition, 1.0);
vTextureCoord = aTextureCoord;
}`,Zn=`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision mediump float;in vec3 aVertexPosition;
in vec2 aTextureCoord;uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
uniform mat4 uTextureMatrix;out vec2 vTextureCoord;
out vec3 vVertexPosition;void main() {
gl_Position = uPMatrix * uMVMatrix * vec4(aVertexPosition, 1.0);
vTextureCoord = (uTextureMatrix * vec4(aTextureCoord, 0.0, 1.0)).xy;
}`,Jn=`#version 300 es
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
}`,Qn=[`#version 300 es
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
}`],er=`#version 300 es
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
}`,tr=`#version 300 es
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
}fragColor = color;}`,nr=`#version 300 es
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
}`,rr=[`#version 300 es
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
fragColor = color;}`],or=[`#version 300 es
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
}`],ir=`#version 300 es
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
}`;var Et=60,Wo=1.5,Xo=1,ar=150,St=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);function sr(r){let n=r.querySelector("[data-dots-fx]");if(!n||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let t=document.createElement("canvas");t.setAttribute("aria-hidden","true"),Object.assign(t.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block"}),getComputedStyle(n).position==="static"&&(n.style.position="relative"),n.appendChild(t);let e=t.getContext("webgl2",{antialias:!1,alpha:!1,premultipliedAlpha:!1});if(!e){t.remove();return}let o=!!e.getExtension("EXT_color_buffer_float"),i=e.getExtension("KHR_parallel_shader_compile");function a(y,F){let z=e.createShader(y);return e.shaderSource(z,F),e.compileShader(z),z}let s=[];function l(y,F=Zn){let z=e.createProgram(),W=a(e.VERTEX_SHADER,F),Q=a(e.FRAGMENT_SHADER,y);e.attachShader(z,W),e.attachShader(z,Q),e.bindAttribLocation(z,0,"aVertexPosition"),e.bindAttribLocation(z,1,"aTextureCoord"),e.linkProgram(z);let Z={p:z,v:W,f:Q,loc:{}};return s.push(Z),Z}function c(y){let{p:F,v:z,f:W}=y;e.getProgramParameter(F,e.LINK_STATUS)||console.error("[dots-fx]",e.getProgramInfoLog(F),e.getShaderInfoLog(z),e.getShaderInfoLog(W));let Q=e.getProgramParameter(F,e.ACTIVE_UNIFORMS);for(let Z=0;Z<Q;Z++){let H=e.getActiveUniform(F,Z);y.loc[H.name]=e.getUniformLocation(F,H.name)}e.deleteShader(z),e.deleteShader(W)}let u={bg:l(Jn,Xe),shapes:Qn.map(y=>l(y,er)),trailSim:l(nr,Xe),trail:l(tr),blur:rr.map(y=>l(y)),bloom:or.map(y=>l(y)),gmap:l(ir,Xe)},d=e.createVertexArray();e.bindVertexArray(d);let g=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,g),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,3,e.FLOAT,!1,0,0);let m=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,m),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,0,0);let b=[];function f(y,F,z=!1){let W=e.createTexture();e.bindTexture(e.TEXTURE_2D,W),z&&o?e.texImage2D(e.TEXTURE_2D,0,e.RGBA16F,y,F,0,e.RGBA,e.HALF_FLOAT,null):e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,y,F,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);let Q=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,Q),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,W,0),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT);let Z={tex:W,fb:Q,w:y,h:F};return b.push(Z),Z}function E(){b.forEach(y=>{e.deleteTexture(y.tex),e.deleteFramebuffer(y.fb)}),b.length=0}function v(y,F,z,W){e.useProgram(y.p);let Q=F?F.w:t.width,Z=F?F.h:t.height;e.bindFramebuffer(e.FRAMEBUFFER,F?F.fb:null),e.viewport(0,0,Q,Z);let H=y.loc;H.uMVMatrix&&e.uniformMatrix4fv(H.uMVMatrix,!1,St),H.uPMatrix&&e.uniformMatrix4fv(H.uPMatrix,!1,St),H.uTextureMatrix&&e.uniformMatrix4fv(H.uTextureMatrix,!1,St),H.uResolution&&e.uniform2f(H.uResolution,Q,Z),H.uArtboardResolution&&e.uniform2f(H.uArtboardResolution,1920,1920),H.uAspectRatio&&e.uniform1f(H.uAspectRatio,1),H.uMousePos&&e.uniform2f(H.uMousePos,A.x,A.y),H.uIsMask&&e.uniform1i(H.uIsMask,0),H.uParentTrackMouse&&e.uniform1f(H.uParentTrackMouse,0);let be=0;Object.keys(z).forEach(le=>{H[le]&&(e.activeTexture(e.TEXTURE0+be),e.bindTexture(e.TEXTURE_2D,z[le].tex),e.uniform1i(H[le],be),be++)}),Object.keys(W||{}).forEach(le=>{if(!H[le])return;let Pe=W[le];Array.isArray(Pe)?e.uniform2f(H[le],Pe[0],Pe[1]):e.uniform1f(H[le],Pe)}),e.drawArrays(e.TRIANGLE_STRIP,0,4)}let A={x:.5,y:.5},O={x:.5,y:.5},V=0,S=null,K=0;function R(){E();let y=Math.min(Wo,window.devicePixelRatio||1),F=Math.max(1,Math.round(n.clientWidth*y)),z=Math.max(1,Math.round(n.clientHeight*y));t.width=F,t.height=z;let W=H=>[Math.max(1,Math.round(F*H)),Math.max(1,Math.round(z*H))];S={a:f(F,z),b:f(F,z),pp:[f(...W(.5),!0),f(...W(.5),!0)],trail:f(F,z),blur1:f(...W(1)),blur2:f(...W(1)),blur3:f(...W(1)),blur4:f(...W(1)),bth:f(...W(1)),bd1:f(...W(1)),bd2:f(...W(1)),bs1:f(...W(1)),bs2:f(...W(1)),bloom:f(F,z)},v(u.bg,S.a,{});let Q=S.a,Z=S.b;u.shapes.forEach(H=>{v(H,Z,{uBgTexture:Q});let be=Q;Q=Z,Z=be}),S.base=Q,K=0}function N(){if(!S)return;let y=S.pp[K],F=S.pp[1-K];v(u.trailSim,F,{uPingPongTexture:y},{uTime:V,uPreviousMousePos:[O.x,O.y]}),K=1-K,v(u.trail,S.trail,{uTexture:S.base,uPingPongTexture:F}),v(u.blur[0],S.blur1,{uTexture:S.trail}),v(u.blur[1],S.blur2,{uTexture:S.blur1}),v(u.blur[2],S.blur3,{uTexture:S.blur2}),v(u.blur[3],S.blur4,{uTexture:S.blur3});let z=S.blur4;v(u.bloom[0],S.bth,{uTexture:z}),v(u.bloom[1],S.bd1,{uTexture:S.bth}),v(u.bloom[2],S.bd2,{uTexture:S.bd1,uBgTexture:z}),v(u.bloom[3],S.bs1,{uTexture:S.bd2}),v(u.bloom[4],S.bs2,{uTexture:S.bs1,uBgTexture:z}),v(u.bloom[5],S.bloom,{uTexture:S.bs2,uBgTexture:z}),v(u.gmap,null,{uTexture:S.bloom},{uTime:0}),O.x=A.x,O.y=A.y}let B=ar,Y=he((y,F)=>{let z=t.getBoundingClientRect();!z.width||!z.height||(A.x=(y-z.left)/z.width,A.y=1-(F-z.top)/z.height,B=0,L())}),w=null,T=0,x=!1;function p(y){if(!x||B>=ar){w=null;return}if(w=requestAnimationFrame(p),y-T<1e3/Et-1)return;let F=T?Math.min(y-T,100):1e3/Et;T=y,V+=Xo*(F/(1e3/Et)),N(),B++}function L(){C&&x&&!w&&(O.x=A.x,O.y=A.y,T=0,w=requestAnimationFrame(p))}let _=new IntersectionObserver(([y])=>{x=y.isIntersecting,x?L():w&&(cancelAnimationFrame(w),w=null)});_.observe(n);let I=null,U=new ResizeObserver(()=>{clearTimeout(I),I=setTimeout(()=>{C&&(R(),N())},60)});U.observe(n);let C=!1,M=null;function G(){M=null,s.forEach(c),C=!0,R(),N()}function j(){s.every(y=>e.getProgramParameter(y.p,i.COMPLETION_STATUS_KHR))?G():M=requestAnimationFrame(j)}return i?M=requestAnimationFrame(j):G(),function(){M&&cancelAnimationFrame(M),w&&cancelAnimationFrame(w),w=null,clearTimeout(I),_.disconnect(),U.disconnect(),Y(),E(),s.forEach(z=>e.deleteProgram(z.p)),e.deleteBuffer(g),e.deleteBuffer(m),e.deleteVertexArray(d);let F=e.getExtension("WEBGL_lose_context");F&&F.loseContext(),t.remove()}}var Yo="#BBC0C8",Ko="#FFFFFF";var At='"Suisseintl Book", Arial, sans-serif';var cr=[{r:650,start:-47.2},{r:625,start:-2.2},{r:600,start:147.8},{r:575,start:-32.2},{r:550,start:27.8}],jo=3,$o=1.325,Fe=5,Zo=.4,lr=20,Jo=2;function ur(r){let n=r.querySelectorAll("[data-text-rings]");if(!n.length)return;let t=[],e=gsap.parseEase("power1.inOut"),o=i=>{let a=(i%Fe+Fe)%Fe/Fe;return a<.4?1-e(a/.4):a<.6?0:e((a-.6)/.4)};return n.forEach(i=>{let a=(i.getAttribute("data-text")||"").trim();if(!a)return;let s=Array.from(Array(jo).fill(a).join(" ").toUpperCase()),l=window.matchMedia("(prefers-reduced-motion: reduce)").matches,c=document.createElement("canvas");c.setAttribute("aria-hidden","true"),Object.assign(c.style,{display:"block",width:"100%",height:"100%"}),i.appendChild(c);let u=c.getContext("2d"),d=[],g=0,m=new Map,b=2;function f(){u.font=`24px ${At}`,d=s.map(T=>u.measureText(T).width),g=(3363-d.reduce((T,x)=>T+x,0))/(s.length-1)}let E=null;function v(){m=new Map,u.font=`24px ${At}`;let w=24,T=24*.35,x=[...new Set(s)].filter(I=>I!==" ").map(I=>({ch:I,w:u.measureText(I).width})),p=Math.ceil((w+T+b*2)*A),L=0;x.forEach(I=>{I.sx=L,I.sw=Math.ceil((I.w+b*2)*A),L+=I.sw+2}),E=document.createElement("canvas"),E.width=Math.max(1,L),E.height=Math.max(1,p);let _=E.getContext("2d");_.font=`${24*A}px ${At}`,_.fillStyle=Ko,_.textBaseline="alphabetic",x.forEach(I=>{_.fillText(I.ch,I.sx+b*A,(b+w)*A),m.set(I.ch,{sx:I.sx,sw:I.sw,x:-I.w/2-b,y:-w-b,w:I.sw/A,h:p/A})})}let A=1;function O(){let w=Math.min(Jo,window.devicePixelRatio||1),T=i.clientWidth;c.width=Math.max(1,Math.round(T*w)),c.height=Math.max(1,Math.round(i.clientHeight*w)),A=c.width/1920}let V=0;function S(){u.setTransform(1,0,0,1,0,0),u.fillStyle=Yo,u.fillRect(0,0,c.width,c.height);let w=l?0:e(V%lr/lr)*Math.PI*2;cr.forEach((T,x)=>{let p=cr.length-1-x,L=l?0:o(V-Fe+p*Zo),_=g+L*$o*24,I=2*Math.PI*T.r,U=T.start*Math.PI/180+w,C=0;for(let M=0;M<s.length;M++){let G=d[M];if(C+G>I)break;let j=m.get(s[M]);if(j){let y=U+(C+G/2)/T.r,F=Math.cos(y),z=Math.sin(y);u.setTransform(-z*A,F*A,-F*A,-z*A,(960+T.r*F)*A,(960+T.r*z)*A),u.drawImage(E,j.sx,0,j.sw,E.height,j.x,j.y,j.w,j.h)}C+=G+_}})}let K=(w,T)=>{V+=T/1e3,S()},R=!1,N=()=>{!R&&!l&&(R=!0,gsap.ticker.add(K))},B=()=>{R&&(R=!1,gsap.ticker.remove(K))},q=new ResizeObserver(()=>{O(),v(),S()});q.observe(i),O(),f(),v(),S(),document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>{f(),v(),S()});let Y=ScrollTrigger.create({trigger:i,start:"top bottom",end:"bottom top",onToggle:w=>w.isActive?N():B()});Y.isActive&&N(),t.push(()=>{B(),Y.kill(),q.disconnect(),c.remove()})}),()=>t.forEach(i=>i())}var Ae={radius:4,ease:.12,followEase:.2,ragged:.6,maxSide:.85},dr=r=>{let n=Math.sin(r*127.1+311.7)*43758.5453;return n-Math.floor(n)},Qo=r=>{let n=Math.floor(r),t=r-n,e=t*t*(3-2*t);return dr(n)*(1-e)+dr(n+1)*e};function vr(r){let n=r.querySelector("[data-type-field]");if(!n||!window.matchMedia("(min-width: 992px) and (hover: hover) and (pointer: fine)").matches)return;let t=n.getAttribute("data-text");if(!t||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let e=n.parentElement,o=[],i=Array.from(t),a=[0];i.forEach((w,T)=>{w.trim()&&a.push(T+1)});let s=a.length-1,l=w=>i.slice(0,a[w]).join(""),c=0,u=18,d=0,g=0,m=0,b=-1e5,f=-1e5,E=!1,v=!1;function A(){n.textContent="";let w=getComputedStyle(n);c=parseFloat(w.paddingTop),u=parseFloat(w.lineHeight),d=n.offsetHeight;let T=Math.max(1,Math.floor((d-c-parseFloat(w.paddingBottom))/u)),x=document.createDocumentFragment(),p=[];for(let L=0;L<T;L++){let _=document.createElement("div");_.className="type-field__row",x.appendChild(_),p.push({el:_,cur:o[L]?o[L].cur:0,drawn:0})}n.appendChild(x),n.setAttribute("aria-hidden","true"),o=p}function O(w){let T=Math.max(0,Math.min(s,Math.round(w.cur)));T!==w.drawn&&(w.el.textContent=l(T),w.drawn=T)}function V(w,T){if(!o.length)return;let x=Math.min(T,50)/16.667,p=M=>1-Math.pow(1-M,x),L=J.scroll,_=Math.min(Math.max(g-L,0),m-L-d);f+=(b-_-c-f)*p(Ae.followEase);let I=Math.floor(f/u),U=L*.004,C=E&&b>=g-L&&b<=m-L;for(let M=0;M<o.length;M++){let G=o[M],j=Math.abs(M-I),y=0;if(C){if(j===0)y=s;else if(j<=Ae.radius){let F=1-j/(Ae.radius+1);y=1+Math.min(Ae.maxSide,F*(1-Ae.ragged/2+Ae.ragged*Qo(M*1.3+U)))*(s-1)}}G.cur+=(y-G.cur)*p(Ae.ease),O(G)}}function S(){v||(gsap.ticker.add(V),v=!0)}function K(){v&&(gsap.ticker.remove(V),v=!1)}let R=he((w,T)=>{f<-1e4&&(f=T),b=T,E=!0}),N=()=>{E=!1};document.documentElement.addEventListener("mouseleave",N),A();let B=ScrollTrigger.create({trigger:e,start:"top bottom",end:"bottom top",onRefresh(w){g=w.start+window.innerHeight,m=w.end},onToggle(w){w.isActive?S():K()}});B.isActive&&S();let q,Y=()=>{clearTimeout(q),q=setTimeout(()=>{Math.floor((n.offsetHeight-c-parseFloat(getComputedStyle(n).paddingBottom))/u)!==o.length&&(A(),ScrollTrigger.refresh())},150)};return window.addEventListener("resize",Y),function(){K(),clearTimeout(q),R(),document.documentElement.removeEventListener("mouseleave",N),window.removeEventListener("resize",Y),B.kill(),n.textContent="",n.removeAttribute("aria-hidden")}}var fr={duration:.5,ease:"power3"};function mr(r){let n=r.querySelectorAll("[data-cursor-label]");if(!n.length||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let t=[];if(n.forEach(e=>{let o=e.querySelector("[data-cursor-label-item]");if(!o)return;let i=gsap.quickTo(o,"x",fr),a=gsap.quickTo(o,"y",fr),s=0,l=0,c=!1,u=new ResizeObserver(()=>{s=o.offsetWidth,l=o.offsetHeight});u.observe(o),s=o.offsetWidth,l=o.offsetHeight;let g=he((b,f)=>{let E=e.getBoundingClientRect();if(!(b>=E.left&&b<=E.right&&f>=E.top&&f<=E.bottom)){c&&(c=!1,e.dispatchEvent(new CustomEvent("cursorlabel:leave")));return}let A=gsap.utils.clamp(0,Math.max(0,E.width-s),b-E.left-s/2),O=gsap.utils.clamp(0,Math.max(0,E.height-l),f-E.top-l/2);if(!c){c=!0,i(A,A),a(O,O),e.dispatchEvent(new CustomEvent("cursorlabel:enter"));return}i(A),a(O)}),m=()=>{c&&(c=!1,e.dispatchEvent(new CustomEvent("cursorlabel:leave")))};document.documentElement.addEventListener("mouseleave",m),t.push(()=>{g(),document.documentElement.removeEventListener("mouseleave",m),u.disconnect(),gsap.killTweensOf(o),gsap.set(o,{clearProps:"transform"})})}),!!t.length)return()=>t.forEach(e=>e())}var ei=["#555555","#727272","#838383","#B1B1B1","#D3D3D3","#E5E5E5"],ti=["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","0","1","2","3","4","5","6","7","8","9","<",">","%","&","@","!","#","$","^","*","(",")","-","_","+","=","{","}","[","]","|","\\",":",";",'"',"?","/","~","`"],ni="#FFFFFF";var pr="power3.out";function gr(r){let n=r.querySelectorAll("[data-scramble-hover] [data-split]");if(!n.length||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let t=[];return n.forEach(e=>{let o=[],i=[],a=[];function s(){if(i.length&&i[0].isConnected)return;let d=e.querySelectorAll(":scope > div > div");o=(d.length?[...d]:[e]).map(m=>SplitText.create(m,{type:"chars",aria:"none"})),i=o.flatMap(m=>m.chars),a=d.length?[...e.children].map(m=>({el:m,overflow:m.style.overflow})):[],i.forEach(m=>{m.dataset.orig=m.textContent})}function l(d){d.textContent=d.dataset.orig,d.style.border=""}let c=()=>{s(),a.forEach(g=>{g.el.style.overflow="visible"});let d=(i.length-1)/2;i.forEach((g,m)=>{gsap.to(g,{color:ni,ease:pr,duration:.3,delay:Math.abs(m-d)*.03,overwrite:"auto",onStart:()=>{let b=gsap.utils.random(["0","1"]),f=gsap.utils.random(["0","1","2"]);b==1&&(g.textContent=gsap.utils.random(ti)),f==1&&(g.style.border=`1px solid ${gsap.utils.random(ei)}`)}})})},u=()=>{if(!i.length)return;let d=getComputedStyle(e).color,g=(i.length-1)/2;a.forEach(m=>{m.el.style.overflow=m.overflow}),i.forEach((m,b)=>{gsap.to(m,{color:d,ease:pr,duration:.3,delay:Math.abs(b-g)*.03,overwrite:"auto",onStart:()=>l(m)})})};e.addEventListener("mouseenter",c),e.addEventListener("mouseleave",u),t.push(()=>{e.removeEventListener("mouseenter",c),e.removeEventListener("mouseleave",u),gsap.killTweensOf(i),o.forEach(d=>d.revert()),o=[],i=[],a=[]})}),()=>t.forEach(e=>e())}var ri=1,oi=1,ii=2,ai=[[1,0],[0,1],[2,1],[0,2],[2,2],[1,3]],hr=[[0,[4,4,4]],[0,[6,6,6]],[0,[4,4,5]],[0,[6,6,7]],[1,[3,4,4]],[1,[5,5,5]],[1,[7,7,7]],[1,[5,5,6]],[2,[3,4,4]],[2,[5,5,5]],[2,[7,7,7]],[2,[5,5,6]],[3,[3,4,4]],[3,[5,5,5]],[3,[7,7,7]],[3,[5,5,6]]],xr=new WeakMap;function br(r){let n=Array.from(r.querySelectorAll("[data-info-logo]"));if(!n.length)return function(){};let t=n.map(function(e){let o=hr.map(function([a,s]){return{x:s[0]*170,y:a*170,b:0,o:!1}}).concat(ai.map(function([a,s]){return{x:a*170,y:s*170,o:!0}})),i=He(e,o);return xr.set(e,i),i});return function(){t.forEach(function(e){e.destroy()})}}function Pr(r){let n=Array.from(r.querySelectorAll("[data-info-logo]"));if(!n.length)return function(){};let t=gsap.matchMedia();return t.add("(min-width: 1280px)",function(){n.filter(function(e){return e.getClientRects().length}).forEach(si)}),function(){t.revert()}}function si(r){let n=r.parentElement,t=xr.get(r);if(!t)return;let e=Array.from(r.querySelectorAll("[data-info-logo-layer]")),o=gsap.timeline({paused:!0}),i=0,a=Ge({trigger:n,grid:r,fig:t,mBlocks:hr.map(function([,s],l){return[l,s]}),before:function(s){i=s.closed.duration()-me,e.forEach(function(l,c){o.set(l,{visibility:"visible"},i+(ri+oi*c)*170)}),o.to({},{duration:e.length?ii*170:0},Math.max(o.duration(),i))},end:function(s){return s.liftEnd()+Math.max(o.duration(),i)*s.sx()}});e.length&&ScrollTrigger.create({animation:o,trigger:n,start:a.at(a.liftEnd),end:a.at(function(){return a.liftEnd()+o.duration()*a.sx()}),scrub:!0})}function wt(r,n){let t=null;X(Sn(r)),X(Wn(r)),X(gr(r)),X(Hn(r)),X(Un(r)),X(br(r)),X(An(r));let e=document.querySelector("[data-load-wrap]");return e&&(t=n&&!sessionStorage.getItem("visited")?wn(r):null,t?X(function(){t.kill()}):(gsap.set(e,{display:"none"}),gsap.set("[data-load-reset]",{autoAlpha:1}))),X(Mn(r)),X(Fn(r)),X(Ie(r)),ke(r),X(zn(r)),t}function Ye(r){if(X(ur(r)),X(Gn(r)),X(Pr(r)),X(kn(r)),r.querySelector("[data-flip-element]")){let n=gsap.matchMedia();n.add("(min-width: 992px)",()=>Ln(r)),X(()=>n.revert())}X(Re(r.querySelector("[data-type-field]"),()=>vr(r))),X(mr(r)),X(Re(r.querySelector("[data-pulse-dots]"),()=>$n(r))),X(sr(r)),ScrollTrigger.sort()}var ci={lines:{duration:.5,stagger:.05},words:{duration:.6,stagger:.06},chars:{duration:.4,stagger:.01}},Tr=new WeakMap;function Ke(r){return Promise.all(Tr.get(r)||[])}function je(r){var n=[],t=[];return Tr.set(r,t),r.querySelectorAll("[data-split]").forEach(function(e){var o=e.dataset.splitReveal||"lines",i=o==="lines"?"lines":o==="words"?"lines, words":"lines, words, chars";n.push(SplitText.create(e,{type:i,mask:"lines",linesClass:"line",autoSplit:!0,reduceWhiteSpace:!1,aria:o==="lines"?"none":"auto",deepSlice:!1,onSplit:function(a){gsap.set(e,{autoAlpha:1});var s=ci[o],l={yPercent:110,duration:s.duration,stagger:s.stagger,ease:"power3.out",force3D:!1};return e._splitInVP===void 0&&(e._splitInVP=ScrollTrigger.isInViewport(e)),e._splitInVP?(l.delay=.5,e._revealed||t.push(new Promise(function(c){e._revealed=c})),l.onComplete=function(){e._revealed()}):l.scrollTrigger={trigger:e,start:"clamp(top 75%)",once:!0},gsap.from(a[o],l)}}))}),function(){n.forEach(function(e){e.revert()})}}var wr=Kr(yr());var Er=window.matchMedia("(prefers-reduced-motion: reduce)"),Mt=.9;function Sr(r){let n=document.querySelector("[data-transition-wrap]"),t=n&&n.querySelector("[data-transition-dark]"),e=gsap.timeline({onComplete:()=>{r.remove(),n&&gsap.set(n,{clearProps:"zIndex"})}});if(Er.matches||!t)return e.set(r,{autoAlpha:0});e.set(n,{zIndex:2}),e.fromTo(t,{autoAlpha:0},{autoAlpha:_e,duration:Mt,ease:ve},0);let o=gsap.getProperty(r,"y");return e.fromTo(r,{y:o},{y:o-window.innerHeight*.25,duration:Mt,ease:ve},0),e.set(t,{autoAlpha:0}),e}function Ft(r,n,t="100vh"){let e=gsap.timeline();return Er.matches?e.set(r,{autoAlpha:1}):(e.set(r,{zIndex:3},0),e.fromTo(r,{y:t},{y:"0vh",duration:Mt,ease:ve},0)),e.add("pageReady"),e.call(function(){gsap.set(r,{clearProps:"zIndex"}),n(r)},null,"pageReady"),new Promise(o=>{e.call(o,null,"pageReady")})}function zt(r,n,t){let e=document.querySelector("[data-transition-wrap]"),o=e&&e.querySelector("[data-transition-dark]");e&&gsap.set(e,{zIndex:2}),gsap.set(r,{position:"relative"});let i=Ft(r,n,t);return document.documentElement.classList.add("is--entered"),i.then(function(){o&&gsap.set(o,{autoAlpha:0}),e&&gsap.set(e,{clearProps:"zIndex"})})}var we=null,Lt=!1;function Ut(r){gsap.set(r,{clearProps:"position,top,left,right,transform"}),window.scrollTo(0,0),J.scrollTo(0,{immediate:!0,force:!0}),J.resize()}function li(r){let n=r.querySelector("h1")||r;n.hasAttribute("tabindex")||n.setAttribute("tabindex","-1"),n.focus({preventScroll:!0})}var Ar={sync:!0,beforeLeave(r){Lt=ut({keepCurtain:!0}),J.stop(),we||(we=lt()),ScrollTrigger.getAll().forEach(function(n){n.kill(!1)}),gsap.set(r.current.container,{y:-window.scrollY}),window.scrollTo(0,0),J.scrollTo(0,{immediate:!0,force:!0})},beforeEnter(r){we||(we=lt()),gsap.set(r.next.container,{position:"fixed",top:0,left:0,right:0}),an(),wt(r.next.container,!1)},leave(r){return Sr(r.current.container,r.next.container)},enter(r){return Lt&&(nn(),Lt=!1),gsap.ticker.lagSmoothing(50,17),X(je(r.next.container)),Ft(r.next.container,Ut)},afterLeave(){we&&(we(),we=null)},afterEnter(r){return sn(r),Ke(r.next.container).then(function(){Ye(r.next.container),J.start(),ScrollTrigger.refresh(),li(r.next.container),gsap.delayedCall(0,function(){gsap.ticker.lagSmoothing(0)})})}};document.addEventListener("DOMContentLoaded",function(){barba.use(wr.default),barba.init({preventRunning:!0,timeout:7e3,prevent:function({el:r}){if(!r||!r.href)return!1;let n=new URL(r.href,location.href);return!!n.hash&&n.pathname===location.pathname},transitions:[{name:"default",...Ar,once(r){let n=document.querySelector("[data-menu-status]");rn(),on(),n&&(ke(n),Ie(n)),document.querySelector("[data-load-wrap]")||sessionStorage.setItem("visited","1");let t=r.next.container,e=wt(t,!0);e?(e.pause(0),requestAnimationFrame(function(){requestAnimationFrame(function(){gsap.ticker.lagSmoothing(50,17),e.play()})}),e.call(function(){let o=document.querySelector("[data-load-bg]");X(je(t)),zt(t,function(i){Ut(i),Ke(i).then(function(){Ye(i),ScrollTrigger.refresh(),gsap.delayedCall(0,function(){gsap.ticker.lagSmoothing(0),J.start()})})},o?o.offsetHeight:void 0)},null,"hideContent")):(J.stop(),requestAnimationFrame(function(){requestAnimationFrame(function(){gsap.ticker.lagSmoothing(50,17),X(je(t)),zt(t,function(o){Ut(o),Ke(o).then(function(){Ye(o),ScrollTrigger.refresh(),gsap.delayedCall(0,function(){gsap.ticker.lagSmoothing(0),J.start()})})})})}))}},{name:"self",...Ar}]}),window.addEventListener("pageshow",function(r){r.persisted&&ScrollTrigger.refresh()})});})();
