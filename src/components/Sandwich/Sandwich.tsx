import { useState, type JSX } from "react";
import style from "./Sandwich.module.css";
import { useTheme } from "../themeContext/useTheme";

export default function Sandwich(): JSX.Element {
    const [sandwich, setSandwich] = useState<string>("Sandwich : ");
    const {theme, toggleTheme} = useTheme();

    function handleAddBread(): void {
        setSandwich(`${sandwich} Bread 🍞`);
    }

    function handleAddCheese(): void {
        setSandwich(`${sandwich} Cheese 🧀`);
    }

    function handleAddBacon(): void {
        setSandwich(`${sandwich} Bacon 🥓`);
    }

    function handleAddSalad(): void {
        setSandwich(`${sandwich} Salad 🥬`);
    }

        function handleReset(): void {
        setSandwich("Sandwich : ");
    }

    return (
        <div className={`${style.container} ${theme === "dark" ? style.dark : style.light}`}>
            <h2>Sandwich</h2>
            
            <img src="https://img.freepik.com/free-photo/panini-sandwich-with-ham-cheese-tomato-arugula-black-slate-background_123827-28322.jpg?semt=ais_hybrid&w=740&q=80" alt="" />
            <p>{sandwich}</p>
            <div className={style.btnContainer} >
                <button type="button" onClick={handleAddBread} className={style.btn}> Add bread</button>
                <button type="button" onClick={handleAddCheese} className={style.btn}> Add cheese </button>
                <button type="button" onClick={handleAddBacon} className={style.btn}> Add Bacon </button>
                <button type="button" onClick={handleAddSalad} className={style.btn}> Add Salad</button>
                <button type="button" onClick={handleReset} className={style.btn}> Все съесть</button>
            </div>  
            <button type="button" className={style.themeToggle} onClick={toggleTheme}>Переключить тему на: {theme === 'dark' ? 'light' : 'dark'} (текущая:{' '}
        {theme})</button>

        </div>
    )
}
