# 📡 Smart Helpdesk - API Contracts

This document defines the REST and WebSocket API contracts for the platform.

## 1. Authentication (`/auth`)

### `POST /auth/register`
Register a new user (User/Agent).
- **Body**: `{ "email": "...", "password": "...", "name": "..." }`
- **Response**: `{ "token": "JWT...", "user": { ... } }`

### `POST /auth/login`
- **Body**: `{ "email": "...", "password": "..." }`
- **Response**: `{ "token": "JWT...", "user": { ... } }`

---

## 2. Tickets (`/tickets`)

### `POST /tickets`
Create a ticket manually (usually done by AI, but available for manual override).
- **Body**: `{ "title": "...", "description": "...", "priority": "high" }`
- **Response**: `{ "id": "...", "status": "open", ... }`

### `GET /tickets`
List tickets with filtering.
- **Query Params**: `?status=open&priority=high&page=1`
- **Response**: `{ "data": [...], "total": 120 }`

### `PATCH /tickets/:id/assign`
Assign ticket to agent.
- **Body**: `{ "agentId": "uuid" }`

---

## 3. Technicians (`/technicians`)

### `GET /technicians/mobile`
Get technicians near a location.
- **Query Params**: `?lat=12.34&lng=56.78&radius=5km`
- **Response**: `[ { "id": "...", "location": { "lat": ..., "lng": ... }, "status": "online" } ]`

### `PATCH /technicians/location`
Update current location (sent by mobile app).
- **Body**: `{ "lat": 12.34, "lng": 56.78 }`

---

## 4. AI & Chat (`/ai`)

### `POST /ai/chat`
Send a message to the AI assistant.
- **Body**: `{ "message": "My laptop is overheating", "conversationId": "..." }`
- **Response**: `{ "reply": "I can help with that...", "action": "CREATE_TICKET_PROMPT" }`

### WebSocket Events
- **`emit('join_room', ticketId)`**: Join a ticket chat room.
- **`emit('send_message', { ticketId, text })`**: Send real-time message.
- **`on('new_message')`**: Receive message.

---

## 5. Analytics (`/analytics`)

### `GET /analytics/dashboard`
Get real-time metrics.
- **Response**:
```json
{
  "activeTickets": 12,
  "avgResponseTime": "2m",
  "slaBreachRisk": 3,
  "recentIncidents": [...]
}
```
