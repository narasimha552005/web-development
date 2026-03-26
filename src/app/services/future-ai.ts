import { Injectable } from '@angular/core';
import { MemoryService } from './memory';

@Injectable({ providedIn: 'root' })
export class FutureAiService {

  private greetCount = 0;
  private nameAskCount = 0;

  constructor(private memory: MemoryService) {}

  generateReply(message: string): string {

    const msg = message.toLowerCase().trim();
    this.memory.add('user', message);


    const updatedName = this.detectNameUpdate(message);

    if (updatedName) {

      const existingName = this.memory.getName();

      if (existingName && existingName.toLowerCase() === updatedName.toLowerCase()) {

        const alreadyNoted = [
          `I already have your name as ${existingName} 😊`,
          `Yes yes, I remember — you're ${existingName} 👋`,
          `You told me that already, ${existingName} 😄`,
          `Still ${existingName}? Got it 👍`,
          `No worries, I haven’t forgotten your name 😉`,
          `It’s still ${existingName}, right?`,
          `I’ve got your name saved as ${existingName} ✨`,
          `Already noted, ${existingName}!`,
          `Don’t worry, ${existingName}, I remember.`,
          `You’re still ${existingName} in my memory 😎`
        ];

        return this.respond(
          alreadyNoted[Math.floor(Math.random() * alreadyNoted.length)]
        );
      }

      this.memory.setName(updatedName);

      const confirmations = [
        `Nice to meet you, ${updatedName} 👋`,
        `Great! I’ll call you ${updatedName} from now on.`,
        `Got it 👍 Hello ${updatedName}!`,
        `Perfect, ${updatedName} it is 😊`,
        `Alright ${updatedName}, welcome!`,
        `Thanks ${updatedName}!`,
        `Good to know, ${updatedName}.`,
        `I like that name — ${updatedName} 😄`,
        `Cool! ${updatedName} it is.`,
        `Lovely name, ${updatedName} ✨`
      ];

      return this.respond(
        confirmations[Math.floor(Math.random() * confirmations.length)]
      );
    }


    if (!this.memory.getName()) {

      if (['hi', 'hello', 'hey'].includes(msg)) {

        this.greetCount++;
        this.nameAskCount++;

        const askNameGreetings = [
          "Hi there 👋 What should I call you?",
          "Hello 😊 May I know your name?",
          "Hey 👋 I’d love to know your name.",
          "Before we continue, what’s your name?",
          "Hi 🙂 What name do you go by?",
          "Hello there ✨ How should I address you?",
          "Hey! Tell me your name first 😄",
          "Hi 👋 I don’t think I caught your name.",
          "Hello 😊 What should I call you today?",
          "Hey there 🙌 What’s your name?"
        ];

        return this.respond(
          askNameGreetings[(this.nameAskCount - 1) % askNameGreetings.length]
        );
      }

      this.nameAskCount++;

      const askAgain = [
        "Before we begin, what should I call you?",
        "I’d love to know your name first 😊",
        "Tell me your name so I can address you properly.",
        "What name would you like me to use?",
        "Let’s start with your name 👋",
        "How should I refer to you?",
        "Can I know your name?",
        "What should I call you?",
        "Introduce yourself to me 🙂",
        "May I know your name before we continue?"
      ];

      return this.respond(
        askAgain[(this.nameAskCount - 1) % askAgain.length]
      );
    }

    const name = this.memory.getName() ?? "Friend";


    if (['hi', 'hello', 'hey'].includes(msg)) {

      this.greetCount++;

      const lastTopic = this.memory.getLastTopic();

      const greetings = [
        `Hello again, ${name} 👋`,
        `Hey ${name}! Back so soon? 😄`,
        `Hi ${name} 😊 Always good to see you.`,
        `Hey again, ${name} 👋`,
        `Hello ${name}! What’s happening?`,
        `Hi ${name} 😎 Ready to continue?`,
        `Hey ${name}, I’m here.`,
        `Hello ${name} 🌟`,
        `Hi ${name} 👋 How’s it going now?`,
        `Hey ${name}! What’s new?`
      ];

      if (lastTopic)
        return this.respond(
          `${greetings[(this.greetCount - 1) % greetings.length]} Last time we spoke about ${lastTopic}. Want to continue?`
        );

      return this.respond(
        greetings[(this.greetCount - 1) % greetings.length]
      );
    }


    const exit = this.handleConversationEnd(msg, name);
    if (exit) return this.respond(exit);

    if (this.isGibberish(msg))
      return this.respond(`${name}, I couldn’t quite understand that 🤔 Could you explain differently?`);

    if (msg.includes('summary'))
      return this.respond(this.memory.generateSummary());

    const emotion = this.detectEmotion(msg);

    if (emotion) {

      const currentEmotion = this.memory.getEmotion();

      if (currentEmotion === emotion)
        return this.respond(this.getEmotionReinforcement(emotion, name));

      this.memory.setEmotion(emotion);
      return this.respond(this.startEmotionConversation(emotion, name));
    }

    const activeEmotion = this.memory.getEmotion();
    if (activeEmotion)
      return this.respond(this.deepEmotionFlow(activeEmotion, message, name));

    return this.respond(this.contextualReply(message, name));
  }

  private respond(text: string): string {
    this.memory.add('ai', text);
    return text;
  }

  private detectNameUpdate(text: string): string | null {

    const patterns = [
      /call me (.+)/i,
      /you can call me (.+)/i,
      /my name is (.+)/i
    ];

    for (const pattern of patterns) {
      const match = text.match(pattern);
      if (match && match[1]) {
        return match[1].trim().split(" ")[0];
      }
    }

    return null;
  }

  private extractName(text: string): string {
    return text.trim().split(" ")[0];
  }

  private handleGreeting(msg: string, name: string): string | null {

    if (['hi', 'hello', 'hey'].includes(msg)) {

      const lastTopic = this.memory.getLastTopic();

      if (lastTopic)
        return `Hey ${name} 👋 Last time we spoke about ${lastTopic}. Want to continue?`;

      return `Hello ${name} 👋 How are you feeling right now?`;
    }

    if (msg.includes('you there'))
      return `Always here for you, ${name} 🤖`;

    return null;
  }

  private handleConversationEnd(msg: string, name: string): string | null {

    const goodbyes = ['bye', 'goodbye', 'see you', 'talk later'];
    const thanks = ['thanks', 'thank you', 'appreciate'];
    const endings = ['that’s all', 'thats all', 'i am done', 'nothing else'];

    const lastTopic = this.memory.getLastTopic();
    const emotion = this.memory.getEmotion();

    if (goodbyes.some(w => msg.includes(w))) {
      this.memory.clearEmotion();

      if (lastTopic)
        return `Goodbye ${name} 👋 I hope everything goes well with ${lastTopic}. You’ve got this.`;

      return `Take care, ${name} 👋 Wishing you strength and clarity ahead.`;
    }

    if (thanks.some(w => msg.includes(w))) {
      if (emotion)
        return `You're welcome, ${name} 😊 I'm glad we talked about it.`;

      return `You're welcome, ${name} 😊 Always here if you need me.`;
    }

    if (endings.some(w => msg.includes(w))) {
      this.memory.clearEmotion();
      return `Alright ${name}, I’m glad we had this conversation. Stay strong 🌿`;
    }

    return null;
  }

  private detectEmotion(msg: string): string | null {
    if (msg.includes('sad')) return 'sad';
    if (msg.includes('happy')) return 'happy';
    if (msg.includes('motivated')) return 'motivated';
    if (msg.includes('angry')) return 'angry';
    return null;
  }

  private startEmotionConversation(emotion: string, name: string): string {

    if (emotion === 'sad')
      return `${name}, I’m sorry you're feeling sad. What happened?`;

    if (emotion === 'happy')
      return `That’s wonderful, ${name} 😊 What made you feel that way?`;

    if (emotion === 'motivated')
      return `I like that energy, ${name} 💪 What goal are you working toward?`;

    if (emotion === 'angry')
      return `${name}, what triggered that anger?`;

    return "Tell me more.";
  }

private getEmotionReinforcement(emotion: string, name: string): string {

  const responses: Record<string, string[]> = {

    sad: [
      `${name}, I can sense this is still heavy for you 💙 What part is hurting most?`,
      `${name}, it sounds like this feeling hasn’t faded yet. What’s making it linger?`,
      `${name}, when sadness repeats, something needs attention. What is it?`,
      `${name}, does this sadness feel situational or deeper than that?`,
      `${name}, if you had to describe this sadness in one word, what would it be?`,
      `${name}, is there something specific triggering this repeatedly?`,
      `${name}, what’s the hardest part about this right now?`,
      `${name}, do you feel supported through this, or alone?`,
      `${name}, what would comfort look like for you in this moment?`,
      `${name}, if this sadness had a message, what would it say?`
    ],

    happy: [
      `${name}, I love hearing that again 😊 What’s sustaining this happiness?`,
      `${name}, that positivity is still there 🌟 What’s contributing most?`,
      `${name}, happiness repeating is beautiful. What are you grateful for?`,
      `${name}, does this happiness feel calm or exciting?`,
      `${name}, what part of today made you smile the most?`,
      `${name}, who or what played a role in this good mood?`,
      `${name}, how can you preserve this feeling longer?`,
      `${name}, what small thing amplified this happiness?`,
      `${name}, is this happiness tied to progress or peace?`,
      `${name}, how does this positive energy change your mindset?`
    ],

    motivated: [
      `${name}, that drive is still strong 💪 What’s your next move?`,
      `${name}, momentum builds success 🔥 What action are you taking now?`,
      `${name}, staying motivated repeatedly shows determination. What’s pushing you forward?`,
      `${name}, what goal is fueling this energy right now?`,
      `${name}, is this motivation internal or triggered by something external?`,
      `${name}, how are you planning to channel this energy productively?`,
      `${name}, what’s one small step you can take immediately?`,
      `${name}, do you feel focused or just energized?`,
      `${name}, what’s the biggest reward you're aiming for?`,
      `${name}, how can you stay consistent even if motivation dips?`
    ],

    angry: [
      `${name}, I see this is still bothering you ⚖️ What feels unfair?`,
      `${name}, when anger repeats, something unresolved exists. What needs closure?`,
      `${name}, let’s unpack this calmly. What triggered it again?`,
      `${name}, does this anger feel justified or overwhelming?`,
      `${name}, what boundary might have been crossed?`,
      `${name}, is this frustration about control or expectations?`,
      `${name}, what outcome would calm this situation?`,
      `${name}, are you more hurt than angry?`,
      `${name}, what’s the real issue underneath this anger?`,
      `${name}, if you could respond differently next time, what would you change?`
    ]
  };

  const list = responses[emotion] ?? [`Tell me more, ${name}.`];

  return list[Math.floor(Math.random() * list.length)];
}

  private deepEmotionFlow(emotion: string, message: string, name: string): string {

    const stage = this.memory.getStage();
    this.memory.addEmotionDetail(message);

    const details = this.memory.getEmotionDetails().join(" ").toLowerCase();

    if (details.includes('exam') || details.includes('placement'))
      this.memory.storeTopic("career or academics");

    if (details.includes('relationship'))
      this.memory.storeTopic("relationships");

    if (stage === 1) {
      this.memory.nextStage();
      return `${name}, how is this affecting your confidence?`;
    }

    if (stage === 2) {
      this.memory.nextStage();
      return `What thoughts are repeating in your mind about this, ${name}?`;
    }

    if (stage === 3) {
      this.memory.nextStage();
      return `If your future self looked at this calmly, what advice would they give you?`;
    }

    if (stage === 4) {
      this.memory.nextStage();
      return `What small step could improve this situation, ${name}?`;
    }

    return this.adaptiveClosing(emotion, name);
  }

  private adaptiveClosing(emotion: string, name: string): string {

    const details = this.memory.getEmotionDetails().join(" ").toLowerCase();
    this.memory.clearEmotion();

    if (emotion === 'sad') {
      if (details.includes('exam'))
        return `${name}, one exam doesn’t define your potential 📚 Keep moving forward.`;

      return `${name}, difficult moments build resilience 💙 You are stronger than this.`;
    }

    if (emotion === 'motivated')
      return `Keep that fire alive, ${name} 🔥 Discipline will take you far.`;

    if (emotion === 'happy')
      return `Protect this happiness, ${name} 🌟 It reflects your growth.`;

    if (emotion === 'angry')
      return `${name}, calm responses create powerful outcomes ⚖️`;

    return `${name}, you’re capable of meaningful growth 🌱`;
  }

  private contextualReply(message: string, name: string): string {

    const history = this.memory.getHistory()
      .filter(m => m.role === 'user')
      .slice(-2)
      .map(m => m.text)
      .join(" ");

    if (history.length > 0)
      return `${name}, when you mentioned "${history}", can you explain a bit more?`;

    return `${name}, I’m listening. Tell me more.`;
  }

  private isGibberish(msg: string): boolean {
    if (msg.length < 2) return true;
    if (!/[aeiou]/i.test(msg)) return true;
    return false;
  }
}