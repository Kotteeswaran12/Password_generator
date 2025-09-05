import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [lenght, setLenght] = useState(8)
  const [upper, setUpper] = useState(true)
  const [lower, setLower] = useState(true)
  const [number, setNumber] = useState(true)
  const [symbole, setSymbole] = useState(true)
  const [result, setResult] = useState("")


  const password = () => {
    let checked = "";
    if (upper) {checked += "ABCDEFGHIJKLMNOPQRSTUVWXYZ"}
    if (lower) {checked += "abcdefghijklmnopqrstuvwxyz"}
    if (number) {checked += "0123456789"}
    if (symbole) {checked += "!@#$%^&*+=-_"}
    let pass = ""
    for (let i = 0; i < lenght; i++) {
      const ran = Math.floor(Math.random() * checked.length);
      pass += checked[ran];
    }
    setResult(pass)
  } ;
    useEffect(()=>{
      password()
    },[""]);

  return (
    <>
      <div className="container">
        <h1>strong password generator</h1>
        <div className="input">
          <label htmlFor="lenght">Password Lenght</label>
          <input type="number" className='input' value={lenght} onChange={(e) => {
            setLenght(e.target.value)
          }} />
        </div>
        <div className="option">
          <input type="checkbox" id='upper' checked={upper} onClick={(e) => setUpper(e.target.checked)} />
          <label htmlFor="upper">Include UpperCase</label>
        </div>
        <div className="option">
          <input type="checkbox" id='lower' checked={lower} onClick={(e) => setLower(e.target.checked)} />
          <label htmlFor="lower">Include LowerCase</label>
        </div>
        <div className="option">
          <input type="checkbox" id='number' checked={number} onClick={(e) => setNumber(e.target.checked)} />
          <label htmlFor="number">Include NumberCase</label>
        </div>
        <div className="option">
          <input type="checkbox" id='symbole' checked={symbole} onClick={(e) => setSymbole(e.target.checked)} />
          <label htmlFor="symbole">Include Symbole</label>
        </div>

        <button className='generate' onClick={password}>Generate Password</button>
        <div className="result">
          <input type="text" readOnly value={result} />
          <button className='copy' onClick={() => {
            alert("Copied to Your Clipboad")
            navigator.clipboard.writeText(result);
          }}>Copy</button>
        </div>
      </div>
    </>
  )
}

export default App
