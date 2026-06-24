import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { OpenaiModule } from './openai/openai.module';
import { PineconeModule } from './pinecone/pinecone.module';
import { DocumentModule } from './document/document.module';
import { RagModule } from './rag/rag.module';
import { ChatModule } from './chat/chat.module';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [ConfigModule.forRoot({
      isGlobal: true,
    }),OpenaiModule, PineconeModule, DocumentModule, RagModule, ChatModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
