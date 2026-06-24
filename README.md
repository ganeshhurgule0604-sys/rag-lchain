# PDF Chatbot using NestJS, LangChain, OpenAI and Pinecone

## Overview

This project implements a Retrieval-Augmented Generation (RAG) chatbot that can answer questions from uploaded PDF documents.

### Workflow

1. Upload PDF
2. Extract text from PDF
3. Split text into chunks
4. Generate embeddings using OpenAI
5. Store embeddings in Pinecone
6. Ask questions
7. Retrieve relevant chunks from Pinecone
8. Generate answers using OpenAI

---

## Tech Stack

* NestJS
* LangChain
* OpenAI
* Pinecone
* PDF Parse
* Multer

---

## Project Structure

```text
src/
├── chat/
│   ├── chat.controller.ts
│   ├── chat.service.ts
│   └── chat.module.ts
│
├── document/
│   ├── document.controller.ts
│   ├── document.service.ts
│   └── document.module.ts
│
├── openai/
│   ├── openai.service.ts
│   └── openai.module.ts
│
├── pinecone/
│   ├── pinecone.service.ts
│   └── pinecone.module.ts
│
├── rag/
│   ├── rag.service.ts
│   └── rag.module.ts
│
├── app.module.ts
└── main.ts
```

---

## Installation

### Clone Repository

```bash
git clone <repository-url>
cd rag-lchain
```

### Install Dependencies

```bash
npm install
```

### Additional Packages

```bash
npm install @nestjs/config
npm install @langchain/openai
npm install @langchain/pinecone
npm install @langchain/community
npm install @langchain/textsplitters
npm install @pinecone-database/pinecone
npm install pdf-parse
npm install multer
```

---

## Environment Variables

Create a `.env` file in the project root.

```env
OPENAI_API_KEY=your_openai_api_key

PINECONE_API_KEY=your_pinecone_api_key

PINECONE_INDEX_NAME=pdf-chatbot
```

---

## Configure Pinecone

### Create Index

Login to Pinecone.

Create an index with:

```text
Name: pdf-chatbot

Dimension: 1536

Metric: cosine
```

For OpenAI model:

```text
text-embedding-3-small
```

Use dimension:

```text
1536
```

---

## Run Application

Development mode:

```bash
npm run start:dev
```

Production build:

```bash
npm run build
npm run start:prod
```

---

## API Endpoints

### Upload PDF

```http
POST /document/upload
```

Body:

```text
form-data

file : sample.pdf
```

Response:

```json
{
  "message": "PDF uploaded successfully",
  "chunks": 25
}
```

---

### Ask Question

```http
POST /chat
```

Request:

```json
{
  "question": "What is NestJS?"
}
```

Response:

```json
{
  "answer": "NestJS is a progressive Node.js framework..."
}
```

---

## RAG Flow

```text
PDF Upload
    ↓
PDF Loader
    ↓
Text Splitter
    ↓
OpenAI Embeddings
    ↓
Pinecone Vector Store
    ↓
Question
    ↓
Similarity Search
    ↓
Relevant Context
    ↓
GPT Response
```

---

## Main Components

### OpenAI Service

Responsible for:

* OpenAI Embeddings
* ChatOpenAI Model

### Pinecone Service

Responsible for:

* Pinecone Connection
* Index Access

### Document Service

Responsible for:

* PDF Loading
* Text Splitting
* Embedding Generation
* Pinecone Storage

### RAG Service

Responsible for:

* Similarity Search
* Context Retrieval
* LLM Invocation

### Chat Controller

Responsible for:

* Receiving User Questions
* Returning AI Responses

---

## Future Enhancements

* Multi-PDF support
* Source citations
* Chat history
* Streaming responses
* Metadata filtering
* Namespace-based document separation
* Authentication & Authorization
* Redis caching
* Conversation memory

---

## Troubleshooting

### Pinecone API Key Error

```text
PineconeConfigurationError:
The client configuration must have required property: apiKey
```

Solution:

* Verify `.env`
* Verify `ConfigModule.forRoot()`
* Verify `PINECONE_API_KEY`

---

### Empty Search Results

Check:

* PDF uploaded successfully
* Embeddings stored in Pinecone
* Correct Pinecone index name

---

### OpenAI Authentication Error

Check:

```env
OPENAI_API_KEY=your_key
```

---

## Author

Ganesh Hurgule

NestJS + LangChain + Pinecone PDF Chatbot Project
