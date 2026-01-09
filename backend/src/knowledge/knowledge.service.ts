import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike } from 'typeorm';
import { KnowledgeArticle } from './knowledge.entity';

@Injectable()
export class KnowledgeService {
    constructor(
        @InjectRepository(KnowledgeArticle)
        private knowledgeRepository: Repository<KnowledgeArticle>,
    ) { }

    async create(createDto: Partial<KnowledgeArticle>): Promise<KnowledgeArticle> {
        const article = this.knowledgeRepository.create(createDto);
        return this.knowledgeRepository.save(article);
    }

    async findAll(): Promise<KnowledgeArticle[]> {
        return this.knowledgeRepository.find({ order: { views: 'DESC' } });
    }

    async search(query: string): Promise<KnowledgeArticle[]> {
        const terms = query.split(' ').filter(word => word.length >= 2);
        if (terms.length === 0) return [];

        return this.knowledgeRepository.find({
            where: [
                ...terms.map(term => ({ title: ILike(`%${term}%`) })),
                ...terms.map(term => ({ content: ILike(`%${term}%`) }))
            ],
            order: { views: 'DESC' },
            take: 5
        });
    }

    async findOne(id: string): Promise<KnowledgeArticle | null> {
        return this.knowledgeRepository.findOne({ where: { id } });
    }
}
