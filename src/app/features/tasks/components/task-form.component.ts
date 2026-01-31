import { Component, Output, EventEmitter } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TaskService, Priority } from '../../../core/services/task.service';

@Component({
  standalone: true,
  selector: 'app-task-form',
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="submit()">
      <input placeholder="Task title" formControlName="title" />
      <select formControlName="priority">
        <option *ngFor="let p of priorities" [value]="p">{{ p | titlecase }}</option>
      </select>
      <button type="submit">Add Task</button>
    </form>
  `,
  styleUrls: ['./task-form.component.css']
})
export class TaskFormComponent {
  priorities: Priority[] = ['low', 'medium', 'high'];
  form;

  constructor(private fb: FormBuilder, private taskService: TaskService) {
    this.form = this.fb.group({
      title: ['', Validators.required],
      priority: ['medium']
    });
  }

 @Output() taskAdded = new EventEmitter<void>();

 submit() {
  if (this.form.invalid) return;

  const priority = this.form.value.priority as Priority; // <-- rzutowanie

  this.taskService.addTask({
    id: crypto.randomUUID(),
    title: this.form.value.title!,
    priority: priority,
    status: 'todo',
    createdAt: Date.now()
  });

  this.form.reset({ priority: 'medium' });
  this.taskAdded.emit();
}
}
