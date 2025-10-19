import { Component, OnChanges, OnInit } from '@angular/core';
import { TasklistService } from '../tasklist.service';
import { Form, FormControl, FormGroup, FormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-tasklist',
  templateUrl: './tasklist.component.html',
  styleUrl: './tasklist.component.css'
})
export class TasklistComponent implements OnInit{
  newTask = new FormGroup({
    title :new FormControl('',[Validators.required]),
    description : new FormControl('',[Validators.required])
  })
  searchTask = new FormGroup({
    search : new FormControl('',[Validators.required])
  })
  tasks : any[] =[]
  constructor(private tasklist :TasklistService){
  }
  ngOnInit(){
    this.tasks = this.tasklist.getTasks()
  }
  onSubmit(){
    console.log("submit success");
    if(this.newTask.valid){
      this.tasklist.addTasks(this.newTask.value);
      this.tasks = this.tasklist.getTasks();
      this.newTask.reset();
    }
  }
  onSearch(){
    const matches = this.tasks.filter(task =>
    task.title.toLowerCase().includes(this.searchTask.controls.search.value?.toLocaleLowerCase()) ||
    task.description.toLowerCase().includes(this.searchTask.value)
  );

  console.log('Matching tasks:', matches);
  }
  get title():FormControl{
    return this.newTask.get('title') as FormControl
  }
  get description():FormControl{
    return this.newTask.get('description') as FormControl
  }
  get search():FormControl{
    return this.searchTask.get('search') as FormControl
  }
}
