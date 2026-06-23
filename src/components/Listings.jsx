
import logementsjson from '../logementsDATA/logements.json';
import '../styles/Listings.scss'
import ListingCard from './ListingCard';


function Listings() {
	return (
        <article className="card-container">
            {logementsjson &&
                logementsjson.map((LogementJson, index) => (
                    <ListingCard id={LogementJson.id} titre={LogementJson.title} index={index} src={LogementJson.cover} key={LogementJson.id}></ListingCard>
                ))
            }
        </article >
    )
}

export default Listings; 