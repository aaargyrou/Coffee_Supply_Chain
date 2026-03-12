# Project Analysis – Coffee Supply Chain DApp

## Original Architecture
Streamlit Frontend
↓
Python SupplyChainContract wrapper
↓
Solidity Smart Contract
↓
Ethereum (Ganache testnet)

## Existing Features
- Add supply chain nodes
- Register coffee batches
- Transfer batches between nodes
- View batch ownership
- Generate QR codes
- Consumer batch tracking map
- Batch information view
- Growing conditions (OpenWeather API)

## Planned Improvements (My Contribution)

This project will extend the original Coffee Supply Chain DApp by introducing a hybrid architecture and additional functionality.

Planned improvements include:

### 1. Hybrid DApp Architecture
Introduce a clearer separation between frontend, service layer, and blockchain interaction.

New architecture:
Modern Web Frontend
↓
API Service Layer
↓
Smart Contract
↓
Blockchain Network

### 2. Improved Smart Contract Design
Enhance batch tracking with clearer lifecycle stages rather than a simple boolean state.

Example lifecycle stages:
- Harvested
- Stored
- Roasted
- Distributed
- Retail
- Sold

### 3. Improved Traceability
Provide clearer batch journey visualisation and history tracking for each coffee batch.

### 4. Improved User Interface
Replace or enhance the existing Streamlit interface with a modern web interface for better usability.

### 5. Better System Documentation
Add architecture diagrams, workflow diagrams, and setup documentation to support maintainability and reproducibility.