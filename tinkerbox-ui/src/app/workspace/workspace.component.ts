import { Component, OnInit } from '@angular/core';
import * as K2 from '../../k2';
@Component({
  selector: 'app-workspace',
  templateUrl: './workspace.component.html',
  styleUrls: ['./workspace.component.css']
})
export class WorkspaceComponent implements OnInit {

  canvas: HTMLCanvasElement;
  constructor() { }
  engine: K2.Engine;

  ngOnInit() {
    this.canvas = document.getElementById('theCanvas') as HTMLCanvasElement;
    this.engine = new K2.Engine(this.canvas);

  }


}