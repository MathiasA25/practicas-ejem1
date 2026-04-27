import {computed, Injectable, signal} from '@angular/core';
import {University} from '../domain/university.entity';
import {inject } from '@angular/core';
import {UniversityService} from '../infrastructure/university.service';


@Injectable({ providedIn: 'root' })
export class UniversityStore {
  private _universities = signal<University[]>([]);
  private service = inject(UniversityService);

  readonly universities = computed(()=>this._universities());

  loadAll() {
    this.service.getAll().subscribe(data => {
      this._universities.set(data);
    });
  }

}
