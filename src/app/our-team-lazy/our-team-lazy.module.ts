import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Routes, RouterModule } from '@angular/router';

import { RippleModule } from 'primeng/ripple';
import { ButtonModule } from 'primeng/button';

import { TeamMemberCardsComponent } from './team-member-cards/team-member-cards.component';
import { TeamMemberDetailsComponent } from './team-member-details/team-member-details.component';
import { TeamMemberDetailResolver } from '../../resolvers/team-member-detail-resolver.service';
import { TeamMemberSoloCardComponent } from './team-member-solo-card/team-member-solo-card.component';

import { CoverParallaxHeadModule } from '../shared/content-components/cover-parallax-head/cover-parallax-head.module';
import { SafeHtmlModule } from '../shared/pipes/safe-html.module';
import { ZalepiRootUrlModule } from '../shared/pipes/zalepi_root_url.module';

const routes: Routes = [
  {
    path: '',
    component: TeamMemberCardsComponent,
    data: {
      title: 'Stručni tim',
      description: 'Stručni tim',
      keywords: 'Logoped, Stručni tim, Pedagog, Dečiji logoped'
    }
  },

  {
    path: ':slug',
    component: TeamMemberDetailsComponent,
    pathMatch: 'full',
    resolve: {
      resolvedData: TeamMemberDetailResolver,
    },
    data: {
      title: 'Tim',
      description: 'Logospektra - Član tima',
      keywords: 'Logoped, Pedagog, Dečiji logoped'
    }
  },
];

@NgModule({
  declarations: [
    TeamMemberCardsComponent,
    TeamMemberDetailsComponent,
    TeamMemberSoloCardComponent,
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    RippleModule,
    ButtonModule,

    CoverParallaxHeadModule,
    SafeHtmlModule,
    ZalepiRootUrlModule,
  ]
})
export class OurTeamLazyModule { }
