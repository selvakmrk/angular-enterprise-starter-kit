import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LoadingSpinner } from './loading-spinner';

describe('LoadingSpinner', () => {
  let component: LoadingSpinner;
  let fixture: ComponentFixture<LoadingSpinner>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoadingSpinner],
    }).compileComponents();

    fixture = TestBed.createComponent(LoadingSpinner);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should not render overlay when show is false', () => {
    component.show = false;
    fixture.detectChanges();
    const overlay = fixture.nativeElement.querySelector('.spinner-overlay');
    expect(overlay).toBeNull();
  });

  it('should render overlay when show is true', () => {
    component.show = true;
    fixture.detectChanges();
    const overlay = fixture.nativeElement.querySelector('.spinner-overlay');
    expect(overlay).not.toBeNull();
  });
});
