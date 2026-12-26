(()=>{var Fr=Object.create;var fn=Object.defineProperty;var zr=Object.getOwnPropertyDescriptor;var Lr=Object.getOwnPropertyNames;var Dr=Object.getPrototypeOf,kr=Object.prototype.hasOwnProperty;var Ur=(n,t)=>()=>(t||n((t={exports:{}}).exports,t),t.exports);var Ir=(n,t,r,e)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of Lr(t))!kr.call(n,o)&&o!==r&&fn(n,o,{get:()=>t[o],enumerable:!(e=zr(t,o))||e.enumerable});return n};var Hr=(n,t,r)=>(r=n!=null?Fr(Dr(n)):{},Ir(t||!n||!n.__esModule?fn(r,"default",{value:n,enumerable:!0}):r,n));var yr=Ur((an,sn)=>{(function(n,t){typeof an=="object"&&typeof sn!="undefined"?sn.exports=t():typeof define=="function"&&define.amd?define(t):(n||self).barbaPrefetch=t()})(an,function(){var n=window.requestIdleCallback||function(t){var r=Date.now();return setTimeout(function(){t({didTimeout:!1,timeRemaining:function(){return Math.max(0,50-(Date.now()-r))}})},1)};return new((function(){function t(){this.name="@barba/prefetch",this.version="2.2.0",this.barba=void 0,this.logger=void 0,this.observer=void 0,this.root=void 0,this.timeout=void 0,this.limit=void 0,this.toPrefetch=new Set}var r=t.prototype;return r.install=function(e,o){var a=o===void 0?{}:o,i=a.root,s=i===void 0?document.body:i,d=a.timeout,c=d===void 0?2e3:d,l=a.limit,p=l===void 0?0:l;this.logger=new e.Logger(this.name),this.logger.info(this.version),this.barba=e,this.root=s,this.timeout=c,this.limit=p},r.init=function(){var e=this;this.barba.prefetchIgnore?this.logger.warn("barba.prefetchIgnore is enabled"):this.barba.cacheIgnore?this.logger.warn("barba.cacheIgnore is enabled"):(this.observer=new IntersectionObserver(function(o){o.forEach(function(a){if(a.isIntersecting){var i=a.target,s=e.barba.url.getAbsoluteHref(e.barba.dom.getHref(i));e.toPrefetch.has(s)&&(e.observer.unobserve(i),e.barba.cache.has(s)?e.barba.cache.update(s,{action:"prefetch"}):e.barba.cache.set(s,e.barba.request(s,e.barba.timeout,e.barba.onRequestError.bind(e.barba,"barba"),e.barba.cache,e.barba.headers).catch(function(d){e.logger.error(d)}),"prefetch","pending"))}})}),this.observe(),this.barba.hooks.after(this.observe,this))},r.observe=function(){var e=this;n(function(){var o=Array.from(e.root.querySelectorAll("a"));e.limit>0&&(o=o.slice(0,e.limit)),o.forEach(function(a){var i=a,s=e.barba.dom.getHref(i);e.barba.cache.has(s)||e.barba.prevent.checkHref(s)||e.barba.prevent.checkLink(i,{},s)||(e.observer.observe(a),e.toPrefetch.add(s))})},{timeout:this.timeout})},t})())})});gsap.registerPlugin(ScrollTrigger,Flip,SplitText,CustomEase);CustomEase.create("loader","0.65, 0.01, 0.05, 0.99");CustomEase.create("osmo","0.625, 0.05, 0, 1");ScrollTrigger.config({ignoreMobileResize:!0});var ve=new Lenis({lerp:.08,wheelMultiplier:1});ve.on("scroll",ScrollTrigger.update);gsap.ticker.add(n=>{ve.raf(n*1e3)});gsap.ticker.lagSmoothing(0);var qt=[],Gt=!1;function Wt(){return Gt}function ie(n){typeof n=="function"&&qt.push(n)}function Nt(){let n=qt,t=ScrollTrigger.getAll();return qt=[],Gt=!0,function(){n.forEach(function(e){try{e()}catch(o){console.error(o)}}),t.forEach(function(e){e.kill()}),window._flipProgress=0,Gt=!1}}var _r="0.7, 0.05, 0.13, 1";CustomEase.create("parallax",_r);var Le="parallax",Pt=.8;var Or="polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",pn="polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",Xe=null,Xt=function(){return!1};function mn(){Xe&&gsap.timeline().to(Xe,{clipPath:pn,duration:.9,ease:Le,overwrite:!0},0).fromTo(Xe,{filter:"brightness(1)"},{filter:"brightness("+(1-Pt)+")",duration:.9,ease:Le},0).set(Xe,{clearProps:"filter"})}function gn(){let n=document.querySelector("[data-menu-button]"),t=document.querySelector("[data-menu-status]");if(!n||!t)return;Xe=t.querySelector(".nav-bg"),n.setAttribute("aria-expanded","false"),n.setAttribute("aria-controls","mobile-navigation"),t.setAttribute("id","mobile-navigation"),t.setAttribute("role","navigation"),t.setAttribute("aria-label","Main navigation");function r(o){t.dataset.menuStatus=o?"open":"closed",n.setAttribute("aria-expanded",o),o?(ve.stop(),document.body.style.overflow="hidden"):(ve.start(),document.body.style.overflow="")}function e(o){Xe&&gsap.to(Xe,{clipPath:o?Or:pn,duration:.9,ease:Le,overwrite:!0})}n.addEventListener("click",function(){let o=t.dataset.menuStatus!=="open";r(o),e(o)}),Xt=function(o){return t.dataset.menuStatus!=="open"?!1:(r(!1),o&&o.keepCurtain||e(!1),!0)}}function hn(){window.matchMedia("(hover: hover)").matches&&(document.addEventListener("mouseenter",function(n){var t=n.target.closest&&n.target.closest(".heading-link");t&&(t.style.animation="none",t.offsetHeight,t.style.animation="heading-swipe-out 0.8s cubic-bezier(0.525, 0, 0, 1)")},!0),document.addEventListener("mouseleave",function(n){var t=n.target.closest&&n.target.closest(".heading-link");t&&(t.style.animation="none",t.offsetHeight,t.style.animation="heading-swipe-in 0.8s cubic-bezier(0.525, 0, 0, 1)")},!0))}function xn(){let n=function(r){return r.replace(/\/$/,"")||"/"},t=n(location.pathname);document.querySelectorAll("[data-menu-status] a[href]").forEach(function(r){let e=new URL(r.href,location.href),o=e.origin===location.origin&&n(e.pathname)===t&&!e.hash;r.classList.toggle("w--current",o),o?r.setAttribute("aria-current","page"):r.removeAttribute("aria-current")})}function bn(n){let r=new DOMParser().parseFromString(n.next.html,"text/html").documentElement.getAttribute("data-wf-page");if(r&&document.documentElement.setAttribute("data-wf-page",r),window.Webflow){window.Webflow.destroy(),window.Webflow.ready();let e=window.Webflow.require("ix2");e&&e.init()}}function yt(n){let t=n.querySelectorAll(".copy-email-button");if(!t.length)return;let r=o=>{let a=o.getAttribute("data-copy-email")||o.querySelector("[data-copy-email-element]").textContent.trim();if(!a)return;let i=()=>{window.location.href="mailto:"+a};if(!navigator.clipboard||!navigator.clipboard.writeText){i();return}navigator.clipboard.writeText(a).then(()=>{o.setAttribute("data-copy-button","copied"),o.setAttribute("aria-label","Email copied to clipboard!")},i)},e=o=>{(o.type==="click"||o.type==="keydown"&&(o.key==="Enter"||o.key===" "))&&(o.preventDefault(),r(o.currentTarget))};t.forEach(o=>{o.addEventListener("click",e),o.addEventListener("keydown",e),o.addEventListener("mouseleave",()=>{o.removeAttribute("data-copy-button"),o.blur(),o.setAttribute("aria-label","Copy email to clipboard")}),o.addEventListener("blur",()=>{o.removeAttribute("data-copy-button"),o.setAttribute("aria-label","Copy email to clipboard")})})}function Et(n){let t=n.querySelector("[data-clock]");if(!t)return;function r(){let o=new Date,a=o.toLocaleTimeString("en-GB",{timeZone:"Europe/Kyiv",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1}),s=o.toLocaleString("en-GB",{timeZone:"Europe/Kyiv",timeZoneName:"short"}).split(" ").pop();t.textContent=a+" "+s}r();let e=setInterval(r,1e3);return function(){clearInterval(e)}}function at(n,t,r="100% 0px"){if(!n)return;let e=!1,o=null,a=new IntersectionObserver(i=>{e||!i.some(s=>s.isIntersecting)||(e=!0,a.disconnect(),o=t())},{rootMargin:r});return a.observe(n),()=>{a.disconnect(),typeof o=="function"&&o()}}var $e={x:0,y:0,known:!1};window.addEventListener("pointermove",n=>{$e.x=n.clientX,$e.y=n.clientY,$e.known=!0},{passive:!0});function Tt(){return $e}function _e(n){let t=e=>n(e.clientX,e.clientY),r=()=>{$e.known&&n($e.x,$e.y)};return window.addEventListener("pointermove",t,{passive:!0}),window.addEventListener("scroll",r,{passive:!0}),function(){window.removeEventListener("pointermove",t),window.removeEventListener("scroll",r)}}var je=new Map,Pn=new WeakMap,Yt=new Map;function yn(n,t,r){var e=512,o=Math.min(e/t.w,e/t.h)*.9;n.save(),n.translate((e-t.w*o)/2,(e-t.h*o)/2),n.scale(o,o),n.fillStyle="white";for(var a=0;a<t.shapes.length;a++){var i=t.shapes[a];i.t==="path"?n.fill(new Path2D(i.d)):i.t==="rect"?n.fillRect(i.x,i.y,i.w,i.h):(n.beginPath(),n.arc(i.cx,i.cy,i.r,0,Math.PI*2),n.fill())}n.restore();for(var s=n.getImageData(0,0,e,e).data,d=new Uint32Array(e*e),c=0,l=0;l<e*e;l++)s[l*4+3]>30&&(d[c++]=l);if(!c)return new Float32Array(0);for(var p=new Float32Array(r*4),u=0;u<r;u++){var x=d[Math.floor(Math.random()*c)],g=x%e,P=(x-g)/e,w=s[x*4+3]/255,h=u*4;p[h]=(g-e/2)*1.2+(Math.random()-.5)*1.65,p[h+1]=-(P-e/2)*1.2+(Math.random()-.5)*1.65,p[h+2]=(Math.random()-.5)*37*w,p[h+3]=w}return p}function En(n){for(var t=Math.PI*2,r=n.length/4,e=new Float32Array(r*4),o=new Float32Array(r*4),a=0;a<r;a++){var i=a*4;e[i]=n[i],e[i+1]=n[i+1]+40,e[i+2]=n[i+2],o[i]=n[i],o[i+1]=n[i+1],o[i+2]=n[i+2],o[i+3]=a*.01%t}return{init:e,tgt:o}}function $t(n,t){for(var r=Math.PI*2,e=n*n,o=new Float32Array(e*4),a=new Float32Array(e*4),i=new Float32Array(t*2),s=0;s<e;s++){var d=s*1.37,c=s*4;o[c]=d%r,o[c+1]=d*.7%r,o[c+2]=d*2.3%r,o[c+3]=d*1.5%r,a[c]=d*1.1%r,a[c+1]=(s*2654435761&65535)/65535,a[c+2]=(s*48271&65535)/65535,a[c+3]=(s*16807&65535)/65535,s<t&&(i[s*2]=(s%n+.5)/n,i[s*2+1]=(Math.floor(s/n)+.5)/n)}return{p1:o,p2:a,ref:i}}var Vr="var R="+yn+",P="+En+",S="+$t+';self.onmessage=function(e){var m=e.data,o={id:m.id},t=[];try{if(m.geo){o.pts=R(new OffscreenCanvas(512,512).getContext("2d"),m.geo,m.count);t.push(o.pts.buffer);if(o.pts.length){var q=P(o.pts);o.init=q.init;o.tgt=q.tgt;t.push(q.init.buffer,q.tgt.buffer);}}if(m.W){var s=S(m.W,m.count);o.p1=s.p1;o.p2=s.p2;o.ref=s.ref;t.push(s.p1.buffer,s.p2.buffer,s.ref.buffer);}}catch(x){o.error=String(x);t=[];}self.postMessage(o,t);};',Oe=null,pt=new Map,Br=1;function Tn(n){if(Oe===null)try{if(typeof Worker=="undefined"||typeof OffscreenCanvas=="undefined")throw new Error("no worker");Oe=new Worker(URL.createObjectURL(new Blob([Vr],{type:"text/javascript"}))),Oe.onmessage=function(t){var r=pt.get(t.data.id);r&&(pt.delete(t.data.id),t.data.error?r.reject(new Error(t.data.error)):r.resolve(t.data))},Oe.onerror=function(t){t&&t.preventDefault&&t.preventDefault(),Oe=!1,pt.forEach(function(r){r.reject(new Error("worker error"))}),pt.clear()}}catch(t){Oe=!1}return Oe?new Promise(function(t,r){var e=Br++;pt.set(e,{resolve:t,reject:r}),n.id=e,Oe.postMessage(n)}):Promise.reject(new Error("no worker"))}function qr(n){var t=new DOMParser().parseFromString(n,"image/svg+xml"),r=t.querySelector("svg");if(!r)return null;var e=parseFloat(r.getAttribute("width")||512),o=parseFloat(r.getAttribute("height")||512),a=r.getAttribute("viewBox");if(a){var i=a.split(/[\s,]+/);e=+i[2],o=+i[3]}var s=[];return t.querySelectorAll("path,rect,circle").forEach(function(d){var c=function(p){return+d.getAttribute(p)||0};if(d.tagName==="path"){var l=d.getAttribute("d");l&&s.push({t:"path",d:l})}else d.tagName==="rect"?s.push({t:"rect",x:c("x"),y:c("y"),w:c("width"),h:c("height")}):d.tagName==="circle"&&s.push({t:"circle",cx:c("cx"),cy:c("cy"),r:c("r")})}),{w:e,h:o,shapes:s}}function Gr(n,t){try{var r=document.createElement("canvas");return r.width=r.height=512,yn(r.getContext("2d"),n,t)}catch(e){return console.error(e),new Float32Array(0)}}function Ke(n,t){var r=t+"|"+n,e=je.get(r);if(e)return e;var o=null;try{o=qr(n)}catch(i){console.error(i)}if(!o)return Promise.resolve(new Float32Array(0));var a=Tn({geo:o,count:t}).then(function(i){return i.pts.length&&Pn.set(i.pts,{init:i.init,tgt:i.tgt}),i.pts},function(){return Gr(o,t)}).then(function(i){return!i.length&&je.get(r)===a&&je.delete(r),i});return je.size>=4&&je.delete(je.keys().next().value),je.set(r,a),a}function Sn(n){var t=Math.ceil(Math.sqrt(n)),r=t+"|"+n,e=Yt.get(r);return e||(e={data:null},e.promise=Tn({W:t,count:n}).then(function(o){return{p1:o.p1,p2:o.p2,ref:o.ref}},function(){return $t(t,n)}).then(function(o){return e.data=o,o}),Yt.set(r,e)),e.promise}function Wr(n,t){var r=Yt.get(n+"|"+t);return r&&r.data?r.data:$t(n,t)}function Nr(n){return Pn.get(n)||En(n)}var wt={};function it(n,t,r){for(var e=wt[n]||(wt[n]=[]),o=null;e.length&&!o;){var a=e.pop();a.renderer.getContext().isContextLost()?wn(a):o=a}o||(o={renderer:new THREE.WebGLRenderer({antialias:!1,alpha:!0,powerPreference:"high-performance"}),mat:null,dustMat:null});var i=o.renderer;return i.setPixelRatio(2),i.setSize(t,r,!1),i.setClearColor(0,1),i.toneMapping=THREE.ACESFilmicToneMapping,i.toneMappingExposure=1.4,i.domElement.style.width="100%",i.domElement.style.height="100%",o}function st(n,t){var r=t.renderer;r.domElement.parentNode&&r.domElement.parentNode.removeChild(r.domElement),r.renderLists.dispose();var e=wt[n]||(wt[n]=[]);if(e.length>=1){wn(t);return}r.setSize(1,1,!1),e.push(t)}function wn(n){n.sim&&n.sim.dispose(),n.mat&&n.mat.dispose(),n.dustMat&&(n.dustMat.map&&n.dustMat.map.dispose(),n.dustMat.dispose()),n.renderer.dispose(),n.renderer.forceContextLoss()}var Xr=.03,Yr=.95,$r=.005,jr="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Kr=["precision highp float; precision highp sampler2D;","uniform sampler2D tPos, tVel, tTgt, tP1, tP2;","uniform float time, gravity, wind, friction;","uniform float mouseOn, radius, mouseVelLen; uniform vec3 mousePos; uniform vec2 mouseVel;","varying vec2 vUv;","void main(){","  vec3 p = texture2D(tPos, vUv).xyz; vec3 v = texture2D(tVel, vUv).xyz;","  vec4 T = texture2D(tTgt, vUv); vec4 a = texture2D(tP1, vUv); vec4 b = texture2D(tP2, vUv);","  v.x += sin(time*0.4 + a.x)*0.008 + sin(time*1.1 + a.z)*0.003;","  v.y += cos(time*0.35 + a.y)*0.008 + sin(time*0.9 + a.w)*0.004;","  v.z += sin(time*0.25 + b.x)*0.004;","  v.y -= gravity*0.06;","  v.x += sin(time*0.25 + p.y*0.008)*wind*0.6;","  v.z += cos(time*0.3 + p.x*0.008)*wind*0.3;","  if (mouseOn > 0.5) {","    vec3 m = p - mousePos; float dsq = dot(m, m);","    if (dsq < radius*radius && dsq > 0.25) {","      float md = sqrt(dsq), norm = md/radius, ps = b.y, sens = 0.6 + ps*0.8;","      float pf = pow(max(1.0 - norm, 0.0), 1.5 + ps), sp = 1.0 + min(mouseVelLen*0.12, 1.0), f = pf*sens*1.2*sp, inv = 1.0/md;","      v.x += m.x*inv*f; v.y += m.y*inv*f; v.z += m.z*inv*f*0.2;","      float mp = 0.02 + ps*0.06;","      v.x += mouseVel.x*pf*mp; v.y += mouseVel.y*pf*mp;","      float scc = pf*0.15;","      v.x += (ps - 0.5)*scc; v.y += (b.z - 0.5)*scc;","    }","  }","  vec3 d = vec3(T.x, T.y + 40.0, T.z) - p; float dist2 = length(d);","  float rb = 0.003 + b.z*0.003, db = 1.0 + min(dist2*0.002, 0.5);","  v += d*(rb*db);","  v *= friction*(0.92 + b.w*0.06);","  gl_FragColor = vec4(v, 1.0);","}"].join(`
`),Zr=["precision highp float; precision highp sampler2D;","uniform sampler2D tPos, tVel; varying vec2 vUv;","void main(){ gl_FragColor = vec4(texture2D(tPos, vUv).xyz + texture2D(tVel, vUv).xyz, 1.0); }"].join(`
`),Jr=["precision highp float; precision highp sampler2D;","uniform sampler2D tSrc; varying vec2 vUv;","void main(){ gl_FragColor = texture2D(tSrc, vUv); }"].join(`
`),Qr=["precision highp sampler2D;","attribute float size; attribute vec2 ref;","uniform sampler2D tPos, tVel, tTgt; uniform float uTime;","varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;","void main() {","  vec3 pos = texture2D(tPos, ref).xyz; vec3 vel = texture2D(tVel, ref).xyz; vec4 T = texture2D(tTgt, ref);","  float d2 = length(pos - T.xyz);","  vColor = color; vAlpha = 0.15 + 0.55*(1.0 - min(d2*0.005, 1.0)) + sin(uTime*1.5 + T.w)*0.05;","  vec4 mvPos = modelViewMatrix * vec4(pos,1.0);","  vDist = -mvPos.z;","  vec3 velW = mat3(modelViewMatrix) * vel;","  float spd = length(velW); vSpeed = min(spd*0.6,1.0);","  float baseSize = size*(400.0/-mvPos.z);","  gl_PointSize = baseSize*(1.0+vSpeed*2.5);","  vStretchDir = spd > 0.001 ? normalize(velW.xy) : vec2(0,1);","  gl_Position = projectionMatrix * mvPos;","}"].join(`
`),eo=["varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;","void main() {","  vec2 c = gl_PointCoord-vec2(0.5);","  float along = dot(c,vStretchDir), perp = length(c-along*vStretchDir);","  float dist = length(vec2(along, perp*(1.0+vSpeed*2.5)));","  if(dist>0.5) discard;","  float glow = exp(-dist*4.0)*0.8, core = smoothstep(0.5,0.0,dist);","  float heat = 1.0+vSpeed*0.6;","  vec3 col = mix(vColor, vColor*1.4*heat, glow+vSpeed*0.3);","  col = mix(vec3(0.02,0.015,0.01), col, exp(-vDist*0.001));","  gl_FragColor = vec4(col, vAlpha*(core+glow*0.5)*mix(1.0,0.7,vSpeed*smoothstep(0.0,0.5,dist)));","}"].join(`
`);function St(n,t){var r=new THREE.DataTexture(n,t,t,THREE.RGBAFormat,THREE.FloatType);return r.minFilter=r.magFilter=THREE.NearestFilter,r.needsUpdate=!0,r}function ct(n,t){if(n.sim!==void 0)return n.sim;var r=n.renderer;if(!r.capabilities.isWebGL2||!r.extensions.get("EXT_color_buffer_float"))return n.sim=null,null;var e=Math.ceil(Math.sqrt(t)),o=e*e,a=function(){return new THREE.WebGLRenderTarget(e,e,{type:THREE.FloatType,format:THREE.RGBAFormat,minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,depthBuffer:!1,stencilBuffer:!1})},i=[a(),a()],s=[a(),a()],d=0,c=Wr(e,t),l=c.p1,p=c.p2,u=c.ref,x=St(l,e),g=St(p,e),P=new Float32Array(o*4),w=St(P,e),h=new Float32Array(o*4),A=St(h,e),U=new THREE.Scene,N=new THREE.Camera,E=new THREE.Mesh(new THREE.PlaneGeometry(2,2),null);E.frustumCulled=!1,U.add(E);var V=function(q,Y){return new THREE.ShaderMaterial({vertexShader:jr,fragmentShader:q,uniforms:Y,depthTest:!1,depthWrite:!1,blending:THREE.NoBlending,toneMapped:!1})},F=V(Kr,{tPos:{value:null},tVel:{value:null},tTgt:{value:w},tP1:{value:x},tP2:{value:g},time:{value:0},gravity:{value:Xr},wind:{value:$r},friction:{value:Yr},mouseOn:{value:0},radius:{value:120},mouseVelLen:{value:0},mousePos:{value:new THREE.Vector3},mouseVel:{value:new THREE.Vector2}}),G=V(Zr,{tPos:{value:null},tVel:{value:null}}),D=V(Jr,{tSrc:{value:null}}),_=new THREE.ShaderMaterial({vertexShader:Qr,fragmentShader:eo,uniforms:{tPos:{value:null},tVel:{value:null},tTgt:{value:w},uTime:{value:0}},transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0});function j(q,Y){E.material=q,r.setRenderTarget(Y),r.render(U,N)}function L(){_.uniforms.tPos.value=i[d].texture,_.uniforms.tVel.value=s[d].texture}var B={material:_,refAttribute:function(){return new THREE.BufferAttribute(u,2)},setPoints:function(q,Y){var W=Nr(q);h.fill(0),P.fill(0),h.set(W.init.subarray(0,Y*4)),P.set(W.tgt.subarray(0,Y*4)),A.needsUpdate=!0,w.needsUpdate=!0;var T=r.getRenderTarget();d=0,D.uniforms.tSrc.value=A,j(D,i[0]),r.setRenderTarget(s[0]),r.clear(!0,!1,!1),r.setRenderTarget(T),L()},step:function(q,Y){var W=r.getRenderTarget(),T=F.uniforms;T.time.value=q,Y?(T.mouseOn.value=1,T.radius.value=Y.radius,T.mousePos.value.copy(Y.pos),T.mouseVel.value.set(Y.vel.x,Y.vel.y),T.mouseVelLen.value=Y.vel.length()):T.mouseOn.value=0;var b=1-d;T.tPos.value=i[d].texture,T.tVel.value=s[d].texture,j(F,s[b]),G.uniforms.tPos.value=i[d].texture,G.uniforms.tVel.value=s[b].texture,j(G,i[b]),d=b,r.setRenderTarget(W),_.uniforms.uTime.value=q,L()},upload:function(){[x,g,w,A].forEach(function(q){r.initTexture(q)})},compile:function(q){var Y=E.material;E.material=[D,F,G][q],r.compile(U,N),E.material=Y},dispose:function(){i.concat(s).forEach(function(q){q.dispose()}),[x,g,w,A].forEach(function(q){q.dispose()}),[F,G,D,_].forEach(function(q){q.dispose()}),E.geometry.dispose()}};return n.sim=B,B}var jt={};function Kt(n){return jt[n]||(jt[n]=new Promise(function(t,r){let e=document.createElement("script");e.src=n,e.onload=t,e.onerror=r,document.head.appendChild(e)})),jt[n]}function An(n){var t=!window.matchMedia("(hover: hover) and (pointer: fine)").matches,r=new THREE.Scene,e=new THREE.PerspectiveCamera(50,16/9,1,5e3);e.position.set(0,0,700);var o=it("case",1920,1080),a=o.renderer,i=null;n.appendChild(a.domElement),r.add(new THREE.AmbientLight(2760464,1));var s=new THREE.PointLight(16107370,3,1400);s.position.set(300,350,400),r.add(s);var d=new THREE.PointLight(13931578,2.4,1200);d.position.set(-300,-100,300),r.add(d);var c=new THREE.PointLight(5913114,1.2,900);c.position.set(0,200,-300),r.add(c);var l=new THREE.PointLight(16750916,1.3,600);l.position.set(0,-250,200),r.add(l);var p=0,u=0,x=0,g=0,P=!1,w=0,h=0,A=Math.PI*2/6,U=new THREE.Vector2(9999,9999),N=new THREE.Raycaster,E=120,V=new THREE.Vector3(9999,9999,0),F=new THREE.Vector3(9999,9999,0),G=new THREE.Vector3,D=!1,_=0,j=0,L=8e4,B=.03,q=.95,Y=.005,W=L,T=null,b,v,I,S,te,J,C=0,H=!1,R=0,Q=[new THREE.Color(13684943),new THREE.Color(13355977),new THREE.Color(14013908),new THREE.Color(13027013),new THREE.Color(14342873),new THREE.Color(12632255),new THREE.Color(12105911),new THREE.Color(13487564)];function ee(){var M=new THREE.BufferGeometry;b=new Float32Array(W*3),v=new Float32Array(W*3),I=new Float32Array(W*3),S=new Float32Array(W*3),te=new Float32Array(W),J=new Float32Array(W),M.setAttribute("position",new THREE.BufferAttribute(b,3)),M.setAttribute("color",new THREE.BufferAttribute(S,3)),M.setAttribute("size",new THREE.BufferAttribute(te,1)),M.setAttribute("alpha",new THREE.BufferAttribute(J,1)),M.setAttribute("velocity",new THREE.BufferAttribute(v,3));var O=`attribute float size; attribute float alpha; attribute vec3 velocity;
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
}`,m=`varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;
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
}`;i=ct(o,W),i&&M.setAttribute("ref",i.refAttribute());var ne=i?i.material:o.mat||(o.mat=new THREE.ShaderMaterial({vertexShader:O,fragmentShader:m,transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0}));T=new THREE.Points(M,ne),i&&(T.frustumCulled=!1),r.add(T)}function se(M,O){return Ke(M,O)}function $(M){C=M.length/4;for(var O=0;O<C;O++){var m=O*3,ne=O*4,re=M[ne],Pe=M[ne+1],y=M[ne+2],k=M[ne+3];b[m]=re,b[m+1]=Pe+40,b[m+2]=y,v[m]=v[m+1]=v[m+2]=0,I[m]=re,I[m+1]=Pe,I[m+2]=y;var f=Q[Math.floor(Math.random()*Q.length)],X=.7+Math.random()*.4;S[m]=f.r*X,S[m+1]=f.g*X,S[m+2]=f.b*X,te[O]=1.8+Math.random()*3.8,J[O]=.3+(k||.7)*.75}i&&i.setPoints(M,C),T.geometry.setDrawRange(0,C),["position","color","size","alpha"].forEach(function(oe){T.geometry.attributes[oe].needsUpdate=!0}),H=!0}function ye(M){return se(M,Math.min(W,L)).then(function(O){O.length&&T&&$(O)})}function pe(M){if(!(!H||!C)){if(R+=M,i){i.step(R,D?{pos:V,vel:G,radius:E}:null);return}for(var O=0;O<C;O++){var m=O*3,ne=O*1.37;if(v[m]+=Math.sin(R*.4+ne)*.008+Math.sin(R*1.1+ne*2.3)*.003,v[m+1]+=Math.cos(R*.35+ne*.7)*.008+Math.sin(R*.9+ne*1.5)*.004,v[m+2]+=Math.sin(R*.25+ne*1.1)*.004,v[m+1]-=B*.06,v[m]+=Math.sin(R*.25+b[m+1]*.008)*Y*.6,v[m+2]+=Math.cos(R*.3+b[m]*.008)*Y*.3,D){var re=b[m]-V.x,Pe=b[m+1]-V.y,y=b[m+2]-V.z,k=re*re+Pe*Pe+y*y,f=E*E;if(k<f&&k>.25){var X=Math.sqrt(k),oe=X/E,ae=(O*2654435761&65535)/65535,Te=.6+ae*.8,ge=Math.pow(1-oe,1.5+ae),Ae=1+Math.min(G.length()*.12,1),fe=ge*Te*1.2*Ae,He=1/X;v[m]+=re*He*fe,v[m+1]+=Pe*He*fe,v[m+2]+=y*He*fe*.2;var Ce=.02+ae*.06;v[m]+=G.x*ge*Ce,v[m+1]+=G.y*ge*Ce;var bt=ge*.15;v[m]+=(ae-.5)*bt,v[m+1]+=((O*48271&65535)/65535-.5)*bt}}var nt=I[m],Ut=I[m+1]+40,ut=I[m+2],We=nt-b[m],rt=Ut-b[m+1],ot=ut-b[m+2],It=Math.sqrt(We*We+rt*rt+ot*ot),Ht=(O*48271&65535)/65535,_t=.003+Ht*.003,vt=1+Math.min(It*.002,.5),Ne=_t*vt;v[m]+=We*Ne,v[m+1]+=rt*Ne,v[m+2]+=ot*Ne;var dt=(O*16807&65535)/65535,ft=q*(.92+dt*.06);v[m]*=ft,v[m+1]*=ft,v[m+2]*=ft,b[m]+=v[m],b[m+1]+=v[m+1],b[m+2]+=v[m+2];var Ot=Math.sqrt(Math.pow(b[m]-I[m],2)+Math.pow(b[m+1]-I[m+1],2)+Math.pow(b[m+2]-I[m+2],2));J[O]=.15+.55*(1-Math.min(Ot*.005,1))+Math.sin(R*1.5+O*.01)*.05}T.geometry.attributes.position.needsUpdate=!0,T.geometry.attributes.alpha.needsUpdate=!0,T.geometry.attributes.velocity.needsUpdate=!0}}var Re=new THREE.Matrix4,Qe=new THREE.Plane().setFromNormalAndCoplanarPoint(new THREE.Vector3(0,0,1),new THREE.Vector3),Ve=new THREE.Vector3;function K(M,O){var m=a.domElement.getBoundingClientRect();if(!(m.width===0||m.height===0)&&(U.set((M-m.left)/m.width*2-1,-((O-m.top)/m.height)*2+1),N.setFromCamera(U,e),N.ray.intersectPlane(Qe,Ve))){F.copy(V),T&&V.copy(Ve).applyMatrix4(Re.copy(T.matrixWorld).invert()),G.subVectors(V,F);var ne=G.length();ne>15&&G.multiplyScalar(15/ne)}}function Z(M,O){var m=n.getBoundingClientRect();return M>=m.left&&M<=m.right&&O>=m.top&&O<=m.bottom}var z=n.querySelector("#logo-coords"),ue=n.querySelector("#logo-drag-label"),we=!1;if(!t){var Fe=function(M){_=M.clientX,j=M.clientY;var O=Z(M.clientX,M.clientY);if(O){D=!0,K(M.clientX,M.clientY);var m=n.getBoundingClientRect(),ne=Math.round(M.clientX-m.left),re=Math.round(M.clientY-m.top);z&&(z.textContent="X: "+ne+"PX    Y: "+re+"PX")}else D=!1,V.set(9999,9999,0);P&&(p+=(M.clientX-w)*.005,x+=(M.clientY-h)*.005,x=Math.max(-Math.PI/2,Math.min(Math.PI/2,x)),w=M.clientX,h=M.clientY)},Ee=function(M){Z(M.clientX,M.clientY)&&(P=!0,w=M.clientX,h=M.clientY)},me=function(){P=!1,p=0,x=0,u=u%(Math.PI*2),u>Math.PI&&(u-=Math.PI*2),u<-Math.PI&&(u+=Math.PI*2)};window.addEventListener("mousemove",Fe),window.addEventListener("mousedown",Ee),window.addEventListener("mouseup",me)}function he(){for(var M=4e3,O=new THREE.BufferGeometry,m=new Float32Array(M*3),ne=new Float32Array(M*3),re=0;re<M;re++){m[re*3]=(Math.random()-.5)*2200,m[re*3+1]=(Math.random()-.5)*1800,m[re*3+2]=-200-Math.random()*1800;var Pe=Q[Math.floor(Math.random()*Q.length)],y=.2+Math.random()*.3;ne[re*3]=Pe.r*y,ne[re*3+1]=Pe.g*y,ne[re*3+2]=Pe.b*y}O.setAttribute("position",new THREE.BufferAttribute(m,3)),O.setAttribute("color",new THREE.BufferAttribute(ne,3));var k=document.createElement("canvas");k.width=k.height=32;var f=k.getContext("2d"),X=f.createRadialGradient(16,16,0,16,16,16);X.addColorStop(0,"rgba(255,255,255,1)"),X.addColorStop(.3,"rgba(255,255,255,0.6)"),X.addColorStop(.7,"rgba(255,255,255,0.15)"),X.addColorStop(1,"rgba(255,255,255,0)"),f.fillStyle=X,f.fillRect(0,0,32,32);var oe=o.dustMat||(o.dustMat=new THREE.PointsMaterial({size:1.5,map:new THREE.CanvasTexture(k),transparent:!0,opacity:.15,vertexColors:!0,blending:THREE.AdditiveBlending,depthWrite:!1,sizeAttenuation:!0})),ae=new THREE.Points(O,oe);return ae.userData={positions:m,count:M},r.add(ae),ae}var ce=null,ke='<svg width="1900" height="960" viewBox="0 0 1900 960" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M960 0C960 780 1120 940 1900 940V960H0V940C780 940 940 780 940 0H960Z" fill="white"/></svg>',Be=new THREE.Clock,qe=!0,et=new IntersectionObserver(function(M){qe=M[0].isIntersecting,M[0].isIntersecting&&!we&&!t&&(we=!0,z&&(z.style.transform="translateY(0)"),ue&&(ue.style.transform="translateY(0)"))},{threshold:.1});et.observe(n);var xe=!1,Ge=null,Ue=0;function le(){if(xe=!0,clearTimeout(Ge),Ge=setTimeout(function(){xe=!1},150),!t){var M=Tt();M.known&&(_=M.x,j=M.y);var O=Z(_,j);O?(D=!0,K(_,j)):(D=!1,V.set(9999,9999,0))}}window.addEventListener("scroll",le,{passive:!0});var tt=null;function xt(){if(tt=requestAnimationFrame(xt),!!qe){Ue++;var M=Math.min(Be.getDelta(),.05),O=Be.elapsedTime;if(t)u+=A*M;else{var m=p-u;m=m%(Math.PI*2),m>Math.PI&&(m-=Math.PI*2),m<-Math.PI&&(m+=Math.PI*2),u+=m*.12,g+=(x-g)*.12}if(T&&(T.rotation.x=g,T.rotation.y=u,T.position.y=-15),ce){for(var ne=ce.userData.positions,re=0;re<ce.userData.count;re++)ne[re*3+1]+=Math.sin(O*.2+re)*.05,ne[re*3]+=Math.cos(O*.15+re*.5)*.03;ce.geometry.attributes.position.needsUpdate=!0,ce.rotation.y+=1e-4,ce.position.x=-u*35*.35,ce.position.y=g*28*.35}s.position.x=300+Math.sin(O*.3)*100,s.position.y=350+Math.cos(O*.2)*80,d.intensity=2+Math.sin(O*.5)*.4,l.intensity=.8+Math.sin(O*.4+1)*.3,!(t&&xe&&Ue%4!==0)&&(pe(M),a.render(r,e))}}var ze=!1;function Ie(){return new Promise(function(M){requestAnimationFrame(function(){setTimeout(M,0)})})}return(async function(){if(await Promise.all([Sn(W),Ke(ke,Math.min(W,L))]),await Ie(),!ze&&(ee(),await Ie(),!ze&&(i&&i.upload(),await Ie(),!ze))){for(var O=0;O<3;O++)if(i&&i.compile(O),await Ie(),ze)return;ce=t?null:he(),await ye(ke),await Ie(),!ze&&(a.compile(r,e),await Ie(),!ze&&xt())}})(),function(){ze=!0,cancelAnimationFrame(tt),t||(window.removeEventListener("mousemove",Fe),window.removeEventListener("mousedown",Ee),window.removeEventListener("mouseup",me)),window.removeEventListener("scroll",le),clearTimeout(Ge),et.disconnect(),r.traverse(function(M){M.geometry&&M.geometry.dispose()}),st("case",o),T=null}}function Cn(n){var t=new THREE.Scene,r=new THREE.PerspectiveCamera(50,1,1,5e3);r.position.set(0,0,700);var e=it("card",1080,1080),o=e.renderer,a=null;n.appendChild(o.domElement),t.add(new THREE.AmbientLight(2760464,1));var i=new THREE.PointLight(16107370,3,1400);i.position.set(300,350,400),t.add(i);var s=new THREE.PointLight(13931578,2.4,1200);s.position.set(-300,-100,300),t.add(s);var d=new THREE.PointLight(5913114,1.2,900);d.position.set(0,200,-300),t.add(d);var c=new THREE.PointLight(16750916,1.3,600);c.position.set(0,-250,200),t.add(c);var l=0,p=Math.PI*2/6,u=8e4,x=.03,g=.95,P=.005,w=u,h=null,A,U,N,E,V,F,G=0,D=!1,_=0,j=[new THREE.Color(13684943),new THREE.Color(13355977),new THREE.Color(14013908),new THREE.Color(13027013),new THREE.Color(14342873),new THREE.Color(12632255),new THREE.Color(12105911),new THREE.Color(13487564)];function L(){var K=new THREE.BufferGeometry;A=new Float32Array(w*3),U=new Float32Array(w*3),N=new Float32Array(w*3),E=new Float32Array(w*3),V=new Float32Array(w),F=new Float32Array(w),K.setAttribute("position",new THREE.BufferAttribute(A,3)),K.setAttribute("color",new THREE.BufferAttribute(E,3)),K.setAttribute("size",new THREE.BufferAttribute(V,1)),K.setAttribute("alpha",new THREE.BufferAttribute(F,1)),K.setAttribute("velocity",new THREE.BufferAttribute(U,3));var Z=`attribute float size; attribute float alpha; attribute vec3 velocity;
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
}`,z=`varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;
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
}`;a=ct(e,w),a&&K.setAttribute("ref",a.refAttribute());var ue=a?a.material:e.mat||(e.mat=new THREE.ShaderMaterial({vertexShader:Z,fragmentShader:z,transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0}));h=new THREE.Points(K,ue),a&&(h.frustumCulled=!1),t.add(h)}function B(K,Z){return Ke(K,Z)}function q(K){G=K.length/4;for(var Z=0;Z<G;Z++){var z=Z*3,ue=Z*4,we=K[ue],Fe=K[ue+1],Ee=K[ue+2],me=K[ue+3];A[z]=we,A[z+1]=Fe+40,A[z+2]=Ee,U[z]=U[z+1]=U[z+2]=0,N[z]=we,N[z+1]=Fe,N[z+2]=Ee;var he=j[Math.floor(Math.random()*j.length)],ce=.7+Math.random()*.4;E[z]=he.r*ce,E[z+1]=he.g*ce,E[z+2]=he.b*ce,V[Z]=1.8+Math.random()*3.8,F[Z]=.3+(me||.7)*.75}a&&a.setPoints(K,G),h.geometry.setDrawRange(0,G),["position","color","size","alpha"].forEach(function(ke){h.geometry.attributes[ke].needsUpdate=!0}),D=!0}function Y(K){return B(K,Math.min(w,u)).then(function(Z){Z.length&&h&&q(Z)})}function W(K){if(!(!D||!G)){if(_+=K,a){a.step(_,null);return}for(var Z=0;Z<G;Z++){var z=Z*3,ue=Z*1.37;U[z]+=Math.sin(_*.4+ue)*.008+Math.sin(_*1.1+ue*2.3)*.003,U[z+1]+=Math.cos(_*.35+ue*.7)*.008+Math.sin(_*.9+ue*1.5)*.004,U[z+2]+=Math.sin(_*.25+ue*1.1)*.004,U[z+1]-=x*.06,U[z]+=Math.sin(_*.25+A[z+1]*.008)*P*.6,U[z+2]+=Math.cos(_*.3+A[z]*.008)*P*.3;var we=N[z],Fe=N[z+1]+40,Ee=N[z+2],me=we-A[z],he=Fe-A[z+1],ce=Ee-A[z+2],ke=Math.sqrt(me*me+he*he+ce*ce),Be=(Z*48271&65535)/65535,qe=.003+Be*.003,et=1+Math.min(ke*.002,.5),xe=qe*et;U[z]+=me*xe,U[z+1]+=he*xe,U[z+2]+=ce*xe;var Ge=(Z*16807&65535)/65535,Ue=g*(.92+Ge*.06);U[z]*=Ue,U[z+1]*=Ue,U[z+2]*=Ue,A[z]+=U[z],A[z+1]+=U[z+1],A[z+2]+=U[z+2];var le=Math.sqrt(Math.pow(A[z]-N[z],2)+Math.pow(A[z+1]-N[z+1],2)+Math.pow(A[z+2]-N[z+2],2));F[Z]=.15+.55*(1-Math.min(le*.005,1))+Math.sin(_*1.5+Z*.01)*.05}h.geometry.attributes.position.needsUpdate=!0,h.geometry.attributes.alpha.needsUpdate=!0,h.geometry.attributes.velocity.needsUpdate=!0}}L();for(var T=4e3,b=new THREE.BufferGeometry,v=new Float32Array(T*3),I=new Float32Array(T*3),S=0;S<T;S++){v[S*3]=(Math.random()-.5)*2200,v[S*3+1]=(Math.random()-.5)*1800,v[S*3+2]=-200-Math.random()*1800;var te=j[Math.floor(Math.random()*j.length)],J=.2+Math.random()*.3;I[S*3]=te.r*J,I[S*3+1]=te.g*J,I[S*3+2]=te.b*J}b.setAttribute("position",new THREE.BufferAttribute(v,3)),b.setAttribute("color",new THREE.BufferAttribute(I,3));var C=document.createElement("canvas");C.width=C.height=32;var H=C.getContext("2d"),R=H.createRadialGradient(16,16,0,16,16,16);R.addColorStop(0,"rgba(255,255,255,1)"),R.addColorStop(.3,"rgba(255,255,255,0.6)"),R.addColorStop(.7,"rgba(255,255,255,0.15)"),R.addColorStop(1,"rgba(255,255,255,0)"),H.fillStyle=R,H.fillRect(0,0,32,32);var Q=e.dustMat||(e.dustMat=new THREE.PointsMaterial({size:1.5,map:new THREE.CanvasTexture(C),transparent:!0,opacity:.15,vertexColors:!0,blending:THREE.AdditiveBlending,depthWrite:!1,sizeAttenuation:!0})),ee=new THREE.Points(b,Q);t.add(ee);var se='<svg width="1900" height="960" viewBox="0 0 1900 960" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M960 0C960 780 1120 940 1900 940V960H0V940C780 940 940 780 940 0H960Z" fill="white"/></svg>';Y(se);var $=new THREE.Clock,ye=!1,pe=new IntersectionObserver(function(K){ye=K[0].isIntersecting},{threshold:0});pe.observe(n);var Re=n.querySelectorAll("#logo-coords, #logo-drag-label");Re.forEach(function(K){K.parentElement.style.display="none"});var Qe=null;function Ve(){if(Qe=requestAnimationFrame(Ve),!!ye){var K=Math.min($.getDelta(),.05),Z=$.elapsedTime;l+=p*K,h&&(h.rotation.y=l,h.position.y=5,h.scale.setScalar(.85));for(var z=0;z<T;z++)v[z*3+1]+=Math.sin(Z*.2+z)*.05,v[z*3]+=Math.cos(Z*.15+z*.5)*.03;b.attributes.position.needsUpdate=!0,ee.rotation.y+=1e-4,ee.position.x=-l*35*.35,i.position.x=300+Math.sin(Z*.3)*100,i.position.y=350+Math.cos(Z*.2)*80,s.intensity=2+Math.sin(Z*.5)*.4,c.intensity=.8+Math.sin(Z*.4+1)*.3,W(K),o.render(t,r)}}return Ve(),function(){cancelAnimationFrame(Qe),pe.disconnect(),t.traverse(function(K){K.geometry&&K.geometry.dispose()}),st("card",e),h=null}}var Mn="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";function Rn(n){let t=n.querySelector("#logo-canvas-container");if(!t)return;let r=!!t.closest('[data-flip-element="target"]');function e(){let o=!1,a=null;return Kt(Mn).then(function(){o||(a=r?to(t):An(t))}),function(){o=!0,a&&a()}}return r?e():at(t,e)}function Fn(n){let t=n.querySelector("#axion-card");if(t)return at(t,function(){let r=!1,e=null;return Kt(Mn).then(function(){r||(e=Cn(t))}),function(){r=!0,e&&e()}})}function to(n){var t="ontouchstart"in window||navigator.maxTouchPoints>0,r=new THREE.Scene,e=new THREE.PerspectiveCamera(50,16/9,1,5e3);e.position.set(0,0,700);var o=it("home",1920,1080),a=o.renderer,i=null;n.appendChild(a.domElement),r.add(new THREE.AmbientLight(2760464,1));var s=new THREE.PointLight(16107370,3,1400);s.position.set(300,350,400),r.add(s);var d=new THREE.PointLight(13931578,2.4,1200);d.position.set(-300,-100,300),r.add(d);var c=new THREE.PointLight(5913114,1.2,900);c.position.set(0,200,-300),r.add(c);var l=new THREE.PointLight(16750916,1.3,600);l.position.set(0,-250,200),r.add(l);var p=0,u=0,x=0,g=0,P=!1,w=0,h=0,A=Math.PI*2/6,U=new THREE.Vector2(9999,9999),N=new THREE.Raycaster,E=120,V=new THREE.Vector3(9999,9999,0),F=new THREE.Vector3(9999,9999,0),G=new THREE.Vector3,D=!1,_=0,j=0,L=8e4,B=.03,q=.95,Y=.005,W=L,T=null,b,v,I,S,te,J,C=0,H=!1,R=!1,Q=0,ee=0,se=null,$=[new THREE.Color(13684943),new THREE.Color(13355977),new THREE.Color(14013908),new THREE.Color(13027013),new THREE.Color(14342873),new THREE.Color(12632255),new THREE.Color(12105911),new THREE.Color(13487564)];function ye(){var y=new THREE.BufferGeometry;b=new Float32Array(W*3),v=new Float32Array(W*3),I=new Float32Array(W*3),S=new Float32Array(W*3),te=new Float32Array(W),J=new Float32Array(W),y.setAttribute("position",new THREE.BufferAttribute(b,3)),y.setAttribute("color",new THREE.BufferAttribute(S,3)),y.setAttribute("size",new THREE.BufferAttribute(te,1)),y.setAttribute("alpha",new THREE.BufferAttribute(J,1)),y.setAttribute("velocity",new THREE.BufferAttribute(v,3));var k=`attribute float size; attribute float alpha; attribute vec3 velocity;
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
}`;i=ct(o,W),i&&y.setAttribute("ref",i.refAttribute());var X=i?i.material:o.mat||(o.mat=new THREE.ShaderMaterial({vertexShader:k,fragmentShader:f,transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0}));T=new THREE.Points(y,X),i&&(T.frustumCulled=!1),r.add(T)}function pe(y,k){return Ke(y,k)}function Re(y){C=y.length/4;for(var k=0;k<C;k++){var f=k*3,X=k*4,oe=y[X],ae=y[X+1],Te=y[X+2],ge=y[X+3];b[f]=oe,b[f+1]=ae+40,b[f+2]=Te,v[f]=v[f+1]=v[f+2]=0,I[f]=oe,I[f+1]=ae,I[f+2]=Te;var Ae=$[Math.floor(Math.random()*$.length)],fe=.7+Math.random()*.4;S[f]=Ae.r*fe,S[f+1]=Ae.g*fe,S[f+2]=Ae.b*fe,te[k]=1.8+Math.random()*3.8,J[k]=.3+(ge||.7)*.75}i&&i.setPoints(y,C),T.geometry.setDrawRange(0,C),["position","color","size","alpha"].forEach(function(He){T.geometry.attributes[He].needsUpdate=!0}),H=!0,R=!1,Q=1}function Qe(y){return pe(y,Math.min(W,L)).then(function(k){k.length&&T&&Re(k)})}function Ve(y){if(!(!H||!C)){if(ee+=y,i){i.step(ee,D&&le==="interactive"?{pos:V,vel:G,radius:E}:null);return}for(var k=0;k<C;k++){var f=k*3,X=k*1.37;if(v[f]+=Math.sin(ee*.4+X)*.008+Math.sin(ee*1.1+X*2.3)*.003,v[f+1]+=Math.cos(ee*.35+X*.7)*.008+Math.sin(ee*.9+X*1.5)*.004,v[f+2]+=Math.sin(ee*.25+X*1.1)*.004,v[f+1]-=B*.06,v[f]+=Math.sin(ee*.25+b[f+1]*.008)*Y*.6,v[f+2]+=Math.cos(ee*.3+b[f]*.008)*Y*.3,D&&le==="interactive"){var oe=b[f]-V.x,ae=b[f+1]-V.y,Te=b[f+2]-V.z,ge=oe*oe+ae*ae+Te*Te,Ae=E*E;if(ge<Ae&&ge>.25){var fe=Math.sqrt(ge),He=fe/E,Ce=(k*2654435761&65535)/65535,bt=.6+Ce*.8,nt=Math.pow(1-He,1.5+Ce),Ut=1+Math.min(G.length()*.12,1),ut=nt*bt*1.2*Ut,We=1/fe;v[f]+=oe*We*ut,v[f+1]+=ae*We*ut,v[f+2]+=Te*We*ut*.2;var rt=.02+Ce*.06;v[f]+=G.x*nt*rt,v[f+1]+=G.y*nt*rt;var ot=nt*.15;v[f]+=(Ce-.5)*ot,v[f+1]+=((k*48271&65535)/65535-.5)*ot}}var It=I[f],Ht=I[f+1]+40,_t=I[f+2],vt=It-b[f],Ne=Ht-b[f+1],dt=_t-b[f+2],ft=Math.sqrt(vt*vt+Ne*Ne+dt*dt),Ot=(k*48271&65535)/65535,Ar=.003+Ot*.003,Cr=1+Math.min(ft*.002,.5),Vt=Ar*Cr;v[f]+=vt*Vt,v[f+1]+=Ne*Vt,v[f+2]+=dt*Vt;var Mr=(k*16807&65535)/65535,Bt=q*(.92+Mr*.06);v[f]*=Bt,v[f+1]*=Bt,v[f+2]*=Bt,b[f]+=v[f],b[f+1]+=v[f+1],b[f+2]+=v[f+2];var Rr=Math.sqrt(Math.pow(b[f]-I[f],2)+Math.pow(b[f+1]-I[f+1],2)+Math.pow(b[f+2]-I[f+2],2));J[k]=.15+.55*(1-Math.min(Rr*.005,1))+Math.sin(ee*1.5+k*.01)*.05}T.geometry.attributes.position.needsUpdate=!0,T.geometry.attributes.alpha.needsUpdate=!0,T.geometry.attributes.velocity.needsUpdate=!0}}var K=new THREE.Matrix4,Z=new THREE.Plane().setFromNormalAndCoplanarPoint(new THREE.Vector3(0,0,1),new THREE.Vector3),z=new THREE.Vector3;function ue(y,k){var f=a.domElement.getBoundingClientRect();if(!(f.width===0||f.height===0)&&(U.set((y-f.left)/f.width*2-1,-((k-f.top)/f.height)*2+1),N.setFromCamera(U,e),N.ray.intersectPlane(Z,z))){F.copy(V),T&&V.copy(z).applyMatrix4(K.copy(T.matrixWorld).invert()),G.subVectors(V,F);var X=G.length();X>15&&G.multiplyScalar(15/X)}}var we=null;function Fe(){return we||(we=n.closest('[data-flip-element="target"]')||n),we}function Ee(y,k){var f=Fe().getBoundingClientRect();return y>=f.left&&y<=f.right&&k>=f.top&&k<=f.bottom}var me=n.querySelector("#logo-coords"),he=n.querySelector("#logo-drag-label"),ce=!1;function ke(y){if(_=y.clientX,j=y.clientY,t||le!=="interactive"){D=!1,V.set(9999,9999,0);return}var k=Ee(y.clientX,y.clientY);if(k){D=!0,ue(y.clientX,y.clientY);var f=Fe().getBoundingClientRect(),X=Math.round(y.clientX-f.left),oe=Math.round(y.clientY-f.top);me&&(me.textContent="X: "+X+"PX    Y: "+oe+"PX")}else D=!1,V.set(9999,9999,0);P&&(p+=(y.clientX-w)*.005,x+=(y.clientY-h)*.005,x=Math.max(-Math.PI/2,Math.min(Math.PI/2,x)),w=y.clientX,h=y.clientY)}function Be(y){t||le!=="interactive"||Ee(y.clientX,y.clientY)&&(P=!0,w=y.clientX,h=y.clientY)}function qe(){t||(P=!1,p=0,x=0,u=u%(Math.PI*2),u>Math.PI&&(u-=Math.PI*2),u<-Math.PI&&(u+=Math.PI*2))}window.addEventListener("mousemove",ke),window.addEventListener("mousedown",Be),window.addEventListener("mouseup",qe);function et(){for(var y=4e3,k=new THREE.BufferGeometry,f=new Float32Array(y*3),X=new Float32Array(y*3),oe=0;oe<y;oe++){f[oe*3]=(Math.random()-.5)*2200,f[oe*3+1]=(Math.random()-.5)*1800,f[oe*3+2]=-200-Math.random()*1800;var ae=$[Math.floor(Math.random()*$.length)],Te=.2+Math.random()*.3;X[oe*3]=ae.r*Te,X[oe*3+1]=ae.g*Te,X[oe*3+2]=ae.b*Te}k.setAttribute("position",new THREE.BufferAttribute(f,3)),k.setAttribute("color",new THREE.BufferAttribute(X,3));var ge=document.createElement("canvas");ge.width=ge.height=32;var Ae=ge.getContext("2d"),fe=Ae.createRadialGradient(16,16,0,16,16,16);fe.addColorStop(0,"rgba(255,255,255,1)"),fe.addColorStop(.3,"rgba(255,255,255,0.6)"),fe.addColorStop(.7,"rgba(255,255,255,0.15)"),fe.addColorStop(1,"rgba(255,255,255,0)"),Ae.fillStyle=fe,Ae.fillRect(0,0,32,32);var He=o.dustMat||(o.dustMat=new THREE.PointsMaterial({size:1.5,map:new THREE.CanvasTexture(ge),transparent:!0,opacity:.15,vertexColors:!0,blending:THREE.AdditiveBlending,depthWrite:!1,sizeAttenuation:!0})),Ce=new THREE.Points(k,He);return Ce.userData={positions:f,count:y},r.add(Ce),Ce}ye();var xe=et(),Ge='<svg width="1900" height="960" viewBox="0 0 1900 960" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M960 0C960 780 1120 940 1900 940V960H0V940C780 940 940 780 940 0H960Z" fill="white"/></svg>';Qe(Ge);var Ue=new THREE.Clock,le="spin",tt=null;function xt(){if(t){le="spin";return}if(tt===null){var y=document.querySelector(".scaling-element-video");tt=y&&getComputedStyle(y).display!=="none"}if(!tt){le="spin";return}var k=window._flipProgress||0;k>.85?le="interactive":k>.7?le="transition":le="spin"}var ze="spin",Ie=!0,M=new IntersectionObserver(function(y){Ie=y[0].isIntersecting},{threshold:0});M.observe(n);var O=!1,m=null,ne=0;function re(){O=!0,clearTimeout(m),m=setTimeout(function(){O=!1},150);var y=Tt();y.known&&(_=y.x,j=y.y);var k=Ee(_,j);k?(D=!0,ue(_,j)):(D=!1,V.set(9999,9999,0))}window.addEventListener("scroll",re,{passive:!0});function Pe(){if(se=requestAnimationFrame(Pe),!!Ie){ne++;var y=Math.min(Ue.getDelta(),.05),k=Ue.elapsedTime;xt(),ze==="interactive"&&le!=="interactive"&&(D=!1,V.set(9999,9999,0),P=!1);var f=le==="transition"||le==="interactive";if(f&&!ce?(ce=!0,he&&(he.style.transform="translateY(0)"),me&&(me.style.transform="translateY(0)")):!f&&ce&&(ce=!1,he&&(he.style.transform="translateY(100%)"),me&&(me.style.transform="translateY(100%)")),ze=le,D&&!Ee(_,j)&&(D=!1,V.set(9999,9999,0)),le==="spin")u+=A*y,g+=(0-g)*.05;else if(le==="transition")u=u%(Math.PI*2),u>Math.PI&&(u-=Math.PI*2),u<-Math.PI&&(u+=Math.PI*2),u+=(0-u)*.025,g+=(0-g)*.025;else{var X=p-u;X=X%(Math.PI*2),X>Math.PI&&(X-=Math.PI*2),X<-Math.PI&&(X+=Math.PI*2),u+=X*.12,g+=(x-g)*.12}T&&(T.rotation.x=g,T.rotation.y=u,T.scale.setScalar(1),T.position.y=-15);for(var oe=xe.userData.positions,ae=0;ae<xe.userData.count;ae++)oe[ae*3+1]+=Math.sin(k*.2+ae)*.05,oe[ae*3]+=Math.cos(k*.15+ae*.5)*.03;xe.geometry.attributes.position.needsUpdate=!0,xe.rotation.y+=1e-4,xe.position.x=-u*35*.35,xe.position.y=g*28*.35,s.position.x=300+Math.sin(k*.3)*100,s.position.y=350+Math.cos(k*.2)*80,d.intensity=2+Math.sin(k*.5)*.4,l.intensity=.8+Math.sin(k*.4+1)*.3,!(t&&O&&ne%4!==0)&&(Ve(y),a.render(r,e))}}return Pe(),function(){cancelAnimationFrame(se),window.removeEventListener("mousemove",ke),window.removeEventListener("mousedown",Be),window.removeEventListener("mouseup",qe),window.removeEventListener("scroll",re),clearTimeout(m),M.disconnect(),r.traverse(function(y){y.geometry&&y.geometry.dispose()}),st("home",o),T=null}}function zn(n){let t=document.querySelector("[data-load-wrap]");if(!t)return null;ve.stop();let r=t.querySelector("[data-load-bg]"),e=t.querySelector("[data-load-progress]"),o=t.querySelector("[data-load-logo]"),a=Array.from(t.querySelectorAll("[data-load-text]")),i=Array.from(t.querySelectorAll("[data-load-reset]:not([data-load-text])")),s=gsap.timeline({defaults:{ease:"loader",duration:3}}).set(t,{display:"block"}).to(e,{scaleX:1}).to(o,{clipPath:"inset(0% 0% 0% 0%)"},"<").to(t.querySelector(".loader__text-wrap"),{autoAlpha:0,duration:.5}).to(e,{scaleX:0,transformOrigin:"right center",duration:.5},"<").add("hideContent","<").fromTo(t,{clipPath:"polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)"},{clipPath:"polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",duration:.9,ease:Le},"hideContent").set(t,{display:"none"}).call(()=>{sessionStorage.setItem("visited","1")});if(i.length&&s.set(i,{autoAlpha:1},0),a.length>=2){let d=new SplitText(a[0],{type:"lines,chars",mask:"lines",aria:"hidden"}),c=new SplitText(a[1],{type:"lines,chars",mask:"lines",aria:"hidden"});gsap.set([d.chars,c.chars],{autoAlpha:0,yPercent:125}),gsap.set(a,{autoAlpha:1}),s.to(d.chars,{autoAlpha:1,yPercent:0,duration:.6,stagger:{each:.02}},0),s.to(d.chars,{autoAlpha:0,yPercent:-125,duration:.4,stagger:{each:.02}},">+=0.4"),s.to(c.chars,{autoAlpha:1,yPercent:0,duration:.6,stagger:{each:.02}},"<"),s.to(c.chars,{autoAlpha:0,yPercent:-125,duration:.4,stagger:{each:.02}},"hideContent-=0.5")}return s}var be={duration:.8,ease:"expo.out"},Zt=.08,no={dark:{bar:"#000000",text:"#FFFFFF",hoverText:"#000000"},light:{bar:"#E5E5E5",text:"#000000",hoverText:"#000000"}},Ln={right:{prop:"scaleX",origin:"left center"},left:{prop:"scaleX",origin:"right center"},up:{prop:"scaleY",origin:"center bottom"},down:{prop:"scaleY",origin:"center top"}};function Dn(n,t){var r=(1-t)*100+"%";return n==="left"?"inset(0% 0% 0% "+r+")":n==="up"?"inset("+r+" 0% 0% 0%)":n==="down"?"inset(0% 0% "+r+" 0%)":"inset(0% "+r+" 0% 0%)"}function ro(n,t){var r=document.createElement("div");return r.className="highlight-marker-bar",Object.assign(r.style,{backgroundColor:n,transformOrigin:t}),r}function kn(n){var t=n.querySelectorAll("[data-highlight-marker-reveal]");if(!t.length)return function(){};var r=[],e=window.matchMedia("(hover: hover) and (pointer: fine)").matches;return t.forEach(function(o){var a=o.getAttribute("data-marker-direction")||"right",i=o.getAttribute("data-marker-theme")||"#000000",s=o.getAttribute("data-marker-scroll-start")||"top 90%",d=i.startsWith("--")&&getComputedStyle(document.body).getPropertyValue(i).trim()||i,c=Ln[a]||Ln.right,l=no[o.getAttribute("data-highlight-marker-reveal")]||null;l&&(d=l.bar);var p=o.closest("[data-cursor-label]"),u={timeline:null,scrollTrigger:null,split:null,listeners:[]},x=!1,g=SplitText.create(o,{type:"lines",linesClass:"highlight-marker-line",aria:"none",autoSplit:!0,onSplit:function(P){u.timeline&&u.timeline.kill(),u.scrollTrigger&&u.scrollTrigger.kill(),o.querySelectorAll(".highlight-marker-bar").forEach(function(F){F.remove()}),u.listeners.forEach(function(F){F.el.removeEventListener(F.type,F.fn)}),u.listeners=[],x=!1;var w=P.lines,h=gsap.timeline({paused:!0,onComplete:function(){x=!0}});if(w.forEach(function(F,G){gsap.set(F,{position:"relative",overflow:"hidden"});var D=ro(d,c.origin);gsap.set(D,{[c.prop]:0}),F.appendChild(D),l&&(gsap.set(F,{zIndex:0,color:l.text}),gsap.set(D,{zIndex:-1})),h.to(D,{[c.prop]:1,duration:be.duration,ease:be.ease},G*Zt);var _=function(){x&&(gsap.to(D,{[c.prop]:0,duration:be.duration,ease:be.ease}),l&&gsap.to(F,{color:l.hoverText,duration:be.duration,ease:be.ease}))},j=function(){x&&(gsap.to(D,{[c.prop]:1,duration:be.duration,ease:be.ease}),l&&gsap.to(F,{color:l.text,duration:be.duration,ease:be.ease}))};!l&&e&&(F.addEventListener("mouseenter",_),F.addEventListener("mouseleave",j),u.listeners.push({el:F,type:"mouseenter",fn:_},{el:F,type:"mouseleave",fn:j}))}),u.timeline=h,p){h.kill();var A=o.querySelectorAll(".highlight-marker-bar");gsap.set(w,{clipPath:Dn(a,0)});var U=function(F){gsap.to(A,{[c.prop]:F,duration:be.duration,ease:be.ease,stagger:Zt,overwrite:!0}),gsap.to(w,{clipPath:Dn(a,F),duration:be.duration,ease:be.ease,stagger:Zt,overwrite:!0})},N=function(){U(1)},E=function(){U(0)};p.addEventListener("cursorlabel:enter",N),p.addEventListener("cursorlabel:leave",E),u.listeners.push({el:p,type:"cursorlabel:enter",fn:N},{el:p,type:"cursorlabel:leave",fn:E});return}var V=ScrollTrigger.create({trigger:o,start:s,once:!0,onEnter:function(){h.play()}});u.scrollTrigger=V}});u.split=g,r.push(u)}),function(){r.forEach(function(o){o.timeline&&o.timeline.kill(),o.scrollTrigger&&o.scrollTrigger.kill(),o.listeners.forEach(function(a){a.el.removeEventListener(a.type,a.fn)}),o.split&&o.split.revert()})}}function Un(n){if(!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let t=.4,r=.4,e=5,o=n.querySelector("[data-cursor-marquee-status]");if(!o)return;let a=o.querySelectorAll("[data-cursor-marquee-text-target]"),i=n.querySelectorAll("[data-cursor-marquee-text]");if(!i.length)return;let s=gsap.quickTo(o,"x",{duration:r,ease:"power3"}),d=gsap.quickTo(o,"y",{duration:r,ease:"power3"}),c=null,l=p=>{s(p.clientX),d(p.clientY)};return window.addEventListener("pointermove",l,{passive:!0}),i.forEach(p=>{p.addEventListener("mouseenter",()=>{c&&clearTimeout(c);let u=p.getAttribute("data-cursor-marquee-text")||"",x=(u.length||1)/e;a.forEach(g=>{g.textContent=u,g.style.animationPlayState="running",g.style.animationDuration=x+"s"}),o.setAttribute("data-cursor-marquee-status","active")}),p.addEventListener("mouseleave",()=>{o.setAttribute("data-cursor-marquee-status","not-active"),c&&clearTimeout(c),c=setTimeout(()=>{a.forEach(u=>{u.style.animationPlayState="paused"})},t*1e3)})}),o.setAttribute("data-cursor-marquee-status","not-active"),function(){window.removeEventListener("pointermove",l),clearTimeout(c),gsap.killTweensOf(o)}}function In(n){let t=[...n.querySelectorAll("video[autoplay]")];if(!t.length)return;let r=o=>{let a=o.play();a&&a.catch&&a.catch(function(){})},e=new IntersectionObserver(o=>{o.forEach(a=>{let i=a.target;a.isIntersecting?r(i):i.paused||i.pause()})},{rootMargin:"100% 0px"});return t.forEach(o=>{o.muted=!0,e.observe(o)}),()=>e.disconnect()}function Hn(n){let t=n.querySelectorAll("[data-flip-element='wrapper']"),r=n.querySelector("[data-flip-element='target']");if(t.length<2||!r)return;let e;function o(){e&&(e.kill(),gsap.set(r,{clearProps:"all"})),e=gsap.timeline({scrollTrigger:{trigger:t[0],start:"center center",endTrigger:t[t.length-1],end:"center center",scrub:.25,onUpdate:function(s){window._flipProgress=s.progress}}}),t.forEach(function(s,d){let c=d+1;if(c<t.length){let l=t[c],p=l.getBoundingClientRect(),u=s.getBoundingClientRect(),x=p.top+window.pageYOffset+l.offsetHeight/2,g=u.top+window.pageYOffset+s.offsetHeight/2,P=x-g;e.add(Flip.fit(r,l,{duration:P,ease:"none"}))}})}o();let a,i=function(){clearTimeout(a),!Wt()&&(a=setTimeout(function(){Wt()||o()},100))};return window.addEventListener("resize",i),function(){clearTimeout(a),window.removeEventListener("resize",i),e&&e.kill(),window._flipProgress=0}}var oo="150%";function ao(n){let t=[];return n.querySelectorAll("textPath").forEach(function(r){let e=r.textContent;r.textContent="";for(let o of e){if(o===" "){r.append(" ");continue}let a=document.createElementNS("http://www.w3.org/2000/svg","tspan");a.textContent=o,r.append(a),t.push(a)}}),t}var At=new WeakMap;function _n(n){let t=n.querySelector('[data-circular-text="wrap"]');if(!t)return function(){};let r=Array.from(t.querySelectorAll('[data-circular-text="svg"] [data-circular-text="line"]'));if(!r.length)return function(){};let e=r.map(function(a){return Array.from(a.querySelectorAll("textPath")).map(function(i){return i.textContent})}),o=r.map(ao);return o.forEach(function(a){gsap.set(a,{fillOpacity:0})}),At.set(n,{wrap:t,lines:r,lineChars:o}),function(){At.delete(n),r.forEach(function(a,i){a.querySelectorAll("textPath").forEach(function(s,d){s.textContent=e[i][d]})})}}function On(n,t){return n.lines.forEach(function(r,e){let o=n.lineChars[e];o.length&&t.fromTo(o,{fillOpacity:0},{fillOpacity:1,stagger:{amount:.7,from:"start"},duration:.7/o.length,ease:"steps(1)"},(parseFloat(r.dataset.at)||0)*.7)}),t}function Vn(n,t){let r=At.get(n);return r&&t.contains(r.wrap)?On(r,gsap.timeline()):null}function Bn(n){let t=At.get(n);if(!t||t.wrap.closest('[data-scroll-driven="wrap"]'))return function(){};let r=On(t,gsap.timeline({scrollTrigger:{trigger:t.wrap,start:"top top",end:"+="+oo,pin:!0,scrub:!0}}));return function(){r.scrollTrigger&&r.scrollTrigger.kill(!0),r.kill()}}var lt="sine.inOut";var Ct=[{4:[30,480]},{5:[0,500],6:[60,460],7:[20,520]}],qn="http://www.w3.org/2000/svg";function Mt(n){let t=document.querySelector("[data-menu-status]"),r=t?t.getBoundingClientRect().bottom:0;return Math.max(window.innerHeight-n.offsetHeight,r)}function Rt(n,t){let r=document.createElementNS(qn,"svg");r.setAttribute("aria-hidden","true"),r.setAttribute("fill","currentColor"),r.style.cssText="display:block;position:absolute;left:0;top:-100lvh;width:100%;height:calc(100% + 100lvh);overflow:hidden;pointer-events:none";let e=document.createElementNS(qn,"path");r.appendChild(e),n.insertBefore(r,n.firstChild);let o={svg:r,blocks:t,lift:{v:0},liftPx:0},a={w:0,top:0},i=!0;o.mark=function(){i=!0},o.measure=function(){let l=n.getBoundingClientRect(),p=r.getBoundingClientRect();a.w=l.width,a.top=l.top-p.top,i=!0};let s=function(){let l=a.w/1360,p=(170*l).toFixed(2),u=o.lift.v*o.liftPx,x="";o.blocks.forEach(function(g){let P=Math.max(g.y,0),w=g.y+170-P;if(w<=0)return;let h=(g.x+(g.a||0)+(g.b||0))*l;x+="M"+h.toFixed(2)+" "+(a.top+P*l-(g.o?u:0)).toFixed(2)+"h"+p+"v"+(w*l).toFixed(2)+"h-"+p+"Z"}),e.getAttribute("d")!==x&&e.setAttribute("d",x)},d=function(){i&&(i=!1,s())},c=new ResizeObserver(o.measure);return c.observe(n),gsap.ticker.add(d),o.destroy=function(){c.disconnect(),gsap.ticker.remove(d),r.remove()},o}var zt=[[0,[0,1]],[0,[1,1]],[0,[2,4,4,4]],[0,[3,6,6,6]],[0,[2,4,4,5]],[0,[3,6,6,7]],[1,[0,0]],[1,[1,2]],[1,[2,3,4,4]],[1,[3,5,5,5]],[1,[3,7,7,7]],[1,[3,5,5,6]],[2,[0,0]],[2,[1,2]],[2,[2,3,4,4]],[2,[3,5,5,5]],[2,[3,7,7,7]],[2,[3,5,5,6]],[3,[0,1]],[3,[1,1]],[3,[2,3,4,4]],[3,[3,5,5,5]],[3,[3,7,7,7]],[3,[3,5,5,6]]],io=1,Wn={stagger:40},so={1:[130,480],2:[110,500],3:[50,560],4:[90,540],5:[20,600],6:[50,580],7:[0,620]},Ft={duration:935,ease:"sine.in"},mt={at:.6,duration:170,stagger:40,ease:"expo.out"},co=100,lo=680,Jt=new WeakMap;function Nn(n){let t=n.querySelector('[data-scroll-driven="wrap"]'),r=t&&t.querySelector('[data-scroll-driven="stage"]');if(!r||getComputedStyle(t).display==="none")return function(){};let e="rgb(255, 255, 255)";for(let c=t.parentElement;c;c=c.parentElement){let l=getComputedStyle(c).backgroundColor;if(l&&l!=="transparent"&&l!=="rgba(0, 0, 0, 0)"){e=l;break}}let o=document.createElement("div");o.setAttribute("aria-hidden","true"),o.style.cssText="position:absolute;inset:0;pointer-events:none;background:"+e+";clip-path:circle(0px at 75% 50%)",r.appendChild(o);let a=Rt(r,zt.map(function([,c]){return{x:c[0]*170,y:-170,a:0,b:0,o:c.length===2}})),i=n.querySelector('[data-scroll-driven="image"]'),s=Array.from(t.querySelectorAll('[data-scroll-driven="om"]')).map(function(c){return SplitText.create(c,{type:"lines",mask:"lines",aria:"none"})}),d=s.flatMap(function(c){return c.lines});return gsap.set(d,{yPercent:110}),Jt.set(n,{wrap:t,stage:r,fig:a,image:i,reveal:o,omLines:d}),function(){Jt.delete(n),a.destroy(),o.remove(),s.forEach(function(c){c.revert()})}}function Xn(n){let t=Jt.get(n);if(!t)return function(){};let r=t.fig,e=r.mark,o=gsap.context(function(){let a=function(){return t.stage.clientWidth/1360},i=function(){return Mt(t.wrap)},s=function(){return Math.ceil(i()+t.stage.getBoundingClientRect().height)},d=170,c=gsap.timeline({paused:!0,onUpdate:e});Ct.forEach(function(F,G){let D=G+1;zt.forEach(function([,_],j){if(_.length<D+2||_[D]===_[D+1])return;let[L,B]=F[_[D+1]];c.fromTo(r.blocks[j],{b:(_[D]-_[1])*170},{b:(_[D+1]-_[1])*170,duration:B,ease:lt,immediateRender:!1},d+L)})});let l=c.duration(),p=gsap.timeline({paused:!0}),u=function(){return Math.ceil(Math.hypot(t.stage.clientWidth*.75,t.stage.clientHeight*.5))+2};p.fromTo(t.reveal,{clipPath:"circle(0px at 75% 50%)"},{clipPath:function(){return"circle("+u()+"px at 75% 50%)"},duration:Ft.duration,ease:Ft.ease,immediateRender:!1},0),t.omLines.length&&p.fromTo(t.omLines,{yPercent:110},{yPercent:0,duration:mt.duration,stagger:mt.stagger,ease:mt.ease,immediateRender:!1},mt.at*Ft.duration);let x=l-d+mt.at*Ft.duration+co,g=Vn(n,t.wrap);g&&g.pause();let P=function(){return Math.ceil(i())*(t.image?2:1)},w=function(){return P()+lo*a()},h=function(){return w()+s()},A=function(){let F=h()+(Math.max(c.duration(),l+p.duration())-d)*a();return g?Math.max(F,h()+x*a()+1.5*window.innerHeight):F},U=ScrollTrigger.create({trigger:t.wrap,start:function(){return"clamp(top "+i()+"px)"},end:function(){return"+="+A()},pin:!0,onRefresh:function(){r.measure(),r.liftPx=s()}}),N=function(F){return function(){return U.start+F()}},E=function(){return window.innerHeight*io-i()};[0,1,2,3].forEach(function(F){let G=gsap.timeline({onUpdate:e,scrollTrigger:{trigger:t.wrap,start:function(){return U.start-E()+F*Wn.stagger*a()},end:function(){return U.start-(3-F)*Wn.stagger*a()},scrub:!0}});zt.forEach(function([D,_],j){_[0]===F&&G.fromTo(r.blocks[j],{y:-170},{y:D*170,duration:1,ease:lt,immediateRender:!1},0)})}),t.image&&gsap.fromTo(t.image,{y:0},{y:function(){return Math.ceil(i())},ease:"power1.out",immediateRender:!1,scrollTrigger:{trigger:t.wrap,start:function(){return U.start},end:N(P),scrub:!0,invalidateOnRefresh:!0}});let V=gsap.timeline({onUpdate:e});zt.forEach(function([,F],G){if(F[0]===F[1])return;let[D,_]=so[F[1]];V.fromTo(r.blocks[G],{a:0},{a:(F[1]-F[0])*170,duration:_,ease:lt,immediateRender:!1},D)}),ScrollTrigger.create({animation:V,trigger:t.wrap,start:N(P),end:N(function(){return P()+V.duration()*a()}),scrub:.8}),gsap.fromTo(r.lift,{v:0},{v:1,ease:"none",immediateRender:!1,onUpdate:e,scrollTrigger:{trigger:t.wrap,start:N(w),end:N(h),scrub:!0}}),ScrollTrigger.create({animation:c,trigger:t.wrap,start:N(function(){return h()-d*a()}),end:N(function(){return h()+(c.duration()-d)*a()}),scrub:.8}),ScrollTrigger.create({animation:p,trigger:t.wrap,start:N(function(){return h()+(l-d)*a()}),end:N(function(){return h()+(l-d+p.duration())*a()}),scrub:!0,invalidateOnRefresh:!0}),g&&ScrollTrigger.create({animation:g,trigger:t.wrap,start:N(function(){return h()+x*a()}),end:N(function(){return h()+x*a()+1.5*window.innerHeight}),scrub:.8})});return function(){o.revert()}}var Se=1920,Me=1080,Qt="#E5E5E5",en="#000000",Yn="http://www.w3.org/2000/svg";function $n(n){let t=n.querySelector("[data-house]");if(!t)return;let r=document.createElementNS(Yn,"svg");r.setAttribute("viewBox",`0 0 ${Se} ${Me}`),r.setAttribute("preserveAspectRatio","none"),r.setAttribute("aria-hidden","true"),r.style.cssText="display:block;width:100%;height:100%;";let e=(v,I)=>{let S=document.createElementNS(Yn,v);return S.setAttribute("fill",I),r.appendChild(S),S},o=e("polygon",Qt),a=e("polygon",en),i=e("rect",en),s=e("rect",Qt),d=e("rect",Qt),c=e("rect",en);[i,s,d,c].forEach(v=>v.setAttribute("shape-rendering","crispEdges")),t.appendChild(r);let l=(v,I,S,te,J)=>{v.setAttribute("x",I),v.setAttribute("y",S),v.setAttribute("width",Math.max(0,te)),v.setAttribute("height",Math.max(0,J))},p={x:Se*(2/3),y:Me*(1/3)},u=.1,x=.9,g={x:p.x,y:p.y},P={x:p.x,y:p.y},w={x:p.x,y:p.y},h=!1,A=()=>gsap.to(w,{x:gsap.utils.random(Se*.327,Se*.807),duration:gsap.utils.random(4,7),ease:"sine.inOut",onComplete:A}),U=()=>gsap.to(w,{y:gsap.utils.random(Me*.193,Me*.673),duration:gsap.utils.random(2,4),ease:"sine.inOut",onComplete:U});A(),U();function N(){let v=gsap.utils.clamp(Se*u,Se*x,g.x),I=Se-v,S=gsap.utils.clamp(Me*u,Me*x,g.y),te=Me-S;o.setAttribute("points",`0,${S} ${v},0 ${Se},${S} ${Se},${Me} 0,${Me}`),a.setAttribute("points",`${Se},${S} ${v},0 ${v},${S}`),l(i,0,S,v,te);let J=v*.25,C=te*(2/3);l(s,v/2-J/2,S+te-C,J,C),l(d,v,S,I,te);let H=I*.5,R=te/3;l(c,v+I/2-H/2,S+te/2-R/2,H,R)}let E=.1,V=.03;function F(){let I=1-Math.pow(1-(h?E:V),gsap.ticker.deltaRatio(60)),S=h?P:w;g.x+=(S.x-g.x)*I,g.y+=(S.y-g.y)*I,N()}let G=(v,I)=>{let S=t.getBoundingClientRect();!S.width||!S.height||(P.x=gsap.utils.clamp(0,Se,(v-S.left)/S.width*Se),P.y=gsap.utils.clamp(0,Me,(I-S.top)/S.height*Me),h=!0)},D=()=>{h=!1},_=(v,I)=>{let S=t.getBoundingClientRect();v>=S.left&&v<=S.right&&I>=S.top&&I<=S.bottom?G(v,I):D()},L=window.matchMedia("(hover: hover) and (pointer: fine)").matches?_e(_):null,B=v=>{let I=v.touches[0];I&&G(I.clientX,I.clientY)},q={passive:!0};t.addEventListener("touchstart",B,q),t.addEventListener("touchmove",B,q),t.addEventListener("touchend",D,q),t.addEventListener("touchcancel",D,q);let Y=!1,W=()=>{Y||(Y=!0,gsap.ticker.add(F))},T=()=>{Y&&(Y=!1,gsap.ticker.remove(F))},b=ScrollTrigger.create({trigger:t,start:"top bottom",end:"bottom top",onToggle:v=>v.isActive?W():T()});return N(),W(),function(){T(),b.kill(),gsap.killTweensOf(w),L&&L(),t.removeEventListener("touchstart",B,q),t.removeEventListener("touchmove",B,q),t.removeEventListener("touchend",D,q),t.removeEventListener("touchcancel",D,q),r.remove()}}var uo="http://www.w3.org/2000/svg";var vo=4.1343749999999995,fo="#AFAFAF",po="#000000",mo=5e3,go=[{deg:0,dx:1,dy:0},{deg:90,dx:0,dy:1},{deg:180,dx:-1,dy:0},{deg:270,dx:0,dy:-1}],ho=0,jn=(n,t)=>{if(n<0||t<0||n>=20||t>=20)return!1;let r=20/2;return Math.hypot(n+.5-r,t+.5-r)<=r},De=(n,t)=>{let r=document.createElementNS(uo,n);return Object.keys(t).forEach(e=>r.setAttribute(e,t[e])),r};function Kn(n){let t=n.querySelectorAll("[data-pulse-dots]");if(!t.length)return;let r=[];return t.forEach(e=>{let o="pulse-dots-liquid-"+ ++ho;e.setAttribute("data-pulse-dots-paused","");let a=De("svg",{class:"pulse-dots__svg",viewBox:"0 0 1000 1000","aria-hidden":"true"});a.style.setProperty("--pd-step",`${31.5}px`);let i=De("filter",{id:o,filterUnits:"userSpaceOnUse",x:0,y:0,width:1e3,height:1e3});i.append(De("feGaussianBlur",{in:"SourceGraphic",stdDeviation:vo.toFixed(2)}),De("feColorMatrix",{values:"1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 20 -10"}));let s=De("defs",{});s.appendChild(i);let d=De("rect",{width:1e3,height:1e3,fill:fo}),c=De("g",{filter:`url(#${o})`,fill:po});for(let p=0;p<20;p++)for(let u=0;u<20;u++){if(!jn(u,p))continue;let x=go.filter(A=>jn(u+A.dx,p+A.dy)),g=x[Math.floor(Math.random()*x.length)],P=185+u*31.5+27.5625/2,w=185+p*31.5+27.5625/2,h=De("g",{transform:`rotate(${g.deg} ${P} ${w})`});h.style.setProperty("--anim-delay",`-${Math.floor(Math.random()*mo)}ms`),h.append(De("circle",{class:"pulse-dots__dot is--first",cx:P,cy:w,r:27.5625/2}),De("circle",{class:"pulse-dots__dot is--last",cx:P,cy:w,r:27.5625/2})),c.appendChild(h)}a.append(s,d,c),e.appendChild(a);let l=ScrollTrigger.create({trigger:e,start:"top bottom",end:"bottom top",onToggle:p=>e.toggleAttribute("data-pulse-dots-paused",!p.isActive)});e.toggleAttribute("data-pulse-dots-paused",!l.isActive),r.push(()=>{l.kill(),e.removeAttribute("data-pulse-dots-paused"),a.remove()})}),()=>r.forEach(e=>e())}var Lt=`#version 300 es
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
}`],ar=`#version 300 es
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
}`;var tn=60,bo=1.5,Po=1,ir=150,nn=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);function sr(n){let t=n.querySelector("[data-dots-fx]");if(!t||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let r=document.createElement("canvas");r.setAttribute("aria-hidden","true"),Object.assign(r.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block"}),getComputedStyle(t).position==="static"&&(t.style.position="relative"),t.appendChild(r);let e=r.getContext("webgl2",{antialias:!1,alpha:!1,premultipliedAlpha:!1});if(!e){r.remove();return}let o=!!e.getExtension("EXT_color_buffer_float"),a=e.getExtension("KHR_parallel_shader_compile");function i(C,H){let R=e.createShader(C);return e.shaderSource(R,H),e.compileShader(R),R}let s=[];function d(C,H=Zn){let R=e.createProgram(),Q=i(e.VERTEX_SHADER,H),ee=i(e.FRAGMENT_SHADER,C);e.attachShader(R,Q),e.attachShader(R,ee),e.bindAttribLocation(R,0,"aVertexPosition"),e.bindAttribLocation(R,1,"aTextureCoord"),e.linkProgram(R);let se={p:R,v:Q,f:ee,loc:{}};return s.push(se),se}function c(C){let{p:H,v:R,f:Q}=C;e.getProgramParameter(H,e.LINK_STATUS)||console.error("[dots-fx]",e.getProgramInfoLog(H),e.getShaderInfoLog(R),e.getShaderInfoLog(Q));let ee=e.getProgramParameter(H,e.ACTIVE_UNIFORMS);for(let se=0;se<ee;se++){let $=e.getActiveUniform(H,se);C.loc[$.name]=e.getUniformLocation(H,$.name)}e.deleteShader(R),e.deleteShader(Q)}let l={bg:d(Jn,Lt),shapes:Qn.map(C=>d(C,er)),trailSim:d(nr,Lt),trail:d(tr),blur:rr.map(C=>d(C)),bloom:or.map(C=>d(C)),gmap:d(ar,Lt)},p=e.createVertexArray();e.bindVertexArray(p);let u=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,u),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,3,e.FLOAT,!1,0,0);let x=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,x),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,0,0);let g=[];function P(C,H,R=!1){let Q=e.createTexture();e.bindTexture(e.TEXTURE_2D,Q),R&&o?e.texImage2D(e.TEXTURE_2D,0,e.RGBA16F,C,H,0,e.RGBA,e.HALF_FLOAT,null):e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,C,H,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);let ee=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,ee),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Q,0),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT);let se={tex:Q,fb:ee,w:C,h:H};return g.push(se),se}function w(){g.forEach(C=>{e.deleteTexture(C.tex),e.deleteFramebuffer(C.fb)}),g.length=0}function h(C,H,R,Q){e.useProgram(C.p);let ee=H?H.w:r.width,se=H?H.h:r.height;e.bindFramebuffer(e.FRAMEBUFFER,H?H.fb:null),e.viewport(0,0,ee,se);let $=C.loc;$.uMVMatrix&&e.uniformMatrix4fv($.uMVMatrix,!1,nn),$.uPMatrix&&e.uniformMatrix4fv($.uPMatrix,!1,nn),$.uTextureMatrix&&e.uniformMatrix4fv($.uTextureMatrix,!1,nn),$.uResolution&&e.uniform2f($.uResolution,ee,se),$.uArtboardResolution&&e.uniform2f($.uArtboardResolution,1920,1920),$.uAspectRatio&&e.uniform1f($.uAspectRatio,1),$.uMousePos&&e.uniform2f($.uMousePos,A.x,A.y),$.uIsMask&&e.uniform1i($.uIsMask,0),$.uParentTrackMouse&&e.uniform1f($.uParentTrackMouse,0);let ye=0;Object.keys(R).forEach(pe=>{$[pe]&&(e.activeTexture(e.TEXTURE0+ye),e.bindTexture(e.TEXTURE_2D,R[pe].tex),e.uniform1i($[pe],ye),ye++)}),Object.keys(Q||{}).forEach(pe=>{if(!$[pe])return;let Re=Q[pe];Array.isArray(Re)?e.uniform2f($[pe],Re[0],Re[1]):e.uniform1f($[pe],Re)}),e.drawArrays(e.TRIANGLE_STRIP,0,4)}let A={x:.5,y:.5},U={x:.5,y:.5},N=0,E=null,V=0;function F(){w();let C=Math.min(bo,window.devicePixelRatio||1),H=Math.max(1,Math.round(t.clientWidth*C)),R=Math.max(1,Math.round(t.clientHeight*C));r.width=H,r.height=R;let Q=$=>[Math.max(1,Math.round(H*$)),Math.max(1,Math.round(R*$))];E={a:P(H,R),b:P(H,R),pp:[P(...Q(.5),!0),P(...Q(.5),!0)],trail:P(H,R),blur1:P(...Q(1)),blur2:P(...Q(1)),blur3:P(...Q(1)),blur4:P(...Q(1)),bth:P(...Q(1)),bd1:P(...Q(1)),bd2:P(...Q(1)),bs1:P(...Q(1)),bs2:P(...Q(1)),bloom:P(H,R)},h(l.bg,E.a,{});let ee=E.a,se=E.b;l.shapes.forEach($=>{h($,se,{uBgTexture:ee});let ye=ee;ee=se,se=ye}),E.base=ee,V=0}function G(){if(!E)return;let C=E.pp[V],H=E.pp[1-V];h(l.trailSim,H,{uPingPongTexture:C},{uTime:N,uPreviousMousePos:[U.x,U.y]}),V=1-V,h(l.trail,E.trail,{uTexture:E.base,uPingPongTexture:H}),h(l.blur[0],E.blur1,{uTexture:E.trail}),h(l.blur[1],E.blur2,{uTexture:E.blur1}),h(l.blur[2],E.blur3,{uTexture:E.blur2}),h(l.blur[3],E.blur4,{uTexture:E.blur3});let R=E.blur4;h(l.bloom[0],E.bth,{uTexture:R}),h(l.bloom[1],E.bd1,{uTexture:E.bth}),h(l.bloom[2],E.bd2,{uTexture:E.bd1,uBgTexture:R}),h(l.bloom[3],E.bs1,{uTexture:E.bd2}),h(l.bloom[4],E.bs2,{uTexture:E.bs1,uBgTexture:R}),h(l.bloom[5],E.bloom,{uTexture:E.bs2,uBgTexture:R}),h(l.gmap,null,{uTexture:E.bloom},{uTime:0}),U.x=A.x,U.y=A.y}let D=ir,j=_e((C,H)=>{let R=r.getBoundingClientRect();!R.width||!R.height||(A.x=(C-R.left)/R.width,A.y=1-(H-R.top)/R.height,D=0,W())}),L=null,B=0,q=!1;function Y(C){if(!q||D>=ir){L=null;return}if(L=requestAnimationFrame(Y),C-B<1e3/tn-1)return;let H=B?Math.min(C-B,100):1e3/tn;B=C,N+=Po*(H/(1e3/tn)),G(),D++}function W(){I&&q&&!L&&(U.x=A.x,U.y=A.y,B=0,L=requestAnimationFrame(Y))}let T=new IntersectionObserver(([C])=>{q=C.isIntersecting,q?W():L&&(cancelAnimationFrame(L),L=null)});T.observe(t);let b=null,v=new ResizeObserver(()=>{clearTimeout(b),b=setTimeout(()=>{I&&(F(),G())},60)});v.observe(t);let I=!1,S=null;function te(){S=null,s.forEach(c),I=!0,F(),G()}function J(){s.every(C=>e.getProgramParameter(C.p,a.COMPLETION_STATUS_KHR))?te():S=requestAnimationFrame(J)}return a?S=requestAnimationFrame(J):te(),function(){S&&cancelAnimationFrame(S),L&&cancelAnimationFrame(L),L=null,clearTimeout(b),T.disconnect(),v.disconnect(),j(),w(),s.forEach(R=>e.deleteProgram(R.p)),e.deleteBuffer(u),e.deleteBuffer(x),e.deleteVertexArray(p);let H=e.getExtension("WEBGL_lose_context");H&&H.loseContext(),r.remove()}}var yo="#BBC0C8",Eo="#FFFFFF";var rn='"Suisseintl Book", Arial, sans-serif';var cr=[{r:650,start:-47.2},{r:625,start:-2.2},{r:600,start:147.8},{r:575,start:-32.2},{r:550,start:27.8}],To=3,So=1.325,ht=5,wo=.4,lr=20,Ao=2;function ur(n){let t=n.querySelectorAll("[data-text-rings]");if(!t.length)return;let r=[],e=gsap.parseEase("power1.inOut"),o=a=>{let i=(a%ht+ht)%ht/ht;return i<.4?1-e(i/.4):i<.6?0:e((i-.6)/.4)};return t.forEach(a=>{let i=(a.getAttribute("data-text")||"").trim();if(!i)return;let s=Array.from(Array(To).fill(i).join(" ").toUpperCase()),d=window.matchMedia("(prefers-reduced-motion: reduce)").matches,c=document.createElement("canvas");c.setAttribute("aria-hidden","true"),Object.assign(c.style,{display:"block",width:"100%",height:"100%"}),a.appendChild(c);let l=c.getContext("2d"),p=[],u=0,x=new Map,g=2;function P(){l.font=`24px ${rn}`,p=s.map(B=>l.measureText(B).width),u=(3363-p.reduce((B,q)=>B+q,0))/(s.length-1)}let w=null;function h(){x=new Map,l.font=`24px ${rn}`;let L=24,B=24*.35,q=[...new Set(s)].filter(b=>b!==" ").map(b=>({ch:b,w:l.measureText(b).width})),Y=Math.ceil((L+B+g*2)*A),W=0;q.forEach(b=>{b.sx=W,b.sw=Math.ceil((b.w+g*2)*A),W+=b.sw+2}),w=document.createElement("canvas"),w.width=Math.max(1,W),w.height=Math.max(1,Y);let T=w.getContext("2d");T.font=`${24*A}px ${rn}`,T.fillStyle=Eo,T.textBaseline="alphabetic",q.forEach(b=>{T.fillText(b.ch,b.sx+g*A,(g+L)*A),x.set(b.ch,{sx:b.sx,sw:b.sw,x:-b.w/2-g,y:-L-g,w:b.sw/A,h:Y/A})})}let A=1;function U(){let L=Math.min(Ao,window.devicePixelRatio||1),B=a.clientWidth;c.width=Math.max(1,Math.round(B*L)),c.height=Math.max(1,Math.round(a.clientHeight*L)),A=c.width/1920}let N=0;function E(){l.setTransform(1,0,0,1,0,0),l.fillStyle=yo,l.fillRect(0,0,c.width,c.height);let L=d?0:e(N%lr/lr)*Math.PI*2;cr.forEach((B,q)=>{let Y=cr.length-1-q,W=d?0:o(N-ht+Y*wo),T=u+W*So*24,b=2*Math.PI*B.r,v=B.start*Math.PI/180+L,I=0;for(let S=0;S<s.length;S++){let te=p[S];if(I+te>b)break;let J=x.get(s[S]);if(J){let C=v+(I+te/2)/B.r,H=Math.cos(C),R=Math.sin(C);l.setTransform(-R*A,H*A,-H*A,-R*A,(960+B.r*H)*A,(960+B.r*R)*A),l.drawImage(w,J.sx,0,J.sw,w.height,J.x,J.y,J.w,J.h)}I+=te+T}})}let V=(L,B)=>{N+=B/1e3,E()},F=!1,G=()=>{!F&&!d&&(F=!0,gsap.ticker.add(V))},D=()=>{F&&(F=!1,gsap.ticker.remove(V))},_=new ResizeObserver(()=>{U(),h(),E()});_.observe(a),U(),P(),h(),E(),document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>{P(),h(),E()});let j=ScrollTrigger.create({trigger:a,start:"top bottom",end:"bottom top",onToggle:L=>L.isActive?G():D()});j.isActive&&G(),r.push(()=>{D(),j.kill(),_.disconnect(),c.remove()})}),()=>r.forEach(a=>a())}var Ze={radius:4,ease:.12,followEase:.2,ragged:.6,maxSide:.85},vr=n=>{let t=Math.sin(n*127.1+311.7)*43758.5453;return t-Math.floor(t)},Co=n=>{let t=Math.floor(n),r=n-t,e=r*r*(3-2*r);return vr(t)*(1-e)+vr(t+1)*e};function dr(n){let t=n.querySelector("[data-type-field]");if(!t||!window.matchMedia("(min-width: 992px) and (hover: hover) and (pointer: fine)").matches)return;let r=t.getAttribute("data-text");if(!r||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let e=t.parentElement,o=[],a=Array.from(r),i=[0];a.forEach((L,B)=>{L.trim()&&i.push(B+1)});let s=i.length-1,d=L=>a.slice(0,i[L]).join(""),c=0,l=18,p=0,u=0,x=0,g=-1e5,P=-1e5,w=!1,h=!1;function A(){t.textContent="";let L=getComputedStyle(t);c=parseFloat(L.paddingTop),l=parseFloat(L.lineHeight),p=t.offsetHeight;let B=Math.max(1,Math.floor((p-c-parseFloat(L.paddingBottom))/l)),q=document.createDocumentFragment(),Y=[];for(let W=0;W<B;W++){let T=document.createElement("div");T.className="type-field__row",q.appendChild(T),Y.push({el:T,cur:o[W]?o[W].cur:0,drawn:0})}t.appendChild(q),t.setAttribute("aria-hidden","true"),o=Y}function U(L){let B=Math.max(0,Math.min(s,Math.round(L.cur)));B!==L.drawn&&(L.el.textContent=d(B),L.drawn=B)}function N(L,B){if(!o.length)return;let q=Math.min(B,50)/16.667,Y=S=>1-Math.pow(1-S,q),W=ve.scroll,T=Math.min(Math.max(u-W,0),x-W-p);P+=(g-T-c-P)*Y(Ze.followEase);let b=Math.floor(P/l),v=W*.004,I=w&&g>=u-W&&g<=x-W;for(let S=0;S<o.length;S++){let te=o[S],J=Math.abs(S-b),C=0;if(I){if(J===0)C=s;else if(J<=Ze.radius){let H=1-J/(Ze.radius+1);C=1+Math.min(Ze.maxSide,H*(1-Ze.ragged/2+Ze.ragged*Co(S*1.3+v)))*(s-1)}}te.cur+=(C-te.cur)*Y(Ze.ease),U(te)}}function E(){h||(gsap.ticker.add(N),h=!0)}function V(){h&&(gsap.ticker.remove(N),h=!1)}let F=_e((L,B)=>{P<-1e4&&(P=B),g=B,w=!0}),G=()=>{w=!1};document.documentElement.addEventListener("mouseleave",G),A();let D=ScrollTrigger.create({trigger:e,start:"top bottom",end:"bottom top",onRefresh(L){u=L.start+window.innerHeight,x=L.end},onToggle(L){L.isActive?E():V()}});D.isActive&&E();let _,j=()=>{clearTimeout(_),_=setTimeout(()=>{Math.floor((t.offsetHeight-c-parseFloat(getComputedStyle(t).paddingBottom))/l)!==o.length&&(A(),ScrollTrigger.refresh())},150)};return window.addEventListener("resize",j),function(){V(),clearTimeout(_),F(),document.documentElement.removeEventListener("mouseleave",G),window.removeEventListener("resize",j),D.kill(),t.textContent="",t.removeAttribute("aria-hidden")}}var fr={duration:.5,ease:"power3"};function pr(n){let t=n.querySelectorAll("[data-cursor-label]");if(!t.length||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let r=[];if(t.forEach(e=>{let o=e.querySelector("[data-cursor-label-item]");if(!o)return;let a=gsap.quickTo(o,"x",fr),i=gsap.quickTo(o,"y",fr),s=0,d=0,c=!1,l=new ResizeObserver(()=>{s=o.offsetWidth,d=o.offsetHeight});l.observe(o),s=o.offsetWidth,d=o.offsetHeight;let u=_e((g,P)=>{let w=e.getBoundingClientRect();if(!(g>=w.left&&g<=w.right&&P>=w.top&&P<=w.bottom)){c&&(c=!1,e.dispatchEvent(new CustomEvent("cursorlabel:leave")));return}let A=gsap.utils.clamp(0,Math.max(0,w.width-s),g-w.left-s/2),U=gsap.utils.clamp(0,Math.max(0,w.height-d),P-w.top-d/2);if(!c){c=!0,a(A,A),i(U,U),e.dispatchEvent(new CustomEvent("cursorlabel:enter"));return}a(A),i(U)}),x=()=>{c&&(c=!1,e.dispatchEvent(new CustomEvent("cursorlabel:leave")))};document.documentElement.addEventListener("mouseleave",x),r.push(()=>{u(),document.documentElement.removeEventListener("mouseleave",x),l.disconnect(),gsap.killTweensOf(o),gsap.set(o,{clearProps:"transform"})})}),!!r.length)return()=>r.forEach(e=>e())}var Mo=["#555555","#727272","#838383","#B1B1B1","#D3D3D3","#E5E5E5"],Ro=["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","0","1","2","3","4","5","6","7","8","9","<",">","%","&","@","!","#","$","^","*","(",")","-","_","+","=","{","}","[","]","|","\\",":",";",'"',"?","/","~","`"],Fo="#FFFFFF";var mr="power3.out";function gr(n){let t=n.querySelectorAll("[data-scramble-hover] [data-split]");if(!t.length||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let r=[];return t.forEach(e=>{let o=[],a=[],i=[];function s(){if(a.length&&a[0].isConnected)return;let p=e.querySelectorAll(":scope > div > div");o=(p.length?[...p]:[e]).map(x=>SplitText.create(x,{type:"chars",aria:"none"})),a=o.flatMap(x=>x.chars),i=p.length?[...e.children].map(x=>({el:x,overflow:x.style.overflow})):[],a.forEach(x=>{x.dataset.orig=x.textContent})}function d(p){p.textContent=p.dataset.orig,p.style.border=""}let c=()=>{s(),i.forEach(u=>{u.el.style.overflow="visible"});let p=(a.length-1)/2;a.forEach((u,x)=>{gsap.to(u,{color:Fo,ease:mr,duration:.3,delay:Math.abs(x-p)*.03,overwrite:"auto",onStart:()=>{let g=gsap.utils.random(["0","1"]),P=gsap.utils.random(["0","1","2"]);g==1&&(u.textContent=gsap.utils.random(Ro)),P==1&&(u.style.border=`1px solid ${gsap.utils.random(Mo)}`)}})})},l=()=>{if(!a.length)return;let p=getComputedStyle(e).color,u=(a.length-1)/2;i.forEach(x=>{x.el.style.overflow=x.overflow}),a.forEach((x,g)=>{gsap.to(x,{color:p,ease:mr,duration:.3,delay:Math.abs(g-u)*.03,overwrite:"auto",onStart:()=>d(x)})})};e.addEventListener("mouseenter",c),e.addEventListener("mouseleave",l),r.push(()=>{e.removeEventListener("mouseenter",c),e.removeEventListener("mouseleave",l),gsap.killTweensOf(a),o.forEach(p=>p.revert()),o=[],a=[],i=[]})}),()=>r.forEach(e=>e())}var zo=1,Lo=1,Do=2,ko=[[1,0],[0,1],[2,1],[0,2],[2,2],[1,3]],hr=[[0,[4,4,4]],[0,[6,6,6]],[0,[4,4,5]],[0,[6,6,7]],[1,[3,4,4]],[1,[5,5,5]],[1,[7,7,7]],[1,[5,5,6]],[2,[3,4,4]],[2,[5,5,5]],[2,[7,7,7]],[2,[5,5,6]],[3,[3,4,4]],[3,[5,5,5]],[3,[7,7,7]],[3,[5,5,6]]],xr=new WeakMap;function br(n){let t=Array.from(n.querySelectorAll("[data-info-logo]"));if(!t.length)return function(){};let r=t.map(function(e){let o=hr.map(function([i,s]){return{x:s[0]*170,y:i*170,o:!1}}).concat(ko.map(function([i,s]){return{x:i*170,y:s*170,o:!0}})),a=Rt(e,o);return xr.set(e,a),a});return function(){r.forEach(function(e){e.destroy()})}}function Pr(n){let t=Array.from(n.querySelectorAll("[data-info-logo]"));if(!t.length)return function(){};let r=gsap.matchMedia();return r.add("(min-width: 1280px)",function(){t.filter(function(e){return e.getClientRects().length}).forEach(Uo)}),function(){r.revert()}}function Uo(n){let t=n.parentElement,r=xr.get(n);if(!r)return;let e=Array.from(n.querySelectorAll("[data-info-logo-layer]")),o=r.mark;function a(){return n.offsetWidth/1360}function i(){return Mt(t)}function s(){let x=n.getBoundingClientRect(),g=t.getBoundingClientRect();return Math.ceil(i()+(x.bottom-g.top))}let d=gsap.timeline({paused:!0,onUpdate:o});Ct.forEach(function(x,g){hr.forEach(function([,P],w){if(P[g]===P[g+1])return;let[h,A]=x[P[g+1]];d.fromTo(r.blocks[w],{x:P[g]*170},{x:P[g+1]*170,duration:A,ease:lt,immediateRender:!1},h)})});let c=gsap.timeline({paused:!0}),l=d.duration();e.forEach(function(x,g){c.set(x,{visibility:"visible"},l+(zo+Lo*g)*170)}),c.to({},{duration:e.length?Do*170:0},Math.max(c.duration(),l));let p=function(){return Math.max(c.duration(),l)},u=ScrollTrigger.create({trigger:t,start:function(){return"clamp(top "+i()+"px)"},end:function(){return"+="+(s()+p()*a())},pin:!0,onRefresh:function(){r.measure(),r.liftPx=s()}});gsap.fromTo(r.lift,{v:0},{v:1,ease:"none",immediateRender:!1,onUpdate:o,scrollTrigger:{trigger:t,start:function(){return u.start},end:function(){return u.start+s()},scrub:!0}}),ScrollTrigger.create({animation:d,trigger:t,start:function(){return u.start+s()},end:function(){return u.start+s()+l*a()},scrub:.8}),e.length&&ScrollTrigger.create({animation:c,trigger:t,start:function(){return u.start+s()},end:function(){return u.start+s()+c.duration()*a()},scrub:!0})}function on(n,t){let r=null;ie(Rn(n)),ie($n(n)),ie(gr(n)),ie(Nn(n)),ie(_n(n)),ie(br(n)),ie(Fn(n));let e=document.querySelector("[data-load-wrap]");return e&&(r=t&&!sessionStorage.getItem("visited")?zn(n):null,r?ie(function(){r.kill()}):(gsap.set(e,{display:"none"}),gsap.set("[data-load-reset]",{autoAlpha:1}))),ie(kn(n)),ie(Un(n)),ie(Et(n)),yt(n),ie(In(n)),r}function Dt(n){if(ie(Xn(n)),ie(Pr(n)),ie(Bn(n)),n.querySelector("[data-flip-element]")){let t=gsap.matchMedia();t.add("(min-width: 992px)",()=>Hn(n)),ie(()=>t.revert())}ie(at(n.querySelector("[data-type-field]"),()=>dr(n))),ie(pr(n)),ie(at(n.querySelector("[data-pulse-dots]"),()=>Kn(n))),ie(sr(n)),ie(ur(n)),ScrollTrigger.sort()}var Io={lines:{duration:.8,stagger:.08},words:{duration:.6,stagger:.06},chars:{duration:.4,stagger:.01}};function kt(n){var t=[];return n.querySelectorAll("[data-split]").forEach(function(r){var e=r.dataset.splitReveal||"lines",o=e==="lines"?"lines":e==="words"?"lines, words":"lines, words, chars";t.push(SplitText.create(r,{type:o,mask:"lines",autoSplit:!0,reduceWhiteSpace:!1,aria:e==="lines"?"none":"auto",deepSlice:!1,onSplit:function(a){gsap.set(r,{autoAlpha:1});var i=Io[e],s={yPercent:110,duration:i.duration,stagger:i.stagger,ease:"expo.out"};return r._splitInVP===void 0&&(r._splitInVP=ScrollTrigger.isInViewport(r)),r._splitInVP?s.delay=.5:s.scrollTrigger={trigger:r,start:"clamp(top 75%)",once:!0},gsap.from(a[e],s)}}))}),function(){t.forEach(function(r){r.revert()})}}var wr=Hr(yr());var Er=window.matchMedia("(prefers-reduced-motion: reduce)"),cn=.9;function Tr(n){let t=document.querySelector("[data-transition-wrap]"),r=t&&t.querySelector("[data-transition-dark]"),e=gsap.timeline({onComplete:()=>{n.remove(),t&&gsap.set(t,{clearProps:"zIndex"})}});if(Er.matches||!r)return e.set(n,{autoAlpha:0});e.set(t,{zIndex:2}),e.fromTo(r,{autoAlpha:0},{autoAlpha:Pt,duration:cn,ease:Le},0);let o=gsap.getProperty(n,"y");return e.fromTo(n,{y:o},{y:o-window.innerHeight*.25,duration:cn,ease:Le},0),e.set(r,{autoAlpha:0}),e}function ln(n,t,r="100vh"){let e=gsap.timeline();return Er.matches?e.set(n,{autoAlpha:1}):(e.set(n,{zIndex:3},0),e.fromTo(n,{y:r},{y:"0vh",duration:cn,ease:Le},0)),e.add("pageReady"),e.call(function(){gsap.set(n,{clearProps:"zIndex"}),t(n)},null,"pageReady"),new Promise(o=>{e.call(o,null,"pageReady")})}function un(n,t,r){let e=document.querySelector("[data-transition-wrap]"),o=e&&e.querySelector("[data-transition-dark]");e&&gsap.set(e,{zIndex:2}),gsap.set(n,{position:"relative"});let a=ln(n,t,r);return document.documentElement.classList.add("is--entered"),a.then(function(){o&&gsap.set(o,{autoAlpha:0}),e&&gsap.set(e,{clearProps:"zIndex"})})}var Je=null,vn=!1;function dn(n){gsap.set(n,{clearProps:"position,top,left,right,transform"}),window.scrollTo(0,0),ve.scrollTo(0,{immediate:!0,force:!0}),ve.resize()}function Ho(n){let t=n.querySelector("h1")||n;t.hasAttribute("tabindex")||t.setAttribute("tabindex","-1"),t.focus({preventScroll:!0})}var Sr={sync:!0,beforeLeave(n){vn=Xt({keepCurtain:!0}),ve.stop(),Je||(Je=Nt()),ScrollTrigger.getAll().forEach(function(t){t.kill(!1)}),gsap.set(n.current.container,{y:-window.scrollY}),window.scrollTo(0,0),ve.scrollTo(0,{immediate:!0,force:!0})},beforeEnter(n){Je||(Je=Nt()),gsap.set(n.next.container,{position:"fixed",top:0,left:0,right:0}),xn(),on(n.next.container,!1)},leave(n){return Tr(n.current.container,n.next.container)},enter(n){return vn&&(mn(),vn=!1),ie(kt(n.next.container)),ln(n.next.container,dn)},afterLeave(){Je&&(Je(),Je=null)},afterEnter(n){bn(n),Dt(n.next.container),ve.start(),ScrollTrigger.refresh(),Ho(n.next.container)}};document.addEventListener("DOMContentLoaded",function(){barba.use(wr.default),barba.init({preventRunning:!0,timeout:7e3,prevent:function({el:n}){if(!n||!n.href)return!1;let t=new URL(n.href,location.href);return!!t.hash&&t.pathname===location.pathname},transitions:[{name:"default",...Sr,once(n){let t=document.querySelector("[data-menu-status]");gn(),hn(),t&&(yt(t),Et(t)),document.querySelector("[data-load-wrap]")||sessionStorage.setItem("visited","1");let r=n.next.container,e=on(r,!0);e?(e.pause(0),requestAnimationFrame(function(){requestAnimationFrame(function(){gsap.ticker.lagSmoothing(50,17),e.play()})}),e.call(function(){let o=document.querySelector("[data-load-bg]");ie(kt(r)),un(r,function(a){dn(a),Dt(a),ScrollTrigger.refresh(),gsap.delayedCall(0,function(){gsap.ticker.lagSmoothing(0),ve.start()})},o?o.offsetHeight:void 0)},null,"hideContent")):(ve.stop(),requestAnimationFrame(function(){requestAnimationFrame(function(){gsap.ticker.lagSmoothing(50,17),ie(kt(r)),un(r,function(o){dn(o),Dt(o),ScrollTrigger.refresh(),gsap.delayedCall(0,function(){gsap.ticker.lagSmoothing(0),ve.start()})})})}))}},{name:"self",...Sr}]}),window.addEventListener("pageshow",function(n){n.persisted&&ScrollTrigger.refresh()})});})();
