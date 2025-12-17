from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from db_mock import RFPS
from workflow_engine import simulate_agent_workflow
import json
import asyncio

app = FastAPI()

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/rfps")
def get_rfps():
    return RFPS

@app.get("/api/rfp/{rfp_id}/stream")
async def stream_workflow(rfp_id: str):
    """
    Streams Server-Sent Events (SSE) to the frontend to visualize 
    the agents working in real-time.
    """
    async def event_generator():
        async for state in simulate_agent_workflow(rfp_id):
            # Send data as a JSON string prefixed with "data: " for SSE
            yield f"data: {json.dumps(state)}\n\n"
    
    return StreamingResponse(event_generator(), media_type="text/event-stream")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)