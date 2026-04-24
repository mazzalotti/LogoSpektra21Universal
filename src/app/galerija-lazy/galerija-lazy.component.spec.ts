import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpService } from '../../services/http.service';

import { GalerijaLazyComponent } from './galerija-lazy.component';

describe('GalerijaLazyComponent', () => {
  let component: GalerijaLazyComponent;
  let fixture: ComponentFixture<GalerijaLazyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        HttpClientTestingModule
      ],
      declarations: [GalerijaLazyComponent]
      ,
      providers: [
        HttpService,
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GalerijaLazyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
