# Hotel Management System

A comprehensive hotel management system built with Java Spring Boot backend and a modern gradient-themed frontend. Features complete CRUD operations, authentication, and all essential hotel management functionalities.

## 🌟 Features

### Backend Features
- **Java Spring Boot** with clean architecture
- **JWT-based authentication** (Username: `admin`, Password: `admin`)
- **RESTful APIs** for all operations
- **Spring Security** implementation
- **H2 in-memory database** with sample data
- **Complete CRUD operations** for rooms, guests, and reservations

### Frontend Features
- **Modern gradient UI** with changing color animations
- **Responsive design** that works on all devices
- **Single Page Application** with dynamic content loading
- **Real-time statistics** and dashboard
- **Interactive forms** with validation

### Hotel Management Features
- 🏨 **Room Management**: Add, edit, delete rooms with different types
- 👥 **Guest Management**: Complete guest information system
- 📅 **Reservation System**: Book rooms with check-in/check-out functionality
- 📊 **Dashboard Analytics**: Real-time statistics and recent activities
- 🔐 **Secure Authentication**: JWT-based login system
- 📱 **Responsive Design**: Works perfectly on desktop and mobile
- 🎨 **Beautiful Gradient Theme**: Animated color gradients throughout the UI

## 🚀 Getting Started

### Prerequisites
- Java 17 or higher
- Maven 3.6 or higher
- A modern web browser

### Installation & Running

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd hotel-management-system
   ```

2. **Run the application**:
   ```bash
   mvn spring-boot:run
   ```

3. **Access the application**:
   - Open your browser and go to: `http://localhost:8080`
   - Login with credentials: `admin` / `admin`

### Default Login Credentials
- **Username**: `admin`
- **Password**: `admin`

## 🏗️ Project Structure

```
hotel-management-system/
├── src/main/java/com/hotelmanagement/
│   ├── config/                    # Configuration classes
│   ├── controller/                # REST Controllers
│   ├── dto/                       # Data Transfer Objects
│   ├── model/                     # Entity classes
│   ├── repository/                # JPA Repositories
│   ├── security/                  # Security configuration
│   └── service/                   # Business logic services
├── src/main/resources/
│   ├── static/                    # Frontend assets
│   │   ├── css/style.css         # Modern gradient styles
│   │   ├── js/                   # JavaScript modules
│   │   ├── index.html            # Main dashboard
│   │   └── login.html            # Login page
│   └── application.properties     # App configuration
└── pom.xml                        # Maven dependencies
```

## 🎯 API Endpoints

### Authentication
- `POST /api/auth/signin` - User login

### Rooms
- `GET /api/rooms` - Get all rooms
- `POST /api/rooms` - Create new room
- `PUT /api/rooms/{id}` - Update room
- `DELETE /api/rooms/{id}` - Delete room
- `GET /api/rooms/stats` - Room statistics

### Guests
- `GET /api/guests` - Get all guests
- `POST /api/guests` - Create new guest
- `PUT /api/guests/{id}` - Update guest
- `DELETE /api/guests/{id}` - Delete guest

### Reservations
- `GET /api/reservations` - Get all reservations
- `POST /api/reservations` - Create new reservation
- `POST /api/reservations/{id}/checkin` - Check-in guest
- `POST /api/reservations/{id}/checkout` - Check-out guest
- `POST /api/reservations/{id}/cancel` - Cancel reservation

## 🎨 Frontend Features

### Gradient Theme
The frontend features a stunning gradient theme with:
- **Animated color transitions** that continuously shift
- **Glass-morphism effects** with backdrop blur
- **Smooth hover animations** and transitions
- **Responsive grid layouts** that adapt to screen size

### Pages Included
1. **Login Page** (`login.html`) - Secure authentication
2. **Dashboard** - Overview with statistics and recent activities
3. **Room Management** - Complete room CRUD operations
4. **Guest Management** - Guest information system
5. **Reservation Management** - Booking and reservation handling
6. **Reports** - Analytics and occupancy statistics

## 🛠️ Technologies Used

### Backend
- **Java 17**
- **Spring Boot 3.1.0**
- **Spring Security** (JWT Authentication)
- **Spring Data JPA**
- **H2 Database** (In-memory)
- **Maven** (Build tool)

### Frontend
- **HTML5** with semantic markup
- **CSS3** with advanced gradients and animations
- **JavaScript ES6+** with modern async/await
- **Responsive Design** with CSS Grid and Flexbox

## 📊 Sample Data

The system comes pre-loaded with:
- **8 sample rooms** of different types (Single, Double, Suite, Deluxe, Presidential)
- **5 sample guests** with complete information
- **Room pricing** from $89.99 to $499.99 per night

## 🔧 Configuration

### Database
- Uses H2 in-memory database (data resets on restart)
- Database console available at: `http://localhost:8080/h2-console`
- Connection URL: `jdbc:h2:mem:hoteldb`
- Username: `admin`, Password: `admin`

### JWT Configuration
- JWT secret and expiration configured in `application.properties`
- Token expires in 24 hours (86400000 ms)

## 🎯 Future Enhancements

Potential improvements for the system:
- Email notifications for reservations
- Payment integration
- Advanced reporting with charts
- Multi-language support
- Room availability calendar
- Mobile app integration
- Persistent database (PostgreSQL/MySQL)

## 📝 License

This project is created for demonstration purposes and includes all modern hotel management system features with a beautiful, responsive user interface.

## 🤝 Contributing

This is a complete demonstration project. Feel free to fork and enhance with additional features!

---

**Enjoy managing your hotel with style! 🏨✨**