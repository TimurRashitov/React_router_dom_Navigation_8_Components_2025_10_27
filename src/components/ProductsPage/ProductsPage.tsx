import { useEffect, useState, type JSX } from "react";
import styles from "./ProductsPage.module.css"
import type Product from "./types/Product";      /* импорт interface Product*/
import { Link } from "react-router-dom";
import useTheme2 from "../themeContext2/useTheme2";

export default function ProductsPage(): JSX.Element {
  const {theme, toggleTheme} = useTheme2();
    const [products, setProducts] = useState<Product[]>([])   /* useState<Product[]>([]) означает «создай состояние, которое хранит массив пользователей (Product[]) и начни с пустого массива». */
    async function loadProducts(): Promise<void> {
        const response = await fetch("https://fakestoreapi.com/products");
        const arr = await response.json();
        setProducts(arr);
    }
    useEffect(() => {
        loadProducts()
    }, [])

    return (
        <div className={`${styles.div_Products} ${theme === "hell" ? styles.lightBlue : styles.yellow}`}>
           <button type="button" className={styles.btn_toggleTheme} onClick={toggleTheme}> Переключить тему</button>
            <ul className={styles.list}>
                {products.map((element) => (
                    <li key={element.id} className={styles.listElement}>
                        <div>Название: {element.title}</div>
                        <div>Цена: {element.price}</div>
                        <div>Описание: {element.description}</div>
                        <div>Категория: {element.category}</div>
                        <div>Рейтинг: {element.rating.rate}</div>
                        <div>Количество: {element.rating.count}</div>
                        <div><img src={element.image} alt="productFoto" className={styles.imageCSS}/></div>
                        <Link to={String(element.id)}>К продукту</Link>      {/* лучше сделать относительный путь с /products: <Link to={`/products/${element.id}`}>К продукту</Link>  */}
                    </li>
                ))}
            </ul>    
        </div>
    )
}

/* ✨ Итого в одном предложении:

Этот код перебирает все продукты из состояния products, и для каждого из них создаёт карточку (<li>) со всеми данными и ссылкой на страницу этого продукта.

🔍 Что тут происходит по частям:
1. useState<Product[]>([])

useState — это функция из React, которая создаёт переменную состояния и функцию для её обновления.

В скобках ([]) — начальное значение состояния.

Здесь это пустой массив, т.к. продуктов сначала нет.

<Product[]> — это TypeScript-дженерик, который говорит, что состояние будет массивом объектов типа Product.
👉 То есть:
useState<Product[]>([]) означает «создай состояние, которое хранит массив продуктов (Product[]) и начни с пустого массива». */

/* 💡 Общая идея
1️⃣ Этот блок:

<div>
  <ul>
    {products.map((element) => (
      <li key={element.id}> ... </li>
    ))}
  </ul>
</div>

— рисует список пользователей, проходясь по массиву users, который ты загрузил из API.

2️⃣ {products.map((element) => (...))}

products — это массив продуктов из useState.

.map() — стандартный метод JavaScript, который преобразует каждый элемент массива в другой (в нашем случае — в JSX-разметку).

(element) => (...) — стрелочная функция, которая для каждого пользователя возвращает JSX <li>...</li>.

👉 То есть:
если products содержит 5 объектов, то map создаст 5 элементов <li> — по одному на каждый продукт.

3️⃣ Сам элемент списка:

<li key={element.id}>
  ...
</li>

<li> — элемент списка.
key={element.id} — уникальный ключ для React, чтобы он понимал, какой элемент списка какой записи соответствует при обновлении (важно для производительности и корректного рендера).

4️⃣ Внутри каждого <li> ты выводишь данные продукта:

 <div>Название: {element.title}</div>
 <div>Цена: {element.price}</div>
 <div>Описание: {element.description}</div>
 <div>Категория: {element.category}</div>
 <div>Рейтинг: {element.rating.rate}</div> <div>Количество: {element.rating.count}</div>
 <div><img src={element.image} alt="productFoto" className={styles.imageCSS}/></div>
 <Link to={String(element.id)}>К продукту</Link> 

Каждая строчка — это <div> с текстом.
В фигурных скобках {...} ты вставляешь переменные из JS.
Например, {user.username} подставит ник конкретного пользователя.

5️⃣ Ссылка на страницу продукта:

<Link to={String(artikel.id)}>К продукту</Link>     -принудительно приводим к строке, т.к. id это число, а в адресной строке браузера может быть только "строка"

<Link> — компонент из react-router-dom, который делает навигацию внутри приложения без перезагрузки страницы.

to={String(artikel.id)} — путь, на который перейдёт пользователь.
Например, если artikel.id = 5, то ссылка ведёт на /5.

🧠 Простой образ

Представь, что <Link> — это кнопка, которая:

меняет URL в адресной строке

даёт сигнал React-Router

React-Router показывает нужный компонент

*/