import * as BABYLON from 'babylonjs';
import {Part, PartType} from '../../machine/part';
import {RU} from '../rbsutils'
import {UT, Axis} from '../../utils'

class RBSTwoLevelStarter extends Part {

 
    depth : number = 0.5;

    constructor(id: string, n : string, frontLen : number, backLen: number,  scene : BABYLON.Scene) {
        super(id, n, PartType.RBS_TWO_LEVEL_STARTER);
        this.dimension[0] = frontLen;
        this.dimension[1] = backLen;
      
        this.mesh = BABYLON.MeshBuilder.CreateBox(id, {height: frontLen, width: backLen, depth: this.depth},scene);
        this.mesh.visibility = 0;

        var rod = RU.create_rod(frontLen,1/8,scene);
        this.mesh.addChild(rod);
        rod.rotation = new BABYLON.Vector3(0,0,1.5707);
        rod.position.z = 5/8;

        rod = RU.create_rod(frontLen,1/8,scene);
        this.mesh.addChild(rod);
        rod.rotation = new BABYLON.Vector3(0,0,1.5707);
        rod.position.z = -5/8;

        let x = -frontLen/2+0.2;
        let xdelta = 2.9;
        while (x <= (frontLen/2)) {
            let spacer = RU.create_curved_rod(Axis.Z, 1.25/2, 1/8, 180, scene)
            //spacer.rotation.x = UT.ToRad(90)
            spacer.rotation.z = UT.ToRad(180)     
            spacer.position.x = x;  
            this.mesh.addChild(spacer);    
            x += xdelta;
        }

        // Top
        var rod = RU.create_rod(backLen,1/8,scene);
        this.mesh.addChild(rod);
        rod.rotation = new BABYLON.Vector3(0,0,1.5707);
        rod.position.z = 5/8;
        rod.position.y = 2;
        rod.position.x = -((frontLen/2-2)-(backLen/2))

        rod = RU.create_rod(backLen,1/8,scene);
        this.mesh.addChild(rod);
        rod.rotation = new BABYLON.Vector3(0,0,1.5707);
        rod.position.z = -5/8;
        rod.position.y = 2;
        rod.position.x = -((frontLen/2-2)-(backLen/2))

        x = -backLen/2+0.2;
        xdelta = 2.9;
        while (x <= (backLen/2)) {
            let spacer = RU.create_curved_rod(Axis.Z, 1.25/2, 1/8, 180, scene)
            //spacer.rotation.x = UT.ToRad(90)
            spacer.rotation.z = UT.ToRad(180)     
            spacer.position.x = x -((frontLen/2-2)-(backLen/2)) ;  
            spacer.position.y = 2;
            this.mesh.addChild(spacer);    
            x += xdelta;
        }


        }
    
  
}

export {RBSTwoLevelStarter}