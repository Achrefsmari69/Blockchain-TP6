// Question 3 : Bob envoie tout son solde
import { ethers } from "ethers";
const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545", undefined, { cacheTimeout: -1 });
const alice = await provider.getSigner(0);
const bob = ethers.Wallet.createRandom().connect(provider);
await (await alice.sendTransaction({ to: bob.address, value: ethers.parseEther("1.5") })).wait();
const solde = await provider.getBalance(bob.address);

try {   
  await bob.sendTransaction({ to: alice.address, value: solde });
} catch (e) { console.log("Refusé :", e.info?.error?.message ?? e.error?.message ?? e.shortMessage); }


const fee = await provider.getFeeData();
const gas = 21000n;
const value = solde - gas * fee.maxFeePerGas;
const r = await (await bob.sendTransaction({ to: alice.address, value, gasLimit: gas,
  maxFeePerGas: fee.maxFeePerGas, maxPriorityFeePerGas: fee.maxPriorityFeePerGas })).wait();
console.log("Corrigé : envoyé", ethers.formatEther(value), "ETH, bloc", r.blockNumber);
console.log("Reste chez Bob :", ethers.formatEther(await provider.getBalance(bob.address)), "ETH");
