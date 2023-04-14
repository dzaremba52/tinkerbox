import { Injectable } from '@angular/core';
import { User } from './domain/User';
import { UserService } from 'src/app/user/user.service';
@Injectable({
  providedIn: 'root'
})
export class UiStateService {
  userId: string;
  machineName : string;
  user: User = null;
  axis : string = "Y";
  constructor( private users : UserService, ) { 
    this.userId = 'daz';
    this.machineName = 'default';
  }

  getUser() : User{
    if (this.user == null) {
      this.users.getUser(this.userId).subscribe(
        x => { 
          console.log(' uiState getUser',x);
          let user : User = User.fromObject(x);
          this.user = user;
        },
        e => console.log('error',e),
        () => console.log('complete')
      );
    }
    return this.user;
  }
}