import { TestBed } from '@angular/core/testing';

import { AlertService } from './alert.service';

describe('AlertService', () => {
  let service: AlertService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AlertService);
  });

  afterEach(() => service.clear());

  it('should add and dismiss alerts', () => {
    const id = service.error('Something went wrong');
    expect(service.alerts()).toEqual([{ id, type: 'danger', message: 'Something went wrong' }]);

    service.dismiss(id);
    expect(service.alerts()).toEqual([]);
  });

  it('should auto-dismiss alerts after the configured duration', (done) => {
    service.add('success', 'Saved', 10);
    setTimeout(() => {
      expect(service.alerts()).toEqual([]);
      done();
    }, 30);
  });
});
