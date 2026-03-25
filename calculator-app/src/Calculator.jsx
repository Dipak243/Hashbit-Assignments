import React, { useState } from "react";

function Calculator() {

  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState("");

  const calculate = (type) => {

    let a = Number(num1);
    let b = Number(num2);

    if(type === "add") setResult(a + b);
    if(type === "sub") setResult(a - b);
    if(type === "mul") setResult(a * b);
    if(type === "div") setResult(a / b);

  };

  return (
    <div style={{textAlign:"center", marginTop:"50px"}}>

      <h2>Calculator</h2>

      <input
        type="number"
        placeholder="First Number"
        onChange={(e)=>setNum1(e.target.value)}
      />

      <br /><br />

      <input
        type="number"
        placeholder="Second Number"
        onChange={(e)=>setNum2(e.target.value)}
      />

      <br /><br />

      <button onClick={()=>calculate("add")}>Add</button>
      <button onClick={()=>calculate("sub")}>Subtract</button>
      <button onClick={()=>calculate("mul")}>Multiply</button>
      <button onClick={()=>calculate("div")}>Divide</button>

      <h3>Output: {result}</h3>

    </div>
  );
}

export default Calculator;