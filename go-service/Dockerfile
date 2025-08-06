# Build stage
FROM golang:1.21-alpine AS builder

# Install git and ca-certificates if your build needs them
RUN apk add --no-cache git ca-certificates

# Set working directory inside the builder
WORKDIR /app

# Copy go.mod and go.sum first to leverage Docker cache
COPY go.mod go.sum ./

# Download dependencies
RUN go mod download

# Copy the rest of the source code
COPY . .

# Disable CGO and build a statically linked binary
RUN CGO_ENABLED=0 GOOS=linux go build -o main .

# Final stage - minimal image
FROM alpine:latest

# Copy ca-certificates for HTTPS access (needed if your binary does external calls)
RUN apk add --no-cache ca-certificates

WORKDIR /app

# Copy the statically built binary from builder
COPY --from=builder /app/main .

# Use a non-root user (optional but recommended)
RUN addgroup -S appgroup && adduser -S appuser -G appgroup
USER appuser

# Expose service port
EXPOSE 8002

# Command to run the binary
CMD ["./main"]
