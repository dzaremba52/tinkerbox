
import { Actor } from './actor'
import * as BABYLON from 'babylonjs';
import { Path } from './path'
import { Node } from '../datastruct/node';
import { Segment } from './segment';
import { Machine } from '../basic/machine';
import { Graph } from 'src/k2/datastruct/graph';
import { Part } from 'src/k2/basic/part';

enum AnimationState {
    STARTING,
    RUNNING,
    PAUSED,
    STEPPING
}
class Animator {
    model: Actor;
    name: string;
    state: AnimationState;
    segment: Segment = null;
    machine: Machine;
    startAt: Part;
    speed: number;
    atEnd: boolean = false;
    part : Part;
    constructor(name: string, machine: Machine, model: Actor, startAt: Part) {
        this.name = name;
        this.machine = machine;
        this.model = model;
        this.startAt = startAt;
        this.state = AnimationState.STARTING;
        console.log('new animator',name,model,startAt);
    }

    start() {
        console.log('starting animation of ', this.name);
        this.speed = 0.1
        // this.graph = new Graph();
        // let mgraph = this.machine.graph;
        // mgraph.reset();
        // while (mgraph.hasNext(0)) {
        //     let n = mgraph.next(0);
        //     let p = n.data as RBSPart;
        //     if (p.hasSegment) {
        //         let s: Segment = p.getSegment();
        //         s.reset()
        //         this.graph.appendNode(new Node(s), 0);
        //         console.log("next ", n, p.name, p.getSegment());
        //     }
        // }
        // this.graph.reset();
        // this.graph.next(0)
        this.atEnd = false;
        this.part = this.startAt;
        this.segment = this.startAt.getSegment()
        let pos = this.segment.getStartPosition();
        console.log("start",this.model, this.model.part)
        this.model.part.setPosition(pos);
        console.log("..... speed :",this.speed)
    }
    step() {
        if ((this.segment != null) && !this.atEnd) {
            if (!this.segment.atEnd()) {
                //console.log('Animator ',this.name,"step",this.segment.getNextPosition(this.model.getCurrentPosition(), this.speed))
                this.speed = this.segment.computeSpeed(this.speed);
                this.model.part.setPosition(this.segment.getNextPosition(this.model.part.getPosition(), this.speed));
                let r = this.segment.amtToRotate(this.speed);
                //console.log("amount to rotate",r)
                let rot = new BABYLON.Vector3(0,0,r)
                this.model.part.rotate(rot)
            } else {
                //console.log('atEnd',this.model.position)
                if (this.part.children.length > 0) {
                    console.log('hasNext');
                    this.part = this.part.children[0] as Part;
                    this.segment = this.part.getSegment();
                    this.segment.reset();
                    console.log("..... speed :",this.speed)
                   // this.speed = 0;
                } else {
                    this.atEnd = true;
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
}

export { Animator, AnimationState }