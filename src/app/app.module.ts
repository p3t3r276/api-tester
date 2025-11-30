import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FormsModule } from '@angular/forms';
import { OldStyleComponent } from './components/old-style/old-style.component';
import { NewStyleComponent } from './components/new-style/new-style.component';

@NgModule({
  declarations: [
    AppComponent,
    OldStyleComponent,
    NewStyleComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
