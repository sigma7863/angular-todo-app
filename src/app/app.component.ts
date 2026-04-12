import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import type { Todo } from './types';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  todos: Todo[] = [];
  text = '';

  addTodo() {
    if (!this.text.trim()) return;

    this.todos.push({
      id: Date.now(),
      text: this.text,
      completed: false,
    });

    this.text = '';
  }

  toggleTodo(id: number) {
    const t = this.todos.find((t) => t.id === id);
    if (t) t.completed = !t.completed;
  }

  deleteTodo(id: number) {
    this.todos = this.todos.filter((t) => t.id !== id);
  }

  get remaining() {
    return this.todos.filter((t) => !t.completed).length;
  }
}
