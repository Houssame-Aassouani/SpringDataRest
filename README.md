# 🚗 Auto Manager

A full-stack car inventory management application built with Spring Boot (backend) and React (frontend). Auto Manager provides a complete CRUD interface for managing vehicles and their owners, with real-time statistics and interactive dashboards.

## 📋 Features

- **Dashboard**: Real-time statistics with interactive charts (bar charts, pie charts)
  - Total vehicles count
  - Total owners count
  - Average price
  - Average year
  - Vehicles by brand distribution
  - Vehicles by color distribution
  - Vehicles by year distribution
- **Inventory Management**: Complete CRUD operations for vehicles
  - Add, edit, delete vehicles
  - Search functionality across all fields
  - Owner assignment
- **Authentication**: JWT-based login/registration system
- **Theme Support**: Light/Dark mode with CSS variables
- **Responsive Design**: Mobile-friendly interface
- **Real-time Data**: Statistics fetched from database

## 🛠 Tech Stack

### Backend
- **Java 17** with Spring Boot 3.x
- **Spring Data JPA** for database operations
- **Spring Security** with JWT authentication
- **PostgreSQL** for local development
- **MySQL 8** for Docker/Kubernetes deployment
- **Maven** for dependency management
- **Lombok** for reducing boilerplate code

### Frontend
- **React 19** with Hooks
- **React Router** for navigation
- **React Bootstrap** for UI components
- **Axios** for HTTP requests
- **Recharts** for data visualization
- **Font Awesome** for icons
- **CSS Variables** for theming

### DevOps
- **Docker** for containerization
- **Docker Compose** for local development
- **Kubernetes** for production deployment
- **Minikube** for local Kubernetes testing

## 📁 Project Structure

```
SpringDataRest/
├── backend/                 # Spring Boot application
│   ├── src/main/java/org/cours/
│   │   ├── modele/         # JPA entities
│   │   ├── web/            # REST controllers
│   │   └── SecurityConfig.java
│   ├── pom.xml
│   └── Dockerfile
├── frontend/               # React application
│   ├── src/
│   │   ├── Components/     # React components
│   │   ├── App.js
│   │   └── index.css
│   ├── package.json
│   └── public/
├── k8s/                    # Kubernetes manifests
│   ├── app-deployment.yaml
│   └── db-deployment.yaml
├── docker-compose.yaml      # Docker Compose configuration
└── README.md
```

For detailed project structure, see [project_structure.md](./project_structure.md).

## 🚀 Getting Started

### Prerequisites

- **Java 17** or higher
- **Maven 3.6+**
- **Node.js 18+** and npm
- **MySQL 8** (or use Docker)
- **Docker** (optional, for containerized deployment)
- **Minikube** (optional, for Kubernetes deployment)

### Local Development Setup

#### 1. Clone the Repository

```bash
git clone <repository-url>
cd SpringDataRest
```

#### 2. Backend Setup

**Option A: Using MySQL directly**

1. Create MySQL database:
```sql
CREATE DATABASE miola;
```

2. Configure database connection in `backend/src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/miola
spring.datasource.username=root
spring.datasource.password=your_password
spring.jpa.hibernate.ddl-auto=update
```

3. Run the backend:
```bash
cd backend
mvn spring-boot:run
```

The backend will start on `http://localhost:8081`

**Option B: Using Docker Compose**

```bash
docker-compose up -d
```

This will start:
- MySQL on port 3307
- Spring Boot backend on port 8081

#### 3. Frontend Setup

1. Install dependencies:
```bash
cd frontend
npm install
```

2. Start the React development server:
```bash
npm start
```

The frontend will start on `http://localhost:3000`

#### 4. Access the Application

Open your browser and navigate to `http://localhost:3000`

## 🐳 Docker Deployment

### Build and Run with Docker Compose

The project includes a `docker-compose.yaml` file for easy deployment:

```bash
# Build and start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down

# Stop and remove volumes
docker-compose down -v
```

Services:
- **MySQL**: Port 3307
- **Backend**: Port 8081

### Build Individual Docker Images

**Backend:**
```bash
cd backend
docker build -t auto-manager-backend:latest .
docker run -p 8081:8081 auto-manager-backend:latest
```

**Frontend:**
```bash
cd frontend
npm run build
docker build -t auto-manager-frontend:latest .
docker run -p 3000:80 auto-manager-frontend:latest
```

## ☸️ Kubernetes Deployment with Minikube

### Prerequisites

- Minikube installed and running
- kubectl configured
- Docker daemon running

### 1. Start Minikube

```bash
minikube start
minikube status
```

### 2. Build Docker Images for Minikube

```bash
# Set Docker environment to use Minikube's Docker daemon
eval $(minikube docker-env)

# Build backend image
cd backend
docker build -t springboot-crud-k8s:latest .

# Build frontend image (if needed)
cd frontend
npm run build
docker build -t auto-manager-frontend:latest .
```

### 3. Deploy to Kubernetes

The project includes Kubernetes manifests in the `k8s/` directory:

```bash
# Deploy MySQL database
kubectl apply -f k8s/db-deployment.yaml

# Deploy Spring Boot application
kubectl apply -f k8s/app-deployment.yaml

# Check deployment status
kubectl get deployments
kubectl get pods
kubectl get services
```

### 4. Access the Application

```bash
# Get the NodePort for the backend service
kubectl get svc springboot-crud-svc

# Access via Minikube tunnel
minikube service springboot-crud-svc --url

# Or port-forward to local machine
kubectl port-forward svc/springboot-crud-svc 8081:8081
```

The application will be accessible at `http://localhost:8081`

### 5. Clean Up

```bash
# Delete deployments
kubectl delete -f k8s/app-deployment.yaml
kubectl delete -f k8s/db-deployment.yaml

# Delete persistent volumes
kubectl delete pvc mysql-pv-claim
```

## 🔧 Configuration

### Backend Configuration

The backend uses two different property files depending on the deployment environment:

#### Local Development (PostgreSQL)
Edit `backend/src/main/resources/application.properties`:

```properties
# Server Configuration
server.port=8081

# Database Configuration (PostgreSQL)
spring.datasource.url=jdbc:postgresql://localhost:5432/compagnie
spring.datasource.username=postgres
spring.datasource.password=admin
spring.datasource.driver-class-name=org.postgresql.Driver

# JPA Configuration
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=false
```

#### Docker/Kubernetes (MySQL)
The `application-docker.properties` file is used when `SPRING_PROFILES_ACTIVE=docker` is set:

```properties
# Server Configuration
server.port=8081

# Database Configuration (MySQL with environment variables)
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver
spring.datasource.url=jdbc:mysql://${DB_HOST}/${DB_NAME}?useSSL=false
spring.datasource.username=${DB_USERNAME}
spring.datasource.password=${DB_PASSWORD}

# JPA Configuration
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.database-platform=org.hibernate.dialect.MySQL5Dialect
```

Environment variables for MySQL (set in docker-compose.yaml or Kubernetes):
- `DB_HOST`: MySQL host (e.g., `mysql` for Docker, `localhost` for local)
- `DB_NAME`: Database name (e.g., `miola`)
- `DB_USERNAME`: Database username (e.g., `root`)
- `DB_PASSWORD`: Database password

### Frontend Configuration

Edit `frontend/src/api.js` to change the backend API URL:

```javascript
const API_BASE_URL = 'http://localhost:8081';
```

## 📊 API Endpoints

### Vehicles
- `GET /voitures` - Get all vehicles
- `GET /voitures/{id}` - Get vehicle by ID
- `POST /voitures` - Create new vehicle
- `PUT /voitures/{id}` - Update vehicle
- `DELETE /voitures/{id}` - Delete vehicle

### Owners
- `GET /proprietaires` - Get all owners
- `POST /proprietaires` - Create new owner

### Statistics
- `GET /statistics` - Get dashboard statistics

### Authentication
- `POST /auth/login` - User login
- `POST /auth/register` - User registration

## 🎨 Theme Support

The application supports light and dark themes. The theme is managed through CSS variables defined in `frontend/src/index.css`:

```css
.theme-light {
  --page-bg: #f4f7fb;
  --surface: #ffffff;
  --text: #1f2937;
  /* ... */
}

.theme-dark {
  --page-bg: #101624;
  --surface: #172033;
  --text: #f8fafc;
  /* ... */
}
```

Toggle the theme using the button in the navigation bar.

## 🧪 Testing

### Backend Tests

```bash
cd backend
mvn test
```

### Frontend Tests

```bash
cd frontend
npm test
```

## 📝 Database Schema

### Voiture (Cars)
- `id` (Long, auto-generated)
- `marque` (String) - Brand
- `modele` (String) - Model
- `couleur` (String) - Color
- `immatricule` (String) - License plate
- `annee` (int) - Year
- `prix` (int) - Price in MAD
- `proprietaire` (Proprietaire) - Owner

### Proprietaire (Owners)
- `id` (Long, auto-generated)
- `nom` (String) - Last name
- `prenom` (String) - First name
- `voitures` (List<Voiture>) - Cars owned

### UserAccount (Users)
- `id` (Long, auto-generated)
- `username` (String) - Username
- `password` (String) - Encrypted password
- `roles` (String) - User roles

## 🐛 Troubleshooting

### Backend won't start
- Check if MySQL is running on the configured port
- Verify database credentials in `application.properties`
- Check Maven dependencies: `mvn clean install`

### Frontend can't connect to backend
- Verify backend is running on port 8081
- Check CORS configuration in `SecurityConfig.java`
- Ensure API URL in `api.js` matches backend URL

### Minikube deployment issues
- Ensure Minikube Docker daemon is active: `eval $(minikube docker-env)`
- Check pod status: `kubectl get pods`
- View pod logs: `kubectl logs <pod-name>`
- Verify images are built locally: `docker images`

### Charts not displaying
- Verify backend `/statistics` endpoint is accessible
- Check browser console for JavaScript errors
- Ensure Recharts library is installed: `npm list recharts`

## 📄 License

This project is for educational purposes.

## 👥 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For issues and questions, please open an issue on the repository.
