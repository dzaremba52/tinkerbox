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
        if (part['type'] == 'COLUMN') {
            k2part = new K2.Column(part['name'], new BABYLON.Color3(1.0, 1.0, 0.2), scene, part['size']);
            k2part.mesh.position = position;
        } else if (part['type'] == 'BEAM') {
            k2part = new K2.Beam(part['name'], new BABYLON.Color3(.1, 1.0, 1.0), scene, part['size']);
            k2part.mesh.position = position;
        }
        return k2part;
    }
}

export {PartFactory}