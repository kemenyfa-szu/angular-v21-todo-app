import { Component, signal, computed } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TodoComponent } from './todo/todo';
import { Todo } from './types/todo';
import { LucidePlus } from '@lucide/angular';

@Component({
  selector: 'app-root',
  imports: [LucidePlus, TodoComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('v21-ismi');

  public todos: Todo[] = [];

  constructor() {
    this.todos = [
      { id: 1, isCompleted: false, text: 'Take out trash' },
      { id: 2, isCompleted: false, text: 'Feed the dog' },
      { id: 3, isCompleted: false, text: 'Mow the grass' },
    ];
  }
}
