# 🚀 API Forge

---

## 🧠 What is API Forge?

API Forge is a **lightweight API testing tool** designed for developers who want to quickly send HTTP requests and inspect responses — without the complexity of heavy tools like Postman.

> ⚡ Built for speed
> 🧩 Designed for simplicity
> 🛠 Focused on core functionality

---

## ✨ Features

* 🔹 Supports HTTP Methods  
  `GET • POST • PUT • DELETE • PATCH`

* 🔹 Custom Headers Support via Dynamic Key-Value Tuples

* 🔹 Raw JSON Request Body Processing for Payloads

* 🔹 Instant Response Handling with Terminal Interface

* 🔹 Asynchronous Request History Logging

* 🔹 Highly Organized, Chronologically Sorted History (Latest First)

* 🔹 Built-in cURL Command Import Parser

---

## 🖼️ How It Works

### 🔹 Sending Requests

* Enter destination URL matrix
* Choose preferred HTTP method
* Add custom headers & payload bodies
* Send request instantly via backend proxy

---

### 🔹 Viewing History

* Non-blocking background thread stores request + response
* Tracks response status codes instantly
* Sorted dynamically by latest timestamp first

---

## 🏗️ Architecture Overview

```
Controller → Service Layer → Repository → Database
↓
HTTP Client → External Target APIs
```

---

## ⚙️ Core Components

### 🔹 DTO Layer (`ApiRequest`, `ErrorResponse`)

Handles incoming API request structures and standardizes system error outputs.

**Key Decisions:**

* Process `url` and `method` parameters seamlessly via mapping layers.
* Custom `ErrorResponse` payload captures high-precision timestamp fields automatically on execution failure.
* Formats incoming user configurations into structured data blocks.

---

### 🔹 Entity Layer (`RequestHistory`)

Stores the complete request-response tracking lifecycle inside the persistent database.

**Key Decisions:**

* Cleanly separated from DTO layers to completely avoid tight architectural coupling.
* Captures and persists text fields, HTTP verbs, and network response metrics.
* Chronologically tracked to feed the history dashboard interface.

---

### 🔹 Service Layer (`ProxyService`, `HistoryService`)

The **engine of API Forge**.

**Responsibilities:**

* Build native HTTP requests seamlessly.
* Execute external target API calls via native `java.net.http.HttpClient`.
* Save transactional logging arrays to database records.

**Design Choices:**

* Utilizes built-in Java `HttpClient` → completely lightweight and dependency-free.
* Decoupled into `HistoryService` using `@Async` execution tags to handle database saves without blocking UI latency.
* Advanced fallback mechanics to stream data efficiently.

---

### 🔹 Controller Layer (`ProxyController`, `GlobalExceptionHandler`)

Exposes API endpoints and manages global application security nets.

POST   /api/send      → Forward and route targeted client proxy requests

GET    /api/history   → Fetch chronologically sorted backend history logs


**Key Decisions:**

* Adheres to a strict **Controller ➔ Service ➔ Repository** tiered design pattern.
* `@RestControllerAdvice` safety net interceptor captures raw exceptions globally, eliminating messy try-catch code lines inside endpoints.

---

## 🔐 CORS Configuration

Currently configured:

```java
@CrossOrigin
Allows all origins to simplify local background communication during testing phases.

```

## ⚠️ Production Concern:

* Origin layers must be restricted strictly to trusted domains prior to main environment deployment.

📊 Current Scope
API Forge is currently optimized as a:

✅ High-performance API Testing Core Tool

✅ Non-blocking Request-Response Logger

❌ Not a multi-tenant enterprise suite

## 💡 Design Philosophy
“Keep it simple until complexity is justified.”

### API Forge prioritizes:

⚡ Speed over unnecessary abstraction layers

🧩 Practicality over structural over-engineering

🛠 Lightweight performance over configuration bloat

## 📌 Final Thoughts
API Forge is not trying to compete with full-scale enterprise tools.

It’s built to be:

🚀 Fast to use
🧠 Easy to understand
🔧 Ready to evolve

⭐ If you like this project
Give it a ⭐ and feel free to contribute to the platform repository!
