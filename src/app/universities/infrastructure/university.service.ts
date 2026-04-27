import {inject, Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {UniversityAssembler} from '../application/university.assembler';
import {map, Observable} from 'rxjs';
import {University} from '../domain/university.entity';
import {UniversityResource} from './university.response';


@Injectable({
  providedIn: 'root',
})
export class UniversityService {
  private baseUrl = 'http://universities.hipolabs.com';
  private http = inject(HttpClient);
  private assembler = new UniversityAssembler();

 getAll(): Observable<University[]>{
   return this.http.get<UniversityResource[]>(`${this.baseUrl}/search`, {
     params: { country: 'Peru' }
   }).pipe(
     map(resources => this.assembler.toEntitiesFromResponse(resources))
   );
 }

}
