import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

import ParentHomePage from "./combinedComponents/ParentHomePage";

import "./App.css";

function App() {
  const [detailedChat, setDetailedChat] = useState(null);
  const [leftBarItems, setLeftBarItems] = useState(null);
  const [myProfile, setMyProfile] = useState(false);
  const [mediaMode, setMediaMode] = useState(true); //private == true

  const navigate = useNavigate();
  const hasCheckedReload = useRef(false);

  useEffect(() => {
    if (hasCheckedReload.current) return;
    hasCheckedReload.current = true;

    const navigation = performance.getEntriesByType("navigation")[0];

    if (navigation?.type === "reload" && window.location.pathname !== "/") {
      navigate("/", { replace: true });
    }
  }, [navigate]);

  // const currentUser =
  //   new URLSearchParams(window.location.search).get("user") === "Pradeep"
  //     ? "Pradeep"
  //     : "Dibya";
  const currentUser = "Pradeep";

  const isLoggedin = false;

  return (
    <>
      <ParentHomePage
        currentUser={currentUser}
        detailedChat={detailedChat}
        setDetailedChat={setDetailedChat}
        myProfile={myProfile}
        setMyProfile={setMyProfile}
        leftBarItems={leftBarItems}
        setLeftBarItems={setLeftBarItems}
        mediaMode={mediaMode}
        setMediaMode={setMediaMode}
        isLoggedin={isLoggedin}
      />
    </>
  );
}

export default App;
