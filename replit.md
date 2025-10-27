# Dual Platform: Premium Forms + WhatsApp Dashboard

## Project Overview

This is a dual-platform application that combines:
1. **Premium Forms Platform** - Advanced form creation system with lead qualification and scoring
2. **WhatsApp Dashboard** - WhatsApp conversation manager integrated with Evolution API

## Current Status

- **Environment**: Development in Replit
- **Server**: Running on port 5000 (0.0.0.0:5000)
- **Database**: PostgreSQL (Replit built-in) - Schema synchronized
- **Frontend**: React 18.3.1 + TypeScript + Vite
- **Backend**: Express 5.1.0 + TypeScript (tsx)

## Project Structure

```
.
├── client/              # Frontend React application
│   ├── src/
│   │   ├── components/  # Shared components + shadcn/ui components
│   │   ├── pages/       # Forms platform pages
│   │   ├── whatsapp-platform/  # WhatsApp dashboard (complete)
│   │   └── App.tsx      # Main router
│   └── public/          # Static assets
├── server/              # Backend Express server
│   ├── index.ts         # Server entry point
│   ├── routes.ts        # API routes (Forms + WhatsApp)
│   ├── storage.ts       # Database layer
│   └── db.ts            # PostgreSQL connection
├── shared/              # Shared code
│   └── schema.ts        # Drizzle schema (6 tables)
└── package.json         # Dependencies
```

## Database Schema

The application uses 6 PostgreSQL tables:

1. **forms** - Stores created forms with design config
2. **form_submissions** - User responses to forms
3. **completion_pages** - Custom completion pages
4. **form_templates** - Reusable design templates
5. **app_settings** - Global settings (Supabase optional)
6. **configurations_whatsapp** - Evolution API credentials

## Features

### Forms Platform (/)
- Drag-and-drop form builder
- Lead qualification with scoring system
- 4 pre-configured professional templates
- Custom design editor (colors, fonts, spacing)
- Custom completion pages
- Analytics dashboard
- Public form sharing links

### WhatsApp Dashboard (/whatsapp)
- WhatsApp Web-like interface
- Message management (text, images, audio, video)
- Voice recording
- Media upload with drag-and-drop
- Demo mode (when Evolution API not configured)
- Evolution API configuration interface
- Real-time connection status

## Environment Variables

Required:
- `DATABASE_URL` - PostgreSQL connection string (auto-configured in Replit)

Optional (configured via UI at /configuracoes):
- Supabase URL and Key (if using Supabase instead of local PostgreSQL)

## Development

The server is configured to:
- Bind to 0.0.0.0:5000 (required for Replit)
- Allow all hosts in Vite (required for Replit's iframe proxy)
- Run Vite dev server in development mode
- Serve static files in production mode

## Known Configuration

- Vite config uses `allowedHosts: true` for Replit compatibility
- HMR is disabled (set to false) for stability
- Server uses tsx for TypeScript execution
- Dependencies require `--legacy-peer-deps` flag due to date-fns conflicts

## Recent Changes (Latest Session - October 27, 2025)

**GitHub Import Setup Completed:**
1. ✅ Verified PostgreSQL database exists (DATABASE_URL available)
2. ✅ Created .gitignore file for Node.js/TypeScript/Vite project
3. ✅ Installed all dependencies with `--legacy-peer-deps` flag
4. ✅ Pushed database schema successfully (6 tables created)
5. ✅ Set up workflow for development server (port 5000)
6. ✅ Configured deployment settings (autoscale with build and run commands)
7. ✅ Verified frontend is working (Forms platform loads correctly)
8. ✅ Verified WhatsApp dashboard is working (demo mode active)
9. ✅ Confirmed server is running properly on 0.0.0.0:5000

**Integration Forms ↔ WhatsApp Completed:**
1. ✅ Automatic sync Supabase submissions → PostgreSQL leads table
2. ✅ Real-time polling (10 seconds) in WhatsApp dashboard
3. ✅ Phone normalization for perfect matching (+5531999999999 format)
4. ✅ FormStatusBadge component showing form status labels
5. ✅ Tested with 3 real leads - labels working perfectly
6. ✅ System automatically updates WhatsApp labels when form is submitted

**Status:** Project is 100% operational with full real-time integration!

## Integration Forms ↔ WhatsApp (ACTIVE)

**How it works:**
1. User submits form on Supabase → Automatically creates/updates lead in PostgreSQL
2. WhatsApp dashboard polls leads table every 10 seconds
3. Labels update in real-time based on form status
4. Phone matching: Normalizes to +5531999999999 format for perfect matching

**Label Types:**
- ✅ Approved (green): Form completed + passed = true
- ❌ Not Approved (gray): Form completed + passed = false
- 📊 Under Review (blue): Form completed + pending
- ⏳ Incomplete (orange): Started but not finished
- 👀 Viewed (yellow): Opened but not started
- 📧 Waiting (yellow-light): Link sent but not opened
- ❓ No form: No record in database

**Sync old submissions from Supabase:**
```bash
curl -X POST http://localhost:5000/api/leads/sync-from-supabase
```

## Next Steps for Users

1. **Forms Platform**: Ready to use - create forms at /
2. **WhatsApp**: Configure Evolution API credentials at /whatsapp/settings
   - API URL
   - API Key  
   - Instance name
   - Test connection before saving
3. **Integration**: Automatic! Submit form → See label in WhatsApp ✨

## Deployment

Configured for Replit Autoscale deployment:
- Build: `npm run build`
- Run: `npm start`
- Environment: Set NODE_ENV=production

## User Preferences

(None recorded yet)
