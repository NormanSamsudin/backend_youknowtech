# 💍 Wedding Management & RSVP System

## 📖 Overview

The **Wedding Management & RSVP System** is a full-stack web application designed to help couples, event planners, and vendors manage wedding information, guest RSVPs, and event details easily.

It allows users to create, update, and manage wedding projects—including contact details, background images, event dates, and directions—all from a single dashboard.

---

## ✨ Features

### 🧭 Project Management
- Create and manage multiple wedding projects.
- Store essential details such as:
  - Bride and Groom Names
  - Parents' Names
  - Event Location and Date
  - Contact Information (up to 3 contacts)
  - Background Images for digital invitations

### 💌 RSVP System
- Guests can confirm attendance via a unique RSVP link.
- Real-time view of guest responses.
- Track invitation status and manage seating arrangements.

### 🗺️ Location & Map Integration
- Embed Google Maps and Waze direction links.
- Support for custom map embed URLs for the venue.

### 🌸 Customization
- Upload and manage background images for personalized invitations.
- Easily update event details anytime through the dashboard.

---

## 🧩 Tech Stack

| Layer               | Technology          |
|---------------------|---------------------|
| **Frontend**        | Angular.js          |
| **Backend**         | Node.js + Express   |
| **Database**        | Supabase (PostgreSQL) |
| **API Documentation**| Swagger UI         |
| **Hosting (Optional)**| Netlify/digital ocean           |

---

## ⚙️ API Endpoints

| Method | Endpoint                | Description                     |
|--------|-------------------------|----------------------------------|
| `POST`   | `/api/projects`         | Create a new wedding project     |
| `GET`    | `/api/projects`         | List all wedding projects        |
| `GET`    | `/api/projects/:id`     | Get project details by ID        |
| `PUT`    | `/api/projects/:id`     | Update an existing project       |
| `DELETE` | `/api/projects/:id`     | Delete a project                 |

### Supported Fields
- `project_name`
- `bride_name`
- `groom_name`
- `father_name`
- `mother_name`
- `location`
- `start_date`
- `contact_name_1`, `contact_name_2`, `contact_name_3`
- `contact_number_1`, `contact_number_2`
- `bg_image_url_1`, `bg_image_url_2`
- `map_embeded_link`
- `google_map_direction`
- `waze_direction`

---
node.js version
22.12.0
