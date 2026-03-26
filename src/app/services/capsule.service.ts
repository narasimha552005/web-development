import { Injectable } from '@angular/core';
import { Capsule } from '../models/capsule.model';
@Injectable({ providedIn:'root' })
export class CapsuleService {
  private capsules:Capsule[]=[];
  private id=0;
  getAll(){
	return this.capsules;
  }
  add(c:Omit<Capsule,'id'|'opened'>){
	this.capsules.push({
  	...c,
  	id:this.id++,
  	opened:false
    });
  }
  delete(id:number){
	this.capsules =
  	this.capsules.filter(c=>c.id!==id);
  }
}
