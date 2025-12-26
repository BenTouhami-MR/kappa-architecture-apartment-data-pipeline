# 🏢 Big Data Real-Time Apartment Analytics with Kappa Architecture

## 📋 Project Overview

This project implements a **real-time data pipeline** using **Kappa Architecture** for analyzing and visualizing apartment listings. It collects, processes, and stores apartment data using Big Data technologies, then exposes insights through a modern web application for real-time statistics and visualization.

### Main Use Cases:
- **Real Estate Market Analysis**: Track price evolution, surface areas, and availability by city
- **Decision Support**: Compare average prices between different cities and apartment statuses
- **Real-Time Monitoring**: Visualize new listings as they arrive
- **Business Intelligence**: Analyze real estate market trends with interactive visualizations

---

## 🏗️ Project Architecture

![Architecture Diagram](./images/architecture-diagram.png)
> *Architecture diagram location*

### Main Components

#### 1. **Data Pipeline** (`data-pipeline/`)
- **Apache Kafka**: Real-time data streaming
- **Apache Spark**: Distributed data processing
- **Hadoop HDFS**: Distributed storage for apartment descriptions (data lake)
- **ClickHouse**: Analytical columnar database (OLAP/OLTP)
- **Zookeeper**: Distributed services coordination

#### 2. **Visualization Application** (`real-time-vis-web-app/`)
- **Backend (FastAPI)**: REST API to expose data
- **Frontend (React + TypeScript + Vite)**: Interactive user interface
- **Recharts**: Data visualization library
- **TailwindCSS**: Modern CSS framework

---

## 🔍 Why These Technologies?

### Why ClickHouse?

ClickHouse is chosen for its exceptional performance in both **OLAP (Online Analytical Processing)** and **OLTP (Online Transaction Processing)** operations, which are essential for this project:

- **Fast Writing**: Handles high-velocity data ingestion from Kafka streams with minimal latency
- **Fast Processing**: Executes complex aggregations and analytical queries in milliseconds
- **Columnar Storage**: Optimized for analytical queries with better compression and faster scans
- **Real-Time Aggregation**: Materialized views automatically update aggregations as new data arrives
- **Efficient for Analytics**: Perfect for dashboards requiring frequent data retrieval and aggregation

### Why HDFS (Hadoop Distributed File System)?

HDFS serves as our **data lake** for storing apartment descriptions in Parquet format:

- **Data Lake Architecture**: Centralized repository for structured and semi-structured data
- **Scalable Storage**: Handles large volumes of text data (apartment descriptions) efficiently
- **Parquet Format**: Columnar storage format optimized for analytics and compression
- **Text Data Management**: Ideal for storing variable-length description fields separately from structured data
- **Distributed Storage**: Fault-tolerant and highly available storage across the cluster
- **Cost-Effective**: Stores raw data at scale for future processing and analysis

---

## 🗄️ Data Model

### Main Table: `apartments`

Receives real-time data from Kafka:

```sql
CREATE TABLE apartments (
    id String,
    surface double,
    rooms_number UInt8,
    pieces_number UInt8,
    bathrooms_number UInt8,
    apartment_status LowCardinality(String),
    age_range LowCardinality(String),
    city LowCardinality(String),
    price double,
    received_date Date,
    general_feature LowCardinality(String)
)
ENGINE = MergeTree()
PARTITION BY toYYYYMM(received_date)
ORDER BY (id, general_feature, city, apartment_status)
```

### Materialized Views

#### 📊 Why Materialized Views Instead of Regular Tables?

**Materialized Views** in ClickHouse offer significant advantages for our use case:

1. **Performance**: Aggregations are pre-calculated and automatically updated
2. **Storage Efficiency**: Only aggregated data is stored, no duplicates
3. **Automatic Updates**: They update in real-time as new data arrives
4. **Query Optimization**: Analytical queries are 10-100x faster

#### 1️⃣ `apartments_mtView`
**Purpose**: Eliminate duplicates and optimize global analysis queries

```sql
CREATE MATERIALIZED VIEW apartments_mtView
ENGINE = MergeTree()
PARTITION BY toYYYYMM(received_date)
ORDER BY (id, city, apartment_status)
AS
SELECT DISTINCT
    id, surface, rooms_number, pieces_number,
    bathrooms_number, apartment_status, age_range,
    city, price, received_date
FROM apartments
GROUP BY [tous les champs]
```

**Advantages**:
- ✅ Automatic data deduplication
- ✅ Optimized indexing for queries by city and status
- ✅ Monthly partitioning for fast temporal queries

#### 2️⃣ `features_city_count`
**Purpose**: Analyze feature distribution by city

```sql
CREATE MATERIALIZED VIEW features_city_count 
ENGINE = SummingMergeTree()
ORDER BY (city, general_feature)
AS 
SELECT
    city,
    general_feature,
    count() AS count
FROM apartments
GROUP BY city, general_feature
```

**Advantages**:
- ✅ Uses `SummingMergeTree` to automatically aggregate counters
- ✅ Pre-calculates statistics by city and feature
- ✅ Ideal for feature distribution charts

---

## 📊 Available Visualizations

### 1. **Global Statistics** (StatCards)
- **Total Apartments**: Total number of listings in the database
- **Surface Range**: Minimum and maximum surface area (in m²)
- **Price Range**: Minimum and maximum price (in MAD - Moroccan Dirham)

### 2. **Bar Chart: Apartments by City**
- **X-Axis**: Cities
- **Y-Axis**: Number of apartments
- **Source**: `nbre_apartments_per_city` query

### 3. **Bar Chart: Average Price by City**
- **X-Axis**: Cities
- **Y-Axis**: Average price (MAD)
- **Source**: `avg_price_per_city` query

### 4. **Pie Chart: Distribution by Status**
- **Categories**: New, Old, Renovated, etc.
- **Values**: Number of apartments per status
- **Source**: `nbre_apartments_per_status` query

### 📈 Backend API Endpoints

| Endpoint | Description | ClickHouse View |
|----------|-------------|----------------|
| `/api/data/total_apartments` | Total number of apartments | `apartments_mtView` |
| `/api/data/max_price` | Maximum price | `apartments_mtView` |
| `/api/data/min_price` | Minimum price | `apartments_mtView` |
| `/api/data/average_price` | Average price | `apartments_mtView` |
| `/api/data/max_surface` | Maximum surface | `apartments_mtView` |
| `/api/data/min_surface` | Minimum surface | `apartments_mtView` |
| `/api/data/average_surface` | Average surface | `apartments_mtView` |
| `/api/data/nbre_apartments_per_city` | Count by city | Dynamic aggregation |
| `/api/data/avg_price_per_city` | Average price by city | Dynamic aggregation |
| `/api/data/nbre_apartments_per_status` | Count by status | Dynamic aggregation |

---

## 🚀 Getting Started Guide

### Prerequisites

- **Docker** and **Docker Compose** installed

---

### 📦 Step 1: Start the Data Pipeline

The pipeline includes Kafka, Zookeeper, ClickHouse, Hadoop, and Spark.

```bash
# Navigate to the pipeline directory
cd data-pipeline

# Create .env file from example
cp .env.example .env

# Edit .env and replace the Cohere API key with your key
# COHERE_API_KEY=your_actual_api_key_here

# Start all services
docker compose up -d

# Verify services are running
docker compose ps
```

**Started Services**:
- ✅ **ClickHouse**: Port `8123` (HTTP) and `9000` (Native)
- ✅ **Kafka Broker**: Port `9092`
- ✅ **Zookeeper**: Port `2181`
- ✅ **Hadoop/Spark Cluster**: Ports `9870` (HDFS) and `8080` (Spark UI)

---

### 🔄 Step 2: Run Producer and Streaming Consumer

Execute scripts in the Spark/Hadoop container:

```bash
# Access the cluster-master container
docker exec -it cluster-master bash

# Launch the producer (sends data to Kafka)
cd /app
python3 producer.py

# In another terminal, launch the streaming consumer (reads Kafka and writes to ClickHouse)
docker exec -it cluster-master bash
cd /app
python3 streaming.py
```

---

### 🌐 Step 3: Start the Visualization Application

The web application contains a FastAPI backend and a React frontend.

```bash
# Navigate to the application directory
cd real-time-vis-web-app

# Start with Docker Compose
docker compose up -d --build

# Verify services
docker compose ps
```

**Started Services**:
- ✅ **Backend (FastAPI)**: `http://localhost:8000`
- ✅ **Frontend (React)**: `http://localhost:3000`

---

### 🖥️ Access the Application

1. **Open browser**: [http://localhost:3000](http://localhost:3000)
2. **Homepage**: Dashboard overview
3. **Dashboard**: Click "View Dashboard" to see all visualizations

---

## 📁 Project Structure

```
apartment-data-pipeline-project
├── README.md
├── data-pipeline
│   ├── Docker-init-scripts
│   │   └── clickhouse
│   │       └── schema.sql
│   ├── src
│   │   ├── apis
│   │   │   ├── __init__.py
│   │   │   └── api.py
│   │   ├── helpers
│   │   │   ├── __init__.py
│   │   │   └── config.py
│   │   ├── kafka_manager
│   │   │   ├── __init__.py
│   │   │   ├── kafkaConsumer.py
│   │   │   └── kafkaProducer.py
│   │   ├── source
│   │   │   └── data.csv
│   │   ├── stream_layer
│   │   │   ├── __init__.py
│   │   │   ├── insert_stream_data.py
│   │   │   └── spark_comsumer.py
│   │   ├── __init__.py
│   │   ├── producer.py
│   │   ├── requirements.txt
│   │   └── streaming.py
│   ├── Dockerfile
│   └── docker-compose.yml
├── images
└── real-time-vis-web-app
    ├── backend
    │   ├── controllers
    │   │   ├── __init__.py
    │   │   ├── BaseController.py
    │   │   └── DataController.py
    │   ├── helpers
    │   │   ├── __init__.py
    │   │   └── config.py
    │   ├── models
    │   │   └── __init__.py
    │   ├── routes
    │   │   ├── __init__.py
    │   │   └── base.py
    │   ├── Dockerfile
    │   ├── main.py
    │   ├── requirements.txt
    │   └── test.py
    ├── frontend
    │   ├── src
    │   │   ├── Hooks
    │   │   ├── components
    │   │   ├── App.tsx
    │   │   ├── index.css
    │   │   ├── main.tsx
    │   │   ├── types.ts
    │   │   └── vite-env.d.ts
    │   ├── Dockerfile
    │   ├── eslint.config.js
    │   ├── index.html
    │   ├── nginx.conf
    │   ├── package.json
    │   ├── postcss.config.js
    │   ├── tailwind.config.js
    │   ├── tsconfig.app.json
    │   ├── tsconfig.json
    │   ├── tsconfig.node.json
    │   └── vite.config.ts
    └── docker-compose.yml
```

---

## 🚦 Stopping Services

```bash
# Stop the pipeline
cd data-pipeline
docker compose down

# Stop the web application
cd ../real-time-vis-web-app
docker compose down

# Remove volumes (reset data)
docker compose down -v
```

---

## 📈 Future Enhancements

- [ ] Add more visualizations (time evolution, scatter plots, heatmaps)
- [ ] Implement real-time alert system
- [ ] Add user authentication
- [ ] Create admin dashboard to monitor the pipeline
- [ ] Add unit and integration tests
- [ ] Implement caching system (Redis)
- [ ] Add interactive filters on the dashboard
- [ ] Implement Lambda Architecture: Add a Batch Layer for MLOps to periodically retrain a price prediction model using historical data

---

## 👥 Contributors

- BEN TOUHAMI Mohamed Rida - Data Engineer

---

## 📄 License

This project is for educational and demonstration purposes.

---

## 📞 Support

For any questions or issues, open an issue on the Git repository or contact the development team.

---

**Happy Data Engineering! 🚀📊**