import { Injectable } from '@angular/core';
import {Observable} from "rxjs";
import {HttpClient, HttpHeaders} from '@angular/common/http';
import { UiStateService } from './ui-state.service';
@Injectable({
  providedIn: 'root'
})
export class MachineService {
  machinesUrl = "http://localhost:3000/api/machines";
  namesUrl = "http://localhost:3000/api/machine/names";
  downloadUrl = "http://localhost:3000/api/machine/download";

  constructor(private http: HttpClient, private state : UiStateService) { 
  }

  saveMachine(machine : Object) {
    const httpOptions = new HttpHeaders({'content-type' : 'application/json'});
    this.http.post(this.machinesUrl, machine, {'headers' : httpOptions}).subscribe(
        x => {
        console.log('post',x);
      },
      e => console.log('post error',e),
      () => console.log('complete')
    )
  }

  getMachineNames() :Observable<Object> {
      return this.http.get<Object>(this.namesUrl+"/"+this.state.userId);
  }
  
  getMachine(name : string)  :Observable<Object> {
    return this.http.get<Object>(this.machinesUrl+"/"+this.state.userId+"/"+name);
  }

  downloadMachine(name : string) : Observable<Object> {
    return this.http.get<Object>(this.downloadUrl+"/"+name);
  }
}
