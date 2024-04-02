import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import {ConnectorService} from '../connector.service';
import {Catalog, CatalogItem} from '../domain/CatalogItem'
import { CatalogService } from '../catalog/catalog.service'
import {PartFactory} from '../../k2/part/part.factory'
import {Part} from '../../k2/part/part'
import {UT, Axis} from '../../k2/utils'
import * as BABYLON from 'babylonjs';
import { Motor } from 'src/k2/automata/engine/motor';
import { AutomataEngine, AutomataState} from 'src/k2/automata/engine/automataengine';
import {Machine} from "../../k2/machine/machine"

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css'],
  encapsulation: ViewEncapsulation.None
})
export class SidebarComponent implements OnInit {
  opened = true;
  selected ="RBS"
  parts : CatalogItem [] =null;
  filtered : CatalogItem[] = [];
  openFields : string[] = [];
  model_name = "MODEL";
  model : CatalogItem = null;
  pos : number[] = [0,0,0];
  rot : number[] = [0,0,0]
  fd_width = 8
  fd_color = "red"
  fd_length = 12;
  fd_radius =1.25
  fd_radius2 = 0.5;
  fd_height = 1
  fd_degrees = 90;
  fd_diameter = 1.5;
  fd_pegs = 12;
  fd_peglength = 1;
  fd_pegradius = 1;
  fd_sprokets = 8;
  fd_dy = 1;
  fd_dr = 1;
  fd_bumps = 5;
  fd_type : string;
  fd_axis: string = "Y";
  fd_image : string = "red"
  showAxis : boolean = false;
  showGrid : boolean = true;
  grid_dimension : number = 60;
  grid_size : number = 5;
  grid_axis ="Y"
  containers = ["cat-container","view-container","exec-container"];
  buttons = ["modelButton","viewButton","execButton"  ]
  axis =["xaxis","yaxis","zaxis"]
  position_x = 40;
  position_y = 0;
  position_z = 0;
  look_x = 0;
  look_y = 0;
  look_z = 0;
  id : number = 1;
  motors : Motor[] = [];
 
  speed: number[] = [];
  direction: boolean[] = [];
  constructor(private connect: ConnectorService, private catalog: CatalogService) { 

  }

  ngOnInit(): void {
    this.openModels();
    if (this.parts == null) { 
      this.populateCatalog(); 
    }

    this.updateFiltered(this.selected);
    this.connect.engine.getCamera().addMotionCallback(() => {
      let camera = this.connect.engine.getCamera();
      let pos = camera.getPosition();
      this.position_x = pos.x;
      this.position_y = pos.y;
      this.position_z = pos.z;
      //console.log('Vew changed',pos)
    });
    this.connect.sidebar = this;
  }

  lookChange() {
    const newTarget : BABYLON.Vector3 = new BABYLON.Vector3(this.look_x, this.look_y, this.look_z);
    this.connect.engine.getCamera().setLookAt(newTarget)
  }
  posChange() {
   
    const newPosition : BABYLON.Vector3 = new BABYLON.Vector3(this.position_x, this.position_y, this.position_z);
    this.connect.engine.getCamera().setPosition(newPosition)
  }
  applyToView() {
    let axis: Axis = Axis.Y;
    if (this.grid_axis == "X") 
      axis = Axis.X;
    else if (this.grid_axis == "Z")
      axis = Axis.Z;
    this.connect.engine.showGridWithParams(this.showGrid,this.grid_dimension, this.grid_size, axis)
  }
  createModel() {
    var args = [];
    args.push(this.id);
    this.id++;
    args.push(this.model.name);
    for (var field of this.model.fields) {
      console.log("field",field.value)
      args.push(this[field.htmlId]);
      field.value = this[field.htmlId];
    }
 
    args.push(this.connect.engine.scene);

    const part: Part = PartFactory.createModel(this.model, this.connect.engine.scene, args,this.model.fields, this.pos, this.rot);
    this.connect.engine.machine.addPart(part);
    if (part instanceof Motor) {
      this.addMotor(part as Motor);
     
    }
  }
  removeMotors() {
    this.motors = [];
 
  }

  newMachineLoaded(machine : Machine) {
    console.log("New machine added",machine.name)
    this.removeMotors();
    let motors : Part[] = machine.getMotors();
    for (var m of motors) {
      this.addMotor(m as Motor)
    }

  }
   addMotor(part : Motor) {
    console.log('adding motor ',part.className);
    this.motors.push(part)
    this.setExecButtons(this.motors.length-1,true,false,false,false) 
    this.speed.push(1)
    this.direction.push(true)

   }

  toggleSide(): void {
    if (this.opened) {
      this.closeSide();
      this.opened = false;
    } else {
      this.openSide();
      this.opened = true;
    }
  }
  closeSide(): void {
    const sb = document.getElementById("sidebar")
    if (sb) {
      sb.style.width="10px";
      sb.style.gridTemplateColumns = "8px"
    } 
    const sc = document.getElementById("sideContainer")
    if (sc) sc.style.display="none"    
    const ra = document.getElementById("right-arrow")
    if (ra) ra.style.display="block";
    const la = document.getElementById("left-arrow")
    if (la) la.style.display="none";
  }

  openSide() {
    const sb = document.getElementById("sidebar")
    if (sb) {
      sb.style.width="180px"
      sb.style.gridTemplateColumns = "180px 8px";
    }
    const sc = document.getElementById("sideContainer")
    if (sc) sc.style.display="block"  
    const ra = document.getElementById("right-arrow")
    if (ra) ra.style.display="none";
    const la = document.getElementById("left-arrow")
    if (la) la.style.display="block";
  }

  updateButtons(close1, close2, open): void {
    //console.log(this.containers[close1], this.containers[close2], this.containers[open])
    let sb = document.getElementById(this.containers[close1])
    if (sb) 
      sb.style.display="none"
    sb = document.getElementById(this.containers[close2])
    if (sb) 
      sb.style.display="none"
    sb = document.getElementById(this.containers[open])
    if (sb) 
        sb.style.display="block"    
    let eb = document.getElementById(this.buttons[close1])
    if (eb)
          eb.style.backgroundColor = "rgb(240,240,240)"
    eb = document.getElementById(this.buttons[close2])
    if (eb)
          eb.style.backgroundColor = "rgb(240,240,240)"
    eb = document.getElementById(this.buttons[open])
    if (eb)
        eb.style.backgroundColor = "rgb(156,226,243)"
                  
  }
  openModels(): void {
    this.updateButtons(1,2,0);
  }

  openExecution(): void {
    this.updateButtons(0,1,2);
  }

  openView(): void {
    this.updateButtons(0,2,1);

  }
  updateAxis(un1, un2, selected) {
    let img = document.getElementById(this.axis[un1]);
    if (img) 
      img.style.opacity = "0.2"
    img = document.getElementById(this.axis[un2]);
    if (img) 
      img.style.opacity = "0.2"
    img = document.getElementById(this.axis[selected]);
      if (img) 
        img.style.opacity = "1.0"
  }
  xaxis() : void {
    this.connect.engine.axis = "X";
    this.connect.engine.getCamera().setAxis(Axis.X);
    this.updateAxis(1,2,0)

  }
  yaxis() : void {
    this.connect.engine.axis = "Y";
    this.connect.engine.getCamera().setAxis(Axis.Y)
    this.updateAxis(0,2,1)
  }

  zaxis() : void {
    this.connect.engine.axis = "Z";
    this.connect.engine.getCamera().setAxis(Axis.Z)
    this.updateAxis(0,1,2);

  }
  onChange(event):void {
    const group = event.target.value;
    this.selected = group;
    console.log(event.target.value)
    this.updateFiltered(group)
  }

 /** loadGroup(group): void {
    this.updateFiltered(group)
    
    const mg = document.getElementById("model-grid")
    if (mg) {
      var data = ""
      for (var part of this.filtered) {
        data = data + '<img src="assets/'+part.smallImage+'" class="model-image" onclick="modelClick($event)" style="height:50px ;margin-left:8px; cursor:pointer">'
      }
      mg.innerHTML=data;
      console.log(data)
    }
    
  }*/

  modelClick(event) {
    console.log('model click ' +event)
    this.model = event;
    this.model_name = event.name;
    console.log(this.model)
    this.updateFieldVars();
  }
  updateFieldVars() {
    this.closeFields();
      for (var field of this.model.fields) {
        console.log('htmlId',field.htmlId)
        var fd = document.getElementById(field.htmlId)
        fd.style.display='block';
        console.log(field.htmlId,"=",field.value)
        this[field.htmlId] = field.value;    
        this.openFields.push(field.htmlId)  
      }
  }

  closeFields() {
    console.log(this.openFields)
    for (var htmlField of this.openFields) {
      console.log('htmlField',htmlField);
      var fd = document.getElementById(htmlField)
      fd.style.display='none';

    }
    this.openFields = [];
  }
  cancel() {

  }
  getFieldParams(field) {
    console.log("fieldParam "+field.type)
    var p;
   // if (field.type == FieldType.NUMBER_FLOAT || field.type==FieldType.NUMBER_INT) {
      p = document.createElement("input")
      p.className = 'field-number'
      console.log(p)
    //  return p;
   // }
    return p;
  }
  updateFiltered(group:string) {

    this.filtered = [];
    for (var part of this.parts) {
      if (part.group == group) {
        this.filtered.push(part);
      }
    }
    console.log("FILTERED ",group,this.filtered.length)

  }
  populateCatalog() {
    this.parts = [];
    let sub = this.catalog.getAll().subscribe(
       x => {
         //console.log('next',x);
         JSON.parse(x).Items.forEach(p => {
          if (p.id =="02") {
           console.log('part:',p);
          }
            this.parts.push(p);
           });
       },
       e => console.log('error',e),
       () => {
         //console.log('complete');
         this.parts.sort((leftside,rightside): number => {
            if(leftside.id < rightside.id) 
              return -1;
            else 
              return 1;
         })
         //console.log('sorted:',this.parts);
         this.updateFiltered(this.selected);
         this.ngOnInit();
       }
     );
  }
  start(i) {
    //console.log('start',i);
    this.setExecButtons(i,false,true,true,false);
    this.motors[i].start();
    this.motors[i].state = AutomataState.STARTING;
  }
  run(i) {
    //console.log('Run',i)
    this.setExecButtons(i,false, false,false, true)
    this.motors[i].run();
    this.motors[i].state = AutomataState.RUNNING;
  }
  stop(i) {
    this.setExecButtons(i,true, true, true,false);
    this.motors[i].state = AutomataState.STOPPED;
    this.motors[i].stop();
  }
  step(i) {
    this.setExecButtons(i,true, true, true,false);
    this.motors[i].state = AutomataState.STEPPING;
    this.motors[i].step();
  }
  directionChanged(i) {
    this.motors[i].clockwise = !this.motors[i].clockwise;
  }
  setExecButtons(i: Number, start: boolean, run : boolean, step: boolean, stop: boolean) {
    let p = document.getElementById('start-'+i);
    if (p) {
      p.style.opacity = start ? "1" : "0.2";
      }
    p = document.getElementById('run-'+i);
    if (p) {
      p.style.opacity = run ? "1" : "0.2";
    }
    p = document.getElementById('step-'+i);
    if (p) {
      p.style.opacity = step ? "1" : "0.2";
    }
    p = document.getElementById('stop-'+i);
    if (p) {
      p.style.opacity = stop ? "1" : "0.2";
    }

  }
  speedChange(i) {
    this.motors[i].speed = this.speed[i];
  }
}
