import { useState} from 'react'
import { useForm } from 'react-hook-form'
import './App.css'

function App() {
  const {
    register,
    handleSubmit,
    formState: { errors,isSubmitting },
  } = useForm();
  const delay =(d)=>{
    return new Promise((resolve, reject) => {
      setTimeout(()=>{
        resolve()
      },d*1000)
    })
  }
  const onsubmit = async (data) => {
    await delay(1); // Simulate delay
    let r = await fetch("http://localhost:4000/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    let res = await r.text();
    console.log(data, res);
  };
  return (
    <>
     {isSubmitting && <div> form is loading</div>}
      <div className="container">
        <form action="" onSubmit={handleSubmit(onsubmit)}>
          <input type="text" placeholder='UserName' {...register('UserName', { required:{value:true,message:"This field is required"},minLength:{value:3,message:"Min length is 3"},maxLength:{value:8,message:"Max  length is 8"} })}/>
          {errors.UserName && errors.UserName.message}
          <br />
          <input type="password" name="password" {...register('password')}/>
          <input type="submit" value="sumbit" disabled={isSubmitting}/>
        </form>
      </div>
    </>
  )
}

export default App
