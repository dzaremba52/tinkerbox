import {Part, PartType} from '../machine/part';
import * as BABYLON from 'babylonjs';

/**
 * Green River Software
 * don
 * 1/9/20
 */
class GearWithCrank extends Part {
    constructor(id: string, n: string,  color: BABYLON.Color3, scene: BABYLON.Scene) {
        super(id,n, PartType.GEAR_WITH_CRANK);
    }
}