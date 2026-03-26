import { Injectable } from '@angular/core';
import { CapsuleService } from './capsule.service';

@Injectable({ providedIn: 'root' })
export class InsightEngine {

  constructor(private capsule: CapsuleService){}

  getMoodSummary(){
    const stats = {
      happy: 0,
      sad: 0,
      motivated: 0
    };

    this.capsule.getAll().forEach(c => {
      stats[c.mood as keyof typeof stats]++;
    });

    return stats;
  }

  generateAdvice(){
    const s = this.getMoodSummary();

    if(s.sad > s.happy)
      return "Rest and reset. Tomorrow improves.";

    if(s.happy > s.sad)
      return "Keep nurturing your joy.";

    return "Your journey is balanced.";
  }
}