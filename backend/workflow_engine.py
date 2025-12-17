import asyncio

async def simulate_agent_workflow(rfp_id: str):
    """
    Generator that yields status updates matching the flowchart 
    in 'Agentic AI System for B2B RFP Processing.pdf'
    """
    
    # 1. Sales Agent Scan
    yield {
        "step": "SALES_AGENT",
        "status": "Scanning predefined LSTK websites...",
        "detail": "Checking tender portals for keywords: 'Industrial', 'Coating', 'Lump Sum'...",
        "active": True
    }
    await asyncio.sleep(2.0) # Fake processing time
    
    yield {
        "step": "SALES_AGENT",
        "status": "RFP Found & Validated",
        "detail": f"RFP {rfp_id} is due within 3 months. Forwarding to Main Orchestrator.",
        "active": False
    }
    await asyncio.sleep(1.0)

    # 2. Main Agent Orchestration
    yield {
        "step": "MAIN_AGENT",
        "status": "Orchestrating Workflow",
        "detail": "Reading RFP content. Splitting tasks into Track A (Technical) and Track B (Pricing).",
        "active": True
    }
    await asyncio.sleep(2.0)

    # 3. Parallel Processing (We simulate this sequentially for the stream, but UI shows parallel)
    yield {
        "step": "TECHNICAL_AGENT",
        "status": "Extracting Parameters",
        "detail": "Identified critical params: Viscosity, VOC Content, Curing Time.",
        "active": True
    }
    await asyncio.sleep(2.5)

    # Database Query Simulation
    yield {
        "step": "TECHNICAL_AGENT",
        "status": "Vector Database Query",
        "detail": "Querying Supabase vector store for Top 3 matching OEM SKUs...",
        "active": True
    }
    await asyncio.sleep(1.5)

    # Tier 1/2 Logic from PDF
    yield {
        "step": "TECHNICAL_AGENT",
        "status": "Validation Complete",
        "detail": "Tier 1 (Critical) Passed. Tier 2 (Fuzzy) Match: 92%. Selected SKU: AP-IND-990.",
        "active": False
    }
    await asyncio.sleep(1.0)

    # 4. Pricing Agent
    yield {
        "step": "PRICING_AGENT",
        "status": "Calculating Est. Cost",
        "detail": "Received Testing Summary. Looking up dummy pricing tables...",
        "active": True
    }
    await asyncio.sleep(2.0)

    # 5. Final Compilation
    yield {
        "step": "MAIN_AGENT",
        "status": "Compiling Final Bid",
        "detail": "Consolidating Technical SKU table and Pricing Summary into PDF format.",
        "active": True
    }
    await asyncio.sleep(2.0)

    yield {
        "step": "COMPLETE",
        "status": "Ready for Review",
        "detail": "Draft generated. Waiting for Sales Agent final approval.",
        "active": False
    }