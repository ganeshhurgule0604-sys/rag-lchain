import { Injectable } from '@nestjs/common';
import { PineconeStore } from '@langchain/pinecone';
import { OpenaiService } from '../openai/openai.service';
import { PineconeService } from '../pinecone/pinecone.service';

@Injectable()
export class RagService {
  constructor(
    private readonly openaiService: OpenaiService,
    private readonly pineconeService: PineconeService,
  ) {}

  async askQuestion(question: string) {
    const embeddings = this.openaiService.getEmbeddings();

    const vectorStore =
      await PineconeStore.fromExistingIndex(
        embeddings,
        {
          pineconeIndex: this.pineconeService.getIndex(),
        },
      );

    const docs =
      await vectorStore.similaritySearch(
        question,
        5,
      );

    const context = docs
      .map((doc) => doc.pageContent)
      .join('\n');

    const llm = this.openaiService.getLLM();

    const response = await llm.invoke(`
Context:
${context}

Question:
${question}

Answer only from the context.
`);

    return response.content;
  }
}