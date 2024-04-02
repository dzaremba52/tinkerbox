import {CatalogItem} from '../../app/domain/CatalogItem'
import * as BABYLON from 'babylonjs';
import * as K2  from '..'
import {Part, PartType} from './part'
import {PartDefinition, FieldDefinition, FieldType} from './partdef'
import {Engine} from '../engine'
import {UT} from '../utils'
class PartFactory {

    static createModel(part:CatalogItem, scene: BABYLON.Scene, args, fields: FieldDefinition[], pos : number[], rot: number[]) : Part {
        if (Part.scene == null) {
            Part.scene = Engine.getEngine().scene;
        }
        console.log("createModel ",part.className,args.length, args[0],args[1],args[2])
       var newInstance: any = null;
       var model: Part = null;
       if (args.length == 5) {
            newInstance = new (<any>K2)[part.className](args[0],args[1],args[2],args[3],args[4]);
       } else if (args.length == 6) {
            newInstance = new (<any>K2)[part.className](args[0],args[1],args[2],args[3],args[4],args[5]);
       } else if (args.length == 7) {
            newInstance = new (<any>K2)[part.className](args[0],args[1],args[2],args[3],args[4],args[5],args[6]);       
       } else if (args.length == 8) {
            newInstance = new (<any>K2)[part.className](args[0],args[1],args[2],args[3],args[4],args[5],args[6],args[7]); 
       } else if (args.length == 9) {
            newInstance = new (<any>K2)[part.className](args[0],args[1],args[2],args[3],args[4],args[5],args[6],args[7],args[8]);           
       } 
       if (newInstance != null) {
            model = newInstance as Part
            model.setPosition(new BABYLON.Vector3(pos[0],pos[1],pos[2]));
            model.setRotation(new BABYLON.Vector3(UT.ToRadIf(rot[0]),UT.ToRadIf(rot[1]),UT.ToRadIf(rot[2])));
            model.fields = fields;
            model.className = part.className;
       }
       return model
    }
    
    static createPart(part : CatalogItem, scene : BABYLON.Scene) : Part {
        let k2part : Part = null;
   
        k2part.setLocked(part.locked);
        k2part.setPosition(new BABYLON.Vector3(part.position[0],part.position[1],part.position[2]))
        k2part.setRotation(new BABYLON.Vector3(part.rotation[0],part.rotation[1],part.rotation[2]));
       return k2part;
    }
    static createPartFromObject(part : Object, scene  : BABYLON.Scene) : K2.Part {
       // console.log('Machine.createPartFromObject ',part)
        let k2part : K2.Part = null;

        //const position = new BABYLON.Vector3(pos[0],pos[1],pos[2]);
        const pos = part['position'];
        let rot= part['rotation'];
        let position = null;
        let rotation= null;
        //console.log(pos,rot)
        if (Array.isArray(rot)){

            position = new BABYLON.Vector3(pos[0],pos[1],pos[2]);  
            rotation = new BABYLON.Vector3(rot[0],rot[1],rot[2])
        } else {

            if (pos.hasOwnProperty("x")) {
                position = new BABYLON.Vector3(pos.x,pos.y,pos.z);  
                rotation = new BABYLON.Vector3(rot.x,rot.y,rot.z)
    
            } else {
                position = new BABYLON.Vector3(pos._x,pos._y,pos._z);  
                rotation = new BABYLON.Vector3(rot._x,rot._y,rot._z)
            }
        }

        let args = PartFactory.getArgs(part)
        args.push(scene);
       // console.log('args length ',args.length)
        var newInstance: any = null;
        if (args.length == 5) {
                    newInstance = new (<any>K2)[part['className']](args[0],args[1],args[2],args[3],args[4]);
            } else if (args.length == 6) {
                    newInstance = new (<any>K2)[part['className']](args[0],args[1],args[2],args[3],args[4],args[5]);
            }  else if (args.length == 7) {
                newInstance = new (<any>K2)[part['className']](args[0],args[1],args[2],args[3],args[4],args[5],args[6]);
            }  else if (args.length == 8) {
                newInstance = new (<any>K2)[part['className']](args[0],args[1],args[2],args[3],args[4],args[5],args[6],args[7]);
             }   else if (args.length == 9) {
                newInstance = new (<any>K2)[part['className']](args[0],args[1],args[2],args[3],args[4],args[5],args[6],args[7],args[8]);
        }  
            if (newInstance != null) {
                    k2part = newInstance as Part
                    k2part.setPosition(new BABYLON.Vector3(pos[0],pos[1],pos[2]));
                    k2part.setRotation(new BABYLON.Vector3(UT.ToRadIf(rot[0]),UT.ToRadIf(rot[1]),UT.ToRadIf(rot[2])));
                    k2part.fields = part['fields'];
                    k2part.className = part['className'];
                    k2part.setPosition(position);
                    k2part.setRotation(rotation);    
            }
        
        return k2part;
    }

    static getArgs(part) {
        let args = [];
        args.push(part['id']);
        args.push(part['name'])
        //console.log('fields ',fields.length, fields)
        let fields = part['fields'];
        for (let i = 0; i < fields.length; i++) {
            args.push(fields[i]['value']);
        }
        //console.log(args)
        return args;
    }
    static convertToRadsIfNeeded(v : number): number {
        if (Math.abs(v) < Math.PI*2) {
            return v
        } else {
            return v * (Math.PI/180)
        }
    }

}

export {PartFactory}