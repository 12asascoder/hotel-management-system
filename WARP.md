# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

This is a comprehensive hotel management system built with **Java 17** and **Spring Boot 3.1.0**. It features a layered architecture with JWT authentication, RESTful APIs, and a modern gradient-themed frontend using vanilla JavaScript. The system manages rooms, guests, and reservations with full CRUD operations.

## Common Development Commands

### Running the Application
```bash
# Start the Spring Boot application (serves both backend API and frontend)
mvn spring-boot:run

# Alternative: compile and run
mvn compile exec:java -Dexec.mainClass="com.hotelmanagement.HotelManagementSystemApplication"

# Clean and run
mvn clean spring-boot:run
```

### Development & Testing
```bash
# Run tests (when available)
mvn test

# Clean build
mvn clean compile

# Package the application
mvn clean package

# Skip tests during build
mvn clean package -DskipTests
```

### Database Access
- H2 Console: `http://localhost:8080/h2-console`
- JDBC URL: `jdbc:h2:mem:hoteldb`
- Username: `admin`, Password: `admin`

### Application Access
- Frontend: `http://localhost:8080`
- Login: `admin` / `admin`
- API Base: `http://localhost:8080/api`

## Architecture Overview

### Backend Architecture
The system follows a **layered Spring Boot architecture**:

- **Controller Layer** (`/controller`): REST endpoints with `@CrossOrigin` support
  - `AuthController`: JWT authentication (`/api/auth/signin`)
  - `RoomController`: Room management (`/api/rooms/*`)
  - `GuestController`: Guest management (`/api/guests/*`)
  - `ReservationController`: Reservation system (`/api/reservations/*`)

- **Service Layer** (`/service`): Business logic with transactional methods
  - Contains core business rules and validation logic
  - Handles complex operations like room availability checking

- **Repository Layer** (`/repository`): JPA repositories extending Spring Data interfaces
  - Custom queries for date-range availability checking
  - Status and type-based filtering methods

- **Model Layer** (`/model`): JPA entities with enums
  - `Room`: RoomType (SINGLE, DOUBLE, SUITE, DELUXE, PRESIDENTIAL) and RoomStatus (AVAILABLE, OCCUPIED, MAINTENANCE, OUT_OF_ORDER)
  - `Guest`: Customer information with validation
  - `Reservation`: Booking system with check-in/check-out dates

### Security Architecture
- **JWT-based authentication** with custom `JwtUtils` class
- **Spring Security** configuration in `WebSecurityConfig`
- **AuthTokenFilter**: Request-level JWT validation
- **BCrypt password encoding** for admin authentication
- **CORS enabled** for frontend-backend communication

### Frontend Architecture
- **Single Page Application** with vanilla JavaScript modules
- **Modular JavaScript**: Separate files for auth, rooms, guests, reservations, dashboard
- **JWT token management** with localStorage
- **Dynamic content loading** without page refreshes
- **Gradient theme** with CSS animations and glass-morphism effects

### Data Flow
1. **Authentication**: Frontend → `AuthController` → JWT token generation
2. **API Calls**: Frontend (with JWT) → Controller → Service → Repository → H2 Database
3. **Real-time Updates**: Service layer triggers status changes, frontend polls for updates

## Key Development Patterns

### Entity Relationships
- **Room-Reservation**: One room can have multiple reservations over time
- **Guest-Reservation**: One guest can have multiple reservations
- **Date-based availability**: Rooms are available if no active reservation exists for the date range

### Error Handling
- Controllers return `ResponseEntity<?>` with appropriate HTTP status codes
- Service layer throws exceptions caught by controllers
- Frontend displays user-friendly error messages

### Data Initialization
- `DataInitializer` component loads sample data on startup
- 8 sample rooms with different types and pricing
- 5 sample guests for testing

### Security Configuration
- Public endpoints: `/api/auth/**`, static resources, H2 console
- Protected endpoints: All other `/api/*` routes require JWT
- Session management: STATELESS with JWT tokens

## Frontend Development Notes

### JavaScript Modules Structure
- `app.js`: Main application initialization and routing
- `auth.js`: Authentication handling and JWT management  
- `dashboard.js`: Statistics and overview functionality
- `rooms.js`: Room management CRUD operations
- `guests.js`: Guest management functionality
- `reservations.js`: Reservation system with date validation

### API Integration Pattern
All frontend modules follow this pattern:
```javascript
// JWT token included in headers
headers: {
    'Authorization': 'Bearer ' + token,
    'Content-Type': 'application/json'
}
```

### CSS Architecture  
- Single `style.css` with CSS custom properties for gradients
- Responsive design using CSS Grid and Flexbox
- Glass-morphism effects with `backdrop-filter: blur()`
- Animated gradient backgrounds with keyframe animations

## Database Schema Notes

### Room Management
- Unique room numbers enforced at database level
- Price stored as `BigDecimal` for financial accuracy
- Status enum controls room availability

### Reservation System
- Date-based availability checking via custom repository queries
- Check-in/check-out status tracking
- Cancellation support with status updates

## Testing & Development

### H2 Database Benefits
- In-memory database resets on each restart
- Perfect for development and testing
- H2 console available for direct database inspection
- Sample data automatically loaded on startup

### Development Workflow
1. Make code changes
2. Run `mvn spring-boot:run` (auto-restart enabled)
3. Test via frontend at `http://localhost:8080`
4. Check database via H2 console if needed
5. API testing can be done via browser DevTools or curl

### Common Debugging
- Enable SQL logging: Already configured in `application.properties`
- JWT token issues: Check browser DevTools → Application → Local Storage
- CORS issues: Verify `WebSecurityConfig.corsConfigurationSource()`
- Database issues: Use H2 console to inspect data state