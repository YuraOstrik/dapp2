import { useState, useEffect } from 'react'
import web3 from './lib/web3';
import counterContract from './contracts/counter-contract';

function App() {
  const [account, setAccount] = useState('');
  const [counter, setCounter] = useState('');
  const [value, setValue] = useState(0);

  const getCounter = async () => {
    const result = await counterContract.methods.getCounter().call();
    setCounter(result);
  }

  const setCount = async (e) => {
    e.preventDefault();
    await counterContract.methods.setCounter(value).send({ from: account });
    getCounter();
  }

  const getNextValue_click = async () => {
    await counterContract.methods.next().send({ from: account });
    getCounter();
  }

  useEffect(() => {
    const loadAccounts = async (params) => {
      const accounts = await web3.eth.getAccounts();
      if (accounts.length > 0) {
        setAccount(accounts[0])
      }
    }
    loadAccounts();
    getCounter();

    const handleChangedAccount = (accounts) => {
      setAccount(accounts[0]);
    }
    window.ethereum.on("accountsChanged", handleChangedAccount)

    return () => {
      window.ethereum.removeListener("accountsChanged", handleChangedAccount);
    }

  }, [])
  return (
    <>
      <div>
        <h1>Account: {account}</h1>
        <h3>Stored counter: {counter}</h3>
        <form onSubmit={setCount}>
          <input type="number" onChange={(e) => setValue(e.target.value)} placeholder='Set new value' />
          <button type="submit">Set count</button>
        </form>
        <button onClick={getNextValue_click}>Next value</button>
      </div>
    </>
  )
}

export default App
