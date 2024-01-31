
import {EngineState} from "./engine"
class Simulator {

    name: String;
    state: EngineState;
    constructor(name : String) {
        this.name = name;
        this.state = EngineState.STOPPED;
    }
    start() {
        this.state = EngineState.STARTING;
    }
    run() {
        this.state = EngineState.RUNNING;
    }
    stop() {
        this.state = EngineState.STARTING;
    }
    step() {
        
    }
}

export {Simulator}