
## Project Overview

The **Employee Directory** is a full-stack web application that allows administrators to manage employees and filter them by department.  

The application uses:

- **MongoDB** for database storage  
- **Express.js** for backend API  
- **React.js** for frontend interface  
- **Mongoose** for MongoDB object modeling  

It provides **CRUD operations**, department filtering, and a clean dashboard interface.

---

## Features

- Add new employees (name, surname, gender, department, salary)  
- Edit existing employee records  
- Delete employees permanently  
- View all employees in a table  
- Filter employees by department (Engineering, HR, Finance, Marketing)  
- Responsive and clean UI with table sorting and formatting  
- Real-time database syncing  

---

## Technologies Used

- **Frontend:** React.js, React Router, Axios, CSS3  
- **Backend:** Node.js, Express.js  
- **Database:** MongoDB (via Mongoose)  
- **Utilities:** CORS, dotenv  

---

## Prerequisites

Before running the project, ensure you have:

- Node.js (v18+) installed  
- MongoDB installed and running locally  
- npm or yarn package manager  

---

## Installation & Setup

## Backend Setup

```bash
cd backend
npm install express mongoose cors

Create a .env file in /backend:
    MONGO_URI=mongodb://localhost:27017/employeedb
    PORT=5000

Start backend server:
    node server.js

You should see:
    MongoDB Connected
    Server running on port 5000

```

## Frontend Setup

```bash
cd ../frontend
npm install react-router-dom axios
npm start

Open browser:
    http://localhost:3000

```
## Resources

- This resource was used as reference on how the project could turn look like once done: https://www.youtube.com/watch?v=1b9Ijrg2PpI 

- This resource was used as a reference on how to create the table for data stored in the employees page: https://www.youtube.com/watch?v=2ARIweIiNhs 

- Chatgpt was used as reference on how to create the project structure, and was also used as an assitance of creating CSS.

- Blackbox was used to help fix any errors that appered when running the code. 

---

## Authors
- Bongisile  Nkosi  600411

- Letlantheng Lerato Shai 578284
