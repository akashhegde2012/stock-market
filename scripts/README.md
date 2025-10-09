Test DB connection script

This folder contains a small Node script to test your MongoDB connection.

Usage (PowerShell):

# Set MONGODB_URI in environment for the current command and run the script
$env:MONGODB_URI = "your_mongo_uri"; node .\scripts\test-db-connection.js

# Or create a .env file in the project root with:
MONGODB_URI="your_mongo_uri"

# Then run:
node .\scripts\test-db-connection.js

Exit codes:
- 0: success
- 1: connection failure
- 2: missing MONGODB_URI
