import * as THREE from 'three';

export function createSkyDomeMaterial(
  skyTexA: THREE.Texture,
  skyTexB: THREE.Texture
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: {
      uSkyTexA: { value: skyTexA },
      uSkyTexB: { value: skyTexB },
      uZenith: { value: new THREE.Color('#1b0c09') },
      uHorizon: { value: new THREE.Color('#b8471a') },
      uGround: { value: new THREE.Color('#260d08') },
      uSkyTint: { value: new THREE.Color('#fff4eb') },
      uAzimuthOffset: { value: 0 },
      uTime: { value: 0 },
    },
    vertexShader: /* glsl */ `
      varying vec3 vWorldDir;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldDir = normalize(position);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uSkyTexA;
      uniform sampler2D uSkyTexB;
      uniform vec3 uZenith;
      uniform vec3 uHorizon;
      uniform vec3 uGround;
      uniform vec3 uSkyTint;
      uniform float uAzimuthOffset;
      uniform float uTime;
      varying vec3 vWorldDir;

      const float PI = 3.14159265359;

      void main() {
        vec3 d = normalize(vWorldDir);
        float azim = atan(d.z, d.x) + uAzimuthOffset + uTime * 0.003;
        float uNorm = azim / (2.0 * PI) + 0.5;

        // Dual 180-degree mirrored bands offset by 90 degrees so each texture's
        // mirror folds occur where its blend weight is strictly 0.0 (zero seams).
        float uA = uNorm * 2.0;
        float uB = uNorm * 2.0 + 0.5;
        float s = sin(2.0 * PI * uNorm);
        float blendW = s * s;

        // Map elevation from slightly below horizon up toward zenith
        float elev = asin(clamp(d.y, -1.0, 1.0)) / (0.5 * PI);
        float v = clamp((elev + 0.07) / 0.92, 0.005, 0.995);

        vec3 texA = texture2D(uSkyTexA, vec2(uA, v)).rgb;
        vec3 texB = texture2D(uSkyTexB, vec2(uB, v)).rgb;
        vec3 source = mix(texB, texA, blendW);
        float smoke = dot(source, vec3(0.41,0.43,0.16));
        vec3 clouds = mix(uZenith, uHorizon, clamp(smoke * 2.75,0.0,1.0));
        vec3 col = mix(clouds, source * uSkyTint, 0.12 + 0.53 * uSkyTint.r);
        col += uHorizon * max(0., smoke - 0.34) * 1.75;

        // Pale eclipse above the skyline, with the same moving cloud layer in front.
        vec3 axis=normalize(vec3(-0.117,0.303,-1.0));
        float limb=length(d-axis);
        float gap=abs(limb-.077);
        float shade=1.-smoothstep(.073,.078,limb);
        float haze=1.-smoothstep(.09,.72,smoke);
        float rim=exp(-gap*265.)*.94+exp(-gap*60.)*.22;
        vec3 plasma=mix(uHorizon,vec3(1.0,.82,.57),.45);
        float phase=dot(d-axis,vec3(-8.0,6.0,0.7))+.8;
        col=mix(col,uZenith*.62+plasma*.008,shade*haze*.94);
        col+=plasma*(rim*(.75+max(0.,phase)*.88)+exp(-limb*11.)*.27)*haze;
        // A sparse trail of hot debris descends through the clouds.
        float meteor=uTime*.125;
        float progress=fract(meteor);
        float seed=fract(sin(floor(meteor)*78.13+2.3)*6587.6);
        vec3 tip=normalize(vec3(-.56+.83*seed+.39*progress,.83-.73*progress,-1.));
        vec3 away=d-tip;
        float tail=clamp(dot(away,vec3(-.472,.875,0.)),0.,.191);
        float line=length(away-vec3(-.472,.875,0.)*tail);
        float exposure=smoothstep(.03,.2,progress)*(1.-smoothstep(.76,.94,progress));
        col+=(plasma+vec3(.35,.03,.01))*haze*exposure*(exp(-line*470.)+exp(-line*126.)*.28)*exp(-tail*21.)*1.75;

        // Smooth zenith cap to eliminate spherical UV pinching overhead
        float zenithFade = smoothstep(0.70, 0.96, elev);
        col = mix(col, uZenith, zenithFade * 0.85);

        // Smooth horizon glow band + smoky abyss fade below horizon
        float horizonBand = exp(-abs(elev - 0.01) * 16.0);
        col += uHorizon * horizonBand * 0.14;

        float groundFade = (1.0-smoothstep(-0.22, 0.02, elev));
        col = mix(col, uGround, groundFade);

        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
}

export function createMagmaMaterial(
  lavaTexA: THREE.Texture,
  lavaTexB: THREE.Texture
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    fog: true,
    uniforms: THREE.UniformsUtils.merge([
      THREE.UniformsLib.fog,
      {
        uLavaTexA: { value: lavaTexA },
        uLavaTexB: { value: lavaTexB },
        uTime: { value: 0 },
        uColorA: { value: new THREE.Color('#2a0804') },
        uColorB: { value: new THREE.Color('#e6420e') },
        uColorC: { value: new THREE.Color('#ffcc44') },
        uZoneMix: { value: 0.48 },
      },
    ]),
    vertexShader: /* glsl */ `
      varying vec3 vWorldPos;
      #include <fog_pars_vertex>
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vec4 mvPosition = viewMatrix * wp;
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uLavaTexA;
      uniform sampler2D uLavaTexB;
      uniform float uTime;
      uniform vec3 uColorA;
      uniform vec3 uColorB;
      uniform vec3 uColorC;
      uniform float uZoneMix;
      varying vec3 vWorldPos;
      #include <fog_pars_fragment>

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }
      float fbm2(vec2 p) {
        float v = 0.0;
        v += 0.65 * noise(p);
        v += 0.35 * noise(p * 2.13 + vec2(9.2, 4.7));
        return v;
      }

      void main() {
        // World-space UV tiling preserving exact 16:9 aspect ratio (20.8m x 11.7m per tile)
        // so volcanic rocks, rusted grates, bolts, and lava cracks stay crisp and unstretched.
        vec2 tileScale = vec2(1.0 / 20.8, 1.0 / 11.7);
        vec2 uvA = vWorldPos.xz * tileScale;
        // Phase-shifted and slightly rescaled UVs for Texture B to eliminate large-scale grid repetition
        vec2 uvB = vWorldPos.xz * (tileScale * 0.92) + vec2(0.41, 0.63);

        // Smooth macro patches switch organically between volcanic rock+grates (A) and fissure magma (B)
        float macro = fbm2(vWorldPos.xz * 0.026 + vec2(3.1, 7.4));
        float mixMask = smoothstep(uZoneMix - 0.14, uZoneMix + 0.14, macro);

        vec3 texA = texture2D(uLavaTexA, uvA).rgb;
        vec3 texB = texture2D(uLavaTexB, uvB).rgb;
        vec3 texCol = mix(texA, texB, mixMask);

        // Isolate only the glowing orange-red molten lava cracks (leaving dark basalt & rusted steel crisp)
        float warmth = max(texCol.r - texCol.b * 1.38, 0.0);
        float luma = dot(texCol, vec3(0.299, 0.587, 0.114));
        float lavaMask = smoothstep(0.13, 0.40, warmth) * smoothstep(0.08, 0.28, luma);
        float hotCore = smoothstep(0.30, 0.68, warmth) * smoothstep(0.22, 0.52, luma);

        // Subtle organic molten heat pulse flowing along the cracks while solid rock/metal stays anchored
        float flowA = noise(vWorldPos.xz * 0.16 + vec2(uTime * 0.26, -uTime * 0.34));
        float flowB = noise(vWorldPos.xz * 0.34 + vec2(-uTime * 0.20, uTime * 0.29) + 5.7);
        float heatPulse = 0.66 + 0.34 * (flowA * 0.6 + flowB * 0.4);

        // Balanced exposure for dark volcanic rock & rusted metal detail without washing out
        vec3 rockBase = texCol * 1.24 + uColorA * (0.045 * (1.0 - lavaMask));
        vec3 veinGlow = mix(texCol * 1.35, uColorB * 1.22, 0.32) * lavaMask * (0.30 + 0.38 * heatPulse);
        vec3 coreGlow = uColorC * hotCore * (0.24 + 0.36 * heatPulse);

        vec3 col = rockBase * 0.67 + veinGlow * 1.74 + coreGlow * 2.5;

        gl_FragColor = vec4(col, 1.0);
        #include <fog_fragment>
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
}

export function createPortalVortexMaterial(
  colorHex: number,
  vortexTex?: THREE.Texture
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(colorHex) },
      uVortexMap: { value: vortexTex ?? null },
      uHasMap: { value: vortexTex ? 1.0 : 0.0 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uColor;
      uniform sampler2D uVortexMap;
      uniform float uHasMap;
      varying vec2 vUv;

      vec2 rotate2d(vec2 p, float a) {
        float c = cos(a);
        float s = sin(a);
        return vec2(p.x * c - p.y * s, p.x * s + p.y * c);
      }

      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        float edgeMask = 1.0 - smoothstep(0.68, 1.0, r);
        if (edgeMask <= 0.002) discard;

        float ang = atan(p.y, p.x);
        float swirlWave = sin(ang * 5.0 - uTime * 3.8 + r * 8.5) * 0.5 + 0.5;
        float coreGlow = exp(-r * 2.5);

        if (uHasMap > 0.5) {
          // Aspect-correct 16:9 plasma texture (0.5625 x 1.0) and counter-rotate two spiral layers
          vec2 pA = rotate2d(p, -uTime * 0.72 + r * 1.55);
          vec2 uvA = vec2(pA.x * 0.5625, pA.y) * 0.46 + vec2(0.5 + uTime * 0.025, 0.5);

          vec2 pB = rotate2d(p, uTime * 0.44 - r * 2.1);
          vec2 uvB = vec2(pB.x * 0.5625, pB.y) * 0.34 + vec2(0.5 - uTime * 0.02, 0.5 + uTime * 0.015);

          vec3 texA = texture2D(uVortexMap, uvA).rgb;
          vec3 texB = texture2D(uVortexMap, uvB).rgb;

          vec3 plasma = mix(texA, texB, 0.42) + texA * texB * 1.15;
          plasma = pow(max(plasma, vec3(0.0)), vec3(1.18));
          float lum = dot(plasma, vec3(0.299, 0.587, 0.114));

          // Preserve rich fiery plasma texture while subtly accenting the outer rim with zone color
          float rimHalo = smoothstep(0.58, 0.90, r) * (1.0 - smoothstep(0.88, 1.0, r));
          vec3 hotCore = mix(vec3(1.0, 0.62, 0.18), vec3(1.0, 0.94, 0.80), coreGlow) * coreGlow * 0.65;
          vec3 col = plasma * (1.85 + 0.35 * swirlWave) + hotCore + uColor * rimHalo * 0.42;

          float alpha = clamp(edgeMask * (0.35 + lum * 1.05 + coreGlow * 0.42 + rimHalo * 0.28), 0.0, 0.95);
          gl_FragColor = vec4(col, alpha);
        } else {
          float ring = smoothstep(1.0, 0.25, r);
          float alpha = clamp((ring * (0.45 + 0.45 * swirlWave) + coreGlow * 0.7), 0.0, 0.92);
          vec3 col = mix(uColor, vec3(1.0), coreGlow * 0.65 + swirlWave * 0.2) * 1.6;
          gl_FragColor = vec4(col, alpha);
        }
      }
    `,
  });
}

export function createContactShadowMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    uniforms: { uOpacity: { value: 0.48 } },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uOpacity;
      varying vec2 vUv;
      void main() {
        float d = length(vUv - 0.5) * 2.0;
        float alpha = (1.0 - smoothstep(0.15, 1.0, d)) * uOpacity;
        gl_FragColor = vec4(0.02, 0.03, 0.06, alpha);
      }
    `,
  });
}
