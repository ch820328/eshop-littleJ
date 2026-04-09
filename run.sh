#!/bin/bash

# Configuration
DB_CONTAINER="littlej-db"
REDIS_CONTAINER="littlej-redis"
POSTGRES_USER="postgres"
POSTGRES_DB="littlej"
POSTGRES_PASSWORD="postgres"

echo "🚀 Starting Little.J Development Environment Setup..."
echo "🧹 Cleaning up port 51203..."
fuser -k 51203/tcp || true

# 1. Infrastructure Reset (Clean start every time)
echo "🐳 Managing Infrastructure (Docker)..."

# Stop and remove existing containers if they exist
if [ "$(docker ps -aq -f name=$DB_CONTAINER)" ]; then
    echo "🛑 Stopping existing DB container..."
    docker stop $DB_CONTAINER > /dev/null
    docker rm $DB_CONTAINER > /dev/null
fi

if [ "$(docker ps -aq -f name=$REDIS_CONTAINER)" ]; then
    echo "🛑 Stopping existing Redis container..."
    docker stop $REDIS_CONTAINER > /dev/null
    docker rm $REDIS_CONTAINER > /dev/null
fi

# Start fresh containers
echo "⚡ Starting new containers..."
docker run --name $DB_CONTAINER -e POSTGRES_PASSWORD=$POSTGRES_PASSWORD -e POSTGRES_DB=$POSTGRES_DB -p 5432:5432 -d postgres:latest > /dev/null
docker run --name $REDIS_CONTAINER -p 6379:6379 -d redis:latest > /dev/null

# 2. Wait for Database to be ready
echo "⏳ Waiting for PostgreSQL to become ready..."
RETRIES=15
until docker exec $DB_CONTAINER pg_isready -U $POSTGRES_USER > /dev/null 2>&1 || [ $RETRIES -eq 0 ]; do
  echo "Still waiting for DB... ($RETRIES attempts left)"
  sleep 2
  RETRIES=$((RETRIES-1))
done

if [ $RETRIES -eq 0 ]; then
  echo "❌ Error: PostgreSQL failed to start in time."
  exit 1
fi
echo "✅ Database is ready!"

# 3. Handle Dependencies & Compability
echo "📦 Checking dependencies..."
npm install --quiet

# 4. Sync Database Schema & Generate
echo "🗄️ Syncing Prisma schema..."
npx prisma db push --accept-data-loss
npx prisma generate

# 5. Populate Test Data
echo "🌱 Seeding database..."
npx prisma db seed

# 6. Execution
echo "✨ Everything is synchronized. Starting Next.js..."
npm run dev
