import { Component, OnInit, HostListener } from '@angular/core';
import * as K2 from '../../k2';
import { ConnectorService } from '../services/connector.service'
import { MachineService } from '../services/machine.service'
import { PartFactory } from '../../k2/part.factory'
import { Part } from '../domain/Part'
import { PickListModule } from 'primeng';
import { UserService } from 'src/app/services/user.service';
import { UiStateService } from 'src/app/services/ui-state.service';
import {User} from 'src/app/domain/User';

@Component({
  selector: 'app-workspace',
  templateUrl: './workspace.component.html',
  styleUrls: ['./workspace.component.css']
})
export class WorkspaceComponent implements OnInit {

  canvas: HTMLCanvasElement;
  constructor(private connect: ConnectorService, private machines: MachineService,
    private users : UserService, private state : UiStateService) { }
  engine: K2.Engine;

  ngOnInit() {
    this.canvas = document.getElementById('theCanvas') as HTMLCanvasElement;
    this.canvas.addEventListener('dragover', this.onDragOver, false);
    // this.canvas.addEventListener('drop',this.onDrop, false);

    this.engine = K2.Engine.getInstance(this.canvas);
    this.connect.setEngine(this.engine);
  }

  ngAfterViewInit() {

     let user : User = this.state.user;
     console.log("workspace: "+user);
     this.users.getUser(this.state.userId).subscribe(
      x => { 
        console.log('workspace getUser',x);
        let user : User = User.fromObject(x);
        this.completeUserSettings(user);

      },
      e => console.log('error',e),
      () => console.log('complete')
    );
  }
  completeUserSettings(user : User) {
    let machineName = "rbs_tests/11-gateswitch.json";
    if (user.machineToLoad != null) {
      machineName  = user.machineToLoad.toString();
    }
    let sub = this.machines.downloadMachine(machineName).subscribe(
      x => {
        //console.log('next', x);
        let machine = x['machine'];
        this.engine.loadMachineFromJSON(machine);
      },
      e => console.log('error', e),
      () => {
        console.log('complete');
      }
    );
  }
  @HostListener('drop', ['$event'])
  onDrop(event) {
    console.log('drop', this);
    this.connect.objectEditor.display = true;
    this.connect.objectEditor.setPart(this.connect.getSelectedPart());
    event.preventDefault();
  }
  onDragOver(event) {
    console.log('dragover');
    event.preventDefault();
  }


  /*
  
    @HostListener('click', ['$event'])
    onClick(event) {
      console.log('clicked ', event.clientX, event.clientY);
      let result = this.engine.scene.pick(this.engine.scene.pointerX, this.engine.scene.pointerY);
      //let result = this.engine.scene.pick(event.clientX, event.clientY);
      console.log('picked', result);
      if (result.hit) {
        console.log("Picked object",result.pickedMesh.id,"at distance",result.distance);
      }
   }
*/   
}