import { useDispatch, useSelector } from "react-redux"
import { decrement, increment, incrementByAmount, reset } from "./redux/counterSlice"
import { useState } from "react"

function App() {
  
  const [amount,setAmount] = useState(0)
  const {count} = useSelector(state=>state.counterReducer)
  const dispatch = useDispatch()

  const handleIncrementAmount = () => {
    if(amount){
      // dispatch action
      dispatch(incrementByAmount(+amount))
    }else{
      alert("Please enter a valid amount")
    }
  }
  return (
    <>
      <div className="d-flex justify-content-center align-items-center vh-100 bg-white text-black">
      <div className="card p-4 border border-3 border-dark rounded" style={{ minWidth: '300px' }}>
        <h1 className="text-center mb-4 text-primary">Counter App</h1>
        <div className="display-1 text-center mb-4 card p-4 border border-3 rounded">{count}</div>

        <div className="d-flex justify-content-between mb-3">
          <button className="btn btn-warning" onClick={()=>dispatch(decrement())} >Decrement</button>
          <button className="btn btn-danger" onClick={()=>dispatch(reset())} >Reset</button>
          <button className="btn btn-success" onClick={()=>dispatch(increment())} >Increment</button>
        </div>

        <div className="d-flex">
          <input
          onChange={e=>setAmount(e.target.value)}
            type="input"
            className="form-control me-2"
            placeholder="Enter the amount..."
            
          />
          <button onClick={handleIncrementAmount} className="btn btn-primary" >
            Increment by Amount
          </button>
        </div>
      </div>
    </div>
  
    </>
  )
}

export default App
