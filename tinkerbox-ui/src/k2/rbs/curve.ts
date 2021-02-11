import * as BABYLON from 'babylonjs';
import {Part, PartType} from '../basic/part';
import {RU} from './rbsutils'
import {UT} from '../utils'
class RBSCurve extends Part {

    constructor(n : string, radius: number, degrees: number, diameter : number, width : number, scene : BABYLON.Scene) {
        super(n, PartType.RBS_CURVE);
        this.dimension[0] = degrees;
        this.dimension[1] = diameter;
        this.dimension[2] = width;
        this.dimension[3] = radius;

        this.mesh = BABYLON.MeshBuilder.CreateBox(n, {height: 0.2, width: 10, depth: width},scene)
        this.mesh.visibility = 0;
        this.mesh.rotation.x = UT.ToRad(180)

        let rod = RU.create_curved_rod(radius, diameter, degrees,   scene);
        rod.rotation = new BABYLON.Vector3(0,0,1.5707);
        rod.position.z = width/2;
        this.mesh.addChild(rod)

        rod = RU.create_curved_rod(radius, diameter, degrees,   scene);
        rod.rotation = new BABYLON.Vector3(0,0,1.5707);
        rod.position.z = -width/2;
        this.mesh.addChild(rod)

        let x = -degrees/2+0.2;
        let xdelta = 1.9;
        while (x <= (degrees/2)) {
            // let spacer = RU.create_curved_rod(1.25/2, diameter, 180, scene)
            // spacer.rotation.y = UT.ToRad(90)
            // spacer.rotation.z = UT.ToRad(90)     
            // spacer.position.x = x;  
            // this.mesh.addChild(spacer);    
            x += xdelta;
        }


        this.mesh.metadata = this;
       
    }

  
}

export {RBSCurve}