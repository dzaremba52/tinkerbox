import * as BABYLON from 'babylonjs';
import {Part, PartType} from '../../basic/part';
import {RU, Axis} from '../rbsutils'
import {UT} from '../../utils'
import {RBSPart} from './rbspart'
import {RBSSwitch} from './switch'
import {Segment} from '../segments/segment'

class RBSNWaySwitch extends RBSSwitch {

    constructor(n : string) {
        super(n,PartType.RBS_NWAY_SWITCH);
    }
}