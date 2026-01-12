import { Processor, Process } from '@nestjs/bull';
import { Job } from 'bull';

@Processor('scrape')
export class ScrapeProcessor {
  @Process()
  async handle(job: Job) {
    const { type, url } = job.data;
    console.log('Scraping:', type, url);
  }
}
