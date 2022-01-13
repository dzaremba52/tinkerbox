import { Injectable } from '@angular/core';
import {Part} from '../domain/Part'
import {Catalog} from '../domain/Part';

import {Observable} from "rxjs";
import {HttpClient} from '@angular/common/http';
@Injectable({
  providedIn: 'root'
})
export class PartCatalogService {

  baseUrl = "http://localhost:3000/api/";
  catalogUrl = "catalog";

  constructor(private http: HttpClient) { 
  }

  getAll() : Observable<string> {
    return this.http.get<string>(this.baseUrl+this.catalogUrl);
  }
  
}
 