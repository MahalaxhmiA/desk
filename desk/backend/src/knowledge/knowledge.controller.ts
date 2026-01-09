import { Controller, Get, Post, Body, Param, Query } from '@nestjs/common';
import { KnowledgeService } from './knowledge.service';

@Controller('knowledge')
export class KnowledgeController {
    constructor(private readonly knowledgeService: KnowledgeService) { }

    @Post()
    create(@Body() body: any) {
        return this.knowledgeService.create(body);
    }

    @Get()
    findAll() {
        return this.knowledgeService.findAll();
    }

    @Get('search')
    search(@Query('q') query: string) {
        return this.knowledgeService.search(query);
    }
}
