import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import {ConnectorService} from '../connector.service';
import {Catalog, CatalogItem} from '../domain/CatalogItem'
import { CatalogService } from '../catalog/catalog.service'
import {PartFactory} from '../../k2/part/part.factory'
import {Part} from '../../k2/part/part'
import {UT, Axis} from '../../k2/utils'
import { FieldType } from 'src/k2/part/partdef';
import {FormsModule} from '@angular/forms'
@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css'],
  encapsulation: ViewEncapsulation.None
})
export class SidebarComponent implements OnInit {
  opened = true;
  selected ="PIPE"
  parts : CatalogItem [] =null;
  filtered : CatalogItem[] = [];
  model_name = "MODEL";
  model = null;
  pos : number[] = [0,0,0];
  rot : number[] = [0,0,0]
  fd_width = 8
  fd_color = "red"
  fd_length = 12;
  fd_radius =1.25
  fd_height = 1
  showAxis : boolean = false;
  showGrid : boolean = true;
  grid_dimension : number = 60;
  grid_size : number = 5;
  grid_axis ="Y"

  constructor(private connect: ConnectorService, private catalog: CatalogService) { 

  }

  ngOnInit(): void {
    this.openModels();
    if (this.parts == null) { 
      this.populateCatalog(); 
    }
    this.updateFiltered(this.selected);
  }

  applyToView() {
    let axis: Axis = Axis.Y;
    if (this.grid_axis == "X") 
      axis = Axis.X;
    else if (this.grid_axis == "Z")
      axis = Axis.Z;
    this.connect.engine.showGridWithParams(this.showGrid,this.grid_dimension, this.grid_size, axis)
  }
  createModel() {
    var args = [];
    args.push("id1");
    args.push(this.model.name);
    for (var field of this.model.fields) {
      console.log("field",field.id,this[field.id])
      args.push(this[field.id])
    }
 
    args.push(this.connect.engine.scene);

    const part: Part = PartFactory.createModel(this.model, this.connect.engine.scene, args, this.pos, this.rot)

  }
  toggleSide(): void {
    if (this.opened) {
      this.closeSide();
      this.opened = false;
    } else {
      this.openSide();
      this.opened = true;
    }
  }
  closeSide(): void {
    const sb = document.getElementById("sidebar")
    if (sb) {
      sb.style.width="10px";
      sb.style.gridTemplateColumns = "8px"
    } 
    const sc = document.getElementById("sideContainer")
    if (sc) sc.style.display="none"    
    const ra = document.getElementById("right-arrow")
    if (ra) ra.style.display="block";
    const la = document.getElementById("left-arrow")
    if (la) la.style.display="none";
  }

  openSide() {
    const sb = document.getElementById("sidebar")
    if (sb) {
      sb.style.width="180px"
      sb.style.gridTemplateColumns = "180px 8px";
    }
    const sc = document.getElementById("sideContainer")
    if (sc) sc.style.display="block"  
    const ra = document.getElementById("right-arrow")
    if (ra) ra.style.display="none";
    const la = document.getElementById("left-arrow")
    if (la) la.style.display="block";
  }

  openModels(): void {
    const sb = document.getElementById("exec-container")
    if (sb) 
      sb.style.display="none"
    const ra = document.getElementById("cat-container")
    if (ra)
      ra.style.display="block";
      const eb = document.getElementById("execButton")
      if (eb)
        eb.style.backgroundColor = "rgb(240,240,240)"
      const mb = document.getElementById("modelButton")
      if (mb)
        mb.style.backgroundColor = "rgb(156,226,243)"      
  }

  openExecution(): void {
    const sb = document.getElementById("cat-container")
    if (sb) 
      sb.style.display="none"
    const ra = document.getElementById("exec-container")
    if (ra)
      ra.style.display="block";
    const eb = document.getElementById("execButton")
    if (eb)
      eb.style.backgroundColor = "rgb(156, 226, 243)"
    const mb = document.getElementById("modelButton")
    if (mb)
      mb.style.backgroundColor = "rgb(240,240,240)"
  }

  openView(): void {
    let sb = document.getElementById("cat-container")
    if (sb) 
      sb.style.display="none"
    sb = document.getElementById("model-container")
      if (sb) 
        sb.style.display="none"    
    const ra = document.getElementById("view-container")
    if (ra)
      ra.style.display="block";
    const eb = document.getElementById("viewButton")
    if (eb)
      eb.style.backgroundColor = "rgb(156, 226, 243)"
    const mb = document.getElementById("modelButton")
    if (mb)
      mb.style.backgroundColor = "rgb(240,240,240)"
  }

  onChange(event):void {
    const group = event.target.value;
    this.selected = group;
    console.log(event.target.value)
    this.updateFiltered(group)
  }

 /** loadGroup(group): void {
    this.updateFiltered(group)
    
    const mg = document.getElementById("model-grid")
    if (mg) {
      var data = ""
      for (var part of this.filtered) {
        data = data + '<img src="assets/'+part.smallImage+'" class="model-image" onclick="modelClick($event)" style="height:50px ;margin-left:8px; cursor:pointer">'
      }
      mg.innerHTML=data;
      console.log(data)
    }
    
  }*/

  modelClick(event) {
    console.log('model click ' +event)
    this.model = event;
    this.model_name = event.name;
    console.log(this.model)
    this.updateFieldVars();
  }
  updateFieldVars() {
      for (var field of this.model.fields) {
        console.log(field)
        var fd = document.getElementById(field.id)
        fd.style.display='block';
        console.log(field.id,"=",field.value)
        this[field.id] = field.value;      
      }
  }

 
  cancel() {

  }
  getFieldParams(field) {
    console.log("fieldParam "+field.type)
    var p;
   // if (field.type == FieldType.NUMBER_FLOAT || field.type==FieldType.NUMBER_INT) {
      p = document.createElement("input")
      p.className = 'field-number'
      console.log(p)
    //  return p;
   // }
    return p;
  }
  updateFiltered(group:string) {

    this.filtered = [];
    for (var part of this.parts) {
      if (part.group == group) {
        this.filtered.push(part);
      }
    }
    console.log("FILTERED "+this.filtered.length)

  }
  populateCatalog() {
    this.parts = [];
    let sub = this.catalog.getAll().subscribe(
       x => {
         //console.log('next',x);
         JSON.parse(x).Items.forEach(p => {
          if (p.id =="02") {
           console.log('part:',p);
          }
            this.parts.push(p);
           });
       },
       e => console.log('error',e),
       () => {
         //console.log('complete');
         this.parts.sort((leftside,rightside): number => {
            if(leftside.id < rightside.id) 
              return -1;
            else 
              return 1;
         })
         //console.log('sorted:',this.parts);
         this.updateFiltered(this.selected);
         this.ngOnInit();
       }
     );
  }
}
