import {Part, PartType} from '../../part/part';
import {Motor} from '../engine/motor'
import {UT} from '../../utils'
import { Connection } from '../../part/connection';
import * as BABYLON from 'babylonjs';
import { SolidParticle } from 'babylonjs';
class WoodCrank extends Motor {

    angle :number = 0;
  
    /**
     * 
     * @param id 
     * @param n - name
     * @param radius - of the crank
     * @param length - of each crank
     * @param scene 
     */
    constructor(id: string, n: string, radius: number, length:number, axis:string, scene: BABYLON.Scene) {
        super(id,n, PartType.AUTO_WOOD_AXEL);
 
 
        this.axis=axis;
    let color = new BABYLON.Color3(251/256,227/256,191/256);
    

    this.mesh = BABYLON.MeshBuilder.CreateCylinder(n, {height: length, diameterTop: radius, diameterBottom:radius},scene);

   
    this.color = color;
    const material = new BABYLON.StandardMaterial('Text', scene);
    material.backFaceCulling = true;
    material.specularColor = color;
    material.ambientColor = color;
    material.diffuseColor = color;
    this.mesh.material = material;
    //scene.addMesh(this.mesh);
    this.mesh.metadata = this;

    let mlen = 5;
    let mesh =  BABYLON.MeshBuilder.CreateCylinder(n, {height: mlen, diameterTop: radius, diameterBottom:radius},scene);
    mesh.material = material;
    mesh.rotation = new BABYLON.Vector3(0,0,UT.R90);
    mesh.position = new BABYLON.Vector3(-mlen/2,(length/2)-(radius/2),0)
    this.mesh.addChild(mesh);

    mesh =  BABYLON.MeshBuilder.CreateCylinder(n, {height: mlen, diameterTop: radius, diameterBottom:radius},scene);
    mesh.material = material;
    mesh.position = new BABYLON.Vector3(-mlen+(radius/2),(length/2)-(radius/2)+(mlen/2),0)
    this.mesh.addChild(mesh);
    }

    step() {
        let delta = this.speed;
        
        let rot : BABYLON.Vector3 = this.rotation.clone();
        if (this.axis == "X"){
            rot.x =  UT.ToRad(this.rangle);
        } else if (this.axis == "Y") {
            rot.y = UT.ToRad(this.rangle);
        } else if (this.axis == "Z") {
            rot.z = UT.ToRad(this.rangle);
        }
       

       // console.log(this.axis,rot)
       // console.log(this.axis,rot)
      // this.setRotation(rot); 
       if (this.clockwise)
        this.mesh.addRotation(0,UT.ToRad(delta),0)
       else
        this.mesh.addRotation(0,UT.ToRad(-delta),0)
        //this.mesh.rotate(BABYLON.Axis.X, 1.57, BABYLON.Space.LOCAL);
        //this.mesh.rotate(BABYLON.Axis.Z, UT.ToRad(this.rangle), BABYLON.Space.LOCAL);    
        //this.mesh.rotation = new BABYLON.Vector3(0,UT.ToRad(this.angle),0);
        if (this.clockwise) {
            this.rangle += delta;
            if (this.rangle > 360) this.rangle = 0;
        } else {
            this.rangle -= delta;
            if (this.rangle < -360) this.rangle = 0;
        }
        //console.log('crank',this.speed)
        this.stepChildren(this.speed, this.clockwise)
        
    }
}

export {WoodCrank}