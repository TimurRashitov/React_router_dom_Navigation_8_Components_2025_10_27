import { useContext } from "react";
import ThemeContext2 from "./ThemeContext2";
import type { ThemeContextType2 } from "./ThemeContext2";

export default function useTheme(): ThemeContextType2 {
  const context2 = useContext(ThemeContext2);

  if(!context2) {
    throw new Error ("useTheme must be used whithin a ThemeProvider")
  }
  
  return context2;
}



/* 
🎯 Итого

Да, ты мог написать напрямую:

const { theme, toggleTheme } = useContext(ThemeContext2);

Но версия:

const { theme, toggleTheme } = useTheme();

— более профессиональная и чистая, особенно в больших проектах.

✅
Ты мог бы написать:

import { useContext } from "react";
import ThemeContext2 from "../themeContext/ThemeContext2";

🔹 const { theme, toggleTheme } = useContext(ThemeContext2);

и это работало бы точно так же.

❓ Так зачем тогда useTheme()?

Хук useTheme — это просто удобная обёртка вокруг useContext.
Он сделан для:

удобства

читаемости

единообразия

типизации

защиты от ошибок

📌 Пример useTheme() хука (скорее всего у тебя так)
import { useContext } from "react";
import ThemeContext2 from "./ThemeContext2";

export function useTheme() {
  return useContext(ThemeContext2);
}

✅ Чем удобно useTheme() по сравнению с useContext?
useContext(ThemeContext2)	                                 useTheme()
Нужно каждый раз импортировать сам контекст	               Импортируешь только хук
Легко ошибиться, если контекст переименован	               Более надёжно, скрывает детали
В компоненте больше "шумного" кода	                       Код чище и читается лучше
Нет кастомных проверок/логики	                             Можно добавить проверки, ошибки, подсказки TS
--------------------------------------------------------------------------------------------------------------------------------------------------

✅ Кратко
Вопрос	                           Ответ
Почему создаём кастомный хук	   Чтобы удобно и безопасно использовать контекст, не повторяя проверку
Почему в отдельном файле	       Чтобы использовать в любом месте приложения через импорт
Почему .ts	                       Хук не возвращает JSX, только данные → чистый TS

1️⃣ Зачем создавать кастомный хук useTheme

Когда мы работаем с контекстом:

const context = useContext(ThemeContext);


Нам каждый раз приходится писать проверку, что контекст существует:

if (!context) throw new Error("useTheme must be used inside ThemeProvider");


Если забудем, TS или React не дадут нам понятную ошибку.

Проверка нужна, чтобы не использовать контекст вне провайдера.

Кастомный хук решает эту проблему один раз и для всех компонентов:

import { useContext } from "react";
import ThemeContext from "./themeContext2";

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used inside ThemeProvider");
  return context;
};


Теперь в любом компоненте достаточно написать:

const { theme, toggleTheme } = useTheme();


Чисто, лаконично и безопасно

Не нужно повторять проверку в каждом компоненте

2️⃣ Почему файл называется .ts (а не .tsx)

Хук не содержит JSX — он просто возвращает объект или функции из контекста

Файлы с JSX обычно используют расширение .tsx

Файлы с чистым TypeScript (без JSX) используют .ts

То есть useTheme.ts только TypeScript-код, JSX не нужен → .ts идеально подходит.

*/