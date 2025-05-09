import * as BABYLON from 'babylonjs';
import {Part, PartType} from '../../part/part';
import {RU} from '../rbsutils'
import {UT, Axis} from '../../utils'
import {CurveSegment} from '../segments/curvesegment'
import {Segment} from '../../animation/segment'

class RBSCurve extends Part {
    endPoints: BABYLON.Mesh [] = [];
    constructor(id: string, n : string, radius: number, degrees: number, diameter : number, width : number, scene : BABYLON.Scene) {
        super(id,n, PartType.RBS_CURVE);
        this.dimension[0] = degrees;
        this.dimension[1] = diameter; 
        this.dimension[2] = width;
        this.dimension[3] = radius;
        console.log("curve","id",id,"radius",radius,"degrees",degrees,"diameter",diameter,"width",width)
        this.mesh = BABYLON.MeshBuilder.CreateBox(id, {height: 0.2, width: 10, depth: width},scene)
        this.mesh.visibility = 0;
        this.mesh.rotation.x = UT.ToRad(180)

        let w2 : number = width/2.0;
        console.log(radius+w2,radius-w2,w2)
        let rad = radius - (w2*-1);
        let rod = RU.create_curved_rod(Axis.Y, rad, diameter, degrees,   scene);
        //rod.rotation = new BABYLON.Vector3(0,0,1.5707);
        //rod.position.z = width/2;
        this.mesh.addChild(rod)

        rod = RU.create_curved_rod(Axis.Y, radius-w2, diameter, degrees,   scene);
        //rod.rotation = new BABYLON.Vector3(0,0,1.5707);
        //rod.position.z = -width/2;
        this.mesh.addChild(rod)

        let angle = 0;
        let xdelta = 10;
        while (angle <= (degrees)) {
            let spacer = RU.create_curved_rod(Axis.Z, 1.25/2, diameter, 180, scene)
            let ry = angle <= 90 ? angle  : -1*(180 - angle);
            spacer.rotation.y = UT.ToRad(ry)        
            spacer.position.x = Math.sin(UT.ToRad(angle))*radius;  
            spacer.position.z= Math.cos(UT.ToRad(angle))*radius; 
            this.mesh.addChild(spacer);    
            angle += xdelta;             
        }
        this.mesh.metadata = this;
  
        // Create two segment end points
        let x = 0;
        let z = 0;

        let mesh = BABYLON.Mesh.CreateBox(this.name, 2.5);
        x = Math.sin(UT.ToRad(0)) * radius;
        z = Math.cos(UT.ToRad(0)) * radius;
        mesh.position.x = x;
        mesh.position.z = z;
        this.endPoints.push(mesh);
        mesh.isVisible = false;
        this.mesh.addChild(mesh);

        mesh = BABYLON.Mesh.CreateBox(this.name, 2.5);
        x = Math.sin(UT.ToRad(degrees)) * radius;
        z = Math.cos(UT.ToRad(degrees)) * radius;
        mesh.position.x = x;
        mesh.position.z = z;
        this.endPoints.push(mesh);
        mesh.isVisible = false;
        this.mesh.addChild(mesh);
    }
    getSegment() : Segment{
        this.endPoints[0].computeWorldMatrix(true);
        this.endPoints[1].computeWorldMatrix(true);
        let c1 = this.endPoints[0].getBoundingInfo().boundingBox.centerWorld;
        let c2 = this.endPoints[1].getBoundingInfo().boundingBox.centerWorld;      
        console.log('get curve segment',c1,c2,this.dimension[3],this.dimension[0])   
        console.log("curve rotation",this.rotation)
        return new CurveSegment(c2,c1, this.position, this.dimension[3], this.dimension[0], this.rotation)
    }

  
}

export {RBSCurve}