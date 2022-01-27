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
 

 
}
export {U}