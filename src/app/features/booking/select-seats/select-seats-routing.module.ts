import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { SelectSeatsPage } from './select-seats.page';

const routes: Routes = [
  {
    path: '',
    component: SelectSeatsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SelectSeatsPageRoutingModule {}
