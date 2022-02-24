import React, { createContext, useContext, useMemo } from 'react'

type ContextProps = {
  darkMode?: boolean
  viewer?: Api.Viewer
}

const AppContext = createContext<ContextProps>({})

type AppProviderProps = ContextProps & {
  children: JSX.Element | JSX.Element[]
}

export function AppProvider({ children, darkMode, viewer }: AppProviderProps) {
  const value = useMemo(() => ({ darkMode, viewer }), [darkMode, viewer])

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

AppProvider.defaultProps = {
  darkMode: undefined,
  viewer: undefined,
}

export const useApp = () => useContext(AppContext)
