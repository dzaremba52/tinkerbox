import { Component, OnInit, OnDestroy } from '@angular/core';
import { ConnectorService } from 'src/app/services/connector.service';
import { UiStateService } from 'src/app/services/ui-state.service';
import { UserService } from 'src/app/services/user.service';
@Component({
  selector: 'app-ui',
  templateUrl: './ui.component.html',
  styleUrls: ['./ui.component.css']
})
export class UiComponent implements OnInit, OnDestroy {

  constructor(private connect : ConnectorService, private state : UiStateService, private users : UserService) { }
  ngOnDestroy(): void {
    this.users.getUser(this.state.userId).subscribe(
      x => { 
        console.log('getUser',x);
    
      },
      e => console.log('error',e),
      () => console.log('complete')
    );
 
  
    console.log("Destroy called");
  }

  ngOnInit() {
    console.log("Init called");
  }

  
}
