import { Part } from './part';

class Machine {

    name: string;
    parts: Map<string, Part> = new Map<string, Part>();

    constructor(name: string) {
        this.name = name;
    }


    addPart(part: Part) {
        this.parts.set(part.name, part);
    }

    getPart(name: string): Part {
        let p = this.parts.get(name);
        return p;
    }
}

export { Machine };
