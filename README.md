# Adaze Marketplace Monorepo

Welcome to the **Adaze Marketplace** monorepo—a modern, high-performance platform for buying and selling quality second-hand clothes. This project features a robust architecture designed for scalability, localized for the Kenyan market, and enhanced with premium UI/UX elements.

## 🚀 Architecture Overview

This project is organized as a monorepo using **Turbo**, orchestrating two primary applications:

### 1. Frontend (`/apps/frontend`)
- **Framework**: Next.js (App Router)
- **UI Library**: Material-UI (MUI) with Emotion styling.
- **Key Features**:
    - **Animated SVG Background**: Custom-designed, floating SVG elements for a dynamic feel.
    - **Typewriter Header**: Professional introduction effect on the Hero section.
    - **Hydration Resilience**: Optimized to handle server/client mismatches in a monorepo environment.
    - **Localization**: Full support for Kenyan Shilling (KES) and localized typography (Montserrat/Roboto/Ubuntu).

### 2. Backend (`/apps/backend`)
- **Framework**: Django
- **Infrastructure**: Configured for local development with SQLite and ready for production-grade scaling.
- **Features**: API services for product management, user profiles, and order processing.

---

## 🛠 Getting Started

### Prerequisites
- **Node.js**: v18+ (tested with npm 10.2.4)
- **Python**: 3.10+
- **Turbo CLI**: `npm install -g turbo`

### Installation

1. **Clone the repository**:
   ```bash
   git clone git@github.com:gethsun1/adaze-mono-repo.git
   cd adaze-mono-repo
   ```

2. **Install Frontend Dependencies**:
   ```bash
   npm install
   ```

3. **Setup Backend Environment**:
   ```bash
   cd apps/backend
   python -m venv venv
   source venv/bin/activate  # On Windows use `venv\Scripts\activate`
   pip install -r requirements.txt
   ./venv/bin/python manage.py migrate
   ```

---

## 💻 Development

### Starting Both Servers (Recommended)
From the monorepo root, you can start both the frontend and backend simultaneously using Turbo:
```bash
npm run dev
```

### Manual Start
If you prefer separate terminals:

- **Backend (8000)**:
  ```bash
  cd apps/backend && ./venv/bin/python manage.py runserver 8000
  ```

- **Frontend (3000)**:
  ```bash
  cd apps/frontend && npm run dev
  ```

---

## 🎨 UI/UX Features
- **Glassmorphism**: Elegant transparent and blurred elements in the Navbar and Hero content.
- **Localized Cards**: Product cards with 16px radius, soft shadows, and KES currency formatting.
- **Responsive Layout**: Fully optimized for mobile, tablet, and desktop views.

---

## 📄 License
This project is private and intended for internal use at Adaze Marketplace.
