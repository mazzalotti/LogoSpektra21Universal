import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Routes, RouterModule } from '@angular/router';
import { PoremecajiLazyComponent } from './poremecaji-lazy.component';
import { PoremecajiDetailResolver } from '../../resolvers/poremecaji-detail-resolver.service';
import { DetailsPageComponent } from '../shared/content-components/details-page/details-page.component';
import { CardItemListModule } from '../shared/content-components/card-item-list/card-item-list.module';
import { CoverParallaxHeadModule } from '../shared/content-components/cover-parallax-head/cover-parallax-head.module';


const routes: Routes = [
  {
    path: '',
    component: PoremecajiLazyComponent,
    data: {
      title: 'Govorno jezički i razvojni poremećaji',
      description: 'Logopedski centar - Govorno jezički i razvojni poremećaji',
      keywords: 'Logospektra, Logoped'
    }
  },
  {
    path: ':slug',
    component: DetailsPageComponent, pathMatch: 'full',
    resolve: {
      resolvedData: PoremecajiDetailResolver,
    },
    data: {
      title: 'Govorno jezički i razvojni poremećaj',
      description: 'Logopedski centar - Govorno jezički i razvojni poremećaj',
      keywords: 'Logospektra, Logoped'
    }
  },
];

@NgModule({
  declarations: [
    PoremecajiLazyComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),

    CardItemListModule,
    CoverParallaxHeadModule
  ]
})
export class PoremecajiLazyModule { }
