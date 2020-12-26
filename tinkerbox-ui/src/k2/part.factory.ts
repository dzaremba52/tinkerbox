import {Part} from '../app/domain/Part'
import * as BABYLON from 'babylonjs';
import * as K2  from './'

class PartFactory {

    static createPart(part : Part, scene : BABYLON.Scene) : K2.Part {
        let k2part : K2.Part = null;
        const color = this.getColorFromHex(part.color);
        console.log('partType ',part.type);
        if (part.type == 'COLUMN') {
            k2part = new K2.Column('c1', color, scene, part.dimension[0]);
        } else if (part.type == 'BEAM') {
            k2part = new K2.Beam('b1', color, scene, part.dimension[0]);
        } else if (part.type == 'BASE') {
            k2part = new K2.Base('b1', part.dimension[0], part.dimension[1], part.dimension[2], scene);
        } else if (part.type == 'METAL_ROD') {
            k2part = new K2.MetalRod('r1',part.dimension[0], part.dimension[1],scene);
        } else if (part.type == 'ANGLE_IRON') {
            k2part = new K2.AngleIron('ar1',part.dimension[0], part.dimension[1],part.dimension[2],scene);
        } else if (part.type == 'FLAT_IRON') {
            k2part = new K2.FlatIron('ar1',part.dimension[0], part.dimension[1],part.dimension[2],scene);
        } else if (part.type == 'KATONSTRAIGHT') {
            k2part = new K2.KatoNStraight('ar1',part.dimension[2],scene);
        } else if (part.type == 'KATONCURVE') {
            k2part = new K2.KatoNCurve('ar1',part.dimension[0], part.dimension[1],scene);
         } else if (part.type == '2BYX') {
            k2part = new K2.TwoByX('ar1',part.dimension[0], part.dimension[1],part.dimension[2],scene);
        } else if (part.type == 'QUARTERBYX') {
            k2part = new K2.QuarterByX('ar1',part.dimension[0], part.dimension[1],part.dimension[2],scene);
        } else if (part.type == 'PLYWOOD') {
            k2part = new K2.Plywood('ar1',part.dimension[0], part.dimension[1],part.dimension[2],scene);
        } else if (part.type == 'BLACK_PIPE') {
            k2part = new K2.BlackPipe('bp1',part.dimension[0], part.dimension[1],scene);
        } else if (part.type == 'COPPER_PIPE') {
            k2part = new K2.CopperPipe('cp1',part.dimension[0], part.dimension[1],scene);
        } else if (part.type == 'COPPER_ELBOW') {
            k2part = new K2.CopperElbow('cp1',part.dimension[0], part.dimension[1],scene);
        } else if (part.type == 'COPPER_TEE') {
            k2part = new K2.CopperTee('cp1',part.dimension[0], part.dimension[1], part.dimension[2],scene);
        } else if (part.type == 'SPROCKET') {
            k2part = new K2.Sprocket('sp1',part.dimension[0], part.dimension[1],part.dimension[2],scene);
        } else if (part.type == 'SHAFT') {
            k2part = new K2.Shaft('sp1',part.dimension[0], part.dimension[1],scene);
        } else if (part.type == 'BALLBEARING') {
            k2part = new K2.Ballbearing('bb1',part.dimension[0], part.dimension[1], part.dimension[2],scene);
        }   
   
        k2part.mesh.position = new BABYLON.Vector3(part.position[0],part.position[1],part.position[2]);
        k2part.mesh.rotation = new BABYLON.Vector3(part.rotation[0],part.rotation[1],part.rotation[2]);
       return k2part;
    }
    static createPartFromObject(part : Object, scene  : BABYLON.Scene) : K2.Part {
        let k2part : K2.Part = null;
        const position = part['position'];
        const euler = part['euler'];
        const color = part['color'];
        let bcolor = null;
        if (color != null) {
            bcolor = new BABYLON.Color3(color.r, color.g, color.b);
        }
        console.log("create part euler, position",euler, position);
      //  console.log('part type',part['type'], part["'type'"]);
        if (part['type'] == 'COLUMN') {
            k2part = new K2.Column(part['name'], bcolor, scene, part['dimension'][0]); 
        } else if (part['type'] == 'BEAM') {
            k2part = new K2.Beam(part['name'], bcolor, scene, part['dimension'][0]);
        } else if (part['type'] == 'METAL_ROD') {
            k2part = new K2.MetalRod('r1',part['dimension'][0], part['dimension'][1],scene);
        } else if (part['type'] == 'ANGLE_IRON') {
            k2part = new K2.AngleIron('r1',part['dimension'][0], part['dimension'][1], part['dimension'][2], scene);
        } else if (part['type'] == 'FLAT_IRON') {
            k2part = new K2.FlatIron('r1',part['dimension'][0], part['dimension'][1], part['dimension'][2], scene);
        } else if (part['type'] == 'KATONSTRAIGHT') {
            k2part = new K2.KatoNStraight('r1', part['dimension'][2], scene);
        } else if (part['type'] == 'KATONCURVE') {
            k2part = new K2.KatoNCurve('r1', part['dimension'][0], part['dimension'][1],scene);
        } else if (part['type'] == '2BYX') {
            k2part = new K2.TwoByX('r1',part['dimension'][0], part['dimension'][1], part['dimension'][2], scene);
        } else if (part['type'] == 'QUARTERBYX') {
            k2part = new K2.QuarterByX('r1',part['dimension'][0], part['dimension'][1], part['dimension'][2], scene);
        } else if (part['type'] == 'PLYWOOD') {
            k2part = new K2.Plywood('r1',part['dimension'][0], part['dimension'][1], part['dimension'][2], scene);
        } else if (part['type'] == 'BLANK_PIPE') {
            k2part = new K2.BlackPipe('r1',part['dimension'][0], part['dimension'][1],  scene);
        }else if (part['type'] == 'COPPER_PIPE') {
            k2part = new K2.CopperPipe('r1',part['dimension'][0], part['dimension'][1], scene);
        }else if (part['type'] == 'COPPER_ELBOW') {
            k2part = new K2.CopperElbow('r1',part['dimension'][0], part['dimension'][1], scene);
        }else if (part['type'] == 'COPPER_TEE') {
            k2part = new K2.CopperTee('r1',part['dimension'][0], part['dimension'][1], part['dimension'][2], scene);
        } else if (part['type'] == 'SPROCKET') {
            k2part = new K2.Sprocket('r1',part['dimension'][0], part['dimension'][1], part['dimension'][2], scene);
        } else if (part['type'] == 'SHAFT') {
            k2part = new K2.Shaft('r1',part['dimension'][0], part['dimension'][1], scene);
        } else if (part['type'] == 'BALLBEARING') {
            k2part = new K2.Ballbearing('bb1',part['dimension'][0], part['dimension'][1], part['dimension'][2],scene);
        }  else if (part['type'] == 'BASE') {
        k2part = new K2.Base('bb1',part['dimension'][0], part['dimension'][1], part['dimension'][2],scene);
        }   
        k2part.mesh.position = position;
        k2part.mesh.rotation = euler;
        return k2part;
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