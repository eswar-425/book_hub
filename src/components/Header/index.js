import {useState} from 'react'
import {withRouter, Link} from 'react-router-dom'
import Cookie from 'js-cookie'
import {GiHamburgerMenu} from 'react-icons/gi'
import {IoIosCloseCircle} from 'react-icons/io'
import './index.css'

const Header = props => {
  const [showMenu, setShowMenu] = useState(false)
  const {history, match} = props
  const {path} = match

  const onClickMenu = () => setShowMenu(true)

  const onClickClose = () => setShowMenu(false)

  const onClickLogout = () => {
    Cookie.remove('jwt_token')
    history.replace('/login')
  }

  const menuContainer = () => (
    <ul className="menu-container">
      <Link to="/" className="link-item">
        <li>
          <h1 className={`router ${path === '/' ? 'active-btn' : ''}`}>Home</h1>
        </li>
      </Link>
      <Link to="/shelf" className="link-item">
        <li>
          <h1 className={`router ${path === '/shelf' ? 'active-btn' : ''}`}>
            Bookshelves
          </h1>
        </li>
      </Link>
      <li>
        <button type="button" onClick={onClickLogout} className="logout-btn">
          Logout
        </button>
      </li>
      <li>
        <button type="button" onClick={onClickClose} className="close-btn">
          <IoIosCloseCircle />
        </button>
      </li>
    </ul>
  )

  return (
    <>
      <div className="header-container">
        <Link to="/">
          <img
            src="https://res.cloudinary.com/dlpwyoo1e/image/upload/v1762678253/Group_7732_l4rl1l.png"
            alt="website logo"
            className="logo"
          />
        </Link>
        <button type="button" className="menu-btn" onClick={onClickMenu}>
          <GiHamburgerMenu />
        </button>
        <ul className="desktop-menu-container">
          <Link to="/" className="link-item">
            <li>
              <h1 className={`router ${path === '/' ? 'active-btn' : ''}`}>
                Home
              </h1>
            </li>
          </Link>
          <Link to="/shelf" className="link-item">
            <li>
              <h1 className={`router ${path === '/shelf' ? 'active-btn' : ''}`}>
                Bookshelves
              </h1>
            </li>
          </Link>
          <li>
            <button
              type="button"
              onClick={onClickLogout}
              className="logout-btn"
            >
              Logout
            </button>
          </li>
        </ul>
      </div>
      {showMenu ? menuContainer() : null}
    </>
  )
}

export default withRouter(Header)
