import * as BABYLON from 'babylonjs';
import {Part, PartType} from '../basic/part';
import {RU, Axis} from './rbsutils'
import {UT} from '../utils'
class RBSStraight extends Part {

    constructor(n : string, len : number, diameter : number, width : number, scene : BABYLON.Scene) {
        super(n, PartType.RBS_STRAIGHT);
        this.dimension[0] = len;
        this.dimension[1] = diameter;
        this.dimension[2] = width;

        this.mesh = BABYLON.MeshBuilder.CreateBox(n, {height: 0.2, width: len, depth: width},scene)
        this.mesh.visibility = 0;
        this.mesh.rotation.x = UT.ToRad(180)
        let rod = RU.create_rod(len, diameter,  scene);
        rod.rotation = new BABYLON.Vector3(0,0,1.5707);
        rod.position.z = width/2;
        this.mesh.addChild(rod)

        rod = RU.create_rod(len, diameter,  scene);
        rod.rotation = new BABYLON.Vector3(0,0,1.5707);
        rod.position.z = -width/2;
        this.mesh.addChild(rod)

        let x = -len/2+0.2;
        let xdelta = 1.9;
        while (x <= (len/2)) {
            let spacer = RU.create_curved_rod(Axis.XY, 1.25/2, diameter, 180, scene)
            spacer.rotation.y = UT.ToRad(90)
            spacer.rotation.z = UT.ToRad(90)     
            spacer.position.x = x;  
            this.mesh.addChild(spacer);    
            x += xdelta;
        }


        this.mesh.metadata = this;
       
    }

  
}

export {RBSStraight}