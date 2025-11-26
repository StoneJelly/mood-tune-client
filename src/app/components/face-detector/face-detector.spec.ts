import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FaceDetector } from './face-detector';

describe('FaceDetector', () => {
  let component: FaceDetector;
  let fixture: ComponentFixture<FaceDetector>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FaceDetector]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FaceDetector);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
