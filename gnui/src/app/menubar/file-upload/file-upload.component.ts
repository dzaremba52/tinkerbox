import { Component, OnInit } from '@angular/core';
import { MatDialogRef , MAT_DIALOG_DATA} from '@angular/material/dialog';
import {ConnectorService} from '../../connector.service'
import {Machine} from "../../../k2/machine/machine"
@Component({
  selector: 'app-file-upload',
  templateUrl: './file-upload.component.html',
  styleUrls: ['./file-upload.component.css']
})
export class FileUploadComponent implements OnInit {

  fileName: string = null
  fileToUpload: File | null = null;
  fileText ;
  retain : boolean = false;
  constructor( private connect : ConnectorService,
    public dialogRef: MatDialogRef<FileUploadComponent>) { }

  ngOnInit(): void {
  }

 

  onFileSelected(event) {
    this.fileName = event.target.files[0].name
    console.log(event)
  }

  handleFileInput(files: FileList) {
    this.fileToUpload = files.item(0);
    console.log(this.fileToUpload)
    const reader = new FileReader();
    reader.onload = (e: any) => {
      console.log( e.target.result);
      this.fileText = e.target.result;
    };
   reader.readAsText(files[0]) ;
   //console.log(this.fileText)
  }

  onClose() {
    this.dialogRef.close();
  }

  onImport() {
    let json = JSON.parse(this.fileText);
    if (!this.retain) {
      this.connect.engine.removeMachine();
    }
    let machine = Machine.createMachineFromJSON(json, this.connect.engine.scene)
    this.connect.engine.setMachine(machine);
    this.connect.menuBar.machineName = machine.name;
    this.connect.sidebar.newMachineLoaded(machine)

    //this.connect.engine.loadMachineFromJSON(json);  
    this.dialogRef.close(); 
  }
}
