import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Routes, RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { KontaktLazyComponent } from './kontakt-lazy.component';
import { SendContactFormComponent } from './send-contact-form/send-contact-form.component';
import { ContactInfoDataComponent } from './contact-info-data/contact-info-data.component';
import { SamoSlovaDirective } from '../shared/directives/samo-slova.directive';
import { PhoneDirective } from '../shared/directives/phone.directive';

const routes: Routes = [
  {
    path: '',
    component: KontaktLazyComponent,
    data: {
      title: 'Kontakt',
      description: 'Logopedski centar - Kontakt podaci',
      keywords: 'Logospektra, Logoped, Kontakt'
    }
  },
];

@NgModule({
  declarations: [
    KontaktLazyComponent,
    SendContactFormComponent,
    ContactInfoDataComponent,
    SamoSlovaDirective,
    PhoneDirective,
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    ReactiveFormsModule,
    FormsModule,
  ]
})
export class KontaktLazyModule { }
