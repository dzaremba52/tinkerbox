import {Part, PartType} from '../basic/part'
 

class Actor {
 
    speed : number;
    index : number;
    part : Part;
    constructor(p : Part) {
       this.part = p;
    }
 }

export {Actor}