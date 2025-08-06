from fastapi import FastAPI
from prometheus_fastapi_instrumentator import Instrumentator

app = FastAPI()

# Set up Prometheus metrics collection
# This automatically tracks HTTP requests and exposes metrics at /metrics
Instrumentator().instrument(app).expose(app)

@app.get("/")
async def root():
    return {"message": "Hello from FastAPI service"}