import { Injectable } from '@angular/core';
import {ObjectEditorComponent} from './dialogs/object-editor/object-editor.component';
import {Engine} from '../k2/engine'
import { NewMachineComponent } from './machine/new-machine/new-machine.component';
import { User } from './domain/User';
import {FooterComponent} from './footer/footer.component'
import { PreferencesComponent } from './user/preferences/preferences.component';
import { SidebarComponent } from './sidebar/sidebar.component';
import { MenubarComponent } from './menubar/menubar.component';

@Injectable({
  providedIn: 'root'
})
export class ConnectorService {
  public engine: Engine;
  public objectEditor: ObjectEditorComponent;
  public newMachine: NewMachineComponent;
  public preferences: PreferencesComponent;
  public footer: FooterComponent;
  public sidebar : SidebarComponent;
  public menuBar: MenubarComponent;
  constructor() { }
}
