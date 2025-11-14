import {Link} from 'react-router-dom'
import './index.css'

const BookItem = props => {
  const {itemDetails} = props
  const {id, coverPic, title, auhtorName} = itemDetails
  return (
    <Link to={`/books/${id}`} className="link-item" key={id}>
      <div className="slick-item">
        <img className="logo-image" src={coverPic} alt={title} />
        <h1 className="title">{title}</h1>
        <p className="author-name">{auhtorName}</p>
      </div>
    </Link>
  )
}

export default BookItem
