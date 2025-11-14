import {useEffect, useState} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {BsFillStarFill} from 'react-icons/bs'
import {FaGoogle, FaTwitter, FaInstagram, FaYoutube} from 'react-icons/fa'
import Header from '../Header'
import './index.css'

const apiStatusContants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const BookInfo = props => {
  const {match} = props
  const {params} = match
  const {id} = params
  const [apiResponse, setApiResponse] = useState({
    status: apiStatusContants.initial,
    bookDetails: {},
  })

  const getBookDetails = async () => {
    setApiResponse({status: apiStatusContants.inProgress, bookDetails: {}})
    const token = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/book-hub/books/${id}`
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
    const response = await fetch(url, options)
    if (response.ok) {
      const data = await response.json()
      const updatedData = {
        id: data.book_details.id,
        aboutAuthor: data.book_details.about_author,
        aboutBook: data.book_details.about_book,
        coverPic: data.book_details.cover_pic,
        rating: data.book_details.rating,
        readStatus: data.book_details.read_status,
        title: data.book_details.title,
        authorName: data.book_details.author_name,
      }
      setApiResponse({
        status: apiStatusContants.success,
        bookDetails: updatedData,
      })
    } else {
      setApiResponse({status: apiStatusContants.failure, bookDetails: {}})
    }
  }

  useEffect(() => getBookDetails(), [])

  const renderLoader = () => (
    <div className="loader-container" testid="loader">
      <Loader type="TailSpin" color="#0284C7" height={50} width={50} />
    </div>
  )

  const renderSuccess = () => {
    const {bookDetails} = apiResponse
    const {
      coverPic,
      title,
      aboutBook,
      aboutAuthor,
      readStatus,
      rating,
      authorName,
    } = bookDetails
    return (
      <div className="book-details-container">
        <div className="details-container">
          <div className="book-top-container">
            <img src={coverPic} alt={title} className="book-cover-img" />
            <div className="desktop-book-container">
              <h1 className="book-titles">{title}</h1>
              <p className="book-author-name">{authorName}</p>
              <div className="book-rating-container">
                <p className="book-author-name">Avg Rating</p>
                <BsFillStarFill className="star" />
                <p className="book-rating">{rating}</p>
              </div>
              <div className="status-container">
                <p className="book-author-name">Status:</p>
                <p className="highlight-name">{readStatus}</p>
              </div>
            </div>
          </div>
          <hr className="hr-line" />
          <div className="description-container">
            <h1 className="book-headings">About Author</h1>
            <p className="about-description">{aboutAuthor}</p>
            <h1 className="book-headings">About Book</h1>
            <p className="about-description">{aboutBook}</p>
          </div>
        </div>
      </div>
    )
  }

  const onClickRetry = () => getBookDetails()

  const renderFailure = () => (
    <div className="failure-book-container">
      <img
        src="https://res.cloudinary.com/dlpwyoo1e/image/upload/v1762768028/Group_7522_eaykwg.png"
        alt="failure view"
        className="failure-img"
      />
      <p className="failure-description">
        Something went wrong. Please try again
      </p>
      <button type="button" className="failure-btn" onClick={onClickRetry}>
        Try Again
      </button>
    </div>
  )

  const renderSelected = () => {
    const {status} = apiResponse
    switch (status) {
      case apiStatusContants.inProgress:
        return renderLoader()
      case apiStatusContants.success:
        return renderSuccess()
      case apiStatusContants.failure:
        return renderFailure()
      default:
        return null
    }
  }

  return (
    <>
      <Header />
      {renderSelected()}
      <div className="contactus-container">
        <div className="logos-container">
          <FaGoogle className="icon" />
          <FaTwitter className="icon" />
          <FaInstagram className="icon" />
          <FaYoutube className="icon" />
        </div>
        <p className="contact">Contact us</p>
      </div>
    </>
  )
}

export default BookInfo
