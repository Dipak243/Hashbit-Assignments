import { useParams, Link } from "react-router-dom";
import movies from "./moviesData";

function MovieDetails() {

const { id } = useParams();

const movie = movies.find(m => m.id === Number(id));

return (
<div>

<h2>{movie.title}</h2>

<img src={movie.image} alt="" width="200"/>

<br/><br/>

<Link to={`/book/${movie.id}`}>
<button>Book Seat</button>
</Link>

</div>
)

}

export default MovieDetails;