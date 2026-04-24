import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Routes, RouterModule } from '@angular/router';
import { BlogLazyComponent } from './blog-lazy.component';
import { BlogPostDetailComponent } from './blog-post-detail/blog-post-detail.component';
import { BlogPostDetailResolver } from '../../resolvers/blog-post-detail-resolver.service';
import { CoverParallaxHeadModule } from '../shared/content-components/cover-parallax-head/cover-parallax-head.module';
import { SafeHtmlModule } from '../shared/pipes/safe-html.module';
import { ZalepiRootUrlModule } from '../shared/pipes/zalepi_root_url.module';
import { HrefToRouterLinkModule } from '../shared/directives/href-to-router-linkl.module';

const routes: Routes = [
  
  {
    path: '',
    component: BlogLazyComponent,
    data: {
      title: 'Blog',
      description: 'Logopedski centar - Blog',
      keywords: 'Logospektra, Logoped, Blog'
    }
  },
  {
    path: ':slug',
    component: BlogPostDetailComponent,
    pathMatch: 'full',
    resolve: {
      resolvedData: BlogPostDetailResolver,
    },
  },
];

@NgModule({
  declarations: [
    BlogLazyComponent,
    BlogPostDetailComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),

    CoverParallaxHeadModule,
    SafeHtmlModule,
    ZalepiRootUrlModule,
    HrefToRouterLinkModule
  ]
})
export class BlogLazyModule { }
