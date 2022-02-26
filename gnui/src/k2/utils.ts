import {Vector3} from 'babylonjs';
enum Axis {
    X, Y, Z
}
class UT {

    static PI180 = Math.PI/180;
    static PI = Math.PI;
    static PI2 = Math.PI/2;
    static ToRad(d : number) : number {
        return d * this.PI180;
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
}
export {UT, Axis}
