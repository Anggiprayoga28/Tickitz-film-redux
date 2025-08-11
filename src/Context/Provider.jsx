import { useState } from 'react'
import { ThemeContext } from './ThemeContext'
import LandingPage from '../pages/Landing-Page'

const Provider = () => {
    const [theme, setTheme] = useState('light')

    return (
        <ThemeContext.Provider value={{theme, setTheme}}>
            <LandingPage/>
        </ThemeContext.Provider>
    )
}

export default Provider