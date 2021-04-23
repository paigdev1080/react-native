import React, { createContext, useContext } from 'react'

type ContextProps = {
  darkMode?: boolean
  viewer?: Api.Viewer
}

const AppContext = createContext<ContextProps>({})

type AppProviderProps = ContextProps & {
  children: JSX.Element | JSX.Element[]
}

export const AppProvider = ({ children, darkMode, viewer }: AppProviderProps) => (
  <AppContext.Provider value={{ darkMode, viewer }}>{children}</AppContext.Provider>
)

AppProvider.defaultProps = {
  darkMode: undefined,
  viewer: undefined,
}

export const useApp = () => useContext(AppContext)
