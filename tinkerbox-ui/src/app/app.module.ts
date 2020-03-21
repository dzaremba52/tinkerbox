import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgModule } from '@angular/core';
import {HttpClientModule} from '@angular/common/http';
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
import { NewMachineComponent } from './ui/dialogs/new-machine/new-machine.component';
import { PartsListComponent } from './ui/dialogs/parts-list/parts-list.component'

@NgModule({
  declarations: [
    AppComponent,
    WorkspaceComponent,
    UiComponent,
    UiToolbarComponent,
    NewMachineComponent,
    PartsListComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    ToolbarModule,
    SplitButtonModule,
    SidebarModule,
    ButtonModule,
    DialogModule,
    SliderModule,
    FormsModule,
    HttpClientModule,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
