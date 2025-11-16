// this is used to give structure to the multiple pages of our project
// we dont need to write the top to bottom code of our 
// cool shit ngl TT
import { useState } from "react"
import Modal from "./Modal"
import Authentication from './Authentication'
import { useAuth } from "../context/Context"

export default function Layout(props){
     const { globalUser, logout } = useAuth()

    const[openModal,setOpenModal]= useState(false)
    const header = (
        <header>
            <div>
                <h1 className="text-gradient">CAFFIEND</h1>
                <p>For Coffee Insatiates</p>
            </div>
            {globalUser ? (
                <button onClick={logout}>
                    <p>Logout</p>
                </button>
            ) : (
                <button onClick={() => { setOpenModal(true) }}>
                    <p>Sign up free</p>
                    <i className="fa-solid fa-mug-hot"></i>
                </button>
            )}
        </header>
    )
    const footer=(
        <footer>
            <p><span className="text-gradient">Caffiend </span>was made by Mridam 
            <a target="_blank" href="https://github.com/pralay7/Caffiend.git">more</a>
            <br />using the <a href="https://www.fantacss.smoljames.com" target="_blank">FantaCSS</a> design library.<br />Check out the project on <a target="_black" href="https://www.github.com/jamezmca/reactjs-full-course">GitHub</a>!</p>
        </footer>
    )
    const {children}= props
        return(
            <>
           {openModal&&( <Modal handleCloseModal={()=>{setOpenModal(false)}} >
                <Authentication handleCloseModal={()=>{setOpenModal(false)}}/>
            </Modal>)}
            {header}
            <main>
                {children}
            </main>
            {footer}
            </>
        )    
}
