import type { JSX } from "react"
import { useAppDispatch, useAppSelector } from "../../app/hooks"
import {
  toggleTheme,
  setLightTheme,
  setDarkTheme,
  setBackgroundColor,
  selectBackgroundColor,
  selectThemeMode,
} from "./themeSlice"
import styles from "./ThemeControls.module.css"

const presetColors = [
  { name: "Белый", value: "#ffffff" },
  { name: "Светло-серый", value: "#f0f0f0" },
  { name: "Голубой", value: "#e6f3ff" },
  { name: "Зеленый", value: "#e8f5e9" },
  { name: "Персиковый", value: "#fff4e6" },
  { name: "Лавандовый", value: "#f3e5f5" },
]

export const ThemeControls = (): JSX.Element => {
  const dispatch = useAppDispatch()
  const backgroundColor = useAppSelector(selectBackgroundColor)
  const themeMode = useAppSelector(selectThemeMode)

  const handleColorChange = (color: string) => {
    dispatch(setBackgroundColor(color))
  }

  return (
    <div className={styles.container}>
      <h3>Управление темой</h3>

      <div className={styles.row}>
        <button
          className={`${styles.button} ${themeMode === "light" ? styles.active : ""}`}
          onClick={() => dispatch(setLightTheme())}
        >
          ☀️ Светлая
        </button>
        <button
          className={`${styles.button} ${themeMode === "dark" ? styles.active : ""}`}
          onClick={() => dispatch(setDarkTheme())}
        >
          🌙 Тёмная
        </button>
        <button
          className={styles.button}
          onClick={() => dispatch(toggleTheme())}
        >
          🔄 Переключить
        </button>
      </div>

      <div className={styles.row}>
        <label htmlFor="colorPicker" className={styles.label}>
          Выберите цвет фона:
        </label>
        <input
          id="colorPicker"
          type="color"
          value={backgroundColor}
          onChange={e => {
            handleColorChange(e.target.value)
          }}
          className={styles.colorPicker}
        />
      </div>

      <div className={styles.presetColors}>
        {presetColors.map(color => (
          <button
            key={color.value}
            className={styles.colorButton}
            style={{ backgroundColor: color.value }}
            onClick={() => {
              handleColorChange(color.value)
            }}
            title={color.name}
          >
            <span className={styles.colorButtonText}>{color.name}</span>
          </button>
        ))}
      </div>

      <div className={styles.info}>
        <p>
          Текущий режим:{" "}
          <strong>
            {themeMode === "custom"
              ? "Пользовательский"
              : themeMode === "light"
                ? "Светлая тема"
                : "Тёмная тема"}
          </strong>
        </p>
        <p>
          Цвет фона: <code>{backgroundColor}</code>
        </p>
      </div>
    </div>
  )
}
