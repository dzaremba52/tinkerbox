
import {Part, PartType} from '../basic/part';

class Track extends Part {
    isStraight : boolean = true;
    joints = [];
    grade : number = 0;
    constructor(n : string, t : PartType) {
        super(n, t);
        this.isStraight = t == PartType.KATONSTRAIGHT;
        console.log(n, this.isStraight)
    }

    moveToOrigin() {
        
    }
}

export {Track}