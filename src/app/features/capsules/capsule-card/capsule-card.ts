import { Component,Input,Output,EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Capsule } from '../../../models/capsule.model';
@Component({
 selector:'app-capsule-card',
 standalone:true,
 imports:[CommonModule],
 templateUrl:'./capsule-card.html',
 styleUrls:['./capsule-card.css']
})
export class CapsuleCard{
 @Input() capsule!:Capsule;
 @Output() remove=new EventEmitter<number>();
 delete(){
   this.remove.emit(this.capsule.id);
 }
 moodClass(){
   return 'mood-'+this.capsule.mood;
 }
}
