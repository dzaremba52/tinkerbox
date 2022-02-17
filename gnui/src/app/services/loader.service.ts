import { Injectable } from '@angular/core';
import {Observable} from "rxjs";
import {HttpClient} from '@angular/common/http';

import {LoaderName} from '../domain/LoaderName'
@Injectable({
  providedIn: 'root'
})
export class LoaderService {
  baseUrl = "http://localhost:3000/api/";
  loadersUrl = "loaders";

  constructor(private http: HttpClient) { }

  getAll() : Observable<string> {
    return this.http.get<string>(this.baseUrl+this.loadersUrl);
  }
  
}
