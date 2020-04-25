import { Component, OnInit, HostListener } from '@angular/core';
import * as K2 from '../../k2';
import {ConnectorService} from '../services/connector.service'
@Component({
  selector: 'app-workspace',
  templateUrl: './workspace.component.html',
  styleUrls: ['./workspace.component.css']
})
export class WorkspaceComponent implements OnInit {

  canvas: HTMLCanvasElement;
  constructor(private connect: ConnectorService) { }
  engine: K2.Engine;

  ngOnInit() {
    this.canvas = document.getElementById('theCanvas') as HTMLCanvasElement;
    this.canvas.onmousedown= function(e) {
      console.log('mousedown',e);
    }
    this.engine = new K2.Engine(this.canvas);
    this.connect.setEngine(this.engine);
  }


  onDrop(event) {
    console.log('drop',event);
  }
}