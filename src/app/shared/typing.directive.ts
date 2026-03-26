import { Directive, ElementRef, Input, OnChanges } from '@angular/core';
@Directive({
  selector:'[typing]',
  standalone:true
})
export class TypingDirective implements OnChanges{
  @Input('typing') text='';
  constructor(private el:ElementRef){}
  ngOnChanges(){
	let i=0;
	this.el.nativeElement.innerText='';
	const interval=setInterval(()=>{
  	this.el.nativeElement.innerText+=this.text[i];
  	i++;
  	if(i>=this.text.length) clearInterval(interval);
	},25);
  }
}
