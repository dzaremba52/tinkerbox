import { Component, OnInit } from '@angular/core';
import {ConnectorService} from '../connector.service'
import * as K2 from '../../k2';
import { UiStateService } from '../ui-state.service';
import {AnimationEngine} from '../../k2/animation/engine'
@Component({
  selector: 'app-toolbar',
  templateUrl: './toolbar.component.html',
  styleUrls: ['./toolbar.component.css']
})
/**
 * Icons come from https://www.flaticon.com/
 */
export class ToolbarComponent implements OnInit {

  constructor(private connect : ConnectorService, private state: UiStateService) { }

  ngOnInit(): void {
  }
  homeClick(): void {
    alert("Home")
  }
  selectClick(): void {
    alert("Select")
  }
  connectClick(): void {
    alert("Connect")
  }
  disconnectClick(): void {
    alert("Disconnect")
  }
  lockClick() : void {
    console.log("locked")
    this.connect.engine.lockedSelected();
  }
  deleteClick() : void {
    console.log("deleteClick")
    this.connect.engine.deleteSelected();
  }

  xaxis() {
    this.state.axis = "X";
    this.connect.engine.axis = "X";
  }
  yaxis() {
    this.state.axis = "Y";
    this.connect.engine.axis = "Y";
  }
  zaxis() {
    this.state.axis = "Z";  
    this.connect.engine.axis = "Z";
  }
  start() {
    let engine   = AnimationEngine.getInstance();
    engine.start();
  }
  run() {
    let engine   = AnimationEngine.getInstance();
    engine.run();
  }
  stop() {
    let engine   = AnimationEngine.getInstance();
    engine.stop();
  }
}
