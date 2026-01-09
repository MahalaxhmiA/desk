import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('training_data')
export class TrainingData {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    datasetId: string; // "1", "2", etc from CSV

    @Column()
    userMessage: string;

    @Column()
    expectedBotReply: string;

    @Column()
    intent: string;

    @Column()
    sentiment: string;
}
