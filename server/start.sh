#!/bin/bash

# Start MongoDB (if not already running)
echo "Starting MongoDB..."
mongod --dbpath /usr/local/var/mongodb --logpath /usr/local/var/log/mongodb/mongo.log --fork

# Wait a moment for MongoDB to start
sleep 2

# Start the server
echo "Starting Fluento server..."
npm start 