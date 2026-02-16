# ⚖️ E-Portal — Case Management System

A modern, responsive **Case Management System** built with **React** and **Vite**. E-Portal provides an intuitive interface for managing cases, tracking team activities, and visualizing analytics — designed for legal, compliance, and enterprise teams.

---

## 📸 Features

| Feature | Description |
|---|---|
| **Dashboard** | Overview of all case metrics with trend charts, case distribution, priority breakdown, and recent activity feed. |
| **Case List** | Browse, search, filter, and sort all cases with status badges, priority tags, and quick-action controls. |
| **Case Detail** | View full case information including timeline, attachments, comments, and history. |
| **Create Case** | Multi-step form for creating new cases with title, description, priority, category, and assignments. |
| **Analytics** | Visual analytics with interactive charts — case trends, SLA compliance, priority breakdown, and department-wise stats powered by **Recharts**. |
| **Team** | View and manage team members, roles, departments, and workload assignments. |
| **Settings** | Customize profile, notification preferences, and application settings. |

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | [React 19](https://react.dev/) |
| **Build Tool** | [Vite 8](https://vite.dev/) |
| **Routing** | [React Router DOM v7](https://reactrouter.com/) |
| **Charts** | [Recharts 3](https://recharts.org/) |
| **Icons** | [React Icons (Heroicons)](https://react-icons.github.io/react-icons/) |
| **Animations** | [Framer Motion 12](https://www.framer.com/motion/) |
| **Linting** | [ESLint 9](https://eslint.org/) |

---

## 📁 Project Structure

```
E-Portal/
├── public/                  # Static assets
├── src/
│   ├── assets/              # Images & SVGs
│   ├── components/          # Reusable UI components
│   │   ├── Header.jsx       # Top navigation bar
│   │   ├── Header.css
│   │   ├── Sidebar.jsx      # Collapsible sidebar navigation
│   │   └── Sidebar.css
│   ├── data/
│   │   └── mockData.js      # Mock data for cases, users, stats & charts
│   ├── pages/
│   │   ├── Dashboard.jsx    # Dashboard page with KPIs & charts
│   │   ├── CaseList.jsx     # All cases view with filters
│   │   ├── CaseDetail.jsx   # Individual case detail view
│   │   ├── CreateCase.jsx   # New case creation form
│   │   ├── Analytics.jsx    # Analytics & reporting
│   │   ├── Team.jsx         # Team management
│   │   └── Settings.jsx     # Application settings
│   ├── App.jsx              # Root layout with routing
│   ├── App.css              # Global app layout styles
│   ├── index.css            # Design tokens & base styles
│   └── main.jsx             # Application entry point
├── index.html               # HTML entry point
├── vite.config.js           # Vite configuration
├── eslint.config.js         # ESLint configuration
├── package.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **npm** ≥ 9

### Installation

```bash
# Clone the repository
git clone https://github.com/jeevansambath-2004/E-Portal-case-management-system.git
cd E-Portal-case-management-system

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at **http://localhost:5173** (default Vite port).

### Build for Production

```bash
npm run build
```

The optimized output will be generated in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

---

## 📜 Available Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start the Vite development server with HMR |
| `npm run build` | Create an optimized production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |

---

## 🎨 Design Highlights

- **Dark-themed UI** with a modern glassmorphism aesthetic
- **Collapsible sidebar** for flexible workspace
- **Smooth animations** powered by Framer Motion
- **Responsive design** that works on desktop and tablet
- **Interactive charts** with custom tooltips and gradients
- **Status & priority badges** with contextual color coding

---

## 👥 Mock Data

The application uses mock data for demonstration purposes. The mock dataset includes:

- **6 team members** across Legal, IT, HR, Finance, and Compliance departments
- **10 sample cases** with realistic titles, statuses, priorities, and metadata
- **Dashboard statistics** — total, open, in-progress, resolved, and closed case counts
- **Trend & distribution chart data** for analytics visualizations

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

> Built with ❤️ using React + Vite
