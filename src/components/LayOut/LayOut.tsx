import { type JSX } from 'react';
import styles from "./LayOut.module.css"
import NavBar from '../NavBar/NavBar';
import { Outlet } from 'react-router-dom';

/* Создаем главный компонент LayOut которрый будет содержать все компоненты: NavBar, Outlet, footer и др. Это как Main или Body в HTML.  */
export default function LayOut():JSX.Element {
  return (
    <div className={styles.div_LayOut}>
      <NavBar />
      <Outlet />  {/* Создаем специалный контейнер-маршрут для всех наших компонентов. это специальный элемент в react-router-dom который отрисовывает маршруты. Внутри него будут все наши компоненты*/}
      <footer className={styles.footer_LayOut}>
        Тут будет подвал
      </footer>
    </div>
  )
}
