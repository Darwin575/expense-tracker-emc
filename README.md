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

The diagram below shows the services and data flow in the Docker Compose setup. It distinguishes the frontend's configured API URL from the API routes Nginx can proxy, and maps the Django feature areas to PostgreSQL.

**Copy or download the [Mermaid diagram source](docs/architecture.mmd)** to reuse or edit it.

```mermaid
flowchart LR
    browser([Person / Browser])

    subgraph edge[Web entry and presentation]
        nginx[Nginx reverse proxy<br/>port 80]
        frontend[Next.js 14 frontend<br/>port 3000]
    end

    subgraph backend[Django backend]
        api[Django REST Framework API<br/>port 8000]
        auth[Authentication<br/>JWT tokens]
        features[Expense management<br/>Expenses · Categories · Budgets · Recurring]
        insights[Insights and utilities<br/>Dashboard · Analytics · Alerts · Exports]
    end

    db[(PostgreSQL 16<br/>persistent Docker volume)]
    static[Django static files]

    browser -->|Page requests| nginx
    nginx -->|/| frontend
    browser -->|REST requests via NEXT_PUBLIC_API_URL<br/>development default: localhost:8000/api| api
    nginx -.->|Optional proxy routes: /api/* and /admin/*| api
    api --> auth
    api --> features
    api --> insights
    auth -->|Users and auth data| db
    features -->|Expenses, categories, budgets| db
    insights -->|Read and aggregate data| db
    nginx -->|/static/*| static

    classDef client fill:#eff6ff,stroke:#3b82f6,color:#172554,stroke-width:1.5px
    classDef proxy fill:#f5f3ff,stroke:#8b5cf6,color:#2e1065,stroke-width:1.5px
    classDef service fill:#ecfdf5,stroke:#10b981,color:#064e3b,stroke-width:1.5px
    classDef data fill:#fff7ed,stroke:#f97316,color:#7c2d12,stroke-width:1.5px
    class browser client
    class nginx proxy
    class frontend,api,auth,features,insights service
    class db,static data
```

<details>
<summary>Copyable Mermaid source</summary>

```text
flowchart LR
    browser([Person / Browser])

    subgraph edge[Web entry and presentation]
        nginx[Nginx reverse proxy<br/>port 80]
        frontend[Next.js 14 frontend<br/>port 3000]
    end

    subgraph backend[Django backend]
        api[Django REST Framework API<br/>port 8000]
        auth[Authentication<br/>JWT tokens]
        features[Expense management<br/>Expenses · Categories · Budgets · Recurring]
        insights[Insights and utilities<br/>Dashboard · Analytics · Alerts · Exports]
    end

    db[(PostgreSQL 16<br/>persistent Docker volume)]
    static[Django static files]

    browser -->|Page requests| nginx
    nginx -->|/| frontend
    browser -->|REST requests via NEXT_PUBLIC_API_URL<br/>development default: localhost:8000/api| api
    nginx -.->|Optional proxy routes: /api/* and /admin/*| api
    api --> auth
    api --> features
    api --> insights
    auth -->|Users and auth data| db
    features -->|Expenses, categories, budgets| db
    insights -->|Read and aggregate data| db
    nginx -->|/static/*| static

    classDef client fill:#eff6ff,stroke:#3b82f6,color:#172554,stroke-width:1.5px
    classDef proxy fill:#f5f3ff,stroke:#8b5cf6,color:#2e1065,stroke-width:1.5px
    classDef service fill:#ecfdf5,stroke:#10b981,color:#064e3b,stroke-width:1.5px
    classDef data fill:#fff7ed,stroke:#f97316,color:#7c2d12,stroke-width:1.5px
    class browser client
    class nginx proxy
    class frontend,api,auth,features,insights service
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
