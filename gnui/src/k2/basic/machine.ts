
import { MachineService } from 'src/app/machine/machine.service';
import {Graph} from '../datastruct/graph'
import {Node} from '../datastruct/node'
import { Part, PartType } from './part';
class Machine {

    name: string;
    parts: Map<string, Part> = new Map<string, Part>();
    graph: Graph = null;
    constructor(name: string) {
        console.log("new machine",name)
        this.name = name;
        this.graph = new Graph();
    }

 
    addPart(part: Part) {
        console.log("addPart",part.name);
        this.parts.set(part.name, part);
        this.graph.appendNode(new Node(part), 0);
    }

    getPart(name: string): Part {
        let p = this.parts.get(name);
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
        //  console.log("part ", p);
          let jp = {};
          jp['type'] = PartType[p.type];
          jp['name'] = p.name;
          jp['position'] = [p.mesh.position.x, p.mesh.position.y, p.mesh.position.z];
          jp['rotation'] = [p.mesh.rotation.x,p.mesh.rotation.y,p.mesh.rotation.z];
         // jp['quaternion'] = p.mesh.rotationQuaternion;
          jp['dimension'] = p.dimension;
          jp['color'] = p.color;
          jp['textureFile'] = p.textureFile;
          parts.push(jp);
          // parts.push({'type':PartType[p.type], "name":p.name})
        })
        let machine = { machineName: machineName, userId: user, parts: parts };
        console.log(JSON.stringify(machine));
        //return JSON.stringify(machine);
        return machine;
      }
}

export { Machine };
