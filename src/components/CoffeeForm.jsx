import { coffeeOptions }from "../utils/index.js"
import {useState } from 'react'
import Modal from "./Modal.jsx"
import Authentication from "./Authentication.jsx"
import { auth, db } from "../firebase.js"
import { useAuth } from "../context/Context.jsx"
import { doc, setDoc } from "firebase/firestore"
export default function CoffeeForm( props){
        const[openModal,setOpenModal]= useState(false)
        const {authdone}= props
        const[currCoffee,setCurrCoffee]= useState(false)
        const[showCoffeeType,setShowCoffeeType]= useState(false)
        const[CoffeeCost,setCoffeeCost]= useState(false)
        const[hour,setHour]= useState(false)
        const[min,setMin]= useState(false)
        const{globalData,setGlobalData,globalUser}= useAuth()
        function addCoffeeEntry(){
           if(authdone){
            console.log(currCoffee)
            console.log(CoffeeCost)
            console.log(hour)
            console.log(min)}
            else{
                setOpenModal(true)
            }
            

        }
        async function handleSubmitForm(){
            if(!currCoffee){return}
            if(!Authentication){
                setOpenModal(true)
            }
            try{
                const newGlobalData={
               ...(globalData||{})//copying the global data
                    }
                const nowTime= Date.now()
                const timeToSubtract= (hour*60*60*1000)+(min*60*1000)
                const timeStamp = nowTime-timeToSubtract
                const newData={
                    name: currCoffee,
                    cost: CoffeeCost
                }
                newGlobalData[timeStamp]=newData
                console.log(timeStamp, currCoffee, CoffeeCost)
                setGlobalData(newGlobalData)

            const userRef = doc(db, 'user', globalUser.uid)
            const res = await setDoc(userRef, {
                [timeStamp]: newData
            }, { merge: true })
                
            }catch(err){
                console.log(err.message )
            }
        }
        

        return(
            <>
           {openModal&&( <Modal handleCloseModal={()=>{setOpenModal(false)}} >
                           <Authentication handleCloseModal={()=>{setOpenModal(false)}}/>
                       </Modal>)}
            <div className="section-header">
                <i className="fa-solid fa-pencil" />
                <h2>Start Tracking Today</h2>
            </div>
            <h4>Select coffee type</h4>
            <div className="coffee-grid">
                {coffeeOptions.slice(0,5).map((option, optionIndex)=>{
                   return ( <button className={"button-card " + (option.name === currCoffee ? ' coffee-button-selected' : ' ')} key={optionIndex} onClick={()=>{
                    setCurrCoffee(option.name)
                    setShowCoffeeType(false);
                   }}>
                        <h4>{option.name}</h4>
                        <h6>{option.caffeine}mg</h6>
                    </button>
                    )
                })}
                <button className={"button-card " + (showCoffeeType? ' coffee-button-selected' : ' ')} onClick={()=>{
                    setShowCoffeeType(true);
                    setCurrCoffee(null)
                    console.log(showCoffeeType)
                   }} >
                    <h4>More</h4>
                    <p>n\a</p>
                </button>
            </div>
            {showCoffeeType&&(
                <select value={currCoffee} onChange={(e) => {
                    setCurrCoffee(e.target.value)
                }} id ="coffee-List" name="coffee-List">
                <option value={null}>
                    select type
                </option>
                {coffeeOptions.map((option, optionIndex)=>{
                   return ( 
                        <option  value={option.name} key ={optionIndex}>{option.name} {option.caffeine}mg</option>
                    
                    )
                })}
            </select>)}
            <h4>Add the cost($)</h4>
            <input value={CoffeeCost} className="w-full" type= "number" placeholder="100" onChange={(e)=>{
                setCoffeeCost(e.target.value)
            }}/>
            <h4>time of consumption</h4>
            <div className="time-entry">
                <div>
                    <h6>hours</h6>
                    <select value={hour} id="hours-select"  onChange={(e)=>{
                setHour(e.target.value)}}>
                        {['00',1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23].map((hour, hourIndex)=>{
                            return(<option key={hourIndex} value={hour}>
                                {hour} 
                            </option>)
                        })}
                    </select>
                    
                </div>
                <div>
                    <h6>minutes</h6>
                    <select  value={min} id="min-select" onChange={(e)=>{
                setMin(e.target.value)
            }}>
                        {["00",15 ,30,45].map((min, minIndex)=>{
                            return(<option key={minIndex} value={min}>
                                {min} 
                            </option>)
                        })}
                    </select>
                    
                </div>        
            </div> 
            <button onClick={()=>{handleSubmitForm();
                
            addCoffeeEntry();setCoffeeCost('');setCurrCoffee(null);setHour('') ;setMin('')
            
            }} >
                add Entry
            </button>
            </>
        )    
}
