import type { JSX } from "react"
import styles from "./NavBar.module.css"
import { NavLink } from "react-router-dom"

export default function NavBar(): JSX.Element {

    return (
            <nav className={styles.navigation}>
                <ul className={styles.list}>
                    <li className={styles.listElement}>
                        <NavLink to="home" className={styles.link}>
                            Home
                        </NavLink>
                    </li>
                    <li className={styles.listElement}>
                        <NavLink to="alcohol" className={styles.link}>
                            Alcohol
                        </NavLink>
                    </li>
                    <li className={styles.listElement}>
                        <NavLink to="carshop" className={styles.link}>
                            CarShop
                        </NavLink>
                    </li>
                    <li className={styles.listElement}>
                        <NavLink to="counter" className={styles.link}>
                            Counter
                        </NavLink>
                    </li>
                    <li className={styles.listElement}>
                        <NavLink to="usersPage" className={styles.link}>
                            UsersPage
                        </NavLink>
                    </li>
                    <li className={styles.listElement}>
                        <NavLink to="playground" className={styles.link}>
                            Playground
                        </NavLink>
                    </li>
                    <li className={styles.listElement}>
                        <NavLink to="sandwich" className={styles.link}>
                            Sandwich
                        </NavLink>
                    </li>
                    <li className={styles.listElement}>
                        <NavLink to="random-dog-use-effect" className={styles.link}>
                           RmDogUseEffect
                        </NavLink>
                    </li>
                     <li className={styles.listElement}>
                        <NavLink to="products" className={styles.link}>
                           Products
                        </NavLink>
                    </li>
                </ul>
            </nav>
    )
}