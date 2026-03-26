import { Directive, ElementRef, OnInit } from '@angular/core';
@Directive({
 selector:'[appTyping]',
 standalone:true
})
export class TypingDirective implements OnInit{
 constructor(private el:ElementRef){}
 ngOnInit(){
   this.el.nativeElement.style.opacity='0.8';
 }
}
