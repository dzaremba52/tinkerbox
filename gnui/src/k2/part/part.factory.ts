import {CatalogItem} from '../../app/domain/CatalogItem'
import * as BABYLON from 'babylonjs';
import * as K2  from '..'
import {Part, PartType} from './part'
import {PartDefinition, FieldDefinition, FieldType} from './partdef'
import {Engine} from '../engine'
import {UT} from '../utils'
class PartFactory {

    static Parts : PartDefinition[] = [
        new PartDefinition('COLUMN', PartType.COLUMN, 'Column', [
            new FieldDefinition('width',FieldType.NUMBER_FLOAT,"8")
        ])
    ];

    static createModel(part:CatalogItem, scene: BABYLON.Scene, args, pos : number[], rot: number[]) : Part {
        console.log('Create model '+part.className)
       // console.log('Scene',scene)
        if (Part.scene == null) {
            Part.scene = Engine.getEngine().scene;
        }
        console.log("createModel",args.length, args[0],args[1],args[2])
   //     var newInstance = Object.create(window[className].prototype);
//newInstance.constructor.apply(newInstance, instanceparameters);
        //const pipe = new K2.CopperPipe('p1','pipe',10, 3, scene)
       //var newInstance: any = new (<any>K2)[part.className](args[0],args[1],args[2],args[3]);
       // var newInstance = Object.create(window['K2.'+part.className]);
       // var newPart = newInstance as Part
        //console.log(newPart)
       // return newPart;
       var newInstance: any = null;
       var model: Part = null;
       if (args.length == 5) {
            newInstance = new (<any>K2)[part.className](args[0],args[1],args[2],args[3],args[4]);
       } else if (args.length == 6) {
            newInstance = new (<any>K2)[part.className](args[0],args[1],args[2],args[3],args[4],args[5]);
       }
       if (newInstance != null) {
            model = newInstance as Part
            model.setPosition(new BABYLON.Vector3(pos[0],pos[1],pos[2]));
            model.setRotation(new BABYLON.Vector3(UT.ToRadIf(rot[0]),UT.ToRadIf(rot[1]),UT.ToRadIf(rot[2])));
       }
       return model
    }
    static createPart(part : CatalogItem, scene : BABYLON.Scene) : Part {
        let k2part : Part = null;
        //const color = this.getColorFromHex(part.color);
        //console.log('partType ',part.type,part.id, part.color);
        if (part.type == 'COLUMN') {
            k2part = new K2.Column(part.id,part.name, part.dimension[0],part.color, scene);
        } else if (part.type == 'FLOOR') {
            k2part = new K2.Floor(part.id,part.name,part.color, part.dimension[0], part.dimension[1],part.dimension[2], scene);
        } else if (part.type == 'WALL') {
            k2part = new K2.Wall(part.id,part.name,part.color, part.dimension[0], part.dimension[1],part.dimension[2], scene);
        } else if (part.type == 'STAIRS') {
            k2part = new K2.Stairs(part.id,part.name,part.dimension[0], part.dimension[1], scene);
        } else if (part.type == 'WORKBENCH') {
            k2part = new K2.WorkBench(part.id,part.name,part.subType, part.dimension[0],part.dimension[1],part.dimension[2], scene);
        } else if (part.type == 'DOOR') {
            k2part = new K2.Door(part.id,part.name,part.subType, part.color,part.dimension[0],part.dimension[1],part.dimension[2], scene);
        } else if (part.type == 'WINDOW') {
            k2part = new K2.Window(part.id,part.name,part.subType, part.color,part.dimension[0],part.dimension[1],part.dimension[2], scene);
        } else if (part.type == 'POST') {
            k2part = new K2.Post(part.id,part.name,part.color,part.dimension[0],part.dimension[1], scene);

        } else if (part.type == 'BEAM') {
            k2part = new K2.Beam(part.id,part.name, part.dimension[0],part.color,scene);
        } else if (part.type == 'BASE') {
            k2part = new K2.Base(part.id,part.name, part.dimension[0], part.dimension[1], part.dimension[2], scene);
        } else if (part.type == 'METAL_ROD') {
            k2part = new K2.MetalRod(part.id,part.name,part.dimension[0], part.dimension[1],scene);
        } else if (part.type == 'METAL_BENT_ROD') {
            let rod : K2.MetalBentRod = (<any>part) as K2.MetalBentRod;
             k2part = new K2.MetalBentRod(part.id,rod.name,rod.dimension[0], rod.dimension[1],rod.dimension[2],rod.bendLens, rod.bendAngles,scene);
        } else if (part.type == 'METAL_ANGLE_IRON') {
            k2part = new K2.AngleIron(part.id,part.name,part.dimension[0], part.dimension[1],part.dimension[2],scene);
        } else if (part.type == 'METAL_CHANNEL_IRON') {
            k2part = new K2.ChannelIron(part.id,part.name,part.dimension[0], part.dimension[1],part.dimension[2],part.dimension[3],scene);
        } else if (part.type == 'METAL_FLAT_IRON') {
            k2part = new K2.FlatIron(part.id,part.name,part.dimension[0], part.dimension[1],part.dimension[2],scene);
        } else if (part.type == 'METAL_FLAT_IRON_CUT') {
            k2part = new K2.FlatIronCut(part.id,part.name,part.dimension[0], part.dimension[1],part.dimension[2],scene);
        } else if (part.type == 'KATONSTRAIGHT') {
            k2part = new K2.KatoNStraight(part.id,part.name,part.dimension[2],scene);
        } else if (part.type == 'KATONCURVE') {
            k2part = new K2.KatoNCurve(part.id,part.name,part.dimension[0], part.dimension[1],scene);
        } else if (part.type == 'KATONTURNOUT') {
            k2part = new K2.KatoNTurnout(part.id,part.name,part.dimension[0], part.dimension[1],scene);
         } else if (part.type == '2BYX') {
            k2part = new K2.TwoByX(part.id,part.name,part.dimension[0], part.dimension[1],part.dimension[2],scene);
        } else if (part.type == 'QUARTERBYX') {
            k2part = new K2.QuarterByX(part.id,part.name,part.dimension[0], part.dimension[1],part.dimension[2],scene);
        } else if (part.type == 'PLYWOOD') {
            k2part = new K2.Plywood(part.id,part.name,part.dimension[0], part.dimension[1],part.dimension[2],scene);

        } else if (part.type == 'BLACK_PIPE') {
            k2part = new K2.BlackPipe(part.id,part.name,part.dimension[0], part.dimension[1],scene);
        } else if (part.type == 'COPPER_FLOOR_FLANGE') {
            k2part = new K2.CopperFloorFlange(part.id,part.name,part.dimension[0], part.dimension[1],scene);
         } else if (part.type == 'COPPER_PIPE') {
            k2part = new K2.CopperPipe(part.id,part.name,part.dimension[0], part.dimension[1],scene);
        } else if (part.type == 'COPPER_ELBOW') {
            k2part = new K2.CopperElbow(part.id,part.name,part.dimension[0], part.dimension[1],scene);
        } else if (part.type == 'COPPER_TEE') {
            k2part = new K2.CopperTee(part.id,part.name,part.dimension[0], part.dimension[1], part.dimension[2],scene);

        } else if (part.type == 'BUSHING') {
            k2part = new K2.Bushing(part.id,part.name,part.dimension[0], part.dimension[1],part.dimension[2],scene);
        } else if (part.type == 'SPROCKET') {
            k2part = new K2.Sprocket(part.id,part.name,part.dimension[0], part.dimension[1],part.dimension[2],scene);
       } else if (part.type == 'SHAFT') {
            k2part = new K2.Shaft(part.id,part.name,part.dimension[0], part.dimension[1],scene);
        } else if (part.type == 'BALLBEARING') {
            k2part = new K2.Ballbearing(part.id,part.name,part.dimension[0], part.dimension[1], part.dimension[2],scene);
        }  else if (part.type == 'RBS_STRAIGHT') {
            k2part = new K2.RBSStraight(part.id,part.name,part.dimension[0], part.dimension[1],part.dimension[2],scene);
        }  else if (part.type == 'RBS_FRAME_RECTANGLE') {
            k2part = new K2.RBSRectangleFrame(part.id,part.name,part.dimension[0], part.dimension[1],scene);
        }  else if (part.type == 'RBS_U_STARTER') {
            k2part = new K2.RBSUStarter(part.id,part.name,part.dimension[0], part.dimension[1],scene);
        }  else if (part.type == 'RBS_TWO_LEVEL_STARTER') {
            k2part = new K2.RBSTwoLevelStarter(part.id,part.name,part.dimension[0], part.dimension[1],scene);
        }  else if (part.type == 'RBS_GATE_SWITCH') {
            k2part = new K2.RBSGateSwitch(part.id,part.name,part.dimension[0], part.dimension[1],part.dimension[2],scene);
        }  else if (part.type == 'RBS_RR_SWITCH') {
            k2part = new K2.RBSRRSwitch(part.id,part.name,part.dimension[0], part.dimension[1],part.dimension[2],scene);
        }   else if (part.type == 'RBS_CURVE') {
            k2part = new K2.RBSCurve(part.id,part.name,part.dimension[0], part.dimension[1],part.dimension[2],part.dimension[3],scene);
        }   else if (part.type == 'RBS_SPIRAL') {
            k2part = new K2.RBSSpiral(part.id,part.name,part.dimension[0], part.dimension[1],
                part.dimension[2],part.dimension[3],part.dimension[4],part.dimension[5],scene);
        }   else if (part.type == 'RBS_BUMPS') {
            k2part = new K2.RBSBumps(part.id,part.name,part.dimension[0], part.dimension[1],
                part.dimension[2],part.dimension[3],part.dimension[4],scene);
          }   else if (part.type == 'RBS_LOOP') {
            k2part = new K2.RBSLoop(part.id,part.name,part.dimension[0], part.dimension[1],part.dimension[2],part.dimension[3],scene);
        }   else if (part.type == 'RBS_BALL') {
            k2part = new K2.RBSBall(part.id,part.name,part.dimension[0],part.textureFile, scene);
       }  
        k2part.setLocked(part.locked);
        k2part.setPosition(new BABYLON.Vector3(part.position[0],part.position[1],part.position[2]))
        k2part.setRotation(new BABYLON.Vector3(part.rotation[0],part.rotation[1],part.rotation[2]));
       return k2part;
    }
    static createPartFromObject(part : Object, scene  : BABYLON.Scene) : K2.Part {
        console.log('Machine.createPartFromObject')
        let k2part : K2.Part = null;

        //const position = new BABYLON.Vector3(pos[0],pos[1],pos[2]);
        const pos = part['position'];

        let rot= part['rotation'];
        let position = null;
        let rotation= null;
        if (Array.isArray(rot)){
            position = new BABYLON.Vector3(pos[0],pos[1],pos[2]);  
            rotation = new BABYLON.Vector3(rot[0],rot[1],rot[2])
        } else {
            position = new BABYLON.Vector3(pos._x,pos._y,pos._z);  
            rotation = new BABYLON.Vector3(rot._x,rot._y,rot._z)
        }
        
        console.log("position:",typeof pos, pos, position)
        //console.log("rot=",rot[1],rot.y)
  
        const color = part['color'];
        let locked : boolean = part['locked'] != null ? part['locked'] : true;
        //console.log(typeof pos, typeof rot)
        let bcolor = null;
        if (color != null) {
            bcolor = new BABYLON.Color3(color.r, color.g, color.b);
        }
        const bendLens = part['bendLens'];
        const bendAngles = part['bendAngles'];
        const subType = part['subType']
        //console.log("create part position", position, "rotation ", rotation);
        //console.log('part type',part['type']);
        if (part['type'] == 'COLUMN') {
            k2part = new K2.Column(part['id'],part['name'], bcolor,  part['dimension'][0],scene); 
        } else if (part['type'] == 'BEAM') {
            k2part = new K2.Beam(part['id'],part['name'], bcolor, part['dimension'][0],scene);

        } else if (part['type'] == 'FLOOR') {
            k2part = new K2.Floor(part['id'],part['name'],part['color'],part['dimension'][0], part['dimension'][1], part['dimension'][2], scene);
        } else if (part['type'] == 'WALL') {
            k2part = new K2.Wall(part['id'],part['name'],part['color'],part['dimension'][0], part['dimension'][1], part['dimension'][2], scene);
        } else if (part['type'] == 'STAIRS') {
            k2part = new K2.Stairs(part['id'],part['name'],part['dimension'][0], part['dimension'][1], scene);
        } else if (part['type'] == 'WORKBENCH') {
            k2part = new K2.WorkBench(part['id'],part['name'],part['subType'],part['dimension'][0], part['dimension'][1],part['dimension'][2], scene);
        } else if (part['type'] == 'DOOR') {
            k2part = new K2.Door(part['id'],part['name'],part['subType'],part['color'],part['dimension'][0], part['dimension'][1],part['dimension'][2], scene);
        } else if (part['type'] == 'WINDOW') {
            k2part = new K2.Window(part['id'],part['name'],part['subType'],part['color'],part['dimension'][0], part['dimension'][1],part['dimension'][2], scene);
        } else if (part['type'] == 'POST') {
            k2part = new K2.Post(part['id'],part['name'],part['color'],part['dimension'][0], part['dimension'][1], scene);


        } else if (part['type'] == 'METAL_ROD') {
            k2part = new K2.MetalRod(part['id'],part['name'],part['dimension'][0], part['dimension'][1],scene);
        } else if (part['type'] == 'METAL_BENT_ROD') {
            k2part = new K2.MetalBentRod(part['id'],part['name'],part['dimension'][0], part['dimension'][1],part['dimension'][2],
                        bendLens, bendAngles,scene);
        } else if (part['type'] == 'METAL_ANGLE_IRON') {
            k2part = new K2.AngleIron(part['id'],part['name'],part['dimension'][0], part['dimension'][1], part['dimension'][2], scene);
        } else if (part['type'] == 'METAL_CHANNEL_IRON') {
            k2part = new K2.ChannelIron(part['id'],part['name'],part['dimension'][0], part['dimension'][1], part['dimension'][2],  part['dimension'][3],scene);
        } else if (part['type'] == 'METAL_FLAT_IRON') {
            k2part = new K2.FlatIron(part['id'],part['name'],part['dimension'][0], part['dimension'][1], part['dimension'][2], scene);
        } else if (part['type'] == 'METAL_FLAT_IRON_CUT') {
            k2part = new K2.FlatIronCut(part['id'],part['name'],part['dimension'][0], part['dimension'][1], part['dimension'][2], scene);
        } else if (part['type'] == 'KATONSTRAIGHT') {
            k2part = new K2.KatoNStraight(part['id'],part['name'], part['dimension'][2], scene);
        } else if (part['type'] == 'KATONCURVE') {
            k2part = new K2.KatoNCurve(part['id'],part['name'], part['dimension'][0], part['dimension'][1],scene);
        } else if (part['type'] == 'KATONTURNOUT') {
            k2part = new K2.KatoNTurnout(part['id'],part['name'], part['dimension'][0], part['dimension'][1],scene);
        } else if (part['type'] == '2BYX') {
            k2part = new K2.TwoByX(part['id'],part['name'],part['dimension'][0], part['dimension'][1], part['dimension'][2], scene);
        } else if (part['type'] == 'QUARTERBYX') {
            k2part = new K2.QuarterByX(part['id'],part['name'],part['dimension'][0], part['dimension'][1], part['dimension'][2], scene);
        } else if (part['type'] == 'PLYWOOD') {
            k2part = new K2.Plywood(part['id'],part['name'],part['dimension'][0], part['dimension'][1], part['dimension'][2], scene);

        } else if (part['type'] == 'BLANK_PIPE') {
            k2part = new K2.BlackPipe(part['id'],part['name'],part['dimension'][0], part['dimension'][1],  scene);
        }else if (part['type'] == 'COPPER_PIPE') {
            k2part = new K2.CopperPipe(part['id'],part['name'],part['dimension'][0], part['dimension'][1], scene);
        }else if (part['type'] == 'COPPER_FLOOR_FLANGE') {
            k2part = new K2.CopperFloorFlange(part['id'],part['name'],part['dimension'][0], part['dimension'][1], scene);
        }else if (part['type'] == 'COPPER_ELBOW') {
            k2part = new K2.CopperElbow(part['id'],part['name'],part['dimension'][0], part['dimension'][1], scene);
        }else if (part['type'] == 'COPPER_TEE') {
            k2part = new K2.CopperTee(part['id'],part['name'],part['dimension'][0], part['dimension'][1], part['dimension'][2], scene);


        } else if (part['type'] == 'BUSHING') {
            k2part = new K2.Bushing(part['id'],part['name'],part['dimension'][0], part['dimension'][1], part['dimension'][2], scene);
        } else if (part['type'] == 'SPROCKET') {
            k2part = new K2.Sprocket(part['id'],part['name'],part['dimension'][0], part['dimension'][1], part['dimension'][2], scene);
        } else if (part['type'] == 'SHAFT') {
            k2part = new K2.Shaft(part['id'],part['name'],part['dimension'][0], part['dimension'][1], scene);
        } else if (part['type'] == 'BALLBEARING') {
            k2part = new K2.Ballbearing(part['id'],part['name'],part['dimension'][0], part['dimension'][1], part['dimension'][2],scene);
        } else if (part['type'] == 'BASE') {
            k2part = new K2.Base(part['id'],part['name'],part['dimension'][0], part['dimension'][1], part['dimension'][2],scene);
        } else if (part['type'] == 'RBS_STRAIGHT') {
            k2part = new K2.RBSStraight(part['id'],part['name'],part['dimension'][0], part['dimension'][1],part['dimension'][2],scene);
        }  else if (part['type'] == 'RBS_CURVE') {
            k2part = new K2.RBSCurve(part['id'],part['name'],part['dimension'][0], part['dimension'][1],part['dimension'][2],part['dimension'][3],scene);
        }  else if (part['type'] == 'RBS_FRAME_RECTANGLE') {
            k2part = new K2.RBSRectangleFrame(part['id'],part['name'],part['dimension'][0], part['dimension'][1],scene);           
        }  else if (part['type'] == 'RBS_U_STARTER') {
            k2part = new K2.RBSUStarter(part['id'],part['name'],part['dimension'][0], part['dimension'][1],scene);           
        }  else if (part['type'] == 'RBS_TWO_LEVEL_STARTER') {
            k2part = new K2.RBSTwoLevelStarter(part['id'],part['name'],part['dimension'][0], part['dimension'][1],scene);           
       }  else if (part['type'] == 'RBS_LOOP') {
            k2part = new K2.RBSLoop(part['id'],part['name'],part['dimension'][0], part['dimension'][1],part['dimension'][2],part['dimension'][3],scene);
        }  else if (part['type'] == 'RBS_GATE_SWITCH') {
            k2part = new K2.RBSGateSwitch(part['id'],part['name'],part['dimension'][0], part['dimension'][1],part['dimension'][2],scene);
        }  else if (part['type'] == 'RBS_RR_SWITCH') {
            k2part = new K2.RBSRRSwitch(part['id'],part['name'],part['dimension'][0], part['dimension'][1],part['dimension'][2],scene);
       }  else if (part['type'] == 'RBS_SPIRAL') {
            k2part = new K2.RBSSpiral(part['id'],part['name'],part['dimension'][0], part['dimension'][1],
                part['dimension'][2],part['dimension'][3],part['dimension'][4],part['dimension'][5],scene);
        }  else if (part['type'] == 'RBS_BUMPS') {
                k2part = new K2.RBSBumps(part['id'],part['name'],part['dimension'][0], part['dimension'][1],
                    part['dimension'][2],part['dimension'][3],part['dimension'][4],scene);
        }  else if (part['type'] == 'RBS_BALL') {
            console.log('textureFile',part['textureFile'])
            k2part = new K2.RBSBall(part['id'],part['name'],part['dimension'][0],part['textureFile'], scene);
        } 
        k2part.setPosition(position);
        k2part.setRotation(rotation);
        k2part.setLocked(locked);
        //k2part.mesh.rotation = euler;
        return k2part;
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