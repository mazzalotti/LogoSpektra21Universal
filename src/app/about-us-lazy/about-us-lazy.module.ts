import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Routes, RouterModule } from '@angular/router';

import { AboutUsLazyComponent } from './about-us-lazy.component';

import { CoverParallaxHeadModule } from '../shared/content-components/cover-parallax-head/cover-parallax-head.module';

const routes: Routes = [
  {
    path: '', component: AboutUsLazyComponent,
    data: {
      title: 'O nama',
      description: 'Naš tim čine logopedi, sertifikovani senzorni pedagozi, Marte Meo praktičari, defektolozi različitih profila, reedukatori psihomotorike i psiholozi.',
      keywords: 'Logospektra, Logoped, Pedagog, Dečiji logoped, Marte Meo, ABA metoda'
    }
  },

];

@NgModule({
  declarations: [
    AboutUsLazyComponent,
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),

    CoverParallaxHeadModule,
  ]
})
export class AboutUsLazyModule { }
