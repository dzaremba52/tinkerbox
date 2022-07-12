import { Component, OnInit } from '@angular/core';
import {ConnectorService} from '../connector.service'
import {Listener} from '../../k2/listener'
@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent implements OnInit, Listener {

  id: string = "wall1"
  position: string ="1,2,3"
  constructor(private connect : ConnectorService) { }

  onTranslate(x: number, y: number, z: number) {

    this.position = ""+this.round(x)+","+this.round(y)+","+this.round(z)
  }
  onSelect(id: string) {
    this.id = id;
  }

  ngOnInit(): void {
    this.connect.footer = this;
    this.connect.engine.addListener(this);
  }

  round(n : number) : number {
    var a = n * 100;
    a = Math.trunc(a)
    return a / 100;
  }
}
