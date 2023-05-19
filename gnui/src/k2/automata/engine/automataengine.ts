
 import {Motor} from './motor'
enum AutomataState {
    NEW,
    STARTING,
    STEPPING,
    RUNNING,
    STOPPED
}
class AutomataEngine {
    static instance : AutomataEngine= null;

    state : AutomataState = AutomataState.RUNNING;
    motors : Map<string, Motor>;
    count : number = 0;
    private constructor() {
        this.motors = new Map<string, Motor>();
    }

    removeMotors() {
        this.motors.clear();
    }
    addMotor(id : string, m : Motor) {
        this.motors.set(id, m);
    }
    public static getInstance() : AutomataEngine {
        if (AutomataEngine.instance == null) {
            AutomataEngine.instance = new AutomataEngine();
        }
        return AutomataEngine.instance;
    }

    run() {
        console.log("run")
        this.state = AutomataState.RUNNING;
    
        
    }

    
    start() {
        this.state = AutomataState.STARTING;     


    }

      

    step(forced: boolean) {
        //console.log("step")
        if (forced || (this.state == AutomataState.RUNNING )) {
            //console.log('autoengine',this.count)
            this.count = 0;
            this.motors.forEach((motor) => {    
               // console.log('motor',motor.state)
                if (forced || motor.state == AutomataState.RUNNING) {
                    motor.step()
                }
               }  
            )
        }  
        this.count++;
    }

    stop() {
        this.state = AutomataState.STOPPED;
    }

    isRunning() : boolean {
        return this.state == AutomataState.RUNNING
    }

    tick() {
        //console.log('automataengine tick')
        if (this.state == AutomataState.RUNNING) {
            this.step(false);
        }
    }
 }

export {AutomataEngine, AutomataState}