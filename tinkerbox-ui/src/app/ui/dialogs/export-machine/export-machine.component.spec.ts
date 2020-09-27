import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ExportMachineComponent } from './export-machine.component';

describe('ExportMachineComponent', () => {
  let component: ExportMachineComponent;
  let fixture: ComponentFixture<ExportMachineComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ExportMachineComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ExportMachineComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
