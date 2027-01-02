CloudPulse – Cloud Application Health & Incident Intelligence Platform

Project Description

CloudPulse is a MERN stack application designed to monitor the health of web services and track application incidents.

It allows users to register and manage services, perform manual health checks, monitor response times, view health-check history, and manage incidents through different stages.

The main objective is to provide a simple dashboard for understanding service availability and identifying application failures.

Features and Functionality

- Service Management: Add, view, edit, and delete monitored services.
- Manual Health Checks: Send HTTP requests to check whether a service is healthy or unhealthy.
- Service Status Tracking: Display Healthy, Unhealthy, and Unknown service statuses.
- Incident Management: Automatically create incidents when health checks fail and resolve active incidents when services recover.
- Incident Lifecycle: Acknowledge and resolve incidents.
- Monitoring History: View previous health-check results.
- Response Time Chart: Visualize service response times.
- Dashboard Statistics: Display total services, healthy services, unhealthy services, and active incidents.
- Input Validation: Validate service details and reject invalid service IDs.
- Responsive Interface: Dashboard layout adapts to different screen sizes.

Technologies Used

Frontend

- React.js
- JavaScript
- HTML5
- CSS3
- Axios
- Recharts
- Lucide React

Backend

- Node.js
- Express.js
- JavaScript

Database

- MongoDB Atlas
- Mongoose

Development Tools

- Visual Studio Code
- Code0
- Git
- GitHub
- Postman / cURL

Application Architecture

CloudPulse follows a three-layer MERN architecture.

                 USER
                   |
                   v
          REACT FRONTEND
          (Client - Vite)
                   |
             Axios Requests
                   |
                   v
          NODE.JS + EXPRESS
               BACKEND
                   |
          REST API Routes
                   |
              Controllers
                   |
                Models
                   |
                   v
             MONGODB ATLAS
                   |
       Services / HealthChecks
             / Incidents

Main Project Structure

CloudPulse/
│
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── package.json
│   └── index.html
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── .gitignore
└── README.md

Installation and Setup

Prerequisites

- Node.js and npm
- MongoDB Atlas account or MongoDB connection
- Visual Studio Code
- Git

1. Clone the Repository

git clone https://github.com/NallaballeAnuha/CloudPulse
cd CloudPulse

2. Install Backend Dependencies

cd server
npm install

3. Configure Environment Variables

Create a ".env" file inside the "server" folder.

Add your MongoDB connection string and required server configuration using the environment variable names expected by the backend configuration.

Example:

PORT=5000
MONGO_URI=your_mongodb_connection_string

Keep your actual ".env" file private. Never upload database credentials to GitHub.

4. Start the Backend

From the server folder:

npm run dev

Backend URL:

"http://localhost:5000"

5. Install Frontend Dependencies

Open another terminal:

cd client
npm install

6. Start the Frontend

npm run dev

Frontend URL:

"http://localhost:5173"

Open the frontend URL in your browser to access CloudPulse.

Testing and Validation

The following workflows were tested during development:

- Creating and managing monitored services.
- Performing successful health checks.
- Detecting unhealthy services.
- Creating, acknowledging, and resolving incidents.
- Testing service recovery.
- Viewing health-check history and response-time charts.
- Deleting services and their related records.
- Testing invalid service input.
- Testing invalid MongoDB service IDs.
- Refreshing the dashboard and verifying persisted data.
- Checking dashboard appearance and responsive layout.

AI Development Experience – Code0

Code0 was used as an AI development assistant through the Visual Studio Code extension.

It helped with understanding the existing project, reviewing backend and database implementation, identifying possible bugs, and analysing frontend workflows.

The following five activities were performed:

Activity 1 – Project Structure Understanding

Task: Reviewed the overall CloudPulse project structure.

How Code0 helped: Explained the purpose of the frontend, backend, controllers, routes, models, and configuration files.

Independent verification: Inspected the actual folders and files in Visual Studio Code and checked how the frontend and backend were organised.

Outcome: Gained a clearer understanding of the application structure and the responsibilities of its main modules.

Activity 2 – Backend API Review

Task: Reviewed backend API routes and controller operations.

How Code0 helped: Analysed service management, health-check, and incident API endpoints. Identified possible validation gaps and API improvements.

Independent verification: Checked the existing API routes and controllers and tested important API operations.

Outcome: Improved understanding of REST API workflows, request handling, and backend validation.

Activity 3 – MongoDB Integration Review

Task: Analysed MongoDB models and database relationships.

How Code0 helped: Explained the relationships between Service, HealthCheck, and Incident collections and identified possible database reliability issues.

Independent verification: Inspected the Mongoose models and tested service creation, health-check storage, incident updates, and service deletion.

Outcome: Better understanding of database integration, document relationships, and data management.

Activity 4 – Error Handling and Reliability Review

Task: Reviewed backend exception handling and frontend API error handling.

How Code0 helped: Identified potential issues involving API failures, missing records, stale dashboard data, and repeated requests.

Independent verification: Tested invalid service input, invalid service IDs, and important application workflows.

Outcome: Identified areas for improving error visibility, validation, and application reliability.

Activity 5 – Frontend Component and Workflow Review

Task: Reviewed React component structure, state management, and user workflows.

How Code0 helped: Analysed service operations, incident management, history rendering, charts, form validation, and responsive layout.

Independent verification: Manually tested the dashboard, service workflows, incident lifecycle, history, and responsive appearance.

Outcome: Improved understanding of frontend state management and identified potential UI and usability improvements.

Note: Code0 was used for inspection and analysis during these five documented activities. No files were modified or deleted by Code0 during these reviews. Implementation and testing were independently handled in the project.

### Project Demo Video

[Watch CloudPulse Demo](https://1drv.ms/v/c/0EDBA0A7E12A018A/IQCo9YMDWjEAQ77lBVlaMOaTAcyHTSl-y7iGH5CfZCslxWw?e=iIYJ4r)
**Video quality:** 1028p.For better clarity, open the video in OneDrive and select 1028p or the highest available playback quality. You can also watch in full screen.


## Screenshots and Demonstration

### 1. Dashboard Overview
![Dashboard](screenshots/dashboard.png)

### 2. Monitored Services
![Services](screenshots/services.png)

### 3. Recent Incidents
![Incidents](screenshots/incidents.png)

### 4. Monitoring History and Response-Time Chart
![History](screenshots/history.png)


Known Limitations

- Health checks are triggered manually; scheduled monitoring is not implemented.
- Authentication and authorization are not implemented.
- The application is currently configured for local development.
- Advanced monitoring, alert notifications, and production deployment are not implemented.

Future Enhancements

- Automated scheduled health checks.
- User authentication and role-based access.
- Email notifications for service failures.
- Advanced analytics and monitoring reports.
- Improved security and deployment configuration.

Author

Nallaballe Anuha

GitHub: https://github.com/NallaballeAnuha

LinkedIn: https://linkedin.com/in/anuha-nallaballe-24b753326

---

Project: CloudPulse – Cloud Application Health & Incident Intelligence Platform

Developed as part of: Frigga Cloud Labs Software Developer Intern Assessment