import { useEffect, useState } from "react"

function App() {
  const [currTime, setCurrTime]= useState(new Date());
  const days= ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursdy', 'Friday', 'Saturday']
  const months= ['January', 'Feburary', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
  useEffect(()=>{
    const timer= setInterval(() => {
      setCurrTime(new Date())
    }, 1000);
    return ()=> clearInterval(timer)
  },[])
  return (
    <>
      <h1>Digital Clock</h1>
      <div style={{textAlign: 'center', fontWeight: 'bold'}}>
        {(currTime.getHours()>12? currTime.getHours()-12: currTime.getHours())<10? `0${(currTime.getHours()>12? currTime.getHours()-12: currTime.getHours())}`:(currTime.getHours()>12? currTime.getHours()-12: currTime.getHours())} : {(currTime.getMinutes()>12? currTime.getMinutes()-12: currTime.getMinutes())<10? `0${(currTime.getMinutes()>12? currTime.getMinutes()-12: currTime.getMinutes())}`: currTime.getMinutes()>12? currTime.getMinutes()-12: currTime.getMinutes()} : {(currTime.getSeconds()>12? currTime.getSeconds()-12: currTime.getSeconds())<10? `0${(currTime.getSeconds()>12? currTime.getSeconds()-12: currTime.getSeconds())}`: (currTime.getSeconds()>12? currTime.getSeconds()-12: currTime.getSeconds())}
      </div>
      <div>{days[currTime.getDay()]}, {months[currTime.getMonth()]} {currTime.getDate()<10? `0${currTime.getDate()}`: currTime.getDate()}, {currTime.getFullYear()}</div>
    </>
  )
}

export default App
