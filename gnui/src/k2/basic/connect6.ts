import {Part, PartType} from '../machine/part';
import * as BABYLON from 'babylonjs';
/**
 * Green River Software
 * don
 * 1/13/20
 */
class Connect6 extends Part {
  connectors: BABYLON.Mesh[] = [];
  quaternion: BABYLON.Quaternion;
  position: BABYLON.Vector3;
  constructor(id: string, n: string, size: number, radius: number, color: BABYLON.Color3, scene: BABYLON.Scene) {
    super(id, n, PartType.CONNECTOR);
    const box  = BABYLON.Mesh.CreateBox(this.name, size);
    const material = new BABYLON.StandardMaterial('TextPlaneMaterial', scene);
    material.backFaceCulling = false;
    material.specularColor = color;
    material.ambientColor = color;
    material.diffuseColor = color;
    // material.wireframe = true;

    let subCSG = BABYLON.CSG.FromMesh(box);
    scene.removeMesh(box);
    const delta = (size / 2) + (size / 4);
    const axes: BABYLON.Axis[] = [BABYLON.Axis.X, BABYLON.Axis.X, BABYLON.Axis.Z, BABYLON.Axis.Z, BABYLON.Axis.X, BABYLON.Axis.X];
    const radians: number[] = [0, Math.PI, -Math.PI / 2, Math.PI / 2, Math.PI / 2, -Math.PI / 2];
    const transAxes: BABYLON.Axis[] = [BABYLON.Axis.Y, BABYLON.Axis.Y, BABYLON.Axis.X, BABYLON.Axis.X, BABYLON.Axis.Z, BABYLON.Axis.Z];
    const transAmount: number[] = [delta , -delta, delta, -delta, delta, -delta];

    const colors: BABYLON.Color3[] = [new BABYLON.Color3(0, 0, 1), new BABYLON.Color3(0, 1, 0), new BABYLON.Color3(1, 1, 0),
      new BABYLON.Color3(0, 1, 1), new BABYLON.Color3(1, 0, 0), new BABYLON.Color3(1, 0, 1)];
    axes.push(BABYLON.Axis.X);
    for (let i = 0; i < 6; i++) {
      const c = BABYLON.Mesh.CreateCylinder('csg1', size, radius + (radius / 1), radius, 10, 4, scene);
      c.translate(transAxes[i] as BABYLON.Vector3, transAmount[i],  BABYLON.Space.WORLD);
      const cmat =  new BABYLON.StandardMaterial('Mat' + i, scene);
      cmat.specularColor = colors[i];
      cmat.ambientColor = colors[i];
      cmat.diffuseColor = colors[i];
      cmat.wireframe = true;
      c.material = cmat;
      c.isVisible = false;
      c.rotate(axes[i] as BABYLON.Vector3, radians[i], BABYLON.Space.WORLD);
      this.connectors[i] = c;
      const cCSG = BABYLON.CSG.FromMesh(c);
      subCSG = subCSG.subtract(cCSG);
     }
    this.mesh = subCSG.toMesh('cc', material, scene, true);
    this.mesh.metadata = this;
    this.position = this.mesh.position.clone();
    this.quaternion = new BABYLON.Quaternion(0, 0, 0, 1);
    for (const c of this.connectors) {
      c.parent = this.mesh;
   //   c.setPivotPoint(this.mesh.position);
    }
  }
  onSelectStart() {
    super.onSelectStart();
    for (const c of this.connectors) {
      c.isVisible = true;
    }
  }

  onSelectEnd() {
    super.onSelectEnd();
    for (const c of this.connectors) {
      c.isVisible = false;
    }

  }
  checkCollision(part) {
    if (this.mesh.intersectsMesh(part.mesh, true, true)) {
      console.log('intersects');
      for (const c of this.connectors) {
        if (c.intersectsMesh(part.mesh, true)) {
          console.log('intersects mesh');
          part.mesh.rotationQuaternion = c.rotationQuaternion;
          part.mesh.position = c.position.add(this.mesh.position);
        }
      }
    }
  }
  updateConnectors() {
    for (let i = 0; i < 6; i++) {
      const c = this.connectors[i];
      // console.log('update connector', c.rotationQuaternion, this.mesh.rotationQuaternion, this.quaternion)
      c.setPivotPoint(this.mesh.position);
   //   c.rotationQuaternion = c.rotationQuaternion.add(this.mesh.rotationQuaternion);
      if (this.mesh.rotationQuaternion != null) {
        const q = this.mesh.rotationQuaternion.subtract(this.quaternion);
        const v = q.toEulerAngles();
        console.log(v);
        c.rotateAround(this.mesh.position, v, 1);
       // c.rotationQuaternion = c.rotationQuaternion.add(this.mesh.rotationQuaternion.subtract(this.quaternion));
      }
     // console.log(c.position, this.position, this.mesh.position);
      c.position = c.position.add(this.mesh.position.add(this.position));
    }
    this.position = this.mesh.position.clone();
    if (this.mesh.rotationQuaternion != null) {
     this.quaternion = this.mesh.rotationQuaternion.clone();
     // this.quaternion.
    }
  }
}
export {Connect6};
