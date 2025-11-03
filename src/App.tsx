
import type { JSX } from 'react'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import LayOut from './components/LayOut/LayOut'
import Home from './components/Home/Home'
import Alcohol from './components/Alcohol/Alcohol'
import CarShop from './components/CarShop/CarShop'
import Counter from './components/Counter/Counter'
import UsersPage from './components/UsersPage/UsersPage'
import UserPage from './components/UsersPage/UserPage'
import Playground from './components/Playground/Playground'
import RandomDogUseEffect from './components/RandomDogUseEffect/RandomDogUseEffect'
import Sandwich from './components/Sandwich/Sandwich'
import ProductsPage from './components/ProductsPage/ProductsPage'
import ProductPage from './components/ProductsPage/ProductPage'


function App():JSX.Element {

  return (
    <Routes>                                    {/* это обертка для наших маршрутов  */}
      <Route path ="/" element = {<LayOut />}>  {/* path ="/" значит что первым главным компонентом (корневым элементом) который отрисуется будет LayOut. И внутри него будут все остальные компоненты: Navbar, Home и др.*/}
      <Route index element = {<Home />} />      {/* это не полноценный маршрут, он влияет только на первую загрузку, загрузка по умолчанию. Атрибут или свойство "index" указывает какой компонент будет отрисовываться первым по умолчанию при загрузке страницы в броузере в компоненте LayOut в контейнере Outlet и под навигационной панелью NavBar*/}
      <Route path="alcohol" element = {<Alcohol />} />   {/* Здесь пишем в одинарном теге <Route .... /> так как это единичный маршрут */}
      <Route path="carshop" element = {<CarShop />} />
      <Route path="playground" element = {<Playground />} />
      <Route path="sandwich" element = {<Sandwich />} />
      <Route path="random-dog-use-effect" element = {<RandomDogUseEffect />} />
      <Route path="counter" element = {<Counter />} />
      <Route path="home" element = {<Home />} />  {/* это добавляем в маршрут наш компонент Home для работы кнопки Home и всего компонента Home уже после отрисовки страницы */}
      <Route path="userspage" element = {<UsersPage />} /> 
      <Route path="userspage/:userId" element = {<UserPage />} /> 
      <Route path="products" element = {<ProductsPage />} /> 
      <Route path="products/:productID" element = {<ProductPage />} />   {/* Эта строка — динамический маршрут в React Router  */}
      </Route>
    </Routes>
  )
}

export default App


/* 
Эта строка — динамический маршрут в React Router:

<Route path="products/:productID" element={<ProductPage />} />

✅ Что она делает

Она говорит React Router:

Если в адресной строке будет путь вида /products/что-то,
то нужно открыть компонент <ProductPage />
и значение что-то передать как параметр productID.

📍 Пример

Если пользователь зайдёт сюда:

/products/7


то:

отрисуется <ProductPage />

productID будет равен "7" (строка!)

Внутри ProductPage ты получаешь параметр:

const { productID } = useParams();

📦 Что значит :productID ?

: — значит динамическая часть пути

productID — имя параметра, которое ты будешь использовать

То есть products/5, products/12, products/ABC — всё это подходит.

🧠 Почему это важно?

Так страницы вроде /products/1, /products/2, /products/100
могут рендерить один компонент, но загружать разные данные по ID.

Ты потом делаешь запрос:

fetch(`https://fakestoreapi.com/products/${productID}`)


и получаешь именно тот товар, чей ID в URL.

📋 В обычных словах
Что происходит	Пояснение
products/:productID	маршрут с переменной частью
/products/12	пример URL
productID = "12"	это значение ты получаешь в компоненте
Показ <ProductPage>	рендерится страница одного продукта
*/