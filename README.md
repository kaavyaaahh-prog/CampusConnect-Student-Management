# 🎓 CampusConnect

### Student Management System

**A Smarter Way to Manage Campus Life.**

A modern, responsive Student Management System built using React and TypeScript. Designed to simplify student information management through an intuitive dashboard, organized workflows, and a clean user interface.

[![React](https://img.shields.io/badge/React-Frontend-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Language-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-Build_Tool-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Vercel](https://img.shields.io/badge/Vercel-Deployed-000000?style=for-the-badge&logo=vercel)](https://vercel.com/)

[🌐 **LIVE DEMO**](https://campus-connect-student-management-4u3b-alpha-e061.vercel.app/) · [📂 **GITHUB REPOSITORY**](https://github.com/kaavyaaahh-prog/CampusConnect-Student-Management)

---

## 📌 Table of Contents

- [About the Project](#-about-the-project)
- [Key Features](#-key-features)
- [Application Modules](#-application-modules)
- [Technology Stack](#-technology-stack)
- [Project Architecture](#-project-architecture)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Available Scripts](#-available-scripts)
- [Live Deployment](#-live-deployment)
- [Project Objectives](#-project-objectives)
- [Future Enhancements](#-future-enhancements)
- [Developer](#-developer)

---

## 📖 About the Project

CampusConnect is a web-based Student Management System developed to simplify and organize student information management.

The application brings essential student management operations together in one platform. It provides an interactive dashboard, student registration, profile management, analytics, search and filtering, CSV import/export, and customizable themes.

Built using React and TypeScript, the project focuses on:

- Simplified student record management.
- Organized information presentation.
- Responsive and user-friendly design.
- Reusable frontend components.
- Efficient browser-based data handling.

## ✨ Key Features

| Feature | Description |
|---|---|
| 📊 Interactive Dashboard | View student statistics and important information. |
| 📝 Student Registration | Add new student records. |
| ✏️ Student Management | Edit and delete student information. |
| 👤 Student Profiles | View individual student details. |
| 🔍 Smart Search | Find student records quickly. |
| 🎯 Filtering | Organize student information using filters. |
| 📈 Analytics | Explore student-related statistics. |
| 📥 CSV Import | Import student records from CSV files. |
| 📤 CSV Export | Export student information. |
| 🎨 Theme Gallery | Choose from multiple interface themes. |
| 🌙 Dark Mode | Switch between light and dark appearances. |
| 🔔 Notifications | Display feedback for user actions. |
| 📱 Responsive Design | Support different screen sizes. |
| 💾 Local Storage | Maintain data in the browser. |

## 🖥️ Application Modules

### 1. Overview Dashboard
- Student statistics and summary cards.
- Organized dashboard interface.
- Quick access to application sections.

### 2. Student Management
- View student records.
- Register new students.
- Edit student information.
- Delete existing records.
- Search and filter students.

### 3. Student Profiles
- Individual student information.
- Organized profile presentation.

### 4. Analytics
- Student-related statistics.
- Visual data representation.

### 5. Theme Gallery
- Multiple interface themes.
- Light and dark appearance options.
- Customizable visual experience.

### 6. Settings
- Application preferences.
- Interface customization.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React | Frontend development |
| TypeScript | Type-safe development |
| Vite | Development server and build tool |
| CSS | Styling and responsive layouts |
| Lucide Icons | Interface icons |
| Browser LocalStorage | Local data persistence |
| Git | Version control |
| GitHub | Source code hosting |
| Vercel | Application deployment |

## 🏗️ Project Architecture

CampusConnect follows a modular frontend architecture.

```text
CampusConnect
│
├── Application
│
├── Layouts
│   └── Dashboard Layout
│
├── Pages
│   ├── Overview
│   ├── Students
│   ├── Student Form
│   ├── Student Profile
│   ├── Analytics
│   ├── Theme Gallery
│   └── Settings
│
├── Components
│   ├── Charts
│   ├── Stat Cards
│   ├── Dialogs
│   ├── Notifications
│   └── CSV Import
│
├── Custom Hooks
│
├── Styles
│
├── Types
│
└── Utilities
```

## 📂 Project Structure

```text
CampusConnect-Student-Management/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── BrandMark.tsx
│   │   ├── Charts.tsx
│   │   ├── ConfirmDialog.tsx
│   │   ├── CsvImportModal.tsx
│   │   ├── EmptyState.tsx
│   │   ├── SearchModal.tsx
│   │   ├── StatCard.tsx
│   │   ├── StatusText.tsx
│   │   └── ToastContainer.tsx
│   │
│   ├── hooks/
│   │   ├── useStudents.ts
│   │   ├── useTheme.ts
│   │   └── useToast.ts
│   │
│   ├── layouts/
│   │   └── DashboardLayout.tsx
│   │
│   ├── pages/
│   │   ├── AnalyticsPage.tsx
│   │   ├── LandingPage.tsx
│   │   ├── OverviewPage.tsx
│   │   ├── SettingsPage.tsx
│   │   ├── StudentFormPage.tsx
│   │   ├── StudentProfilePage.tsx
│   │   ├── StudentsPage.tsx
│   │   └── ThemeGalleryPage.tsx
│   │
│   ├── styles/
│   │   └── themes.ts
│   │
│   ├── types/
│   │   └── student.ts
│   │
│   ├── utils/
│   │   ├── constants.ts
│   │   ├── csv.ts
│   │   ├── format.ts
│   │   ├── storage.ts
│   │   └── validation.ts
│   │
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
│
├── .env.example
├── .gitignore
├── index.html
├── metadata.json
├── package.json
├── README.md
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```

---

## 🚀 Getting Started

Follow these steps to run the project on your local machine.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- npm
- [Git](https://git-scm.com/)

### Step 1: Clone the Repository

```bash
git clone https://github.com/kaavyaaahh-prog/CampusConnect-Student-Management.git
```

### Step 2: Navigate to the Project Directory

```bash
cd CampusConnect-Student-Management
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Start the Development Server

```bash
npm run dev
```

### Step 5: Open the Application

Open the local development URL displayed in your terminal.

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm install` | Install project dependencies |
| `npm run dev` | Start the development server |
| `npm run build` | Generate the production build |
| `npm run preview` | Preview the production build |

---

## 🌐 Live Deployment

CampusConnect is deployed using **Vercel**.

**Live Application:**

[🚀 https://campus-connect-student-management-4u3b-alpha-e061.vercel.app/](https://campus-connect-student-management-4u3b-alpha-e061.vercel.app/)

**Deployment Details:**

| Item | Details |
|---|---|
| Hosting Platform | Vercel |
| Source Code | GitHub |
| Repository | CampusConnect-Student-Management |
| Branch | `main` |

The project is connected to GitHub. New commits pushed to the connected branch can trigger automatic deployments through Vercel.

## 🎯 Project Objectives

- Simplify student information management.
- Provide an interactive dashboard.
- Organize student records efficiently.
- Improve accessibility and usability.
- Develop a responsive web application.
- Apply modern frontend development practices.

## 🔮 Future Enhancements

The following features can be considered for future versions:

- Backend API integration.
- Database connectivity.
- Secure user authentication.
- Role-based access management.
- Cloud-based student data management.
- Attendance management.
- Advanced reporting and analytics.
- Automated notifications.

---

## 👩‍💻 Developer

### Kavya M

**Computer and Communication Engineering Student**

Interested in Software Development, Web Technologies and Building Practical Applications.

[![GitHub](https://img.shields.io/badge/GitHub-kaavyaaahh--prog-181717?style=for-the-badge&logo=github)](https://github.com/kaavyaaahh-prog)

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Kavya_M-0A66C2?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/kavya-m-4a60133aa/)

---

## 💙 Support

If you find CampusConnect interesting, consider giving this repository a ⭐ star!

**Built with creativity and technology.**

*CampusConnect — Making Student Management Simpler.*

**© 2026 CampusConnect**
