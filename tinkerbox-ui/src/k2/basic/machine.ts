import { Part } from './part';
import {Graph} from '../datastruct/graph'
import {Node} from '../datastruct/node'

class Machine {

    name: string;
    parts: Map<string, Part> = new Map<string, Part>();
    graph: Graph = null;
    constructor(name: string) {
        this.name = name;
        this.graph = new Graph();
    }

 
    addPart(part: Part) {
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
}

export { Machine };
