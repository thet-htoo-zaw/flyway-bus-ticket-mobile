import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { MenuPageRoutingModule } from './menu-routing.module';

import { MenuPage } from './menu.page';
import { AboutUsComponent } from './components/about-us/about-us.component';
import { ToolbarHeaderComponent } from "../../shared/components/toolbar-header/toolbar-header.component";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    MenuPageRoutingModule,
    AboutUsComponent,
    ToolbarHeaderComponent
],
  declarations: [MenuPage]
})
export class MenuPageModule {}
