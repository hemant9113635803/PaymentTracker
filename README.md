PaymentTracker

Monorepo containing frontend (React) and backend (Spring Boot).

How to run the application

Prerequisites:
  - JDK 17+ and Maven (for backend)
  - Node 16+ and npm (for frontend)

Run backend (development):
  cd backend
  mvn spring-boot:run
  # backend runs on http://localhost:8080

Build backend (production artifact):
  cd backend
  mvn -DskipTests package
  java -jar target/paymenttracker-backend-0.0.1-SNAPSHOT.jar

Run frontend (development):
  cd frontend
  npm install
  npm start
  # frontend dev server runs on http://localhost:3000 and proxies /api to the backend

Build frontend (production):
  cd frontend
  npm run build
  # Serve the files from build/ with any static server or integrate with backend

Run both locally (development):
  - Start backend in one terminal (see Run backend)
  - Start frontend in another terminal (see Run frontend)

Verify:
  - Frontend: http://localhost:3000
  - API: GET http://localhost:8080/api/hello

Stopping servers: use Ctrl+C in the terminal where each server is running.

Existing quick commands (legacy):
  - Backend: cd backend && mvn spring-boot:run
  - Frontend: cd frontend && npm install && npm start

Backend: http://localhost:8080
Frontend: http://localhost:3000
