import {Part} from '../app/domain/Part'
import * as BABYLON from 'babylonjs';
import * as K2  from './'
import { BabylonFileLoaderConfiguration } from 'babylonjs/Loading/Plugins/babylonFileLoader';

class PartFactory {

    static createPart(part : Part, scene : BABYLON.Scene) : K2.Part {
        let k2part : K2.Part = null;
        const color = this.getColorFromHex(part.color);
        console.log('partType ',part.type);
        if (part.type == 'COLUMN') {
            k2part = new K2.Column(part.name, color, scene, part.dimension[0]);
        } else if (part.type == 'BEAM') {
            k2part = new K2.Beam(part.name, color, scene, part.dimension[0]);
        } else if (part.type == 'BASE') {
            k2part = new K2.Base(part.name, part.dimension[0], part.dimension[1], part.dimension[2], scene);
        } else if (part.type == 'GRID_LINES') {
            k2part = new K2.GridLines(part.name, part.dimension[0], part.dimension[1], part.dimension[2], scene);
        } else if (part.type == 'METAL_ROD') {
            k2part = new K2.MetalRod(part.name,part.dimension[0], part.dimension[1],scene);
        } else if (part.type == 'METAL_BENT_ROD') {
            let rod : K2.MetalBentRod = (<any>part) as K2.MetalBentRod;
             k2part = new K2.MetalBentRod(rod.name,rod.dimension[0], rod.dimension[1],rod.dimension[2],rod.bendLens, rod.bendAngles,scene);
       } else if (part.type == 'METAL_ANGLE_IRON') {
            k2part = new K2.AngleIron(part.name,part.dimension[0], part.dimension[1],part.dimension[2],scene);
        } else if (part.type == 'METAL_FLAT_IRON') {
            k2part = new K2.FlatIron(part.name,part.dimension[0], part.dimension[1],part.dimension[2],scene);
        } else if (part.type == 'KATONSTRAIGHT') {
            k2part = new K2.KatoNStraight(part.name,part.dimension[2],scene);
        } else if (part.type == 'KATONCURVE') {
            k2part = new K2.KatoNCurve(part.name,part.dimension[0], part.dimension[1],scene);
        } else if (part.type == 'KATONTURNOUT') {
            k2part = new K2.KatoNTurnout(part.name,part.dimension[0], part.dimension[1],scene);
         } else if (part.type == '2BYX') {
            k2part = new K2.TwoByX(part.name,part.dimension[0], part.dimension[1],part.dimension[2],scene);
        } else if (part.type == 'QUARTERBYX') {
            k2part = new K2.QuarterByX(part.name,part.dimension[0], part.dimension[1],part.dimension[2],scene);
        } else if (part.type == 'PLYWOOD') {
            k2part = new K2.Plywood(part.name,part.dimension[0], part.dimension[1],part.dimension[2],scene);
        } else if (part.type == 'BLACK_PIPE') {
            k2part = new K2.BlackPipe(part.name,part.dimension[0], part.dimension[1],scene);
        } else if (part.type == 'COPPER_PIPE') {
            k2part = new K2.CopperPipe(part.name,part.dimension[0], part.dimension[1],scene);
        } else if (part.type == 'COPPER_ELBOW') {
            k2part = new K2.CopperElbow(part.name,part.dimension[0], part.dimension[1],scene);
        } else if (part.type == 'COPPER_TEE') {
            k2part = new K2.CopperTee(part.name,part.dimension[0], part.dimension[1], part.dimension[2],scene);
        } else if (part.type == 'BUSHING') {
            k2part = new K2.Bushing(part.name,part.dimension[0], part.dimension[1],part.dimension[2],scene);
        } else if (part.type == 'SPROCKET') {
            k2part = new K2.Sprocket(part.name,part.dimension[0], part.dimension[1],part.dimension[2],scene);
       } else if (part.type == 'SHAFT') {
            k2part = new K2.Shaft(part.name,part.dimension[0], part.dimension[1],scene);
        } else if (part.type == 'BALLBEARING') {
            k2part = new K2.Ballbearing(part.name,part.dimension[0], part.dimension[1], part.dimension[2],scene);
        }  else if (part.type == 'RBS_STRAIGHT') {
            k2part = new K2.RBSStraight(part.name,part.dimension[0], part.dimension[1],part.dimension[2],scene);
        }  else if (part.type == 'RBS_GATE_SWITCH') {
            k2part = new K2.RBSGateSwitch(part.name,part.dimension[0], part.dimension[1],part.dimension[2],scene);
        }   else if (part.type == 'RBS_CURVE') {
            k2part = new K2.RBSCurve(part.name,part.dimension[0], part.dimension[1],part.dimension[2],part.dimension[3],scene);
        }   else if (part.type == 'RBS_SPIRAL') {
            k2part = new K2.RBSSpiral(part.name,part.dimension[0], part.dimension[1],
                part.dimension[2],part.dimension[3],part.dimension[4],part.dimension[5],scene);
        }   else if (part.type == 'RBS_BUMPS') {
            k2part = new K2.RBSBumps(part.name,part.dimension[0], part.dimension[1],
                part.dimension[2],part.dimension[3],part.dimension[4],scene);
          }   else if (part.type == 'RBS_LOOP') {
            k2part = new K2.RBSLoop(part.name,part.dimension[0], part.dimension[1],part.dimension[2],part.dimension[3],scene);
        }   else if (part.type == 'RBS_BALL') {
            k2part = new K2.RBSBall(part.name,part.dimension[0],part.textureFile, scene);
       }  

        k2part.translate(new BABYLON.Vector3(part.position[0],part.position[1],part.position[2]))
        k2part.mesh.rotation = new BABYLON.Vector3(part.rotation[0],part.rotation[1],part.rotation[2]);
       return k2part;
    }
    static createPartFromObject(part : Object, scene  : BABYLON.Scene) : K2.Part {
        let k2part : K2.Part = null;
        const pos = part['position'];
        const euler = part['euler'];
        const color = part['color'];
        euler.x = this.convertToRadsIfNeeded(euler.x);
        euler.y = this.convertToRadsIfNeeded(euler.y);
        euler.z = this.convertToRadsIfNeeded(euler.z);
        let bcolor = null;
        if (color != null) {
            bcolor = new BABYLON.Color3(color.r, color.g, color.b);
        }
        const bendLens = part['bendLens'];
        const bendAngles = part['bendAngles'];
        //console.log("create part euler, position",euler, position);
        let position = new BABYLON.Vector3(pos.x, pos.y,pos.z);
        console.log('part type',part['type'],position, typeof position);
        if (part['type'] == 'COLUMN') {
            k2part = new K2.Column(part['name'], bcolor, scene, part['dimension'][0]); 
        } else if (part['type'] == 'BEAM') {
            k2part = new K2.Beam(part['name'], bcolor, scene, part['dimension'][0]);
        } else if (part['type'] == 'METAL_ROD') {
            k2part = new K2.MetalRod(part['name'],part['dimension'][0], part['dimension'][1],scene);
        } else if (part['type'] == 'METAL_BENT_ROD') {
            k2part = new K2.MetalBentRod(part['name'],part['dimension'][0], part['dimension'][1],part['dimension'][2],
                        bendLens, bendAngles,scene);
       } else if (part['type'] == 'METAL_ANGLE_IRON') {
            k2part = new K2.AngleIron(part['name'],part['dimension'][0], part['dimension'][1], part['dimension'][2], scene);
        } else if (part['type'] == 'METAL_FLAT_IRON') {
            k2part = new K2.FlatIron(part['name'],part['dimension'][0], part['dimension'][1], part['dimension'][2], scene);
        } else if (part['type'] == 'KATONSTRAIGHT') {
            k2part = new K2.KatoNStraight(part['name'], part['dimension'][2], scene);
        } else if (part['type'] == 'KATONCURVE') {
            k2part = new K2.KatoNCurve(part['name'], part['dimension'][0], part['dimension'][1],scene);
        } else if (part['type'] == 'KATONTURNOUT') {
            k2part = new K2.KatoNTurnout(part['name'], part['dimension'][0], part['dimension'][1],scene);
        } else if (part['type'] == 'TWO_BY_X') {
            k2part = new K2.TwoByX(part['name'],part['dimension'][0], part['dimension'][1], part['dimension'][2], scene);
        } else if (part['type'] == 'QUARTERBYX') {
            k2part = new K2.QuarterByX(part['name'],part['dimension'][0], part['dimension'][1], part['dimension'][2], scene);
        } else if (part['type'] == 'PLYWOOD') {
            k2part = new K2.Plywood(part['name'],part['dimension'][0], part['dimension'][1], part['dimension'][2], scene);
        } else if (part['type'] == 'BLANK_PIPE') {
            k2part = new K2.BlackPipe(part['name'],part['dimension'][0], part['dimension'][1],  scene);
        }else if (part['type'] == 'COPPER_PIPE') {
            k2part = new K2.CopperPipe(part['name'],part['dimension'][0], part['dimension'][1], scene);
        }else if (part['type'] == 'COPPER_ELBOW') {
            k2part = new K2.CopperElbow(part['name'],part['dimension'][0], part['dimension'][1], scene);
        }else if (part['type'] == 'COPPER_TEE') {
            k2part = new K2.CopperTee(part['name'],part['dimension'][0], part['dimension'][1], part['dimension'][2], scene);
        } else if (part['type'] == 'BUSHING') {
            k2part = new K2.Bushing(part['name'],part['dimension'][0], part['dimension'][1], part['dimension'][2], scene);
        } else if (part['type'] == 'SPROCKET') {
            k2part = new K2.Sprocket(part['name'],part['dimension'][0], part['dimension'][1], part['dimension'][2], scene);
        } else if (part['type'] == 'SHAFT') {
            k2part = new K2.Shaft(part['name'],part['dimension'][0], part['dimension'][1], scene);
        } else if (part['type'] == 'BALLBEARING') {
            k2part = new K2.Ballbearing(part['name'],part['dimension'][0], part['dimension'][1], part['dimension'][2],scene);
        } else if (part['type'] == 'GRID_LINES') {
            k2part = new K2.GridLines(part['name'],part['dimension'][0], part['dimension'][1], part['dimension'][2],scene);
        } else if (part['type'] == 'BASE') {
            k2part = new K2.Base(part['name'],part['dimension'][0], part['dimension'][1], part['dimension'][2],scene);
        } else if (part['type'] == 'RBS_STRAIGHT') {
            k2part = new K2.RBSStraight(part['name'],part['dimension'][0], part['dimension'][1],part['dimension'][2],scene);
        }  else if (part['type'] == 'RBS_CURVE') {
            k2part = new K2.RBSCurve(part['name'],part['dimension'][0], part['dimension'][1],part['dimension'][2],part['dimension'][3],scene);
        }  else if (part['type'] == 'RBS_LOOP') {
            k2part = new K2.RBSLoop(part['name'],part['dimension'][0], part['dimension'][1],part['dimension'][2],part['dimension'][3],scene);
        }  else if (part['type'] == 'RBS_GATE_SWITCH') {
            k2part = new K2.RBSGateSwitch(part['name'],part['dimension'][0], part['dimension'][1],part['dimension'][2],scene);
       }  else if (part['type'] == 'RBS_SPIRAL') {
            k2part = new K2.RBSSpiral(part['name'],part['dimension'][0], part['dimension'][1],
                part['dimension'][2],part['dimension'][3],part['dimension'][4],part['dimension'][5],scene);
        }  else if (part['type'] == 'RBS_BUMPS') {
                k2part = new K2.RBSBumps(part['name'],part['dimension'][0], part['dimension'][1],
                    part['dimension'][2],part['dimension'][3],part['dimension'][4],scene);
        }  else if (part['type'] == 'RBS_BALL') {
            console.log('textureFile',part['textureFile'])
            k2part = new K2.RBSBall(part['name'],part['dimension'][0],part['textureFile'], scene);
        } 
        k2part.translate(position);
        k2part.mesh.rotation = euler;
        return k2part;
    }

    static convertToRadsIfNeeded(v : number): number {
        if (Math.abs(v) < Math.PI*2) {
            return v
        } else {
            return v * (Math.PI/180)
        }
    }
    static getColorFromHex(hex : string) : BABYLON.Color3 {
        let r = parseInt(hex.slice(1,3), 16) /255.0;
        let g = parseInt(hex.slice(3,5), 16) /255.0;
        let b = parseInt(hex.slice(5,7), 16) /255.0;
        console.log(r,g,b);
        return new BABYLON.Color3(r,g,b);
    }
}

export {PartFactory}