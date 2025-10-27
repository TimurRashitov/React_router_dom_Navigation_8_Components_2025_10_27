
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
      <Route path="/userspage/:userId" element = {<UserPage />} /> 
      </Route>
    </Routes>
  )
}

export default App
