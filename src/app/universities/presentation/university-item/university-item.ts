import {Component, inject, input} from '@angular/core';
import {
  MatCard,
  MatCardActions, MatCardContent,
  MatCardHeader, MatCardImage,
  MatCardSubtitle,
  MatCardTitle,
  MatCardTitleGroup
} from '@angular/material/card';
import {DatePipe} from '@angular/common';
import {MatButton, MatIconButton} from '@angular/material/button';
import {TranslatePipe} from '@ngx-translate/core';
import {MatIcon} from '@angular/material/icon';
import {University} from '../../domain/university.entity';
import {MatSnackBar} from '@angular/material/snack-bar';

@Component({
  selector: 'app-university-item',
  imports: [
    MatCard,
    MatCardHeader,
    MatCardTitle,
    MatCardSubtitle,
    MatCardContent,
    MatCardActions,
    MatButton,
    MatCardImage,
    TranslatePipe,
  ],
  templateUrl: './university-item.html',
  styleUrl: './university-item.css',
})
export class UniversityItem {
  private snackBar = inject(MatSnackBar);
  university = input.required<University>();

  async shareUniversity() {
   const shareInfo = {
     title: this.university().name,
     url: this.university().primaryWebPage
   };

   if (navigator.share){
     try{
       await navigator.share(shareInfo);
       this.snackBar.open('Shared successfully!','Close',{duration:3000});
     }catch(error){
       this.snackBar.open('Shared failed!','Close',{duration:3000});
     }
   } else{
     try{
      await navigator.clipboard.writeText(shareInfo.url);
      this.snackBar.open('URL copied to clipboard!', 'Close', {duration:3000});
     }catch(error){
       this.snackBar.open('Failed to copy URL.', 'Close', {duration:3000});
     }
   }
  }

  onImageError(event: ErrorEvent) {
    (event.target as HTMLImageElement).src = 'https://placehold.co/400x200?text=No+Logo';
  }
}
