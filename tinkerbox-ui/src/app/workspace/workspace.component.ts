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
    //console.log('afterview init');
    //let machineName = "tests/test-12-grade-str.json";
    //let machineName = "tests/test-13-grade-cur.json";
    //let machineName = "tests/test-13b-grade-cur.json";
    //let machineName = "tests/test-14-grade-cur-str.json";
    //let machineName = "tests/test-16-grade-multi.json";
    //let machineName = "tests/test-15-grade-str-cur.json";
    //let machineName = "tests/test-17-up-down.json";
    //let machineName = "tests/test-18-turnout-4.json";
    //let machineName = "layouts/thd_graded.json";
    //let machineName = "rbs_tests/2-curve.json";
    //let machineName = "rbs_tests/9-stairway.json";
    //let machineName = "rbs_tests/10-bumps.json";
    let machineName = "rbs_tests/11-gateswitch.json";
    //let machineName = "metal/1-bent-rods.json";
       //let machineName = "rbs_tests/8-str-spiral.json";
    //let machineName = "rbs_tests/3-balls.json";  
    //let machineName = "rbs_tests/7-spiral-rotate.json";  
    // let machineName = "rbs_tests/5-anim-straights.json"; 
     //let machineName = "rbs_tests/6-straight-outs.json";     
     //let machineName = "layouts/toronto_hamilton_detroit.json";
     this.users.getUser(this.state.userId).subscribe(
      x => { 
        console.log('getUser',x);
        let user : User = User.fromObject(x);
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
      },
      e => console.log('error',e),
      () => console.log('complete')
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
      let result = this.engine.scene.pick(event.clientX, event.clientY);
      console.log('picked', result);
      if (result.hit) {
        console.log("Picked object",result.pickedMesh.id,"at distance",result.distance);
      }
   }
   */
}