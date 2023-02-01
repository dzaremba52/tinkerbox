import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent implements OnInit {
  opened = true;
  constructor() { }

  ngOnInit(): void {
    this.openModels()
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
}
