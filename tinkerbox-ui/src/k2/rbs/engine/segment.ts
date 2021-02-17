import * as BABYLON from 'babylonjs';

class Segment {
    points : BABYLON.Vector3[];
 
    numPoints() : number {
        return this.points.length;
    }
    getPoints() : BABYLON.Vector3[] {
        return this.points;
    }

    getStartPosition() : BABYLON.Vector3 {
        return new BABYLON.Vector3(0,0,0);
    }

    computePoints(stride : number) {
        
    }
}

export {Segment}