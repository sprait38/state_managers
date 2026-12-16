import type { AppStore } from "../../app/store"
import { makeStore } from "../../app/store"
import type { ThemeSliceState } from "./themeSlice"
import {
  selectAccentColor,
  selectBackgroundColor,
  selectTextColor,
  selectThemeMode,
  setBackgroundColor,
  setCustomTheme,
  setDarkTheme,
  setLightTheme,
  toggleTheme,
} from "./themeSlice"

type LocalTestContext = {
  store: AppStore
}

describe("theme reducer", () => {
  beforeEach<LocalTestContext>(context => {
    const initialState: ThemeSliceState = {
      mode: "light",
      backgroundColor: "#ffffff",
      textColor: "#000000",
      accentColor: "rgb(112, 76, 182)",
    }

    context.store = makeStore({ theme: initialState })
  })

  it("should handle setLightTheme and setDarkTheme", ({
    store,
  }: LocalTestContext) => {
    store.dispatch(setDarkTheme())
    expect(selectThemeMode(store.getState())).toBe("dark")
    expect(selectBackgroundColor(store.getState())).toBe("#1a1a1a")
    expect(selectTextColor(store.getState())).toBe("#ffffff")

    store.dispatch(setLightTheme())
    expect(selectThemeMode(store.getState())).toBe("light")
    expect(selectBackgroundColor(store.getState())).toBe("#ffffff")
    expect(selectTextColor(store.getState())).toBe("#000000")
  })

  it("should toggle between light and dark themes", ({
    store,
  }: LocalTestContext) => {
    store.dispatch(toggleTheme())
    expect(selectThemeMode(store.getState())).toBe("dark")

    store.dispatch(toggleTheme())
    expect(selectThemeMode(store.getState())).toBe("light")
  })

  it("should switch to custom mode on setBackgroundColor and keep accent color", ({
    store,
  }: LocalTestContext) => {
    const accentColorBefore = selectAccentColor(store.getState())

    store.dispatch(setBackgroundColor("#e6f3ff"))

    expect(selectThemeMode(store.getState())).toBe("custom")
    expect(selectBackgroundColor(store.getState())).toBe("#e6f3ff")
    expect(selectAccentColor(store.getState())).toBe(accentColorBefore)
  })

  it("should apply custom theme colors", ({ store }: LocalTestContext) => {
    store.dispatch(
      setCustomTheme({
        backgroundColor: "#222222",
        textColor: "#eeeeee",
        accentColor: "#ff8800",
      }),
    )

    expect(selectThemeMode(store.getState())).toBe("custom")
    expect(selectBackgroundColor(store.getState())).toBe("#222222")
    expect(selectTextColor(store.getState())).toBe("#eeeeee")
    expect(selectAccentColor(store.getState())).toBe("#ff8800")
  })
})
