 
import * as BABYLON from 'babylonjs';
import { ColorSplitterBlock, VertexBuffer } from 'babylonjs';
import { Track } from "..";
import {Joint} from './joint';
class TrackJoiner {
    id : string;
    track : Track;
    index : number;
    constructor(track : Track, index : number) {
        this.track = track;
        this.index = index;
    }

    joinWith(j: TrackJoiner) {
        console.log('Joining ', this.track.name, 'with', j.track.name);
        if (this.track.isStraight && j.track.isStraight) {
            return this.joinStraights(j);
        } else if (!this.track.isStraight && !j.track.isStraight) {
            return this.joinCurves(j);
        } else if (this.track.isStraight && !j.track.isStraight) {
            return this.joinStraightCurves(j);
        } else if (!this.track.isStraight && j.track.isStraight) {
            return this.joinCurveStraight(j);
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
        j.track.mesh.rotation = new BABYLON.Vector3(0, vec.y, vec.z);
        let dl = (this.track.dimension[2]+ j.track.dimension[2])/2;
        let dz = (dl * Math.cos(this.track.mesh.rotation.y)) * mult;
        let dx = (dl * Math.sin(this.track.mesh.rotation.y)) * mult;
        console.log(dl,dx,dz)
        j.track.mesh.position.x += dx;
        j.track.mesh.position.z += dz;
        this.applyGrades(j);
        /**  
        let ny = 0
        if (j.track.grade != 0) {
            let rad = (90 * (j.track.grade/100))*Math.PI/180;
            j.track.mesh.rotation.x = rad;
            console.log('grade ',j.id,rad)
            ny = -1*(Math.sin(rad)*(j.track.dimension[2]/2));
        }
        let dy = 0;
        if (this.track.grade != 0) {
            let grad = (90 * (this.track.grade/100))*Math.PI/180;
            dy = -1*Math.sin(grad)*(this.track.dimension[2]/2);
        }
        let py = this.track.mesh.position.y;
        console.log('ny',ny,'dy',dy, "py",py); 
        
        j.track.mesh.position.y =  dy+ny+py;
        console.log('final y',j.track.mesh.position.y)
        **/
    }
    applyGrades(j : TrackJoiner) {
        let ny = 0
        if (j.track.grade != 0) {
            let rad = (90 * (j.track.grade/100))*Math.PI/180;
            j.track.mesh.rotation.x = rad;
            console.log('grade ',j.id,rad)
            ny = -1*(Math.sin(rad)*(j.track.dimension[2]/2));
        }
        let dy = 0;
        if (this.track.grade != 0) {
            let grad = (90 * (this.track.grade/100))*Math.PI/180;
            dy = -1*Math.sin(grad)*(this.track.dimension[2]/2);
        }
        let py = this.track.mesh.position.y;
        console.log('ny',ny,'dy',dy, "py",py); 
        
        j.track.mesh.position.y =  dy+ny+py;
        console.log('final y',j.track.mesh.position.y)

    }

    applyGradesCurves(j : TrackJoiner) {
        let ny = 0
        if (j.track.grade != 0) {
            let rad = (90 * (j.track.grade/100))*Math.PI/180;
            j.track.mesh.rotation.x = rad;
            console.log('grade ',j.id,rad)
            ny = -1*(Math.sin(rad)*(j.track.dimension[2]/2));
        }
        let dy = 0;
        if (this.track.grade != 0) {
            let grad = (90 * (this.track.grade/100))*Math.PI/180;
            dy = -1*Math.sin(grad)*(this.track.dimension[2]/2);
        }
        let py = this.track.mesh.position.y;
        console.log('ny',ny,'dy',dy, "py",py); 
        
        j.track.mesh.position.y =  dy+ny+py;
        console.log('final y',j.track.mesh.position.y)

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
        j.track.mesh.rotation.y += mult * (mult*this.track.mesh.rotation.y+(Math.PI/180)*this.track.dimension[1]/2 
            + 1*(Math.PI/180)*j.track.dimension[1]/2);
        console.log('this.track.dimension[1]/2',this.track.dimension[1]/2,(Math.PI/180)*this.track.dimension[1]/2)
        console.log('j.track.dimension[1]/2',j.track.dimension[1]/2,(Math.PI/180)*j.track.dimension[1]/2)
        console.log('from rotation y', j.track.mesh.rotation.y)
        
        //vec  = this.track.mesh.position;
        //j.track.mesh.position = new BABYLON.Vector3(vec.x, vec.y, vec.z);

        // Do the position
        let thisJoint = <Joint>this.track.joints[this.index];
        let thatJoint = j.track.joints[j.index];
        thisJoint.mesh.computeWorldMatrix(true);
        thatJoint.mesh.computeWorldMatrix(true);
        //console.log('thisCenter', thisJoint.mesh.getBoundingInfo().boundingBox.centerWorld);
        //console.log('thatCenter', thatJoint.mesh.getBoundingInfo().boundingBox.centerWorld);
        //j.track.mesh.position = new BABYLON.Vector3(x, vec.y, z);
        let c1 = thisJoint.mesh.getBoundingInfo().boundingBox.centerWorld;
        let c2 = thatJoint.mesh.getBoundingInfo().boundingBox.centerWorld;
        let dx = c1.x + -1*c2.x;
        let dz = c1.z + -1*c2.z;
        j.track.mesh.position.x = dx;
        j.track.mesh.position.z = dz;

        this.applyGradesCurves(j);

    }
    joinCurveStraight(j : TrackJoiner) {
        // Do the rotation first
        let vec : BABYLON.Vector3 = this.track.mesh.rotation;
        let y = 0; 
        if (this.index == 1 && j.index == 1) {
            y = Math.PI/180*this.track.dimension[1]/2 + vec.y;
        } else if (this.index == 0 && j.index == 1) {
            y = 1*(Math.PI-Math.PI/180*this.track.dimension[1]/2) + vec.y;
        }

        j.track.mesh.rotation = new BABYLON.Vector3(vec.x, y, vec.z);
        console.log('vec.y', vec.y,'y', y,'Math.PI/180*this.track.dimension[1]/2',Math.PI/180*this.track.dimension[1]/2);

        // Do the position
        let thisJoint = <Joint>this.track.joints[this.index];
        let thatJoint = j.track.joints[j.index];
        thisJoint.mesh.computeWorldMatrix(true);
        thatJoint.mesh.computeWorldMatrix(true);
        console.log('thisCenter', thisJoint.mesh.getBoundingInfo().boundingBox.centerWorld);
        console.log('thatCenter', thatJoint.mesh.getBoundingInfo().boundingBox.centerWorld);
        //j.track.mesh.position = new BABYLON.Vector3(x, vec.y, z);
        let c1 = thisJoint.mesh.getBoundingInfo().boundingBox.centerWorld;
        let c2 = thatJoint.mesh.getBoundingInfo().boundingBox.centerWorld;
        let dx = c1.x  + -1*c2.x;
        let dz = c1.z + -1*c2.z;
        if (dx < -80) {
            dx = c1.x
        }
        console.log('dx',dx,'dz',dz)
        j.track.mesh.position.x = dx;
        j.track.mesh.position.z = dz;       
        
    }
    joinStraightCurves(j: TrackJoiner) {
        let isSame : boolean = (this.index == j.index);
        let m1 = 1;
        if (isSame && this.index ==1) {
            m1 = -1;
        }
        let m2 = 1;
        if (!isSame) {
            m2 = -1; 
        }

        // Do the rotation first
        let vec : BABYLON.Vector3 = this.track.mesh.rotation;
        let y = 0;
        if (isSame) {
            if (this.index ==1) {
                y=  vec.y + -1*(Math.PI/180*j.track.dimension[1]/2);
            } else {
                y=  vec.y + (Math.PI/180*j.track.dimension[1]/2);
            }
        } else {
            if (this.index == 0) {
                y = vec.y + Math.PI - Math.PI/180*j.track.dimension[1]/2;
            } else {
                y = vec.y + Math.PI + Math.PI/180*j.track.dimension[1]/2;
            }
        }
        j.track.mesh.rotation = new BABYLON.Vector3(vec.x, y, vec.z);
        console.log(m2*vec.y,m1*Math.PI/180*j.track.dimension[1]/2, 'vec.y', vec.y,'y', y)


        // Do the position
        let thisJoint = <Joint>this.track.joints[this.index];
        let thatJoint = j.track.joints[j.index];
        thisJoint.mesh.computeWorldMatrix(true);
        thatJoint.mesh.computeWorldMatrix(true);
        //console.log('thisCenter', thisJoint.mesh.getBoundingInfo().boundingBox.centerWorld);
        //console.log('thatCenter', thatJoint.mesh.getBoundingInfo().boundingBox.centerWorld);
        //j.track.mesh.position = new BABYLON.Vector3(x, vec.y, z);
        let c1 = thisJoint.mesh.getBoundingInfo().boundingBox.centerWorld;
        let c2 = thatJoint.mesh.getBoundingInfo().boundingBox.centerWorld;
        let dx = c1.x + -1*c2.x;
        let dz = c1.z + -1*c2.z;
        j.track.mesh.position.x = dx;
        j.track.mesh.position.z = dz;
  
    }
    static getNameAndIndex(machineName : string, token : string) {
        let s = token.split('.');
        let name = s[0];
        if (!name.includes(machineName)) {
            name = machineName + '.' + name;
        }
        let index = parseInt(s[1]);
        return {'name' : name, 'index' : index};
    }

}

export {TrackJoiner}