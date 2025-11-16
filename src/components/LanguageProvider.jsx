import React, { useState } from 'react'
import { LanguageContext, LanguageUpdateContext } from './LanguageContext'
import { dictionary } from './dictionary'

const LanguageProvider = ({children}) => {
    const [language,setLanguage]=useState("en")
  return (
    <LanguageContext.Provider value={{language,dictionary}}>
        <LanguageUpdateContext.Provider value={{setLanguage}}>
            {children}
        </LanguageUpdateContext.Provider>
    </LanguageContext.Provider>
  )
}

export default LanguageProvider