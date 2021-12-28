import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-toolbar',
  templateUrl: './toolbar.component.html',
  styleUrls: ['./toolbar.component.css']
})
export class ToolbarComponent implements OnInit {

  constructor() { }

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

}
