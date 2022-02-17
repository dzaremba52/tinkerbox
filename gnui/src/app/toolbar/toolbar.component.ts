import { Component, OnInit } from '@angular/core';
import {ConnectorService} from '../connector.service'
import * as K2 from '../../k2';

@Component({
  selector: 'app-toolbar',
  templateUrl: './toolbar.component.html',
  styleUrls: ['./toolbar.component.css']
})
/**
 * Icons come from https://www.flaticon.com/
 */
export class ToolbarComponent implements OnInit {

  constructor(private connect : ConnectorService) { }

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

  }
  yaxis() {

  }
  zaxis() {
    
  }

}
