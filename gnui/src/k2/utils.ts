import {Vector3} from 'babylonjs';
enum Axis {
    X, Y, Z
}
class UT {

    static PI180 = Math.PI/180;
    static PI = Math.PI;
    static PI2 = Math.PI/2;
    static C180P = 180/Math.PI;
    static R360 = Math.PI*2;
    static R180 = Math.PI;
    static R90 = Math.PI/2;

    static ToRad(d : number) : number {
        return d * this.PI180;
    }
    static ToRadIf(d : number) : number {
        if (d > Math.PI)
            return d * this.PI180;
        else
            return d;
    }
    static FromRad(r  : number) : number {
        return r * this.C180P;
    }
    /**
     * compute a point on the line from p1 to p2
     * this is d distance from p1
     */
    static pointOnLine(p1 : Vector3, p2 : Vector3, d : number) : Vector3 {
        let p = new Vector3();
        let t: Vector3 = p1.clone().subtract(p2).normalize().scale(d);
        return p1.subtract(t);
    }  
    
    /**
     * compute the distance between two points 
     */
    static distance(p1: Vector3, p2: Vector3) : number {
        return Math.sqrt(Math.pow(p1.x-p2.x,2)+Math.pow(p1.y-p2.y,2)+Math.pow(p1.z-p2.z,2))
    }

    static getNameAndIndex(machineName : string, token : string) {
        let s = token.split('.');
        let name = s[0];
        //if (!name.includes(machineName)) {
         //   name = machineName + '.' + name;
        //}
        let index = parseInt(s[1]);
        return {'name' : name, 'index' : index};
    }
    static getColorFromHex(hex : string) : BABYLON.Color3 {
        console.log("getColor",hex,hex.slice(1,3),hex.slice(3,5))
        let r = 0;
        let g = 0;
        let b = 0;
        if (hex != null) {
            r = parseInt(hex.slice(1,3), 16) /255.0;
            g = parseInt(hex.slice(3,5), 16) /255.0;
            b = parseInt(hex.slice(5,7), 16) /255.0;
        }
        console.log("r,g,b",r,g,b);
        return new BABYLON.Color3(r,g,b);
    }

    static getColorFromObject(color: Object) : BABYLON.Color3{
        if (color == null) {
            return UT.getColorFromHex('#ffffff')
        }
        if (typeof color === 'string') {
            return UT.getColorFromHex(color)
        }
        let c3 = new BABYLON.Color3(color['r'],color['g'],color['b'])
        return c3;
   
    }
}
export {UT, Axis}
