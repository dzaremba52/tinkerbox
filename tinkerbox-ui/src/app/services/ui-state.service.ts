import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UiStateService {
  userId: String;
  machineName : String;
  constructor() { 
    this.userId = 'dzaremba';
    this.machineName = 'default';
  }
}
