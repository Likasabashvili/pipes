import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'bigLetter',
})
export class BigLetterPipe implements PipeTransform {
  transform(value: string): any {
    if (!value)
      return value
        .split(' ')
        .map((word) => (word ? word[0].toUpperCase() + word.slice(1).toLowerCase() : ''))
        .join(' ');
  }
}
