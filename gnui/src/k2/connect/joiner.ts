import {Part} from '../machine/part'

class Joiner {  
    id : string;
    part : Part;
    index : number;
    constructor(p : Part, index : number) {
        this.part = p;
        this.index = index;
    }
}

export {Joiner}