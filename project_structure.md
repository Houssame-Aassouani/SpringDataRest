# 🚗 Auto Manager — Full Project Structure

## Overview
Auto Manager is a full-stack car inventory management application built with Spring Boot (backend) and React (frontend). It provides a complete CRUD interface for managing vehicles and their owners, with real-time statistics and interactive dashboards.

---

## Backend (Spring Boot) — `backend/`

```
backend/
├── pom.xml                          # Maven dependencies
├── Dockerfile                       # Docker image configuration
├── src/main/java/org/cours/
│   ├── SpringDataRestApplication.java   # Main class + CommandLineRunner (seed data)
│   ├── SecurityConfig.java              # Spring Security config (JWT authentication)
│   ├── modele/
│   │   ├── Voiture.java                 # Entity: marque, modele, couleur, immatricule, annee, prix, proprietaire
│   │   ├── Proprietaire.java            # Entity: nom, prenom (OneToMany → Voiture)
│   │   ├── UserAccount.java             # Entity: username, password, roles
│   │   ├── VoitureRepo.java             # CrudRepository + custom queries for statistics
│   │   ├── ProprietaireRepo.java        # CrudRepository
│   │   └── UserAccountRepo.java         # CrudRepository
│   └── web/
│       ├── VoitureController.java       # @RestController + @CrossOrigin (CRUD operations)
│       ├── ProprietaireController.java  # @RestController for owner management
│       ├── AuthController.java          # JWT authentication endpoints
│       ├── StatisticsController.java    # Dashboard statistics endpoint
│       ├── VoitureRequest.java          # DTO for car creation/update
│       ├── AuthRequest.java             # DTO for authentication
│       └── AuthResponse.java            # DTO for authentication response
├── src/main/resources/
│   ├── application.properties           # PostgreSQL config (local development)
│   └── application-docker.properties   # MySQL config (Docker/Kubernetes)
└── src/test/java/org/cours/
    ├── SpringDataRestApplicationTests.java  # Context load test
    └── VoitureRepoTest.java                 # @DataJpaTest CRUD tests
```

### Key Endpoints
| Method | URL | Description |
|--------|-----|-------------|
| GET | `/voitures` | Get all cars (JSON array) |
| GET | `/voitures/{id}` | Get car by ID |
| POST | `/voitures` | Create new car |
| PUT | `/voitures/{id}` | Update car |
| DELETE | `/voitures/{id}` | Delete car |
| GET | `/proprietaires` | Get all owners |
| POST | `/proprietaires` | Create owner |
| GET | `/statistics` | Get dashboard statistics (counts, averages, distributions) |
| POST | `/auth/login` | User login (JWT) |
| POST | `/auth/register` | User registration |

---

## Frontend (React) — `frontend/`

```
frontend/
├── public/
│   └── index.html            # HTML template
├── src/
│   ├── index.js              # Entry point
│   ├── index.css             # Global styles with theme variables (light/dark mode)
│   ├── App.js                # Router + theme management
│   ├── App.css               # App-specific styles
│   ├── api.js                # Axios configuration
│   └── Components/
│       ├── NavigationBar.js   # Navbar with theme toggle
│       ├── Bienvenue.js       # Dashboard with statistics and charts
│       ├── Voiture.js         # Add/Edit form
│       ├── VoitureListe.js    # Car inventory table with search
│       ├── AuthPage.js        # Login/Registration page
│       └── myToast.js         # Toast notifications
```

### Routes
| Path | Component | Description |
|------|-----------|-------------|
| `/` | Bienvenue | Dashboard with statistics and interactive charts |
| `/add` | Voiture | Add new car form |
| `/edit/:id` | Voiture | Edit car form |
| `/list` | VoitureListe | Car inventory with search, edit, delete |
| `/auth` | AuthPage | Login/Registration |

### Features
- **Dashboard**: Real-time statistics with interactive charts (bar charts, pie charts)
- **Theme Support**: Light/Dark mode with CSS variables
- **Search**: Real-time search across car inventory
- **Authentication**: JWT-based login/registration
- **Responsive Design**: Mobile-friendly interface

---

## Deployment

### Docker Compose — `docker-compose.yaml`
- MySQL 8 database (port 3307)
- Spring Boot backend (port 8081)
- Persistent MySQL volume
- Custom network for service communication

### Kubernetes — `k8s/`
- `app-deployment.yaml`: Spring Boot deployment (3 replicas) + NodePort service (port 8081)
- `db-deployment.yaml`: MySQL 5.7 deployment + PersistentVolumeClaim + Service

---

## Database Schema

### Voiture (Cars)
- `id` (Long, auto-generated)
- `marque` (String) - Brand (Toyota, Ford, Honda, etc.)
- `modele` (String) - Model (Corolla, Fiesta, CRV, etc.)
- `couleur` (String) - Color (Rouge, Bleu, Grise, Noire, etc.)
- `immatricule` (String) - License plate number
- `annee` (int) - Manufacturing year
- `prix` (int) - Price in MAD
- `proprietaire` (Proprietaire) - Owner (ManyToOne relationship)

### Proprietaire (Owners)
- `id` (Long, auto-generated)
- `nom` (String) - Last name
- `prenom` (String) - First name
- `voitures` (List<Voiture>) - Cars owned (OneToMany relationship)

### UserAccount (Users)
- `id` (Long, auto-generated)
- `username` (String) - Unique username
- `password` (String) - Encrypted password
- `roles` (String) - User roles (USER, ADMIN)
