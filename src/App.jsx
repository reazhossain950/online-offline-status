import { useState } from "react";
import "./App.css";


function App() {
  const [isOnline, setIsOnline] = useState(true)
  const handleOnlineOffline =()=>{
    setIsOnline(!isOnline)
  }
  return (
    <>
      <h1>React Online Offline Status...</h1>
      {isOnline  ?<h2 className="online">You are Online✅  </h2> : <h2 className="offline">You are Offline ❌</h2> }
     

      <button onClick={handleOnlineOffline}> {isOnline? 'Offline' : 'Online'}</button>

    </>
  );
}

export default App;
