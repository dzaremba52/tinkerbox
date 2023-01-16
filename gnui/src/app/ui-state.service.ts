import { Injectable } from '@angular/core';
import { User } from './domain/User';
import { UserService } from 'src/app/user/user.service';
@Injectable({
  providedIn: 'root'
})
export class UiStateService {
  userId: string;
  machineName : string;
  user: User;
  axis : string = "Y";
  constructor( private users : UserService, ) { 
    this.userId = 'dzaremba';
    this.machineName = 'default';
  }

  getUser(id : string) {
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
}