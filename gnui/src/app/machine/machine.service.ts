import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import {Observable} from "rxjs";
@Injectable({
  providedIn: 'root'
})
export class MachineService {
  machinesUrl = "http://localhost:3000/api/machines";
  namesUrl = "http://localhost:3000/api/machine/names";
  downloadUrl = "http://localhost:3000/api/machine/download";
  deleteUrl = "http://localhost:3000/api/machines";
  userId : string = "dzaremba";
  constructor(private http: HttpClient) { }

  save(machine : Object) {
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
      return this.http.get<Object>(this.namesUrl+"/"+this.userId);
  }
  
  getMachine(name : string)  :Observable<Object> {
    return this.http.get<Object>(this.machinesUrl+"/"+this.userId+"/"+name);
  }

  downloadMachine(name : string) : Observable<Object> {
    return this.http.get<Object>(this.downloadUrl+"/"+name);
  }
  deleteMachine(name: string) : Observable<Object> {
    return this.http.delete<Object>(this.deleteUrl+"/"+this.userId+"/"+name);
  }
}
