#!/bin/sh
# Script to check if the server is running on different interfaces
echo "Checking if server is running on localhost..."
netstat -an | grep LISTENING | grep 3000

echo "Attempting to connect to localhost:3000..."
curl -v http://127.0.0.1:3000 2>&1 | head -20