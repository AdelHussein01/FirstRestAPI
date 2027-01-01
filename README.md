# FirstRestAPI – Product Management System

<div align="center">

**A full-stack Product Management application built with Java and Spring Boot.**

[Live Application](https://AdelHussein01.github.io/FirstRestAPI/) · [Backend API](https://firstrestapi-dzdr.onrender.com) · [Swagger Documentation](https://firstrestapi-dzdr.onrender.com/swagger-ui/index.html) · [GitHub Repository](https://github.com/AdelHussein01/FirstRestAPI)

![Java 25](https://img.shields.io/badge/Java-25-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-4.2.1-6DB33F?style=for-the-badge&logo=springboot&logoColor=white)
![Maven](https://img.shields.io/badge/Maven-Build-C71A36?style=for-the-badge&logo=apachemaven&logoColor=white)
![H2 Database](https://img.shields.io/badge/Database-H2-4479A1?style=for-the-badge)
![Docker](https://img.shields.io/badge/Docker-Deployed-2496ED?style=for-the-badge&logo=docker&logoColor=white)

</div>

---

## Project Overview

FirstRestAPI is a Product Management application.

The project provides a RESTful API for managing products, together with a browser-based frontend that communicates with the backend through HTTP requests and JSON.

The backend is developed using Java 25 and Spring Boot. It follows a layered architecture, uses Spring Data JPA for database operations, and provides interactive API documentation through Swagger UI.

The frontend is built with HTML, CSS, and vanilla JavaScript. The application is deployed online, with the frontend hosted on GitHub Pages and the backend hosted on Render.

## Live Application

| Component | URL |
|---|---|
| Frontend | https://AdelHussein01.github.io/FirstRestAPI/ |
| Backend | https://firstrestapi-dzdr.onrender.com |
| Swagger UI | https://firstrestapi-dzdr.onrender.com/swagger-ui/index.html |
| OpenAPI JSON | https://firstrestapi-dzdr.onrender.com/v3/api-docs |
| GitHub Repository | https://github.com/AdelHussein01/FirstRestAPI |

## Application Screenshot

![FirstRestAPI – Product Management Interface](docs/images/project-screenshot.png)

## Features

- Create new products.
- Retrieve a product using its ID.
- Retrieve all available products.
- Update existing product information.
- Delete products.
- JSON-based request and response handling.
- Appropriate HTTP response status codes.
- Custom exception handling for products that cannot be found.
- Interactive API documentation with Swagger UI.
- H2 in-memory relational database.
- Responsive frontend interface.
- Frontend and backend deployed separately.
- Docker-based backend deployment.

## Technology Stack

| Technology | Purpose |
|---|---|
| Java 25 | Programming language |
| Spring Boot 4.2.1 | Backend application framework |
| Spring Web | REST controllers and HTTP handling |
| Spring Data JPA | Database access and persistence |
| Hibernate | ORM implementation |
| H2 Database | Relational in-memory database |
| SpringDoc OpenAPI | API documentation and Swagger UI |
| Maven | Dependency and build management |
| HTML5 | Frontend structure |
| CSS3 | Frontend styling and responsive layout |
| JavaScript | Frontend logic and API communication |
| Docker | Backend containerization |
| GitHub Pages | Frontend hosting |
| Render | Backend hosting |

## Project Architecture

The application is divided into two main parts:

**1. Frontend**

The frontend provides the user interface for managing products. It sends HTTP requests to the backend using JavaScript's Fetch API and displays the returned data.

**2. Backend**

The Spring Boot application processes requests, applies business logic, interacts with the database, and returns JSON responses.

### Request Flow

```text
              User
               |
               v
       GitHub Pages Frontend
        HTML / CSS / JavaScript
               |
          HTTP / JSON
               |
               v
        Render Backend
          Spring Boot
               |
               v
         ProductController
               |
               v
          ProductService
               |
               v
        ProductRepository
               |
               v
           H2 Database
```

## Backend Project Structure

```text
FirstRestAPI/
│
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── pl/edu/vistula/firstrestapi/
│   │   │       │
│   │   │       ├── FirstRestApiApplication.java
│   │   │       │
│   │   │       ├── product/
│   │   │       │   ├── api/
│   │   │       │   │   ├── request/
│   │   │       │   │   ├── response/
│   │   │       │   │   └── ProductController.java
│   │   │       │   │
│   │   │       │   ├── domain/
│   │   │       │   │   └── Product.java
│   │   │       │   │
│   │   │       │   ├── repository/
│   │   │       │   │   └── ProductRepository.java
│   │   │       │   │
│   │   │       │   ├── service/
│   │   │       │   │   └── ProductService.java
│   │   │       │   │
│   │   │       │   └── support/
│   │   │       │       ├── exception/
│   │   │       │       ├── ProductMapper.java
│   │   │       │       ├── ProductExceptionSupplier.java
│   │   │       │       └── ProductExceptionAdvisor.java
│   │   │       │
│   │   │       └── shared/
│   │   │           └── api/
│   │   │               └── response/
│   │   │                   └── ErrorMessageResponse.java
│   │   │
│   │   └── resources/
│   │       ├── application.properties
│   │       └── static/
│   │           ├── index.html
│   │           ├── css/
│   │           │   └── style.css
│   │           └── js/
│   │               └── app.js
│   │
│   └── test/
│
├── docs/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── app.js
│   └── images/
│       └── project-screenshot.png
│
├── .gitignore
├── Dockerfile
├── mvnw
├── mvnw.cmd
├── pom.xml
└── README.md
```

## Backend Architecture

The backend follows a layered architecture that separates responsibilities.

- **ProductController:** Receives HTTP requests and returns HTTP responses.
- **ProductService:** Handles application logic and coordinates operations.
- **ProductRepository:** Extends `JpaRepository` and provides database operations.
- **Product:** Represents a product entity stored in the database.
- **ProductMapper:** Converts between entities and request/response objects.
- **ProductExceptionSupplier:** Provides product-related exception suppliers.
- **ProductExceptionAdvisor:** Handles exceptions and returns appropriate HTTP responses.
- **ErrorMessageResponse:** Provides a consistent JSON structure for error messages.

## REST API Endpoints

Base URL:

```text
https://firstrestapi-dzdr.onrender.com
```

| HTTP Method | Endpoint | Description | Success Status |
|---|---|---|---|
| POST | `/products` | Create a product | 201 Created |
| GET | `/products/{id}` | Retrieve a product by ID | 200 OK |
| GET | `/products` | Retrieve all products | 200 OK |
| PUT | `/products/{id}` | Update an existing product | 200 OK |
| DELETE | `/products/{id}` | Delete a product | 204 No Content |

### Example Requests

**Create a product**

```http
POST /products
Content-Type: application/json
```

Request body:

```json
{
  "name": "Gaming Laptop"
}
```

Example response:

```json
{
  "id": 1,
  "name": "Gaming Laptop"
}
```

**Retrieve a product**

```http
GET /products/1
```

**Update a product**

```http
PUT /products/1
Content-Type: application/json
```

Request body:

```json
{
  "id": 1,
  "name": "Updated Gaming Laptop"
}
```

**Retrieve all products**

```http
GET /products
```

**Delete a product**

```http
DELETE /products/1
```

## Exception Handling

The application implements custom exception handling for products that do not exist.

When a requested product ID cannot be found, the backend returns:

**HTTP Status: 404 Not Found**

```json
{
  "message": "Product with 999 not found"
}
```

This provides a consistent error response instead of exposing an unhandled server exception.

## Swagger / OpenAPI Documentation

The project uses SpringDoc OpenAPI to generate interactive API documentation.

Swagger UI allows users and developers to explore endpoints, provide request data, execute API calls, and inspect responses directly in the browser.

Available documentation:

- [Swagger UI](https://firstrestapi-dzdr.onrender.com/swagger-ui/index.html)
- [OpenAPI JSON](https://firstrestapi-dzdr.onrender.com/v3/api-docs)

## Database

The application uses H2 Database with Spring Data JPA.

The `Product` class is mapped as a JPA entity, while `ProductRepository` extends `JpaRepository<Product, Long>` to provide standard database operations.

The current configuration uses an in-memory H2 database:

```properties
spring.datasource.url=jdbc:h2:mem:testdb
spring.h2.console.enabled=true
spring.h2.console.path=/console/
```

The H2 Console is available locally at:

```text
http://localhost:8080/console
```

**Important:** The current database is in-memory and does not provide permanent storage. Product records may be lost when the application restarts or the hosted service sleeps.

## Run the Project Locally

### Requirements

- JDK 25.
- IntelliJ IDEA or another Java IDE.
- Git.
- Internet connection for Maven dependency downloads.

### 1. Clone the repository

```bash
git clone https://github.com/AdelHussein01/FirstRestAPI.git
```

Navigate to the project directory:

```bash
cd FirstRestAPI
```

### 2. Open the project

Open the project in IntelliJ IDEA and allow Maven to load the dependencies from `pom.xml`.

Make sure the project SDK and Maven runner use JDK 25.

### 3. Build the project

On Windows PowerShell:

```powershell
.\mvnw.cmd clean compile
```

### 4. Run the tests

```powershell
.\mvnw.cmd clean test
```

### 5. Start the application

```powershell
.\mvnw.cmd spring-boot:run
```

The backend will be available at:

```text
http://localhost:8080
```

The frontend served by Spring Boot will be available at:

```text
http://localhost:8080/
```

Swagger UI will be available at:

```text
http://localhost:8080/swagger-ui/index.html
```

## Deployment

The application is deployed using two separate hosting services.

### Frontend – GitHub Pages

The static frontend files are published from the `docs/` directory on the `main` branch.

Live URL:

https://AdelHussein01.github.io/FirstRestAPI/

### Backend – Render

The Spring Boot backend is deployed as a Docker-based web service.

Live URL:

https://firstrestapi-dzdr.onrender.com

The backend uses the port provided by Render through the `PORT` environment variable.

The frontend communicates with the deployed backend through the configured API base URL:

```javascript
const API_URL = "https://firstrestapi-dzdr.onrender.com/products";
```

Cross-origin requests from the GitHub Pages frontend are permitted through the backend's CORS configuration.

### Free Hosting Notes

The backend currently runs on Render's free service. Free services may sleep after periods of inactivity, so the first request after inactivity can take some time to complete.

The H2 in-memory database is temporary. Data should not be considered persistent across application restarts or service interruptions.

## Testing

The backend was tested using Postman and Swagger UI.

The deployed frontend was also tested against the live backend.

Verified operations include:

- Creating products.
- Retrieving individual products.
- Retrieving all products.
- Updating products.
- Deleting products.
- Handling requests for nonexistent product IDs.

The Maven test suite completed successfully with:

```text
Tests run: 1
Failures: 0
Errors: 0
Skipped: 0

BUILD SUCCESS
```

---