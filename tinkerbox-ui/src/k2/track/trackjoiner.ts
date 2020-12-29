 
import * as BABYLON from 'babylonjs';
import { ColorSplitterBlock } from 'babylonjs';
import { Track } from "..";

class TrackJoiner {
    id : string;
    track : Track;
    index : number;
    constructor(track : Track, index : number) {
        this.track = track;
        this.index = index;
    }

    joinWith(j: TrackJoiner) {
        console.log('Joining ', this, 'with', j);
        if (this.track.isStraight && j.track.isStraight) {
            return this.joinStraights(j);
        } else if (!this.track.isStraight && !j.track.isStraight) {
            return this.joinCurves(j);
        } else if (this.track.isStraight && !j.track.isStraight) {
            return this.joinStraightCurves(j);
        }
 
    }

    joinStraights(j: TrackJoiner) {
        let mult = 1;
        if (this.index == 1 && j.index == 0) {
            mult = 1;
        } else if (this.index == 0 && j.index == 1) {
            mult = -1;        
        }
        let vec : BABYLON.Vector3 = this.track.mesh.position;
        j.track.mesh.position = new BABYLON.Vector3(vec.x, vec.y, vec.z);
        vec = this.track.mesh.rotation;
        j.track.mesh.rotation = new BABYLON.Vector3(vec.x, vec.y, vec.z);
        let dl = (this.track.dimension[2]+ j.track.dimension[2])/2;
        let dz = (dl * Math.cos(this.track.mesh.rotation.y)) * mult;
        let dx = (dl * Math.sin(this.track.mesh.rotation.y)) * mult;
        console.log(dl,dx,dz)
        j.track.mesh.position.x += dx;
        j.track.mesh.position.z += dz;

    }

    joinCurves(j : TrackJoiner) {
        let mult = 1;
        if (this.index == 1 && j.index == 0) {
            mult = 1;
        } else if (this.index == 0 && j.index == 1) {
            mult = -1;        
        }
        let da = 0;
        if (this.index == 1 && j.index == 1) {
            da = Math.PI;
        }
        let vec : BABYLON.Vector3 = this.track.mesh.rotation;
        console.log('to rotation y', this.track.mesh.rotation.y)
        j.track.mesh.rotation.y += mult * (this.track.mesh.rotation.y+(Math.PI/180)*this.track.dimension[1]/2 + (Math.PI/180)*j.track.dimension[1]/2);
        console.log('from rotation y', j.track.mesh.rotation.y)
        
        vec  = this.track.mesh.position;
        j.track.mesh.position = new BABYLON.Vector3(vec.x, vec.y, vec.z);
  
    }

    joinStraightCurves(j: TrackJoiner) {
        let mult = 1;
        if (this.index == 1 && j.index == 0) {
            mult = 1;
        } else if (this.index == 0 && j.index == 1) {
            mult = -1;        
        }
        let vec : BABYLON.Vector3 = this.track.mesh.position;
        j.track.mesh.position = new BABYLON.Vector3(vec.x, vec.y, vec.z);
        vec = this.track.mesh.rotation;
        j.track.mesh.rotation = new BABYLON.Vector3(vec.x, vec.y, vec.z);
        let dl = (this.track.dimension[2]+ j.track.dimension[2])/2;
        let dz = (dl * Math.cos(this.track.mesh.rotation.y)) * mult;
        let dx = (dl * Math.sin(this.track.mesh.rotation.y)) * mult;
        console.log(dl,dx,dz)
        j.track.mesh.position.x += dx;
        j.track.mesh.position.z += dz;

    }
    static getNameAndIndex(token : string) {
        let s = token.split('.');
        let name = s[0];
        let index = parseInt(s[1]);
        return {'name' : name, 'index' : index};
    }
}

export {TrackJoiner}