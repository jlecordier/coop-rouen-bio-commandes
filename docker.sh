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
    echo "  logs [mode]     Show logs from all services (mode: prod|dev, default: prod)"
    echo "  logs-backend [mode]  Show logs from backend service (mode: prod|dev, default: prod)"
    echo "  logs-frontend [mode] Show logs from frontend service (mode: prod|dev, default: prod)"
    echo "  build           Build all Docker images"
    echo "  rebuild         Rebuild all Docker images (no cache)"
    echo "  restart [mode]  Restart all services (mode: prod|dev, default: prod)"
    echo "  ps [mode]       Show status of containers (mode: prod|dev, default: prod)"
    echo "  shell-backend [mode]  Open shell in backend container (mode: prod|dev, default: prod)"
    echo "  shell-frontend [mode] Open shell in frontend container (mode: prod|dev, default: prod)"
    echo "  help            Show this help message"
}

get_compose_file() {
    local mode=${1:-prod}
    if [ "$mode" = "dev" ]; then
        echo "$COMPOSE_DEV_FILE"
    else
        echo "$COMPOSE_FILE"
    fi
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
        docker compose -f $COMPOSE_FILE down 2>/dev/null || true
        docker compose -f $COMPOSE_DEV_FILE down 2>/dev/null || true
        echo "✅ Services stopped!"
        ;;
    down-clean)
        echo "🛑 Stopping services and removing volumes..."
        docker compose -f $COMPOSE_FILE down -v 2>/dev/null || true
        docker compose -f $COMPOSE_DEV_FILE down -v 2>/dev/null || true
        echo "✅ Services stopped and volumes removed!"
        ;;
    logs)
        compose_file=$(get_compose_file "$2")
        docker compose -f "$compose_file" logs -f
        ;;
    logs-backend)
        compose_file=$(get_compose_file "$2")
        docker compose -f "$compose_file" logs -f backend
        ;;
    logs-frontend)
        compose_file=$(get_compose_file "$2")
        docker compose -f "$compose_file" logs -f frontend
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
        compose_file=$(get_compose_file "$2")
        docker compose -f "$compose_file" restart
        echo "✅ Services restarted!"
        ;;
    ps)
        compose_file=$(get_compose_file "$2")
        docker compose -f "$compose_file" ps
        ;;
    shell-backend)
        echo "🐚 Opening shell in backend container..."
        compose_file=$(get_compose_file "$2")
        docker compose -f "$compose_file" exec backend sh
        ;;
    shell-frontend)
        echo "🐚 Opening shell in frontend container..."
        compose_file=$(get_compose_file "$2")
        docker compose -f "$compose_file" exec frontend sh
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
