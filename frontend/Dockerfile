FROM node:20-alpine

WORKDIR /app

RUN addgroup -g 1001 -S nodejs && adduser -S nodeuser -u 1001

# Copy package files
COPY package*.json ./

# Install dependencies (including dev dependencies for Vite)
RUN if [ -f package-lock.json ]; then npm ci; else npm install; fi && npm cache clean --force

# Copy source code
COPY --chown=nodeuser:nodejs . .

USER nodeuser

# Expose the Vite development server port
EXPOSE 3000

# Start Vite development server with host binding
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0", "--port", "3000"]
