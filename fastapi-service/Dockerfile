FROM python:3.13-slim

# Set the working directory in the container
WORKDIR /app

# Install uv package manager binaries
COPY --from=ghcr.io/astral-sh/uv:latest /uv /uvx /bin/

# Set working directory inside the container
WORKDIR /app

# Copy your project including pyproject.toml and uv.lock
COPY . /app

# Install dependencies as per uv.lock without cache
RUN uv sync --frozen --no-cache

# Expose the port FastAPI will run on
EXPOSE 8000

# Run the FastAPI app using uv's managed environment
CMD ["uv", "run", "uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]