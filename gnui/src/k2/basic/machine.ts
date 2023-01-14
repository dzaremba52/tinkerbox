
import { MachineService } from 'src/app/machine/machine.service';
import {Graph} from '../datastruct/graph'
import {Node} from '../datastruct/node'
import { Part, PartType } from './part';

class Machine {

    name: string;
    parts: Map<string, Part> = new Map<string, Part>();
    uids : Map<string, string> = new Map<string, string>();
    graph: Graph = null;
    id: string;
    type: string;
    constructor(name: string, id: string, type: string) {
        //console.log("new machine",name)
        this.name = name;
        this.graph = new Graph();
        this.id = id;
        this.type = type;
    }

 
    addPart(part: Part) {
        //console.log("addPart",part.id, part.name);
        this.parts.set(part.id, part);
        this.updateUids(part);
        //this.graph.appendNode(new Node(part), 0);
    }


    deletePart(id : string) {
        let p : Part = this.getPart(id);
        if (p != null) {
            console.log("deleting ",id);
            p.mesh.dispose();
            this.parts.delete(id);
        }
    }
    getPart(id: string): Part {
        //console.log("getPart",id)
        let p = this.parts.get(id);
        return p;
    }

    getParts() {
        return this.parts;
    }

    dispose() {
        this.parts.forEach((p) => { p.mesh.dispose() });        
    }
    isEmpty() : boolean {
        return this.parts.size == 0;
    }

    save(service : MachineService) {
        let json = this.getMachineJSON('daz', this.name);
        console.log("Saving machine",json);
        service.save(json);
       // this.machineService.saveMachine(json);
       // this.display=false;
       // this.state.machineName = this.machineName;
    }

    getMachineJSON(user: String, machineName: String): Object {
        let parts = [];
        this.getParts().forEach((p) => {
         //console.log("part ", p);
          let jp = {};
          jp['type'] = PartType[p.type];
          jp['name'] = p.name;
          jp['id'] = p.id;
          jp['position'] = [p.mesh.position.x, p.mesh.position.y, p.mesh.position.z];
          jp['rotation'] = [p.mesh.rotation.x,p.mesh.rotation.y,p.mesh.rotation.z];
         // jp['quaternion'] = p.mesh.rotationQuaternion;
          jp['dimension'] = p.dimension;
          jp['color'] = p.color;
          jp['textureFile'] = p.textureFile;
          jp['locked'] = p.locked;
          parts.push(jp);
          // parts.push({'type':PartType[p.type], "name":p.name})
        })
        let machine = { machineName: machineName, userId: user, id: this.id, type: this.type, parts: parts };
        console.log(JSON.stringify(machine));
        //return JSON.stringify(machine);
        return machine;
      }

      getNextId() : string {
          let i : number = this.parts.size;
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
}

export { Machine };
