## Plan: Wallet Gas Safety Checks

Add a **preflight transaction-cost check** so the app verifies the connected MetaMask wallet has enough ETH for both the **transfer amount** and the **gas fee** before sending. I recommend starting in `index.html`, then optionally extending the same pattern to the example scripts.

---

### **Steps**

#### **Phase 1 — Core balance + gas validation** *(blocks later steps)*
1. Use the existing `window.sendTransaction` flow in `c:\Users\ze\ethers_examples\index.html`.
2. Before sending, estimate:
   - gas usage
   - current gas/fee data
   - **total required cost = amount + estimated gas fee**
3. Replace the current simple balance check with a stronger one:
   - wallet balance must cover **full total cost**, not just the ETH amount.

#### **Phase 2 — User-facing safety feedback** *(depends on Phase 1)*
4. Add a small transaction summary in the form showing:
   - entered amount
   - estimated fee
   - total cost
   - available balance
5. Show clear warnings like:
   - “Insufficient balance for amount + gas”
   - “Estimating gas…”
6. Disable or warn before submit when the payment is likely to fail.

#### **Phase 3 — Keep estimates fresh** *(depends on Phase 1; parallel with docs/comments)*
7. Recalculate when:
   - recipient changes
   - amount changes
   - account changes
   - network changes
8. Add a small safety buffer to account for gas-price movement.

#### **Phase 4 — Extend to learning examples** *(optional)*
9. Mirror the pattern in:
   - `c:\Users\ze\ethers_examples\examples\3_send_signed_transaction.js`
10. Optionally explain contract-write gas estimation in:
   - `c:\Users\ze\ethers_examples\examples\4_write_contract.js`

#### **Phase 5 — Documentation / teaching updates** *(parallel with Phase 4)*
11. Add short comments explaining:
   - transfer value vs gas
   - gas estimate vs gas price
   - why a wallet can fail even if it has enough for the transfer amount alone
12. Optionally update `c:\Users\ze\ethers_examples\README.md`.

---

## Relevant files

- `c:\Users\ze\ethers_examples\index.html` — main MetaMask UI and best first target
- `c:\Users\ze\ethers_examples\examples\3_send_signed_transaction.js` — optional ETH transfer example update
- `c:\Users\ze\ethers_examples\examples\4_write_contract.js` — optional contract-write explanation
- `c:\Users\ze\ethers_examples\README.md` — optional docs note

---

## Verification

1. **Enough-balance test** on `http://localhost`:
   - connect MetaMask
   - confirm fee estimate and total cost appear
   - confirm transaction still sends normally

2. **Low-balance test**:
   - use a nearly empty testnet wallet
   - confirm the app warns and blocks the send early

3. **Edge cases**:
   - invalid address
   - zero/negative amount
   - network changes after estimate
   - user rejects MetaMask confirmation

---

## Decisions

- ✅ **Recommended first scope:** `index.html` only
- ✅ Keep it **testnet-focused** and beginner-friendly
- ✅ Prefer **ethers v6** patterns
- ❌ Exclude advanced features like gas sponsorship for now

---

## Further considerations

1. **Option A (recommended):** implement only in `index.html`
2. **Option B:** include `3_send_signed_transaction.js`
3. **Option C:** also cover `4_write_contract.js`

> The plan has been saved to `/memories/session/plan.md`.

If you want, the next step is to turn this into an implementation checklist or a spec for `index.html`.
