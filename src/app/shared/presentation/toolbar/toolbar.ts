import { Component } from '@angular/core';
import {TranslateService} from '@ngx-translate/core';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatButtonToggleModule} from '@angular/material/button-toggle';



@Component({
  selector: 'app-toolbar',
  imports: [
    MatToolbarModule,
    MatButtonToggleModule,
  ],
  templateUrl: './toolbar.html',
  styleUrl: './toolbar.css',
})
export class Toolbar {
currentLang = 'en';
languages = ['en', 'es'];

constructor(private translate: TranslateService){
  this.currentLang = translate.getCurrentLang();
}

useLanguage(language: string){
  this.translate.use(language);
}

}
