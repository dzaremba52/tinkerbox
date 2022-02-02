import * as BABYLON from 'babylonjs';
import {Part, PartType} from '../../basic/part';
import {RU, Axis} from '../rbsutils'
import {UT} from '../../utils'
import {RBSPart} from './rbspart'

class RBSLoop extends RBSPart {

    constructor(id: string, n : string, radius: number, degrees: number, diameter : number, width : number, scene : BABYLON.Scene) {
        super(id, n, PartType.RBS_LOOP);
        this.dimension[0] = degrees;
        this.dimension[1] = diameter;
        this.dimension[2] = width;
        this.dimension[3] = radius;

        this.mesh = BABYLON.MeshBuilder.CreateBox(id, {height: 0.2, width: 10, depth: width},scene)
        this.mesh.visibility = 0;
        this.mesh.rotation.x = UT.ToRad(180)
   
        let rod = RU.create_curved_rod(Axis.XY, radius, diameter, degrees,   scene);
        rod.rotation = new BABYLON.Vector3(0,0,1.5707);
        rod.position.z = width/2;
        this.mesh.addChild(rod)

        rod = RU.create_curved_rod(Axis.XY, radius, diameter, degrees,   scene);
        rod.rotation = new BABYLON.Vector3(0,0,1.5707);
        rod.position.z = -width/2;
        this.mesh.addChild(rod)

        let angle = 0;
        let xdelta = 10;
        while (angle <= (degrees)) {
            let spacer = RU.create_curved_rod(Axis.YZ, 1.25/2, diameter, 180, scene)
            let rz = angle <= 90 ? 90 - angle : -1*(angle - 90);
            spacer.rotation.z = UT.ToRad(rz)        
            spacer.position.x = Math.cos(UT.ToRad(180-angle))*radius;  
            spacer.position.y = Math.sin(UT.ToRad(180-angle))*radius; 
            this.mesh.addChild(spacer);    
            angle += xdelta;             
        }
        this.mesh.metadata = this;
       
    }

  
}

export {RBSLoop}