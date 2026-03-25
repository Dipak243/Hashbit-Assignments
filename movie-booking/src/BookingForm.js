import { useState } from "react";
import { useNavigate } from "react-router-dom";

function BookingForm(){

const [name,setName]=useState("");
const [email,setEmail]=useState("");
const [mobile,setMobile]=useState("");

const navigate = useNavigate();

const submitForm=(e)=>{
e.preventDefault();

navigate("/success",{
state:{name,email,mobile}
})

}

return(

<form onSubmit={submitForm}>

<h2>Book Seat</h2>

<input placeholder="Name"
onChange={(e)=>setName(e.target.value)}
/>

<br/><br/>

<input placeholder="Email"
onChange={(e)=>setEmail(e.target.value)}
/>

<br/><br/>

<input placeholder="Mobile"
onChange={(e)=>setMobile(e.target.value)}
/>

<br/><br/>

<button type="submit">Submit</button>

</form>

)

}

export default BookingForm;