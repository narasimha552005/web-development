import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InsightEngine } from '../../../services/insight-engine';
import { CapsuleService } from '../../../services/capsule.service';
import { Capsule } from '../../../models/capsule.model';

@Component({
  selector: 'app-insights',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './insights.html',
  styleUrls: ['./insights.css']
})
export class Insights implements OnInit {

  stats: any = {
    happy: 0,
    sad: 0,
    motivated: 0
  };

  advice = '';
  capsules: Capsule[] = [];

  constructor(
    private engine: InsightEngine,
    private capsuleService: CapsuleService
  ) {}

  ngOnInit(): void {
    this.refresh();
  }

  refresh(): void {
    this.stats = this.engine.getMoodSummary();
    this.advice = this.engine.generateAdvice();
    this.capsules = this.capsuleService.getAll();
  }

  isFinished(c: Capsule): boolean {
    const today = new Date().toISOString().split('T')[0];
    return c.unlockDate <= today;
  }
}