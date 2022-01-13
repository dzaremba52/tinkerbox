
import { Actor } from './actor'
import * as BABYLON from 'babylonjs';
import { Path } from './path'
import { Node } from '../../datastruct/node';
import { Segment } from '../segments/segment';
import { Machine } from '../../basic/machine';
import { Graph } from 'src/k2/datastruct/graph';
import { RBSPart } from '../parts/rbspart'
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
    startAt: RBSPart;
    speed: number;
    atEnd: boolean = false;
    part : RBSPart;
    constructor(name: string, machine: Machine, model: Actor, startAt: RBSPart) {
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
        this.model.moveTo(pos);
        console.log("..... speed :",this.speed)
    }
    step() {
        if ((this.segment != null) && !this.atEnd) {
            if (!this.segment.atEnd()) {
                //console.log('Animator ',this.name,"step",this.segment.getNextPosition(this.model.getCurrentPosition(), this.speed))
                this.speed = this.segment.computeSpeed(this.speed);
                this.model.moveTo(this.segment.getNextPosition(this.model.getCurrentPosition(), this.speed));
                let r = this.segment.amtToRotate(this.speed);
                this.model.rotate(r)
            } else {
                console.log('atEnd',this.model.position)
                if (this.part.children.length > 0) {
                    console.log('hasNext');
                    this.part = this.part.children[0] as RBSPart;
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