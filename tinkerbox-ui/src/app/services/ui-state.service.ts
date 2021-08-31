import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UiStateService {
  userId: string;
  machineName : string;
  constructor() { 
    this.userId = 'daz';
    this.machineName = 'default';
  }
}
