/*! (c) 2026 Mohamed Awf Bobber. All rights reserved. Not licensed for reuse. */
import{$,A as ai,C as n,Ct as r,D as i,Dt as a,E as o,Et as s,Ft as c,G as l,Ht as u,It as d,Lt as f,N,Ot as m,Q,Rt as g,S as ee,St as te,Tt as ne,U as re,V as ie,W,a as ae,b as oe,bt as se,dt,et as S,f as y,ft as le,g as ue,jt as de,k,m as et,mt as lt,nt,p as ot,pt as it,r as at,rt,s as st,t as ct,tt,ut as e,v,vt as ut,w as ce,x as en,xt as C,y as w,z as tn,zt as T}from"./preload-helper-Doyfsh8j.js";var E={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},D=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},O=new e(-1,1,1,-1,0,1),nn=new class extends et{constructor(){super(),this.setAttribute(`position`,new o([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new o([0,2,0,0,2,0],2))}},rn=class{constructor(e){this._mesh=new $(nn,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,O)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},b=class extends D{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof s?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=f.clone(e.uniforms),this.material=new s({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new rn(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},A=class extends D{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},an=class extends D{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},on=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new g);this._width=n.width,this._height=n.height,t=new u(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ai}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new b(E),this.copyPass.material.blending=0,this.timer=new c}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}A!==void 0&&(r instanceof A?n=!0:r instanceof an&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new g);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},sn=class extends D{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new v}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},j={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new v(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},cn=class e extends D{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new g(256,256):new g(e.x,e.y),this.clearColor=new v(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new u(i,a,{type:ai,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new u(i,a,{type:ai,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new u(i,a,{type:ai,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=j;this.highPassUniforms=f.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new s({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new g(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=f.clone(E.uniforms),this.blendMaterial=new s({uniforms:this.copyUniforms,vertexShader:E.vertexShader,fragmentShader:E.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new v,this._oldClearAlpha=1,this._basic=new S,this._fsQuad=new rn(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new g(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?t.setRenderTarget(null):t.setRenderTarget(r),this._fsQuad.render(t),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new s({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new g(.5,.5)},direction:{value:new g(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new s({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};cn.BlurDirectionX=new g(1,0),cn.BlurDirectionY=new g(0,1);var M={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},ln=class extends D{constructor(){super(),this.isOutputPass=!0,this.uniforms=f.clone(M.uniforms),this.material=new C({name:M.name,uniforms:this.uniforms,vertexShader:M.vertexShader,fragmentShader:M.fragmentShader}),this._fsQuad=new rn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},w.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},p=new T;function P(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;p.copy(t),p[r]=0,p.normalize();let l=.5*o/(o+s),u=1-p.angleTo(e)/c;return Math.sign(p[n])===1?u*l:s/(o+s)+l+l*(1-u)}var un=class e extends y{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new T,c=new T,l=new T(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,N=u.length/6,m=new T,Q=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*Q,c.y-=Math.sign(c.y)*Q,c.z-=Math.sign(c.z)*Q,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/N)){case 0:m.set(1,0,0),f[a+0]=P(m,c,`z`,`y`,i,n),f[a+1]=1-P(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-P(m,c,`z`,`y`,i,n),f[a+1]=1-P(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-P(m,c,`x`,`z`,i,e),f[a+1]=P(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-P(m,c,`x`,`z`,i,e),f[a+1]=1-P(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-P(m,c,`x`,`y`,i,e),f[a+1]=1-P(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=P(m,c,`x`,`y`,i,e),f[a+1]=1-P(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},dn=Math.PI*2,er=(e,t,n)=>{let r=Math.max(0,Math.min(1,.5+.5*(t-e)/n));return t*(1-r)+e*r-n*r*(1-r)},F=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)},tr=(e,t)=>{let n=Math.PI/3,r=(e%n+n)%n-n/2;return Math.min(t/Math.cos(r),t*1.128)};function nr(e,t,n){let r=[];for(let i=0;i<e.length-1;i++){let[a,o]=e[i],[s,c]=e[i+1],l=Math.hypot(s-a,c-o),u=e[i][2]||t,d=Math.max(1,Math.round((l-2*n)/u)),f=Math.min(n/l,.4);for(let e=0;e<=d;e++){let t=f+(1-2*f)*(e/d);r.push([a+(s-a)*t,o+(c-o)*t])}}return[[...e[0]].slice(0,2),...r,e[e.length-1].slice(0,2)]}function rr(e,t,n,r){let i=e.length,a=new Float32Array((t+1)*i*3),o=new Float32Array((t+1)*i*2),s=[],c=Array.from({length:t+1},(e,n)=>{let r=n/t*6,i=Math.floor(r),a=r-i;return(i+(a+.11*Math.sin(dn*a)))/6*dn}),l=0,u=0;for(let r=0;r<i;r++)for(let s=0;s<=t;s++){let d=c[s],f=n(e[r][0],e[r][1],d);a[l++]=f*Math.cos(d),a[l++]=e[r][0],a[l++]=-f*Math.sin(d),o[u++]=s/t,o[u++]=r/i}for(let e=0;e<i-1+ +!!r;e++)for(let n=0;n<t;n++){let r=e*(t+1)+n,a=(e+1)%i*(t+1)+n;s.push(r,r+1,a,r+1,a+1,a)}let d=new et;d.setAttribute(`position`,new ot(a,3)),d.setAttribute(`uv`,new ot(o,2)),d.setIndex(s),d.computeVertexNormals();let f=d.attributes.normal;for(let e=0;e<i;e++){let n=e*(t+1),r=n+t,i=new T(f.getX(n)+f.getX(r),f.getY(n)+f.getY(r),f.getZ(n)+f.getZ(r)).normalize();f.setXYZ(n,i.x,i.y,i.z),f.setXYZ(r,i.x,i.y,i.z)}return d}var ir=(e,t,n)=>{let r=((e/n-t/dn)%1+1)%1,i=Math.abs(r-.5)*2;return Math.min(1,Math.max(0,i*1.28-.14))};function ar({len:e=7,threadLen:t=4.6,pitch:n=.27,nth:r=72,rowsPerPitch:i=10}={}){let a=1.52,o=-e,s=n/i,c=(1.28+o)/2,l=rr(nr([[o,1e-4,.3],[o,.8,.12],[o+.2,1,s],[o+t,1,.5],[0,1,.2],[0,a*.96,.2],[.06,a*.97,.2],[.07,1.80779832,.16],[.95,1.80779832,.05],[1.28,a*.93,.25],[1.28,1e-4]],.3,.018).map(([e,t])=>[e,t]),r,(e,r,i)=>{if(e>.065)return er(r,tr(i,a),.03);if(e<o+t+.3&&r>.7){let a=F(o+0,o+.28,e)*(1-F(o+t-.25,o+t+.12,e));return r-.155*(1-ir(e,i,n))*Math.max(a,.25*(e<o+.3))}return r});return l.translate(0,-c,0),l}function I(e,t,n){let r=n,i=Array.from({length:t*t},()=>(r=r*16807%0x7fffffff)/0x7fffffff),a=new Float32Array(e*e);for(let n=0;n<e;n++)for(let r=0;r<e;r++){let o=r/e*t,s=n/e*t,c=o|0,l=s|0,u=F(0,1,o-c),d=F(0,1,s-l),f=(e,n)=>i[(n+t)%t*t+(e+t)%t];a[n*e+r]=(f(c,l)*(1-u)+f(c+1,l)*u)*(1-d)+(f(c,l+1)*(1-u)+f(c+1,l+1)*u)*d}return a}function or(e=256){let t=I(e,8,7),n=I(e,32,21),r=I(e,128,5),i=t.map((e,t)=>e*.35+n[t]*.3+r[t]*.35),a=t=>{let n=new Uint8Array(e*e*4);for(let r=0;r<e*e;r++){let e=t(r);n.set([e[0],e[1],e[2],255],r*4)}let r=new en(n,e,e);return r.wrapS=r.wrapT=te,r.generateMipmaps=!0,r.minFilter=l,r.magFilter=W,r.anisotropy=4,r.needsUpdate=!0,r},o=(t,n)=>i[(n+e)%e*e+(t+e)%e];return{normal:a(t=>{let n=t%e,r=t/e|0,i=(o(n-1,r)-o(n+1,r))*1.6,a=(o(n,r-1)-o(n,r+1))*1.6,s=Math.hypot(i,a,1);return[(i/s*.5+.5)*255,(a/s*.5+.5)*255,(1/s*.5+.5)*255]}),rough:a(e=>{let t=150+105*i[e];return[t,t,t]})}}var sr=6.6,cr=4.3,lr=.3,L=1.52,ur=L*1.1547,dr=1.28,ei=-6.6,ti=3.26,R=(e,t,n)=>e+(t-e)*n,ni=e=>Math.max(0,Math.min(1,e)),z=(e,t,n)=>ni((n-e)/(t-e)),B=e=>e*e*(3-2*e),ri=`attribute vec3 p1,p2,p3,n1,n2,n3;uniform float uA,uB,uT;varying vec3 vB;varying vec2 vU;
`,ii=`float k3=smoothstep(uT+.35,uT-.05,p3.y);transformed=mix(mix(mix(position,p1,uA),p2,uB),p3,k3);vB=transformed;vU=uv;`,V=(e,t,n,r={})=>new nt({color:e,metalness:1,roughness:t,normalMap:n.normal,normalScale:new g(.2,.2),roughnessMap:n.rough,...r});async function t(e,{small:t,calm:o,narrow:s}){let c=new st({canvas:e,antialias:!1,powerPreference:`high-performance`}),l=Math.min(devicePixelRatio,t?1.5:1.6);c.setPixelRatio(l),c.toneMapping=4,c.toneMappingExposure=1,c.shadowMap.enabled=!0;let f=new ne,W=new le(26,1,.3,90),S=or(t?128:256);f.background=new v,f.environment=ae(c,{room:3883336,floor:1776928,panels:[[-9,7,7,3,10,9],[10,4,5,1.6,10,7],[0,13,1,13,4,5],[4,2,-11,10,2.2,6],[-10,1,-6,1.6,10,6],[3,-4,11,9,1,1.6],[-3,5,12,1,5,5]]});let y=new ee(0xffffff,2);y.position.set(-5,11,8),y.castShadow=!0,y.shadow.mapSize.setScalar(t?1024:2048),Object.assign(y.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:1,far:34}),y.shadow.radius=7,y.shadow.normalBias=.03,f.add(y);let en=new lt(0xff6a1e,0,24,1.8);f.add(en);let C=new $(new it(160,160),new a({opacity:.3}));C.rotation.x=-Math.PI/2,C.receiveShadow=!0,f.add(C);let w={uA:{value:1},uB:{value:1},uT:{value:0},uHeat:{value:0},uScale:{value:0},uZinc:{value:-9},uTime:{value:0}},E=new k,D=new $(function(e){let t=nr([[ei,1e-4,.25],[ei,.8,.1],[-6.3999999999999995,1,lr/(e?8:13)],[-2.3,1,.12],[0,1,.1],[0,L*.96,.1],[.06,L*.97,.1],[.07,ur*1.03,.055],[.95,ur*1.03,.03],[dr,L*.93,.12],[dr,1e-4]],.2,.018),n=e?84:144,r=[0];for(let e=1;e<t.length;e++)r.push(r[e-1]+Math.hypot(t[e][0]-t[e-1][0],t[e][1]-t[e-1][1]));let i=r[t.findIndex(e=>e[0]>=-1e-6)],a=r[r.length-1]-L*.93,o=e=>{let r=t.map((t,n)=>e(t[0],t[1],n)),i=-1;return rr(r.map(e=>[e[0],e[1]]),n,(e,t,a)=>{i++;let o=i/(n+1)|0;return r[o][2]?r[o][2](t,a,e):t})},s=(e,t)=>e<-6.5999?[ei,Math.min(1,t/.8)]:[e,1],c=e=>ni((r[e]-i)/(a-i)),l=e=>Math.min(1,e/(L*.93)),u=e=>r[e]>=i-1e-6,d=o((e,t,n)=>u(n)?r[n]>a?[ti,l(t)]:[c(n)*ti,1]:s(e,t)),f=o((e,t,n)=>{if(!u(n))return s(e,t);let i=c(n);return r[n]>a?[1.72,l(t)*1.05]:[i*1.72,1+.62*Math.sin(Math.PI*i**.8)**.55+.05*i]}),N=(e,t)=>er(e,tr(t,L),.035),m=o((e,t,n)=>u(n)?[e,t,e>.065?N:null]:s(e,t)),Q=o((e,t,n)=>u(n)?[e,t,e>.065?N:null]:[e,t,e<-2.3+.3&&t>.7?(e,t,n)=>{let r=F(ei,-6.319999999999999,n)*(1-F(-2.55,-2.3+.12,n));return e-.165*(1-ir(n,t,lr))*Math.max(r,.25*(n<-6.3))}:null]),g=d;return[f,m,Q].forEach((e,t)=>{g.setAttribute(`p`+(t+1),e.attributes.position),g.setAttribute(`n`+(t+1),e.attributes.normal)}),g.boundingSphere=new de(new T(0,-1.6,0),8),g}(t),function(e,t){let n=new nt({color:0xffffff,metalness:1,roughness:.5,normalMap:e.normal,normalScale:new g(.22,.22),clearcoat:0,envMapIntensity:1});return n.onBeforeCompile=n=>{Object.assign(n.uniforms,t,{tR:{value:e.rough}}),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
`+ri).replace(`#include <beginnormal_vertex>`,`float kn=smoothstep(uT+.35,uT-.05,p3.y);vec3 objectNormal=normalize(mix(mix(mix(normal,n1,uA),n2,uB),n3,kn));`).replace(`#include <begin_vertex>`,`vec3 transformed;`+ii).replace(`#include <uv_vertex>`,`#include <uv_vertex>
vNormalMapUv=vec2(uv.x*7.,position.y*.42);`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
      varying vec3 vB;varying vec2 vU;uniform float uHeat,uScale,uZinc,uT,uTime;uniform sampler2D tR;
      vec3 hot(float t){return t<=0.?vec3(0.):vec3(smoothstep(.05,.55,t),pow(smoothstep(.22,1.15,t),1.5)*.44,pow(smoothstep(.55,1.3,t),2.2)*.16)*(.10+1.35*t*t);}`).replace(`#include <roughnessmap_fragment>`,`float n0=texture2D(tR,vec2(vU.x*4.,vB.y*.28)).g,n1=texture2D(tR,vec2(vU.x*9.,vB.y*1.1)).g;float roughnessFactor;
      { float bright=smoothstep(uT+.3,uT,vB.y)*(1.-step(0.,vB.y)); float sc=uScale*(1.-bright);
        vec3 raw=vec3(.50,.515,.53)*(.82+.3*n1), scale=mix(vec3(.10,.095,.10),vec3(.27,.24,.22),smoothstep(.55,.9,n0)), base=mix(raw,scale,sc);
        roughnessFactor=mix(.30+.20*n1,.52+.25*n0,sc);
        float z=smoothstep(uZinc-.08,uZinc+.08,vB.y); vec3 g=vB*2.9,c=floor(g); float bd=9.,id=0.;
        for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)for(int k=-1;k<=1;k++){vec3 o=c+vec3(i,j,k),h=fract(sin(vec3(dot(o,vec3(127.1,311.7,74.7)),dot(o,vec3(269.5,183.3,246.1)),dot(o,vec3(113.5,271.9,124.6))))*43758.5);float d=length(g-o-h);if(d<bd){bd=d;id=h.x;}}
        vec3 zc=vec3(.74,.77,.80)*(.90+.14*id); base=mix(base,zc,z); roughnessFactor=mix(roughnessFactor,.20+.12*id+.08*n0,z); diffuseColor.rgb*=base; }`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
      { float along=smoothstep(-2.6,.6,vB.y); float t=uHeat*along; float crust=smoothstep(.74,.92,n0*.62+n1*.45), rim=pow(1.-abs(dot(normalize(vViewPosition),normal)),1.6); totalEmissiveRadiance+=hot(t*(1.-.30*crust-.22*rim)+.05*n1*step(.01,t)); }`)},n}(S,w));D.castShadow=D.receiveShadow=!0,D.frustumCulled=!1,D.customDepthMaterial=new tt({depthPacking:se}),D.customDepthMaterial.onBeforeCompile=e=>{Object.assign(e.uniforms,w),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
`+ri).replace(`#include <begin_vertex>`,`vec3 transformed;`+ii)},E.add(D),f.add(E);let O=new k,nn=function(e){let t=new m;for(let e=0;e<72;e++){let n=e/72*Math.PI*2,r=(e+.72)/72*Math.PI*2,i=(e+.98)/72*Math.PI*2;(e?t.lineTo:t.moveTo).call(t,4.2*Math.cos(n),4.2*Math.sin(n)),t.lineTo(3.98*Math.cos(r),3.98*Math.sin(r)),t.lineTo(4*Math.cos(i),4*Math.sin(i))}t.closePath();let n=(e,n,r)=>{let i=new dt;i.absarc(n,r,e,0,Math.PI*2,!0),t.holes.push(i)};n(.42,0,0);for(let e=0;e<5;e++){let t=e/5*Math.PI*2;n(.36,2*Math.cos(t),2*Math.sin(t))}let r=new ce(t,{depth:.1,bevelEnabled:!0,bevelSize:.015,bevelThickness:.015,bevelSegments:1,curveSegments:40});r.translate(0,0,-.05);let i=V(0xb9bec4,.36,e);i.normalMap=null,i.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vO;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vO=position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vO;`).replace(`#include <normal_fragment_maps>`,`float rr=length(vO.xy);normal=normalize(normal+.05*sin(rr*190.)*vec3(normalize(vO.xy),0.));`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=.30+.12*sin(length(vO.xy)*63.)*sin(length(vO.xy)*21.);`)};let a=new $(r,i);return a.castShadow=!0,a}(S);O.add(nn);let rn=new $(new oe(.85,.85,.4,48),V(2829875,.35,S));rn.rotation.x=Math.PI/2,nn.add(rn),f.add(O);let b=new $(new oe(1,1,4,t?48:96,1),V(8685709,.5,S,{normalScale:new g(.4,.4)}));b.castShadow=b.receiveShadow=!0,f.add(b);let A=new k,an=new $(new un(2.6,3.6,4.2,4,.14),V(3817028,.42,S)),j=new $(new d(1.14,.16,20,64),V(0xd8a13a,.32,S));j.rotation.y=Math.PI/2,j.position.x=1.32,an.castShadow=an.receiveShadow=j.castShadow=!0,A.add(an,j);for(let e of[-1.35,1.35])for(let t of[-1.7,1.7]){let n=new $(ar({len:1,threadLen:.6,nth:36,rowsPerPitch:3}),V(0x9aa0a6,.35,S));n.scale.setScalar(.14),n.rotation.z=-Math.PI/2,n.position.set(1.36,e,t),A.add(n)}f.add(A),f.fog=new i(0,80,200);let M=new k,p=V(5922404,.4,S),P=new k,dn=new $(new tn([[0,0],[2.05,0],[2.2,.12],[2.2,2.2],[2.7,2.35],[2.7,7],[0,7]].map(e=>new g(...e)),72),p),I=new $(new d(2.2,.05,12,72),V(0xd8a13a,.35,S));I.rotation.x=Math.PI/2,I.position.y=1.2,P.add(dn,I);let oi=new $(new tn([[1.04,0],[1.14,0],[3,0],[3.2,-.2],[3.2,-1.7],[3.9,-1.9],[3.9,-8.5],[1.04,-8.5]].map(e=>new g(...e)).reverse(),84),p);oi.receiveShadow=dn.castShadow=oi.castShadow=!0,M.add(P,oi),f.add(M);let si=new k,ci=rr(nr([[-2.5,1e-4],[-2.5,1.5],[-2.4,1.6,lr/(t?7:10)],[2.4,1.6,.1],[2.5,1.5],[2.5,1e-4]],.4,.02),t?72:120,(e,t,n)=>t>1.56?t-.15*ir(e,+-n,lr):t),li=V(9278104,.3,S,{normalScale:new g(.08,.08)}),ui=new $(ci,li),di=new $(ci,li);for(let e of[ui,di]){e.castShadow=e.receiveShadow=!0;let t=new $(new oe(.5,.5,8.4,40),p);e.add(t),si.add(e)}f.add(si);let ea={t:{value:0},hit:{value:0}},H=new $(new it(120,120),new nt({color:0x9aa3ab,metalness:1,roughness:.12,envMapIntensity:.7,normalMap:S.normal}));H.material.onBeforeCompile=e=>{Object.assign(e.uniforms,ea),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vP;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vP=position.xy;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vP;uniform float t,hit;`).replace(`#include <normal_fragment_maps>`,`vec3 a=texture2D(normalMap,vP*.045+t*.011).xyz-.5,b=texture2D(normalMap,vP.yx*.07-t*.014).xyz-.5;float d=length(vP);vec2 rd=vP/max(d,.01);float w=sin(d*3.4-t*4.2)*exp(-d*.20)*hit*.16;vec3 nn=normalize(vec3((a.xy+b.xy)*.34+rd*w,1.));normal=normalize((viewMatrix*vec4(nn.x,nn.z,-nn.y,0.)).xyz);`)},H.rotation.x=-Math.PI/2,f.add(H);let ta=new k,na=function(){let e=document.createElement(`canvas`);e.width=1024,e.height=256;let t=e.getContext(`2d`);t.fillStyle=`#c39a68`,t.fillRect(0,0,1024,256);let n=9,i=()=>(n=n*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<260;e++){let n=i()*256,r=.4+i()*1.8;t.strokeStyle=`rgba(${90+i()*40},${58+i()*24},${28+i()*16},${.08+i()*.26})`,t.lineWidth=r,t.beginPath(),t.moveTo(0,n);for(let r=0;r<=16;r++)t.lineTo(r*64,n+Math.sin(r*.7+e)*3+Math.sin(r*.23+e*2)*5);t.stroke()}for(let e=0;e<5;e++){let e=i()*1024,n=i()*256;for(let r=9;r>0;r--)t.strokeStyle=`rgba(78,46,20,${.1+.05*(9-r)})`,t.lineWidth=1.4,t.beginPath(),t.ellipse(e,n,r*3.4,r*1.6,0,0,7),t.stroke()}let a=new ue(e);return a.colorSpace=r,a.wrapS=a.wrapT=te,a.anisotropy=8,a}(),U=(e,t,n,r,i,a,o=0)=>{let s=na.clone();s.needsUpdate=!0,s.offset.set(Math.random(),Math.random()),s.repeat.set(1,.6);let c=.82+Math.random()*.25,l=new $(new un(e,t,n,2,.04),new rt({map:s,color:new v(c,c,c),roughness:.82}));l.position.set(r,i,a),l.rotation.y=o,l.castShadow=l.receiveShadow=!0,ta.add(l)};for(let e=0;e<3;e++){let t=.5+e*.98;U(7.7,.88,.2,0,t,2.6),U(7.7,.88,.2,0,t,-2.6),U(5.2,.88,.2,3.7,t,0,Math.PI/2),U(5.2,.88,.2,-3.7,t,0,Math.PI/2)}for(let e=0;e<5;e++)U(7.4,.16,1,0,.08,-2+e*1.02);for(let e of[-1,1])for(let t of[-1,1])U(.5,3.1,.16,e*3.35,1.5,t*2.77);f.add(ta);let ra=ar({len:sr,threadLen:cr,pitch:lr,nth:t?36:54,rowsPerPitch:t?5:8}),_=new N(ra,V(0xc6ccd2,.36,S,{normalScale:new g(.25,.25)}),40);_.castShadow=_.receiveShadow=!0,_.frustumCulled=!1,_.count=0,f.add(_);let G,K,q=[],ia=!1,aa=0,oa,sa=new Q,ca=new ut,la=new T,ua=new T(.3,.3,.3),da=()=>oa||=eo();async function eo(){let e=await ct(()=>import(`./rapier-BWUkNcUJ.js`),[],import.meta.url);K=e.default||e,await K.init(),G=new K.World({x:0,y:-14,z:0});let t=K.ColliderDesc,n=(e,n,r,i,a,o)=>G.createCollider(t.cuboid(e,n,r).setTranslation(i,a,o).setFriction(.6).setRestitution(.15));n(20,.5,20,0,-.5,0),n(3.7,.08,2.6,0,.08,0);for(let e of[-1,1])n(3.9000000000000004,6,.1,0,6,e*5.2/2),n(.1,6,2.6,e*7.4/2,6,0)}let to=t?160:420,no=Array.from({length:to},()=>({l:0,p:new T,v:new T,m:1})),ro=new et,J=new Float32Array(to*6),io=new Float32Array(to*6);ro.setAttribute(`position`,new ot(J,3)),ro.setAttribute(`color`,new ot(io,3));let ao=new re(ro,new ie({vertexColors:!0,transparent:!0,blending:2,depthWrite:!1}));ao.frustumCulled=!1,f.add(ao);let oo=0,so=(e,t,n,r,i)=>{for(let a=0;a<e;a++){let e=no[oo++%to];e.p.copy(t),e.v.set(n.x+(Math.random()-.5)*r,n.y+(Math.random()-.5)*r,n.z+(Math.random()-.5)*r).normalize().multiplyScalar(i*(.35+Math.random())),e.l=e.m=.25+Math.random()*.75}},co=e=>{no.forEach((t,n)=>{t.l>0&&(t.l-=e,t.v.y-=12*e,t.v.multiplyScalar(1-.8*e),t.p.addScaledVector(t.v,e),t.p.y<C.position.y&&t.v.y<0&&(t.p.y=C.position.y,t.v.y*=-.4));let r=n*6,i=Math.max(0,t.l/t.m),a=i*i*9;J[r]=t.p.x,J[r+1]=t.p.y,J[r+2]=t.p.z,J[r+3]=t.p.x-t.v.x*.028,J[r+4]=t.p.y-t.v.y*.028,J[r+5]=t.p.z-t.v.z*.028,io.set([a,a*.62*i,a*.22*i,0,0,0],r)}),ro.attributes.position.needsUpdate=ro.attributes.color.needsUpdate=!0},Y=(e,t,n)=>new T(e,t,n),lo=[[Y(1.2,1.2,17.2),Y(-.1,.1,0)],[Y(1.2,4.6,21.5),Y(-2.2,.4,0)],[Y(6,4.6,17),Y(0,.9,0)],[Y(3.2,3.6,19.5),Y(.4,-.6,0)],[Y(3,5.4,17),Y(0,1.4,0)],[Y(4.9,12.2,17.6),Y(-.4,1.5,0)]],uo=[`#c3c9cd`,`#aeb6bc`,`#070505`,`#c9ced2`,`#10171d`,`#d6dadd`].map(e=>new v(e)),es=[2.2,2,.22,2.2,.9,2.6],ts=[1.35,1.3,.3,1.35,.95,1.1],X,ns,Z=1,h=1,rs=()=>{Z=e.clientWidth,h=e.clientHeight,c.setSize(Z,h,!1),W.aspect=Z/h,s()?(W.fov=43,W.setViewOffset(Z,h,0,-h*.2,Z,h)):(W.fov=26,W.setViewOffset(Z,h,-Z*.21,0,Z,h)),W.updateProjectionMatrix(),X?.setSize(Z,h)};(X=new on(c,new u(4,4,{type:ai,samples:t?2:4}))).addPass(new sn(f,W)),ns=new cn(new g(256,256),.5,.7,1),X.addPass(ns),X.addPass(new ln),rs();let is=c.setPixelRatio.bind(c),as=at({setPixelRatio(e){is(e),X.setPixelRatio(e)}},l),os=new n,ss=new ut,cs=new ut,ls={x:0,y:0},us=new T,ds=new T,ec=new T,x=0,tc=0,nc=!1,rc=(e,t,n)=>ss.setFromEuler(os.set(e,t,n));return{frame:function(e,r,i){x+=i?r:0;let a=Math.round(e),s=a>0&&a<6&&Math.abs(e-a)<.1,c=s?a-1:Math.min(5,Math.floor(e)),l=s?a:c,u=s?B((e-a+.1)/.2):0;f.background.copy(uo[c]).lerp(uo[l],u);let d=R(es[c],es[l],u);y.intensity=d,f.environmentIntensity=R(ts[c],ts[l],u),ds.copy(lo[c][0]).lerp(lo[l][0],u),ec.copy(lo[c][1]).lerp(lo[l][1],u),W.position.copy(ds).add(us.set(ls.x*.9,-ls.y*.6,0)),W.lookAt(ec),O.visible=b.visible=e>=1&&e<2,A.visible=b.visible,M.visible=e>=2&&e<3,si.visible=e>=3&&e<4,H.visible=e>=4&&e<5,ta.visible=_.visible=e>=5,C.visible=!H.visible,E.visible=e<5,f.fog.color.copy(f.background),f.fog.near=H.visible?15:80,f.fog.far=H.visible?36:200,w.uTime.value=x;let N=0,m=0;if(E.scale.setScalar(1),e<1)w.uA.value=1,w.uB.value=1,w.uT.value=.5,w.uZinc.value=-20,w.uScale.value=0,E.quaternion.copy(rc(.35,0,.86)).multiply(cs.setFromAxisAngle(us.set(0,1,0),x*.35+e*2.4)),E.position.set(0,0,0).add(us.set(0,2.6,0).applyQuaternion(rc(.35,0,.86))),E.scale.setScalar(1.12),E.position.multiplyScalar(1.12),C.position.y=-5.4;else if(e<2){let n=z(1.08,1.66,e),r=B(z(1.68,1.95,e));w.uA.value=w.uB.value=0,w.uT.value=-20,w.uZinc.value=20,w.uScale.value=.55,E.quaternion.copy(rc(0,0,Math.PI/2)),E.position.set(2.1+r*.9,-.4,0),b.quaternion.copy(E.quaternion),b.position.set(-3.2899999999999996,-.4,0),A.position.set(-4.76,-.4,0),O.position.set(-1.2249999999999996,R(5.1,2.35,B(n))+r*3.2,0),O.rotation.y=Math.PI/2,nn.rotation.z=-x*13,C.position.y=-2.25,i&&n>.12&&n<.99&&so(t?4:9,us.set(-1.2249999999999996,.55-n*1.2,.85),{x:.1,y:.25,z:1},.9,11),m=n>.12&&n<.99?14:0,en.position.set(-1.1599999999999997,.4,1.6)}else if(e<3){let n=z(1.96,2.2,e),r=z(2.24,2.36,e),a=z(2.4,2.52,e),o=z(2.56,2.7,e),s=e=>Math.sin(Math.PI*ni(e)),c=e=>B(ni(e*2));N=B(n)*(1-.72*z(2.7,3,e))*1.12,w.uA.value=c(r)*.55+c(a)*.45,w.uB.value=c(o),w.uT.value=-20,w.uZinc.value=20,w.uScale.value=1,E.quaternion.identity(),E.position.set(0,.02,0);let l=R(R(ti,1.72,w.uA.value),dr,w.uB.value),u=Math.max(s(r),s(a),s(o));P.position.y=R(6.2,l,u),C.position.y=-8;let d=r>=.5&&r<1?1:a>=.5&&a<1?2:o>=.5&&o<1?3:0;if(i&&d&&d!==tc)for(let e=0;e<12;e++){let n=e/12*6.28;so(t?5:16,us.set(Math.cos(n)*1.4,l-.2,Math.sin(n)*1.4),{x:Math.cos(n),y:.35,z:Math.sin(n)},.9,13)}tc=d,m=N*34,en.position.set(0,1.6,2.4)}else if(e<4){let t=z(3.14,3.76,e),n=B(z(3,3.14,e))*(1-B(z(3.8,3.98,e))),r=x*2.2+e*14;w.uA.value=w.uB.value=1,w.uT.value=R(-7,-2.3+.3,B(t)),w.uZinc.value=20,w.uScale.value=1,E.quaternion.copy(rc(0,-r,0)),E.position.set(0,2.2,0);let i=-2.2499999999999996,a=R(4.6,2.54,n);ui.position.set(-a,i,0),di.position.set(a,i,0),ui.rotation.y=r*.62,di.rotation.y=r*.62+Math.PI,C.position.y=-5.2}else if(e<5){let t=B(z(4.02,4.36,e)),n=B(z(4.46,4.88,e)),r=R(R(8.4,-2,t),7.4,n);w.uA.value=w.uB.value=1,w.uT.value=.5,w.uScale.value=1,E.quaternion.copy(rc(0,x*.25,0)),E.position.set(0,r,0),H.position.y=0,w.uZinc.value=e<4.41?20:-20,ea.t.value=x,ea.hit.value=Math.max(0,Math.sin(Math.PI*z(4,5,e))),C.position.y=-30}else C.position.y=0;w.uHeat.value=N,en.intensity=m,ns.strength=.12+.26*ni(N)+(m>0?.16:0),i&&co(r),ao.visible=e>1&&e<3,e>4.4&&!oa&&!o&&da().catch(()=>{}),G&&ta.visible&&(ia&&q.length<40&&(aa-=r)<=0&&(function(){let e=K.RigidBodyDesc,t=K.ColliderDesc,r=G.createRigidBody(e.dynamic().setTranslation((Math.random()-.5)*4.2,8.4,(Math.random()-.5)*2.2).setRotation(new ut().setFromEuler(new n(Math.random()*.8,Math.random()*6,Math.PI/2+(Math.random()-.5)*.9))).setLinvel(0,-5,0).setAngvel({x:(Math.random()-.5)*5,y:0,z:(Math.random()-.5)*5}).setCcdEnabled(!0).setAngularDamping(.5));G.createCollider(t.cylinder(sr/2*.3,.3).setTranslation(0,-.192,0).setDensity(6).setFriction(.45).setRestitution(.12),r),G.createCollider(t.cylinder(.192,.486).setTranslation(0,sr/2*.3,0).setDensity(6).setFriction(.45).setRestitution(.12),r),q.push(r),_.count=q.length}(),aa=.07),i&&(G.timestep=Math.min(1/45,Math.max(1/120,r)),G.step()),q.forEach((e,t)=>{let n=e.translation(),r=e.rotation();_.setMatrixAt(t,sa.compose(la.set(n.x,n.y,n.z),ca.set(r.x,r.y,r.z,r.w),ua))}),_.instanceMatrix.needsUpdate=!0),i&&as(r),nc||X.render(r)},resize:rs,mouse:ls,renderer:c,set skip(e){nc=e},get poured(){return q.length},async pour(e){await da(),e()&&(ia=!0)},reset(){ia=!1,G&&(q.forEach(e=>G.removeRigidBody(e)),q=[],_.count=0)},total:40}}export{t as stage3d};