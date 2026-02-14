import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { One } from './component/one/one';
import { Two } from './component/two/two';

const routes: Routes = [
  { path: '', redirectTo: '', pathMatch: 'full' },
  { path: 'One', component: One },
  { path: 'Two', component: Two },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
