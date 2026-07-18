Setup notes

1. Backend (Java/Spring Boot)
   - Requires JDK 17+ and Maven
   - To run: cd backend && mvn spring-boot:run

2. Frontend (React)
   - Requires Node 16+ and npm
   - To run: cd frontend && npm install && npm start

The frontend is proxied to the backend at /api/* via package.json proxy setting.
