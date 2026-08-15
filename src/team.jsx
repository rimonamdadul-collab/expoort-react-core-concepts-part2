import { useState } from "react"

export default function Team(){
    const TeamStyle={
        border:"2px solid purple",
        margin:'15px',
        padding:'15px',
        borderRadius:'15px'
    }
     const [team,setTeam]=useState(0);
     const hanleAdd=()=>{
        setTeam(team+1)
     }
     const handleRemove=()=>{
        setTeam(team-1)
     }
    return(
        <div style={TeamStyle}>
            <h2>Players:{team}</h2>
            <button onClick={hanleAdd}>Add</button>
            <button onClick={handleRemove}>Remove</button>
        </div>
    )
}