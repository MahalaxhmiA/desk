# 🎨 Smart Helpdesk - Frontend Page Design

This document outlines the UI/UX structure for the platform.

## 1. Global Layout (Shell)
- **Theme**: Matte Black (#0a0a0a) with Neon Blue (#2563eb) accents. Glassmorphism for cards.
- **Sidebar**: Left vertical navigation. Collapsible. Icons: Home, MessageCircle, Map, PieChart, Settings.
- **Header**: User Profile, Notifications, Dark Mode Toggle (though default is Dark).
- **Font**: Inter or Outfit.

## 2. Pages

### 🏠 Home / Dashboard (`/dashboard`)
- **Top Row**: KPI Cards (Glass)
  - Active Incidents (Red/Green indicator)
  - Avg Resolution Time (MTTR)
  - AI Automation Rate (%)
- **Main Area**: 
  - **Live Feed**: WebSocket driven event stream of new tickets/actions.
  - **System Health**: Circular gauges for Server status.

### 💬 Chat Support (`/chat`)
- **Layout**: Two-column.
  - **Left**: Active Conversations list.
  - **Right**: Chat Window.
- **Features**:
  - Message bubbles (User Right/Blue, AI Left/Gray).
  - "AI Thinking..." animation.
  - Quick Actions: "Create Ticket", "Escalate".

### 🗺️ Technician Map (`/map`)
- **Component**: Map with custom dark markers.
- **Overlay**: List of online technicians.
- **Interaction**: Click marker -> Show Technician Profile & Current Task.

### 🧠 AI Insights (`/insights`)
- **Charts**: 
  - Ticket Volume Trends (Line).
  - Top Issues Categories (Bar).
  - Sentiment Analysis (Pie).
- **Predictions**: "Predicted Outage: Database Shard 3 (Confidence: 85%)".

### ⚙️ Settings (`/settings`)
- User Profile.
- Notification Preferences.
- API Keys.

## 3. Key Components
- **`StatusBadge`**: Pill shape, neon glow for active statuses.
- **`AICard`**: Card with "Sparkle" icon to denote AI generation.
- **`VoiceInput`**: Microphone button for speech-to-text.
