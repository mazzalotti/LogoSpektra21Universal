import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpService } from '../../services/http.service';

import { PoremecajiLazyComponent } from './poremecaji-lazy.component';

describe('PoremecajiLazyComponent', () => {
  let component: PoremecajiLazyComponent;
  let fixture: ComponentFixture<PoremecajiLazyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        HttpClientTestingModule
      ],
      declarations: [PoremecajiLazyComponent],
      providers: [
        HttpService,
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PoremecajiLazyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
