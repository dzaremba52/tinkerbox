import {Vector3} from 'babylonjs';

abstract class Segment { 
    constructor() {
    }

    abstract reset();  
    
    abstract atEnd();
  
    abstract getNextPosition(current : Vector3, speed : number) : Vector3 ;

    abstract getStartPosition() : Vector3 ;
 
    abstract getRotation(current : Vector3, speed : number): Vector3;

}

export { Segment }