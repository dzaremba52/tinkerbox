import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import {HttpClientModule} from '@angular/common/http';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ToolbarComponent } from './toolbar/toolbar.component';
import { MenubarComponent } from './menubar/menubar.component';
import { WorkspaceComponent } from './workspace/workspace.component';
import {MatSidenavModule} from '@angular/material/sidenav';
import {MatMenuModule} from '@angular/material/menu';
import {MatDividerModule} from '@angular/material/divider';
import {MatButtonModule} from '@angular/material/button';
import {MatInputModule} from '@angular/material/input';
import {CatalogComponent} from "./catalog/catalog.component";
import {MatListModule} from '@angular/material/list';
import { ObjectEditorComponent } from './dialogs/object-editor/object-editor.component';
import {MatDialogModule} from "@angular/material/dialog";
import { MatCheckboxModule } from '@angular/material/checkbox';
import { FormsModule } from '@angular/forms';
import { NewMachineComponent } from './machine/new-machine/new-machine.component';
import { LoadMachineComponent } from './machine/load-machine/load-machine.component';
import { PreferencesComponent } from './user/preferences/preferences.component';
import { FileUploadComponent } from './menubar/file-upload/file-upload.component';
import { FileSaveComponent } from './menubar/file-save/file-save.component';
import { LoadersComponent } from './machine/loaders/loaders.component';
import { SaveMachineComponent } from './machine/save-machine/save-machine.component';
import { FooterComponent } from './footer/footer.component';
import { ObjectComponent } from './dialogs/object/object.component';
import { SidebarComponent } from './sidebar/sidebar.component';
@NgModule({
  declarations: [
    AppComponent,
    ToolbarComponent,
    MenubarComponent,
    WorkspaceComponent,
    CatalogComponent,
    ObjectEditorComponent,
    NewMachineComponent,
    LoadMachineComponent,
    PreferencesComponent,
    FileUploadComponent,
    FileSaveComponent,
    LoadersComponent,
    SaveMachineComponent,
    FooterComponent,
    ObjectComponent,
    SidebarComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    BrowserAnimationsModule,
    MatSidenavModule,
    MatMenuModule,
    MatDialogModule,
    MatDividerModule,
    MatButtonModule,
    MatListModule,
    MatCheckboxModule,
    FormsModule,
    MatInputModule
  ],
  providers: [],
  bootstrap: [AppComponent],
  entryComponents:[ObjectEditorComponent, ObjectComponent]
})
export class AppModule { }
