import {Vector3} from 'babylonjs';
class U {

    static convertToVector(s : string) : Vector3 {
        let x = 0;
        let y = 0;
        let z = 0;
        return new Vector3(x,y,z);
    }
 
    static convertToNumberArray(s : string) : number[]{
 
        var numbs = s.split(",");
        let x = parseFloat(numbs[0]);
        let y = parseFloat(numbs[1]);
        let z = parseFloat(numbs[2]);
        let number : number[] = [x,y,z];
        return number;
    }

    static convertVectorToString(v: Vector3) : string {
        return v[0].toString()+","+v[1].toString()+","+v[2].toString();
    }

    static convertNumArrayToString(n : number[]) : string {
        var s:string = "";

        for (var i: number = 0; i < n.length; i++) {
            if (i > 0) {
                s = s +",";
            }
            s = s + n[i].toString();

        }
        return s;
    }

 
}
export {U}