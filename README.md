# Iron Lady Lead Management System - Frontend

A professional lead registration form for the Iron Lady internal lead management system.

## Features

- Clean, professional user interface
- Form validation (required fields, email format)
- Responsive design (mobile-friendly)
- Success/error message handling
- Integration with Spring Boot backend API

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

The application will open at `http://localhost:3000`

### Backend Integration

The form sends data to:
- **Endpoint**: `POST http://localhost:8080/api/leads`
- **Content-Type**: `application/json`

Make sure your Spring Boot backend is running on port 8080.

## Form Fields

- **Full Name** (required)
- **Email** (required, validated)
- **Phone Number** (required)
- **Interested Program** (required dropdown)
  - Leadership Masterclass
  - Confidence Building Program
  - Career Growth Program
  - Executive Leadership Program
- **Career Goal** (optional textarea)

## Project Structure

```
src/
  components/
    LeadForm.jsx      # Main form component
    LeadForm.css      # Form styles
  App.jsx             # Main app component
  App.css             # App styles
  index.js            # Entry point
```

## Technologies

- React 18
- CSS3 (no external UI libraries)




