import { useEffect, useState, type JSX } from "react"
import styles from "./ProductPage.module.css"
import { Link, useParams } from "react-router-dom"
import type Product from "./types/Product";

export default function ProductPage():JSX.Element {
    const {productID} = useParams();            // добавляем хук useParams это fetch-запрос с параметром
    const initialValue: Product = {          // задаем начальное значение initialValue это будет наш interface Product
    id: 0,
    title: "",
    price: 0,
    description: "",
    category: "",
    image: "",
    rating: {
        rate: 0,
        count: 0
    }    
    }
    const [product, setProduct] = useState<Product>(initialValue);
    useEffect(()=>{
        async function loadProduct():Promise<void>{
            const response = await fetch(`https://fakestoreapi.com/products/${productID}`);
            const obj = await response.json();
            setProduct(obj);
        }
        loadProduct();
    },[productID]);

    return (
        <div key={product.id} className={styles.div_ProductPage}>    {/* key={product.id} берем из переменной-состояния useState [product,...] */}
        <div> Название: {product.title}</div>
        <div> Цена: {product.price}</div>
        <div> Описание: {product.description}</div>
        <div> Категория: {product.category}</div>
        <div> Рейтинг: {product.rating.rate}</div>
        <div> Количество: {product.rating.count}</div>
        <div> <img src={product.image} alt="productFoto" className={styles.img_ProductPage} /></div>    
        <Link to="../products"> К списку продуктов</Link>    {/* Это относительная навигация: она поднимается на один уровень выше в структуре маршрутов и переходит на /products. */}
                                                             {/* to="../products"  вернуть к списку продуктов относительно текущего URL */}  
                                                             {/* to="/products"  всегда перейти на /products, независимо от места */} 
                                                             {/* <Link> это как кнопка-ссылка,  меняет URL и показывает компонент без перезагрузки  */}
        </div>
    )
}