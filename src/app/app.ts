import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { NotificationService } from './services/notification';
@Component({
  selector:'app-root',
  standalone:true,
  imports:[RouterOutlet, RouterLink],
  templateUrl:'./app.html',
  styleUrls:['./app.css']
})
export class App{
  constructor(private notify:NotificationService){}
}
