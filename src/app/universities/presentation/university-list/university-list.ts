import {Component, input, output} from '@angular/core';
import {UniversityItem} from '../university-item/university-item';
import {University} from '../../domain/university.entity';



@Component({
  selector: 'app-university-list',
  imports: [
    UniversityItem
  ],
  templateUrl: './university-list.html',
  styleUrl: './university-list.css',
})
export class UniversityList {
  universities = input.required<University[]>();

}
