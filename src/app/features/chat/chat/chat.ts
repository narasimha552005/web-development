import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FutureAiService } from '../../../services/future-ai';
import { MemoryService } from '../../../services/memory';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chat.html',
  styleUrls: ['./chat.css']
})
export class ChatComponent {

  message = '';

  constructor(
    public memory: MemoryService,
    private futureAi: FutureAiService
  ) {}

  send() {
    if (!this.message.trim()) return;

    this.futureAi.generateReply(this.message);
    this.message = '';
  }
}