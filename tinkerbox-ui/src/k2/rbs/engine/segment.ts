import * as BABYLON from 'babylonjs';

class Segment {
    points : number = 0;
    index : number = 0;
    speed : number = 1;
    numPoints() : number {
        return this.points;
    }

    reset() {
        this.index = 0;
    }

    setSpeed(s : number) {
        this.speed = s;
    }

    hasMore() : boolean {
        return this.index < this.points;
    }
    nextDelta() : BABYLON.Vector3 {
        let delta = new BABYLON.Vector3(0,0,0);
        return delta;
    }

    getStartPosition() : BABYLON.Vector3 {
        return new BABYLON.Vector3(0,0,0);
    }
    computePoints() {
        
    }
}

export {Segment}