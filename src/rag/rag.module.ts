import { Module } from '@nestjs/common';
import { RagService } from './rag.service';
import { OpenaiModule } from 'src/openai/openai.module';
import { PineconeModule } from 'src/pinecone/pinecone.module';

@Module({
  imports:[OpenaiModule,PineconeModule],
  providers: [RagService],
  exports:[RagService]
  
})
export class RagModule {}
