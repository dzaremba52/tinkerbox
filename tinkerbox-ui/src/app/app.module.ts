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
import { PartsListComponent } from './ui/dialogs/parts-list/parts-list.component';
import { RightNavComponent } from './ui/right-nav/right-nav.component';
import { LeftNavComponent } from './ui/left-nav/left-nav.component'
import {ScrollPanelModule} from 'primeng/scrollpanel';
import {DropdownModule} from 'primeng/dropdown';

@NgModule({
  declarations: [
    AppComponent,
    WorkspaceComponent,
    UiComponent,
    UiToolbarComponent,
    NewMachineComponent,
    PartsListComponent,
    RightNavComponent,
    LeftNavComponent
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
    ScrollPanelModule,
    DropdownModule,

  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
