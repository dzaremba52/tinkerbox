import { Part } from "./part";
import * as BABYLON from 'babylonjs';

class Joiner {
    id : string;
    part : Part;
    index : number;
    constructor(part : Part, index : number) {
        this.part = part;
        this.index = index;
    }

    joinWith(j: Joiner) {
        console.log('Joining ', this, 'with', j);
        if (this.index == 1 && j.index == 0) {
            return this.join1to0(j);
        } else if (this.index == 0 && j.index == 1) {
            return this.join0to1(j);          
        }
 
    }

    join0to1(j: Joiner) {
        let vec : BABYLON.Vector3 = this.part.mesh.position;
        j.part.mesh.position = new BABYLON.Vector3(vec.x, vec.y, vec.z);
        vec = this.part.mesh.rotation;
        j.part.mesh.rotation = new BABYLON.Vector3(vec.x, vec.y, vec.z);
        let dl = (this.part.dimension[2]+ j.part.dimension[2])/2;
        let dz = dl * Math.cos(this.part.mesh.rotation.y);
        let dx = dl * Math.sin(this.part.mesh.rotation.y);
        console.log(dl,dx,dz)
        j.part.mesh.position.x -= dx;
        j.part.mesh.position.z -= dz;
     }

    join1to0(j: Joiner) {
        let vec : BABYLON.Vector3 = this.part.mesh.position;
        j.part.mesh.position = new BABYLON.Vector3(vec.x, vec.y, vec.z);
        vec = this.part.mesh.rotation;
        j.part.mesh.rotation = new BABYLON.Vector3(vec.x, vec.y, vec.z);
        let dl = (this.part.dimension[2]+ j.part.dimension[2])/2;
        let dz = dl * Math.cos(this.part.mesh.rotation.y);
        let dx = dl * Math.sin(this.part.mesh.rotation.y);
        console.log(dl,dx,dz)
        j.part.mesh.position.x += dx;
        j.part.mesh.position.z += dz;
    }
    static getNameAndIndex(token : string) {
        let s = token.split('.');
        let name = s[0];
        let index = parseInt(s[1]);
        return {'name' : name, 'index' : index};
    }
}

export {Joiner}