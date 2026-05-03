import { ethers } from "https://cdn.jsdelivr.net/npm/ethers@6.13.4/dist/ethers.umd.min.js";

// Request MetaMask connection
async function connectMetaMask() {
  if (window.ethereum) {
    try {
      // Request account access
      // Returns an array of connected wallet addresses (e.g., ["0x123...", "0x456..."]).
      const accounts = await window.ethereum.request({ method: "eth_requestAccounts" }); 


      // Create ethers provider from MetaMask
      const provider = new ethers.BrowserProvider(window.ethereum);

      // Get the signer (connected wallet)
      const signer = await provider.getSigner();
      //const address = await provider.getAddress();

    // Get network
    const network = await provider.getNetwork();
    console.log("Network:", network.name);

    // Get balance
    for (let i = 0; i < accounts.length; i++) {
        const balance = await provider.getBalance(accounts[i]);
        console.log('Balance of account:${i}', ethers.formatEther(balance));
    }
    
    // Get block
    const block = await provider.getBlock("latest");
    console.log("Latest Block:", block.number);

      console.log("Connected Accounts:", provider.listAccounts());
      console.log("Connected Account:", accounts[0]);
      console.log("Connected Account:", accounts[1]);
      console.log("Number of accounts:", accounts.length);
      console.log("Signer Address:", signer.address);
      console.log("Signer Provider:", signer.provider);
      //console.log("Signer Address:", address);

      return { account: accounts[0], provider, signer }; 
	/ *returns an object with three properties:
	1. account: The first Ethereum address from the connected wallet (e.g., MetaMask).
	2. provider: A connection to the Ethereum network via the user's wallet (e.g., MetaMask's provider).
	3. signer: The wallet's signer, used to sign transactions and interact with smart contracts.
	*/
    } catch (error) {
      console.error("Error connecting MetaMask:", error);
    }
  } else {
    console.error("MetaMask not detected!");
  }
}

// Call the function
connectMetaMask();