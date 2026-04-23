import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';   // IMPORTANT

import { AppComponent } from './app.component';

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    FormsModule   // REQUIRED for ngModel
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
