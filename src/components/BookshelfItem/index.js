import {BsFillStarFill} from 'react-icons/bs'
import {Link} from 'react-router-dom'
import './index.css'

const BookshelfItem = props => {
  const {itemDetails} = props
  const {id, coverPic, authorName, title, rating, readStatus} = itemDetails

  return (
    <Link to={`/books/${id}`} className="shelf-link-item">
      <li className="shelf-item">
        <img src={coverPic} alt={title} className="cover-pic" />
        <div>
          <h1 className="book-title">{title}</h1>
          <p className="author">{authorName}</p>
          <div className="rating-container">
            <p className="rating">Avg Rating</p>
            <BsFillStarFill className="star-icon" />
            <p className="rating">{rating}</p>
          </div>
          <div className="rating-container">
            <p className="rating">Status:</p>
            <p className="highlight rating">{readStatus}</p>
          </div>
        </div>
      </li>
    </Link>
  )
}

export default BookshelfItem
