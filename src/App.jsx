
import './App.css'
import Counter from './counter'
import Friends from './friends'
import Team from './team'
import Users from './users'




function App() {

 

  function hadleClick(){
     alert('button Clicked')
  }
  const hadleClick2=()=>{
    alert("Clicked")
  }
  const addtoFive=(num)=>{
    alert(num+4)
  }
  return (
    <>
     
      <h3>React Core Concepts2</h3>
      <Friends></Friends>
      <Users></Users>
      <Team></Team> 
      <Counter></Counter>
      <button onClick={hadleClick}>Clicke Me</button>
      <button onClick={hadleClick2}>Clicke2</button>
      <button onClick={()=>{alert('third click')}}>Click 3</button>
 
      <button onClick={()=> {addtoFive(4)}}>add five</button>
    </>
  )
}

export default App
