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

* 🔹 Custom Headers Support

* 🔹 Raw JSON Request Body

* 🔹 Instant Response Handling

* 🔹 Request History Logging

* 🔹 Sorted History (Latest First)

---

## 🖼️ How It Works

### 🔹 Sending Requests

* Enter URL
* Choose method
* Add headers & body
* Send request instantly

---

### 🔹 Viewing History

* Stores request + response
* Tracks status codes
* Sorted by latest

---

## 🏗️ Architecture Overview

```
Controller → Service → Repository → Database
        ↓
     HTTP Client → External APIs
```

---

## ⚙️ Core Components

### 🔹 DTO Layer (`ApiRequest`)

Handles incoming API request data.

**Key Decisions:**

* `method` as String → simple but not type-safe
* `body` as raw JSON → flexible but unvalidated
* headers optional → applied only if provided

---

### 🔹 Entity Layer (`RequestHistory`)

Stores request-response lifecycle.

**Key Decisions:**

* Separate from DTO → avoids tight coupling
* Raw JSON stored as TEXT → flexible but not query-friendly
* Timestamp set in service → simple but risk-prone

---

### 🔹 Service Layer (`ProxyService`)

The **engine of API Forge**.

**Responsibilities:**

* Build HTTP requests
* Execute API calls
* Save request history

**Design Choices:**

* Uses Java `HttpClient` → lightweight, dependency-free
* Switch-case for methods → simple but not extensible
* Generic exception handling → minimal but improvable

---

### 🔹 Controller Layer (`ProxyController`)

Exposes API endpoints.

```
POST   /api/request   → Send API request  
GET    /api/history   → Fetch request history  
```

**Current Trade-offs:**

* Returns entity directly → tightly coupled
* Uses repository directly → skips service layer

---

## 🔐 CORS Configuration

Currently:

```java
@CrossOrigin
```

* Allows all origins (for development)

⚠️ **Production Concern:**

* Should be restricted to trusted domains only

---

## 📊 Current Scope

API Forge is currently:

* ✅ API Testing Tool
* ✅ Request-Response Logger

❌ Not a full audit system (yet)

---

## 🔮 Future Improvements

* 🚧 Enum-based HTTP methods
* 🚧 Global Exception Handling
* 🚧 Response DTO layer
* 🚧 Pagination & Filtering
* 🚧 Authentication system
* 🚧 Audit logging (user + tracing)
* 🚧 Multi-format support (form-data, XML)
* 🚧 Service refactoring:

  * Request Builder
  * Execution Service
  * History Service

---

## ⚙️ Tech Stack

* **Backend:** Java, Spring Boot
* **Database:** PostgreSQL
* **HTTP Client:** Java HttpClient

---

## 💡 Design Philosophy

> “Keep it simple until complexity is justified.”

API Forge prioritizes:

* ⚡ Speed over abstraction
* 🧩 Simplicity over over-engineering
* 🛠 Practicality over completeness

---

## 📌 Final Thoughts

API Forge is not trying to compete with full-scale tools.

It’s built to be:

> 🚀 Fast to use
> 🧠 Easy to understand
> 🔧 Ready to evolve

---

## ⭐ If you like this project

Give it a ⭐ and feel free to contribute!

---
