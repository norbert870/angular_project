import { Injectable, signal, WritableSignal } from '@angular/core';

export type Status = 'todo' | 'in-progress' | 'done';
export type Priority = 'low' | 'medium' | 'high';

export interface Task {
  id: string;
  title: string;
  status: Status;
  priority: Priority;
  createdAt: number;
}

@Injectable({ providedIn: 'root' })
export class TaskService {
  private _tasks: Task[] = JSON.parse(localStorage.getItem('tasks') || '[]');
  tasks: WritableSignal<Task[]> = signal([...this._tasks]);

  addTask(task: Task) {
    this._tasks.push(task);
    this.tasks.set([...this._tasks]); // <-- zmiana referencji, trigger UI
    this.save();
  }

  removeTask(id: string) {
    this._tasks = this._tasks.filter(t => t.id !== id);
    this.tasks.set([...this._tasks]);
    this.save();
  }

  updateStatus(id: string, status: Status) {
    const task = this._tasks.find(t => t.id === id);
    if (task) task.status = status;
    this.tasks.set([...this._tasks]);
    this.save();
  }

  private save() {
    localStorage.setItem('tasks', JSON.stringify(this._tasks));
  }
}
