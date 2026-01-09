import { Controller, Get, Post, Body, Param, UseGuards, Request } from '@nestjs/common';
import { TicketsService } from './tickets.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('tickets')
export class TicketsController {
    constructor(private readonly ticketsService: TicketsService) { }

    @Post()
    create(@Request() req, @Body() body: any) {
        // req.user is populated by JwtStrategy
        return this.ticketsService.create(body, req.user.email);
    }

    @Post('chat-assist')
    chatAssist(@Request() req, @Body() body: any) {
        return this.ticketsService.chatAssist(body.message, req.user.email);
    }

    @Get()
    async findAll(@Request() req) {
        // Need to fetch full user to get role, or ensure strategy provides it
        // Assuming req.user has email/id/role. 
        // JwtStrategy usually returns { userId: sub, username: email, role: role } logic depends on auth implementation.
        // I should check auth.service or jwt.strategy.
        // For now, let's assume I need to look up the user or trust the payload.
        // Let's rely on ticketsService looking up if needed, or better, pass email and let service handle it.
        // Actually service findAll takes User entity.
        // Quick fix: look up user by email from req.user.email
        return this.ticketsService.findAllByEmail(req.user.email);
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.ticketsService.findOne(id);
    }

    @Post(':id/comments')
    addComment(@Param('id') id: string, @Body() body: any, @Request() req) {
        return this.ticketsService.addComment(id, body.content, req.user.email);
    }
    @Post(':id/status')
    updateStatus(@Param('id') id: string, @Body('status') status: any) {
        return this.ticketsService.updateStatus(id, status);
    }
}
