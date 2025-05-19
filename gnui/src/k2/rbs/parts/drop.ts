import * as BABYLON from 'babylonjs';
import {Part, PartType, Direction} from '../../part/part';
import {RU} from '../rbsutils'
import {UT, Axis} from '../../utils'
import {CurveSegment} from '../segments/curvesegment'
import {Segment} from '../../animation/segment'

class RBSDrop extends Part {
    endPoints: BABYLON.Mesh [] = [];
    location: string;
    constructor(id: string, n : string, radius: number, location: string, diameter : number, width : number, scene : BABYLON.Scene) {
        super(id,n, PartType.RBS_DROP);
        this.dimension[0] = 180;
        this.dimension[1] = diameter; 
        this.dimension[2] = width;
        this.dimension[3] = radius;
        this.location = location;
        console.log("drop","id",id,"radius",radius,"location",this.location,"diameter",diameter,"width",width)
        this.mesh = BABYLON.MeshBuilder.CreateBox(id, {height: 0.2, width: 10, depth: width},scene)
        this.mesh.visibility = 0;
        this.mesh.rotation.x = UT.ToRad(180)

        let w2 : number = width/2.0;
        let xRot = location == "LEFT" ? 1.57 : 1.57;
        let yRot = location == "LEFT" ? 0 : 3.14;
        console.log(radius+w2,radius-w2,w2)
        let rad = radius - (w2*-1);
        let rod = RU.create_curved_rod(Axis.Y, rad, diameter,this.dimension[0],   scene);
        rod.rotation = new BABYLON.Vector3(xRot,yRot,0);
        rod.position.z = width/2;
        this.mesh.addChild(rod)

        rod = RU.create_curved_rod(Axis.Y, rad, diameter,this.dimension[0],   scene);
        rod.rotation = new BABYLON.Vector3(xRot,yRot,0);
        //rod.rotation = new BABYLON.Vector3(0,0,1.5707);
        rod.position.z = -width/2;
        this.mesh.addChild(rod)

        let angle = 0;
        let xdelta = 10;
        let ysh = location == "LEFT" ? 0.7 : -0.7;
        let xsh =  0;
        let ip = 0;
        let ry = 0;
   
        let rz = 0;
        while (angle <= (this.dimension[0])+10) {
            
            console.log('angle',angle,'ip',ip,'ysh',ysh);
            let spacer = RU.create_curved_rod(Axis.Z, 1.25/2, diameter, 180, scene)
            if (location == "LEFT") {

            
                rz = angle <= 90 ? angle  : ( angle);
                spacer.rotation.z = UT.ToRad(-rz)        
                spacer.rotation.y = UT.ToRad(-ry)    
                spacer.position.x = (Math.sin(UT.ToRad(angle))*radius)+xsh;  
                spacer.position.y= (Math.cos(UT.ToRad(angle))*radius)+ysh; 
                this.mesh.addChild(spacer);    
           
                ip++;    
            
                if (angle <= 90) {
                    xsh = (xsh + (ip*0.02));
                    ysh = ysh + (ip*0.01);   
                } else {
                    xsh = xsh + (ip*0.001);
                    ysh = ysh - (ip*0.018);   
                }
            } else {
                
                rz = angle <= 90 ? angle  : ( angle);
                let ad = 180;
                spacer.rotation.z = UT.ToRad(-rz)        
                spacer.rotation.y = UT.ToRad(-ry)    
                spacer.position.x = (Math.sin(UT.ToRad(angle+ad))*radius)+xsh;  
                spacer.position.y= (Math.cos(UT.ToRad(angle+ad))*radius)+ysh; 
                this.mesh.addChild(spacer);    
           
                ip++;    
            
                if (angle <= 90) {
                    xsh = (xsh + (ip*0.001));
                    ysh = ysh - (ip*0.01);   
                } else {
                    xsh = xsh - (ip*0.015);
                    ysh = ysh + (ip*0.015);   
                }
                
            }
            angle += xdelta*1;
            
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
        x = Math.sin(UT.ToRad(this.dimension[0])) * radius;
        z = Math.cos(UT.ToRad(this.dimension[0])) * radius;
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

export {RBSDrop}