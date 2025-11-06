from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
import asyncio
import random

app = FastAPI(title="Legal Document Mock API")

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class QueryRequest(BaseModel):
    query: str

class Document(BaseModel):
    id: int
    title: str
    summary: str
    source: str

MOCK_DOCS = [
    Document(
        id=1,
        title="Smith v. Jones — Contractual Duty",
        summary="Examination of implied terms in commercial contracts.",
        source="Federal Court Reporter, 2021"
    ),
    Document(
        id=2,
        title="State v. Nguyen — Evidence",
        summary="Digital evidence admissibility guidelines.",
        source="State Appeals, 2019"
    ),
    Document(
        id=3,
        title="Costco. v. Omega — IP Rights",
        summary="Intellectual property ownership in employment context.",
        source="IP Review, 2020"
    )
]

@app.post("/generate", response_model=List[Document])
async def generate_documents(req: QueryRequest):
    await asyncio.sleep(2)  # Simulate processing delay
    
    if random.random() < 0.2:  # 20% chance of error
        raise HTTPException(status_code=500, detail="Simulated server error")
    
    query = req.query.lower()
    if not query:
        return MOCK_DOCS
        
    return [doc for doc in MOCK_DOCS 
            if query in doc.title.lower() 
            or query in doc.summary.lower()]