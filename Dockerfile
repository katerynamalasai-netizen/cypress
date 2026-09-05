# Base Image
FROM cypress/included:13.6.0

# Set the working directory
WORKDIR /e2e

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application files
COPY . .

# Set the entry point for the container
CMD ["npx", "cypress", "run", "--browser", "electron"]
