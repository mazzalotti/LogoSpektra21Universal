import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Routes, RouterModule } from '@angular/router';
import { TretmaniLazyComponent } from './tretmani-lazy.component';
import { DetailsPageComponent } from '../shared/content-components/details-page/details-page.component';
import { TretmanDetailResolver } from '../../resolvers/tretman-detail-resolver.service';
import { CardItemListModule } from '../shared/content-components/card-item-list/card-item-list.module';
import { CoverParallaxHeadModule } from '../shared/content-components/cover-parallax-head/cover-parallax-head.module';


const routes: Routes = [
  {
    path: '',
    component: TretmaniLazyComponent,
    data: {
      title: 'Tretmani',
      description: 'Logopedski centar - Tretmani',
      keywords: 'Logospektra, Logoped, Tretmani'
    }
  },
  {
    path: ':slug',
    component: DetailsPageComponent, pathMatch: 'full',
    resolve: {
      resolvedData: TretmanDetailResolver,
    },
    data: {
      title: 'Tretman',
      description: 'Logopedski centar - Tretman',
      keywords: 'Logospektra, Logoped'
    }
  },
];

@NgModule({
  declarations: [
    TretmaniLazyComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),

    CardItemListModule,
    CoverParallaxHeadModule
  ]
})
export class TretmaniLazyModule { }
