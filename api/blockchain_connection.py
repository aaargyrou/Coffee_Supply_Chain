from web3 import Web3
from web3 import Web3, EthereumTesterProvider

# connect to a local in-memory Ethereum blockchain
w3 = Web3(EthereumTesterProvider())

def get_blockchain_status():
    return {
        "connected": w3.is_connected(),
        "block_number": w3.eth.block_number,
        "chain_id": w3.eth.chain_id
    }

def get_accounts():
    return w3.eth.accounts