import StarRed from '../assets/RatingRed.png'
import StarGrey from '../assets/RatingGrey.png'
import '../styles/Rating.scss'

function Rating({ rating }) {
    return (
        <div className='Rating'>
            {[1, 2, 3, 4, 5].map((star) => (
                <img
                    key={star}
                    className={star <= rating ? 'RedStars' : 'GreyStars'}
                    src={star <= rating ? StarRed : StarGrey}
                    alt={`${star} étoile${star > 1 ? 's' : ''}`}
                />
            ))}
        </div>
    )
}

export default Rating;
