import { Injectable } from '@nestjs/common';
import { PineconeStore } from '@langchain/pinecone';

@Injectable()
export class AppService {
  async getHello(): Promise<string> {
    
      const vectorStore = {} as PineconeStore;

      vectorStore.similaritySearch
    console.log(vectorStore);

    return 'Hello World!';
  }
}