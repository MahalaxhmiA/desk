# 🚢 Deployment Guide

This guide explains how to deploy the **Smart Helpdesk** platform to production environments.

## 🐳 Docker Deployment (Recommended)

The easiest way to deploy the entire stack is using Docker Compose.

1.  **Server Requirements**:
    *   Docker & Docker Compose installed.
    *   Minimum 2 vCPUs and 4GB RAM.

2.  **Environment Setup**:
    Create a `.env` file in the root based on `docker-compose.yml`.

3.  **Launch**:
    ```bash
    docker-compose up -d --build
    ```

## ☁️ Cloud Providers

### 1. Render / Railway / Fly.io
*   **Backend**: 
    *   Type: Web Service / Service.
    *   Build Command: `npm install && npm run build`
    *   Start Command: `npm run start:prod`
    *   Port: `3001`
*   **Frontend**:
    *   Type: Static Site or Web Service (depending on SSR needs).
    *   Build Command: `npm install && npm run build`
    *   Start Command: `npm start`
    *   Port: `3000`
    *   Environment Variable: `NEXT_PUBLIC_API_URL` (pointing to your backend URL).

## 🔒 Security Checklist
- [ ] Change default passwords in `docker-compose.yml`.
- [ ] Ensure `NODE_ENV` is set to `production`.
- [ ] Use a reverse proxy like Nginx or Traefik for SSL/TLS.
- [ ] Restrict access to ports `5432`, `27017`, and `6379` to local only.

## 📊 Monitoring
The system includes built-in simulation which is enabled by default. For production, you may want to disable the `SimulationModule` in `app.module.ts`.
