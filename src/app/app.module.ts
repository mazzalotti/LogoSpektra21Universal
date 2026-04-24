import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { Routes, RouterModule } from '@angular/router';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';

import { ToastModule } from 'primeng/toast';
import { RippleModule } from 'primeng/ripple';
import { ButtonModule } from 'primeng/button';


import { LoaderInterceptor } from '../interceptors/loader-interceptor.service';

import { NzBackTopModule } from 'ng-zorro-antd/back-top';
import { NzMenuModule } from 'ng-zorro-antd/menu';

import { AppComponent } from './app.component';
import { MenuOnHoverComponent } from './shared/content-components/header/menu-on-hover/menu-on-hover.component';
import { FooterComponent } from './shared/content-components/footer/footer.component';

import { LazyLoadImageModule, LAZYLOAD_IMAGE_HOOKS, ScrollHooks } from "ng-lazyload-image";


import { MyLoaderComponent } from './shared/content-components/my-loader/my-loader.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NZ_I18N } from 'ng-zorro-antd/i18n';
import { en_US } from 'ng-zorro-antd/i18n';
import { registerLocaleData } from '@angular/common';
import en from '@angular/common/locales/en';
import { ScullyLibModule } from '@scullyio/ng-lib';
import { HeaderComponent } from './shared/content-components/header/header.component';
import { ZalepiRootUrlModule } from './shared/pipes/zalepi_root_url.module';
import { DetailsPageModule } from './shared/content-components/details-page/details-page.module';
import { FooterItemWrapperComponent } from './shared/content-components/footer/footer-item-wrapper/footer-item-wrapper.component';
import { FooterContactInfoComponent } from './shared/content-components/footer/footer-contact-info/footer-contact-info.component';
import { FooterRecentPostsComponent } from './shared/content-components/footer/footer-recent-posts/footer-recent-posts.component';
import { HamburgerMenuComponent } from './shared/content-components/header/hamburger-menu/hamburger-menu.component';
import { ListOfFriendsComponent } from './shared/content-components/footer/list-of-friends/list-of-friends.component';

registerLocaleData(en);

const appRoutes: Routes = [

  { path: '', loadChildren: () => import('./home-lazy/home-lazy.module').then(m => m.HomeLazyModule) },

  { path: 'o-nama', loadChildren: () => import('./about-us-lazy/about-us-lazy.module').then(m => m.AboutUsLazyModule) },
  { path: 'nas-tim', loadChildren: () => import('./our-team-lazy/our-team-lazy.module').then(m => m.OurTeamLazyModule) },

  { path: 'razvojna-mapa', loadChildren: () => import('./razvojna-mapa-lazy/razvojna-mapa-lazy.module').then(m => m.RazvojnaMapaLazyModule) },
  { path: 'poremecaji', loadChildren: () => import('./poremecaji-lazy/poremecaji-lazy.module').then(m => m.PoremecajiLazyModule) },
  { path: 'tretmani', loadChildren: () => import('./tretmani-lazy/tretmani-lazy.module').then(m => m.TretmaniLazyModule) },

  { path: 'galerija', loadChildren: () => import('./galerija-lazy/galerija-lazy.module').then(m => m.GalerijaLazyModule) },

  { path: 'blog', loadChildren: () => import('./blog-lazy/blog-lazy.module').then(m => m.BlogLazyModule) },
  { path: 'blog-test', loadChildren: () => import('./blog-lazy/blog-lazy.module').then(m => m.BlogLazyModule) },

  { path: 'kontakt', loadChildren: () => import('./kontakt-lazy/kontakt-lazy.module').then(m => m.KontaktLazyModule) },

  { path: 'opste', loadChildren: () => import('./opste-lazy/opste-lazy.module').then(m => m.OpsteLazyModule) },

  { path: '404', loadChildren: () => import('./page404-lazy/page404-lazy.module').then(m => m.Page404LazyModule) },
  { path: '**', loadChildren: () => import('./page404-lazy/page404-lazy.module').then(m => m.Page404LazyModule) },
  
];

@NgModule({
  declarations: [
    AppComponent,
    MenuOnHoverComponent,
    FooterComponent,

    MyLoaderComponent,
    HeaderComponent,
    FooterItemWrapperComponent,
    FooterContactInfoComponent,
    FooterRecentPostsComponent,
    HamburgerMenuComponent,
    ListOfFriendsComponent,
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    RouterModule.forRoot(appRoutes, {
      //scrollPositionRestoration: 'top'
      scrollPositionRestoration: 'enabled'
    }),
    HttpClientModule,
    LazyLoadImageModule,

    NgbModule,

    NzBackTopModule,
    NzMenuModule,

    ToastModule,
    RippleModule,
    ButtonModule,

    ScullyLibModule,

    DetailsPageModule,
    ZalepiRootUrlModule,
  ],
  providers: [
    //{ provide: LAZYLOAD_IMAGE_HOOKS, useClass: ScrollHooks },
    { provide: HTTP_INTERCEPTORS, useClass: LoaderInterceptor, multi: true },
    { provide: NZ_I18N, useValue: en_US }
  ],
  bootstrap: [AppComponent],
})
export class AppModule { }
