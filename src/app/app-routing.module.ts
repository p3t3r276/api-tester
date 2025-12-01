import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NewStyleComponent } from './components/new-style/new-style.component';
import { OldStyleComponent } from './components/old-style/old-style.component';
import { AppComponent } from './app.component';
import { MainLayoutComponent } from './components/Layout/main-layout/main-layout.component';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {
        path: '',
        component: AppComponent,
      },
      {
        path: 'old-style',
        component: OldStyleComponent,
      },
      {
        path: 'new-style',
        component: NewStyleComponent,
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
