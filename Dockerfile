# Step 1: Base image
FROM node:18-alpine

# Step 2: Work directory
WORKDIR /app

# Step 3: Dependencies
COPY package*.json ./
RUN npm install

# Step 4: Copy application code
COPY . .

# Step 5: Add permissions for entrypoint
RUN chmod +x ./docker-entrypoint.sh

# Step 6: Expose Port
EXPOSE 5000

# Step 7: Use entrypoint script
ENTRYPOINT ["sh", "./docker-entrypoint.sh"]
