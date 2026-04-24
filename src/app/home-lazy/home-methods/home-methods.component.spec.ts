import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpService } from '../../../services/http.service';

import { HomeMethodsComponent } from './home-methods.component';

describe('HomeMethodsComponent', () => {
  let component: HomeMethodsComponent;
  let fixture: ComponentFixture<HomeMethodsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        HttpClientTestingModule
      ],
      declarations: [HomeMethodsComponent],
      providers: [
        HttpService,
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HomeMethodsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
