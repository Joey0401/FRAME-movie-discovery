import {createContext,useContext,useEffect,useState} from 'react';
const C=createContext();
export function ThemeProvider({children}){const [theme,setTheme]=useState(()=>localStorage.getItem('frame-theme')||(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark')); useEffect(()=>{document.documentElement.dataset.theme=theme;localStorage.setItem('frame-theme',theme)},[theme]); return <C.Provider value={{theme,setTheme}}>{children}</C.Provider>}; export const useTheme=()=>useContext(C);
