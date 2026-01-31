import { Component } from '@angular/core';
import { TaskFormComponent } from '../components/task-form.component';
import { TaskListComponent } from '../components/task-list.component';

@Component({
  standalone: true,
  selector: 'app-tasks-page',
  imports: [TaskFormComponent, TaskListComponent],
  template: `
    <h1>Task Manager</h1>
    <app-task-form (taskAdded)="taskList.updateList()"></app-task-form>
    <app-task-list #taskList></app-task-list>
  `
})
export class TasksPageComponent {}
