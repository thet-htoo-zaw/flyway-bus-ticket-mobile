import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ProfilePageRoutingModule } from './profile-routing.module';

import { ProfilePage } from './profile.page';
import { SharedModule } from 'src/app/shared/shared.module';
import { UpdateProfileComponent } from './components/update-profile/update-profile.component';
import { ChangePasswordComponent } from './components/change-password/change-password.component';
import { MatFormField, MatLabel } from '@angular/material/input';
import { MatSelectModule} from '@angular/material/select'

import { ComingSoonComponent } from './components/coming-soon/coming-soon.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ProfilePageRoutingModule,
    SharedModule,
    ReactiveFormsModule,
    MatFormField,
    MatLabel,
    MatSelectModule
],
  declarations: [
    ProfilePage,
    ChangePasswordComponent,
    UpdateProfileComponent,
    ComingSoonComponent
  ]
})
export class ProfilePageModule {}
