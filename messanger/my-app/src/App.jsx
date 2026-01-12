import "./css/App.css";
import "./css/Login.css";
import "./css/Chats.css";
import Loggin from "./pages/Login";
import Chats from "./pages/Chats";
import { useState } from "react";


function App() {
  const [showChat, setShowChat] = useState('');
  return (
    <>
      {!showChat && <Loggin openChats={setShowChat}/>}
      {showChat && <Chats user={showChat}/>}
    </>
  );
}

export default App;
