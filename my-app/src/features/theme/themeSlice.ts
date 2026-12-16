import type { PayloadAction } from "@reduxjs/toolkit"
import { createAppSlice } from "../../app/createAppSlice"

export type ThemeMode = "light" | "dark" | "custom"
export type ThemeColor = string

export type ThemeSliceState = {
  mode: ThemeMode
  backgroundColor: string
  textColor: string
  accentColor: string
}

// Предопределенные темы
const lightTheme: ThemeSliceState = {
  mode: "light",
  backgroundColor: "#ffffff",
  textColor: "#000000",
  accentColor: "rgb(112, 76, 182)",
}

const darkTheme: ThemeSliceState = {
  mode: "dark",
  backgroundColor: "#1a1a1a",
  textColor: "#ffffff",
  accentColor: "rgb(156, 126, 222)",
}

const initialState: ThemeSliceState = lightTheme

export const themeSlice = createAppSlice({
  name: "theme",
  initialState,
  reducers: create => ({
    toggleTheme: create.reducer(state => {
      if (state.mode === "light") {
        return { ...darkTheme, mode: "dark" }
      } else {
        return { ...lightTheme, mode: "light" }
      }
    }),
    setLightTheme: create.reducer(() => {
      return { ...lightTheme, mode: "light" }
    }),
    setDarkTheme: create.reducer(() => {
      return { ...darkTheme, mode: "dark" }
    }),
    setCustomTheme: create.reducer(
      (
        state,
        action: PayloadAction<{
          backgroundColor: string
          textColor: string
          accentColor?: string
        }>,
      ) => {
        state.mode = "custom"
        state.backgroundColor = action.payload.backgroundColor
        state.textColor = action.payload.textColor
        state.accentColor = action.payload.accentColor ?? state.accentColor
      },
    ),
    setBackgroundColor: create.reducer(
      (state, action: PayloadAction<string>) => {
        state.backgroundColor = action.payload
        state.mode = "custom"
      },
    ),
  }),
  selectors: {
    selectTheme: theme => theme,
    selectBackgroundColor: theme => theme.backgroundColor,
    selectTextColor: theme => theme.textColor,
    selectAccentColor: theme => theme.accentColor,
    selectThemeMode: theme => theme.mode,
  },
})

export const {
  toggleTheme,
  setLightTheme,
  setDarkTheme,
  setCustomTheme,
  setBackgroundColor,
} = themeSlice.actions

export const {
  selectTheme,
  selectBackgroundColor,
  selectTextColor,
  selectAccentColor,
  selectThemeMode,
} = themeSlice.selectors
