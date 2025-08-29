import React, {  useState } from 'react'
import { signOut } from 'firebase/auth'
import { auth } from '../firebase/config'
import { getFirebaseErrorMessage } from '../components/ErrorId'
import { useDispatch } from 'react-redux'
import { logout } from '../app/feature/userSlice'
function useLogout() {
    const dispatch = useDispatch()
    const [isPending,setIsPending] = useState(false)
    const [error,setError] =useState(null)
   
 const _logout= async ()=>{
    try{
        await signOut(auth)
        dispatch(logout())
    }
    catch (error){
        setError(getFirebaseErrorMessage( error.message));
        console.log(error.message);
           }
           finally{
        setIsPending(false)
        }}

 return {_logout, isPending, error}
}

export default useLogout
