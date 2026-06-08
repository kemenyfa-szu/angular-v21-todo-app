import { Component, input } from '@angular/core';
import { Todo } from '../types/todo';
import { LucidePencil, LucideX } from '@lucide/angular';

@Component({
  selector: 'app-todo',
  imports: [LucidePencil, LucideX],
  templateUrl: './todo.html',
  styleUrl: './todo.scss',
})
export class TodoComponent {
  todoData = input.required<Todo>();
}
