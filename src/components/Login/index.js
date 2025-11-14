import {Component} from 'react'
import Cookies from 'js-cookie'
import {Redirect} from 'react-router-dom'
import './index.css'

class Login extends Component {
  state = {username: '', password: '', showErrorMsg: false, errorMsg: ''}

  submitSucces = jwtToken => {
    const {history} = this.props
    Cookies.set('jwt_token', jwtToken, {expires: 30})
    history.replace('/')
  }

  submitFailure = errorMsg => this.setState({showErrorMsg: true, errorMsg})

  onSubmitForm = async event => {
    event.preventDefault()
    const {username, password} = this.state
    const userDetails = {username, password}
    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }
    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok) {
      this.submitSucces(data.jwt_token)
    } else {
      this.submitFailure(data.error_msg)
    }
  }

  onChangePassword = event => this.setState({password: event.target.value})

  onChangeUsername = event => this.setState({username: event.target.value})

  render() {
    const {username, password, showErrorMsg, errorMsg} = this.state
    const token = Cookies.get('jwt_token')
    if (token !== undefined) {
      return <Redirect to="/" />
    }
    return (
      <div className="main-container">
        <div className="website-login-container">
          <img
            src="https://res.cloudinary.com/dlpwyoo1e/image/upload/v1762676920/148a5aab95408b437734c2edd58cd7fa89715e06_1_ly8dcn.jpg"
            alt="website login"
            className="website-login"
          />
          <img
            src="https://res.cloudinary.com/dlpwyoo1e/image/upload/v1762678253/Group_7732_l4rl1l.png"
            alt="website login"
            className="website-logo"
          />
        </div>
        <div className="login-cointainer">
          <form className="form-container" onSubmit={this.onSubmitForm}>
            <img
              src="https://res.cloudinary.com/dlpwyoo1e/image/upload/v1762678253/Group_7732_l4rl1l.png"
              alt="login website logo"
              className="login-website-logo"
            />
            <label htmlFor="username">Username*</label>
            <input
              type="text"
              placeholder="Enter Username"
              value={username}
              onChange={this.onChangeUsername}
              id="username"
            />
            <label htmlFor="password">Password*</label>
            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={this.onChangePassword}
              id="password"
            />
            {showErrorMsg && <p className="error-msg">{errorMsg}</p>}
            <button type="submit" className="login-btn">
              Login
            </button>
          </form>
        </div>
      </div>
    )
  }
}

export default Login
