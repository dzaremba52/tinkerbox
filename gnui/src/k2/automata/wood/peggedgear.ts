import {Part, PartType} from '../../part/part';
import {Axis, UT} from '../../utils'
import { AutoPart } from '../engine/autopart';
import * as BABYLON from 'babylonjs';
import { throwMatDuplicatedDrawerError } from '@angular/material/sidenav';

class PeggedGear extends AutoPart {

    pegs: number = 0;
    radius: number = 0;
    /**
     * 
     * @param id 
     * @param n - name
     */
    constructor(id: string, n: string, type : PartType) {
        super(id,n, type);
 
    }  
    
    computeChildSpeed(part: AutoPart, speed:number) : number {
        if (part instanceof PeggedGear) {
            //console.log('computing speed',speed,speed*(part.pegs/this.pegs))
            return speed*(this.radius/part.radius);
        } else {
            return speed;
        }
    }
    computeDirection(part:AutoPart, clockwise: boolean) :boolean{
        if (part instanceof PeggedGear && part.axis == this.axis) 
            return !clockwise;
        else
            return clockwise;
    }
    
}

export {PeggedGear}