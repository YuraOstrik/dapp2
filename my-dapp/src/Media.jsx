import { useEffect, useState } from "react";
import { ethers } from "ethers";
import ABI from "./contracts/abi/mediaStoreAbi.json";

const CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

export default function Media() {
  const [account, setAccount] = useState("");
  const [arts, setArts] = useState([]);
  const [name, setName] = useState("");
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    connectWallet();
  }, []);

  async function connectWallet() {
    if (!window.ethereum) {
      alert("Install MetaMask");
      return;
    }

    const [acc] = await window.ethereum.request({
      method: "eth_requestAccounts",
    });

    setAccount(acc);
    await loadArts();
  }

  async function loadArts() {
    const provider = new ethers.BrowserProvider(window.ethereum);
    const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, provider);
    const data = await contract.get_arts();
    setArts(data);
  }

  async function uploadArt() {
    if (!file || !name) {
      alert("Enter name and choose file");
      return;
    }

    try {
      setLoading(true);

      // ⚠️ УЧЕБНЫЙ CID (заглушка вместо IPFS)
      const fakeCid = "QmFakeCidForDemo123456789";

      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = new ethers.Contract(
        CONTRACT_ADDRESS,
        ABI,
        signer
      );

      const tx = await contract.new_art(fakeCid, name);
      await tx.wait();

      setName("");
      setFile(null);

      await loadArts();
    } catch (e) {
      console.error(e);
      alert("Transaction failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Media Gallery</h2>

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <button onClick={uploadArt} disabled={loading}>
        {loading ? "Adding..." : "Add"}
      </button>

      <hr />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 20,
        }}
      >
        {arts.map((art, index) => (
          <div
            key={index}
            style={{
              border: "1px solid #ccc",
              padding: 10,
              borderRadius: 8,
            }}
          >
            <div
              style={{
                height: 200,
                background: "#222",
                color: "#aaa",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              Image (IPFS)
            </div>

            <h4>{art.name}</h4>

            <p>Author: {art.creator.slice(0, 6)}...</p>

            <p>
              {new Date(
                Number(art.timestamp) * 1000
              ).toLocaleString()}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
