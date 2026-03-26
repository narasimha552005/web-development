import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { CapsuleService } from '../../../services/capsule.service';

@Component({
  selector: 'app-capsule-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './capsule-form.html',
  styleUrls: ['./capsule-form.css']
})
export class CapsuleForm {

  @Output() capsuleAdded = new EventEmitter<void>();

  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private capsuleService: CapsuleService
  ) {
    this.form = this.fb.group({
      title: [''],
      message: [''],
      unlockDate: [''],
      mood: ['happy']
    });
  }

  save() {

    if (this.form.valid) {

      const data = this.form.value as any;

      this.capsuleService.add(data);

      const today = new Date().toISOString().split('T')[0];

      if (data.unlockDate === today) {
        alert("🚀 Your capsule unlocks today!");
      }

      this.capsuleAdded.emit();

      this.form.reset({ mood: 'happy' });
    }
  }
}