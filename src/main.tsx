
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider } from './components/themeContext/ThemeProvider.tsx'
import ThemeProvider2 from './components/themeContext2/ThemeProvider2.tsx'

createRoot(document.getElementById('root')!).render(
  <ThemeProvider2> 
  <ThemeProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </ThemeProvider>
  </ThemeProvider2> 
)


/*
<ThemeProvider>
  <App />                      // <App /> Это то же самое, что children={<App />}
</ThemeProvider>

или так: <ThemeProvider children={<App />} />

🔹Что это значит

ThemeProvider — это компонент-провайдер.

Проп children — это вложенный контент, который этот компонент оборачивает.

<App /> передан как значение пропса children.

🔹 Итог

Да, <App /> — это дочерний компонент ThemeProvider.
ThemeProvider просто оборачивает его своим контекстом, чтобы <App /> и все его потомки могли пользоваться ThemeContext.
*/