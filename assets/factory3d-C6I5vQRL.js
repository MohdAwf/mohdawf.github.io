/*! (c) 2027 Mohamed Awf Bobber. All rights reserved. Not licensed for reuse. */
import{$ as re,A as ai,B as n,C as r,D as i,E as a,F as o,G as s,H as c,I as l,J as u,L as d,M as f,O,Q,R as ee,S as te,T,U as ne,V as e,W as ie,X as ae,a as oe,at,b as ce,c as le,ct,dt as g,f as de,ft as _,g as et,h as tt,it,j as rt,k as nt,l as se,lt as S,m,mt as ot,nt as b,o as st,q as ue,r as lt,rt as ut,st as x,tt as dt,u as en,v,x as tn,z as nn}from"./lenis-15UDG7DK.js";import{t as rn}from"./factory-COOndJQ_.js";var C={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},w=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},an=new e(-1,1,1,-1,0,1),h=new class extends en{constructor(){super(),this.setAttribute(`position`,new r([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new r([0,2,0,0,2,0],2))}},E=class{constructor(e){this._mesh=new l(h,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,an)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},D=class extends w{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof b?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=S.clone(e.uniforms),this.material=new b({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new E(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},p=class extends w{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},k=class extends w{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},on=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new g);this._width=n.width,this._height=n.height,t=new ot(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:a}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new D(C),this.copyPass.material.blending=0,this.timer=new x}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}p!==void 0&&(r instanceof p?n=!0:r instanceof k&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new g);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},sn=class extends w{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new m}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},cn={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new m(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`},ln=class e extends w{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new g(256,256):new g(e.x,e.y),this.clearColor=new m(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new ot(i,o,{type:a,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new ot(i,o,{type:a,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new ot(i,o,{type:a,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),o=Math.round(o/2)}let s=cn;this.highPassUniforms=S.clone(s.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new b({uniforms:this.highPassUniforms,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];i=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new g(1/i,1/o),i=Math.round(i/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new _(1,1,1),new _(1,1,1),new _(1,1,1),new _(1,1,1),new _(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=S.clone(C.uniforms),this.blendMaterial=new b({uniforms:this.copyUniforms,vertexShader:C.vertexShader,fragmentShader:C.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new m,this._oldClearAlpha=1,this._basic=new d,this._fsQuad=new E(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new g(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?t.setRenderTarget(null):t.setRenderTarget(r),this._fsQuad.render(t),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new b({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new g(.5,.5)},direction:{value:new g(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new b({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};ln.BlurDirectionX=new g(1,0),ln.BlurDirectionY=new g(0,1);var A={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`},un=class extends w{constructor(){super(),this.isOutputPass=!0,this.uniforms=S.clone(A.uniforms),this.material=new ae({name:A.name,uniforms:this.uniforms,vertexShader:A.vertexShader,fragmentShader:A.fragmentShader}),this._fsQuad=new E(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},tt.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},j=new _;function M(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;j.copy(t),j[r]=0,j.normalize();let l=.5*o/(o+s),u=1-j.angleTo(e)/c;return Math.sign(j[n])===1?u*l:s/(o+s)+l+l*(1-u)}var dn=class e extends le{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new _,c=new _,l=new _(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,O=u.length/6,Q=new _,ee=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*ee,c.y-=Math.sign(c.y)*ee,c.z-=Math.sign(c.z)*ee,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/O)){case 0:Q.set(1,0,0),f[a+0]=M(Q,c,`z`,`y`,i,n),f[a+1]=1-M(Q,c,`y`,`z`,i,t);break;case 1:Q.set(-1,0,0),f[a+0]=1-M(Q,c,`z`,`y`,i,n),f[a+1]=1-M(Q,c,`y`,`z`,i,t);break;case 2:Q.set(0,1,0),f[a+0]=1-M(Q,c,`x`,`z`,i,e),f[a+1]=M(Q,c,`z`,`x`,i,n);break;case 3:Q.set(0,-1,0),f[a+0]=1-M(Q,c,`x`,`z`,i,e),f[a+1]=1-M(Q,c,`z`,`x`,i,n);break;case 4:Q.set(0,0,1),f[a+0]=1-M(Q,c,`x`,`y`,i,e),f[a+1]=1-M(Q,c,`y`,`x`,i,t);break;case 5:Q.set(0,0,-1),f[a+0]=M(Q,c,`x`,`y`,i,e),f[a+1]=1-M(Q,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},N=Math.PI*2,er=(e,t,n)=>{let r=Math.max(0,Math.min(1,.5+.5*(t-e)/n));return t*(1-r)+e*r-n*r*(1-r)},P=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)},tr=(e,t)=>{let n=Math.PI/3,r=(e%n+n)%n-n/2;return Math.min(t/Math.cos(r),t*1.128)};function nr(e,t,n){let r=[];for(let i=0;i<e.length-1;i++){let[a,o]=e[i],[s,c]=e[i+1],l=Math.hypot(s-a,c-o),u=e[i][2]||t,d=Math.max(1,Math.round((l-2*n)/u)),f=Math.min(n/l,.4);for(let e=0;e<=d;e++){let t=f+(1-2*f)*(e/d);r.push([a+(s-a)*t,o+(c-o)*t])}}return[[...e[0]].slice(0,2),...r,e[e.length-1].slice(0,2)]}function rr(e,t,n,r){let i=e.length,a=new Float32Array((t+1)*i*3),o=new Float32Array((t+1)*i*2),s=[],c=Array.from({length:t+1},(e,n)=>{let r=n/t*6,i=Math.floor(r),a=r-i;return(i+(a+.11*Math.sin(N*a)))/6*N}),l=0,u=0;for(let r=0;r<i;r++)for(let s=0;s<=t;s++){let d=c[s],f=n(e[r][0],e[r][1],d);a[l++]=f*Math.cos(d),a[l++]=e[r][0],a[l++]=-f*Math.sin(d),o[u++]=s/t,o[u++]=r/i}for(let e=0;e<i-1+ +!!r;e++)for(let n=0;n<t;n++){let r=e*(t+1)+n,a=(e+1)%i*(t+1)+n;s.push(r,r+1,a,r+1,a+1,a)}let d=new en;d.setAttribute(`position`,new se(a,3)),d.setAttribute(`uv`,new se(o,2)),d.setIndex(s),d.computeVertexNormals();let f=d.attributes.normal;for(let e=0;e<i;e++){let n=e*(t+1),r=n+t,i=new _(f.getX(n)+f.getX(r),f.getY(n)+f.getY(r),f.getZ(n)+f.getZ(r)).normalize();f.setXYZ(n,i.x,i.y,i.z),f.setXYZ(r,i.x,i.y,i.z)}return d}var ir=(e,t,n)=>{let r=((e/n-t/N)%1+1)%1,i=Math.abs(r-.5)*2;return Math.min(1,Math.max(0,i*1.28-.14))};function ar({len:e=7,threadLen:t=4.6,pitch:n=.27,nth:r=72,rowsPerPitch:i=10}={}){let a=1.52,o=-e,s=n/i,c=(1.28+o)/2,l=rr(nr([[o,1e-4,.3],[o,.8,.12],[o+.2,1,s],[o+t,1,.5],[0,1,.2],[0,a*.96,.2],[.06,a*.97,.2],[.07,1.80779832,.16],[.95,1.80779832,.05],[1.28,a*.93,.25],[1.28,1e-4]],.3,.018).map(([e,t])=>[e,t]),r,(e,r,i)=>{if(e>.065)return er(r,tr(i,a),.03);if(e<o+t+.3&&r>.7){let a=P(o+0,o+.28,e)*(1-P(o+t-.25,o+t+.12,e));return r-.155*(1-ir(e,i,n))*Math.max(a,.25*(e<o+.3))}return r});return l.translate(0,-c,0),l}function F(e,t,n){let r=n,i=Array.from({length:t*t},()=>(r=r*16807%0x7fffffff)/0x7fffffff),a=new Float32Array(e*e);for(let n=0;n<e;n++)for(let r=0;r<e;r++){let o=r/e*t,s=n/e*t,c=o|0,l=s|0,u=P(0,1,o-c),d=P(0,1,s-l),f=(e,n)=>i[(n+t)%t*t+(e+t)%t];a[n*e+r]=(f(c,l)*(1-u)+f(c+1,l)*u)*(1-d)+(f(c,l+1)*(1-u)+f(c+1,l+1)*u)*d}return a}function or(e=256){let t=F(e,8,7),n=F(e,32,21),r=F(e,128,5),i=t.map((e,t)=>e*.35+n[t]*.3+r[t]*.35),a=t=>{let n=new Uint8Array(e*e*4);for(let r=0;r<e*e;r++){let e=t(r);n.set([e[0],e[1],e[2],255],r*4)}let r=new v(n,e,e);return r.wrapS=r.wrapT=Q,r.generateMipmaps=!0,r.minFilter=f,r.magFilter=rt,r.anisotropy=4,r.needsUpdate=!0,r},o=(t,n)=>i[(n+e)%e*e+(t+e)%e];return{normal:a(t=>{let n=t%e,r=t/e|0,i=(o(n-1,r)-o(n+1,r))*1.6,a=(o(n,r-1)-o(n,r+1))*1.6,s=Math.hypot(i,a,1);return[(i/s*.5+.5)*255,(a/s*.5+.5)*255,(1/s*.5+.5)*255]}),rough:a(e=>{let t=150+105*i[e];return[t,t,t]})}}var sr=6.6,cr=4.3,lr=.3,I=1.52,ur=I*1.1547,dr=1.28,ei=-6.6,ti=3.26,L=(e,t,n)=>e+(t-e)*n,ni=e=>Math.max(0,Math.min(1,e)),R=(e,t,n)=>ni((n-e)/(t-e)),z=e=>e*e*(3-2*e),ri=`attribute vec3 p1,p2,p3,n1,n2,n3;uniform float uA,uB,uT;varying vec3 vB;varying vec2 vU;
`,ii=`float k3=smoothstep(uT+.35,uT-.05,p3.y);transformed=mix(mix(mix(position,p1,uA),p2,uB),p3,k3);vB=transformed;vU=uv;`,B=(e,t,n,r={})=>new nn({color:e,metalness:1,roughness:t,normalMap:n.normal,normalScale:new g(.2,.2),roughnessMap:n.rough,...r});async function t(e,{small:t,calm:r,narrow:d,rooms:f,lamps:ae}){let le=new m(ae.warm),tt=new m(ae.cool),rt=(e,t)=>new m(1,1,1).lerp(e,t),S=new st({canvas:e,antialias:!1,powerPreference:`high-performance`}),b=Math.min(devicePixelRatio,t?1.5:1.6);S.setPixelRatio(b),S.toneMapping=4,S.toneMappingExposure=1,S.shadowMap.enabled=!0;let x=new dt,v=new ne(26,1,.3,90),C=or(t?128:256);S.setClearColor(0,0),x.environment=oe(S,{room:3883336,floor:1776928,panels:[[-9,7,7,3,10,9,rt(le,.55)],[10,4,5,1.6,10,7,rt(tt,.75)],[0,13,1,13,4,5],[4,2,-11,10,2.2,6,rt(tt,.6)],[-10,1,-6,1.6,10,6,rt(le,.75)],[3,-4,11,9,1,1.6],[-3,5,12,1,5,5]]});let w=new ce(0xffffff,2);w.position.set(-5,11,8),w.castShadow=!0,w.shadow.mapSize.setScalar(t?1024:2048),Object.assign(w.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:1,far:34}),w.shadow.radius=7,w.shadow.normalBias=.03,x.add(w);let an=new s(0xff6a1e,0,24,1.8);x.add(an);let h=new l(new ie(160,160),new ut({color:466466,opacity:.34}));h.rotation.x=-Math.PI/2,h.receiveShadow=!0,x.add(h);let E={uA:{value:1},uB:{value:1},uT:{value:0},uHeat:{value:0},uScale:{value:0},uZinc:{value:-9},uTime:{value:0}},D=new T,p=new l(function(e){let t=nr([[ei,1e-4,.25],[ei,.8,.1],[-6.3999999999999995,1,lr/(e?8:13)],[-2.3,1,.12],[0,1,.1],[0,I*.96,.1],[.06,I*.97,.1],[.07,ur*1.03,.055],[.95,ur*1.03,.03],[dr,I*.93,.12],[dr,1e-4]],.2,.018),n=e?84:144,r=[0];for(let e=1;e<t.length;e++)r.push(r[e-1]+Math.hypot(t[e][0]-t[e-1][0],t[e][1]-t[e-1][1]));let i=r[t.findIndex(e=>e[0]>=-1e-6)],a=r[r.length-1]-I*.93,o=e=>{let r=t.map((t,n)=>e(t[0],t[1],n)),i=-1;return rr(r.map(e=>[e[0],e[1]]),n,(e,t,a)=>{i++;let o=i/(n+1)|0;return r[o][2]?r[o][2](t,a,e):t})},s=(e,t)=>e<-6.5999?[ei,Math.min(1,t/.8)]:[e,1],c=e=>ni((r[e]-i)/(a-i)),l=e=>Math.min(1,e/(I*.93)),u=e=>r[e]>=i-1e-6,d=o((e,t,n)=>u(n)?r[n]>a?[ti,l(t)]:[c(n)*ti,1]:s(e,t)),f=o((e,t,n)=>{if(!u(n))return s(e,t);let i=c(n);return r[n]>a?[1.72,l(t)*1.05]:[i*1.72,1+.62*Math.sin(Math.PI*i**.8)**.55+.05*i]}),O=(e,t)=>er(e,tr(t,I),.035),Q=o((e,t,n)=>u(n)?[e,t,e>.065?O:null]:s(e,t)),ee=o((e,t,n)=>u(n)?[e,t,e>.065?O:null]:[e,t,e<-2.3+.3&&t>.7?(e,t,n)=>{let r=P(ei,-6.319999999999999,n)*(1-P(-2.55,-2.3+.12,n));return e-.165*(1-ir(n,t,lr))*Math.max(r,.25*(n<-6.3))}:null]),te=d;return[f,Q,ee].forEach((e,t)=>{te.setAttribute(`p`+(t+1),e.attributes.position),te.setAttribute(`n`+(t+1),e.attributes.normal)}),te.boundingSphere=new at(new _(0,-1.6,0),8),te}(t),function(e,t){let n=new nn({color:0xffffff,metalness:1,roughness:.5,normalMap:e.normal,normalScale:new g(.22,.22),clearcoat:0,envMapIntensity:1});return n.onBeforeCompile=n=>{Object.assign(n.uniforms,t,{tR:{value:e.rough}}),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
`+ri).replace(`#include <beginnormal_vertex>`,`float kn=smoothstep(uT+.35,uT-.05,p3.y);vec3 objectNormal=normalize(mix(mix(mix(normal,n1,uA),n2,uB),n3,kn));`).replace(`#include <begin_vertex>`,`vec3 transformed;`+ii).replace(`#include <uv_vertex>`,`#include <uv_vertex>
vNormalMapUv=vec2(uv.x*7.,position.y*.42);`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
      varying vec3 vB;varying vec2 vU;uniform float uHeat,uScale,uZinc,uT,uTime;uniform sampler2D tR;
      vec3 hot(float t){return t<=0.?vec3(0.):vec3(smoothstep(.05,.55,t),pow(smoothstep(.22,1.15,t),1.5)*.44,pow(smoothstep(.55,1.3,t),2.2)*.16)*(.10+1.35*t*t);}`).replace(`#include <roughnessmap_fragment>`,`float n0=texture2D(tR,vec2(vU.x*4.,vB.y*.28)).g,n1=texture2D(tR,vec2(vU.x*9.,vB.y*1.1)).g;
      if(uHeat>0.){ float cap=smoothstep(.75,.95,abs(normalize(cross(dFdx(vB),dFdy(vB))).y)); n0=mix(n0,texture2D(tR,vB.xz*.17+.31).g,cap); n1=mix(n1,texture2D(tR,vB.xz*.45+.12).g,cap); } // glowing flat ends take the texture from above, or it pinches in the middle
      float roughnessFactor;
      { float bright=smoothstep(uT+.3,uT,vB.y)*(1.-step(0.,vB.y)); float sc=uScale*(1.-bright);
        vec3 raw=vec3(.50,.515,.53)*(.82+.3*n1), scale=mix(vec3(.10,.095,.10),vec3(.27,.24,.22),smoothstep(.55,.9,n0)), base=mix(raw,scale,sc);
        roughnessFactor=mix(.30+.20*n1,.52+.25*n0,sc);
        float z=smoothstep(uZinc-.08,uZinc+.08,vB.y); if(z>0.){ vec3 g=vB*2.9,c=floor(g); float bd=9.,id=0.;
        for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)for(int k=-1;k<=1;k++){vec3 o=c+vec3(i,j,k),h=fract(sin(vec3(dot(o,vec3(127.1,311.7,74.7)),dot(o,vec3(269.5,183.3,246.1)),dot(o,vec3(113.5,271.9,124.6))))*43758.5);float d=length(g-o-h);if(d<bd){bd=d;id=h.x;}}
        vec3 zc=vec3(.74,.77,.80)*(.90+.14*id); base=mix(base,zc,z); roughnessFactor=mix(roughnessFactor,.20+.12*id+.08*n0,z); } diffuseColor.rgb*=base; }`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
      { float along=smoothstep(-2.6,.6,vB.y); float t=uHeat*along; float crust=smoothstep(.74,.92,n0*.62+n1*.45), rim=pow(1.-abs(dot(normalize(vViewPosition),normal)),1.6); totalEmissiveRadiance+=hot(t*(1.-.30*crust-.22*rim)+.05*n1*step(.01,t)); }`)},n}(C,E));p.castShadow=p.receiveShadow=!0,p.frustumCulled=!1,p.customDepthMaterial=new ee({depthPacking:u}),p.customDepthMaterial.onBeforeCompile=e=>{Object.assign(e.uniforms,E),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
`+ri).replace(`#include <begin_vertex>`,`vec3 transformed;`+ii)},D.add(p),x.add(D);let k=new T,cn=function(e){let t=new it;for(let e=0;e<72;e++){let n=e/72*Math.PI*2,r=(e+.72)/72*Math.PI*2,i=(e+.98)/72*Math.PI*2;(e?t.lineTo:t.moveTo).call(t,4.2*Math.cos(n),4.2*Math.sin(n)),t.lineTo(3.98*Math.cos(r),3.98*Math.sin(r)),t.lineTo(4*Math.cos(i),4*Math.sin(i))}t.closePath();let n=(e,n,r)=>{let i=new c;i.absarc(n,r,e,0,Math.PI*2,!0),t.holes.push(i)};n(.42,0,0);for(let e=0;e<5;e++){let t=e/5*Math.PI*2;n(.36,2*Math.cos(t),2*Math.sin(t))}let r=new te(t,{depth:.1,bevelEnabled:!0,bevelSize:.015,bevelThickness:.015,bevelSegments:1,curveSegments:40});r.translate(0,0,-.05);let i=B(0xb9bec4,.36,e);i.normalMap=null,i.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vO;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vO=position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vO;`).replace(`#include <normal_fragment_maps>`,`float rr=length(vO.xy);normal=normalize(normal+.05*sin(rr*190.)*vec3(normalize(vO.xy),0.));`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=.30+.12*sin(length(vO.xy)*63.)*sin(length(vO.xy)*21.);`)};let a=new l(r,i);return a.castShadow=!0,a}(C);k.add(cn);let A=new l(new et(.85,.85,.4,48),B(2829875,.35,C));A.rotation.x=Math.PI/2,cn.add(A),x.add(k);let j=new l(new et(1,1,4,t?48:96,1),B(8685709,.5,C,{normalScale:new g(.4,.4)}));j.castShadow=j.receiveShadow=!0,x.add(j);let M=new T,N=new l(new dn(2.6,3.6,4.2,4,.14),B(3817028,.42,C)),F=new l(new ct(1.14,.16,20,64),B(0xd8a13a,.32,C));F.rotation.y=Math.PI/2,F.position.x=1.32,N.castShadow=N.receiveShadow=F.castShadow=!0,M.add(N,F);for(let e of[-1.35,1.35])for(let t of[-1.7,1.7]){let n=new l(ar({len:1,threadLen:.6,nth:36,rowsPerPitch:3}),B(0x9aa0a6,.35,C));n.scale.setScalar(.14),n.rotation.z=-Math.PI/2,n.position.set(1.36,e,t),M.add(n)}x.add(M);let oi=new T,si=B(5922404,.4,C),ci=new T,li=new l(new O([[0,0],[2.05,0],[2.2,.12],[2.2,2.2],[2.7,2.35],[2.7,7],[0,7]].map(e=>new g(...e)),72),si),ui=new l(new ct(2.2,.05,12,72),B(0xd8a13a,.35,C));ui.rotation.x=Math.PI/2,ui.position.y=1.2,ci.add(li,ui);let di=new l(new O([[1.04,0],[1.14,0],[3,0],[3.2,-.2],[3.2,-1.7],[3.9,-1.9],[3.9,-8.5],[1.04,-8.5]].map(e=>new g(...e)).reverse(),84),si);di.receiveShadow=li.castShadow=di.castShadow=!0,oi.add(ci,di),x.add(oi);let ea=new T,ta=rr(nr([[-2.5,1e-4],[-2.5,1.5],[-2.4,1.6,lr/(t?7:10)],[2.4,1.6,.1],[2.5,1.5],[2.5,1e-4]],.4,.02),t?72:120,(e,t,n)=>t>1.56?t-.15*ir(e,+-n,lr):t),na=B(9278104,.3,C,{normalScale:new g(.08,.08)}),ra=new l(ta,na),ia=new l(ta,na);for(let e of[ra,ia]){e.castShadow=e.receiveShadow=!0;let t=new l(new et(.5,.5,8.4,40),si);e.add(t),ea.add(e)}x.add(ea);let aa={t:{value:0},hit:{value:0}},V=new l(new ie(120,120),new nn({color:0x9aa3ab,metalness:1,roughness:.12,envMapIntensity:.7,normalMap:C.normal}));V.material.onBeforeCompile=e=>{Object.assign(e.uniforms,aa),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vP;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vP=position.xy;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vP;uniform float t,hit;`).replace(`#include <normal_fragment_maps>`,`vec3 a=texture2D(normalMap,vP*.045+t*.011).xyz-.5,b=texture2D(normalMap,vP.yx*.07-t*.014).xyz-.5;float d=length(vP);vec2 rd=vP/max(d,.01);float w=sin(d*3.4-t*4.2)*exp(-d*.20)*hit*.16;vec3 nn=normalize(vec3((a.xy+b.xy)*.34+rd*w,1.));normal=normalize((viewMatrix*vec4(nn.x,nn.z,-nn.y,0.)).xyz);`).replace(`#include <opaque_fragment>`,`#include <opaque_fragment>
float near=smoothstep(36.,16.,length(vViewPosition));gl_FragColor=vec4(outgoingLight*near,near*smoothstep(.02,.7,dot(outgoingLight,vec3(.3333))));`)},V.rotation.x=-Math.PI/2,x.add(V);let oa=new T,sa=function(){let e=document.createElement(`canvas`);e.width=1024,e.height=256;let t=e.getContext(`2d`);t.fillStyle=`#c39a68`,t.fillRect(0,0,1024,256);let n=9,r=()=>(n=n*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<260;e++){let n=r()*256,i=.4+r()*1.8;t.strokeStyle=`rgba(${90+r()*40},${58+r()*24},${28+r()*16},${.08+r()*.26})`,t.lineWidth=i,t.beginPath(),t.moveTo(0,n);for(let r=0;r<=16;r++)t.lineTo(r*64,n+Math.sin(r*.7+e)*3+Math.sin(r*.23+e*2)*5);t.stroke()}for(let e=0;e<5;e++){let e=r()*1024,n=r()*256;for(let r=9;r>0;r--)t.strokeStyle=`rgba(78,46,20,${.1+.05*(9-r)})`,t.lineWidth=1.4,t.beginPath(),t.ellipse(e,n,r*3.4,r*1.6,0,0,7),t.stroke()}let i=new de(e);return i.colorSpace=re,i.wrapS=i.wrapT=Q,i.anisotropy=8,i}(),H=(e,t,r,i,a,o,s=0)=>{let c=sa.clone();c.needsUpdate=!0,c.offset.set(Math.random(),Math.random()),c.repeat.set(1,.6);let u=.82+Math.random()*.25,d=new l(new dn(e,t,r,2,.04),new n({map:c,color:new m(u,u,u),roughness:.82}));d.position.set(i,a,o),d.rotation.y=s,d.castShadow=d.receiveShadow=!0,oa.add(d)};for(let e=0;e<3;e++){let t=.5+e*.98;H(7.7,.88,.2,0,t,2.6),H(7.7,.88,.2,0,t,-2.6),H(5.2,.88,.2,3.7,t,0,Math.PI/2),H(5.2,.88,.2,-3.7,t,0,Math.PI/2)}for(let e=0;e<5;e++)H(7.4,.16,1,0,.08,-2+e*1.02);for(let e of[-1,1])for(let t of[-1,1])H(.5,3.1,.16,e*3.35,1.5,t*2.77);x.add(oa);let ca=ar({len:sr,threadLen:cr,pitch:lr,nth:t?36:54,rowsPerPitch:t?5:8}),U=new i(ca,B(0xc6ccd2,.36,C,{normalScale:new g(.25,.25)}),40);U.castShadow=U.receiveShadow=!0,U.frustumCulled=!1,U.count=0,x.add(U);let W,G,K=[],la=!1,ua=0,da,eo=new o,to=new ue,no=new _,ro=new _(.3,.3,.3),io=()=>da||=ao();async function ao(){let e=await rn(()=>import(`./rapier-BWUkNcUJ.js`),[],import.meta.url);G=e.default||e,await G.init(),W=new G.World({x:0,y:-14,z:0});let t=G.ColliderDesc,n=(e,n,r,i,a,o)=>W.createCollider(t.cuboid(e,n,r).setTranslation(i,a,o).setFriction(.6).setRestitution(.15));n(20,.5,20,0,-.5,0),n(3.7,.08,2.6,0,.08,0);for(let e of[-1,1])n(3.9000000000000004,6,.1,0,6,e*5.2/2),n(.1,6,2.6,e*7.4/2,6,0)}let oo=t?160:420,so=Array.from({length:oo},()=>({l:0,p:new _,v:new _,m:1})),co=new en,q=new Float32Array(oo*6),lo=new Float32Array(oo*8);co.setAttribute(`position`,new se(q,3)),co.setAttribute(`color`,new se(lo,4));let uo=new ai(co,new nt({vertexColors:!0,transparent:!0,depthWrite:!1}));uo.frustumCulled=!1,x.add(uo);let es=0,ts=(e,t,n,r,i)=>{for(let a=0;a<e;a++){let e=so[es++%oo];e.p.copy(t),e.v.set(n.x+(Math.random()-.5)*r,n.y+(Math.random()-.5)*r,n.z+(Math.random()-.5)*r).normalize().multiplyScalar(i*(.35+Math.random())),e.l=e.m=.25+Math.random()*.75}},ns=(e,t)=>{so.forEach((n,r)=>{n.l>0&&(n.l-=e,n.v.y-=12*e,n.v.multiplyScalar(1-.8*e),n.p.addScaledVector(n.v,e),n.p.y<h.position.y&&n.v.y<0&&(n.p.y=h.position.y,n.v.y*=-.4));let i=r*6,a=Math.max(0,n.l/n.m),o=t*(.25+a*a),s=t<2?.45:1;q[i]=n.p.x,q[i+1]=n.p.y,q[i+2]=n.p.z,q[i+3]=n.p.x-n.v.x*.028,q[i+4]=n.p.y-n.v.y*.028,q[i+5]=n.p.z-n.v.z*.028,lo.set([o,o*.55*a*s,o*.16*a*s,Math.min(1,a*3),o*.8,o*.2*a,0,s<1?Math.min(.7,a*2):0],r*8)}),co.attributes.position.needsUpdate=co.attributes.color.needsUpdate=!0},J=(e,t,n)=>new _(e,t,n),rs=[[J(1.2,1.2,17.2),J(-.1,.1,0)],[J(1.2,4.6,21.5),J(-2.2,.4,0)],[J(6,4.6,17),J(0,.9,0)],[J(3.2,3.6,19.5),J(.4,-.6,0)],[J(3,5.4,17),J(0,1.4,0)],[J(4.9,12.2,17.6),J(-.4,1.5,0)]],is=f.map(e=>new m(e.ground)),as=f.map(e=>new m(e.glow)),os=[1.7,2,.8,2.2,.9,2.3],ss=[1.12,1.3,.62,1.35,.95,.92],Y,X,Z=1,y=1,cs=()=>{Z=e.clientWidth,y=e.clientHeight,S.setSize(Z,y,!1),v.aspect=Z/y,d()?(v.fov=43,v.setViewOffset(Z,y,0,-y*.2,Z,y),us.uSpot.value.set(.5,.3,.9)):(v.fov=26,v.setViewOffset(Z,y,-Z*.21,0,Z,y),us.uSpot.value.set(.71,.5,v.aspect)),v.updateProjectionMatrix(),Y?.setSize(Z,y)},ls=new un,us=Object.assign(ls.material.uniforms,{uGround:{value:new m},uGlow:{value:new m},uSpot:{value:new _(.5,.5,1)},uWords:{value:2}}),ds=[,,,,,,].fill(0);ls.material.fragmentShader=ls.material.fragmentShader.replace(`varying vec2 vUv;`,`varying vec2 vUv;uniform vec3 uGround,uGlow,uSpot;uniform float uWords;`).replace(`// color space`,`float far=length((vUv-uSpot.xy)*vec2(uSpot.z,1.));gl_FragColor*=1.-smoothstep(uWords-.075,uWords-.005,vUv.y);gl_FragColor.rgb+=mix(uGlow,uGround,smoothstep(0.,.95,far))*(1.-clamp(gl_FragColor.a,0.,1.));gl_FragColor.a=1.;`).replace(`gl_FragColor = sRGBTransferOETF( gl_FragColor );`,`gl_FragColor = sRGBTransferOETF( gl_FragColor );gl_FragColor.rgb+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)*.026;`),(Y=new on(S,new ot(4,4,{type:a,samples:t?2:4}))).addPass(new sn(x,v)),X=new ln(new g(256,256),.5,.7,1),X.blendMaterial.blending=5,X.blendMaterial.blendSrc=X.blendMaterial.blendDst=X.blendMaterial.blendDstAlpha=201,X.blendMaterial.blendSrcAlpha=200,Y.addPass(X),Y.addPass(ls),cs();let ec=S.setPixelRatio.bind(S),tc=lt({setPixelRatio(e){ec(e),Y.setPixelRatio(e)}},b),nc=new tn,rc=new ue,ic=new ue,ac={x:0,y:0},oc=new _,sc=new _,cc=new _,$=0,lc=0,uc=!1,dc=(e,t,n)=>rc.setFromEuler(nc.set(e,t,n));return{frame:function(e,n,i){$+=i?n:0;let a=Math.round(e),o=a>0&&a<6&&Math.abs(e-a)<.1,s=o?a-1:Math.min(5,Math.floor(e)),c=o?a:s,l=o?z((e-a+.1)/.2):0;us.uGround.value.copy(is[s]).lerp(is[c],l),us.uGlow.value.copy(as[s]).lerp(as[c],l),us.uWords.value=d()?1-L(ds[s],ds[c],l):2;let u=L(os[s],os[c],l);w.intensity=u,x.environmentIntensity=L(ss[s],ss[c],l),sc.copy(rs[s][0]).lerp(rs[c][0],l),cc.copy(rs[s][1]).lerp(rs[c][1],l),v.position.copy(sc).add(oc.set(ac.x*.9,-ac.y*.6,0)),v.lookAt(cc),k.visible=j.visible=e>=1&&e<2,M.visible=j.visible,oi.visible=e>=2&&e<3,ea.visible=e>=3&&e<4,V.visible=e>=4&&e<5,oa.visible=U.visible=e>=5,h.visible=!V.visible,D.visible=e<5,E.uTime.value=$;let f=0,O=0;if(D.scale.setScalar(1),e<1)E.uA.value=1,E.uB.value=1,E.uT.value=.5,E.uZinc.value=-20,E.uScale.value=0,D.quaternion.copy(dc(.35,0,.86)).multiply(ic.setFromAxisAngle(oc.set(0,1,0),$*.35+e*2.4)),D.position.set(0,0,0).add(oc.set(0,2.6,0).applyQuaternion(dc(.35,0,.86))),D.scale.setScalar(1.12),D.position.multiplyScalar(1.12),h.position.y=-5.4;else if(e<2){let n=R(1.08,1.66,e),r=z(R(1.68,1.95,e));E.uA.value=E.uB.value=0,E.uT.value=-20,E.uZinc.value=20,E.uScale.value=.55,D.quaternion.copy(dc(0,0,Math.PI/2)),D.position.set(2.1+r*.9,-.4,0),j.quaternion.copy(D.quaternion),j.position.set(-3.2899999999999996,-.4,0),M.position.set(-4.76,-.4,0),k.position.set(-1.2249999999999996,L(5.1,2.35,z(n))+r*3.2,0),k.rotation.y=Math.PI/2,cn.rotation.z=-$*13,h.position.y=-2.25,i&&n>.12&&n<.99&&ts(t?4:9,oc.set(-1.2249999999999996,.55-n*1.2,.85),{x:.1,y:.25,z:1},.9,11),O=n>.12&&n<.99?14:0,an.position.set(-1.1599999999999997,.4,1.6)}else if(e<3){let n=R(1.96,2.2,e),r=R(2.24,2.36,e),a=R(2.4,2.52,e),o=R(2.56,2.7,e),s=e=>Math.sin(Math.PI*ni(e)),c=e=>z(ni(e*2));f=z(n)*(1-.72*R(2.7,3,e))*1.12,E.uA.value=c(r)*.55+c(a)*.45,E.uB.value=c(o),E.uT.value=-20,E.uZinc.value=20,E.uScale.value=1,D.quaternion.identity(),D.position.set(0,.02,0);let l=L(L(ti,1.72,E.uA.value),dr,E.uB.value),u=Math.max(s(r),s(a),s(o));ci.position.y=L(6.2,l,u),h.position.y=-8;let d=r>=.5&&r<1?1:a>=.5&&a<1?2:o>=.5&&o<1?3:0;if(i&&d&&d!==lc)for(let e=0;e<12;e++){let n=e/12*6.28;ts(t?5:16,oc.set(Math.cos(n)*1.4,l-.2,Math.sin(n)*1.4),{x:Math.cos(n),y:.35,z:Math.sin(n)},.9,13)}lc=d,O=f*34,an.position.set(0,1.6,2.4)}else if(e<4){let t=R(3.14,3.76,e),n=z(R(3,3.14,e))*(1-z(R(3.8,3.98,e))),r=$*2.2+e*14;E.uA.value=E.uB.value=1,E.uT.value=L(-7,-2.3+.3,z(t)),E.uZinc.value=20,E.uScale.value=1,D.quaternion.copy(dc(0,-r,0)),D.position.set(0,2.2,0);let i=-2.2499999999999996,a=L(4.6,2.54,n);ra.position.set(-a,i,0),ia.position.set(a,i,0),ra.rotation.y=r*.62,ia.rotation.y=r*.62+Math.PI,h.position.y=-5.2}else if(e<5){let t=z(R(4.02,4.36,e)),n=z(R(4.46,4.88,e)),r=L(L(8.4,-2,t),7.4,n);E.uA.value=E.uB.value=1,E.uT.value=.5,E.uScale.value=1,D.quaternion.copy(dc(0,$*.25,0)),D.position.set(0,r,0),V.position.y=0,E.uZinc.value=e<4.41?20:-20,aa.t.value=$,aa.hit.value=Math.max(0,Math.sin(Math.PI*R(4,5,e))),h.position.y=-30}else h.position.y=0;E.uHeat.value=f,an.intensity=O,X.strength=.09+.26*ni(f)+(O>0?.16:0),i&&ns(n,e<2?1.5:8),uo.visible=e>1&&e<3,e>4.4&&!da&&!r&&io().catch(()=>{}),W&&oa.visible&&(la&&K.length<40&&(ua-=n)<=0&&(function(){let e=G.RigidBodyDesc,t=G.ColliderDesc,n=W.createRigidBody(e.dynamic().setTranslation((Math.random()-.5)*4.2,8.4,(Math.random()-.5)*2.2).setRotation(new ue().setFromEuler(new tn(Math.random()*.8,Math.random()*6,Math.PI/2+(Math.random()-.5)*.9))).setLinvel(0,-5,0).setAngvel({x:(Math.random()-.5)*5,y:0,z:(Math.random()-.5)*5}).setCcdEnabled(!0).setAngularDamping(.5));W.createCollider(t.cylinder(sr/2*.3,.3).setTranslation(0,-.192,0).setDensity(6).setFriction(.45).setRestitution(.12),n),W.createCollider(t.cylinder(.192,.486).setTranslation(0,sr/2*.3,0).setDensity(6).setFriction(.45).setRestitution(.12),n),K.push(n),U.count=K.length}(),ua=.07),i&&(W.timestep=Math.min(1/45,Math.max(1/120,n)),W.step()),K.forEach((e,t)=>{let n=e.translation(),r=e.rotation();U.setMatrixAt(t,eo.compose(no.set(n.x,n.y,n.z),to.set(r.x,r.y,r.z,r.w),ro))}),U.instanceMatrix.needsUpdate=!0),i&&tc(n),uc||Y.render(n)},resize:cs,mouse:ac,clear:ds,renderer:S,set skip(e){uc=e},get poured(){return K.length},async pour(e){await io(),e()&&(la=!0)},reset(){la=!1,W&&(K.forEach(e=>W.removeRigidBody(e)),K=[],U.count=0)},total:40}}export{t as stage3d};