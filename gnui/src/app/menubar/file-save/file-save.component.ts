import { Component, OnInit } from '@angular/core';
import * as FileSaver from 'file-saver';
import { MatDialogRef , MAT_DIALOG_DATA} from '@angular/material/dialog';
import {ConnectorService} from '../../connector.service'
import { UiStateService } from 'src/app/ui-state.service';
@Component({
  selector: 'app-file-save',
  templateUrl: './file-save.component.html',
  styleUrls: ['./file-save.component.css']
})
export class FileSaveComponent implements OnInit {

  fileName: string = null
  fileToUpload: File | null = null;
  fileText
  stl : boolean = false;
  constructor(private connect : ConnectorService,
        public dialogRef: MatDialogRef<FileSaveComponent>,
        private uiState: UiStateService) { }

  ngOnInit(): void {
  }

  handleFileInput(files: FileList) {
    this.fileToUpload = files.item(0);
    console.log(this.fileToUpload)

  }

  onClose() {
    this.dialogRef.close();
  }

  onSave() {
    console.log("Export machine to ",this.fileName);
    var blob;
    if (this.stl) {
      let stl : string = this.connect.engine.getMachineSTL(this.connect.engine.machine.name);
      blob = new Blob([stl], {type: "text/plain;charset=utf-8"});
    } else {
      let json  = this.connect.engine.getMachineJSON(this.uiState.user.name, this.connect.engine.machine.name);
      let jsons = JSON.stringify(json);
      blob = new Blob([jsons], {type: "text/plain;charset=utf-8"});
    }
    FileSaver.saveAs(blob, this.fileName);
    this.onClose();
  }
}
