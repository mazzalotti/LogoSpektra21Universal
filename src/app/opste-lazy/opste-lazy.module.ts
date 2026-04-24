import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Routes, RouterModule } from '@angular/router';
import { DetailsPageComponent } from '../shared/content-components/details-page/details-page.component';
import { OpsteDetailResolver } from '../../resolvers/opste-detail-resolver.service';

const routes: Routes = [
  { path: '', loadChildren: () => import('../page404-lazy/page404-lazy.module').then(m => m.Page404LazyModule) },
  {
    path: ':slug',
    component: DetailsPageComponent, pathMatch: 'full',
    resolve: {
      resolvedData: OpsteDetailResolver,
    }
  }
];

@NgModule({
  declarations: [

  ],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
  ]
})
export class OpsteLazyModule { }
