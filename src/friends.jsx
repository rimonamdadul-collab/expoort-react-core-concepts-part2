
import { useEffect, useState } from "react"


export default function Friends(){
      const [Friends,setFriends]=useState([])
        useEffect(()=>{
            fetch("https://jsonplaceholder.typicode.com/users")
            .then(res=> res.json())
            .then(data => setFriends(data))
        }
        ,[])
    return (
      
        <div className=""> 
             <h2>Friends:{Friends.length}</h2>
            {
                Friends.map(friend=> <friend friend={friend}></friend>)
            }
        </div>
    )
} 