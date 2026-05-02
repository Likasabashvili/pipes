import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'truncate',
})
export class TruncatePipe implements PipeTransform {
    transform(string: string, limit: number): any {
    if (!string){
      return string;
    }if (string.length > limit) {
      return string.slice(0, limit) + '...';
    }
  }
  
}
