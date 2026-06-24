import {
  Controller,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';

import { FileInterceptor } from '@nestjs/platform-express';
import { DocumentService } from './document.service';

@Controller('document')
export class DocumentController {
  constructor(
    private readonly documentService: DocumentService,
  ) {}

@Post('upload')
@UseInterceptors(
  FileInterceptor('file', {
    dest: './uploads',
  }),
)
async upload(
  @UploadedFile() file: any,
) {
  return this.documentService.uploadPdf(file.path);
}
}