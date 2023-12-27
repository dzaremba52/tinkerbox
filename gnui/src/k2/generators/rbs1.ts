import * as BABYLON from 'babylonjs';
import { SceneGenerator } from "./scenegenerator";
import {RBSBall} from "../rbs/parts/ball"
import {RBSStraight} from "../rbs/parts/straight"
import {Beam} from "../gap/beam"
class RBS1 extends SceneGenerator {

    constructor() {
        super('RBS1')
    }

    execute(scene: BABYLON.Scene) {
       let ball = new RBSBall("b1","ball",0.65,'red.jpeg',scene);
       let st = new RBSStraight('s1','straight',16,0.125,1.5,scene)
    } 
}
export {RBS1}