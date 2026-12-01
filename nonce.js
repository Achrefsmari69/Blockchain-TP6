// Question 2 : deux transactions avec le même nonce
import { ethers } from "ethers";
const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545", undefined, { cacheTimeout: -1 });
const alice = await provider.getSigner(0);
const dest = (await provider.getSigner(2)).address;
const gwei = (n) => ethers.parseUnits(String(n), "gwei");

await provider.send("evm_setAutomine", [true]);
await provider.send("evm_mine", []);

try {
  const nonce = await provider.getTransactionCount(alice.address);

  await (await alice.sendTransaction({ to: dest, value: 1n, nonce })).wait();
  try {
    await alice.sendTransaction({ to: dest, value: 2n, nonce });
  } catch (e) { console.log("Cas A - 2e tx rejetée :", e.info?.error?.message ?? e.shortMessage); }

  // Cas B : automine coupé -> même nonce, frais plus élevés => REMPLACE la 1re en mempool
  await provider.send("evm_setAutomine", [false]);
  const n2 = nonce + 1;
  const a = await alice.sendTransaction({ to: dest, value: 10n, nonce: n2,
    maxPriorityFeePerGas: gwei(1), maxFeePerGas: gwei(10) });
  const b = await alice.sendTransaction({ to: dest, value: 20n, nonce: n2,
    maxPriorityFeePerGas: gwei(3), maxFeePerGas: gwei(30) });   // > +10 % => accepté
  await provider.send("evm_mine", []);
  const blk = await provider.send("eth_getBlockByNumber", ["latest", false]);
  console.log("Cas B - tx dans le bloc :", blk.transactions);
  console.log("  1re tx (1 gwei)", a.hash, "->", blk.transactions.includes(a.hash) ? "incluse" : "remplacée");
  console.log("  2e  tx (3 gwei)", b.hash, "->", blk.transactions.includes(b.hash) ? "incluse" : "absente");
} finally {
  await provider.send("evm_setAutomine", [true]);   // toujours remettre l'automine
}