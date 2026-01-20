import {useState, useEffect} from 'react'
import {Link} from 'react-router-dom'
import Slider from 'react-slick'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {FaGoogle, FaTwitter, FaInstagram, FaYoutube} from 'react-icons/fa'
import BookItem from '../BookItem'
import Header from '../Header'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const Home = () => {
  const [apiResponse, setApiResponse] = useState({
    status: apiStatusConstants.initial,
    dataList: [],
  })
  const getTopRatedBooks = async () => {
    setApiResponse({status: apiStatusConstants.inProgress, dataList: []})
    const token = Cookies.get('jwt_token')
    const url = 'https://apis.ccbp.in/book-hub/top-rated-books'
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
    const response = await fetch(url, options)
    if (response.ok) {
      const data = await response.json()
      const updatedData = data.books.map(each => ({
        id: each.id,
        auhtorName: each.author_name,
        coverPic: each.cover_pic,
        title: each.title,
      }))
      setApiResponse({
        status: apiStatusConstants.success,
        dataList: updatedData,
      })
    } else {
      setApiResponse({status: apiStatusConstants.failure, dataList: null})
    }
  }
  useEffect(() => getTopRatedBooks(), [])

  const settings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
      {
        breakoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
    ],
  }

  const {dataList} = apiResponse

  const onClickRetry = () => getTopRatedBooks()

  const renderLoader = () => (
    <div className="loader-container" testid="loader">
      <Loader type="TailSpin" color="#0284C7" height={50} width={50} />
    </div>
  )

  const renderSucces = () => (
    <div className="slider-container">
      <div className="heading-container">
        <h1 className="rated-heading">Top Rated Books</h1>
        <Link to="/shelf">
          <button type="button" className="desktop-find-btn">
            Find Books
          </button>
        </Link>
      </div>
      <div className="slick-container">
        <Slider {...settings}>
          {dataList.map(each => (
            <BookItem key={each.id} itemDetails={each} />
          ))}
        </Slider>
      </div>
    </div>
  )

  const renderFailure = () => (
    <div className="failure-container">
      <div className="heading-container">
        <h1 className="rated-heading">Top Rated Books</h1>
        <Link to="/shelf">
          <button type="button" className="desktop-find-btn">
            Find Books
          </button>
        </Link>
      </div>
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
      case apiStatusConstants.inProgress:
        return renderLoader()
      case apiStatusConstants.success:
        return renderSucces()
      case apiStatusConstants.failure:
        return renderFailure()
      default:
        return null
    }
  }

  return (
    <>
      <Header />
      <div className="home-page">
        <div className="home-container">
          <h1 className="main-heading">Find Your Next Favorite Books?</h1>
          <p className="description">
            You are in the right place. Tell us what titles or genres you have
            enjoyed in the past, and we will give you surprisingly insightful
            recommendations.
          </p>
          <Link to="/shelf">
            <button type="button" className="find-btn">
              Find Books
            </button>
          </Link>
        </div>
        {renderSelected()}
        <div className="contactus-container">
          <div className="logos-container">
            <FaGoogle className="icon" />
            <FaTwitter className="icon" />
            <FaInstagram className="icon" />
            <FaYoutube className="icon" />
          </div>
          <p className="contact">Contact Us</p>
        </div>
      </div>
    </>
  )
}

export default Home
