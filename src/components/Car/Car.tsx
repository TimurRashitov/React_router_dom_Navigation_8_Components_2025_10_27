import type { JSX } from "react";
import style from "./Car.module.css"

interface Props {
    brand: string;
    color: string;
    image: string;
}

export default function Car(props:Props):JSX.Element {    // export default function Car({ brand, color, image }: Props)
        const {brand, color, image} = props          // деструктуризировали переменные
    return (
    <div style={{backgroundColor:color, color:"white"}}>
      Brand: {brand} Color: {color} 
      Image: <img className={style.image} src={image} alt="`${brand} car`" />
    </div>
  )
}


/* первые две строчки функции можно записать одной:
export default function Car({ brand, color, image }: Props)
чтобы не объявлять переменную и деструктуризировать сразу в одной строке.   */