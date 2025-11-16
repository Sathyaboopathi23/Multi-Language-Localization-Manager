import React from "react";
import LanguageProvider from "./components/LanguageProvider.jsx";
import LanguageSwitcher from "./components/LanguageSwitcher.jsx";
import TranslatedText from "./components/TranslatedText.jsx";

const App = () => {
  return (
    <LanguageProvider>
      <div style={{ padding: "20px" }}>
        <LanguageSwitcher />
        <TranslatedText />
      </div>
   </LanguageProvider>
  );
};

export default App;
