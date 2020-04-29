import { Component, OnInit, HostListener } from '@angular/core';
import * as K2 from '../../k2';
import {ConnectorService} from '../services/connector.service'
import {PartFactory} from '../../k2/part.factory'
import {Part} from '../domain/Part'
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
    this.canvas.addEventListener('dragover',this.onDragOver, false);
   // this.canvas.addEventListener('drop',this.onDrop, false);
   
    this.engine = new K2.Engine(this.canvas);
    this.connect.setEngine(this.engine);
  }

@HostListener('drop', ['$event'])
  onDrop(event) {
    console.log('drop',this);
    event.preventDefault();   
    const part : Part = this.connect.getSelectedPart();
    if (part != null) {
      console.log(part)
      const k2part : K2.Part = PartFactory.createPart(part, this.engine.scene);
      if (k2part != null) {
        this.engine.addPart(k2part);
      }
    }
  }
  onDragOver(event) {
    console.log('dragover');
    event.preventDefault();
  }
}