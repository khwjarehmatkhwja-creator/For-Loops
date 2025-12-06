import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  user=['Rehmat ullah','Khan','Laptops','Angular','Course'];
  students=[
    {name:'Rehmat ullah',age:24,course:'Angular'},
    {name:'Khan',age:25,course:'React'},
    {name:'Ali',age:23,course:'Vue'},
    {name:'Ahmed',age:26,course:'Svelte'},
    {name:'Zara',age:22,course:'Ember'}
  ]
  getName(name:string){
    console.log(name)
    
  }
}