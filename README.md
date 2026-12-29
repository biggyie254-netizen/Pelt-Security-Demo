# PELT Security – Security Operations Management Dashboard

A responsive web application demonstration designed to showcase how security companies can manage their daily operations, workforce, clients, incidents and financial activities through a centralized digital platform.

## Project files

- `index.html` — shared application layout, workspace navigation, module directory, and semantic component markup.
- `css/stXyle.css` — brand tokens, typography, spacing, and shared layout styles.
- `css/components.css` — reusable cards, buttons, form controls, and status badges.
- `css/responsive.css` — desktop sidebar behavior, tablet sizing, and mobile drawer/layout rules.
- `js/navigation.js` — hash-based module navigation, active states, and responsive sidebar controls.
- `js/app.js` — module-directory search and localized header date.
- `assets/images/` — supplied desktop design references.

This foundation uses no backend or external dependencies. Browser storage can be introduced with the module data flows in a later build phase.
# Pelt Security Operations systems Dashboard (Prototype)

**Status:** Concept Demo (Prototype) – *Not a live system*  
**Disclaimer:** This dashboard is a **prototype** built to illustrate how a security firm could manage clients, guards, and payments. All data shown here is **synthetic/test data** for demonstration only. It is not connected to any real client or internal system.

## Overview
An interactive web dashboard that centralizes scheduling, payments, and reporting for a security services firm.” Describe the core purpose: e.g. “Designed to replace manual notebook record-keeping by automating guard assignment, client billing, and payroll tracking in a single interface.”

## Features
- **Client Management:** Shows active clients, monthly invoices, and payment status.  
- **Guard Scheduling:** Displays duty rosters and allows supervisors to assign guards to client sites.  
- **Payments & Payroll:** Tracks which clients have paid and which guards have been paid. Supports invoice generation.  
- **Real-time Dashboard:** Live charts summarize key metrics (e.g. “Clients Overdue: 2, Guards Pending Pay: 3”).  
- **User Roles:** Example roles include *Supervisor* and *Administrator*, each with different views (screenshots below).  

> **Note:** The above features are **demonstrated** with placeholder data. No personal or confidential information is used.

## Demo Access
This prototype is not publicly hosted. To run locally:
1. Clone this repository: `git clone https://github.com/[YOUR-USERNAME]/security-ops-dashboard.git`  
2. Install dependencies: (e.g.) `npm install` or `pip install -r requirements.txt`  
3. Configure environment: Copy `.env.example` to `.env` and fill any required keys (none are included by default).  
4. Start the server/app: e.g. `npm start` or `python app.py`.  
5. Open `http://localhost:3000` in your browser to view the dashboard.

_Logins:_ This demo uses **no real authentication**. (If implemented, you might use admin/demo credentials here.)

## Tech Stack
- **Frontend:** [TO EDIT – e.g. React, Vue, or Angular]  
- **Backend:** [TO EDIT – e.g. Node.js/Express, Python/Flask, etc.] (if any)  
- **Database:** [TO EDIT – e.g. MongoDB, PostgreSQL, or mock JSON files]  
- **Charts/Widgets:** [TO EDIT – e.g. Chart.js, D3, or custom components]  
- **Hosting:** None (local prototype; no live deployment)  

Replace the above with your actual tools. This is just a sample list.

## Screenshots

*(Click images to enlarge.)* These screenshots use dummy data (e.g. “Client XYZ Corp”) for illustration.

![Dashboard overview – scheduling and payments](/public/screenshot-dashboard.png)  
*Figure: Main dashboard showing clients, guards, and payment statuses.*

![Guard assignment screen](/public/screenshot-assignment.png)  
*Figure: Assign guards to client shifts with drag-and-drop (demo view).*

*(Include actual screenshot files in `public/` folder and reference them here.)*

## Project Roadmap (Future Work)
- [ ] Add real user authentication and roles.  
- [ ] Connect to a real database for client and guard data.  
- [ ] Enable email reminders for unpaid clients.  
- [ ] Mobile-friendly responsive design.  

*(This is a prototype – features above are planned but not built.)*

## Privacy & Security
No real data is collected or stored. All names, numbers, and images in this project are **fictional**. Do **not** use this system to store any sensitive information. This prototype is only for demonstration and portfolio purposes.

## Author / Contact
Developed by Newton Muguna Kinoti – [+254745511163]  
LinkedIn/Website: (www.linkedin.com/in/newton-kinoti-b05078394)

## License
“All rights reserved”. This demo system is the sole property of the developer. Any production,usage of part or parts of any intellectual assets associated with this demo will be considered as Copyright   
This project is released under no LICENSE at the moment.  
