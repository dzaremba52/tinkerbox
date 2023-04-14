import { Injectable } from '@angular/core';
import {Observable} from "rxjs";
import {HttpClient, HttpHeaders} from '@angular/common/http';
import {User} from '../domain/User';

@Injectable({
  providedIn: 'root'
})
export class UserService {
 
  userUrl = "http://localhost:3000/api/users";

  constructor(private http: HttpClient) { 
  }

  getUser(name : string)  :Observable<Object> {
    //console.log("getUser "+name);
    return this.http.get<Object>(this.userUrl+"/"+name);
  }

  updateUser(user : User) {
    //console.log('updateUser',user)
    const httpOptions = new HttpHeaders({'content-type' : 'application/json'});
    this.http.put(this.userUrl, user, {'headers' : httpOptions}).subscribe(
        x => {
        //console.log('put',x);
      },
      e => console.log('put error',e),
      () => console.log('complete')
    )
  }

  saveUserMachineToLoad(userId : string, machineName : string) {
    this.getUser(userId).subscribe(
      x => { 
        console.log('getUser',x);
        let user : User = User.fromObject(x);
        user.machineName = machineName;
        this.updateUser(user);
      },
      e => console.log('error',e),
      () => console.log('complete')
    );
  }
}
