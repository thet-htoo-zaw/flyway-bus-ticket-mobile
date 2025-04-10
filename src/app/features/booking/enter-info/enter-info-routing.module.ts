import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { EnterInfoPage } from './enter-info.page';

const routes: Routes = [
  {
    path: '',
    component: EnterInfoPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class EnterInfoPageRoutingModule {}
