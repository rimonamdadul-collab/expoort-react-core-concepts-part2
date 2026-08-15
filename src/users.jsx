import { useEffect, useState } from "react"

export default function Users(){
    const [Users,setUsers]=useState([])
    useEffect(()=>{
        fetch('https://jsonplaceholder.typicode.com/users')
        .then(res=>res.json())
        .then(Data => setUsers(Data))
    }),[];
    return (
        <div>
            <h2>{Users.length}</h2>
        </div>
    )
}