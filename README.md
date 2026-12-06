# SMTMATRIX Algo Developers

SMTMATRIX is a React/Vite website with an Express API for demo enquiries. Enquiries are validated, saved in MySQL, and emailed to the configured company inbox before the API confirms success and redirects to the thank-you page.

## Requirements

- Node.js 20 or newer
- MySQL with permission to create/use `smtmatrix_db`
- SMTP account for enquiry notifications

## Setup

1. Install frontend dependencies from the project root:

   ```sh
   npm install
   ```

2. Copy `.env.example` to `.env` and set `VITE_API_URL`. Set `VITE_CONTACT_EMAIL` and `VITE_WHATSAPP_NUMBER` to display those contact channels.

3. Create and configure the backend environment:

   ```sh
   cp backend/.env.example backend/.env
   ```

   Set the MySQL connection values and the SMTP settings (`COMPANY_EMAIL`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASSWORD`, and `SMTP_FROM`). Keep real credentials out of source control.

4. Create the database and leads table:

   ```sh
   mysql -u YOUR_MYSQL_USER -p < backend/sql/001_create_leads_table.sql
   ```

5. Install backend dependencies and start both development servers in separate terminals:

   ```sh
   cd backend && npm install && npm run dev
   ```

   ```sh
   npm run dev
   ```

The frontend is served at `http://127.0.0.1:5173` and the API at `http://127.0.0.1:5000`. The website is designed to work at desktop and smaller screen sizes.

## Pages

`/`, `/features`, `/markets`, `/how-it-works`, `/technology`, `/demo`, `/contact`, `/about`, `/privacy-policy`, `/terms-of-service`, `/risk-disclaimer`, and `/faq`. A successful enquiry redirects to `/thank-you` with its reference number.

All dashboard chart values are illustrative; this marketing website does not connect to a live broker, market feed, or trading account. Trading involves risk, and no results are guaranteed.
