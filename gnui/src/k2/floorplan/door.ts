import {Part, PartType} from '../machine/part';
import * as BABYLON from 'babylonjs';
import {UT} from '../utils'
/**
 * Green River Software
 * don
 * 10/20/20
 */
class Door extends Part {
  default_image = "./assets/door.jpg"
  constructor(id: string, n: string, image_name: string, color: string, w: number, h: number, d: number, scene: BABYLON.Scene) {
    super(id, n, PartType.DOOR);


    console.log("color", color) 
    let path = this.default_image;
    if (image_name != null && image_name.length > 0) {
        path = "./assets/"+image_name;
    }

    this.color = UT.getColorFromObject(color)

 
    this.dimension[0] = w;
    this.dimension[1] = h;
    this.dimension[2] = d;       
    this.mesh = BABYLON.MeshBuilder.CreateBox(id, {height: h, width: w, depth: d});
 
    const material = new BABYLON.StandardMaterial('Text', scene);
    material.backFaceCulling = false;
    material.specularColor = this.color;
    material.ambientColor = this.color;
    material.diffuseColor = this.color;

    this.mesh.material = material;

    let imesh = BABYLON.MeshBuilder.CreateBox(id, {height: h-3, width: w-3, depth: d-1});
    imesh.position = new BABYLON.Vector3(0,0,1.2)
    const imaterial = new BABYLON.StandardMaterial('Text', scene);

    imaterial.diffuseTexture = new BABYLON.Texture(path, scene);
    imaterial.specularTexture = new BABYLON.Texture(path, scene);
    imaterial.emissiveTexture = new BABYLON.Texture(path, scene);
    imaterial.ambientTexture = new BABYLON.Texture(path, scene);  
    imesh.material = imaterial;

    this.mesh.addChild(imesh)
    scene.addMesh(this.mesh);
    this.mesh.metadata = this;

   
 
  }
}
export {Door};