import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CapsuleCard } from '../capsule-card/capsule-card';
import { CapsuleForm } from '../capsule-form/capsule-form';
import { CapsuleService } from '../../../services/capsule.service';
import { Capsule } from '../../../models/capsule.model';

@Component({
  selector: 'app-capsules',
  standalone: true,
  imports: [CommonModule, CapsuleCard, CapsuleForm],
  templateUrl: './capsules.html',
  styleUrls: ['./capsules.css'],
})
export class Capsules implements OnInit {

  capsules: Capsule[] = [];

  constructor(private capsuleService: CapsuleService) {}

  ngOnInit(): void {
    this.refresh();
  }

  refresh(): void {
    this.capsules = this.capsuleService.getAll();
  }

  remove(id: number): void {
    this.capsuleService.delete(id);
    this.refresh();
  }
}