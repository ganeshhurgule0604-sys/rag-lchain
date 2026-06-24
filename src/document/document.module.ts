import { Module } from '@nestjs/common';
import { DocumentService } from './document.service';
import { DocumentController } from './document.controller';
import { OpenaiModule } from 'src/openai/openai.module';
import { PineconeModule } from 'src/pinecone/pinecone.module';

@Module({
  imports:[OpenaiModule,PineconeModule],
  providers: [DocumentService],
  controllers: [DocumentController]
})
export class DocumentModule {}
