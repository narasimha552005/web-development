import { Injectable } from '@angular/core';

export interface ChatMessage {
  role: 'user' | 'ai';
  text: string;
}

@Injectable({ providedIn: 'root' })
export class MemoryService {

  private history: ChatMessage[] = [];

  private context = {
    userName: null as string | null,
    askedName: false,
    activeEmotion: null as string | null,
    stage: 0,
    emotionDetails: [] as string[],
    topics: [] as string[]
  };

  add(role: 'user' | 'ai', text: string) {
    this.history.push({ role, text });
  }

  getHistory() {
    return [...this.history];
  }

  setName(name: string) {
    this.context.userName = name;
  }

  getName(): string | null {
    return this.context.userName;
  }

  hasAskedName(): boolean {
    return this.context.askedName;
  }

  markAskedName() {
    this.context.askedName = true;
  }

  setEmotion(emotion: string) {
    this.context.activeEmotion = emotion;
    this.context.stage = 1;
    this.context.emotionDetails = [];
  }

  getEmotion() {
    return this.context.activeEmotion;
  }

  getStage() {
    return this.context.stage;
  }

  nextStage() {
    this.context.stage++;
  }

  addEmotionDetail(text: string) {
    this.context.emotionDetails.push(text);
  }

  getEmotionDetails() {
    return [...this.context.emotionDetails];
  }

  clearEmotion() {
    this.context.activeEmotion = null;
    this.context.stage = 0;
    this.context.emotionDetails = [];
  }

  storeTopic(topic: string) {
    if (!this.context.topics.includes(topic)) {
      this.context.topics.push(topic);
    }
  }

  getLastTopic(): string | null {
    if (this.context.topics.length === 0) return null;
    return this.context.topics[this.context.topics.length - 1];
  }

  generateSummary(): string {

    const emotion = this.context.activeEmotion;

    const recent = this.history
      .filter(m => m.role === 'user')
      .slice(-2)
      .map(m => `"${m.text}"`)
      .join(', ');

    let summary = "Here’s what I understand so far: ";

    if (emotion)
      summary += `you've been feeling ${emotion}. `;

    if (recent)
      summary += `Recently you said ${recent}. `;

    summary += "Does that still reflect how you're feeling?";

    return summary;
  }
}