import { Component,OnInit } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'gnui';
  opened = true;
  ngOnInit(): void {
    
  }

  closeSide(): void {
    const sb = document.getElementById("sidebar")
    if (sb) 
      sb.style.width="0px"
    const ra = document.getElementById("right-arrow")
    console.log("clodeSide "+ra)
    if (ra)
      ra.style.display="none";
    const la = document.getElementById("left-arrow")
    if (la)
      la.style.display="block";
  }

  openSide() {
    const sb = document.getElementById("sidebar")
    if (sb) 
      sb.style.width="190px"
    const ra = document.getElementById("right-arrow")
    if (ra)
      ra.style.display="block";
    const la = document.getElementById("left-arrow")
    if (la)
      la.style.display="none";
  }
}
 
