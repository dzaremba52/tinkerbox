import {Part, PartType} from '../../part/part';
import {Axis, UT} from '../../utils'
import { AutoPart } from '../engine/autopart';
import * as BABYLON from 'babylonjs';

class PeggedGear extends AutoPart {

    
    /**
     * 
     * @param id 
     * @param n - name
     * @param radius - of the gear 
     * @param width - of the gear
     * @param pegs - number of pegs
     * @param plen - length of each peg
     * @param scene 
     */
    constructor(id: string, n: string, type : PartType) {
        super(id,n, type);
 
    }  
    
    computeChildSpeedZ(part: AutoPart, speed:number) : number {
        if (part instanceof PeggedGear) {
            console.log('computing speed',speed,speed*(this.pegs/part.pegs))
            return speed*(this.pegs/part.pegs);
        } else {
            return speed;
        }
    }
    
}

export {PeggedGear}