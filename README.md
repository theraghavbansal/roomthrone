# RoomThrone 💬

A full-stack CRUD chat/messaging web application built with **Node.js**, **Express.js**, **MongoDB (Mongoose)**, and **EJS**. Users can view all chats, send new messages, edit existing messages, and delete chats persisted in MongoDB.

[![GitHub License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

---

## 🚀 Features

- **Full CRUD Operations**: Create, Read, Update, and Delete chat messages backed by MongoDB.
- **Schema Validation**: Mongoose schema validation (`required` fields and `maxlength: 50` on messages).
- **Method Override**: Supports `PUT` and `DELETE` requests from HTML forms via `method-override`.
- **Dynamic Server-Side Views**: Clean templates rendered with **EJS** and styled with custom CSS.
- **Database Seeding**: Includes `init.js` to quickly populate sample chats.

---

## 🛠️ Tech Stack

- **Runtime**: [Node.js](https://nodejs.org/)
- **Framework**: [Express.js](https://expressjs.com/)
- **Database**: [MongoDB](https://www.mongodb.com/) with [Mongoose](https://mongoosejs.com/)
- **Template Engine**: [EJS](https://ejs.co/)
- **Middleware**: `method-override`

---

## 📋 Routes

| HTTP Method | Endpoint | Description |
| :--- | :--- | :--- |
| **GET** | `/` | Redirects to `/chats` |
| **GET** | `/chats` | Displays all chats |
| **GET** | `/chats/new` | Renders form to create a new chat |
| **POST** | `/chats` | Creates and saves a new chat |
| **GET** | `/chats/:id/edit` | Renders form to edit a chat message |
| **PUT** | `/chats/:id` | Updates a chat message by ID |
| **DELETE** | `/chats/:id/delete` | Deletes a chat by ID |

---

## 📂 Project Structure

```text
roomthrone/
├── models/
│   └── chat.js          # Mongoose Chat schema & model
├── public/
│   └── style.css        # Custom stylesheets
├── views/
│   ├── index.ejs        # All chats view
│   ├── new.ejs          # Create new chat form
│   └── edit.ejs         # Edit chat message form
├── index.js             # Express server, MongoDB connection & routes
├── init.js              # Seed script for sample chats
├── package.json         # Dependencies & scripts
├── LICENSE              # MIT License
└── README.md            # Project documentation
```

---

## ⚙️ Installation & Local Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/theraghavbansal/roomthrone.git
   cd roomthrone
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start MongoDB:**
   Ensure your local MongoDB server is running on `mongodb://127.0.0.1:27017` (database: `pr1`).

4. **Seed sample chats (optional):**
   ```bash
   node init.js
   ```

5. **Start the server:**
   ```bash
   npm start
   ```

6. **Open in browser:**
   ```text
   http://localhost:8000/chats
   ```

---

## 👤 Author

- **Raghav Bansal**

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
