import * as BABYLON from 'babylonjs';
import {Part, PartType} from '../../machine/part';
import {RU} from '../rbsutils'
import {UT, Axis} from '../../utils'

class RBSRectangleFrame extends Part {

 
    depth : number = 0.5;

    constructor(id: string, n : string, width : number, height : number,  scene : BABYLON.Scene) {
        super(id, n, PartType.RBS_FRAME_RECTANGLE);
        this.dimension[0] = width;
        this.dimension[1] = height;
      
        this.mesh = BABYLON.MeshBuilder.CreateBox(id, {height: height, width: width, depth: this.depth},scene);
        this.mesh.visibility = 0;

        var rod = RU.create_square_rod(id+"TOP",width,this.depth,scene);
        rod.rotation = new BABYLON.Vector3(0,0,1.5707);
        rod.position.y = height/2;
        this.mesh.addChild(rod);

        rod = RU.create_square_rod(id+"BOTTOM",width,this.depth,scene);
        rod.rotation = new BABYLON.Vector3(0,0,1.5707);
        rod.position.y = -height/2;
        this.mesh.addChild(rod);

        rod =  RU.create_square_rod(id+"LEFT",height,this.depth,scene);
        rod.position.x = (width/2) - (this.depth/2);
        this.mesh.addChild(rod);

        rod =  RU.create_square_rod(id+"RIGHT",height,this.depth,scene);
        rod.position.x = (-width/2) + (this.depth/2);
        this.mesh.addChild(rod);

        rod =  RU.create_square_rod(id+"SRIGHT",2.25,this.depth,scene);
        rod.position.x = 5;
        rod.position.y = -(height/2 + 1.25);
        this.mesh.addChild(rod);

        rod =  RU.create_square_rod(id+"SLEFT",2.25,this.depth,scene);
        rod.position.x = -5;
        rod.position.y = -(height/2 + 1.25);
        this.mesh.addChild(rod);

        rod = RU.create_square_rod(id+"BOTTOML",9,this.depth,scene);
        rod.rotation = new BABYLON.Vector3(1.5707,0,0);
        rod.position.x = 5;
        rod.position.y = -(height/2+2.5)
        this.mesh.addChild(rod);

        rod = RU.create_square_rod(id+"BOTTOMR",9,this.depth,scene);
        rod.rotation = new BABYLON.Vector3(1.5707,0,0);
        rod.position.x = -5;
        rod.position.y = -(height/2+2.5)
        this.mesh.addChild(rod);

        }
    
  
}

export {RBSRectangleFrame}