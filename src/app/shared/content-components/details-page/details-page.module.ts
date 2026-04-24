import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
/*import { RouterModule } from '@angular/router';*/
import { DetailsPageComponent } from './details-page.component';
import { CoverParallaxHeadModule } from '../cover-parallax-head/cover-parallax-head.module';
import { SafeHtmlModule } from '../../pipes/safe-html.module';
import { ZalepiRootUrlModule } from '../../pipes/zalepi_root_url.module';
import { HrefToRouterLinkModule } from '../../directives/href-to-router-linkl.module';


@NgModule({
  declarations: [
    DetailsPageComponent,
  ],
  imports: [
    CommonModule,
    /*RouterModule,*/
    CoverParallaxHeadModule,
    SafeHtmlModule,
    ZalepiRootUrlModule,
    HrefToRouterLinkModule
  ],
  exports: [
    CommonModule,
    DetailsPageComponent,
  ],
  providers: [

  ]
})
export class DetailsPageModule { }
