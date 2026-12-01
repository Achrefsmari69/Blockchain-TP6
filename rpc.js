import { ethers } from "ethers";
const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545", undefined, { cacheTimeout: -1 });
const alice = "0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266";
console.log("eth_chainId            ", await provider.send("eth_chainId", []));
console.log("eth_blockNumber        ", await provider.send("eth_blockNumber", []));
console.log("eth_getBalance         ", await provider.send("eth_getBalance", [alice, "latest"]));
console.log("eth_getTransactionCount", await provider.send("eth_getTransactionCount", [alice, "latest"]));
