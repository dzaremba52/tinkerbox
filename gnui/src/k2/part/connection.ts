import {Part} from './part'

class Connection {  
    part : Part;
    index : number;
    constructor(p : Part, index : number) {
        this.part = p;
        this.index = index;
    }
}

export {Connection}