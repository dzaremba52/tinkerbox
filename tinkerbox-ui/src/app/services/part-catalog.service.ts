import { Injectable } from '@angular/core';
import {Part} from '../domain/Part'
import {Observable} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class PartCatalogService {

  constructor() { }

  getAll() : Observable<Part> {
    const ob = new Observable<Part>(subscriber => {
        subscriber.next(new Part('part1'));
        subscriber.next(new Part('part2'));
        subscriber.next(new Part('part3'));       
    });
    return ob;
  }
}
