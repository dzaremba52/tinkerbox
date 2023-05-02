import {AutoPart} from './autopart'

class Connection {  
    part : AutoPart;
    index : number;
    constructor(p : AutoPart, index : number) {
        this.part = p;
        this.index = index;
    }
}

export {Connection}