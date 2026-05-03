---
name: metamask-debugging
description: Diagnose and explain MetaMask connection, provider injection, network, account, and transaction issues in the `ethers_examples` repo.
---

# MetaMask Debugging

Use this skill to troubleshoot MetaMask issues in the `ethers_examples` workspace, especially in `index.html` and `examples/Metamask1.js`.

## Use this skill when
- MetaMask is not detected
- `window.ethereum` is `undefined`
- the wallet popup does not appear
- account access is rejected or unavailable
- the wrong network is selected
- transactions fail, stay pending, or show confusing errors
- the page is opened with `file://` instead of `http://localhost`

## Repository context
- Install dependencies with `npm install`
- Run Node examples with `node examples/[filename].js`
- Browser wallet examples require a **local web server** and MetaMask extension
- Prefer **ethers v6** syntax such as `ethers.BrowserProvider`
- Prefer **Sepolia** over deprecated networks like **Kovan**

## Set up launch.json fonfiguration file  
- Use a local server such as `http://localhost:3000`
- Set up launch.json debug configuration file correctly for the web server and Brave Brover where Metamask extension is installed. 

## Core debugging checks
1. **Check the page URL**
   - MetaMask is often blocked on `file://`
   - Use a local server such as `http://localhost:3000`

2. **Check provider injection**
   ```js
   console.log(window.ethereum);
   console.log(window.ethereum?.isMetaMask);
   console.log(window.ethereum?.providers);
   ```

3. **Pick the actual MetaMask provider**
   ```js
   function getMetaMaskProvider() {
     const { ethereum } = window;
     if (ethereum?.isMetaMask) return ethereum;
     if (window.ethereum?.providers?.length) {
       return window.ethereum.providers.find(p => p.isMetaMask);
     }
     return null;
   }
   ```

4. **Request accounts and inspect chain**
   ```js
   await window.ethereum.request({ method: 'eth_requestAccounts' });
   await window.ethereum.request({ method: 'eth_accounts' });
   await window.ethereum.request({ method: 'eth_chainId' });
   ```

5. **Verify the ethers setup**
   - `provider = new ethers.BrowserProvider(ethereumProvider)`
   - `signer = await provider.getSigner()`
   - confirm the selected account and balance render in the UI

6. **Listen for wallet changes**
   ```js
   ethereum.on('accountsChanged', accounts => console.log(accounts));
   ethereum.on('chainChanged', chainId => console.log(chainId));
   ```

## Common issues and fixes
| Problem | Likely cause | Fix |
|---|---|---|
| MetaMask not detected | Extension missing or blocked on `file://` | Install/enable MetaMask and run on `localhost` |
| No accounts returned | Wallet locked or access not approved | Unlock MetaMask and reconnect |
| Wrong network | Wallet on an unexpected chain | Switch to Sepolia or the intended network |
| Transaction fails | Low balance, user rejection, or bad address | Check balance, confirm popup, validate address |
| Multiple providers present | Another wallet injected first | Explicitly select MetaMask with `getMetaMaskProvider()` |

## Teaching rules
- Explain terms like **provider**, **signer**, **chain ID**, and **transaction hash** in beginner language.
- Keep fixes small and tied to the actual file being debugged.
- Add concise inline comments rather than large comment blocks when editing code.
- Do not claim the issue is fixed unless the relevant behavior has been verified.
- Explain the differences about checking ETH balances vs token balances if relevant.
- Explain the differences about sending an ETH transaction vs sending a token transaction if relevant.
- Explain the differences between `window.ethereum` and `ethers.BrowserProvider` if relevant.

## Good troubleshooting flow
1. Reproduce the issue.
2. Check `window.ethereum` and the page URL.
3. Confirm account access and network.
4. Inspect console errors and show a user-friendly explanation.
5. Make the smallest root-cause fix.
6. Re-test the connection or transaction flow.

## Example prompts
- Diagnose why MetaMask is not detected in `index.html`.
- Add debugging logs to the MetaMask connect flow.
- Explain why `window.ethereum` is undefined in the browser.
- Update the app to handle multiple injected wallet providers safely.
- Help me test the MetaMask example on Sepolia.
