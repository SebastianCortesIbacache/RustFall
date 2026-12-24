import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';

/** Use the existing final colour pass. Only the outer edge receives speed cues.
 * No extra full-resolution textures, DOM blur layers or screen copies are needed.
 */
export class RaceOutputPass extends OutputPass {
  private amount={value:0};
  private time={value:0};

  constructor(){
    super();
    this.uniforms.rush=this.amount;
    this.uniforms.clock=this.time;
    this.material.fragmentShader=this.material.fragmentShader.replace('void main()', 'void outputColour()') + `
      uniform float rush;
      uniform float clock;
      void main() {
        outputColour();
        if (rush > .001) {
          vec2 radial = vUv * 2. - 1.;
          float radius = length(radial);
          if(radius > .59) {
            float sector = atan(radial.y, radial.x) * 13.369015;
            float index = floor(sector);
            float lengthFactor = fract(sin(index * 78.233) * 142.71);
            float line = abs(fract(sector) - .5);
            float weight = 1. - smoothstep(.008,.066,line);
            float edge = smoothstep(.59 + .25 * lengthFactor,1.38,radius);
            float flow = fract(1.2*radius - clock * .88 + lengthFactor);
            float beam = weight * smoothstep(.0,.35,flow) * (1.-smoothstep(.53,.99,flow));
            vec3 hue = mix(vec3(.14,.64,.87),vec3(.96,.49,.15),smoothstep(.63,1.42,radius));
            gl_FragColor.rgb += rush * edge * (.12*hue + .24*beam*vec3(.63,.86,1.));
          }
        }
      }
    `;
  }

  movement(speed:number,sliding:boolean,burst:number,dt:number,off:boolean){
    if(off){this.amount.value=0;return}
    const target=Math.min(1,Math.max(0,(speed-12.2)/12)+(sliding?.43:0)+.82*burst);
    const amount=this.amount;
    amount.value+=(target-amount.value)*(1-Math.exp(-dt*(target>amount.value?23:10)));
    this.time.value=(this.time.value+dt*(1+amount.value))%100;
  }
}
