import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import { z} from "zod";

//schema validation for signup form 

const signupSchema= z.object({
    firstName: z.string().min(3,"Minimum Character should be 3"),
    emailId: z.string().email("Invalid EmailId"),
    password: z.string().min(8,"Password is too Weak") 
})



export default function SignUp(){

    const { register,handleSubmit,formState: { errors }} = useForm({resolver:zodResolver(signupSchema)});
    
    const submittedData= (data)=>{
        console.log(data);
    }

    return(
         <form onSubmit={handleSubmit(submittedData)} className="flex flex-col min-h-screen justify-center items-center gap-y-2 max-w-xl ml-50 color-red"> 
         <input {...register('firstName') } placeholder="Enter your Name"/>
         { errors.firstName ? (<span> {errors.firstName.message}</span>):null} 

         <input {...register('emailId')}  placeholder="enter Email-Id"/>
         { errors.emailId ? (<span> {errors.emailId.message}</span>):null} 

         <input {...register('password')}  placeholder="Enter Password" type="password" />
         { errors.password ? (<span> {errors.password.message}</span>):null} 

         <button type='submit' className="btn btn-wide">SignUp</button>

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