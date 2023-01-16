
import {Part, PartType} from '../machine/part';

class Track extends Part {
    isStraight : boolean = true;
    isTurnout : boolean = false;
    joints = [];
    grade : number = 0;
    constructor(id: string, n : string, t : PartType) {
        super(id, n, t);
        this.isStraight = (t == PartType.KATONSTRAIGHT || t == PartType.KATONTURNOUT);
        this.isTurnout = t == PartType.KATONTURNOUT
    }

    moveToOrigin() {
        
    }
}

export {Track}