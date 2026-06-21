import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(AuthService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('isAuthenticated should return false with no token', () => {
    service.logout();
    expect(service.isAuthenticated()).toBeFalse();
  });

  it('isAuthenticated should return true after setToken', () => {
    service.setToken('abc');
    expect(service.isAuthenticated()).toBeTrue();
    service.logout();
  });
});
