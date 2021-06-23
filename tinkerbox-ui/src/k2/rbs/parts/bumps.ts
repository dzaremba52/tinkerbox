import * as BABYLON from 'babylonjs';
import {Part, PartType} from '../../basic/part';
import {RU, Axis} from '../rbsutils'
import {UT} from '../../utils'
import {RBSPart} from './rbspart'
import {Segment} from '../segments/segment'
class RBSBumps extends RBSPart {
  /**
   * 
   * @param n : name of the part
   * @param bumps : number of bumps 
   * @param length : total length
   * @param height : height of each bump
   * @param radius : radius of curve leading to bump
   * @param width : width of the track
   * @param scene 
   */
    constructor(n : string, bumps: number, length: number, diameter : number, height: number, radius : number, width : number, scene : BABYLON.Scene){
        super(n, PartType.RBS_BUMPS);
        this.dimension[0] = bumps;
        this.dimension[1] = length;
        this.dimension[2] = height;
        this.dimension[3] = radius;
        this.dimension[4] = width;

        this.mesh = BABYLON.MeshBuilder.CreateBox(n, {height: 0.2, width: 10, depth: width},scene)
        this.mesh.visibility = 0;
        this.mesh.rotation.x = UT.ToRad(180);
        let rod = RU.create_bumped_rod(bumps, length, diameter, height, width, radius,   scene);
     //   rod.rotation = new BABYLON.Vector3(0,0,1.5707);
        rod.position.z = width/2;
        this.mesh.addChild(rod)

        rod = RU.create_bumped_rod(bumps, length, diameter, height, width, radius,   scene);
      //  rod.rotation = new BABYLON.Vector3(0,0,1.5707);
       rod.position.z = -width/2;
        this.mesh.addChild(rod)


    }
}
export {RBSBumps}