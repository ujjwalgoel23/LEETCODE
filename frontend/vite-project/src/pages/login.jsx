import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import { z} from "zod";


const LoginSchema= z.object({
     emailId: z.string().email("Invalid EmailId"),
    password: z.string().min(8,"Password is too Weak") 
})



export default function Login(){

    const { register,handleSubmit,formState: { errors }} = useForm({resolver:zodResolver(LoginSchema)});
    
    const submittedData= (data)=>{
        console.log(data);
    }

    return(
         <form onSubmit={handleSubmit(submittedData)} className="flex flex-col min-h-screen justify-center items-center gap-y-2 max-w-xl ml-50 color-red"> 
        
         <input {...register('emailId')}  placeholder="enter Email-Id"/>
         { errors.emailId ? (<span> {errors.emailId.message}</span>):null} 

         <input {...register('password')}  placeholder="Enter Password" type="password" />
         { errors.password ? (<span> {errors.password.message}</span>):null} 

         <button type='submit' className="btn btn-wide">Login</button>
         </form>
    )
}

