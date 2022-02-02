import * as BABYLON from 'babylonjs';
import {Part, PartType} from '../../basic/part';
import {RU, Axis} from '../rbsutils'
import {UT} from '../../utils'
import {RBSPart} from './rbspart'
import {SpiralSegment} from '../segments/spiralsegment'
import {Segment} from '../segments/segment'

class RBSSpiral extends RBSPart {
    endPoints: BABYLON.Mesh [] = [];
    constructor(id: string, n : string, radius: number, degrees: number, diameter : number, width : number, dy: number, dr : number, scene : BABYLON.Scene) {
        super(id,n, PartType.RBS_SPIRAL);
        this.dimension[0] = degrees;
        this.dimension[1] = diameter;
        this.dimension[2] = width;
        this.dimension[3] = radius;
        this.dimension[4] = dy;
        this.dimension[5] = dr;   
        console.log('spiral dy',dy,"dr",dr,"radius",radius, "degrees", degrees)
        this.mesh = BABYLON.MeshBuilder.CreateBox(id, {height: 0.2, width: 10, depth: width},scene)
        this.mesh.visibility = 0;
        this.mesh.rotation.x = UT.ToRad(180)

        let w2 = width/2;
        let endPoint = new BABYLON.Vector3;
        let rod = RU.create_spiral_rod(Axis.XZ, radius+w2, diameter, degrees,  dy, dr, scene, endPoint);
        //rod.rotation = new BABYLON.Vector3(1.5707,0,0);
        //rod.position.z = width/2;
        this.mesh.addChild(rod)

        rod = RU.create_spiral_rod(Axis.XZ, radius-w2, diameter, degrees,dy, dr ,  scene, endPoint);
        //rod.rotation = new BABYLON.Vector3(1.5707,0,0);
        //rod.position.z = -width/2;
        this.mesh.addChild(rod);

        console.log('Spiral endPoint',endPoint);

    //     let angle = 0;
    //     let xdelta = 10;
    //     while (angle <= (degrees)) {
    //         let spacer = RU.create_curved_rod(Axis.XY, 1.25/2, diameter, 180, scene)
    //         let rz = angle <= 90 ? 90 - angle : -1*(angle - 90);
    //         spacer.rotation.z = UT.ToRad(rz)        
    //         spacer.position.x = Math.cos(UT.ToRad(180-angle))*radius;  
    //         spacer.position.z= Math.sin(UT.ToRad(180-angle))*radius; 
    //         this.mesh.addChild(spacer);    
    //         angle += xdelta;             
    //     }
    //     this.mesh.metadata = this;
       
    // 

           // Create two segment end points
           let x = 0;
           let z = 0;
           let y= 0;
           let mesh = BABYLON.Mesh.CreateBox(this.name, 1.5);
           z = Math.sin(UT.ToRad(0)) * radius;
           x = Math.cos(UT.ToRad(0)) * radius;
           mesh.position.x = x;
           mesh.position.z = z;
           mesh.position.y = y;
           console.log('end point',x,y,z)
           this.endPoints.push(mesh);
           //mesh.isVisible = false;
           this.mesh.addChild(mesh);
   
           mesh = BABYLON.Mesh.CreateBox(this.name, 0.5);
           x = Math.sin(UT.ToRad(degrees)) * radius;
           z = Math.cos(UT.ToRad(degrees)) * radius;
           mesh.position = endPoint;
   
           this.endPoints.push(mesh);
           //mesh.isVisible = false;
           this.mesh.addChild(mesh);
    
}
getSegment() : Segment{
    this.endPoints[0].computeWorldMatrix(true);
    this.endPoints[1].computeWorldMatrix(true);
    let c1 = this.endPoints[0].getBoundingInfo().boundingBox.centerWorld;
    let c2 = this.endPoints[1].getBoundingInfo().boundingBox.centerWorld;      
    console.log('... Spiral get segment',c1,c2)   ;
    // return new SpiralSegment(this.endPoints[0].position,c2, this.endPoints[1].position, 
    //     this.mesh.rotation, this.dimension[3], this.dimension[0],this.dimension[4],
    //     this.dimension[5])

    return new SpiralSegment(this.endPoints[0].position,this.endPoints[1].position, this.position, 
        this.mesh.rotation, this.dimension[3], this.dimension[0],this.dimension[4],
        this.dimension[5])
}
  
}

export {RBSSpiral}