
import {Part, PartType} from '../basic/part';

class Track extends Part {
    isStraight : boolean = true;
    isTurnout : boolean = false;
    joints = [];
    grade : number = 0;
    constructor(n : string, t : PartType) {
        super(n, t);
        this.isStraight = (t == PartType.KATONSTRAIGHT || t == PartType.KATONTURNOUT);
        this.isTurnout = t == PartType.KATONTURNOUT
    }

    moveToOrigin() {
        
    }
}

export {Track}