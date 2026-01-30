# Registration System

A modern registration form with real-time validation, cascading dropdowns, password strength indicators, and Cypress E2E tests.

## Features

- Real-time form validation
- Password strength indicator (Weak/Medium/Strong)
- Cascading dropdowns (Country  State  City)
- Disposable email detection
- Responsive design
- 8 comprehensive Cypress E2E tests
- 10 countries with 100+ cities

## Project Structure

```
 frontend/
    index.html
    style.css
    script.js
 automation/
    cypress/e2e/registration.cy.js
    cypress.config.js
    package.json
 README.md
```

## Quick Start

### Run Frontend

**Option 1: Direct Browser**
```bash
start frontend/index.html
```

**Option 2: Python Server**
```bash
cd frontend
python -m http.server 8000
# Visit: http://localhost:8000
```

**Option 3: VS Code Live Server**
- Right-click frontend/index.html  "Open with Live Server"

### Run Tests

**Initial Setup**
```bash
cd automation
npm install
```

**Interactive Mode**
```bash
npm run test:open
```

**Headless Mode**
```bash
npm test
```

## Form Validation Rules

| Field | Required | Validation |
|-------|----------|-----------|
| First Name | Yes | Non-empty |
| Last Name | Yes | Non-empty |
| Email | Yes | Valid + not disposable |
| Phone | Yes | Non-empty |
| Gender | Yes | Select one |
| Password | Yes | 6+ chars (Strong: 8+ with uppercase, number, special char) |
| Confirm Password | Yes | Must match |
| Terms | Yes | Must accept |

## Test Coverage

- **Flow A**: Negative scenario - Missing required fields
- **Flow B**: Positive scenario - Complete form submission
- **Flow C**: Logic validation - Cascading dropdowns, password strength, button states
- **Edge Cases**: Disposable emails, all states validation

## Technologies

- **Frontend**: HTML5, CSS3, JavaScript (ES6)
- **Testing**: Cypress
- **Supported Countries**: India, USA, UK, Canada, Australia, Germany, France, Japan, Brazil, Mexico

## Browser Support

Chrome, Firefox, Safari, Edge (Latest versions) - Responsive design for mobile/tablet/desktop
