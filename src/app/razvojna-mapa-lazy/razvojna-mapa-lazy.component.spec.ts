import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpService } from '../../services/http.service';

import { RazvojnaMapaLazyComponent } from './razvojna-mapa-lazy.component';

describe('RazvojnaMapaLazyComponent', () => {
  let component: RazvojnaMapaLazyComponent;
  let fixture: ComponentFixture<RazvojnaMapaLazyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        HttpClientTestingModule
      ],
      declarations: [RazvojnaMapaLazyComponent],
      providers: [
        HttpService,
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RazvojnaMapaLazyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
