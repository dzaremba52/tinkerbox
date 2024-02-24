import { Component, OnInit, HostListener} from '@angular/core';
import * as K2 from '../../k2';
import {CopperElbow} from '../../k2/pipes/copperelbow'
import {Engine, FreeCamera, HemisphericLight, Mesh, Scene, Vector3} from 'babylonjs';
import { ConnectorService } from '../connector.service';
import {UiStateService} from '../ui-state.service';
import {User} from '../domain/User'
import {UserService} from '../user/user.service';
import {MachineService} from '../machine/machine.service'
import {Machine} from "../../k2/machine/machine"
import {SidebarComponent} from '../sidebar/sidebar.component'
import { Motor } from 'src/k2/automata/engine/motor';

import {Girdy1} from "../../k2/generators/girdy1";
import {RBS1} from '../../k2/generators/rbs1';
import {Benchwork} from "../../k2/generators/benchwork"
@Component({
  selector: 'app-workspace',
  templateUrl: './workspace.component.html',
  styleUrls: ['./workspace.component.css']
})
export class WorkspaceComponent implements OnInit {
  canvas: HTMLCanvasElement;
  title = 'gnui';

  k2engine: K2.Engine;
  k2scene;
  constructor(
    private connector: ConnectorService,
    private state : UiStateService, 
    private users: UserService,
    private machines: MachineService) {

     }

  ngOnInit(): void {
    this.canvas = document.getElementById('theCanvas') as HTMLCanvasElement;
    this.canvas.addEventListener('mouseup', this.onDrop, false);


    this.k2engine = K2.Engine.getInstance(this.canvas);


    this.k2scene = this.k2engine.getScene();
    this.connector.engine = this.k2engine;
    this.connector.menuBar.engine = this.k2engine;
   // let el:CopperElbow  = new CopperElbow("e1",5,1,this.k2engine.getScene());
 
  }

  createCamera(scene: Scene) {
    const camera = new FreeCamera('camera1', new Vector3(0, 5, -10), scene);

   camera.setTarget(Vector3.Zero());

    return camera;
 
  }

  createScene(scene: Scene, canvas: HTMLCanvasElement) {
    const light = new HemisphericLight('light', new Vector3(0, 1, 0), scene);
    light.intensity = 0.7;

   const sphere = Mesh.CreateSphere('sphere', 16, 2, scene);
   sphere.position.y = 1;

    Mesh.CreateGround('ground', 6, 6, 2, scene);
  }

  @HostListener('mouseup', ['$event'])
  onDrop(event) {
    console.log('drop', event);
    event.preventDefault();
  }

  create(event) {
    console.log("create ",event)
  }
  ngAfterViewInit() {

    let user : User = this.state.user;
    console.log("workspace: "+user);
    this.users.getUser(this.state.userId).subscribe(
     x => { 
       console.log('workspace getUser',x);
       let user : User = User.fromObject(x);
       this.state.user = user;
       this.state.userId = user.userId;
       this.completeUserSettings(user);

     },
     e => console.log('error',e),
     () => console.log('complete')
   );
 }
 2(user: User) {
    //let g = new Girdy1();
    let g = new Benchwork();
    g.execute(this.k2engine.getScene());
    this.k2engine.showGrid(user.showGrid) ;
 }
 completeUserSettings(user : User) {
  //this.k2engine.showDefaultAxis();
  this.k2engine.showGrid(user.showGrid) ;
  if (user.showAxis) {
    this.k2engine.showDefaultAxis();
  }
  console.log('user settings',user.loadMachine,user.machineName)
  if (user.loadMachine && user.machineName == null) {
    this.machines.getMachine(user.machineName).subscribe(
      x => { 
        console.log('getMachine',x);
 
          let machine = Machine.createMachineFromJSON(x, this.k2engine.scene)
          this.k2engine.setMachine(machine);
          this.connector.menuBar.machineName = machine.name;
          console.log(this.connector.menuBar.machineName)
          console.log("mtors length",machine.motors.length)
          let motors: Motor[] = machine.motors;
          for (let motor  of motors) {
            console.log("motor found in competeUserSettings")
            this.connector.sidebar.addMotor(motor)
          }
        //  this.connector.sidebar.newMachineLoaded(machine);
        ////  this.k2engine.newMachine(user.machineName,"1","RBS");
        
        // this.k2engine.loadMachineFromJSON(x);   

      
      },
      e => console.log('error',e),
      () => console.log('complete')
    );
  }

   if (user.loadModel) {
    let sub = this.machines.downloadMachine(user.modelName).subscribe(
      x => {
        console.log('next', x);
        let machineData = x['machine'];
        let machine = Machine.createMachineFromJSON(machineData, this.k2engine.scene);
        this.k2engine.setMachine(machine);
        console.log("menuBar",this.connector.menuBar)
        this.connector.menuBar.machineName = machine.name;
        let motors: Motor[] = machine.motors;
        for (let motor  of motors) {
          console.log("motor found in competeUserSettings")
          this.connector.sidebar.addMotor(motor)
        }
       // this.connector.sidebar.newMachineLoaded(machine);
        //this.k2engine.loadMachineFromJSON(machine);
      },
      e => console.log('error', e),
      () => {
        console.log('complete');
      }
    );    
   }

 }
}
