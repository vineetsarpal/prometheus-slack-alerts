# Microservices Monitoring with Prometheus and Slack Alerts

This project demonstrates a monitoring setup for microservices using Prometheus for metrics collection and Alertmanager for sending alerts to Slack. It includes 3 sample microservices (FastAPI, Node.js, and Go) with integrated Prometheus metrics.

## Architecture Overview

- **FastAPI Service** (Port 8000): Python-based microservice with automatic Prometheus instrumentation
- **Node.js Service** (Port 8001): Express.js microservice with custom Prometheus metrics
- **Go Service** (Port 8002): Go microservice with default Prometheus metrics
- **Prometheus** (Port 9090): Metrics collection and storage
- **Alertmanager** (Port 9093): Alert routing and notification management

```mermaid
graph TD
    A[Microservices] -->|/metrics| B(Prometheus)
    B -->|evaluates| C(Alertmanager)
    C -->|sends alerts| D(Slack)

    subgraph Metrics & Alerts
        A
        B
        C
        D
    end
```

## Quick Start

### Prerequisites

- Docker and Docker Compose
- Slack workspace with webhook permissions

### Setup

1. **Configure Slack Webhook**
   ```bash
   # Copy the sample webhook file
   cp config/secrets/slack-webhook-url.txt.sample config/secrets/slack-webhook-url.txt
   
   # Edit the file with your actual Slack webhook URL
   ```

2. **Start the Stack**
   ```bash
   docker-compose up -d
   ```

3. **Verify Services**
   - FastAPI service: http://localhost:8000
   - Node.js service: http://localhost:8001
   - Go service: http://localhost:8002
   - Prometheus UI: http://localhost:9090
   - Alertmanager UI: http://localhost:9093

## Services Details

### FastAPI Service

- **Location**: `fastapi-service/`
- **Metrics**: Automatic HTTP request metrics via `prometheus-fastapi-instrumentator`
- **Endpoint**: `/metrics` (automatically exposed)
- **Dependencies**: FastAPI, prometheus-fastapi-instrumentator

### Node.js Service

- **Location**: `nodejs-service/`
- **Metrics**: Default Node.js metrics via `prom-client`
- **Endpoint**: `/metrics` (custom implementation)
- **Dependencies**: Express.js, prom-client

### Go Service

- **Location**: `go-service/`
- **Metrics**: Default Go runtime metrics via Prometheus client
- **Endpoint**: `/metrics` (built-in handler)
- **Dependencies**: prometheus/client_golang

## Configuration Files

### Prometheus Configuration (`config/prometheus.yml`)
- Scrapes metrics from all three microservices every 15 seconds
- Includes alerting rules from `alert-rules.yml`
- Configured to send alerts to Alertmanager

### Alert Rules (`config/alert-rules.yml`)
- **ServiceDown**: Triggers when a service is unreachable for 10+ seconds
- Severity: Critical
- Includes instance details and descriptions

### Alertmanager Configuration (`config/alertmanager.yml`)
- Routes all alerts to Slack
- Custom message formatting with emojis
- Sends both firing and resolved notifications
- 1-hour repeat interval for unresolved alerts

## Alert Testing

To test the alerting system:

1. **Stop a service**:
   ```bash
   docker-compose stop fastapi-service
   ```

2. **Wait 10+ seconds** for the alert to trigger

3. **Check Slack** for the alert notification

4. **Restart the service**:
   ```bash
   docker-compose start fastapi-service
   ```

5. **Verify resolved notification** in Slack

## Customization

### Adding More Services
1. Add service configuration to `docker-compose.yml`
2. Add scrape config to `config/prometheus.yml`
3. Ensure service exposes `/metrics` endpoint

### Slack Message Customization
Modify the `slack_configs` section in `config/alertmanager.yml` to customize:
- Message format and content
- Colors and emojis
- Additional fields

## Troubleshooting

### Common Issues

1. **Slack alerts not working**
   - Verify webhook URL in `config/secrets/slack-webhook-url.txt`
   - Check Alertmanager logs: `docker-compose logs alertmanager`

2. **Service not being scraped**
   - Check service health: `docker-compose ps`
   - Verify `/metrics` endpoint is accessible
   - Check Prometheus targets page

3. **Alerts not triggering**
   - Verify alert rules syntax: `docker-compose logs prometheus`
   - Check if conditions are met in Prometheus UI

## License

This project is provided as-is for educational and demonstration purposes.