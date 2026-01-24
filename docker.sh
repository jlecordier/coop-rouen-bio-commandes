#!/bin/bash

# Docker management script for coop-rouen-bio-commandes

set -e

COMPOSE_FILE="docker-compose.yml"
COMPOSE_DEV_FILE="docker-compose.dev.yml"

print_usage() {
    echo "Usage: ./docker.sh [command]"
    echo ""
    echo "Commands:"
    echo "  up-prod         Start services in production mode"
    echo "  up-dev          Start services in development mode with hot-reload"
    echo "  down            Stop all services"
    echo "  down-clean      Stop all services and remove volumes"
    echo "  logs            Show logs from all services"
    echo "  logs-backend    Show logs from backend service"
    echo "  logs-frontend   Show logs from frontend service"
    echo "  build           Build all Docker images"
    echo "  rebuild         Rebuild all Docker images (no cache)"
    echo "  restart         Restart all services"
    echo "  ps              Show status of all containers"
    echo "  shell-backend   Open shell in backend container"
    echo "  shell-frontend  Open shell in frontend container"
    echo "  help            Show this help message"
}

case "$1" in
    up-prod)
        echo "🚀 Starting services in production mode..."
        docker compose -f $COMPOSE_FILE up -d
        echo "✅ Services started!"
        echo "   Frontend: http://localhost:3000"
        echo "   Backend:  http://localhost:3001"
        ;;
    up-dev)
        echo "🚀 Starting services in development mode..."
        docker compose -f $COMPOSE_DEV_FILE up -d
        echo "✅ Services started!"
        echo "   Frontend: http://localhost:3000"
        echo "   Backend:  http://localhost:3001"
        ;;
    down)
        echo "🛑 Stopping services..."
        docker compose -f $COMPOSE_FILE down
        docker compose -f $COMPOSE_DEV_FILE down
        echo "✅ Services stopped!"
        ;;
    down-clean)
        echo "🛑 Stopping services and removing volumes..."
        docker compose -f $COMPOSE_FILE down -v
        docker compose -f $COMPOSE_DEV_FILE down -v
        echo "✅ Services stopped and volumes removed!"
        ;;
    logs)
        docker compose -f $COMPOSE_FILE logs -f
        ;;
    logs-backend)
        docker compose -f $COMPOSE_FILE logs -f backend
        ;;
    logs-frontend)
        docker compose -f $COMPOSE_FILE logs -f frontend
        ;;
    build)
        echo "🔨 Building Docker images..."
        docker compose -f $COMPOSE_FILE build
        echo "✅ Build complete!"
        ;;
    rebuild)
        echo "🔨 Rebuilding Docker images (no cache)..."
        docker compose -f $COMPOSE_FILE build --no-cache
        echo "✅ Rebuild complete!"
        ;;
    restart)
        echo "🔄 Restarting services..."
        docker compose -f $COMPOSE_FILE restart
        echo "✅ Services restarted!"
        ;;
    ps)
        docker compose -f $COMPOSE_FILE ps
        ;;
    shell-backend)
        echo "🐚 Opening shell in backend container..."
        docker compose -f $COMPOSE_FILE exec backend sh
        ;;
    shell-frontend)
        echo "🐚 Opening shell in frontend container..."
        docker compose -f $COMPOSE_FILE exec frontend sh
        ;;
    help|--help|-h|"")
        print_usage
        ;;
    *)
        echo "❌ Unknown command: $1"
        echo ""
        print_usage
        exit 1
        ;;
esac
