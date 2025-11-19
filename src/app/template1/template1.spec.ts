import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Template1 } from './template1';

describe('Template1', () => {
  let component: Template1;
  let fixture: ComponentFixture<Template1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Template1]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Template1);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
