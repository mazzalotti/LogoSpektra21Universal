import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Routes, RouterModule } from '@angular/router';
import { NzImageModule } from 'ng-zorro-antd/image';
import { GalerijaLazyComponent } from './galerija-lazy.component';
import { CoverParallaxHeadModule } from '../shared/content-components/cover-parallax-head/cover-parallax-head.module';
import { ZalepiRootUrlModule } from '../shared/pipes/zalepi_root_url.module';



const routes: Routes = [
  {
    path: '',
    component: GalerijaLazyComponent,
    data: {
      title: 'Galerija',
      description: 'Logopedski centar - Galerija',
      keywords: 'Logospektra, Logoped'
    }
  },
];

@NgModule({
  declarations: [
    GalerijaLazyComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    NzImageModule,

    CoverParallaxHeadModule,
    ZalepiRootUrlModule,
  ]
})
export class GalerijaLazyModule { }
