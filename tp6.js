import { ethers } from "ethers";
const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545", undefined, { cacheTimeout: -1 });
const alice = await provider.getSigner(0);
const bob = ethers.Wallet.createRandom().connect(provider);
console.log("Clé privée de Bob (pour MetaMask) :", bob.privateKey);
console.log("Adresse de Bob :", bob.address);

const avant = await provider.getBalance(alice.address);
console.log("Nonce Alice avant :", await provider.getTransactionCount(alice.address));

const tx = await alice.sendTransaction({ to: bob.address, value: ethers.parseEther("1.5") });
const recu = await tx.wait();
console.log("Bloc", recu.blockNumber, "Gaz", recu.gasUsed);
console.log("Solde Bob :", ethers.formatEther(await provider.getBalance(bob.address)));
console.log("Nonce Alice après :", await provider.getTransactionCount(alice.address));


const apres = await provider.getBalance(alice.address);
const perte = avant - apres;
const frais = recu.gasUsed * recu.gasPrice;
console.log("Alice a perdu :", ethers.formatEther(perte), "ETH");
console.log("dont frais    :", ethers.formatEther(frais), "ETH (", recu.gasUsed, "gaz x", ethers.formatUnits(recu.gasPrice, "gwei"), "gwei )");
