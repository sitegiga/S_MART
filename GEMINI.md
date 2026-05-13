# S_MART - Digital Mart

## Project Overview
S_MART is a Digital Marketplace platform designed for Final Year Projects (FYP) and related digital assets.

## Tech Stack
- **Frontend:** React (TypeScript)
- **Backend:** Node.js (Express)
- **Database:** (To be determined, likely MongoDB or PostgreSQL)
- **Styling:** Vanilla CSS

## Architecture: MVC (Model-View-Controller)
The project follows a strict MVC pattern to ensure separation of concerns:
- **Models:** Define the data structure and handle database interactions.
- **Views:** The React frontend components (representing the UI).
- **Controllers:** Handle business logic and bridge the gap between Models and Views.

## Directory Structure
```text
S_MART/
├── backend/            # Express Server
│   ├── controllers/    # Business logic
│   ├── models/         # Database schemas
│   ├── routes/         # API endpoints
│   ├── middleware/     # Custom Express middleware
│   └── config/         # Database and environment config
├── frontend/           # React Client
│   ├── src/
│   │   ├── components/ # Reusable UI components
│   │   ├── hooks/      # Custom React hooks
│   │   ├── services/   # API call abstractions
│   │   ├── pages/      # Route components (Views)
│   │   └── styles/     # Vanilla CSS files
├── docs/               # Documentation
└── GEMINI.md           # Project-wide instructions (this file)
```

## Engineering Standards
- **Naming Conventions:**
  - Folders: `kebab-case`
  - React Components: `PascalCase`
  - Functions/Variables: `camelCase`
  - CSS Classes: `kebab-case`
- **TypeScript:** Use strict mode. Define interfaces/types for all data structures.
- **MVC Integrity:** Do not put business logic in routes or React components. Keep controllers thin and models focused on data.
- **Styling:** Prefer Vanilla CSS. Avoid inline styles unless dynamic calculation is required.

## Workflows
1. **Research:** Always check existing patterns in `backend/` or `frontend/` before adding new modules.
2. **Implementation:**
   - Define Model first (if backend).
   - Create Controller logic.
   - Set up Routes.
   - Implement View (Frontend component).
3. **Verification:** Add unit tests for controllers and integration tests for API endpoints.
