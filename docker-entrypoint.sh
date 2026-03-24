#!/bin/sh
set -e

echo "🚀 Running database migrations..."

# Run migrations with proper error handling
if ! npx sequelize-cli db:migrate; then
  echo "❌ Migration failed. Exiting..."
  exit 1
fi

echo "✅ Migrations complete. Starting app..."

# Use npm start (or npm run dev if you want)
# Docker-compose overrides this for development
exec npm start
