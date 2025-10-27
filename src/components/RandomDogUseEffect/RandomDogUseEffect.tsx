import { useEffect, useState, type JSX } from "react";
import styles from "./RandomDogUseEffect.module.css"


export default function RandomDogUseEffect():JSX.Element {
    const [dogImg, setDogImg] = useState<string>("");
    async function loadDog():Promise<void> {
        const res = await fetch ("https://dog.ceo/api/breeds/image/random");
        const obj = await res.json();
        const {message} = obj;
        setDogImg(message);  
    }
    useEffect(()=>{
        loadDog()
    },[])

  return (
    <div className={styles.container}>
      <h1 className={styles.heading}>Random Dog</h1>
      <div className={styles.imageContainer}>
        <img className={styles.image} src={dogImg} alt="random-dog" />
      </div>
      <button className={styles.btn} type="button" onClick={() => loadDog()}>
        Next image
      </button>
    </div>
  );
}