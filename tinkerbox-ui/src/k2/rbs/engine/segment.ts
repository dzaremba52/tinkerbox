import {Vector3} from 'babylonjs';

abstract class Segment {

    distance: number = 0; // how far must object travel in segment
    traveled: number = 0; // how far has it gone so far
    translation : Vector3;
    rotation : Vector3;
    constructor() {
    }

    reset(t : Vector3) {
    //    console.log(".......reset",t)
        this.traveled = 0;
       // this.translation = t;
    }
    atEnd(): boolean {
        return this.traveled >= this.distance;
    }

    abstract computeSpeed(inSpeed : number) : number; 
    /**
     * a funtion to compute how much an object should travel this step
     */
    abstract amtToTravel(speed : number) : number ;
 

    abstract amtToRotate(speed : number) : number;
 
    abstract getNextPosition(current : Vector3, speed : number) : Vector3 ;

    abstract getStartPosition() : Vector3 ;
 

}

export { Segment }