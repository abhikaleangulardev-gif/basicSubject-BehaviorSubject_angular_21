import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { HeaderPages } from './header/header-pages/header-pages';
import { One } from './component/one/one';
import { Two } from './component/two/two';

@NgModule({
  declarations: [
    App,
    HeaderPages,
    One,
    Two
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
