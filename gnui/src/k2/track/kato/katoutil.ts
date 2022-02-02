import * as BABYLON from 'babylonjs';
import {UT} from '../../utils'
/**
 * Green River Software
 * don
 * 12/23/20
 */
class KU {
    static baseColor = BABYLON.Color3.FromHexString("#d3d3d3");

    static curvedBase(radius : number, degrees : number, isLeft: boolean, scene : BABYLON.Scene) : BABYLON.Mesh {
      //Shape profile of base
      let baseWidth = 1.2;
      let baseHeight = 0.26;
      let baseShape = [
        new BABYLON.Vector3(baseWidth,  -baseHeight,0),
        new BABYLON.Vector3( -baseWidth, -baseHeight ,0),
        new BABYLON.Vector3( -baseWidth,  baseHeight,0),
        new BABYLON.Vector3( baseWidth,  baseHeight,0)
      ];
  
      baseShape.push(baseShape[0]);  //close profile
      let bw = 2.4/2;
      let tw = 2.0/2;
      let bh = 0.5;
      baseShape = [
        new BABYLON.Vector3(-bw, 0 ,0),
        new BABYLON.Vector3( -tw, bh ,0),
        new BABYLON.Vector3( tw, bh ,0),
        new BABYLON.Vector3(bw, 0 ,0),
        new BABYLON.Vector3(-bw, 0 ,0)
      ];
      let endAngle = degrees /2* (Math.PI/180);
      let delta = Math.PI/180;
      let angle = -1*(delta+degrees /2* (Math.PI/180));
      let apath = [];
      while (angle <= endAngle) {
        angle += delta;
        apath.push(new BABYLON.Vector3( (radius*Math.cos(angle))-radius, 0,  radius*Math.sin(angle)))
      }
  
      let mesh = BABYLON.MeshBuilder.ExtrudeShape("base", {shape: baseShape, cap: BABYLON.Mesh.CAP_ALL,
        path: apath, sideOrientation: BABYLON.Mesh.DOUBLESIDE}, scene);
  
  
      let material = new BABYLON.StandardMaterial('Text', scene);
      material.backFaceCulling = false;
      material.specularColor = KU.baseColor;
      material.ambientColor = KU.baseColor;
      material.diffuseColor = KU.baseColor;

      KU.curvedTies(radius, degrees, isLeft, mesh, scene);
      return mesh;
    }

    
    static straightTies(l : number, base : BABYLON.Mesh, scene : BABYLON.Scene) {
          // Create the tie materal
          let color = BABYLON.Color3.FromHexString("#654321");
          let material = new BABYLON.StandardMaterial('Text', scene);
          material.backFaceCulling = false;
          material.specularColor = color;
          material.ambientColor = color;
          material.diffuseColor = color;
  
          let l2 = l /2;
          let zpos = -(l2 ) ;
          let tieDelta = 0.46;
          l2 = l /2;
          zpos = -l2 +0.15;
          while (zpos < l2) {
            let tie = BABYLON.MeshBuilder.CreateBox('tie', {height: .015, width: 1.65, depth: 0.2});
            tie.position = new BABYLON.Vector3(0,0.29,zpos);
            tie.material = material;
            base.addChild(tie);
            zpos += tieDelta;
          }
      
    }
    static curvedTies(radius : number, degree : number, isLeft: boolean, base : BABYLON.Mesh, scene : BABYLON.Scene)  {
      // Create the tie materal
      let color = BABYLON.Color3.FromHexString("#654321");
      let material = new BABYLON.StandardMaterial('Text', scene);
      material.backFaceCulling = false;
      material.specularColor = color;
      material.ambientColor = color;
      material.diffuseColor = color;

      let tieHeight = 0.6;
      let endAngle = degree /1.9* (Math.PI/180);
      let delta = (Math.PI/180)/2.4;
      let angle = -1*(degree /2* (Math.PI/180)-(2*delta))+(endAngle/2);
      if (!isLeft) {
        angle = -1*(degree /2* (Math.PI/180));
        endAngle = degree /1.9* (Math.PI/180)+(2*delta)-(endAngle/2);
      }
      while (angle < (endAngle-(1*delta))) {
        let tie = BABYLON.MeshBuilder.CreateBox("tie", {height: .015, width: 1.65, depth: 0.2});
        tie.position = new BABYLON.Vector3(((radius+0.5)*Math.cos(angle))-0.5-radius, tieHeight,  (radius+0.5)*Math.sin(angle));
        tie.rotation = new BABYLON.Vector3(0,-angle,0); 
        tie.material = material;
        base.addChild(tie);   
        angle += delta;
      }
  }
  
    static curvedRails(radius : number, degree : number, isLeft: boolean, base : BABYLON.Mesh, scene : BABYLON.Scene)  {
          // Create the rail color
          let color = BABYLON.Color3.FromHexString("#6c7a86");
          let material = new BABYLON.StandardMaterial('Text', scene);
          material.backFaceCulling = false;
          material.specularColor = color;
          material.ambientColor = color;
          material.diffuseColor = color;

          let topRail = 0.68;
          let bottomRail = 0.6;
          let tieHeight = 0.6;
      
          // Rail Dimensions
          let tWidth = 0.015;
          let tHeight = 0.05;
          let bWidth = 0.05;
          let bHeight = 0.015;
          let shape = [
            new BABYLON.Vector3(-bWidth, 0,0),
            new BABYLON.Vector3( -bWidth, bHeight ,0),
            new BABYLON.Vector3( -tWidth,  bHeight,0),
            new BABYLON.Vector3( -tWidth,  bHeight+tHeight,0),
            new BABYLON.Vector3( tWidth,  bHeight+tHeight,0),
            new BABYLON.Vector3( tWidth,  bHeight,0),
            new BABYLON.Vector3( bWidth, bHeight ,0),
            new BABYLON.Vector3( bWidth,  0,0), 
 
          ]


    
          // first rail
          let delta = Math.PI/180;
          let endAngle = degree /2* (Math.PI/180);
          let angle = -1*(delta+degree /2* (Math.PI/180));
          let apath = [];
          while (angle <= endAngle) {
              angle += delta;
              apath.push(new BABYLON.Vector3( (radius+0.5)*Math.cos(angle)-radius, 0,  (radius+0.5)*Math.sin(angle)))
          }
      
          let mesh2= BABYLON.MeshBuilder.ExtrudeShape("rail1", {shape: shape, cap: BABYLON.Mesh.CAP_ALL,
          path: apath, sideOrientation: BABYLON.Mesh.DOUBLESIDE}, scene);
          //mesh2.rotation.z = degree/2
          mesh2.material = material;
          base.addChild(mesh2);

          // 2nd rail
          angle = -1*(delta+degree /2* (Math.PI/180));
          apath = [];
          while (angle <= endAngle) {
            angle += delta;
            apath.push(new BABYLON.Vector3( (radius-0.5)*Math.cos(angle)-radius, 0,  (radius-0.5)*Math.sin(angle)))
          }
          let mesh3= BABYLON.MeshBuilder.ExtrudeShape("rail1", {shape: shape, cap: BABYLON.Mesh.CAP_ALL,
            path: apath, sideOrientation: BABYLON.Mesh.DOUBLESIDE}, scene);
          mesh3.material = material;
          base.addChild(mesh3);
  
            let ry = degree/(Math.PI*2);
            ry = degree/24.6;
            let dx = -1*(bWidth/2)-0.15;
            let dz = 0;
            if (isLeft) {
                ry = 360 - ry;
                dx = dx * -1;
                dz = 1;
            }
            dx = dz = 0;
            // apply adjustments
            mesh3.rotation.y = UT.ToRad(ry); 
            mesh3.position.x = dx;
            mesh3.position.y = topRail;           
            mesh3.position.z = dz;
            mesh2.rotation.y = UT.ToRad(ry); 
            mesh2.position.x = dx;
            mesh2.position.y = topRail;      
            mesh2.position.z = dz;
    }

    static straightRails(l : number, base : BABYLON.Mesh, scene : BABYLON.Scene)  {
        
        let l2 = l /2;
        let zpos = -(l2 ) ;

        // Create the rail color
        let color = BABYLON.Color3.FromHexString("#6c7a86");
        let material = new BABYLON.StandardMaterial('Text', scene);
        material.backFaceCulling = false;
        material.specularColor = color;
        material.ambientColor = color;
        material.diffuseColor = color;

        // First rail
        let mesh2 = BABYLON.MeshBuilder.CreateBox("b1", {height: .015, width: .05, depth: l});
        mesh2.position = new BABYLON.Vector3(-0.5,0.3,0);
        mesh2.material = material;
        base.addChild(mesh2);
        mesh2 = BABYLON.MeshBuilder.CreateBox("b2", {height: .025, width: .009, depth: l});
        mesh2.position = new BABYLON.Vector3(-0.5,0.32,0);
        mesh2.material = material;
        base.addChild(mesh2);
        // Second Rail
        mesh2 = BABYLON.MeshBuilder.CreateBox("b3", {height: .015, width: .05, depth: l});
        mesh2.position = new BABYLON.Vector3(0.5,0.3,0);
        mesh2.material = material;
        base.addChild(mesh2);
        mesh2 = BABYLON.MeshBuilder.CreateBox("b4", {height: .025, width: .009, depth: l});
        mesh2.position = new BABYLON.Vector3(0.5,0.32,0);
        mesh2.material = material;
        base.addChild(mesh2);     
    }

    static staightBase(id: string, l : number, scene: BABYLON.Scene) :BABYLON.Mesh {
        let length = l;
        let bw = 1.2;  // base width
        let tw = 1.0;  // top width
        let bh = 0.5;
        let baseShape = [
            new BABYLON.Vector3(-bw, 0 ,0),
            new BABYLON.Vector3( -tw, bh ,0),
            new BABYLON.Vector3( tw, bh ,0),
            new BABYLON.Vector3(bw, 0 ,0),
            new BABYLON.Vector3(-bw, 0 ,0)
          ];
          let delta = 0.05;
          let l2 = l /2;
          let zpos = -(l2 ) ;
          let bpath = [];
          while (zpos <= l2) {
            bpath.push(new BABYLON.Vector3(0,0,zpos))
            zpos += delta;
          }
          let mesh = BABYLON.MeshBuilder.ExtrudeShape(id, {shape: baseShape, cap: BABYLON.Mesh.CAP_ALL,
            path: bpath, sideOrientation: BABYLON.Mesh.DOUBLESIDE}, scene);
          mesh.position.y = -bh/2;
          let material = new BABYLON.StandardMaterial('Text', scene);
          material.backFaceCulling = false;
          material.specularColor = KU.baseColor;
          material.ambientColor = KU.baseColor;
          material.diffuseColor = KU.baseColor;
          mesh.material = material;
          return mesh;
    }
}

export {KU}
