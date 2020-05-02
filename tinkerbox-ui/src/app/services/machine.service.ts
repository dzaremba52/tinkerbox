import { Injectable } from '@angular/core';
import {Observable} from "rxjs";
import {HttpClient, HttpHeaders} from '@angular/common/http';
@Injectable({
  providedIn: 'root'
})
export class MachineService {
  url = "http://localhost:3000/api/machines";
 

  constructor(private http: HttpClient) { 
  }

  saveMachine(machine : Object) {
    const header = {'Content-Type' : 'application/x-www-form-urlencoded'};
    const httpOptions = new HttpHeaders({'content-type' : 'application/json'});

 //   this.http.post(this.url, machine, {'headers' : header}).subscribe(
      this.http.post(this.url, machine, {'headers' : httpOptions}).subscribe(
        x => {
        console.log('post',x);
      },
      e => console.log('post error',e),
      () => console.log('complete')
    )
    
  }
}
