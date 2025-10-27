import { useState, type JSX } from "react";
import style from "./Counter.module.css";

export default function Counter():JSX.Element {
    const [counter, setCounter] = useState<number>(0)

    function handelPlus():void {
        setCounter(counter + 1);
    }

    function handelMinus (): void {
        setCounter(counter - 1);
    }

    function handel100():void {
        setCounter(counter + 100);
    }

    function setCounter0():void {
        setCounter(0);
    }

    return (
        <div>
            <h1>Добавление денег</h1>
            <img src="https://www.m24.ru/b/d/nBkSUhL2hFgjns-yI76BrNOp2Z3z8Zj21iDEh_fH_nKUPXuaDyXTjHou4MVO6BCVoZKf9GqVe5Q_CPawk214LyWK9G1N5ho=bjWgrIEaVBWre3perdn2FA.jpg" alt="" />
            <div className={`${style.container} ${style.counterClass}`}> 
                <span style={{color:"red"}}> {counter} € </span>
                <button className={style.btn} type="button" onClick={handelPlus}> Добавить денег на счет </button>
                <button className={style.btn} type="button" onClick={handelMinus}> Убрать лишние деньги </button>
                <button className={style.btn} type="button" onClick={handel100} > Увеличить счет на 100€ </button>
                <button className={style.btn} type="button" onClick={setCounter0} > Сбросить на 0 </button>
            </div>
        
        </div>
    )
}