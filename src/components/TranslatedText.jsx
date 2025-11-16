import React from "react";
import { useLanguage } from "./hooks";

const TranslatedText = () => {
  const { language, dictionary } = useLanguage();

  return (
    <div>
      <h2>{dictionary[language].greeting}</h2>
      <p>{dictionary[language].welcome}</p>
    </div>
  );
};

export default TranslatedText;
