/**
 * Green River Software
 * don
 * 1/10/20
 */
import {Part, PartType} from '../machine/part';
import * as BABYLON from 'babylonjs';

class NumberCube extends Part {
  constructor(id: string, n: string, s: number, scene: BABYLON.Scene) {
    super(id, n, PartType.CUBOID);

    const mat = new BABYLON.StandardMaterial('mat', scene);
    const texture = new BABYLON.Texture('https://i.imgur.com/lXehwjZ.jpg', scene);
    mat.diffuseTexture = texture;

    const columns = 6;  // 6 columns
    const rows = 1;  // 1 row

    // alien sprite
    const faceUVa = new Array(6);

    // set all faces to same
    for (let i = 0; i < 6; i++) {
      faceUVa[i] = new BABYLON.Vector4(i / columns, 0, (i + 1) / columns, 1 / rows);
    }
    // wrap set
    const options = {
      height: s,
      width: s,
      depth: s,
      faceUV: faceUVa,
      wrap: true
    };
    this.mesh = BABYLON.MeshBuilder.CreateBox(this.id, options, scene);
    this.mesh.material = mat;
    scene.addMesh(this.mesh);
  }
}

export {NumberCube};
