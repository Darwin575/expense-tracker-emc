# Expense Manager

A full-stack expense tracking application built with Django (backend) and Next.js (frontend), optimized for efficiency and ease of use.

## 🚀 Tech Stack

### Backend
- **Django 5.0** - Python web framework
- **Django REST Framework** - RESTful API
- **PostgreSQL/SQLite** - Database
- **Gunicorn** - WSGI HTTP Server

### Frontend
- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **TanStack Query** - Data fetching and caching
- **Axios** - HTTP client

### DevOps
- **Docker & Docker Compose** - Containerization
- **Nginx** - Reverse proxy (production)

## 🏗️ Architecture

This diagram shows the services and data flow in the Docker Compose setup. The top-down layout and shorter labels are designed to keep the diagram readable at different viewer sizes.

**Copy or download the [Mermaid diagram source](docs/architecture.mmd)** to reuse or edit it.

```mermaid
flowchart TB
    browser([Person / Browser])

    subgraph edge[Web entry]
        direction LR
        nginx[Nginx<br/>Reverse proxy · :80]
        frontend[Next.js 14<br/>Web app · :3000]
        nginx -->|Web pages| frontend
    end

    subgraph backend[Django services]
        direction LR
        api[Django REST API<br/>DRF · :8000]
        auth[Authentication<br/>JWT]
        expenses[Expenses<br/>Categories · Budgets<br/>Recurring]
        insights[Dashboard & analytics<br/>Alerts · Exports]
        api --> auth
        api --> expenses
        api --> insights
    end

    db[(PostgreSQL 16<br/>Persistent Docker volume)]
    static[Django static files]

    browser -->|Page request| nginx
    browser -->|REST · localhost:8000/api| api
    nginx -.->|Optional proxy · /api, /admin| api
    auth -->|Users| db
    expenses -->|Expense data| db
    insights -->|Read and aggregate| db
    nginx -->|/static| static

    classDef client fill:#eff6ff,stroke:#3b82f6,color:#172554,stroke-width:1.5px
    classDef proxy fill:#f5f3ff,stroke:#8b5cf6,color:#2e1065,stroke-width:1.5px
    classDef service fill:#ecfdf5,stroke:#10b981,color:#064e3b,stroke-width:1.5px
    classDef data fill:#fff7ed,stroke:#f97316,color:#7c2d12,stroke-width:1.5px
    class browser client
    class nginx proxy
    class frontend,api,auth,expenses,insights service
    class db,static data
```

<details>
<summary>Copyable Mermaid source</summary>

```text
flowchart TB
    browser([Person / Browser])

    subgraph edge[Web entry]
        direction LR
        nginx[Nginx<br/>Reverse proxy · :80]
        frontend[Next.js 14<br/>Web app · :3000]
        nginx -->|Web pages| frontend
    end

    subgraph backend[Django services]
        direction LR
        api[Django REST API<br/>DRF · :8000]
        auth[Authentication<br/>JWT]
        expenses[Expenses<br/>Categories · Budgets<br/>Recurring]
        insights[Dashboard & analytics<br/>Alerts · Exports]
        api --> auth
        api --> expenses
        api --> insights
    end

    db[(PostgreSQL 16<br/>Persistent Docker volume)]
    static[Django static files]

    browser -->|Page request| nginx
    browser -->|REST · localhost:8000/api| api
    nginx -.->|Optional proxy · /api, /admin| api
    auth -->|Users| db
    expenses -->|Expense data| db
    insights -->|Read and aggregate| db
    nginx -->|/static| static

    classDef client fill:#eff6ff,stroke:#3b82f6,color:#172554,stroke-width:1.5px
    classDef proxy fill:#f5f3ff,stroke:#8b5cf6,color:#2e1065,stroke-width:1.5px
    classDef service fill:#ecfdf5,stroke:#10b981,color:#064e3b,stroke-width:1.5px
    classDef data fill:#fff7ed,stroke:#f97316,color:#7c2d12,stroke-width:1.5px
    class browser client
    class nginx proxy
    class frontend,api,auth,expenses,insights service
    class db,static data
```
</details>

**Request routing note:** `expense-tracker-fe/.env.example` sets `NEXT_PUBLIC_API_URL` to `http://localhost:8000/api`, so browser API calls go directly to Django in that configuration. Nginx is also configured to proxy `/api/` and `/admin/` to Django when those routes are used through Nginx. PostgreSQL persists data in the Compose `postgres_data` volume.

## 📁 Project Structure

```
EMC/
├── expense-tracker-be/      # Django backend
│   ├── apps/
│   │   └── expenses/       # Expense management app
│   ├── config/             # Django settings
│   ├── Dockerfile
│   └── requirements.txt
├── expense-tracker-fe/      # Next.js frontend
│   ├── src/
│   │   ├── app/           # Next.js App Router
│   │   ├── components/    # React components
│   │   └── lib/            # Utilities and hooks
│   ├── Dockerfile
│   └── package.json
├── nginx/                  # Nginx configuration
├── docker-compose.yml      # Development setup
├── docker-compose.prod.yml # Production setup
└── setup.sh                # Quick setup script
```

## 🚀 Quick Start (Recommended)

The easiest way to get started is to use the included setup script, which handles environment configuration, dependencies, and database migrations.

1. **Clone the repository**
   ```bash
   git clone https://github.com/Darwin575/expense-tracker-emc.git
   cd expense-tracker-emc
   ```

2. **Run the setup script**
   ```bash
   ./setup.sh
   ```
   Follow the on-screen prompts to set up both backend and frontend environments.

## 🛠️ Manual Setup

If you prefer to set up manually or encounter issues with the script:

### Backend Development

```bash
cd expense-tracker-be
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\\Scripts\\activate
pip install -r requirements.txt
cp .env.example .env      # Configure your environment variables
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

### Frontend Development

```bash
cd expense-tracker-fe
cp .env.example .env.local # Configure your environment variables
npm install
npm run dev
```
