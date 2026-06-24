import { Injectable } from '@nestjs/common';
import { PDFLoader } from '@langchain/community/document_loaders/fs/pdf';
import { RecursiveCharacterTextSplitter } from '@langchain/textsplitters';
import { PineconeStore } from '@langchain/pinecone';
import { OpenaiService } from '../openai/openai.service';
import { PineconeService } from '../pinecone/pinecone.service';

@Injectable()
export class DocumentService {
  constructor(
    private readonly openaiService: OpenaiService,
    private readonly pineconeService: PineconeService,
  ) {}

  async uploadPdf(filePath: string) {
    const loader = new PDFLoader(filePath);

    const docs = await loader.load();

    const splitter =
      new RecursiveCharacterTextSplitter({
        chunkSize: 1000,
        chunkOverlap: 200,
      });

    const splitDocs =
      await splitter.splitDocuments(docs);

    const embeddings =
      this.openaiService.getEmbeddings();

    await PineconeStore.fromDocuments(
      splitDocs,
      embeddings,
      {
        pineconeIndex:
          this.pineconeService.getIndex(),
      },
    );

    return {
      message: 'PDF uploaded successfully',
      chunks: splitDocs.length,
    };
  }
}