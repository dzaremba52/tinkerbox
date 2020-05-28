import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ImportMachineComponent } from './import-machine.component';

describe('ImportMachineComponent', () => {
  let component: ImportMachineComponent;
  let fixture: ComponentFixture<ImportMachineComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ImportMachineComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ImportMachineComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
