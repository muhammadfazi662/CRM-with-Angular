import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConfrimDialog } from './confrim-dialog';

describe('ConfrimDialog', () => {
  let component: ConfrimDialog;
  let fixture: ComponentFixture<ConfrimDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConfrimDialog],
    }).compileComponents();

    fixture = TestBed.createComponent(ConfrimDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
