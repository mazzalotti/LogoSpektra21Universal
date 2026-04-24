import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Routes, RouterModule } from '@angular/router';
import { RazvojnaMapaLazyComponent } from './razvojna-mapa-lazy.component';
import { DetailsPageComponent } from '../shared/content-components/details-page/details-page.component';
import { RazvojnaMapaDetailResolver } from '../../resolvers/razvojna-mapa-detail-resolver.service';
import { CardItemListModule } from '../shared/content-components/card-item-list/card-item-list.module';
import { CoverParallaxHeadModule } from '../shared/content-components/cover-parallax-head/cover-parallax-head.module';


const routes: Routes = [
  {
    path: '',
    component: RazvojnaMapaLazyComponent,
    data: {
      title: 'Razvojna mapa',
      description: 'Logopedski centar - Razvojna mapa',
      keywords: 'Logospektra, Logoped, Razvojna mapa'
    }
  },
  {
    path: ':slug',
    component: DetailsPageComponent, pathMatch: 'full',
    resolve: {
      resolvedData: RazvojnaMapaDetailResolver,
    },
    data: {
      title: 'Razvojna mapa',
      description: 'Logopedski centar - Razvojna mapa',
      keywords: 'Logospektra, Logoped, Razvojna mapa'
    }
  },
];

@NgModule({
  declarations: [
    RazvojnaMapaLazyComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),

    CardItemListModule,
    CoverParallaxHeadModule
  ]
})
export class RazvojnaMapaLazyModule { }
