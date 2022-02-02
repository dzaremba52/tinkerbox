import * as BABYLON from 'babylonjs';
import {Part, PartType} from '../../basic/part';
import {Segment} from '../segments/segment'

class RBSPart extends Part {

    hasSegment = true;

    constructor(id: string, n: string, t: PartType) {
        super(id, n, t);
    }

    getSegment() : Segment{
        return null;
    }
}

export {RBSPart}