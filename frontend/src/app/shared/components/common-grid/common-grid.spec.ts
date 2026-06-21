import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CommonGrid } from './common-grid';

describe('CommonGrid', () => {
  let component: CommonGrid;
  let fixture: ComponentFixture<CommonGrid>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommonGrid],
    }).compileComponents();

    fixture = TestBed.createComponent(CommonGrid);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
