/*! (c) 2026 Mohamed Awf Bobber. All rights reserved. Not licensed for reuse. */
import{$ as ie,C as ei,Ct as n,D as r,E as i,Et as a,Ft as o,It as s,L as c,Lt as l,Nt as u,O,Pt as f,Q as p,S,T as h,Tt as ee,V,X as te,Z,_,bt as ne,c as re,ct as e,dt,et,f as y,ft as se,gt as ce,h as le,i as ue,j as de,kt as oe,lt,m as nt,o as rt,p as it,t as at,tt,ut,v,vt as ct,wt as x,x as ot,xt as st,y as ae,yt as m,z as en,zt as C}from"./preload-helper-DI-TJrXJ.js";import{a as tn,c as nn,i as rn,l as an,n as on,o as sn,s as cn,t as ln}from"./fasteners-CL0StWFg.js";var w={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},T=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},E=new e(-1,1,1,-1,0,1),D=new class extends nt{constructor(){super(),this.setAttribute(`position`,new h([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new h([0,2,0,0,2,0],2))}},d=class{constructor(e){this._mesh=new Z(D,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,E)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},k=class extends T{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof x?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=o.clone(e.uniforms),this.material=new x({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new d(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},A=class extends T{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},un=class extends T{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},dn=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new s);this._width=n.width,this._height=n.height,t=new C(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:O}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new k(w),this.copyPass.material.blending=0,this.timer=new u}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}A!==void 0&&(r instanceof A?n=!0:r instanceof un&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new s);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},er=class extends T{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new _}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},j={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new _(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`},tr=class e extends T{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new s(256,256):new s(e.x,e.y),this.clearColor=new _(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new C(i,a,{type:O,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new C(i,a,{type:O,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new C(i,a,{type:O,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let c=j;this.highPassUniforms=o.clone(c.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new x({uniforms:this.highPassUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader}),this.separableBlurMaterials=[];let u=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(u[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new s(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let f=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=f,this.bloomTintColors=[new l(1,1,1),new l(1,1,1),new l(1,1,1),new l(1,1,1),new l(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=o.clone(w.uniforms),this.blendMaterial=new x({uniforms:this.copyUniforms,vertexShader:w.vertexShader,fragmentShader:w.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new _,this._oldClearAlpha=1,this._basic=new p,this._fsQuad=new d(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new s(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?t.setRenderTarget(null):t.setRenderTarget(r),this._fsQuad.render(t),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new x({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new s(.5,.5)},direction:{value:new s(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new x({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};tr.BlurDirectionX=new s(1,0),tr.BlurDirectionY=new s(0,1);var M={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`},nr=class extends T{constructor(){super(),this.isOutputPass=!0,this.uniforms=o.clone(M.uniforms),this.material=new m({name:M.name,uniforms:this.uniforms,vertexShader:M.vertexShader,fragmentShader:M.fragmentShader}),this._fsQuad=new d(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},v.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},N=new l;function P(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;N.copy(t),N[r]=0,N.normalize();let l=.5*o/(o+s),u=1-N.angleTo(e)/c;return Math.sign(N[n])===1?u*l:s/(o+s)+l+l*(1-u)}var rr=class e extends y{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new l,c=new l,u=new l(e,t,n).divideScalar(2).subScalar(i),O=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,S=O.length/6,h=new l,ee=.5/a;for(let r=0,a=0;r<O.length;r+=3,a+=2)switch(s.fromArray(O,r),c.copy(s),c.x-=Math.sign(c.x)*ee,c.y-=Math.sign(c.y)*ee,c.z-=Math.sign(c.z)*ee,c.normalize(),O[r+0]=u.x*Math.sign(s.x)+c.x*i,O[r+1]=u.y*Math.sign(s.y)+c.y*i,O[r+2]=u.z*Math.sign(s.z)+c.z*i,f[r+0]=c.x,f[r+1]=c.y,f[r+2]=c.z,Math.floor(r/S)){case 0:h.set(1,0,0),p[a+0]=P(h,c,`z`,`y`,i,n),p[a+1]=1-P(h,c,`y`,`z`,i,t);break;case 1:h.set(-1,0,0),p[a+0]=1-P(h,c,`z`,`y`,i,n),p[a+1]=1-P(h,c,`y`,`z`,i,t);break;case 2:h.set(0,1,0),p[a+0]=1-P(h,c,`x`,`z`,i,e),p[a+1]=P(h,c,`z`,`x`,i,n);break;case 3:h.set(0,-1,0),p[a+0]=1-P(h,c,`x`,`z`,i,e),p[a+1]=1-P(h,c,`z`,`x`,i,n);break;case 4:h.set(0,0,1),p[a+0]=1-P(h,c,`x`,`y`,i,e),p[a+1]=1-P(h,c,`y`,`x`,i,t);break;case 5:h.set(0,0,-1),p[a+0]=P(h,c,`x`,`y`,i,e),p[a+1]=1-P(h,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},ir=6.6,ar=4.3,F=.3,I=1.52,or=I*1.1547,sr=1.28,cr=-6.6,lr=3.26,L=(e,t,n)=>e+(t-e)*n,R=e=>Math.max(0,Math.min(1,e)),z=(e,t,n)=>R((n-e)/(t-e)),B=e=>e*e*(3-2*e),ur=`attribute vec3 p1,p2,p3,n1,n2,n3;uniform float uA,uB,uT;varying vec3 vB;varying vec2 vU;
`,dr=`float k3=smoothstep(uT+.35,uT-.05,p3.y);transformed=mix(mix(mix(position,p1,uA),p2,uB),p3,k3);vB=transformed;vU=uv;`,g=(e,t,n,r={})=>new et({color:e,metalness:1,roughness:t,normalMap:n.normal,normalScale:new s(.2,.2),roughnessMap:n.rough,...r});async function t(e,{small:t,calm:o,narrow:u}){let p=new re({canvas:e,antialias:!1,powerPreference:`high-performance`}),h=Math.min(devicePixelRatio,t?1.5:1.6);p.setPixelRatio(h),p.toneMapping=4,p.toneMappingExposure=1,p.shadowMap.enabled=!0;let y=new n,v=new ut(26,1,.3,90),x=nn(t?128:256);y.background=new _,y.environment=rt(p,{room:3883336,floor:1776928,panels:[[-9,7,7,3,10,9],[10,4,5,1.6,10,7],[0,13,1,13,4,5],[4,2,-11,10,2.2,6],[-10,1,-6,1.6,10,6],[3,-4,11,9,1,1.6],[-3,5,12,1,5,5]]});let m=new ot(0xffffff,2);m.position.set(-5,11,8),m.castShadow=!0,m.shadow.mapSize.setScalar(t?1024:2048),Object.assign(m.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:1,far:34}),m.shadow.radius=7,m.shadow.normalBias=.03,y.add(m);let w=new se(0xff6a1e,0,24,1.8);y.add(w);let T=new Z(new dt(160,160),new ee({opacity:.3}));T.rotation.x=-Math.PI/2,T.receiveShadow=!0,y.add(T);let E={uA:{value:1},uB:{value:1},uT:{value:0},uHeat:{value:0},uScale:{value:0},uZinc:{value:-9},uTime:{value:0}},D=new r,d=new Z(function(e){let t=rn([[cr,1e-4,.25],[cr,.8,.1],[-6.3999999999999995,1,F/(e?8:13)],[-2.3,1,.12],[0,1,.1],[0,I*.96,.1],[.06,I*.97,.1],[.07,or*1.03,.055],[.95,or*1.03,.03],[sr,I*.93,.12],[sr,1e-4]],.2,.018),n=e?84:144,r=[0];for(let e=1;e<t.length;e++)r.push(r[e-1]+Math.hypot(t[e][0]-t[e-1][0],t[e][1]-t[e-1][1]));let i=r[t.findIndex(e=>e[0]>=-1e-6)],a=r[r.length-1]-I*.93,o=e=>{let r=t.map((t,n)=>e(t[0],t[1],n)),i=-1,a=r.map(e=>[e[0],e[1]]);return tn(a,n,(e,t,a)=>{i++;let o=i/(n+1)|0;return r[o][2]?r[o][2](t,a,e):t})},s=(e,t)=>e<-6.5999?[cr,Math.min(1,t/.8)]:[e,1],c=e=>R((r[e]-i)/(a-i)),u=e=>Math.min(1,e/(I*.93)),O=e=>r[e]>=i-1e-6,f=o((e,t,n)=>O(n)?r[n]>a?[lr,u(t)]:[c(n)*lr,1]:s(e,t)),p=o((e,t,n)=>{if(!O(n))return s(e,t);let i=c(n);return r[n]>a?[1.72,u(t)*1.05]:[i*1.72,1+.62*Math.sin(Math.PI*i**.8)**.55+.05*i]}),S=(e,t)=>sn(e,on(t,I),.035),h=o((e,t,n)=>O(n)?[e,t,e>.065?S:null]:s(e,t)),ee=o((e,t,n)=>O(n)?[e,t,e>.065?S:null]:[e,t,e<-2.3+.3&&t>.7?(e,t,n)=>{let r=cn(cr,-6.319999999999999,n)*(1-cn(-2.55,-2.3+.12,n));return e-.165*(1-an(n,t,F))*Math.max(r,.25*(n<-6.3))}:null]),V=f;return[p,h,ee].forEach((e,t)=>{V.setAttribute(`p`+(t+1),e.attributes.position),V.setAttribute(`n`+(t+1),e.attributes.normal)}),V.boundingSphere=new oe(new l(0,-1.6,0),8),V}(t),function(e,t){let n=new et({color:0xffffff,metalness:1,roughness:.5,normalMap:e.normal,normalScale:new s(.22,.22),clearcoat:0,envMapIntensity:1});return n.onBeforeCompile=n=>{Object.assign(n.uniforms,t,{tR:{value:e.rough}}),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
`+ur).replace(`#include <beginnormal_vertex>`,`float kn=smoothstep(uT+.35,uT-.05,p3.y);vec3 objectNormal=normalize(mix(mix(mix(normal,n1,uA),n2,uB),n3,kn));`).replace(`#include <begin_vertex>`,`vec3 transformed;`+dr).replace(`#include <uv_vertex>`,`#include <uv_vertex>
vNormalMapUv=vec2(uv.x*7.,position.y*.42);`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
      varying vec3 vB;varying vec2 vU;uniform float uHeat,uScale,uZinc,uT,uTime;uniform sampler2D tR;
      vec3 hot(float t){return t<=0.?vec3(0.):vec3(smoothstep(.05,.55,t),pow(smoothstep(.22,1.15,t),1.5)*.44,pow(smoothstep(.55,1.3,t),2.2)*.16)*(.10+1.35*t*t);}`).replace(`#include <roughnessmap_fragment>`,`float n0=texture2D(tR,vec2(vU.x*4.,vB.y*.28)).g,n1=texture2D(tR,vec2(vU.x*9.,vB.y*1.1)).g;float roughnessFactor;
      { float bright=smoothstep(uT+.3,uT,vB.y)*(1.-step(0.,vB.y)); float sc=uScale*(1.-bright);
        vec3 raw=vec3(.50,.515,.53)*(.82+.3*n1), scale=mix(vec3(.10,.095,.10),vec3(.27,.24,.22),smoothstep(.55,.9,n0)), base=mix(raw,scale,sc);
        roughnessFactor=mix(.30+.20*n1,.52+.25*n0,sc);
        float z=smoothstep(uZinc-.08,uZinc+.08,vB.y); vec3 g=vB*2.9,c=floor(g); float bd=9.,id=0.;
        for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)for(int k=-1;k<=1;k++){vec3 o=c+vec3(i,j,k),h=fract(sin(vec3(dot(o,vec3(127.1,311.7,74.7)),dot(o,vec3(269.5,183.3,246.1)),dot(o,vec3(113.5,271.9,124.6))))*43758.5);float d=length(g-o-h);if(d<bd){bd=d;id=h.x;}}
        vec3 zc=vec3(.74,.77,.80)*(.90+.14*id); base=mix(base,zc,z); roughnessFactor=mix(roughnessFactor,.20+.12*id+.08*n0,z); diffuseColor.rgb*=base; }`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
      { float along=smoothstep(-2.6,.6,vB.y); float t=uHeat*along; float crust=smoothstep(.74,.92,n0*.62+n1*.45), rim=pow(1.-abs(dot(normalize(vViewPosition),normal)),1.6); totalEmissiveRadiance+=hot(t*(1.-.30*crust-.22*rim)+.05*n1*step(.01,t)); }`)},n}(x,E));d.castShadow=d.receiveShadow=!0,d.frustumCulled=!1,d.customDepthMaterial=new ie({depthPacking:ct}),d.customDepthMaterial.onBeforeCompile=e=>{Object.assign(e.uniforms,E),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
`+ur).replace(`#include <begin_vertex>`,`vec3 transformed;`+dr)},D.add(d),y.add(D);let k=new r,A=function(e){let t=new a;for(let e=0;e<72;e++){let n=e/72*Math.PI*2,r=(e+.72)/72*Math.PI*2,i=(e+.98)/72*Math.PI*2;(e?t.lineTo:t.moveTo).call(t,4.2*Math.cos(n),4.2*Math.sin(n)),t.lineTo(3.98*Math.cos(r),3.98*Math.sin(r)),t.lineTo(4*Math.cos(i),4*Math.sin(i))}t.closePath();let n=(e,n,r)=>{let i=new lt;i.absarc(n,r,e,0,Math.PI*2,!0),t.holes.push(i)};n(.42,0,0);for(let e=0;e<5;e++){let t=e/5*Math.PI*2;n(.36,2*Math.cos(t),2*Math.sin(t))}let r=new ei(t,{depth:.1,bevelEnabled:!0,bevelSize:.015,bevelThickness:.015,bevelSegments:1,curveSegments:40});r.translate(0,0,-.05);let i=g(0xb9bec4,.36,e);i.normalMap=null,i.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vO;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vO=position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vO;`).replace(`#include <normal_fragment_maps>`,`float rr=length(vO.xy);normal=normalize(normal+.05*sin(rr*190.)*vec3(normalize(vO.xy),0.));`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=.30+.12*sin(length(vO.xy)*63.)*sin(length(vO.xy)*21.);`)};let o=new Z(r,i);return o.castShadow=!0,o}(x);k.add(A);let un=new Z(new ae(.85,.85,.4,48),g(2829875,.35,x));un.rotation.x=Math.PI/2,A.add(un),y.add(k);let j=new Z(new ae(1,1,4,t?48:96,1),g(8685709,.5,x,{normalScale:new s(.4,.4)}));j.castShadow=j.receiveShadow=!0,y.add(j);let M=new r,N=new Z(new rr(2.6,3.6,4.2,4,.14),g(3817028,.42,x)),P=new Z(new f(1.14,.16,20,64),g(0xd8a13a,.32,x));P.rotation.y=Math.PI/2,P.position.x=1.32,N.castShadow=N.receiveShadow=P.castShadow=!0,M.add(N,P);for(let e of[-1.35,1.35])for(let t of[-1.7,1.7]){let n=new Z(ln({len:1,threadLen:.6,nth:36,rowsPerPitch:3}),g(0x9aa0a6,.35,x));n.scale.setScalar(.14),n.rotation.z=-Math.PI/2,n.position.set(1.36,e,t),M.add(n)}y.add(M),y.fog=new i(0,80,200);let ti=new r,ni=g(5922404,.4,x),ri=new r,ii=new Z(new c([[0,0],[2.05,0],[2.2,.12],[2.2,2.2],[2.7,2.35],[2.7,7],[0,7]].map(e=>new s(...e)),72),ni),ai=new Z(new f(2.2,.05,12,72),g(0xd8a13a,.35,x));ai.rotation.x=Math.PI/2,ai.position.y=1.2,ri.add(ii,ai);let oi=new Z(new c([[1.04,0],[1.14,0],[3,0],[3.2,-.2],[3.2,-1.7],[3.9,-1.9],[3.9,-8.5],[1.04,-8.5]].map(e=>new s(...e)).reverse(),84),ni);oi.receiveShadow=ii.castShadow=oi.castShadow=!0,ti.add(ri,oi),y.add(ti);let si=new r,ci=tn(rn([[-2.5,1e-4],[-2.5,1.5],[-2.4,1.6,F/(t?7:10)],[2.4,1.6,.1],[2.5,1.5],[2.5,1e-4]],.4,.02),t?72:120,(e,t,n)=>t>1.56?t-.15*an(e,+-n,F):t),li=g(9278104,.3,x,{normalScale:new s(.08,.08)}),ui=new Z(ci,li),di=new Z(ci,li);for(let e of[ui,di]){e.castShadow=e.receiveShadow=!0;let t=new Z(new ae(.5,.5,8.4,40),ni);e.add(t),si.add(e)}y.add(si);let ea={t:{value:0},hit:{value:0}},H=new Z(new dt(120,120),new et({color:0x9aa3ab,metalness:1,roughness:.12,envMapIntensity:.7,normalMap:x.normal}));H.material.onBeforeCompile=e=>{Object.assign(e.uniforms,ea),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vP;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vP=position.xy;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vP;uniform float t,hit;`).replace(`#include <normal_fragment_maps>`,`vec3 a=texture2D(normalMap,vP*.045+t*.011).xyz-.5,b=texture2D(normalMap,vP.yx*.07-t*.014).xyz-.5;float d=length(vP);vec2 rd=vP/max(d,.01);float w=sin(d*3.4-t*4.2)*exp(-d*.20)*hit*.16;vec3 nn=normalize(vec3((a.xy+b.xy)*.34+rd*w,1.));normal=normalize((viewMatrix*vec4(nn.x,nn.z,-nn.y,0.)).xyz);`)},H.rotation.x=-Math.PI/2,y.add(H);let ta=new r,na=function(){let e=document.createElement(`canvas`);e.width=1024,e.height=256;let t=e.getContext(`2d`);t.fillStyle=`#c39a68`,t.fillRect(0,0,1024,256);let n=9,r=()=>(n=n*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<260;e++){let n=r()*256,i=.4+r()*1.8;t.strokeStyle=`rgba(${90+r()*40},${58+r()*24},${28+r()*16},${.08+r()*.26})`,t.lineWidth=i,t.beginPath(),t.moveTo(0,n);for(let r=0;r<=16;r++)t.lineTo(r*64,n+Math.sin(r*.7+e)*3+Math.sin(r*.23+e*2)*5);t.stroke()}for(let e=0;e<5;e++){let e=r()*1024,n=r()*256;for(let r=9;r>0;r--)t.strokeStyle=`rgba(78,46,20,${.1+.05*(9-r)})`,t.lineWidth=1.4,t.beginPath(),t.ellipse(e,n,r*3.4,r*1.6,0,0,7),t.stroke()}let i=new le(e);return i.colorSpace=st,i.wrapS=i.wrapT=ne,i.anisotropy=8,i}(),U=(e,t,n,r,i,a,o=0)=>{let s=na.clone();s.needsUpdate=!0,s.offset.set(Math.random(),Math.random()),s.repeat.set(1,.6);let c=.82+Math.random()*.25,l=new Z(new rr(e,t,n,2,.04),new tt({map:s,color:new _(c,c,c),roughness:.82}));l.position.set(r,i,a),l.rotation.y=o,l.castShadow=l.receiveShadow=!0,ta.add(l)};for(let e=0;e<3;e++){let t=.5+e*.98;U(7.7,.88,.2,0,t,2.6),U(7.7,.88,.2,0,t,-2.6),U(5.2,.88,.2,3.7,t,0,Math.PI/2),U(5.2,.88,.2,-3.7,t,0,Math.PI/2)}for(let e=0;e<5;e++)U(7.4,.16,1,0,.08,-2+e*1.02);for(let e of[-1,1])for(let t of[-1,1])U(.5,3.1,.16,e*3.35,1.5,t*2.77);y.add(ta);let ra=ln({len:ir,threadLen:ar,pitch:F,nth:t?36:54,rowsPerPitch:t?5:8}),W=new de(ra,g(0xc6ccd2,.36,x,{normalScale:new s(.25,.25)}),40);W.castShadow=W.receiveShadow=!0,W.frustumCulled=!1,W.count=0,y.add(W);let G,K,q=[],ia=!1,aa=0,oa,sa=new te,ca=new ce,la=new l,ua=new l(.3,.3,.3),da=()=>oa||=eo();async function eo(){let e=await at(()=>import(`./rapier-BWUkNcUJ.js`),[],import.meta.url);K=e.default||e,await K.init(),G=new K.World({x:0,y:-14,z:0});let t=K.ColliderDesc,n=(e,n,r,i,a,o)=>G.createCollider(t.cuboid(e,n,r).setTranslation(i,a,o).setFriction(.6).setRestitution(.15));n(20,.5,20,0,-.5,0),n(3.7,.08,2.6,0,.08,0);for(let e of[-1,1])n(3.9000000000000004,6,.1,0,6,e*5.2/2),n(.1,6,2.6,e*7.4/2,6,0)}let to=t?160:420,no=Array.from({length:to},()=>({l:0,p:new l,v:new l,m:1})),ro=new nt,J=new Float32Array(to*6),io=new Float32Array(to*6);ro.setAttribute(`position`,new it(J,3)),ro.setAttribute(`color`,new it(io,3));let ao=new V(ro,new en({vertexColors:!0,transparent:!0,blending:2,depthWrite:!1}));ao.frustumCulled=!1,y.add(ao);let oo=0,so=(e,t,n,r,i)=>{for(let a=0;a<e;a++){let e=no[oo++%to];e.p.copy(t),e.v.set(n.x+(Math.random()-.5)*r,n.y+(Math.random()-.5)*r,n.z+(Math.random()-.5)*r).normalize().multiplyScalar(i*(.35+Math.random())),e.l=e.m=.25+Math.random()*.75}},co=e=>{no.forEach((t,n)=>{t.l>0&&(t.l-=e,t.v.y-=12*e,t.v.multiplyScalar(1-.8*e),t.p.addScaledVector(t.v,e),t.p.y<T.position.y&&t.v.y<0&&(t.p.y=T.position.y,t.v.y*=-.4));let r=n*6,i=Math.max(0,t.l/t.m),a=i*i*9;J[r]=t.p.x,J[r+1]=t.p.y,J[r+2]=t.p.z,J[r+3]=t.p.x-t.v.x*.028,J[r+4]=t.p.y-t.v.y*.028,J[r+5]=t.p.z-t.v.z*.028,io.set([a,a*.62*i,a*.22*i,0,0,0],r)}),ro.attributes.position.needsUpdate=ro.attributes.color.needsUpdate=!0},Y=(e,t,n)=>new l(e,t,n),lo=[[Y(1.2,1.2,17.2),Y(-.1,.1,0)],[Y(1.2,4.6,21.5),Y(-2.2,.4,0)],[Y(6,4.6,17),Y(0,.9,0)],[Y(3.2,3.6,19.5),Y(.4,-.6,0)],[Y(3,5.4,17),Y(0,1.4,0)],[Y(4.9,12.2,17.6),Y(-.4,1.5,0)]],uo=[`#c3c9cd`,`#aeb6bc`,`#070505`,`#c9ced2`,`#10171d`,`#d6dadd`].map(e=>new _(e)),es=[2.2,2,.22,2.2,.9,2.6],ts=[1.35,1.3,.3,1.35,.95,1.1],X,ns,b=1,Q=1,rs=()=>{b=e.clientWidth,Q=e.clientHeight,p.setSize(b,Q,!1),v.aspect=b/Q,u()?(v.fov=43,v.setViewOffset(b,Q,0,-Q*.2,b,Q)):(v.fov=26,v.setViewOffset(b,Q,-b*.21,0,b,Q)),v.updateProjectionMatrix(),X?.setSize(b,Q)};(X=new dn(p,new C(4,4,{type:O,samples:t?2:4}))).addPass(new er(y,v)),ns=new tr(new s(256,256),.5,.7,1),X.addPass(ns),X.addPass(new nr),rs();let is=p.setPixelRatio.bind(p),as=ue({setPixelRatio(e){is(e),X.setPixelRatio(e)}},h),os=new S,ss=new ce,cs=new ce,ls={x:0,y:0},us=new l,ds=new l,ec=new l,$=0,tc=0,nc=!1,rc=(e,t,n)=>ss.setFromEuler(os.set(e,t,n));return{frame:function(e,n,r){$+=r?n:0;let i=Math.round(e),a=i>0&&i<6&&Math.abs(e-i)<.1,s=a?i-1:Math.min(5,Math.floor(e)),c=a?i:s,l=a?B((e-i+.1)/.2):0;y.background.copy(uo[s]).lerp(uo[c],l);let u=L(es[s],es[c],l);m.intensity=u,y.environmentIntensity=L(ts[s],ts[c],l),ds.copy(lo[s][0]).lerp(lo[c][0],l),ec.copy(lo[s][1]).lerp(lo[c][1],l),v.position.copy(ds).add(us.set(ls.x*.9,-ls.y*.6,0)),v.lookAt(ec),k.visible=j.visible=e>=1&&e<2,M.visible=j.visible,ti.visible=e>=2&&e<3,si.visible=e>=3&&e<4,H.visible=e>=4&&e<5,ta.visible=W.visible=e>=5,T.visible=!H.visible,D.visible=e<5,y.fog.color.copy(y.background),y.fog.near=H.visible?15:80,y.fog.far=H.visible?36:200,E.uTime.value=$;let O=0,f=0;if(D.scale.setScalar(1),e<1)E.uA.value=1,E.uB.value=1,E.uT.value=.5,E.uZinc.value=-20,E.uScale.value=0,D.quaternion.copy(rc(.35,0,.86)).multiply(cs.setFromAxisAngle(us.set(0,1,0),$*.35+e*2.4)),D.position.set(0,0,0).add(us.set(0,2.6,0).applyQuaternion(rc(.35,0,.86))),D.scale.setScalar(1.12),D.position.multiplyScalar(1.12),T.position.y=-5.4;else if(e<2){let n=z(1.08,1.66,e),i=B(z(1.68,1.95,e));E.uA.value=E.uB.value=0,E.uT.value=-20,E.uZinc.value=20,E.uScale.value=.55,D.quaternion.copy(rc(0,0,Math.PI/2)),D.position.set(2.1+i*.9,-.4,0),j.quaternion.copy(D.quaternion),j.position.set(-3.2899999999999996,-.4,0),M.position.set(-4.76,-.4,0),k.position.set(-1.2249999999999996,L(5.1,2.35,B(n))+i*3.2,0),k.rotation.y=Math.PI/2,A.rotation.z=-$*13,T.position.y=-2.25,r&&n>.12&&n<.99&&so(t?4:9,us.set(-1.2249999999999996,.55-n*1.2,.85),{x:.1,y:.25,z:1},.9,11),f=n>.12&&n<.99?14:0,w.position.set(-1.1599999999999997,.4,1.6)}else if(e<3){let n=z(1.96,2.2,e),i=z(2.24,2.36,e),a=z(2.4,2.52,e),o=z(2.56,2.7,e),s=e=>Math.sin(Math.PI*R(e)),c=e=>B(R(e*2));O=B(n)*(1-.72*z(2.7,3,e))*1.12,E.uA.value=c(i)*.55+c(a)*.45,E.uB.value=c(o),E.uT.value=-20,E.uZinc.value=20,E.uScale.value=1,D.quaternion.identity(),D.position.set(0,.02,0);let l=L(L(lr,1.72,E.uA.value),sr,E.uB.value),u=Math.max(s(i),s(a),s(o));ri.position.y=L(6.2,l,u),T.position.y=-8;let p=i>=.5&&i<1?1:a>=.5&&a<1?2:o>=.5&&o<1?3:0;if(r&&p&&p!==tc)for(let e=0;e<12;e++){let n=e/12*6.28;so(t?5:16,us.set(Math.cos(n)*1.4,l-.2,Math.sin(n)*1.4),{x:Math.cos(n),y:.35,z:Math.sin(n)},.9,13)}tc=p,f=O*34,w.position.set(0,1.6,2.4)}else if(e<4){let t=z(3.14,3.76,e),n=B(z(3,3.14,e))*(1-B(z(3.8,3.98,e))),r=$*2.2+e*14;E.uA.value=E.uB.value=1,E.uT.value=L(-7,-2.3+.3,B(t)),E.uZinc.value=20,E.uScale.value=1,D.quaternion.copy(rc(0,-r,0)),D.position.set(0,2.2,0);let i=-2.2499999999999996,a=L(4.6,2.54,n);ui.position.set(-a,i,0),di.position.set(a,i,0),ui.rotation.y=r*.62,di.rotation.y=r*.62+Math.PI,T.position.y=-5.2}else if(e<5){let t=B(z(4.02,4.36,e)),n=B(z(4.46,4.88,e)),r=L(L(8.4,-2,t),7.4,n);E.uA.value=E.uB.value=1,E.uT.value=.5,E.uScale.value=1,D.quaternion.copy(rc(0,$*.25,0)),D.position.set(0,r,0),H.position.y=0,E.uZinc.value=e<4.41?20:-20,ea.t.value=$,ea.hit.value=Math.max(0,Math.sin(Math.PI*z(4,5,e))),T.position.y=-30}else T.position.y=0;E.uHeat.value=O,w.intensity=f,ns.strength=.12+.26*R(O)+(f>0?.16:0),r&&co(n),ao.visible=e>1&&e<3,e>4.4&&!oa&&!o&&da().catch(()=>{}),G&&ta.visible&&(ia&&q.length<40&&(aa-=n)<=0&&(function(){let e=K.RigidBodyDesc,t=K.ColliderDesc,n=G.createRigidBody(e.dynamic().setTranslation((Math.random()-.5)*4.2,8.4,(Math.random()-.5)*2.2).setRotation(new ce().setFromEuler(new S(Math.random()*.8,Math.random()*6,Math.PI/2+(Math.random()-.5)*.9))).setLinvel(0,-5,0).setAngvel({x:(Math.random()-.5)*5,y:0,z:(Math.random()-.5)*5}).setCcdEnabled(!0).setAngularDamping(.5));G.createCollider(t.cylinder(ir/2*.3,.3).setTranslation(0,-.192,0).setDensity(6).setFriction(.45).setRestitution(.12),n),G.createCollider(t.cylinder(.192,.486).setTranslation(0,ir/2*.3,0).setDensity(6).setFriction(.45).setRestitution(.12),n),q.push(n),W.count=q.length}(),aa=.07),r&&(G.timestep=Math.min(1/45,Math.max(1/120,n)),G.step()),q.forEach((e,t)=>{let n=e.translation(),r=e.rotation();W.setMatrixAt(t,sa.compose(la.set(n.x,n.y,n.z),ca.set(r.x,r.y,r.z,r.w),ua))}),W.instanceMatrix.needsUpdate=!0),r&&as(n),nc||X.render(n)},resize:rs,mouse:ls,renderer:p,set skip(e){nc=e},get poured(){return q.length},async pour(e){await da(),e()&&(ia=!0)},reset(){ia=!1,G&&(q.forEach(e=>G.removeRigidBody(e)),q=[],W.count=0)},total:40}}export{t as stage3d};