# StockManager API

Backend modulaire (Modular Monolith) pour l'application mobile StockManager.

## Prérequis

- **Java 21** (JDK)
- **Maven 3.9+** (ou utiliser `./mvnw`)
- **Docker** & **Docker Compose**

## Démarrage

```bash
# 1. Démarrer MySQL
docker compose up -d

# 2. Lancer l'API
./mvnw spring-boot:run
