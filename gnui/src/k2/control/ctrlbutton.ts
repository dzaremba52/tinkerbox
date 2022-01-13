import * as BABYLON from 'babylonjs';
import * as GUI from 'babylonjs-gui';
import { Engine } from '../engine';
import {CameraControl} from './cameracontrol';
enum ButtonType {
    PLUS,
    MINUS
}
var plusButton : ControlButton = null;
var minusButton : ControlButton = null;
var isTimeout : Boolean = false;
var btype: ButtonType = ButtonType.PLUS;
class ControlButton {
    control: CameraControl;
    engine: Engine;
    mesh: BABYLON.Mesh;
    type: ButtonType;
    isTimeout: boolean = false;
    name : string = null;
    text : string = null;
    topPos : number = 0;
    constructor(gui:GUI.AdvancedDynamicTexture, type : ButtonType, control : CameraControl, engine : Engine, scene: BABYLON.Scene) {
        this.control = control;
        this.engine = engine;
        let size = 0.25;
        this.type = type;
        if (type == ButtonType.PLUS) {
            plusButton = this;
            this.name = "plus";
            this.text = "+"
            this.topPos = -250;
        } else {
            minusButton = this;
            this.name = "minus";
            this.text = "-"
            this.topPos = -200;
        }


        var button:GUI.Button = GUI.Button.CreateSimpleButton(this.name, this.text); 
        button.width = 0.02;
        button.height = "40px";
        //button.background = "brown";
        button.left = -790;
        button.top = this.topPos;
        button.onPointerDownObservable.add(function(event) {
            isTimeout = true;
            btype = type;
            let timer = setTimeout(function tick(event)
            {
              let ctrl = btype == ButtonType.PLUS ?
                plusButton.control:
                minusButton.control;
              ctrl.zoomCamera(btype == ButtonType.PLUS);  
              if (isTimeout) {
                timer = setTimeout(tick,100 );
           }           
        },100,btype);
        });
        button.onPointerUpObservable.add(function(this) {
            isTimeout = false;
        });
        gui.addControl(button);
/**
        button = GUI.Button.CreateSimpleButton("plus","-"); 
        button.width = 0.02;
        button.height = "40px";
        button.background = "brown";
        button.left = -790;
        button.top = -200;
        button.onPointerDownObservable.add(function(event) {
            isTimeout = true;
            btype = ButtonType.MINUS;
            console.log("minus down")
            let timer = setTimeout(function tick(event)
            {
              let ctrl = btype == ButtonType.PLUS ?
                plusButton.control:
                minusButton.control;
              ctrl.zoomCamera(btype == ButtonType.PLUS);  
              if (isTimeout) {
                timer = setTimeout(tick,100 );
           }           
        },100,btype);
        });
        button.onPointerUpObservable.add(function(this) {
            isTimeout = false;
        });
        gui.addControl(button);
        */
   }
}

export {ControlButton, ButtonType}