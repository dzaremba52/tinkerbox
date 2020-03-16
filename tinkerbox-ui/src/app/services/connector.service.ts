import { Injectable } from '@angular/core';
import * as K2 from '../../k2';
@Injectable({
  providedIn: 'root'
})
export class ConnectorService {
  engine : K2.Engine;
  constructor() { }

  setEngine(e : K2.Engine) {
    this.engine = e;
  }
  getEngine() : K2.Engine {
    return this.engine;
  }
}
