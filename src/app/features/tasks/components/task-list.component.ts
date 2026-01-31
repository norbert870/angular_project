import { Component, ChangeDetectionStrategy } from '@angular/core';
import { TaskService, Status } from '../../../core/services/task.service';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-task-list',
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="filters">
      <button class="filter-btn" (click)="filter()">All</button>
      <button class="filter-btn" (click)="filter('todo')">Todo</button>
      <button class="filter-btn" (click)="filter('done')">Done</button>
    </div>

    <!-- Lista zadań -->
    <div *ngFor="let task of filteredTasks()" class="task-item">
      <div class="task-info">
        <span class="task-title">{{ task.title }}</span>
        <span class="task-status {{ task.status }}">{{ task.status }}</span>
        <span class="task-priority {{ task.priority }}">{{ task.priority }}</span>
      </div>
      <div class="task-actions">
        <button class="done-btn" (click)="done(task.id)">✔</button>
        <button class="remove-btn" (click)="remove(task.id)">❌</button>
      </div>
    </div>
  `,
  styleUrls: ['./task-list.component.css']
})
export class TaskListComponent {
  filteredTasks = () => this.taskService.tasks();

  constructor(public taskService: TaskService) {}

  done(id: string) {
    this.taskService.updateStatus(id, 'done');
  }

  remove(id: string) {
    this.taskService.removeTask(id);
  }

  filter(status?: Status) {
    this.filteredTasks = status
      ? () => this.taskService.tasks().filter(t => t.status === status)
      : () => this.taskService.tasks();
  }
}
