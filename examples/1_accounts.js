const { ethers } = require("ethers");

const INFURA_ID = '853a10fc72a4470984b1436b96501aee'
const provider = new ethers.JsonRpcProvider(`https://mainnet.infura.io/v3/${INFURA_ID}`)

const address = '0x73BCEb1Cd57C711feaC4224D062b0F6ff338501e'

const main = async () => {
    const balance = await provider.getBalance(address)
    console.log(`\nETH Balance of ${address} --> ${ethers.formatEther(balance)} ETH\n`)
}

main()

