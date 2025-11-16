import { useState } from "react"
import { useAuth } from "../context/Context"
export default function Authentication(props) {
  const{handleCloseModal}=props
    const [email, setEmail]= useState('')
    const [password, setPassword]= useState('')
    const [isRegistered, setIsRegistered]= useState(true)
    const [isAuthentaticating, setisAuthentaticating]= useState(false)
    const{signup,login}=useAuth()
    const [error, setError] = useState(null)
  
    async function handleAuth(){
    if(!email||!email.includes('@')||!password||password.length<8){
      setError('invalid email or password')
      return}
      try{
        setisAuthentaticating(true)
        setError(null)
        if(isRegistered){
          await signup(email,password)
        }else{
          await login(email,password)
        }
        handleCloseModal()
      }catch(err){
        console.log(err.message)
        setError(err.message)

      }
      finally{
        setisAuthentaticating(false)
      }
      
    }
  return (
    <>
      <h2 className="sign-up-text">{isRegistered ? 'Sign Up' : 'Login'}</h2>
      <p>{isRegistered ? 'Create an account!' : 'Sign in to your account!'}</p>
       {error && (
                <p>❌ {error}</p>
            )}
      <input placeholder="Email" value={email} onChange={(e)=>(setEmail(e.target.value))} />
      <input placeholder="********" type="password"  value={password} onChange={(v)=>(setPassword(v.target.value))}/>
      <button onClick={handleAuth}><p>{isAuthentaticating?'Authenticating...':'Submit'}</p></button>
      <hr />
      <div className="register-content">
                <p>{isRegistered ? 'Already have an account?' : 'Don\'t have an account?'}</p>
                <button onClick={() => {setIsRegistered(!isRegistered);console.log(isRegistered)}}><p>{isRegistered ? 'Sign in' : 'Sign up'}</p></button>
            </div>
    </>
  )
}
