import { useContext } from "react"
import { LanguageContext, LanguageUpdateContext } from "./LanguageContext"

export const useLanguage=()=>{
    return useContext(LanguageContext);
}

export const useSetLanguage=()=>{
    return useContext(LanguageUpdateContext)
}