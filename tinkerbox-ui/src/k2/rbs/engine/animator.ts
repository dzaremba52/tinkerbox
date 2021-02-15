import {Part, PartType} from '../../basic/part';
import {Movable} from './moveable'
import * as BABYLON from 'babylonjs';
import {Path} from './path'
import { Nodes } from '../node';
import { Segment } from './segment';

enum AnimationState {
    STARTING,
    RUNNING,
    PAUSED,
    STEPPING
}
class Animator {
    model : Movable;
    speed : number;
    name : string;
    state : AnimationState;
    position: BABYLON.Vector3;
    path : Path;
    node : Nodes;
    segment : Segment;

    constructor(name : string, path : Path, model : Movable, speed : number) {
        this.name = name;
        this.path = path;
        this.model = model;
        this.speed = speed;
        this.state = AnimationState.STARTING;

    }

    start() {
        console.log('starting animation of ',this.name);
        this.node = this.path.root;
        this.segment = this.node.data;
        this.model.moveTo(this.segment.getStartPosition());
    }
    step(stride : number) {
        //console.log('Animator ',this.name,"step",stride)
    }
    setSpeed(n : number) {
        this.speed = n;
    }
    setPosition(v : BABYLON.Vector3) : void{
        this.position = v;
 
    }
    setState(s : AnimationState) {
        this.state = s;
      //  console.log(this.name, 'State:',this.state.valueOf());
    }
    getState() : AnimationState {
        return this.state;
    }
}

export {Animator, AnimationState}