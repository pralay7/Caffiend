//here we will define some states which can be accessed through out our application no matter the hierarchy
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth'
import { doc, getDoc } from 'firebase/firestore'
import {useState, useEffect, useContext, createContext, use} from 'react' 
import { auth, db } from '../firebase'
const AuthContext = createContext()

export function useAuth(){
    return useContext(AuthContext)
}//this is react hook som how idk


export function AuthProvider(props){
    //const[user,  setUser]= useState(null)
    const [globalUser,setGlobalUser]= useState(null)
    const[globalData,setGlobalData]= useState(null)
    const[isLoading,setIsLoading]= useState(null)
    const {children}= props
    
    
function login(email, password){
    return signInWithEmailAndPassword(auth,email,password)
}
function signup(email, password){
    return createUserWithEmailAndPassword(auth, email,password)
}
function logout(){
    setGlobalUser(null)
    setGlobalData(null)
    return signOut(auth)
}
const value={globalData,globalUser,isLoading,setGlobalData,signup,logout,login}//these are added to global state and can be used across te auth route i want to see how

useEffect(()=>{
    const unsubscribe = onAuthStateChanged(auth,async(user)=>{//event listner
        //if there is no user , empty the user state and return from this listner
        setGlobalUser(user)
        if (!user ){
            console.log('no active user')
            return}
        //if there is a usercheck if it has data  in the database
        //and if they do fetch the data from the database and update the global state

        try{//fetch data from database
            setIsLoading(true)
            console.log(user)
            const docRef = doc(db, 'user', user.uid)//this reference lets firebase knpw the database we are trying to access
            console.log('docref : ',docRef)
            const docSnap = await getDoc(docRef)


            let firebaseData ={}
            if(docSnap.exists()){
                console.log('found user data')
                firebaseData= docSnap.data()
            }
            setGlobalData(firebaseData)
        }catch(err){
            console.log(err.message)
        }finally{ 
            setIsLoading(false)
            if(!globalData){console.log('user not found', globalData)}
        }


    })
    return unsubscribe
},[])
    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )

}//providing this value key is important else it resulted in crashing of the app on clicking signup