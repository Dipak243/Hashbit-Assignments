import { useLocation } from "react-router-dom";

function BookingSuccess(){

const location = useLocation();

const {name,email,mobile} = location.state;

const bookingId = Math.floor(Math.random()*1000000);

return(

<div>

<h2>Seat Booked Successfully</h2>

<h3>Booking ID: {bookingId}</h3>

<p>Name: {name}</p>
<p>Email: {email}</p>
<p>Mobile: {mobile}</p>

</div>

)

}

export default BookingSuccess;