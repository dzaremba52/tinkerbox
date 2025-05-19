import * as BABYLON from 'babylonjs';
import {UT,Axis} from '../utils'

/**
 * Green River Software
 * don
 * 2/9/21
 */
class RU {

    static color = new BABYLON.Color3(0.75,0.75,0.75);

    static create_bushing(len: number, diameter: number,  scene: BABYLON.Scene) {

        var path = [
            new BABYLON.Vector3(len/2, 0, 0.0),
            new BABYLON.Vector3(-len/2, 0, 0.0)
          ];
        var mesh = BABYLON.MeshBuilder.CreateTube("t1", {path: path, radius: diameter/2, 
                sideOrientation: BABYLON.Mesh.DOUBLESIDE, updatable: true}, scene);
        let color = new BABYLON.Color3(0.70,0.45,0.26);        
        const material = new BABYLON.StandardMaterial('Text', scene);
        material.backFaceCulling = false;
        material.specularColor = color;
        material.ambientColor = color;
        material.diffuseColor = color;
        mesh.material = material;
           
        return mesh;
    }

    static create_square_rod(id: string, len: number, diameter: number, scene: BABYLON.Scene) {
        let color = new BABYLON.Color3(0.75,0.75,0.75);
        var mesh = BABYLON.MeshBuilder.CreateBox(id, {height: len, width: diameter, depth: diameter});
  
    const material = new BABYLON.StandardMaterial('Text', scene);
    material.backFaceCulling = false;
    material.specularColor = color;
    material.ambientColor = color;
    material.diffuseColor = color;
    mesh.material = material;
    return mesh;
  
    }

    static create_bent_rod(len1 : number, len2:number, degree:number, radius:number, diameter:number, scene: BABYLON.Scene) {
        let mesh = BABYLON.MeshBuilder.CreateBox("gate", {height: 1, width: 1, depth: 1},scene)
        mesh.visibility = 0;

        let m1 = RU.create_rod(len1, diameter, scene);
        m1.rotation.z = 1.57;
        m1.position.x = -len1/2;
        m1.position.z = radius;
        mesh.addChild(m1);
        let c = RU.create_curved_rod(Axis.Y, radius, diameter, 180, scene);
        mesh.addChild(c);
        let m2 = RU.create_rod(len2, diameter, scene);
        m2.position.z = -radius;
        m2.position.x = -len2/2;
        m2.rotation.z = 1.57;
        mesh.addChild(m2);
        return mesh;
       
    }
    static create_rod( len : number, diameter : number, scene : BABYLON.Scene) {
        let mesh = BABYLON.MeshBuilder.CreateCylinder('r', {height : len, diameter : diameter}, scene);
        
 
        const material = new BABYLON.StandardMaterial('Text', scene);
        material.backFaceCulling = false;
        material.specularColor = RU.color;
        material.ambientColor = RU.color;
        material.diffuseColor = RU.color;
        mesh.material = material;
 
        return mesh;
    }
    static create_bumped_rod( bumps : number, len : number, diameter : number, 
        height: number, scene : BABYLON.Scene) {
        const material = new BABYLON.StandardMaterial('Text', scene);
        material.backFaceCulling = false;
        material.specularColor = RU.color;
        material.ambientColor = RU.color;
        material.diffuseColor = RU.color;
        const pointsPerBump = 20;
        var path = [];

        var xoff = -(len/2);
        var bl = len /(bumps);
        var dx = bl / pointsPerBump;
        var angle = 0;
        const da = 10;
        var xstart = 0;
        for (var i = 0; i < bumps;i++) {
           //xoff = 0;
            //angle = 0;
            while ((xoff-xstart)  < bl && (xoff < (len/2))) {
                let x,y,z = 0
                x = xoff;
                y = Math.cos(UT.ToRad(angle))* height;
                path.push(new BABYLON.Vector3(x, y, z))
                xoff += dx;
                angle += da;
            }
            xstart+=bl;
        }   
        var tube = BABYLON.MeshBuilder.CreateTube("tube", {path: path, radius: diameter/2, 
            sideOrientation: BABYLON.Mesh.DOUBLESIDE, updatable: false, cap: BABYLON.Mesh.CAP_ALL}, scene);
            tube.material = material;
     
    return tube;
    
    }
    static create_spiral_rod( axis : Axis, radius: number, diameter : number, 
        degrees : number, dy : number, dr : number,scene : BABYLON.Scene, endPoint : BABYLON.Vector3) {
  
        const material = new BABYLON.StandardMaterial('Text', scene);
        material.backFaceCulling = false;
        material.specularColor = RU.color;
        material.ambientColor = RU.color;
        material.diffuseColor = RU.color;
 
        let angle = 0;
        let adelta = 1;
        var path = [];
        let down = 0;
        let rin = 0;
        let x,y,z = 0
        console.log('spiral rod dy',dy,"dr",dr,"radius",radius,"degrees",degrees);
        while (angle < degrees) {
            x = 0;
            y = 0;
            z = 0;
            if (axis == Axis.X) {
                x = Math.sin(UT.ToRad(angle)) * radius;
                y = Math.cos(UT.ToRad(angle)) * radius;
            } else if (axis == Axis.Y) {
                x = Math.sin(UT.ToRad(angle)) * (radius-rin);
                z = Math.cos(UT.ToRad(angle)) * (radius-rin);
                y = 1 * down;
                //console.log('x',x,'y',y,'z',z, "rin",rin,"down",down)
            } else if (axis == Axis.Z) {
                y = Math.sin(UT.ToRad(angle)) * radius;
                z = Math.cos(UT.ToRad(angle)) * radius;
            }
            down += dy;
            rin += dr;
            path.push(new BABYLON.Vector3(x, y, z))
            angle += adelta;
        }
        endPoint.x = x;
        endPoint.y = y;
        endPoint.z = z;
        var tube = BABYLON.MeshBuilder.CreateTube("tube", {path: path, radius: diameter/2, 
                sideOrientation: BABYLON.Mesh.DOUBLESIDE, updatable: false, cap: BABYLON.Mesh.CAP_ALL}, scene);
        tube.material = material;
         
        return tube;
    }   
    static create_curved_rod( axis : Axis, radius: number, diameter : number, degrees : number, scene : BABYLON.Scene) {

       // console.log("curved_rod ","radius",radius,"diameter",diameter,"degrees",degrees)
  
        const material = new BABYLON.StandardMaterial('Text', scene);
        material.backFaceCulling = false;
        material.specularColor = RU.color;
        material.ambientColor = RU.color;
        material.diffuseColor = RU.color;
 
        let angle = 0;
        let adelta = 1;
        var path = [];
        while (angle < degrees) {
            let x,y,z = 0
            if (axis == Axis.X) {
                x = Math.sin(UT.ToRad(angle)) * radius;
                y = Math.cos(UT.ToRad(angle)) * radius;
            } else if (axis == Axis.Y) {
                x = Math.sin(UT.ToRad(angle)) * radius;
                z = Math.cos(UT.ToRad(angle)) * radius;
            } else if (axis == Axis.Z) {
                y = Math.sin(UT.ToRad(angle)) * radius;
                z = Math.cos(UT.ToRad(angle)) * radius;

            }
            path.push(new BABYLON.Vector3(x, y, z))
            angle += adelta;
        }
          var tube = BABYLON.MeshBuilder.CreateTube("tube", {path: path, radius: diameter/2, 
                sideOrientation: BABYLON.Mesh.DOUBLESIDE, updatable: false, cap: BABYLON.Mesh.CAP_ALL}, scene);
          tube.material = material;
         
        return tube;
    }
    static create_gate(diameter : number, width: number, scene : BABYLON.Scene) {
        const material = new BABYLON.StandardMaterial('Text', scene);
        material.backFaceCulling = false;
        material.specularColor = RU.color;
        material.ambientColor = RU.color;
        material.diffuseColor = RU.color;

        let mesh = BABYLON.MeshBuilder.CreateBox("gate", {height: 1, width: 1, depth: 1},scene)
        mesh.visibility = 0;
  
        const dh = 0.5;
        var path = [];
        path.push(new BABYLON.Vector3(0, diameter*3, (width/2)+diameter));
        path.push(new BABYLON.Vector3(0, -dh+diameter*3, (width/2)+diameter));
        var tube = BABYLON.MeshBuilder.CreateTube("tube", {path: path, radius: diameter/2, 
            sideOrientation: BABYLON.Mesh.DOUBLESIDE, updatable: false, cap: BABYLON.Mesh.CAP_ALL}, scene);
        tube.material = material;
        mesh.addChild(tube);

        path = [];
        const numPoints = 8;
        const radius = 1;
        let p = 0;
        let delta = 90 / numPoints;
        let angle = 0;
        while (p <= numPoints) {
            let x = radius * Math.cos(UT.ToRad(angle));
            let y = diameter*3;
            let z = (radius * Math.sin(UT.ToRad(angle))-(width/2)+(diameter*3));
            path.push(new BABYLON.Vector3(x, y, z));
            p++;
            angle += delta;
        }

  
        var tube = BABYLON.MeshBuilder.CreateTube("tube", {path: path, radius: diameter/2, 
            sideOrientation: BABYLON.Mesh.DOUBLESIDE, updatable: false, cap: BABYLON.Mesh.CAP_ALL}, scene);
        tube.material = material;
        mesh.addChild(tube);
       
        return mesh;
    
    }
}

export {RU}