const { ethers } = require("ethers");

const INFURA_ID = '853a10fc72a4470984b1436b96501aee'

const provider = new ethers.JsonRpcProvider(`https://eth-sepolia.g.alchemy.com/v2/jihlCuSnlUTF0WseuGrIh`)

const account1 = '0xb05C3088b88279698910344C9193d8924de44BA4' // Your account address 1
const account2 = '0x4a911771c8adaAa1B4697B6C6432Fe036A7E3e3d' // Your account address 2

const privateKey1 = 'a7ce120eeec92a142e7f30fedd52bfa08741654c64f1ec1183dc229b1edba9e1' // Private key of account 1
const wallet = new ethers.Wallet(privateKey1, provider)

const main = async () => {
    const senderBalanceBefore = await provider.getBalance(account1)
    const recieverBalanceBefore = await provider.getBalance(account2)

    console.log(`\nProvider: ${provider.name}`)
   // console.log(`\nProvider: ${provider._network.provider}`);
    console.log(`\nSender balance before: ${ethers.formatEther(senderBalanceBefore)}`)
    console.log(`reciever balance before: ${ethers.formatEther(recieverBalanceBefore)}\n`)
    console.log(`Sending 0.025 ETH...\n`)

    const tx = await wallet.sendTransaction({
        to: account2,
        value: ethers.parseEther("0.025")
    })

    await tx.wait()
    console.log(tx)
    console.log(`\nSuccess !!\n`)

    const senderBalanceAfter = await provider.getBalance(account1)
    const recieverBalanceAfter = await provider.getBalance(account2)

    console.log(`\nSender balance after: ${ethers.formatEther(senderBalanceAfter)}`)
    console.log(`reciever balance after: ${ethers.formatEther(recieverBalanceAfter)}\n`)
}

main()