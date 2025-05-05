import * as BABYLON from 'babylonjs';
import { MachineService } from 'src/app/machine/machine.service';
import {Graph} from '../datastruct/graph'
import {Node} from '../datastruct/node'
import { Part, PartType } from '../part/part';
import { PartFactory } from '../part/part.factory';
import { Track } from '../track/track';
import {TrackJoiner} from "../track/trackjoiner"
import {UT, Axis} from '../utils'
import {Actor} from '../animation/actor';
import { Animator } from '../animation/animator';
import { AnimationEngine } from '../animation/engine';
import {Motor} from "../automata/engine/motor"
import {AutoPart} from "../automata/engine/autopart"
import {Connection} from "../automata/engine/connection"
import {AutomataEngine} from "../automata/engine/automataengine"
class Machine {

    name: string;
    userId: string;
    store: Part[] = [];
    uids : Map<string, string> = new Map<string, string>();
    graph: Graph = null;
    id: string;
    type: MachineType;
    image: any = null;
    motors: Motor[] = [];
    constructor(name: string, id: string, userId: string, type: MachineType) {
        //console.log("new machine",name)
        this.name = name;
        this.graph = new Graph();
        this.id = id;
        this.userId = userId;
        this.type = type;
    }

 

    addPart(part: Part) {
      this.store.push(part);
      if (part instanceof Motor) {
      AutomataEngine.getInstance().addMotor(part.id, part)
      }
    }

    getMotors() : Part[] {
      let motors : Part[] = [];
      for (var p of this.store) {
        if (p instanceof Motor) {
          motors.push(p);
        }
      }
      return motors;
    }

    deletePart(id : string) {
      this.store.forEach((p,index)=>{
        if(p.id == id) this.store.splice(index,1);
     });
    }
    getPart(id: string) : Part {
     // console.log("getPart",id)
      for (var p of this.store) {
        //console.log("part:",p)
        if (p.id == id) {
          return p;
        }
      }
      return null;
    }
 
    getParts() {
        return this.store;
    }

    dispose() {
        this.store.forEach((p) => { p.dispose() });        
    }
    isEmpty() : boolean {
        return this.store.length == 0;
    }

    save(service : MachineService) {
        let json = this.toJSON();
        console.log("Saving machine",json);
        service.save(json);
       // this.machineService.saveMachine(json);
       // this.display=false;
       // this.state.machineName = this.machineName;
    }


      getNextId() : string {
          let i : number = this.store.length;
          return (i+1).toString();

      }
      getNextUid(id: string) : string {
 
        let index = id.indexOf(".");
        let major = index > 0 ? id.substring(0,index): id;
        let n = this.uids.get(major);
        console.log("getNextUid id:"+id+" n:"+n);
        if (n == null) {; 
            return major+".1";
        } else {
            return major+"."+((Number.parseInt(n)+1).toString());         
        }
    }
    updateUids(part: Part) {

        let index = part.id != null ? part.id.indexOf(".") : 0;
        let major = part.id != null ? part.id.substring(0,index) : "1" ;
        let minor = part.id != null ? part.id.substring(index+1) : "1";
        //console.log("updateUids",part.id, major,minor);

        let n = this.uids.get(major);
        if (n == null) {
            this.uids.set(major, "1");
        } else {
            this.uids.set(major, minor);
        }
    }


    toJSON(): Object {
    console.log("getMachineJSON "+this.name)
        let parts = [];
        this.getParts().forEach((p) => {
        //console.log("rotation",p.mesh.rotation,"quaternion",p.mesh.rotationQuaternion)
          let part : Part = p;
          console.log("to json part ", part);
          let obj :Object = p.toJSON();
          console.log('part object',obj)
          parts.push(obj);
        // parts.push({'type':PartType[p.type], "name":p.name})
        })
        let machine = { machineName: this.name, userId: this.userId, id: this.id, type: this.type, parts: parts , image:this.image};
        console.log(JSON.stringify(machine));
        //return JSON.stringify(machine);
        return machine;
    }


    addPartsToMachine(parts: Object, scene : BABYLON.Scene) {

    }
    static createMachineFromJSON(data : Object, scene : BABYLON.Scene) : Machine {

        let parts = data['parts'];
        let mname = data['machineName']
        let mtype = data['type']
        let uid = data['id']
        let userId = data['userId']
    
        console.log("load machine from json")
        //this.machine.dispose();
        console.log(mname,mtype,userId,uid)
        let machine = new Machine(mname, uid, userId, mtype);

        if (parts != null) {
          //console.log("num parts", parts.length);
          parts.forEach((p) => {
    
            if (!p.hasOwnProperty('REM')) {
              //console.log("Load:",p)
              let part = PartFactory.createPartFromObject(p, scene);
              if (part != null) {
                machine.addPart(part);
                if (part instanceof Motor) {
                  console.log("motor found in createMachinefromJSON")
                  machine.motors.push(part)
                }
                let p = machine.getPart("2")
                //console.log("getart 2",p)
              }
            }
          })
    
        }
        let grades = data['grades'];
        if (grades != null) {
          grades.forEach((g) => {
            if (!g.hasOwnProperty('REM')) {
              let ga = g['grade'];
              let gindex = 0;
              while (gindex < ga.length - 1) {
                let tid = mname + "." + ga[gindex];
                let grade = parseInt(ga[gindex + 1]);
                console.log('Grading ', tid, tid, grade);
                let track = <Track>machine.getPart(tid);
                if (track == null) {
                  console.log('Error: cant find part', tid);
                  return
                }
                track.grade = grade;
                gindex += 2;
              }
            }
          })
        }
        let connections = data['connections']
        if (connections != null) {
          for (let connect of connections) {
            console.log("connect.from",connect,connect['from'])
            let from : AutoPart = <AutoPart>machine.getPart(connect['from']);
            let to: AutoPart =  <AutoPart>machine.getPart(connect['to']);
            console.log("from",from);
            console.log("to",to);
            let conn : Connection = new Connection(to,0);
            from.connections.push(conn);
            
          }
        }
        let children = data['children'];
        if (children != null) {
          for (let childs of children) {
            console.log("childs ",childs)
            if (childs.length > 1) {
              let parent = machine.getPart(childs[0]);
              console.log('parent',parent)
              let index = 1;
              while (index < childs.length) {
                let child = machine.getPart(childs[index])
                console.log('child',child)
                parent.children.push(child)
                index++;
              }
            }
          }
        }
        let connects = data['joiners'];
        if (connects != null) {
          console.log('connects', connects.length);
          connects.forEach((c) => {
            if (!c.hasOwnProperty('REM')) {
              let ca = c['connect'];
              let tindex = 0;
              while (tindex < ca.length - 1) {
                let to = UT.getNameAndIndex(mname, ca[tindex]);
                let from = UT.getNameAndIndex(mname, ca[tindex + 1]);
                console.log(to, from);
                let p1 = machine.getPart(to.name);
                if (p1 == null) {
                  console.log('Error: can find part', to.name);
                  return;
                }
                let p2 = machine.getPart(from.name);
                if (p2 == null) {
                  console.log('Error: can find part', from.name);
                  return;
                }
                p1.addChild(p2);
                if (p1 instanceof Track) {
                  let j1 = new TrackJoiner(<Track>p1, to.index);
                  let j2 = new TrackJoiner(<Track>p2, from.index);
                  j1.joinWith(j2);
                }
                tindex += 2;
    
              }
            }
          })
        }
        let animators = data['animators']
        if (animators != null) {
          console.log('animators', animators.length);
          animators.forEach((a) => {
            if (!a.hasOwnProperty("REM")) {
              console.log("Animator",a, a['model'], a['startAt']);
              //let p = this.machine.getPart(mname + "." + a['model']);
              let p = machine.getPart(a['model']);
              let movable = new Actor(p);
              console.log("creating actor")
              console.log(movable)
              console.log(movable.part)
              //let startAt = this.machine.getPart(mname+"."+a['startAt']) as Part;
              let startAt = machine.getPart(a['startAt']) as   Part;
              console.log("startAt "+startAt)
              let animator = new Animator(a["name"], machine, movable, startAt);
              AnimationEngine.getInstance().addAnimator(animator);
              console.log(p)
            }
          })
        }
        return machine;
    }

    static getType(type : string) : MachineType {
      if (type == 'RBS') 
        return MachineType.RBS
      if (type == 'ANIMATION') 
        return MachineType.ANIMATION     
      if (type == 'AUTOMATA') 
          return MachineType.AUTOMATA
      return MachineType.STATIC
    }
}

enum MachineType {
  AUTOMATA,
  ANIMATION,
  RBS,
  STATIC
}
export { Machine , MachineType};