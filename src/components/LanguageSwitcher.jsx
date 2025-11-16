import React from "react";
import { useSetLanguage } from "./hooks";

const LanguageSwitcher = () => {
  const { setLanguage } = useSetLanguage();

  return (
    <div style={{ marginBottom: "20px" }}>
      <button onClick={() => setLanguage("en")}>English</button>
      <button onClick={() => setLanguage("es")} style={{ marginLeft: 10 }}>Spanish</button>
      <button onClick={() => setLanguage("fr")} style={{ marginLeft: 10 }}>French</button>
    </div>
  );
};

export default LanguageSwitcher;
