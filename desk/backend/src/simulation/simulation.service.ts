import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { EventsGateway } from '../gateway/events.gateway';
import { User, UserRole } from '../users/user.entity';
import { Ticket, TicketStatus, TicketPriority } from '../tickets/ticket.entity';
import { KnowledgeArticle } from '../knowledge/knowledge.entity';
import { SystemLog } from './system-log.entity';
import { AutomationResult } from './automation-result.entity';
import { Feedback } from './feedback.entity';
import { Conversation } from '../ai/conversation.entity';
import { IncidentTimeline } from './incident-timeline.entity';
import { DeviceInventory } from './device-inventory.entity';
import { AutomationRule } from './automation-rule.entity';
import { AdminLog } from './admin-log.entity';
import { TechnicianPerformance } from './technician-performance.entity';
import { TrainingData } from './training-data.entity';

@Injectable()
export class SimulationService implements OnModuleInit {
    constructor(
        private readonly eventsGateway: EventsGateway,
        @InjectRepository(User) private userRepository: Repository<User>,
        @InjectRepository(Ticket) private ticketRepository: Repository<Ticket>,
        @InjectRepository(KnowledgeArticle) private knowledgeRepository: Repository<KnowledgeArticle>,
        @InjectRepository(SystemLog) private systemLogRepository: Repository<SystemLog>,
        @InjectRepository(AutomationResult) private automationResultRepository: Repository<AutomationResult>,
        @InjectRepository(Feedback) private feedbackRepository: Repository<Feedback>,
        @InjectRepository(Conversation) private conversationRepository: Repository<Conversation>,
        @InjectRepository(IncidentTimeline) private incidentTimelineRepository: Repository<IncidentTimeline>,
        @InjectRepository(DeviceInventory) private deviceInventoryRepository: Repository<DeviceInventory>,
        @InjectRepository(AutomationRule) private automationRuleRepository: Repository<AutomationRule>,
        @InjectRepository(AdminLog) private adminLogRepository: Repository<AdminLog>,
        @InjectRepository(TechnicianPerformance) private technicianPerformanceRepository: Repository<TechnicianPerformance>,
        @InjectRepository(TrainingData) private trainingDataRepository: Repository<TrainingData>,
    ) { }

    async onModuleInit() {
        this.startSimulation();
        await this.seedDatabase();
    }

    async seedDatabase() {
        const salt = await bcrypt.genSalt();
        const adminPassword = await bcrypt.hash('admin123', salt);
        const agentPassword = await bcrypt.hash('agent123', salt);
        const employeePassword = await bcrypt.hash('employee123', salt);

        // 1. Seed/Update Users
        const adminEmail = 'admin@smarthelpdesk.com';
        let admin = await this.userRepository.findOne({ where: { email: adminEmail } });
        if (!admin) {
            admin = this.userRepository.create({
                email: adminEmail,
                name: 'System Admin',
                role: UserRole.ADMIN,
                passwordHash: adminPassword
            });
        } else {
            admin.passwordHash = adminPassword; // Ensure password is correct
        }
        await this.userRepository.save(admin);

        const agentEmail = 'agent@smarthelpdesk.com';
        let agent = await this.userRepository.findOne({ where: { email: agentEmail } });
        if (!agent) {
            agent = this.userRepository.create({
                email: agentEmail,
                name: 'Support Agent 01',
                role: UserRole.AGENT,
                passwordHash: agentPassword
            });
        } else {
            agent.passwordHash = agentPassword;
        }
        await this.userRepository.save(agent);

        const employeeEmail = 'employee@smarthelpdesk.com';
        let employee = await this.userRepository.findOne({ where: { email: employeeEmail } });
        if (!employee) {
            employee = this.userRepository.create({
                email: employeeEmail,
                name: 'John Doe',
                role: UserRole.USER,
                passwordHash: employeePassword
            });
        } else {
            employee.passwordHash = employeePassword;
        }
        await this.userRepository.save(employee);

        // 2. Seed Tickets (Dataset 1)
        const manualTickets = [
            { id: 'T1001', employee_id: 'E101', issue_category: 'Login Issue', issue_description: 'Unable to login to email portal', root_cause: 'Authentication service down', resolution: 'Restarted auth-service container', priority: 'High', sla_hours: 2, status: 'Resolved' },
            { id: 'T1002', employee_id: 'E102', issue_category: 'Network Issue', issue_description: 'Internet very slow in finance block', root_cause: 'Router memory overflow', resolution: 'Rebooted core-router', priority: 'Medium', sla_hours: 4, status: 'Resolved' },
            { id: 'T1003', employee_id: 'E103', issue_category: 'Application Crash', issue_description: 'HR app closes automatically', root_cause: 'Memory leak in hr-service', resolution: 'Deployed patched version', priority: 'High', sla_hours: 3, status: 'Resolved' },
            { id: 'T1004', employee_id: 'E104', issue_category: 'Printer Issue', issue_description: 'Printer not responding', root_cause: 'Driver corrupted', resolution: 'Reinstalled printer driver', priority: 'Low', sla_hours: 6, status: 'Resolved' },
            { id: 'T1005', employee_id: 'E105', issue_category: 'Server Down', issue_description: 'Payment service unavailable', root_cause: 'Disk space exhausted', resolution: 'Cleared logs and restarted service', priority: 'Critical', sla_hours: 1, status: 'Resolved' },
        ];

        for (const t of manualTickets) {
            const exists = await this.ticketRepository.findOne({ where: { description: t.issue_description } });
            if (!exists) {
                const ticket = this.ticketRepository.create({
                    title: `${t.issue_category} (${t.id})`,
                    description: t.issue_description,
                    priority: t.priority.toLowerCase() as TicketPriority,
                    category: t.issue_category,
                    status: TicketStatus.RESOLVED,
                    user: agent,
                    aiPrediction: JSON.stringify({ root_cause: t.root_cause, resolution: t.resolution }),
                    aiConfidenceScore: 0.95,
                    sentimentScore: -0.2
                });
                await this.ticketRepository.save(ticket);
            }
        }

        // 3. Seed Chat Conversations (Dataset 2)
        const chatData = [
            { chat_id: 'C201', employee_message: 'My system is very slow today', ai_response: 'Checking system performance logs', intent: 'Performance Issue', sentiment: 'Frustrated' },
            { chat_id: 'C202', employee_message: 'I cannot login to my account', ai_response: 'Investigating authentication service', intent: 'Login Problem', sentiment: 'Neutral' },
            { chat_id: 'C203', employee_message: 'Printer is not working again', ai_response: 'Looking into printer driver logs', intent: 'Hardware Issue', sentiment: 'Annoyed' },
            { chat_id: 'C204', employee_message: 'Payment portal crashed', ai_response: 'Analyzing application memory leak', intent: 'Application Crash', sentiment: 'Stressed' },
            { chat_id: 'C205', employee_message: 'Network is disconnected', ai_response: 'Restarting network gateway', intent: 'Network Issue', sentiment: 'Angry' },
        ];

        for (const c of chatData) {
            const count = await this.conversationRepository.count();
            if (count < 10) {
                const conversation = this.conversationRepository.create({
                    userId: 'manual_dataset_user',
                    status: 'closed',
                    messages: [
                        { sender: 'user', content: c.employee_message, timestamp: new Date(), sentiment: c.sentiment },
                        { sender: 'ai', content: c.ai_response, timestamp: new Date() }
                    ]
                });
                await this.conversationRepository.save(conversation);
            }
        }

        // 4. Seed System Logs (Dataset 3)
        const systemLogs = [
            { log_id: 'L301', service: 'auth-service', log_message: 'Connection timeout to LDAP', severity: 'High' },
            { log_id: 'L302', service: 'router', log_message: 'Memory utilization above 90%', severity: 'Medium' },
            { log_id: 'L303', service: 'hr-service', log_message: 'Heap space overflow detected', severity: 'High' },
            { log_id: 'L304', service: 'printer-service', log_message: 'Driver file missing', severity: 'Low' },
            { log_id: 'L305', service: 'payment-service', log_message: 'Disk write failure', severity: 'High' },
        ];

        for (const l of systemLogs) {
            const exists = await this.systemLogRepository.findOne({ where: { logId: l.log_id } });
            if (!exists) {
                await this.systemLogRepository.save(this.systemLogRepository.create({
                    logId: l.log_id,
                    service: l.service,
                    message: l.log_message,
                    severity: l.severity
                }));
            }
        }

        // 5. Seed Automation Results (Dataset 4)
        const automationResults = [
            { automation_id: 'A401', ticket_id: 'T1001', action_executed: 'Restart auth-service', result: 'Success', time_taken: 35 },
            { automation_id: 'A402', ticket_id: 'T1002', action_executed: 'Reboot core-router', result: 'Success', time_taken: 48 },
            { automation_id: 'A403', ticket_id: 'T1003', action_executed: 'Deploy HR patch', result: 'Success', time_taken: 72 },
            { automation_id: 'A404', ticket_id: 'T1004', action_executed: 'Reinstall printer driver', result: 'Success', time_taken: 55 },
            { automation_id: 'A405', ticket_id: 'T1005', action_executed: 'Clear disk logs and restart', result: 'Success', time_taken: 30 },
        ];

        for (const a of automationResults) {
            const exists = await this.automationResultRepository.findOne({ where: { automationId: a.automation_id } });
            if (!exists) {
                await this.automationResultRepository.save(this.automationResultRepository.create({
                    automationId: a.automation_id,
                    ticketId: a.ticket_id,
                    actionExecuted: a.action_executed,
                    result: a.result,
                    timeTakenSeconds: a.time_taken
                }));
            }
        }

        // 6. Seed Feedback (Dataset 5)
        const feedbacks = [
            { feedback_id: 'F501', ticket_id: 'T1001', user_rating: 5, technician_feedback: 'Login issue resolved quickly' },
            { feedback_id: 'F502', ticket_id: 'T1002', user_rating: 4, technician_feedback: 'Network performance improved' },
            { feedback_id: 'F503', ticket_id: 'T1003', user_rating: 5, technician_feedback: 'HR app stable now' },
            { feedback_id: 'F504', ticket_id: 'T1004', user_rating: 3, technician_feedback: 'Printer fixed after reinstall' },
            { feedback_id: 'F505', ticket_id: 'T1005', user_rating: 5, technician_feedback: 'Payment service restored immediately' },
        ];

        for (const f of feedbacks) {
            const exists = await this.feedbackRepository.findOne({ where: { feedbackId: f.feedback_id } });
            if (!exists) {
                await this.feedbackRepository.save(this.feedbackRepository.create({
                    feedbackId: f.feedback_id,
                    ticketId: f.ticket_id,
                    rating: f.user_rating,
                    technicianFeedback: f.technician_feedback
                }));
            }
        }

        // 7. Seed Incident Timeline (Dataset 11)
        const incidentTimelines = [
            { incident_id: 'I901', ticket_id: 'T1001', event: 'IssueDetected', time: '09:10' },
            { incident_id: 'I902', ticket_id: 'T1001', event: 'AutoDiagnosis', time: '09:11' },
            { incident_id: 'I903', ticket_id: 'T1001', event: 'AutomationTriggered', time: '09:12' },
            { incident_id: 'I904', ticket_id: 'T1001', event: 'Resolved', time: '09:13' },
            { incident_id: 'I905', ticket_id: 'T1003', event: 'IssueDetected', time: '11:45' },
        ];

        for (const i of incidentTimelines) {
            const exists = await this.incidentTimelineRepository.findOne({ where: { incidentId: i.incident_id } });
            if (!exists) {
                await this.incidentTimelineRepository.save(this.incidentTimelineRepository.create({
                    incidentId: i.incident_id,
                    ticketId: i.ticket_id,
                    event: i.event,
                    time: i.time
                }));
            }
        }

        // 8. Seed Device Inventory (Dataset 12)
        const devices = [
            { device_id: 'D1001', employee_id: 'E101', device_type: 'Laptop', os: 'Windows 11', last_patch: '2025-01-01', status: 'Healthy' },
            { device_id: 'D1002', employee_id: 'E102', device_type: 'Desktop', os: 'Ubuntu 22.04', last_patch: '2024-12-10', status: 'Warning' },
            { device_id: 'D1003', employee_id: 'E103', device_type: 'Laptop', os: 'macOS 14', last_patch: '2024-12-01', status: 'Critical' },
        ];

        for (const d of devices) {
            const exists = await this.deviceInventoryRepository.findOne({ where: { deviceId: d.device_id } });
            if (!exists) {
                await this.deviceInventoryRepository.save(this.deviceInventoryRepository.create({
                    deviceId: d.device_id,
                    employeeId: d.employee_id,
                    deviceType: d.device_type,
                    os: d.os,
                    lastPatchDate: new Date(d.last_patch),
                    status: d.status
                }));
            }
        }

        // 9. Seed Automation Rules (Dataset 13)
        const rules = [
            { rule_id: 'R1101', condition: 'DiskUsage>90', action: 'ClearLogsAndRestart', approval_required: false },
            { rule_id: 'R1102', condition: 'AuthServiceDown', action: 'RestartAuthService', approval_required: false },
            { rule_id: 'R1103', condition: 'RouterMemory>85', action: 'RebootRouter', approval_required: true },
        ];

        for (const r of rules) {
            const exists = await this.automationRuleRepository.findOne({ where: { ruleId: r.rule_id } });
            if (!exists) {
                await this.automationRuleRepository.save(this.automationRuleRepository.create({
                    ruleId: r.rule_id,
                    condition: r.condition,
                    action: r.action,
                    approvalRequired: r.approval_required
                }));
            }
        }

        // 10. Seed Admin Control Logs (Dataset 14)
        const adminLogs = [
            { admin_id: 'A501', action: 'DisableAutomation', target: 'R1103', time: '10:30' },
            { admin_id: 'A501', action: 'ReassignTechnician', target: 'T902->T903', time: '11:15' },
        ];

        for (const l of adminLogs) {
            // No unique ID in logs really, but we can check combinations. Or just add always. 
            // For safety to avoid duplicate runs, we check somewhat.
            const exists = await this.adminLogRepository.findOne({ where: { adminId: l.admin_id, action: l.action, time: l.time } });
            if (!exists) {
                await this.adminLogRepository.save(this.adminLogRepository.create({
                    adminId: l.admin_id,
                    action: l.action,
                    target: l.target,
                    time: l.time
                }));
            }
        }

        // 11. Seed Technician Performance (Dataset 15)
        const techPerformance = [
            { technician_id: 'T901', tickets_resolved: 34, avg_time: 12, assists: 18 },
            { technician_id: 'T902', tickets_resolved: 29, avg_time: 15, assists: 12 },
            { technician_id: 'T903', tickets_resolved: 41, avg_time: 10, assists: 22 },
        ];

        for (const tp of techPerformance) {
            const exists = await this.technicianPerformanceRepository.findOne({ where: { technicianId: tp.technician_id } });
            if (!exists) {
                await this.technicianPerformanceRepository.save(this.technicianPerformanceRepository.create({
                    technicianId: tp.technician_id,
                    ticketsResolved: tp.tickets_resolved,
                    avgResolutionTime: tp.avg_time,
                    automationAssists: tp.assists
                }));
            }
        }

        // 12. Seed Training/Example Data (Dataset 16 - Updated with User Preferences)
        const trainingData = [
            // User Block 2 Preferences
            { id: '1', user_message: 'I cannot login to my system', expected_bot_reply: 'Let me check the authentication service and fix it.', intent: 'Login Issue', sentiment: 'Frustrated' },
            { id: '2', user_message: 'My internet is very slow today', expected_bot_reply: 'I am analyzing your network performance now.', intent: 'Network Issue', sentiment: 'Annoyed' },
            { id: '3', user_message: 'The HR application keeps crashing', expected_bot_reply: 'I will inspect the application logs and apply a fix.', intent: 'Application Crash', sentiment: 'Stressed' },
            { id: '4', user_message: 'Printer is not responding', expected_bot_reply: 'Checking printer drivers and service status.', intent: 'Hardware Issue', sentiment: 'Neutral' },
            { id: '5', user_message: 'Payment portal is down', expected_bot_reply: 'Investigating server health and restoring service.', intent: 'Server Down', sentiment: 'Angry' },
            { id: '6', user_message: 'Thanks it is working now', expected_bot_reply: 'Happy to help you anytime!', intent: 'Feedback', sentiment: 'Happy' },
            { id: '7', user_message: 'Where is settings?', expected_bot_reply: 'You can find Settings in the top-right menu.', intent: 'Navigation', sentiment: 'Neutral' },
            { id: '8', user_message: 'Open insights page', expected_bot_reply: 'Opening Insights dashboard for you.', intent: 'Navigation', sentiment: 'Neutral' },
            { id: '9', user_message: 'Show technician location', expected_bot_reply: 'Displaying your assigned technician live on map.', intent: 'Tracking', sentiment: 'Neutral' },
            { id: '10', user_message: 'I am really frustrated today', expected_bot_reply: "I'm here to help you. Let's fix this quickly.", intent: 'Emotion Support', sentiment: 'Frustrated' },

            // Retained Useful Scenarios
            { id: '11', user_message: 'Why is this happening again?', expected_bot_reply: 'Reviewing historical incidents.', intent: 'Repeated Issue', sentiment: 'Frustrated' },
            { id: '12', user_message: 'System is heating up', expected_bot_reply: 'Checking CPU temperature and running health scan.', intent: 'Performance Issue', sentiment: 'Concerned' },
            { id: '13', user_message: 'I accidentally deleted a file', expected_bot_reply: 'Restoring file from backup.', intent: 'Data Loss', sentiment: 'Stressed' },
            { id: '14', user_message: 'VPN is not connecting', expected_bot_reply: 'Analyzing VPN service and firewall rules.', intent: 'VPN Issue', sentiment: 'Annoyed' },
            { id: '15', user_message: 'Email is not syncing', expected_bot_reply: 'Reviewing mail server status.', intent: 'Email Issue', sentiment: 'Neutral' },
            { id: '16', user_message: 'Can you fix this automatically?', expected_bot_reply: 'Initiating self-healing automation.', intent: 'Automation Request', sentiment: 'Neutral' }
        ];

        for (const td of trainingData) {
            // Upsert: Overwrite if exists to ensure latest text is used
            await this.trainingDataRepository.save(this.trainingDataRepository.create({
                datasetId: td.id,
                userMessage: td.user_message,
                expectedBotReply: td.expected_bot_reply,
                intent: td.intent,
                sentiment: td.sentiment
            }));
        }

        // 13. Seed Knowledge Base (Original + new insights if any)
        const existingDocs = await this.knowledgeRepository.count();
        if (existingDocs === 0) {
            const docs = [
                { title: 'VPN Troubleshooting Guide', content: 'Ensure GlobalProtect is updated...', category: 'Network', views: 152 },
                { title: 'Password Reset Policy', content: 'Passwords must be 12 chars...', category: 'Security', views: 890 },
                { title: 'Setting up Outlook Mobile', content: 'Download the app and scan QR...', category: 'Mobile', views: 430 },
            ];
            for (const d of docs) {
                await this.knowledgeRepository.save(this.knowledgeRepository.create({
                    title: d.title,
                    content: d.content,
                    tags: [d.category.toLowerCase()],
                    views: d.views,
                    helpfulCount: Math.floor(d.views * 0.1)
                }));
            }
        }
    }

    private startSimulation() {
        setInterval(() => {
            const event = this.generateRandomEvent();
            this.eventsGateway.server.emit('dashboardEvent', event);
        }, 5000);
    }

    private generateRandomEvent() {
        const types = ['info', 'warning', 'success', 'error'];
        const type = types[Math.floor(Math.random() * types.length)];
        let message = '';
        switch (type) {
            case 'info': message = `User login: ${this.getRandomUser()}`; break;
            case 'warning': message = `High CPU usage detected on Server-${Math.floor(Math.random() * 10)}`; break;
            case 'success': message = `Ticket #${Math.floor(Math.random() * 1000)} resolved automatically`; break;
            case 'error': message = `Connection timeout: Database Node ${Math.floor(Math.random() * 5)}`; break;
        }
        const locations = ['New York (US-East)', 'San Francisco (US-West)', 'London (EU-West)', 'Berlin (EU-Central)', 'Singapore (APAC)', 'Tokyo (JP-East)', 'Sydney (AU-East)', 'Sao Paulo (SA-East)'];
        return {
            id: Date.now(),
            type,
            message,
            location: locations[Math.floor(Math.random() * locations.length)],
            timestamp: new Date()
        };
    }

    private getRandomUser() {
        const users = ['Alice', 'Bob', 'Charlie', 'David', 'Eve'];
        return users[Math.floor(Math.random() * users.length)];
    }
}
