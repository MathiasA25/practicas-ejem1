import {Component, inject, OnInit, signal} from '@angular/core';
import {Toolbar} from './shared/presentation/toolbar/toolbar';
import {UniversityList} from './universities/presentation/university-list/university-list';
import {Footer} from './shared/presentation/footer/footer';
import {UniversityStore} from './universities/application/university.store';
import {TranslateService} from '@ngx-translate/core';

@Component({
  selector: 'app-root',
  imports: [Toolbar, UniversityList, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  private store = inject(UniversityStore);
  protected universities = this.store.universities;

  constructor(private translate: TranslateService) {
    translate.setDefaultLang('en');
    translate.use('en');
  }

  ngOnInit() {
    this.store.loadAll();
  }
}
