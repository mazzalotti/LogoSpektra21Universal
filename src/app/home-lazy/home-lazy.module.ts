import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Routes, RouterModule } from '@angular/router';
import { HomeLazyComponent } from './home-lazy.component';
import { HomeMethodsComponent } from './home-methods/home-methods.component';
import { NzCarouselModule } from 'ng-zorro-antd/carousel';
import { SafeHtmlModule } from '../shared/pipes/safe-html.module';


const routes: Routes = [
  {
    path: '',
    component: HomeLazyComponent,
    pathMatch: 'full',
    data: {
      title: '',
      description: 'Visoko edukovani kadar logopeda kreira za Vaše dete individualni program tretmana nakon detaljne procene savremenim dijagnostičkim metodama. Lokacija: Novi Beograd',
      keywords: 'Logospektra, Logoped, Logopedski tretmani, Pedagog, Dečiji logoped'
    }
  },
];

@NgModule({
  declarations: [
    HomeLazyComponent,
    HomeMethodsComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    NzCarouselModule,
    SafeHtmlModule,
  ]
})
export class HomeLazyModule { }
