# Use official Node.js runtime from the Docker Hub
FROM node:18-slim

# Set working directory
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy application source
COPY . .

# Expose the port your app listens on
EXPOSE 8001

# Command to run the app
CMD ["node", "server.js"]