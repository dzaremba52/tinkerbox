import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import {DialogModule} from 'primeng/dialog'
import {SliderModule} from 'primeng/slider'
import {SidebarModule} from 'primeng/sidebar'
import {FormsModule} from '@angular/forms'
import {SplitButtonModule} from 'primeng/splitbutton'
import {ButtonModule} from 'primeng/button'
import {ToolbarModule} from 'primeng/toolbar';
import { WorkspaceComponent } from './workspace/workspace.component';
import { UiComponent } from './ui/ui.component';
import { UiToolbarComponent } from './ui/ui-toolbar/ui-toolbar.component';
import { NewMachineComponent } from './ui/dialogs/new-machine/new-machine.component'

@NgModule({
  declarations: [
    AppComponent,
    WorkspaceComponent,
    UiComponent,
    UiToolbarComponent,
    NewMachineComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ToolbarModule,
    SplitButtonModule,
    SidebarModule,
    ButtonModule,
    DialogModule,
    SliderModule,
    FormsModule,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
