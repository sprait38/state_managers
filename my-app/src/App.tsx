import "./App.css"
import { useAppSelector } from "./app/hooks"
import { Counter } from "./features/counter/Counter"
import { Quotes } from "./features/quotes/Quotes"
import { ThemeControls } from "./features/theme/ThemeControls"
import {
  selectBackgroundColor,
  selectTextColor,
  selectAccentColor,
} from "./features/theme/themeSlice"
import logo from "./logo.svg"

export const App = () => {
  const backgroundColor = useAppSelector(selectBackgroundColor)
  const textColor = useAppSelector(selectTextColor)
  const accentColor = useAppSelector(selectAccentColor)

  return (
    <div
      className="App"
      style={{
        backgroundColor,
        color: textColor,
        transition: "background-color 0.3s ease, color 0.3s ease",
      }}
    >
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <Counter />

        {/* Добавляем компонент управления темой */}
        <ThemeControls />

        <p>
          Edit <code>src/App.tsx</code> and save to reload.
        </p>
        <Quotes />
        <span>
          <span>Learn </span>
          <a
            className="App-link"
            href="https://reactjs.org"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: accentColor }}
          >
            React
          </a>
          <span>, </span>
          <a
            className="App-link"
            href="https://redux.js.org"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: accentColor }}
          >
            Redux
          </a>
          <span>, </span>
          <a
            className="App-link"
            href="https://redux-toolkit.js.org"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: accentColor }}
          >
            Redux Toolkit
          </a>
          <span>, </span>
          <a
            className="App-link"
            href="https://react-redux.js.org"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: accentColor }}
          >
            React Redux
          </a>
          ,<span> and </span>
          <a
            className="App-link"
            href="https://reselect.js.org"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: accentColor }}
          >
            Reselect
          </a>
        </span>
      </header>
    </div>
  )
}
