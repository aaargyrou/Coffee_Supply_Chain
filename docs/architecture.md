# System Architecture

## Overview
This project implements a Hybrid Decentralised Application (DApp) for tracking coffee supply chains using blockchain technology.

The system records the movement of coffee batches between supply chain actors and allows consumers to verify product origins.

## Original Architecture

Streamlit Frontend  
↓  
Python SupplyChainContract Wrapper  
↓  
Solidity Smart Contract  
↓  
Ethereum Blockchain (Ganache Testnet)

## Target Hybrid Architecture

Modern Web Frontend  
↓  
API Service Layer  
↓  
Blockchain Interaction Layer  
↓  
Smart Contract  
↓  
Blockchain Network

## Key Components

### Frontend
User interface that allows administrators and consumers to interact with the system.

### API Service Layer
Handles requests from the frontend and manages business logic before interacting with the blockchain.

### Blockchain Interaction Layer
Responsible for communicating with the smart contract and sending blockchain transactions.

### Smart Contract
Stores batch ownership, transfer records, and supply chain data on the blockchain.