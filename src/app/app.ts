import { Component, signal } from '@angular/core';
import { TruncatePipe } from './truncate-pipe';
import { BigLetterPipe } from './big-letter-pipe';


@Component({
  selector: 'app-root',
  imports: [TruncatePipe, BigLetterPipe],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('pipes');
  text = 'Angular is a powerful framework for building web applications';
  str = "this string should start with first letter big and the rest small"
}
