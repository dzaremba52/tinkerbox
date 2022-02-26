import {Part} from '../app/domain/Part'
import * as BABYLON from 'babylonjs';
import * as K2  from './'

class ConnectEngine {

    static connect(to : Part, from : Part) {
        console.log('connect',from,'to',to);
    }
}

export {ConnectEngine}