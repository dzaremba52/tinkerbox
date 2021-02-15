import {Part} from '../../basic/part'
import * as BABYLON from 'babylonjs';

class Movable {
    part : Part;
    constructor(part : Part) {
        this.part = part;
    }

    moveTo(v : BABYLON.Vector3) {
        this.part.mesh.position = v.clone();
    }
}

export {Movable}