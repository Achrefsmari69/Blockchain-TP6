import { ethers } from "ethers";
const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545", undefined, { cacheTimeout: -1 });
const alice = await provider.getSigner(0);
const bobAddr = (await provider.getSigner(1)).address;
const N = Number(process.argv[2] ?? 2);   

const debut = await provider.getBlockNumber();
await provider.send("evm_setAutomine", [false]);
for (let i = 0; i < N; i++) await alice.sendTransaction({ to: bobAddr, value: 1n });
console.log("Avant evm_mine, bloc courant :", await provider.getBlockNumber());

await provider.send("evm_mine", []);
const b = await provider.send("eth_getBlockByNumber", ["latest", false]);
console.log("Après evm_mine, bloc", parseInt(b.number, 16), "contient", b.transactions.length, "tx");
console.log("Blocs créés :", (await provider.getBlockNumber()) - debut);
await provider.send("evm_setAutomine", [true]);
