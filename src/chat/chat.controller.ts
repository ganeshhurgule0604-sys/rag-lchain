import { Body, Controller, Post } from '@nestjs/common';
import { RagService } from '../rag/rag.service';

@Controller('chat')
export class ChatController {
  constructor(
    private readonly ragService: RagService,
  ) {}

  @Post()
  async chat(
    @Body('question') question: string,
  ) {
    const answer =
      await this.ragService.askQuestion(
        question,
      );

    return { answer };
  }
}