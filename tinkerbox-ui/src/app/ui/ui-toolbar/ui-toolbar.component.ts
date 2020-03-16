import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-ui-toolbar',
  templateUrl: './ui-toolbar.component.html',
  styleUrls: ['./ui-toolbar.component.css']
})
export class UiToolbarComponent implements OnInit {

  constructor() { }

  ngOnInit() {
  }

  newMachine() {
    alert('new machine');
  }
}
