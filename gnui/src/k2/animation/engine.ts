
import {Animator} from './animator'

enum AnimationState {
    STARTING,
    IDLE,
    RUNNING,
    STOPPED
}
class AnimationEngine {
    static instance : AnimationEngine= null;

    state : AnimationState = AnimationState.STOPPED;
    animations : Animator[] = [];
    stride : number = 10;
    count : number = 0;
    tc : number = 1;
    private constructor() {
    }

    public static getInstance() : AnimationEngine {
        if (AnimationEngine.instance == null) {
            AnimationEngine.instance = new AnimationEngine();
        }
        return AnimationEngine.instance;
    }

    run() {
        console.log("run")
        this.state = AnimationState.RUNNING;
        this.animations.forEach((anim) => {    
            anim.step()
            }  
        )   
        
    }

    start() {
        this.state = AnimationState.STARTING;     
        this.animations.forEach((anim) => {    
            anim.start()
            }  
        )

    }
    addAnimator(anim : Animator) {
        this.animations.push(anim);
    }

    getAnimations() :  Animator[] {
        return this.animations;
    }
    
    step(forced: boolean) {
        //console.log("step")
        if (forced || (this.state == AnimationState.RUNNING )) {
            this.count = 0;
            this.animations.forEach((anim) => {    
                anim.step()
                }  
            )
        }  
        this.count++;
    }

    stop() {
  
        this.state = AnimationState.STOPPED;
        this.animations.forEach((anim) => {    
            anim.stop()
            }  
        )
    }

    isRunning() : boolean {
        return this.state == AnimationState.RUNNING
    }

    tick() {
        this.tc++;
        if (this.state == AnimationState.RUNNING) {
            this.step(true);
        }
    }
 }

export {AnimationEngine, AnimationState}