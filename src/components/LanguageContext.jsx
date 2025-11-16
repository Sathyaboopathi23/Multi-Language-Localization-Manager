import { createContext } from "react";

export const LanguageContext = createContext({
    language: "en",
    dictionary: {},
});

export const LanguageUpdateContext = createContext({
    setLanguage: () => {},
});
