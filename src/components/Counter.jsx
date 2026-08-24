import { useSelector, useDispatch } from 'react-redux'
import { increment, decrement, reset } from '../redux/slices/counterSlice'

export default function Counter() {
  const count = useSelector((state) => state.counter.value)
  const dispatch = useDispatch()

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>Лічильник Redux Toolkit</h2>
      <h1>{count}</h1>
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
        <button onClick={() => dispatch(increment())}>+1</button>
        <button onClick={() => dispatch(decrement())}>-1</button>
        <button onClick={() => dispatch(reset())}>Скинути</button>
      </div>
    </div>
  )
}
