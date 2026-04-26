#!/bin/bash
set -e

cd "$(dirname "$0")"

PUBLIC_HOST="${PUBLIC_HOST:-localhost}"
echo "Using PUBLIC_HOST=${PUBLIC_HOST} for frontend build"

if [ ! -f "backend/.env.docker" ]; then
  if [ -f "backend/.env" ]; then
    cp backend/.env backend/.env.docker
    echo "backend/.env.docker was missing, copied from backend/.env"
  else
    echo "ERROR: backend/.env.docker missing and backend/.env not found"
    echo "Create one of them before deploy."
    exit 1
  fi
fi

if [ -d "docker-images" ]; then
  if [ -f "docker-images/node-20-alpine.tar" ]; then
    docker load -i docker-images/node-20-alpine.tar
  fi
  if [ -f "docker-images/nginx-alpine.tar" ]; then
    docker load -i docker-images/nginx-alpine.tar
  fi
fi

git fetch origin main
git reset --hard origin/main

docker build --pull=false -t barakot-book-backend:latest ./backend
docker build --pull=false --build-arg PUBLIC_HOST="${PUBLIC_HOST}" -t barakot-book-frontend:latest ./frontend

docker compose down --remove-orphans || true

stale_containers=$(docker ps -aq --filter "name=^/barakot-book-")
if [ -n "$stale_containers" ]; then
  docker rm -f $stale_containers
fi

docker compose up -d --force-recreate

echo "barakot-book deployed successfully!"
