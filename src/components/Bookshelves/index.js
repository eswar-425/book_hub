import {useState, useEffect} from 'react'
import {BsSearch} from 'react-icons/bs'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {FaGoogle, FaTwitter, FaInstagram, FaYoutube} from 'react-icons/fa'
import Header from '../Header'
import BookshelfItem from '../BookshelfItem'
import './index.css'

const bookshelvesList = [
  {
    id: '22526c8e-680e-4419-a041-b05cc239ece4',
    value: 'ALL',
    label: 'All',
  },
  {
    id: '37e09397-fab2-46f4-9b9a-66b2324b2e22',
    value: 'READ',
    label: 'Read',
  },
  {
    id: '2ab42512-3d05-4fba-8191-5122175b154e',
    value: 'CURRENTLY_READING',
    label: 'Currently Reading',
  },
  {
    id: '361d5fd4-9ea1-4e0c-bd47-da2682a5b7c8',
    value: 'WANT_TO_READ',
    label: 'Want to Read',
  },
]

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const Bookshelves = () => {
  const [activeTab, setActiveTab] = useState({
    activeId: bookshelvesList[0].id,
    activeValue: bookshelvesList[0].value,
    activeLabel: bookshelvesList[0].label,
  })
  const [apiResponse, setApiResponse] = useState({
    status: apiStatusConstants.initial,
    dataList: [],
  })
  const [searchInput, setSearchInput] = useState('')
  const [userInput, setUserInput] = useState('')
  const {activeId, activeValue, activeLabel} = activeTab

  const getBookshelvesList = async () => {
    setApiResponse({status: apiStatusConstants.inProgress, dataList: []})
    const token = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/book-hub/books?shelf=${activeValue}&search=${searchInput}`
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
    const response = await fetch(url, options)
    if (response.ok) {
      const data = await response.json()
      const updatedList = data.books.map(each => ({
        id: each.id,
        authorName: each.author_name,
        coverPic: each.cover_pic,
        rating: each.rating,
        readStatus: each.read_status,
        title: each.title,
      }))
      setApiResponse({
        status: apiStatusConstants.success,
        dataList: updatedList,
      })
    } else {
      setApiResponse({status: apiStatusConstants.failure, dataList: []})
    }
  }

  useEffect(() => getBookshelvesList(), [activeValue, searchInput])

  const changeTab = (id, value, label) => {
    setActiveTab({activeId: id, activeValue: value, activeLabel: label})
  }

  const renderLoader = () => (
    <div className="loader-container" testid="loader">
      <Loader type="TailSpin" color="#0284C7" height={50} width={50} />
    </div>
  )

  const renderSuccess = () => {
    const {dataList} = apiResponse
    if (dataList.length === 0) {
      return (
        <div className="no-books-container">
          <img
            src="https://res.cloudinary.com/dlpwyoo1e/image/upload/v1762866621/Asset_1_1_b2rhuu.png"
            alt="no books view"
            className="no-books-img"
          />
          <p className="message">
            Your search for {searchInput} did not find any matches.
          </p>
        </div>
      )
    }
    return (
      <div>
        <h1 className="desktop-main-heading">{activeLabel} Books</h1>
        <ul className="bookshelf-list-container">
          {dataList.map(each => (
            <BookshelfItem key={each.id} itemDetails={each} />
          ))}
        </ul>
      </div>
    )
  }

  const onClickRetry = () => getBookshelvesList()

  const renderFailure = () => (
    <div className="failure-shelf-container">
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
        return renderSuccess()
      case apiStatusConstants.failure:
        return renderFailure()
      default:
        return null
    }
  }

  const onClickSearch = () => {
    setSearchInput(userInput)
    setUserInput('')
  }

  const onChangeInput = event => setUserInput(event.target.value)

  return (
    <>
      <Header />
      <div className="bookshelf-container">
        <div className="search-container">
          <input
            type="search"
            className="search-input"
            placeholder="Search"
            onChange={onChangeInput}
            value={userInput}
          />
          <button
            type="button"
            className="search-btn"
            onClick={onClickSearch}
            testid="searchButton"
          >
            <BsSearch />
          </button>
        </div>
        <div className="desktop-bookshelf-container">
          <h1 className="shelf-heeading">Bookshelves</h1>
          <ul className="tabs-container">
            {bookshelvesList.map(each => {
              const {id, value, label} = each
              const active = activeId === id ? 'active-tab' : 'normal-tab'
              const onClickTab = () => changeTab(id, value, label)
              return (
                <li key={id}>
                  <button type="button" className={active} onClick={onClickTab}>
                    {label}
                  </button>
                </li>
              )
            })}
          </ul>
          <ul className="desktop-tabs-container">
            <h1 className="desktop-shelf-heeading">Bookshelves</h1>
            {bookshelvesList.map(each => {
              const {id, value, label} = each
              const active =
                activeId === id ? 'desktop-active-tab' : 'desktop-normal-tab'
              const onClickTab = () => changeTab(id, value, label)
              return (
                <li key={id}>
                  <button type="button" className={active} onClick={onClickTab}>
                    {label}
                  </button>
                </li>
              )
            })}
          </ul>
          {renderSelected()}
        </div>
        <div className="contactus-container">
          <div className="logos-container">
            <FaGoogle className="icon" />
            <FaTwitter className="icon" />
            <FaInstagram className="icon" />
            <FaYoutube className="icon" />
          </div>
          <p className="contact">Contact us</p>
        </div>
      </div>
    </>
  )
}

export default Bookshelves
