import {Part, PartType} from '../part/part';
import * as BABYLON from 'babylonjs';
/**
 * Green River Software
 * don
 * 10/20/20
 */
class Floor extends Part {
  default_image = "./assets/concrete.jpg"

  constructor(id: string, n: string,image_name: string,color: BABYLON.Color3, w: number, h: number, d: number, scene: BABYLON.Scene) {
    super(id, n, PartType.FLOOR);

    let path = this.default_image;
    if (image_name != null && image_name.length > 0) {
        path = "./assets/"+image_name;
    }
     
    this.dimension[0] = w;
    this.dimension[1] = h;
    this.dimension[2] = d;       
    this.mesh = BABYLON.MeshBuilder.CreateBox(id, {height: h, width: w, depth: d});
 
    const material = new BABYLON.StandardMaterial('Text', scene);

    if (color != null) {
      material.backFaceCulling = false;
     material.specularColor = color;
     material.ambientColor = color;
     material.diffuseColor = color;    
    } else {
      material.diffuseTexture = new BABYLON.Texture(path, scene);
      material.specularTexture = new BABYLON.Texture(path, scene);
      material.emissiveTexture = new BABYLON.Texture(path, scene);
      material.ambientTexture = new BABYLON.Texture(path, scene);
    }
   

    this.mesh.material = material;
    scene.addMesh(this.mesh);
    this.mesh.metadata = this;

   
 
  }
}
export {Floor};