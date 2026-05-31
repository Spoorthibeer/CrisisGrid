# CrisisGrid - Emergency Response Dashboard

CrisisGrid is a Spring Boot application designed to manage and track emergency SOS requests. It provides a RESTful API for creating, viewing, updating, and resolving emergency situations, enabling rapid response coordination.

## Features

- **Submit SOS Requests**: Create new emergency requests with details like name, location, urgency level, and required resources.
- **Track Active Requests**: View a list of all currently active SOS requests.
- **Dispatch Teams**: Update the status of an emergency request to "Dispatched (En Route)" to coordinate rescue efforts.
- **Resolve Requests**: Mark requests as rescued and remove them from the active list.

## Technologies Used

- Java 17
- Spring Boot 3.2.5
- Spring Web (REST API)
- Maven

## API Endpoints

The application exposes the following endpoints under `/api/sos`:

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/sos` | Fetch all active SOS requests. |
| `POST` | `/api/sos` | Create a new SOS request. Requires a JSON payload with `name`, `location`, `urgencyLevel`, and `resourceNeeded`. |
| `PUT` | `/api/sos/{id}/dispatch` | Dispatch a team for a specific SOS request. Updates status to "Dispatched (En Route)". |
| `DELETE` | `/api/sos/{id}` | Mark a request as rescued (deletes the record). |

## Getting Started

### Prerequisites

- Java Development Kit (JDK) 17
- Maven

### Running the Application

1. Clone or download the repository.
2. Navigate to the project directory:
   ```bash
   cd SpringBoot-Hackathon
   ```
3. Run the application using the Maven wrapper:
   ```bash
   ./mvnw spring-boot:run
   ```
   *(On Windows, use `mvnw.cmd spring-boot:run`)*

The application will start, typically on port `8080`. You can then interact with the API using tools like cURL, Postman, or your browser.
