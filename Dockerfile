# Build stage
FROM node:22-slim AS builder

# ติดตั้ง pnpm
RUN corepack enable pnpm

WORKDIR /app

# Copy package files
COPY package.json pnpm-lock.yaml* ./

# Install dependencies
RUN pnpm install --frozen-lockfile

# Copy source files
COPY tsconfig.json ./
COPY src ./src

# Build application
RUN pnpm build

# Production stage
FROM node:22-slim AS production

# ติดตั้ง pnpm 
RUN corepack enable pnpm

WORKDIR /app

# Copy package files
COPY package.json pnpm-lock.yaml* ./

# Install production dependencies only
RUN pnpm install --frozen-lockfile --prod

# Copy built files from builder
COPY --from=builder /app/dist ./dist

# Set environment variables
ENV NODE_ENV=production

EXPOSE 3000

# Start application
CMD ["node", "dist/index.js"]