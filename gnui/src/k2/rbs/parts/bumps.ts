import * as BABYLON from 'babylonjs';
import {Part, PartType} from '../../machine/part';
import {RU} from '../rbsutils'
import {UT, Axis} from '../../utils'
import {Segment} from '../../animation/segment'
import {BumpsSegment} from '../segments/bumpssegment'
 

class RBSBumps extends Part { 

  endPoints: BABYLON.Mesh [] = [];
  /**
   * 
   * @param n : name of the part
   * @param bumps : number of bumps 
   * @param length : total length
   * @param height : height of each bump
   * @param width : width of the track
   * @param scene 
   */
    constructor(id: string,n : string, bumps: number, length: number, diameter : number, 
      height: number,  width : number, scene : BABYLON.Scene){
        super(id,n, PartType.RBS_BUMPS);
        this.dimension[0] = bumps;
        this.dimension[1] = length;
        this.dimension[2] = height;
        this.dimension[3] = width;

        this.mesh = BABYLON.MeshBuilder.CreateBox(id, {height: 0.2, width: 10, depth: width},scene)
        this.mesh.visibility = 0;
        this.mesh.rotation.x = UT.ToRad(180);
        let rod = RU.create_bumped_rod(bumps, length, diameter, height, scene);
     //   rod.rotation = new BABYLON.Vector3(0,0,1.5707);
        rod.position.z = width/2;
        this.mesh.addChild(rod)

        rod = RU.create_bumped_rod(bumps, length, diameter, height, scene);
      //  rod.rotation = new BABYLON.Vector3(0,0,1.5707);
       rod.position.z = -width/2;
        this.mesh.addChild(rod)

        let x = -length/2+0.2;
        let xdelta = 1.9;
        while (x <= (length/2)) {
            let spacer = RU.create_curved_rod(Axis.X, 1.25/2, diameter, 180, scene)
            spacer.rotation.y = UT.ToRad(90)
            spacer.rotation.z = UT.ToRad(90)     
            spacer.position.x = x;  
            this.mesh.addChild(spacer);    
            x += xdelta;
        }


        // Create two segment end points
        let mesh = BABYLON.Mesh.CreateBox(this.name, width/2);
        mesh.position.x = -length/2;
        this.endPoints.push(mesh);
        mesh.isVisible = false;
        this.mesh.addChild(mesh);
        mesh = BABYLON.Mesh.CreateBox(this.name, width/2);
        mesh.position.x = length/2;
        this.endPoints.push(mesh);
        mesh.isVisible = false;
        this.mesh.addChild(mesh);
    }
    getSegment() : Segment{
      this.endPoints[0].computeWorldMatrix(true);
      this.endPoints[1].computeWorldMatrix(true);
      let c1 = this.endPoints[0].getBoundingInfo().boundingBox.centerWorld;
      let c2 = this.endPoints[1].getBoundingInfo().boundingBox.centerWorld;      
      console.log('... Bumps get segment',c1,c2)   ;
 
  
      return new BumpsSegment(this.endPoints[0].position,this.endPoints[1].position, this.position, 
          this.mesh.rotation, this.dimension[1],this.dimension[2])
  }
}
export {RBSBumps}