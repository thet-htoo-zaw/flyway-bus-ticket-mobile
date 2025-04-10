import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { IonicModule } from '@ionic/angular';
import { HeaderComponent } from './components/header/header.component';
import { ToolbarHeaderComponent } from './components/toolbar-header/toolbar-header.component';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    TranslateModule,
    IonicModule,
    HeaderComponent,
    ToolbarHeaderComponent
  ],
  exports: [
    TranslateModule,
    IonicModule,
    HeaderComponent,
    ToolbarHeaderComponent
  ]
})
export class SharedModule { }
