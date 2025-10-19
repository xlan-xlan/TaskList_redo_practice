import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TasklistService {

  private tasks = [
  {
    title: 'Design Homepage Layout',
    description: 'Create wireframes and a mockup for the new homepage layout.'
  },
  {
    title: 'Update User Profile Feature',
    description: 'Enhance the user profile page with new fields and validation.'
  },
  {
    title: 'Fix Bugs in Task Management Module',
    description: 'Resolve the bugs reported in the task management module.'
  },
  {
    title: 'Develop Notification System',
    description: 'Implement a notification system for task updates.'
  },
  {
    title: 'Code Review for Authentication Module',
    description: 'Conduct a code review for the recently developed authentication module.',
  },
  ]
  getTasks(){
    return this.tasks
  }
  addTasks(newTask:any){
    this.tasks.push(newTask);
  }
}
