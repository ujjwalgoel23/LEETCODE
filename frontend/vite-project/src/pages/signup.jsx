import {useForm} from "react-hook-form"

export default function SignUp(){

    const { register,handleSubmit,formState: { errors }} = useForm();
    const submittedData= (data)=>{
        console.log(data);
    }

    return(
         <form onSubmit={handleSubmit(submittedData)}>

         </form>
    )
}









// import { useState } from "react"

// export default function SignUp(){

//     const [name, setName]=useState('');
//     const [email, setEmail]=useState('');
//     const [password, setPassword]=useState('');

//     const handleSubmit= (e)=>{

//         e.preventDefault();
//         console.log(name,email,password);
 
//         //validation
//     }
    
//     return(
//         <form onClick={handleSubmit} className=" min-h-screen flex flex-col justify-center items-center gap-y-2">
//         <input type='text' value={name} placeholder="Enter your Name" onChange={(e)=>setName(e.target.value)}></input>
//         <input type='email' value={email} placeholder="Enter your Email" onChange={(e)=>setEmail(e.target.value)}></input>
//         <input type='password' value={password} placeholder="Enter your Password" onChange={(e)=>setPassword(e.target.value)}></input>
//         <button type="submit">Submit</button>
        
//         </form>
//     )
// }