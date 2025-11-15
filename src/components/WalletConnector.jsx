import React, { useState } from "react";
import { Web3Provider } from "ethers";

export default function WalletConnector() {
  const [address, setAddress] = useState(null);

  async function connectWallet() {
    if (!window.ethereum) {
      alert("Please install MetaMask!");
      return;
    }

    const provider = new Web3Provider(window.ethereum);
    const accounts = await provider.send("eth_requestAccounts", []);
    setAddress(accounts[0]);
  }

  return (
    <div>
      {address ? (
        <span>
          Connected: {address.slice(0, 6)}...{address.slice(-4)}
        </span>
      ) : (
        <button onClick={connectWallet}>Connect Wallet</button>
      )}
    </div>
  );
}
