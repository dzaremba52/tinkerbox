
import {Simulator} from "./simulator"

enum EngineState {
    STARTING,
    IDLE,
    RUNNING,
    STOPPED
}
class Engine {
    static instance : Engine= null;

    state : EngineState = EngineState.STOPPED;
    simulators : Simulator[] = [];
    stride : number = 10;
    count : number = 0;
    tc : number = 1;
    private constructor() {
    }

    public static getInstance() : Engine {
        if (Engine.instance == null) {
            Engine.instance = new Engine();
        }
        return Engine.instance;
    }

    run() {
        console.log("run")
        this.state = EngineState.RUNNING;
    
        
    }

    start() {
        this.state = EngineState.STARTING;     
        this.simulators.forEach((anim) => {    
            anim.start()
            }  
        )

    }
    addSimulator(anim : Simulator) {
        this.simulators.push(anim);
    }

    step(forced: boolean) {
        //console.log("step")
        if (forced || (this.state == EngineState.RUNNING )) {
            this.count = 0;
            this.simulators.forEach((anim) => {    
                anim.step()
                }  
            )
        }  
        this.count++;
    }

    stop() {
        this.state = EngineState.STOPPED;
    }

    isRunning() : boolean {
        return this.state == EngineState.RUNNING
    }

    tick() {
        this.tc++;
        if (this.state == EngineState.RUNNING) {
            this.step(true);
        }
    }
 }

export {Engine, EngineState}