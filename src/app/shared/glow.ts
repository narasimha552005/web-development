import { Directive, ElementRef } from '@angular/core';
@Directive({
  selector:'[appGlow]',
  standalone:true
})
export class GlowDirective{
  constructor(el:ElementRef){
	el.nativeElement.style.boxShadow =
  	'0 0 12px rgba(0,212,255,0.7)';
  }
}
