# Ethers.js Examples Workspace Instructions

## Overview
This workspace contains educational examples for interacting with Ethereum using ethers.js v6.16.0. It demonstrates a learning progression from read-only operations to signed transactions and browser wallet integration.

## Build & Run
- Install dependencies: `npm install`
- Run Node.js examples: `node examples/[filename].js`
- Test browser integration: Open `index.html` in browser with MetaMask extension
- No build step required; direct execution
- A running local web server is required

## Architecture
Three-tier learning progression:
1. **Read-Only**: Provider-based queries (accounts, contracts)
2. **Signed Transactions**: Private key wallet operations
3. **Browser Wallets**: MetaMask integration with BrowserProvider

Key boundary: Provider (read) vs Signer (read + write).

## Conventions
- Numbered example files (1_accounts.js, 2_read_smart_contract.js, etc.)
- Async `main()` function pattern with self-invocation
- Hardcoded constants at file top (replace with your values)
- ES6 modules in browser scripts via CDN

## Pitfalls
- **Deprecated Kovan testnet**: Update to Sepolia or other active networks
- **Exposed API keys**: Use environment variables for Infura keys
- **API inconsistencies**: Prefer ethers v6 syntax (JsonRpcProvider over providers.JsonRpcProvider)
- **MetaMask timing**: Check `window.ethereum` availability before use
- **Empty files**: Some examples are placeholders
- **Metamask extension**: is blocked by modern browsers on file URLs to prevent exploits, you need to run a local seb server. 
- **Not enough gas **: Not enough gas to pay for the transaction

## Key Files
- [1_accounts.js](examples/1_accounts.js) - Balance queries template
- [2_read_smart_contract.js](examples/2_read_smart_contract.js) - Contract read operations
- [3_send_signed_transaction.js](examples/3_send_signed_transaction.js) - Wallet signing pattern
- [4_write_contract.js](examples/4_write_contract.js) - Contract write operations
- [index.html](index.html) - MetaMask testing interface
- [Metamask1.js](examples/Metamask1.js) - Browser wallet integration with detailed comments

## Documentation
See [README.md](README.md) for command examples and setup instructions.

## Related Customizations
- `metamask-debugging` skill for wallet detection, `window.ethereum`, localhost troubleshooting, and transaction debugging
- `Ethers Tutor` agent for explaining `examples/*.js` and adding learning comments
- `Solidity Setup Guide` agent for VS Code Solidity extensions, Hardhat/Foundry setup, compiler configuration, and local/testnet workflows
- Prompt or agent for Sepolia/testnet migration assistance