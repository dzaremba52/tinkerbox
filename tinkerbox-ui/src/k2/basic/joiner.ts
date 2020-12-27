import { Part } from "./part";

class Joiner {
    id : string;
    part : Part;
    index : number;
    constructor(part : Part, index : number) {
        this.part = part;
        this.index = index;
    }

    joinWith(j: Joiner) {
        console.log('Joining ', this, 'with', j)
    }
    static getNameAndIndex(token : string) {
        let s = token.split('.');
        let name = s[0];
        let index = parseInt(s[1]);
        return {'name' : name, 'index' : index};
    }
}

export {Joiner}