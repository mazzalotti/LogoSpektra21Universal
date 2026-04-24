import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CardItemListComponent } from '../card-item-list/card-item-list.component';
import { ZalepiRootUrlModule } from '../../pipes/zalepi_root_url.module';


@NgModule({
  declarations: [
    CardItemListComponent,
  ],
  imports: [
    CommonModule,
    RouterModule,
    ZalepiRootUrlModule
  ],
  exports: [
    CommonModule,
    CardItemListComponent,
  ],
  providers: [

  ]
})
export class CardItemListModule { }
