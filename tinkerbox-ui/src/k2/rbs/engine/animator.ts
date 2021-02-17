 
import {Actor} from './actor'
import * as BABYLON from 'babylonjs';
import {Path} from './path'
import { Node } from '../../datastruct/node';
import { Segment } from './segment';
import {Machine} from '../../basic/machine';
import { Graph } from 'src/k2/datastruct/graph';
import {RBSPart} from '../parts/rbspart'
enum AnimationState {
    STARTING,
    RUNNING,
    PAUSED,
    STEPPING
}
class Animator {
    model : Actor;
    name : string;
    state : AnimationState;
    position: BABYLON.Vector3;
    path : Path;
    segment : Segment;
    machine : Machine;
    graph : Graph;
    endSegment : boolean;
    constructor(name : string, machine : Machine, model : Actor) {
        this.name = name;
        this.machine = machine;
        this.path = null;
        this.model = model;
        this.state = AnimationState.STARTING;

    }

    start() {
        console.log('starting animation of ',this.name);
        this.graph = new Graph();
        let mgraph = this.machine.graph;
        mgraph.reset();
        while (mgraph.hasNext(0)) {
            let n = mgraph.next(0);
            let p = n.data as RBSPart;
            if (p.hasSegment) {
                let s : Segment = p.getSegment();
                s.computePoints(10);
                this.graph.appendNode(new Node(s),0);
                //console.log("next ",n,p.name,p.getSegment());
            }
        } 
        this.segment = this.graph.root.data as Segment;
        let pos = this.segment.getStartPosition();
        this.model.moveTo(pos);
        this.model.startSegment(this.segment.getPoints());
        console.log('startPos',pos)
        this.endSegment = false;
    }
    step() {
         if (!this.endSegment) {
            console.log('Animator ',this.name,"step")
             this.endSegment = this.model.step()
         }
        //console.log('Animator ',this.name,"step")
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