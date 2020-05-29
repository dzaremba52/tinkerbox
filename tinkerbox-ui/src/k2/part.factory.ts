import {Part} from '../app/domain/Part'
import * as BABYLON from 'babylonjs';
import * as K2  from './'

class PartFactory {

    static createPart(part : Part, scene : BABYLON.Scene) : K2.Part {
        let k2part : K2.Part = null;
        if (part.type == 'COLUMN') {
            k2part = new K2.Column('c1', new BABYLON.Color3(1.0, 1.0, 0.2), scene, part.size);
        } else if (part.type == 'BEAM') {
            k2part = new K2.Beam('b1', new BABYLON.Color3(.1, 1.0, 1.0), scene, part.size);
        }
        return k2part;
    }
    static createPartFromObject(part : Object, scene  : BABYLON.Scene) : K2.Part {
        let k2part : K2.Part = null;
        const position = part['position'];
        const euler = part['euler'];
        const color = part['color'];
        const bcolor = new BABYLON.Color3(color.r, color.g, color.b);
        console.log("create part euler, position",euler, position);
      //  console.log('part type',part['type'], part["'type'"]);
        if (part['type'] == 'COLUMN') {
            k2part = new K2.Column(part['name'], bcolor, scene, part['size']);
            k2part.mesh.position = position;
            k2part.mesh.rotation = euler;

        } else if (part['type'] == 'BEAM') {
            k2part = new K2.Beam(part['name'], bcolor, scene, part['size']);
            k2part.mesh.position = position;
            k2part.mesh.rotation = euler;
       }
        return k2part;
    }
}

export {PartFactory}