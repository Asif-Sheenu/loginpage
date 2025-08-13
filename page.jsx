import axios from "axios";
import React, { useEffect } from "react";
import { useState } from "react";

function Page(){


    const[sat,setsat]=useState([])

useEffect(()=>{

 axios("https://jsonplaceholder.typicode.com/users")
        .then(res=> setsat(res.data))
        
}, [])
    
        

    return(
        <>
       
<ul>
     <h1>WELCOME USER</h1>
{sat.map((value,index)=>(
    <li key={value.id}> {value.name}</li>
))}
</ul>
        
        
       
        </>
    )
}

export default Page