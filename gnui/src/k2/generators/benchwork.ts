import * as BABYLON from 'babylonjs';
import { SceneGenerator } from "./scenegenerator";
import {TwoByX} from '../lumber/twobyx'
import {Plywood} from '../lumber/plywood' 
import {Floor} from '../floorplan/floor'
import {Cuboid} from "../basic/cuboid";
class Benchwork extends SceneGenerator {

    constructor() {
        super('RBS1')
    }

    execute(scene: BABYLON.Scene) {

       this.floor_grid(222,185,10,scene)

       let t1 = this.make_table(62,47,70,scene);
        t1.position  = new BABYLON.Vector3(60,0,20)
        t1.rotation  = new BABYLON.Vector3(0,-1.57/2,0)
        let t2 = this.make_table(35,47,51,scene);
        t2.position  = new BABYLON.Vector3(90,0,-65)

        let t3 = this.make_table(25,47,40,scene);
        t3.position  = new BABYLON.Vector3(51,0,-79)
        t3.rotation  = new BABYLON.Vector3(0,1.57,0)     


        let t4 = this.make_table(36,47,100,scene);
        t4.position  = new BABYLON.Vector3(-21,0,-75)
        t4.rotation  = new BABYLON.Vector3(0,1.57,0)     

        let t5 = this.make_table(28,47,96,scene);
        t5.position  = new BABYLON.Vector3(-93,0,-44)
       // t4.rotation  = new BABYLON.Vector3(0,1.57,0)
       
       let t6 = this.make_table(54,47,65,scene);
       t6.position  = new BABYLON.Vector3(-73,0,43)



   //     let t3 = this.make_table(62,47,70,scene);
    //    t3.position  = new BABYLON.Vector3(20,0,0)

    } 


    make_table(w: number, h: number, l: number,  scene: BABYLON.Scene) :  BABYLON.Mesh {
        let mesh = BABYLON.MeshBuilder.CreateBox("1", {height: 0.2, width: l, depth: w},scene)
        mesh.visibility = 0;
        let m1 :BABYLON.Mesh = this.make_rail(w,h,l,scene);
        m1.position = new BABYLON.Vector3(0,0,l/2);
        mesh.addChild(m1);
        let m2 :BABYLON.Mesh = this.make_rail(w,h,l,scene);
        m2.position = new BABYLON.Vector3(0,0,-l/2);
        mesh.addChild(m2);

        let s1 = new TwoByX("1","R",3.5,1.5,l,scene); 
        s1.setPosition(new BABYLON.Vector3((w/2)-1.75,h-1.5,0));
        mesh.addChild(s1.mesh);
 
        let s2 = new TwoByX("1","R",3.5,1.5,l,scene);
        s2.setPosition(new BABYLON.Vector3((-w/2)+1.75,h-1.5,0));
        mesh.addChild(s2.mesh);
  
        let s3 = new TwoByX("1","R",3.5,1.5,l,scene); 
        s3.setPosition(new BABYLON.Vector3((w/2)-1.75,24-1.5,0));
        mesh.addChild(s3.mesh);
 
        let s4 = new TwoByX("1","R",3.5,1.5,l,scene);
        s4.setPosition(new BABYLON.Vector3((-w/2)+1.75,24-1.5,0));
        mesh.addChild(s4.mesh);
        return mesh;

    }

    make_rail(w: number, h: number, l: number,  scene: BABYLON.Scene) :  BABYLON.Mesh {
        let mesh = BABYLON.MeshBuilder.CreateBox("1", {height: 0.2, width: l, depth: w},scene)
        mesh.visibility = 0;
 
        let l1 = new TwoByX("1","R",3.5,1.5,h-1.5,scene);
        l1.setRotation(new BABYLON.Vector3(1.57,1.57,0))
        l1.setPosition(new BABYLON.Vector3((w/2)-0.75,h/2,0));
        mesh.addChild(l1.mesh);
        let l2 = new TwoByX("1","R",3.5,1.5,h-1.5,scene);
        l2.setRotation(new BABYLON.Vector3(1.57,1.57,0))
        l2.setPosition(new BABYLON.Vector3((-w/2)+0.75,h/2,0));
        mesh.addChild(l2.mesh);

        let l3 = new TwoByX("1","R",3.5,1.5,w,scene);
        l3.setRotation(new BABYLON.Vector3(0,1.57,0))
        l3.setPosition(new BABYLON.Vector3(0,h,0));
        mesh.addChild(l3.mesh);

        let l4 = new TwoByX("1","R",3.5,1.5,w-3,scene);
        l4.setRotation(new BABYLON.Vector3(0,1.57,0))
        l4.setPosition(new BABYLON.Vector3(0,24,0));
         mesh.addChild(l4.mesh);

         return mesh;

    }


    floor_grid(w: number, l : number, s: number,  scene: BABYLON.Scene) {
        var mylines = [];
        let c = l /s;
        let start = w/2;
        let end = -w/2;
        var line;
        console.log(start,end)
        while (start  > end) {
            console.log(start,end)
            line = [new BABYLON.Vector3(start,0,-l/2), new BABYLON.Vector3(start,0,l/2)];
            //line = [new BABYLON.Vector3(-w,0,start), new BABYLON.Vector3(w,0,start)];

            mylines.push(line);
            start -= s;
        }

        start = l/2;
        end = -l/2;
        while (start  > end) {
            console.log(start,end)
            line = [new BABYLON.Vector3(-w/2,0,start), new BABYLON.Vector3(w/2,0,start)];
           // line = [new BABYLON.Vector3(start,0,-l), new BABYLON.Vector3(start,0,l)];

            mylines.push(line);
            start -= s;
        }

        let mesh = BABYLON.MeshBuilder.CreateLineSystem("linesystem", {lines: mylines},scene)
        mesh.color = new BABYLON.Color3(.2, .2, .2);
       
    }
}
export {Benchwork}