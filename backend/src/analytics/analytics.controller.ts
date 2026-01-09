import { Controller, Get, UseGuards } from '@nestjs/common';
import { AnalyticsService } from './analytics.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('analytics')
export class AnalyticsController {
    constructor(private readonly analyticsService: AnalyticsService) { }

    @UseGuards(JwtAuthGuard)
    @Get('stats')
    async getStats() {
        return this.analyticsService.getDashboardStats();
    }

    @Get('summary')
    async getSummary() {
        // Public endpoint for demo dashboard
        return this.analyticsService.getDashboardStats();
    }
}
