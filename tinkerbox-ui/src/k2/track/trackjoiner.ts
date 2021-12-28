 
import * as BABYLON from 'babylonjs';
import { Track } from "..";
import {Joint} from './joint';
import {KatoNTurnout} from './kato/katoNturnout';
import { KU } from './kato/katoutil';
import { UT} from '../utils';

class TrackJoiner {  
    id : string;
    track : Track;
    index : number;
    constructor(track : Track, index : number) {
        this.track = track;
        this.index = index;
    }

    joinWith(j: TrackJoiner) {
        console.log('Joining ', this.track.name, this.index,this.track.grade,'with', j.track.name,j.index, j.track.grade);
        if (this.track.isTurnout && j.track.isStraight) {
            return this.joinTurnoutStraight(j)
        } else if (this.track.isTurnout && !j.track.isStraight) {
                return this.joinTurnoutCurve(j)
        } else if (this.track.isStraight && j.track.isStraight) {
            return this.joinStraights(j);
        } else if (!this.track.isStraight && !j.track.isStraight) {
            return this.joinCurves(j);
        } else if (this.track.isStraight && !j.track.isStraight) {
            return this.joinStraightCurves(j);
        } else if (!this.track.isStraight && j.track.isStraight) {
            return this.joinCurveStraight(j);
        }
 
    }
    joinTurnoutCurve(j: TrackJoiner) {

        if (this.index = 2) {
        // Compute rotation
        let rvec = this.track.mesh.rotation;
        let turnout = this.track as KatoNTurnout;
        let ry =  turnout.degrees /1;
        let mult = -1;
        let div = 1;
        if (turnout.isLeft) {
            ry = 180 - ry;
            mult = 1;
            div = 1.6;
        }
        ry = UT.ToRad(rvec.y+ry)
        j.track.mesh.rotation = new BABYLON.Vector3(0, ry, rvec.z);

        // Do the position
        let thisJoint = <Joint>this.track.joints[2];
        let thatJoint = j.track.joints[j.index];
        thisJoint.mesh.computeWorldMatrix(true);
        thatJoint.mesh.computeWorldMatrix(true);
        console.log('thisCenter', thisJoint.mesh.getBoundingInfo().boundingBox.centerWorld);
        console.log('thatCenter', thatJoint.mesh.getBoundingInfo().boundingBox.centerWorld);

        let c1 = thisJoint.mesh.getBoundingInfo().boundingBox.centerWorld;
        //j.track.mesh.position = new BABYLON.Vector3(x, vec.y, z);
        

        let c2 = thatJoint.mesh.getBoundingInfo().boundingBox.centerWorld;
        let dx = c1.x - c2.x;
        let dz = c1.z - c2.z ;
        j.track.mesh.position.x += dx;
        j.track.mesh.position.z += dz;
      
        /*
        let dx = c1.x  ;
        let dz = c1.z  ;
        mult = turnout.isLeft ? 1 : -1;
      
        //mult = mult*dmult;
        j.track.mesh.position.x = dx + mult*(Math.sin(ry) * j.track.dimension[2]/2);
        j.track.mesh.position.z = dz + mult*(Math.cos(ry) * j.track.dimension[2]/2);
        j.track.mesh.position.y = this.track.mesh.position.y;
        */
    }
            //   // Compute position
            //   let joint = <Joint>this.track.joints[2];
            //   joint.mesh.computeWorldMatrix(true);
            //   let c1 = joint.mesh.getBoundingInfo().boundingBox.centerWorld;
            //   let dx = c1.x  ;
            //   let dz = c1.z  ;
            //   let mult = turnout.isLeft ? 1 : -1;
            //   j.track.mesh.position.x = dx ;//+ mult*(Math.sin(ry) * j.track.dimension[2]/2);
            //   j.track.mesh.position.z = dz; // + mult*(Math.cos(ry) * j.track.dimension[2]/2);
            //   j.track.mesh.position.y = this.track.mesh.position.y;
      
   }
   joinTurnoutStraight(j: TrackJoiner) {
 
   // Compute rotation
   let rvec = this.track.mesh.rotation;
   let turnout = this.track as KatoNTurnout;
   if (this.index == 2) {
    let ry =  turnout.degrees /1;
    if (turnout.isLeft) {
        ry = 180 - ry;
    }
    
    console.log("rotate ",ry,rvec.y)
    ry = UT.ToRad(ry)+rvec.y
    j.track.mesh.rotation = new BABYLON.Vector3(0, ry, rvec.z);

   // Compute position
   let joint = <Joint>this.track.joints[this.index];
   joint.mesh.computeWorldMatrix(true);
   let c1 = joint.mesh.getBoundingInfo().boundingBox.centerWorld;
   let dx = c1.x  ;
   let dz = c1.z  ;
   let mult = turnout.isLeft ? 1 : -1;
 
   //mult = mult*dmult;
   j.track.mesh.position.x = dx + mult*(Math.sin(ry) * j.track.dimension[2]/2);
   j.track.mesh.position.z = dz + mult*(Math.cos(ry) * j.track.dimension[2]/2);
   j.track.mesh.position.y = this.track.mesh.position.y;

 
   } else {

   }




}
    joinTurnoutStraight1(j: TrackJoiner) {
        // Compute rotation
       // Compute rotation
       let rvec = this.track.mesh.rotation;
       let turnout = this.track as KatoNTurnout;
       let ry =  turnout.degrees /1;
       if (turnout.isLeft) {
           ry = 180 - ry;
       }
       if (this.index !=2) {
        ry = 0;
        }
       ry = UT.ToRad(rvec.y+ry)
       j.track.mesh.rotation = new BABYLON.Vector3(0, ry, rvec.z);

       // Compute position
       let joint = <Joint>this.track.joints[this.index];
       joint.mesh.computeWorldMatrix(true);
       let c1 = joint.mesh.getBoundingInfo().boundingBox.centerWorld;
       let dx = c1.x  ;
       let dz = c1.z  ;
       let mult = turnout.isLeft ? 1 : -1;
       let dmult = this.index == 1 ? -1 : 1;
       //mult = mult*dmult;
       j.track.mesh.position.x = dx + mult*(Math.sin(ry) * j.track.dimension[2]/2);
       j.track.mesh.position.z = dz + mult*(Math.cos(ry) * j.track.dimension[2]/2);
       j.track.mesh.position.y = this.track.mesh.position.y;

     
 
    
   } 
   joinTurnoutStraight2(j: TrackJoiner) {
    // Compute rotation
    let rvec = this.track.mesh.rotation;
    let turnout = this.track as KatoNTurnout;
    let ry =  turnout.degrees /1;
    if (turnout.isLeft) {
        ry = 180 - ry;
    }
    if (this.index !=2) {
        ry = 0;
    }
    ry = UT.ToRad(rvec.y+ry)
    j.track.mesh.rotation = new BABYLON.Vector3(0, ry, rvec.z);

    // Compute position
    let joint = <Joint>this.track.joints[this.index];
    joint.mesh.computeWorldMatrix(true);
    let c1 = joint.mesh.getBoundingInfo().boundingBox.centerWorld;

    let dx = c1.x  ;
    let dz = c1.z  ;
    let mult = turnout.isLeft ? 1 : -1;
    let dmult = this.index == 1 ? -1 : 1;
    console.log("bounds "+c1.x,c1.y,c1.z,mult,dmult,ry)
    j.track.mesh.position.x = dx + mult*(Math.sin(ry) * j.track.dimension[2]/2);
    j.track.mesh.position.z = dz + (mult*(Math.cos(ry) * -dmult*j.track.dimension[2]/2));
    j.track.mesh.position.y = this.track.mesh.position.y;

 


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
        //console.log(dl,dx,dz)
        j.track.mesh.position.x += dx;
        j.track.mesh.position.z += dz;
        j.track.mesh.position.y += this.track.mesh.position.y
        this.applyGrades(j);
    }
    applyGrades(j : TrackJoiner) {
        // ny is the amount to raise y so that both ends are over 0
        // ny is always positive
        let ny = this.applyGradeAndComputeY(j.track, j.index)
        // dy is the height we pick up from the track we are connecting too
        let dy = this.computeYFromGrade(this.track, this.index);
        let py = this.track.mesh.position.y;
        if (this.track.isStraight  && j.track.isStraight) {
            py = py;
        } else if (this.track.isStraight  && !j.track.isStraight) {
            py = py;
        } else if (!this.track.isStraight  && j.track.isStraight) {
            py = 0;
        } else if (!this.track.isStraight  && !j.track.isStraight) {
            py = 0;
        }
        dy = dy < 0 ? dy*-1 : dy;
        if (this.track.grade == 0 && j.track.grade == 0) {
            j.track.mesh.position.y = this.track.mesh.position.y;
        } else {
            j.track.mesh.position.y =  dy+ny+py;
        }
        console.log('ny grade of that:',ny,' dy grade of this',dy, "py pos of this",py,'final y',j.track.mesh.position.y); 
        
 

    }

    applyGradeAndComputeY(t : Track, tid : number) : number {
        let dy : number = 0;
        console.log('apply grade to ',t.name, ' grade ',t.grade, "index ",tid)
        if (t.grade != 0) {
            let rad = (90 * (t.grade/100))*Math.PI/180;
            rad = tid == 0 ? rad : rad *-1;
            t.mesh.rotation.x = rad;
            console.log('grade ',t.name,rad);
            if (t.isStraight) {
                dy = -1*(Math.sin(rad)*(t.dimension[2]/2));
            } else {
                let index = t.grade > 0 ? 0 : 1;
                let joint = <Joint>t.joints[index];
                joint.mesh.computeWorldMatrix(true);
                let c1 = joint.mesh.getBoundingInfo().boundingBox.centerWorld;
                dy = t.grade < 0 ? c1.y : -c1.y;
                console.log('cy.y', c1.y)
            }
        } 
        if ( tid == 1 || t.grade < 0) {
            dy = dy * -1;
        }
        return dy;
    }
    computeYFromGrade(t : Track, tid : number) : number {
        let y = 0;
        if (t.grade != 0) {
            let grad = (90 * (t.grade/100))*Math.PI/180;
            //console.log('compute Y for',t.name,t.grade);
            if (t.isStraight) {
                y = -1*Math.sin(grad)*(t.dimension[2]/2);
            } else {

                let index =tid;
                let joint = <Joint>t.joints[index];
                joint.mesh.computeWorldMatrix(true);
                let c1 = joint.mesh.getBoundingInfo().boundingBox.centerWorld;
                //console.log("c1",c1)
                y = c1.y/1;                
            }
        }
        if (t.grade < 0 ) {
            y = y * -1;
        }
        return y;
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
        //console.log('to rotation y', this.track.mesh.rotation.y)
        j.track.mesh.rotation.y += mult * (mult*this.track.mesh.rotation.y+(Math.PI/180)*this.track.dimension[1]/2 
            + 1*(Math.PI/180)*j.track.dimension[1]/2);
        //console.log('this.track.dimension[1]/2',this.track.dimension[1]/2,(Math.PI/180)*this.track.dimension[1]/2)
        //console.log('j.track.dimension[1]/2',j.track.dimension[1]/2,(Math.PI/180)*j.track.dimension[1]/2)
        //console.log('from rotation y', j.track.mesh.rotation.y)
        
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

        this.applyGrades(j);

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

        j.track.mesh.rotation = new BABYLON.Vector3(0, y, vec.z);
        //console.log('vec.y', vec.y,'y', y,'Math.PI/180*this.track.dimension[1]/2',Math.PI/180*this.track.dimension[1]/2);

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
        let dx = c1.x  + -1*c2.x;
        let dz = c1.z + -1*c2.z;
        if (dx < -80) {
            dx = c1.x
        }
        //console.log('dx',dx,'dz',dz)
        j.track.mesh.position.x = dx;
        j.track.mesh.position.z = dz;   
        //j.track.mesh.position.y += this.track.mesh.position.y       
        this.applyGrades(j);

        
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
        j.track.mesh.rotation = new BABYLON.Vector3(0, y, vec.z);
        //console.log(m2*vec.y,m1*Math.PI/180*j.track.dimension[1]/2, 'vec.y', vec.y,'y', y)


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

        this.applyGrades(j);

  
    }


}

export {TrackJoiner}