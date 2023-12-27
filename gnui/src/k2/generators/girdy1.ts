import * as BABYLON from 'babylonjs';
import { SceneGenerator } from "./scenegenerator";
import {Base} from "../gap/base"
import {Column} from "../gap/column"
import {Beam} from "../gap/beam"
class Girdy1 extends SceneGenerator {

    constructor() {
        super('girdy1')
    }

    execute(scene: BABYLON.Scene) {
        let base = new Base("b1","base",110,110,1,"#178217",scene);
        for (let i = 0; i < 10; i++) {
            this.createFloor(2,i*8,13, 16,20,scene);
        }
        for (let i = 0; i < 10; i++) {
            this.createFloor(2,i*8,13, 16,-20,scene);
        }
        for (let i = 0; i < 10; i++) {
            this.createFloor(2,i*8,13, -36,-20,scene);
        }
        for (let i = 0; i < 10; i++) {
            this.createFloor(2,i*8,13, -36,20,scene);
        }

        for (let i = 0; i < 2; i++) {
            this.createFloor(2,(i*8)+48,13, -10,20,scene);
        }
    }   

    execute2(scene: BABYLON.Scene) {
        let base = new Base("b1","base",110,110,1,"#178217",scene);
        for (let i = 0; i < 20; i++) {
            this.createFloor(2,i*8,13, 20,20,scene);
        }
    }   

    createFloor(s: number, h: number, gw:number,x:number, z:number,scene: BABYLON.Scene) {
        for (let i = 0; i <= s; i++) {
            for (let j = 0; j <= s; j++) {
                let c = new Column("c1","Col1",8,"#0000FF",scene);
              
                c.setPosition(new BABYLON.Vector3((i*gw)+x,h+4,(j*gw)+z))
            }
        }
        for (let i = 0; i < s; i++) {
            for (let j = 0; j <= s; j++) {
                let b = new Beam("cb","Beam1",gw,"#FF0000",scene);
              
                b.setPosition(new BABYLON.Vector3((i*gw)+x+(gw/2),h+8,(j*gw)+z))
            }
        }
        for (let i = 0; i <= s; i++) {
            for (let j = 0; j < s; j++) {
                let b = new Beam("cb","Beam1",gw,"#FF0000",scene);
                b.setRotation(new BABYLON.Vector3(0,1.57,0))
                b.setPosition(new BABYLON.Vector3((i*gw)+x,h+8,(j*gw)+z+(gw/2)))
            }
        }
    }
    createFloor2(h: number, scene: BABYLON.Scene) {
        for (let i = 0; i <= 10; i++) {
            for (let j = 0; j <= 10; j++) {
                let c = new Column("c1","Col1",8,"#0000FF",scene);
              
                c.setPosition(new BABYLON.Vector3((i*10)-50,h+4,(j*10)-50))
            }
        }
        for (let i = 0; i < 10; i++) {
            for (let j = 0; j <= 10; j++) {
                let b = new Beam("cb","Beam1",10,"#FF0000",scene);
              
                b.setPosition(new BABYLON.Vector3((i*10)-50+5,h+8,(j*10)-50))
            }
        }
        for (let i = 0; i <= 10; i++) {
            for (let j = 0; j < 10; j++) {
                let b = new Beam("cb","Beam1",10,"#FF0000",scene);
                b.setRotation(new BABYLON.Vector3(0,1.57,0))
                b.setPosition(new BABYLON.Vector3((i*10)-50,h+8,(j*10)-50+5))
            }
        }
    }
}
export {Girdy1}