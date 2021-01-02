
import {Part, PartType} from '../basic/part';

class Track extends Part {
    isStraight : boolean = true;
    joints = [];
    
    constructor(n : string, t : PartType) {
        super(n, t);
        this.isStraight = t == PartType.KATONSTRAIGHT;
        console.log(n, this.isStraight)
    }

    moveToOrigin() {
        
    }
}

export {Track}