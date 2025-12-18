import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('Hot Cold Observable');

  coldObservable$ = new Observable<number>((observer) => {
    const randomNum = Math.floor(Math.random() * 90);
    observer.next(randomNum);
    observer.complete();
  });

  secondRandomNum = Math.floor(Math.random() * 90);

  hotObservable$ = new Observable<number>((observer) => {
    observer.next(this.secondRandomNum);
    observer.complete();
  });

  constructor() {
    console.log('РЕЗУЛЬТАТ РАБОТЫ COLD OBSERVABLE');
    this.coldObservable$.subscribe({
      next: (value) => console.log(`Subscriber 1: ${value}`),
    });
    this.coldObservable$.subscribe({
      next: (value) => console.log(`Subscriber 2: ${value}`),
    });

    console.log('РЕЗУЛЬТАТ РАБОТЫ HOT OBSERVABLE');

    this.hotObservable$.subscribe({
      next: (value) => console.log(`Subscriber 1: ${value}`),
    });
    this.hotObservable$.subscribe({
      next: (value) => console.log(`Subscriber 2: ${value}`),
    });
  }
}
