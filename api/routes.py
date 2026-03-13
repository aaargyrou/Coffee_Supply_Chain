from api.blockchain_connection import get_blockchain_status, get_accounts
from fastapi import APIRouter
from api.blockchain_service import get_batches

router = APIRouter()

@router.get("/batches")
def list_batches():
    return get_batches()

@router.get("/batch/{batch_id}")
def get_batch(batch_id: int):
    batches = get_batches()

    for batch in batches:
        if batch["batch_id"] == batch_id:
            return batch

    return {"error": "Batch not found"}

@router.get("/batch/{batch_id}/route")
def get_batch_route(batch_id: int):

    route = [
        {"node": "Producer", "location": "Brazil"},
        {"node": "Storage", "location": "Port Warehouse"},
        {"node": "Roaster", "location": "Italy"},
        {"node": "Retailer", "location": "London"}
    ]

    return {
        "batch_id": batch_id,
        "route": route
    }

@router.get("/batch/{batch_id}/trace")
def trace_batch(batch_id: int):

    trace = {
        "batch_id": batch_id,
        "history": [
            {
                "stage": "Harvest",
                "location": "Brazil",
                "actor": "Coffee Farm",
                "timestamp": "2026-03-01"
            },
            {
                "stage": "Storage",
                "location": "Port Warehouse",
                "actor": "Exporter",
                "timestamp": "2026-03-03"
            },
            {
                "stage": "Roasting",
                "location": "Italy",
                "actor": "Roaster",
                "timestamp": "2026-03-07"
            },
            {
                "stage": "Retail",
                "location": "London",
                "actor": "Coffee Shop",
                "timestamp": "2026-03-10"
            }
        ]
    }

    return trace

@router.get("/health")
def health_check():
    return {
        "status": "API running",
        "service": "Coffee Supply Chain Backend"
    }

@router.get("/supplychain/summary")
def supplychain_summary():
    batches = get_batches()

    total_batches = len(batches)
    total_value_eth = 0.0
    owners = []

    for batch in batches:
        value_str = batch["value"].replace(" ETH", "")
        total_value_eth += float(value_str)
        owners.append(batch["owner"])

    return {
        "total_batches": total_batches,
        "total_value_eth": total_value_eth,
        "owners": owners
    }

@router.get("/blockchain/status")
def blockchain_status():
    return get_blockchain_status()


@router.get("/blockchain/accounts")
def blockchain_accounts():
    return {
        "accounts": get_accounts()
    }