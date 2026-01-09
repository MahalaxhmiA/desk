# 🗄 Smart Helpdesk - Database Design

This document outlines the Hybrid Database Architecture for the Smart Helpdesk SaaS platform, combining Relational (PostgreSQL), NoSQL (MongoDB), and Vector (pgvector) technologies.

## 1. Architecture Overview

- **PostgreSQL**: Primary transactional store. Handles users, authentication, structured ticket data, SLAs, and geo-spatial data for technicians.
- **MongoDB**: High-volume, unstructured data store. Handles real-time chat logs, detailed system logs, raw event streams, and AI interaction history.
- **pgvector (PostgreSQL Extension)**: Semantic search engine. Stores embeddings for Knowledge Base articles and Ticket Similarity search.
- **Object Storage (MinIO/S3)**: File storage for screenshots, logs, and attachments.

---

## 2. Relational Schema (PostgreSQL)

### `users`
Core user identity and authentication.
- `id`: UUID (Primary Key)
- `email`: VARCHAR (Unique, Indexed)
- `password_hash`: VARCHAR
- `full_name`: VARCHAR
- `role`: ENUM ('user', 'agent', 'admin', 'bot')
- `avatar_url`: VARCHAR
- `created_at`: TIMESTAMP
- `updated_at`: TIMESTAMP

### `technician_profiles`
Extension of user profile for agents with field capabilities.
- `id`: UUID (Primary Key)
- `user_id`: UUID (FK -> users.id)
- `skills`: JSONB (Array of tags e.g., ['network', 'hardware'])
- `is_online`: BOOLEAN
- `current_latitude`: FLOAT
- `current_longitude`: FLOAT
- `last_location_update`: TIMESTAMP
- `assigned_region`: VARCHAR

### `tickets`
The core transactional entity.
- `id`: UUID (Primary Key)
- `title`: VARCHAR
- `description`: TEXT
- `status`: ENUM ('open', 'pending', 'resolved', 'closed')
- `priority`: ENUM ('low', 'medium', 'high', 'critical')
- `created_by_id`: UUID (FK -> users.id)
- `assigned_agent_id`: UUID (FK -> users.id, Nullable)
- `category`: VARCHAR
- `sla_deadline`: TIMESTAMP
- `ai_confidence_score`: FLOAT
- `sentiment_score`: FLOAT
- `created_at`: TIMESTAMP
- `updated_at`: TIMESTAMP

### `slas`
Service Level Agreement definitions.
- `id`: UUID (Primary Key)
- `name`: VARCHAR
- `priority`: ENUM
- `response_time_minutes`: INTEGER
- `resolution_time_minutes`: INTEGER

### `knowledge_base`
Articles for self-help and AI RAG source.
- `id`: UUID (Primary Key)
- `title`: VARCHAR
- `content`: TEXT
- `embedding`: VECTOR(1536) -- For semantic search
- `tags`: JSONB
- `created_by_id`: UUID
- `updated_at`: TIMESTAMP

---

## 3. NoSQL Schema (MongoDB)

### `conversations`
Stores the full chat history between users and AI/Agents.
```json
{
  "_id": "ObjectId",
  "ticket_id": "UUID (Optional)",
  "user_id": "UUID",
  "started_at": "ISODate",
  "status": "active|closed",
  "messages": [
    {
      "sender": "user|ai|agent",
      "content": "string",
      "timestamp": "ISODate",
      "attachments": ["url1", "url2"],
      "sentiment": "neutral"
    }
  ],
  "summary": "string"
}
```

### `system_logs`
Streaming logs for debugging and auditing.
```json
{
  "_id": "ObjectId",
  "service": "backend|auth|ai-engine",
  "level": "info|error|warn",
  "message": "string",
  "meta": { "full_stack_trace": "...", "req_id": "..." },
  "timestamp": "ISODate"
}
```

### `audit_trails`
Compliance logging for all sensitive actions.
```json
{
  "_id": "ObjectId",
  "action": "TICKET_DELETE",
  "actor_id": "UUID",
  "resource_id": "UUID",
  "changes": { "before": {...}, "after": {...} },
  "timestamp": "ISODate"
}
```

---

## 4. Object Storage (MinIO / S3)

- **Bucket**: `smart-helpdesk-uploads`
  - `/screenshots/{ticket_id}/{filename}`
  - `/logs/{ticket_id}/{filename}`
  - `/avatars/{user_id}/{filename}`

---

## 5. Security & Validation

- **RLS**: Row Level Security enabled logic in NestJS services.
- **Indices**:
  - Postgres: `CREATE INDEX idx_tickets_status_priority ON tickets(status, priority);`
  - Mongo: `db.conversations.createIndex({ "user_id": 1, "started_at": -1 });`
  - Vector: `CREATE INDEX ON knowledge_base USING ivfflat (embedding vector_cosine_ops);`
