import {Part, PartType} from '../part/part'
import * as BABYLON from 'babylonjs'; 
import {Animator} from './animator'


class Actor {
 
    SDIV = 50;
    speed : number;
    part : Part;
    animator: Animator;
    constructor(p : Part) {

       this.part = p;
       this.speed = 0.1;
    }
    setAnimator(a : Animator) {
      this.animator = a;

    }
    setPosition(v : BABYLON.Vector3) {
      this.part.setPosition(v);
    }
    setRotation(v : BABYLON.Vector3) {
      this.part.setRotation(v);
    }
    getPosition() : BABYLON.Vector3 {
      return this.part.position;
    }
    getSpeed() : number {
      return this.speed;
    }
    computeNewSpeed(oldPos : BABYLON.Vector3) {
      let dy = oldPos.y - this.part.getPosition().y;
      let sd = (dy/this.SDIV);
      this.speed = this.speed + sd;
      //console.log("new Y:"+this.part.getPosition().y+" old Y:"+oldPos.y+" Speed delta:"+sd+" speed:"+this.speed);
    }
 }

export {Actor}