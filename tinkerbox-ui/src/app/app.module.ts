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
import { LeftNavComponent } from './ui/left-nav/left-nav.component'
import {ScrollPanelModule} from 'primeng/scrollpanel';
import {DropdownModule} from 'primeng/dropdown';
import {CheckboxModule} from 'primeng/checkbox';
import {ListboxModule} from 'primeng/listbox'
import {FileUploadModule} from 'primeng/fileupload'
import {InputTextModule} from 'primeng/inputtext';
import {InputTextareaModule} from 'primeng/inputtextarea';
import {InputNumberModule} from 'primeng/inputnumber';
import {ColorPickerModule} from 'primeng/colorpicker';
import { SaveMachineComponent } from './ui/dialogs/save-machine/save-machine.component';
import { LoadMachineComponent } from './ui/dialogs/load-machine/load-machine.component';
import { ImportMachineComponent } from './ui/dialogs/import-machine/import-machine/import-machine.component';
import { EditMachineComponent } from './ui/dialogs/edit-machine/edit-machine.component';
import { ObjectEditorComponent } from './ui/editors/object-editor/object-editor.component';
import { ExportMachineComponent } from './ui/dialogs/export-machine/export-machine.component';
import { CameraDialogComponent } from './ui/dialogs/camera-dialog/camera-dialog.component';
import {TieredMenuModule} from 'primeng/tieredmenu';
import {MenuItem} from 'primeng/api';
import { EngineDialogComponent } from './ui/dialogs/engine-dialog/engine-dialog.component';

@NgModule({
  declarations: [
    AppComponent,
    WorkspaceComponent,
    UiComponent,
    UiToolbarComponent,
    NewMachineComponent, 

    LeftNavComponent, SaveMachineComponent, LoadMachineComponent, ImportMachineComponent, EditMachineComponent, ObjectEditorComponent, ExportMachineComponent, CameraDialogComponent, EngineDialogComponent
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
    TieredMenuModule,
    HttpClientModule,
    ScrollPanelModule,
    DropdownModule,
    ColorPickerModule,
    CheckboxModule,
    FileUploadModule,
    InputTextareaModule,
    InputTextModule,
    InputNumberModule,
    ListboxModule
   
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
