import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Routes, RouterModule } from '@angular/router';
import { Page404LazyComponent } from './page404-lazy.component';
import { CoverParallaxHeadModule } from '../shared/content-components/cover-parallax-head/cover-parallax-head.module';


const routes: Routes = [
  { path: '', component: Page404LazyComponent }
];

@NgModule({
  declarations: [
    Page404LazyComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    CoverParallaxHeadModule
  ]
})
export class Page404LazyModule { }
