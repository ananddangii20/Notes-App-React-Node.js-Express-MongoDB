This is a simple Notes application built using React, Node.js, Express, and MongoDB.
Users can create, view, update, and delete notes.
The project demonstrates full-stack MERN development with REST APIs and a clean frontend UI.

Features

Create new notes

View all notes

Edit existing notes

Delete notes

RESTful API integration

Responsive UI built with React

MongoDB database for data storage

Tech Stack
Frontend: React.js
Backend: Node.js, Express.js
Database: MongoDB
API: REST API
Environment variables: dotenv

Project Structure

project-folder
client
src
components
pages
server
models
routes
controllers
.env
package.json

Installation and Setup

Clone the repository
git clone https://github.com/ananddangii20/Notes-App-React-Node.js-Express-MongoDB

Install backend dependencies
cd server
npm install

Install frontend dependencies
cd ../client
npm install

Create a .env file in the server folder and add

PORT=8000
MONGO_URI=your_mongodb_connection_string

Start the backend server
npm start

Start the frontend
npm start

Open the app in your browser
http://localhost:8000

Environment Variables

PORT – Backend server port
MONGO_URI – MongoDB connection string

Future Improvements

User authentication

Search and filter notes

Categories or tags

Cloud deployment

License
This project is licensed under the MIT License.
