import {RU, Axis} from '../rbsutils'
import {Animator} from './animator'
enum RBSEngineState {
    STARTING,
    IDLE,
    RUNNING,
    STOPPED
}
class RBSEngine {
    static instance : RBSEngine= null;

    state : RBSEngineState = RBSEngineState.STOPPED;
    animations : Animator[] = [];
    stride : number = 10;
    count : number = 0;

    private constructor() {
    }

    public static getInstance() : RBSEngine {
        if (RBSEngine.instance == null) {
            RBSEngine.instance = new RBSEngine();
        }
        return RBSEngine.instance;
    }

    run() {
        this.state = RBSEngineState.RUNNING;
    }

    start() {
        this.state = RBSEngineState.STARTING;     
        this.animations.forEach((anim) => {    
            anim.start()
            }  
        )
        this.state = RBSEngineState.RUNNING;
    }
    addAnimator(anim : Animator) {
        this.animations.push(anim);
    }

    step(forced: boolean) {
        if (forced || (this.state == RBSEngineState.RUNNING &&  this.count >= this.stride)) {
            //console.log('rbsEngine in stride')
            this.count = 0;
            this.animations.forEach((anim) => {    
                anim.step(1)
                }  
            )
        }  
        this.count++;
    }

    stop() {
        this.state = RBSEngineState.STOPPED;
    }
}

export {RBSEngine, RBSEngineState}