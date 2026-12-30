/*! (c) 2026 Mohamed Awf Bobber. All rights reserved. Not licensed for reuse. */
import{$ as ae,At as ti,Bt as n,C as r,D as i,Dt as a,E as o,Et as s,Ft as c,It as l,L,Lt as d,O as f,Pt as p,Q as m,Rt as h,S,St as b,T as ee,Tt as v,V as te,X as ne,Z,_,_t as re,bt as x,c as ie,ct as e,et,f as g,ft as se,h as ce,i as le,j as ue,lt,m as oe,o as at,p as nt,pt as rt,t as it,tt,ut,v as C,wt as st,x as ct,xt as de,y as ot,yt as dt,z as en}from"./preload-helper-3ar5vw9y.js";import{a as tn,c as nn,i as rn,l as an,n as on,o as sn,s as cn,t as ln}from"./fasteners-CgUpcGsm.js";var w={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},T=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},E=new e(-1,1,1,-1,0,1),D=new class extends oe{constructor(){super(),this.setAttribute(`position`,new ee([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new ee([0,2,0,0,2,0],2))}},O=class{constructor(e){this._mesh=new Z(D,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,E)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},k=class extends T{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof v?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=l.clone(e.uniforms),this.material=new v({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new O(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},A=class extends T{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},un=class extends T{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},dn=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let r=e.getSize(new d);this._width=r.width,this._height=r.height,t=new n(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:f}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new k(w),this.copyPass.material.blending=0,this.timer=new p}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}A!==void 0&&(r instanceof A?n=!0:r instanceof un&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new d);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},er=class extends T{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new _}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},j={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new _(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`},tr=class e extends T{constructor(e,t=1,r,i){super(),this.strength=t,this.radius=r,this.threshold=i,this.resolution=e===void 0?new d(256,256):new d(e.x,e.y),this.clearColor=new _(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new n(a,o,{type:f,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new n(a,o,{type:f,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let r=new n(a,o,{type:f,depthBuffer:!1});r.texture.name=`UnrealBloomPass.v`+e,r.texture.generateMipmaps=!1,this.renderTargetsVertical.push(r),a=Math.round(a/2),o=Math.round(o/2)}let s=j;this.highPassUniforms=l.clone(s.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new v({uniforms:this.highPassUniforms,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];a=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new d(1/a,1/o),a=Math.round(a/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let L=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=L,this.bloomTintColors=[new h(1,1,1),new h(1,1,1),new h(1,1,1),new h(1,1,1),new h(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=l.clone(w.uniforms),this.blendMaterial=new v({uniforms:this.copyUniforms,vertexShader:w.vertexShader,fragmentShader:w.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new _,this._oldClearAlpha=1,this._basic=new m,this._fsQuad=new O(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new d(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?t.setRenderTarget(null):t.setRenderTarget(r),this._fsQuad.render(t),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new v({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new d(.5,.5)},direction:{value:new d(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new v({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};tr.BlurDirectionX=new d(1,0),tr.BlurDirectionY=new d(0,1);var M={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`},nr=class extends T{constructor(){super(),this.isOutputPass=!0,this.uniforms=l.clone(M.uniforms),this.material=new x({name:M.name,uniforms:this.uniforms,vertexShader:M.vertexShader,fragmentShader:M.fragmentShader}),this._fsQuad=new O(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},C.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},N=new h;function P(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;N.copy(t),N[r]=0,N.normalize();let l=.5*o/(o+s),L=1-N.angleTo(e)/c;return Math.sign(N[n])===1?L*l:s/(o+s)+l+l*(1-L)}var rr=class e extends g{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new h,c=new h,l=new h(e,t,n).divideScalar(2).subScalar(i),L=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=L.length/6,m=new h,S=.5/a;for(let r=0,a=0;r<L.length;r+=3,a+=2)switch(s.fromArray(L,r),c.copy(s),c.x-=Math.sign(c.x)*S,c.y-=Math.sign(c.y)*S,c.z-=Math.sign(c.z)*S,c.normalize(),L[r+0]=l.x*Math.sign(s.x)+c.x*i,L[r+1]=l.y*Math.sign(s.y)+c.y*i,L[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=P(m,c,`z`,`y`,i,n),f[a+1]=1-P(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-P(m,c,`z`,`y`,i,n),f[a+1]=1-P(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-P(m,c,`x`,`z`,i,e),f[a+1]=P(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-P(m,c,`x`,`z`,i,e),f[a+1]=1-P(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-P(m,c,`x`,`y`,i,e),f[a+1]=1-P(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=P(m,c,`x`,`y`,i,e),f[a+1]=1-P(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},ir=6.6,ar=4.3,F=.3,I=1.52,or=I*1.1547,sr=1.28,cr=-6.6,lr=3.26,u=(e,t,n)=>e+(t-e)*n,ur=e=>Math.max(0,Math.min(1,e)),R=(e,t,n)=>ur((n-e)/(t-e)),z=e=>e*e*(3-2*e),dr=`attribute vec3 p1,p2,p3,n1,n2,n3;uniform float uA,uB,uT;varying vec3 vB;varying vec2 vU;
`,ei=`float k3=smoothstep(uT+.35,uT-.05,p3.y);transformed=mix(mix(mix(position,p1,uA),p2,uB),p3,k3);vB=transformed;vU=uv;`,B=(e,t,n,r={})=>new et({color:e,metalness:1,roughness:t,normalMap:n.normal,normalScale:new d(.2,.2),roughnessMap:n.rough,...r});async function t(e,{small:t,calm:l,narrow:p}){let m=new ie({canvas:e,antialias:!1,powerPreference:`high-performance`}),ee=Math.min(devicePixelRatio,t?1.5:1.6);m.setPixelRatio(ee),m.toneMapping=4,m.toneMappingExposure=1,m.shadowMap.enabled=!0;let v=new st,x=new ut(26,1,.3,90),g=nn(t?128:256);v.background=new _,v.environment=at(m,{room:3883336,floor:1776928,panels:[[-9,7,7,3,10,9],[10,4,5,1.6,10,7],[0,13,1,13,4,5],[4,2,-11,10,2.2,6],[-10,1,-6,1.6,10,6],[3,-4,11,9,1,1.6],[-3,5,12,1,5,5]]});let C=new ct(0xffffff,2);C.position.set(-5,11,8),C.castShadow=!0,C.shadow.mapSize.setScalar(t?1024:2048),Object.assign(C.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:1,far:34}),C.shadow.radius=7,C.shadow.normalBias=.03,v.add(C);let w=new rt(0xff6a1e,0,24,1.8);v.add(w);let T=new Z(new se(160,160),new s({opacity:.3}));T.rotation.x=-Math.PI/2,T.receiveShadow=!0,v.add(T);let E={uA:{value:1},uB:{value:1},uT:{value:0},uHeat:{value:0},uScale:{value:0},uZinc:{value:-9},uTime:{value:0}},D=new i,O=new Z(function(e){let t=rn([[cr,1e-4,.25],[cr,.8,.1],[-6.3999999999999995,1,F/(e?8:13)],[-2.3,1,.12],[0,1,.1],[0,I*.96,.1],[.06,I*.97,.1],[.07,or*1.03,.055],[.95,or*1.03,.03],[sr,I*.93,.12],[sr,1e-4]],.2,.018),n=e?84:144,r=[0];for(let e=1;e<t.length;e++)r.push(r[e-1]+Math.hypot(t[e][0]-t[e-1][0],t[e][1]-t[e-1][1]));let i=r[t.findIndex(e=>e[0]>=-1e-6)],a=r[r.length-1]-I*.93,o=e=>{let r=t.map((t,n)=>e(t[0],t[1],n)),i=-1,a=r.map(e=>[e[0],e[1]]);return tn(a,n,(e,t,a)=>{i++;let o=i/(n+1)|0;return r[o][2]?r[o][2](t,a,e):t})},s=(e,t)=>e<-6.5999?[cr,Math.min(1,t/.8)]:[e,1],c=e=>ur((r[e]-i)/(a-i)),l=e=>Math.min(1,e/(I*.93)),L=e=>r[e]>=i-1e-6,d=o((e,t,n)=>L(n)?r[n]>a?[lr,l(t)]:[c(n)*lr,1]:s(e,t)),f=o((e,t,n)=>{if(!L(n))return s(e,t);let i=c(n);return r[n]>a?[1.72,l(t)*1.05]:[i*1.72,1+.62*Math.sin(Math.PI*i**.8)**.55+.05*i]}),p=(e,t)=>sn(e,on(t,I),.035),m=o((e,t,n)=>L(n)?[e,t,e>.065?p:null]:s(e,t)),S=o((e,t,n)=>L(n)?[e,t,e>.065?p:null]:[e,t,e<-2.3+.3&&t>.7?(e,t,n)=>{let r=cn(cr,-6.319999999999999,n)*(1-cn(-2.55,-2.3+.12,n));return e-.165*(1-an(n,t,F))*Math.max(r,.25*(n<-6.3))}:null]),b=d;return[f,m,S].forEach((e,t)=>{b.setAttribute(`p`+(t+1),e.attributes.position),b.setAttribute(`n`+(t+1),e.attributes.normal)}),b.boundingSphere=new ti(new h(0,-1.6,0),8),b}(t),function(e,t){let n=new et({color:0xffffff,metalness:1,roughness:.5,normalMap:e.normal,normalScale:new d(.22,.22),clearcoat:0,envMapIntensity:1});return n.onBeforeCompile=n=>{Object.assign(n.uniforms,t,{tR:{value:e.rough}}),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
`+dr).replace(`#include <beginnormal_vertex>`,`float kn=smoothstep(uT+.35,uT-.05,p3.y);vec3 objectNormal=normalize(mix(mix(mix(normal,n1,uA),n2,uB),n3,kn));`).replace(`#include <begin_vertex>`,`vec3 transformed;`+ei).replace(`#include <uv_vertex>`,`#include <uv_vertex>
vNormalMapUv=vec2(uv.x*7.,position.y*.42);`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
      varying vec3 vB;varying vec2 vU;uniform float uHeat,uScale,uZinc,uT,uTime;uniform sampler2D tR;
      vec3 hot(float t){return t<=0.?vec3(0.):vec3(smoothstep(.05,.55,t),pow(smoothstep(.22,1.15,t),1.5)*.44,pow(smoothstep(.55,1.3,t),2.2)*.16)*(.10+1.35*t*t);}`).replace(`#include <roughnessmap_fragment>`,`float n0=texture2D(tR,vec2(vU.x*4.,vB.y*.28)).g,n1=texture2D(tR,vec2(vU.x*9.,vB.y*1.1)).g;float roughnessFactor;
      { float bright=smoothstep(uT+.3,uT,vB.y)*(1.-step(0.,vB.y)); float sc=uScale*(1.-bright);
        vec3 raw=vec3(.50,.515,.53)*(.82+.3*n1), scale=mix(vec3(.10,.095,.10),vec3(.27,.24,.22),smoothstep(.55,.9,n0)), base=mix(raw,scale,sc);
        roughnessFactor=mix(.30+.20*n1,.52+.25*n0,sc);
        float z=smoothstep(uZinc-.08,uZinc+.08,vB.y); vec3 g=vB*2.9,c=floor(g); float bd=9.,id=0.;
        for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)for(int k=-1;k<=1;k++){vec3 o=c+vec3(i,j,k),h=fract(sin(vec3(dot(o,vec3(127.1,311.7,74.7)),dot(o,vec3(269.5,183.3,246.1)),dot(o,vec3(113.5,271.9,124.6))))*43758.5);float d=length(g-o-h);if(d<bd){bd=d;id=h.x;}}
        vec3 zc=vec3(.74,.77,.80)*(.90+.14*id); base=mix(base,zc,z); roughnessFactor=mix(roughnessFactor,.20+.12*id+.08*n0,z); diffuseColor.rgb*=base; }`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
      { float along=smoothstep(-2.6,.6,vB.y); float t=uHeat*along; float crust=smoothstep(.74,.92,n0*.62+n1*.45), rim=pow(1.-abs(dot(normalize(vViewPosition),normal)),1.6); totalEmissiveRadiance+=hot(t*(1.-.30*crust-.22*rim)+.05*n1*step(.01,t)); }`)},n}(g,E));O.castShadow=O.receiveShadow=!0,O.frustumCulled=!1,O.customDepthMaterial=new ae({depthPacking:dt}),O.customDepthMaterial.onBeforeCompile=e=>{Object.assign(e.uniforms,E),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
`+dr).replace(`#include <begin_vertex>`,`vec3 transformed;`+ei)},D.add(O),v.add(D);let k=new i,A=function(e){let t=new a;for(let e=0;e<72;e++){let n=e/72*Math.PI*2,r=(e+.72)/72*Math.PI*2,i=(e+.98)/72*Math.PI*2;(e?t.lineTo:t.moveTo).call(t,4.2*Math.cos(n),4.2*Math.sin(n)),t.lineTo(3.98*Math.cos(r),3.98*Math.sin(r)),t.lineTo(4*Math.cos(i),4*Math.sin(i))}t.closePath();let n=(e,n,r)=>{let i=new lt;i.absarc(n,r,e,0,Math.PI*2,!0),t.holes.push(i)};n(.42,0,0);for(let e=0;e<5;e++){let t=e/5*Math.PI*2;n(.36,2*Math.cos(t),2*Math.sin(t))}let i=new r(t,{depth:.1,bevelEnabled:!0,bevelSize:.015,bevelThickness:.015,bevelSegments:1,curveSegments:40});i.translate(0,0,-.05);let o=B(0xb9bec4,.36,e);o.normalMap=null,o.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vO;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vO=position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vO;`).replace(`#include <normal_fragment_maps>`,`float rr=length(vO.xy);normal=normalize(normal+.05*sin(rr*190.)*vec3(normalize(vO.xy),0.));`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=.30+.12*sin(length(vO.xy)*63.)*sin(length(vO.xy)*21.);`)};let s=new Z(i,o);return s.castShadow=!0,s}(g);k.add(A);let un=new Z(new ot(.85,.85,.4,48),B(2829875,.35,g));un.rotation.x=Math.PI/2,A.add(un),v.add(k);let j=new Z(new ot(1,1,4,t?48:96,1),B(8685709,.5,g,{normalScale:new d(.4,.4)}));j.castShadow=j.receiveShadow=!0,v.add(j);let M=new i,N=new Z(new rr(2.6,3.6,4.2,4,.14),B(3817028,.42,g)),P=new Z(new c(1.14,.16,20,64),B(0xd8a13a,.32,g));P.rotation.y=Math.PI/2,P.position.x=1.32,N.castShadow=N.receiveShadow=P.castShadow=!0,M.add(N,P);for(let e of[-1.35,1.35])for(let t of[-1.7,1.7]){let n=new Z(ln({len:1,threadLen:.6,nth:36,rowsPerPitch:3}),B(0x9aa0a6,.35,g));n.scale.setScalar(.14),n.rotation.z=-Math.PI/2,n.position.set(1.36,e,t),M.add(n)}v.add(M),v.fog=new o(0,80,200);let ni=new i,ri=B(5922404,.4,g),ii=new i,ai=new Z(new L([[0,0],[2.05,0],[2.2,.12],[2.2,2.2],[2.7,2.35],[2.7,7],[0,7]].map(e=>new d(...e)),72),ri),oi=new Z(new c(2.2,.05,12,72),B(0xd8a13a,.35,g));oi.rotation.x=Math.PI/2,oi.position.y=1.2,ii.add(ai,oi);let si=new Z(new L([[1.04,0],[1.14,0],[3,0],[3.2,-.2],[3.2,-1.7],[3.9,-1.9],[3.9,-8.5],[1.04,-8.5]].map(e=>new d(...e)).reverse(),84),ri);si.receiveShadow=ai.castShadow=si.castShadow=!0,ni.add(ii,si),v.add(ni);let ci=new i,li=tn(rn([[-2.5,1e-4],[-2.5,1.5],[-2.4,1.6,F/(t?7:10)],[2.4,1.6,.1],[2.5,1.5],[2.5,1e-4]],.4,.02),t?72:120,(e,t,n)=>t>1.56?t-.15*an(e,+-n,F):t),ui=B(9278104,.3,g,{normalScale:new d(.08,.08)}),di=new Z(li,ui),ea=new Z(li,ui);for(let e of[di,ea]){e.castShadow=e.receiveShadow=!0;let t=new Z(new ot(.5,.5,8.4,40),ri);e.add(t),ci.add(e)}v.add(ci);let ta={t:{value:0},hit:{value:0}},V=new Z(new se(120,120),new et({color:0x9aa3ab,metalness:1,roughness:.12,envMapIntensity:.7,normalMap:g.normal}));V.material.onBeforeCompile=e=>{Object.assign(e.uniforms,ta),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vP;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vP=position.xy;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vP;uniform float t,hit;`).replace(`#include <normal_fragment_maps>`,`vec3 a=texture2D(normalMap,vP*.045+t*.011).xyz-.5,b=texture2D(normalMap,vP.yx*.07-t*.014).xyz-.5;float d=length(vP);vec2 rd=vP/max(d,.01);float w=sin(d*3.4-t*4.2)*exp(-d*.20)*hit*.16;vec3 nn=normalize(vec3((a.xy+b.xy)*.34+rd*w,1.));normal=normalize((viewMatrix*vec4(nn.x,nn.z,-nn.y,0.)).xyz);`)},V.rotation.x=-Math.PI/2,v.add(V);let na=new i,ra=function(){let e=document.createElement(`canvas`);e.width=1024,e.height=256;let t=e.getContext(`2d`);t.fillStyle=`#c39a68`,t.fillRect(0,0,1024,256);let n=9,r=()=>(n=n*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<260;e++){let n=r()*256,i=.4+r()*1.8;t.strokeStyle=`rgba(${90+r()*40},${58+r()*24},${28+r()*16},${.08+r()*.26})`,t.lineWidth=i,t.beginPath(),t.moveTo(0,n);for(let r=0;r<=16;r++)t.lineTo(r*64,n+Math.sin(r*.7+e)*3+Math.sin(r*.23+e*2)*5);t.stroke()}for(let e=0;e<5;e++){let e=r()*1024,n=r()*256;for(let r=9;r>0;r--)t.strokeStyle=`rgba(78,46,20,${.1+.05*(9-r)})`,t.lineWidth=1.4,t.beginPath(),t.ellipse(e,n,r*3.4,r*1.6,0,0,7),t.stroke()}let i=new ce(e);return i.colorSpace=b,i.wrapS=i.wrapT=de,i.anisotropy=8,i}(),H=(e,t,n,r,i,a,o=0)=>{let s=ra.clone();s.needsUpdate=!0,s.offset.set(Math.random(),Math.random()),s.repeat.set(1,.6);let c=.82+Math.random()*.25,l=new Z(new rr(e,t,n,2,.04),new tt({map:s,color:new _(c,c,c),roughness:.82}));l.position.set(r,i,a),l.rotation.y=o,l.castShadow=l.receiveShadow=!0,na.add(l)};for(let e=0;e<3;e++){let t=.5+e*.98;H(7.7,.88,.2,0,t,2.6),H(7.7,.88,.2,0,t,-2.6),H(5.2,.88,.2,3.7,t,0,Math.PI/2),H(5.2,.88,.2,-3.7,t,0,Math.PI/2)}for(let e=0;e<5;e++)H(7.4,.16,1,0,.08,-2+e*1.02);for(let e of[-1,1])for(let t of[-1,1])H(.5,3.1,.16,e*3.35,1.5,t*2.77);v.add(na);let ia=ln({len:ir,threadLen:ar,pitch:F,nth:t?36:54,rowsPerPitch:t?5:8}),U=new ue(ia,B(0xc6ccd2,.36,g,{normalScale:new d(.25,.25)}),40);U.castShadow=U.receiveShadow=!0,U.frustumCulled=!1,U.count=0,v.add(U);let W,G,K=[],aa=!1,oa=0,sa,ca=new ne,la=new re,ua=new h,da=new h(.3,.3,.3),eo=()=>sa||=to();async function to(){let e=await it(()=>import(`./rapier-BWUkNcUJ.js`),[],import.meta.url);G=e.default||e,await G.init(),W=new G.World({x:0,y:-14,z:0});let t=G.ColliderDesc,n=(e,n,r,i,a,o)=>W.createCollider(t.cuboid(e,n,r).setTranslation(i,a,o).setFriction(.6).setRestitution(.15));n(20,.5,20,0,-.5,0),n(3.7,.08,2.6,0,.08,0);for(let e of[-1,1])n(3.9000000000000004,6,.1,0,6,e*5.2/2),n(.1,6,2.6,e*7.4/2,6,0)}let no=t?160:420,ro=Array.from({length:no},()=>({l:0,p:new h,v:new h,m:1})),io=new oe,q=new Float32Array(no*6),ao=new Float32Array(no*6);io.setAttribute(`position`,new nt(q,3)),io.setAttribute(`color`,new nt(ao,3));let oo=new te(io,new en({vertexColors:!0,transparent:!0,blending:2,depthWrite:!1}));oo.frustumCulled=!1,v.add(oo);let so=0,co=(e,t,n,r,i)=>{for(let a=0;a<e;a++){let e=ro[so++%no];e.p.copy(t),e.v.set(n.x+(Math.random()-.5)*r,n.y+(Math.random()-.5)*r,n.z+(Math.random()-.5)*r).normalize().multiplyScalar(i*(.35+Math.random())),e.l=e.m=.25+Math.random()*.75}},lo=e=>{ro.forEach((t,n)=>{t.l>0&&(t.l-=e,t.v.y-=12*e,t.v.multiplyScalar(1-.8*e),t.p.addScaledVector(t.v,e),t.p.y<T.position.y&&t.v.y<0&&(t.p.y=T.position.y,t.v.y*=-.4));let r=n*6,i=Math.max(0,t.l/t.m),a=i*i*9;q[r]=t.p.x,q[r+1]=t.p.y,q[r+2]=t.p.z,q[r+3]=t.p.x-t.v.x*.028,q[r+4]=t.p.y-t.v.y*.028,q[r+5]=t.p.z-t.v.z*.028,ao.set([a,a*.62*i,a*.22*i,0,0,0],r)}),io.attributes.position.needsUpdate=io.attributes.color.needsUpdate=!0},J=(e,t,n)=>new h(e,t,n),uo=[[J(1.2,1.2,17.2),J(-.1,.1,0)],[J(1.2,4.6,21.5),J(-2.2,.4,0)],[J(6,4.6,17),J(0,.9,0)],[J(3.2,3.6,19.5),J(.4,-.6,0)],[J(3,5.4,17),J(0,1.4,0)],[J(4.9,12.2,17.6),J(-.4,1.5,0)]],es=[`#c3c9cd`,`#aeb6bc`,`#070505`,`#c9ced2`,`#10171d`,`#d6dadd`].map(e=>new _(e)),ts=[2.2,2,.22,2.2,.9,2.6],ns=[1.35,1.3,.3,1.35,.95,1.1],Y,rs,X=1,y=1,is=()=>{X=e.clientWidth,y=e.clientHeight,m.setSize(X,y,!1),x.aspect=X/y,p()?(x.fov=43,x.setViewOffset(X,y,0,-y*.2,X,y)):(x.fov=26,x.setViewOffset(X,y,-X*.21,0,X,y)),x.updateProjectionMatrix(),Y?.setSize(X,y)};(Y=new dn(m,new n(4,4,{type:f,samples:t?2:4}))).addPass(new er(v,x)),rs=new tr(new d(256,256),.5,.7,1),Y.addPass(rs),Y.addPass(new nr),is();let as=m.setPixelRatio.bind(m),os=le({setPixelRatio(e){as(e),Y.setPixelRatio(e)}},ee),ss=new S,cs=new re,ls=new re,us={x:0,y:0},ds=new h,ec=new h,tc=new h,Q=0,nc=0,rc=!1,$=(e,t,n)=>cs.setFromEuler(ss.set(e,t,n));return{frame:function(e,n,r){Q+=r?n:0;let i=Math.round(e),a=i>0&&i<6&&Math.abs(e-i)<.1,o=a?i-1:Math.min(5,Math.floor(e)),s=a?i:o,c=a?z((e-i+.1)/.2):0;v.background.copy(es[o]).lerp(es[s],c);let L=u(ts[o],ts[s],c);C.intensity=L,v.environmentIntensity=u(ns[o],ns[s],c),ec.copy(uo[o][0]).lerp(uo[s][0],c),tc.copy(uo[o][1]).lerp(uo[s][1],c),x.position.copy(ec).add(ds.set(us.x*.9,-us.y*.6,0)),x.lookAt(tc),k.visible=j.visible=e>=1&&e<2,M.visible=j.visible,ni.visible=e>=2&&e<3,ci.visible=e>=3&&e<4,V.visible=e>=4&&e<5,na.visible=U.visible=e>=5,T.visible=!V.visible,D.visible=e<5,v.fog.color.copy(v.background),v.fog.near=V.visible?15:80,v.fog.far=V.visible?36:200,E.uTime.value=Q;let d=0,f=0;if(D.scale.setScalar(1),e<1)E.uA.value=1,E.uB.value=1,E.uT.value=.5,E.uZinc.value=-20,E.uScale.value=0,D.quaternion.copy($(.35,0,.86)).multiply(ls.setFromAxisAngle(ds.set(0,1,0),Q*.35+e*2.4)),D.position.set(0,0,0).add(ds.set(0,2.6,0).applyQuaternion($(.35,0,.86))),D.scale.setScalar(1.12),D.position.multiplyScalar(1.12),T.position.y=-5.4;else if(e<2){let n=R(1.08,1.66,e),i=z(R(1.68,1.95,e));E.uA.value=E.uB.value=0,E.uT.value=-20,E.uZinc.value=20,E.uScale.value=.55,D.quaternion.copy($(0,0,Math.PI/2)),D.position.set(2.1+i*.9,-.4,0),j.quaternion.copy(D.quaternion),j.position.set(-3.2899999999999996,-.4,0),M.position.set(-4.76,-.4,0),k.position.set(-1.2249999999999996,u(5.1,2.35,z(n))+i*3.2,0),k.rotation.y=Math.PI/2,A.rotation.z=-Q*13,T.position.y=-2.25,r&&n>.12&&n<.99&&co(t?4:9,ds.set(-1.2249999999999996,.55-n*1.2,.85),{x:.1,y:.25,z:1},.9,11),f=n>.12&&n<.99?14:0,w.position.set(-1.1599999999999997,.4,1.6)}else if(e<3){let n=R(1.96,2.2,e),i=R(2.24,2.36,e),a=R(2.4,2.52,e),o=R(2.56,2.7,e),s=e=>Math.sin(Math.PI*ur(e)),c=e=>z(ur(e*2));d=z(n)*(1-.72*R(2.7,3,e))*1.12,E.uA.value=c(i)*.55+c(a)*.45,E.uB.value=c(o),E.uT.value=-20,E.uZinc.value=20,E.uScale.value=1,D.quaternion.identity(),D.position.set(0,.02,0);let l=u(u(lr,1.72,E.uA.value),sr,E.uB.value),L=Math.max(s(i),s(a),s(o));ii.position.y=u(6.2,l,L),T.position.y=-8;let p=i>=.5&&i<1?1:a>=.5&&a<1?2:o>=.5&&o<1?3:0;if(r&&p&&p!==nc)for(let e=0;e<12;e++){let n=e/12*6.28;co(t?5:16,ds.set(Math.cos(n)*1.4,l-.2,Math.sin(n)*1.4),{x:Math.cos(n),y:.35,z:Math.sin(n)},.9,13)}nc=p,f=d*34,w.position.set(0,1.6,2.4)}else if(e<4){let t=R(3.14,3.76,e),n=z(R(3,3.14,e))*(1-z(R(3.8,3.98,e))),r=Q*2.2+e*14;E.uA.value=E.uB.value=1,E.uT.value=u(-7,-2.3+.3,z(t)),E.uZinc.value=20,E.uScale.value=1,D.quaternion.copy($(0,-r,0)),D.position.set(0,2.2,0);let i=-2.2499999999999996,a=u(4.6,2.54,n);di.position.set(-a,i,0),ea.position.set(a,i,0),di.rotation.y=r*.62,ea.rotation.y=r*.62+Math.PI,T.position.y=-5.2}else if(e<5){let t=z(R(4.02,4.36,e)),n=z(R(4.46,4.88,e)),r=u(u(8.4,-2,t),7.4,n);E.uA.value=E.uB.value=1,E.uT.value=.5,E.uScale.value=1,D.quaternion.copy($(0,Q*.25,0)),D.position.set(0,r,0),V.position.y=0,E.uZinc.value=e<4.41?20:-20,ta.t.value=Q,ta.hit.value=Math.max(0,Math.sin(Math.PI*R(4,5,e))),T.position.y=-30}else T.position.y=0;E.uHeat.value=d,w.intensity=f,rs.strength=.12+.26*ur(d)+(f>0?.16:0),r&&lo(n),oo.visible=e>1&&e<3,e>4.4&&!sa&&!l&&eo().catch(()=>{}),W&&na.visible&&(aa&&K.length<40&&(oa-=n)<=0&&(function(){let e=G.RigidBodyDesc,t=G.ColliderDesc,n=W.createRigidBody(e.dynamic().setTranslation((Math.random()-.5)*4.2,8.4,(Math.random()-.5)*2.2).setRotation(new re().setFromEuler(new S(Math.random()*.8,Math.random()*6,Math.PI/2+(Math.random()-.5)*.9))).setLinvel(0,-5,0).setAngvel({x:(Math.random()-.5)*5,y:0,z:(Math.random()-.5)*5}).setCcdEnabled(!0).setAngularDamping(.5));W.createCollider(t.cylinder(ir/2*.3,.3).setTranslation(0,-.192,0).setDensity(6).setFriction(.45).setRestitution(.12),n),W.createCollider(t.cylinder(.192,.486).setTranslation(0,ir/2*.3,0).setDensity(6).setFriction(.45).setRestitution(.12),n),K.push(n),U.count=K.length}(),oa=.07),r&&(W.timestep=Math.min(1/45,Math.max(1/120,n)),W.step()),K.forEach((e,t)=>{let n=e.translation(),r=e.rotation();U.setMatrixAt(t,ca.compose(ua.set(n.x,n.y,n.z),la.set(r.x,r.y,r.z,r.w),da))}),U.instanceMatrix.needsUpdate=!0),r&&os(n),rc||Y.render(n)},resize:is,mouse:us,renderer:m,set skip(e){rc=e},get poured(){return K.length},async pour(e){await eo(),e()&&(aa=!0)},reset(){aa=!1,W&&(K.forEach(e=>W.removeRigidBody(e)),K=[],U.count=0)},total:40}}export{t as stage3d};