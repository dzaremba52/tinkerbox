 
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
        // Do the rotation first
        let vec : BABYLON.Vector3 = this.track.mesh.rotation;
        let y= vec.y + (Math.PI/180*j.track.dimension[1]/2);
        j.track.mesh.rotation = new BABYLON.Vector3(vec.x, y, vec.z);
        console.log(Math.PI/180*j.track.dimension[1]/2, 'vec.y', vec.y,'y', y)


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
        let dx = c1.x + -1*c2.x;
        let dz = c1.z + -1*c2.z;
        j.track.mesh.position.x = dx;
        j.track.mesh.position.z = dz;
  
    }
    static getNameAndIndex(token : string) {
        let s = token.split('.');
        let name = s[0];
        let index = parseInt(s[1]);
        return {'name' : name, 'index' : index};
    }

    joinStraightCurvesold(j: TrackJoiner) {
        let mult = 1;
        if (this.index == 1 && j.index == 0) {
            mult = 1;
        } else if (this.index == 0 && j.index == 1) {
            mult = -1;        
        }
        // Do the rotation first
        let vec : BABYLON.Vector3 = this.track.mesh.rotation;
        let y= vec.y + (Math.PI/180*j.track.dimension[1]/2);
        j.track.mesh.rotation = new BABYLON.Vector3(vec.x, y, vec.z);
        console.log(Math.PI/180*j.track.dimension[1]/2, 'vec.y', vec.y,'y', y)

        
        // Do the position
        let ca = y;
        let sa = vec.y;
        let rad = j.track.dimension[0];
        let l2 = this.track.dimension[2]/2;
        vec  = this.track.mesh.position;

        //let x = -1*(-vec.x + j.track.dimension[0]);
        //let z = -vec.z - (this.track.dimension[2]/2*Math.cos(a));
        //let x = -1*(j.track.dimension[0]+Math.sin(a)*this.track.dimension[2]/2);
        //let z = -vec.z +-1* Math.cos(a)*this.track.dimension[2]/2
        let sap = (Math.PI/2)-sa;
        let lx = -1*(rad*Math.cos(sa));
        
        let rx = -1*(Math.sin(sap)*l2);
        //let x = -1*(rad*Math.cos(ca))+-1*(Math.sin(sa)*l2);
        let x = lx + rx;
        let dz = -1*Math.sin(sap)*l2;
        let cz = rad*Math.sin((Math.PI/2)-ca);
        //let z = 1*(Math.sin(ca)*rad)+1*(Math.sin(sa)*l2);
        let z = 1*(  dz);
        z = -0.0097
        x += 1;
        console.log('lx',lx,'rx',rx)
        console.log('dz',dz,'cz',cz)
        console.log('ca',ca,Math.cos(ca),Math.sin(ca));
        console.log('sa',sa,Math.cos(sa),Math.sin(sa));
        console.log('rad', rad, 'l2', l2)
        console.log('x',x,'z',z);
        //x = -rad;
        //z = 0;
        //j.track.mesh.position = new BABYLON.Vector3(x, vec.y, z);
    
    }
}

export {TrackJoiner}