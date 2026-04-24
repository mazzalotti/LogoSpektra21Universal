import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HrefToRouterLinkDirective } from './href-to-router-link.directive';


@NgModule({
  declarations: [
    HrefToRouterLinkDirective,
  ],
  imports: [
    CommonModule,
  ],
  exports: [
    CommonModule,
    HrefToRouterLinkDirective,
  ],
  providers: [

  ]
})
export class HrefToRouterLinkModule { }
