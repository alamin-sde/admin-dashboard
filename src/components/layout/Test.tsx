import { useState } from "react";
import reactIcon from "../../assets/bulding.jpg"

const Test = () => {
    const [backgroundCol,setBackgroundCol]=useState('');
    const generateRandom=()=>{
        return Math.floor(Math.random()*255)
    }
    const handleClick=()=>{
        setBackgroundCol(`rgb(${generateRandom()} ${generateRandom()} ${generateRandom()})`)
    }
    console.log("col-->",backgroundCol)
    return (
        <div style={{backgroundColor:backgroundCol}}>
            <button onClick={handleClick}>click</button>

        </div>
    )
}
export default Test;