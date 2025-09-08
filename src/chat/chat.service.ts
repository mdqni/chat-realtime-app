import { Injectable } from '@nestjs/common';

@Injectable()
export class ChatService {
  private messages: { user: string; text: string }[] = [];

  addMessage(msg: { user: string; text: string }) {
    this.messages.push(msg);
  }

  getMessages() {
    return this.messages;
  }
}
