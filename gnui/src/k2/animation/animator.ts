
import { Actor } from './actor'
import * as BABYLON from 'babylonjs';
import { Path } from './path'
import { Node } from '../datastruct/node';
import { Segment } from './segment';
import { Machine } from '../machine/machine';

import { Part } from 'src/k2/part/part';
import {RBSPart} from 'src/k2/rbs/parts/rbspart'

enum AnimationState {
    STARTING,
    RUNNING,
    PAUSED,
    STEPPING
}
class Animator   {
    actor: Actor;
    name: string;
    state: AnimationState;
    segment: Segment = null;
    startAt: Part;
    atEnd: boolean = false; 
    part : Part;
    speed: Number;
    constructor(name: string, machine: Machine, model: Actor, startAt: Part) {
   
        this.name = name;
        this.actor = model;
        this.startAt = startAt;
        //this.state = AnimationState.STARTING;
        this.speed = 10;
        this.actor.setAnimator(this);
        console.log('new animator',name,model,startAt);
    }

    start() {
        console.log('starting animation of ', this.name);
        this.atEnd = false;
        this.part = this.startAt;
        this.segment = this.startAt.getSegment()
        let pos = this.segment.getStartPosition();
        console.log("start",this.actor.part)
        this.actor.setPosition(pos);
    }
    step() {
        console.log("step")
        if ((this.segment != null) && !this.atEnd) {
            if (!this.segment.atEnd()) {
                let pos = this.actor.getPosition().clone();
                let speed = this.actor.getSpeed()
                this.actor.setPosition(this.segment.getNextPosition(pos, speed));
                let rot = this.segment.getRotation(pos, speed);
                this.actor.part.mesh.addRotation(rot._x, rot._y, rot._z)
                //this.actor.setRotation(this.segment.getRotation(pos, speed));
                this.actor.computeNewSpeed(pos);
            } else {
                console.log('atEnd')
                if (true) {
                   let p = this.part as RBSPart;
                    if (p.connections.length > 0) {
                        console.log('connections hasNext');
                        this.part = p.connections[0].part
                        this.segment = this.part.getSegment();
                        this.segment.reset();
                    // this.speed = 0;
                    } else {
                        this.atEnd = true;
                    }
                } else {
                    if (this.part.children.length > 0) {
                        console.log('hasNext');
                        this.part = this.part.children[0] as Part;
                        this.segment = this.part.getSegment();
                        this.segment.reset();
                    // this.speed = 0;
                    } else {
                        this.atEnd = true;
                    }
            }
            }
        }
    }


    setState(s: AnimationState) {
        this.state = s;
        //  console.log(this.name, 'State:',this.state.valueOf());
    }
    getState(): AnimationState {
       
        return this.state;
    }
    stop() {
        
    }
}

export { Animator, AnimationState }