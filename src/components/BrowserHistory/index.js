import './index.css'
import {useState} from 'react'

const initialHistoryList = [
  {
    id: 0,
    timeAccessed: '07:45 PM',
    logoUrl: 'https://assets.ccbp.in/frontend/react-js/instagram-img.png',
    title: 'Instagram',
    domainUrl: 'instagram.com',
  },
  {
    id: 1,
    timeAccessed: '05:45 PM',
    logoUrl: 'https://assets.ccbp.in/frontend/react-js/twitter-img.png',
    title: 'Twitter. It’s what’s happening / Twitter',
    domainUrl: 'twitter.com',
  },
  {
    id: 2,
    timeAccessed: '04:35 PM',
    logoUrl: 'https://assets.ccbp.in/frontend/react-js/facebook-img.png',
    title: 'Facebook – log in or sign up',
    domainUrl: 'facebook.com',
  },
  {
    id: 3,
    timeAccessed: '04:25 PM',
    logoUrl: 'https://assets.ccbp.in/frontend/react-js/linkedin-img.png',
    title: 'LinkedIn: Log In or Sign Up',
    domainUrl: 'linkedin.com',
  },
  {
    id: 4,
    timeAccessed: '04:00 PM',
    logoUrl: 'https://assets.ccbp.in/frontend/react-js/hashnode-img.png',
    title: 'Hashnode: Everything you need to start blogging as a developer!',
    domainUrl: 'hashnode.com',
  },
  {
    id: 5,
    timeAccessed: '03:25 PM',
    logoUrl: 'https://assets.ccbp.in/frontend/react-js/github-img.png',
    title: 'GitHub: Where the world builds software · GitHub',
    domainUrl: 'github.com',
  },

  {
    id: 6,
    timeAccessed: '02:45 PM',
    logoUrl: 'https://assets.ccbp.in/frontend/react-js/react-img.png',
    title: 'React – A JavaScript library for building user interfaces',
    domainUrl: 'reactjs.org',
  },
  {
    id: 7,
    timeAccessed: '01:25 PM',
    logoUrl: 'https://assets.ccbp.in/frontend/react-js/stackoverflow-img.png',
    title: 'Stack Overflow - Where Developers Learn, Share, & Build Careers',
    domainUrl: 'stackoverflow.com',
  },

  {
    id: 8,
    timeAccessed: '09:25 AM',
    logoUrl: 'https://assets.ccbp.in/frontend/react-js/gmail-img.png',
    title: 'Gmail',
    domainUrl: 'mail.google.com',
  },
  {
    id: 9,
    timeAccessed: '09:00 AM',
    logoUrl: 'https://assets.ccbp.in/frontend/react-js/google-img.png',
    title: 'Google',
    domainUrl: 'google.com',
  },
]

// Replace your code here
const BrowserHistory = () => {
  const [list, setList] = useState(initialHistoryList)
  const [search, setSearch] = useState('')

  const click = event => {
    setSearch(event.target.value)
  }

  const filter = list.filter(each =>
    each.title.toLowerCase().includes(search.toLowerCase()),
  )

  const onC = id => {
    const updatedList = list.filter(each => each.id !== id)
    setList(updatedList)
  }

  return (
    <div className="div1">
      <div className="div2">
        <img
          src="https://assets.ccbp.in/frontend/react-js/history-website-logo-img.png"
          alt="app logo"
          className="logo1"
        />
        <div className="div3">
          <img
            src="https://assets.ccbp.in/frontend/react-js/search-img.png"
            alt="search"
            className="logo2"
          />
        </div>
        <div className="div4">
          <input
            className="input"
            onChange={click}
            type="search"
            value={search}
            placeholder="Search history"
          />
        </div>
      </div>

      <ul className="ul">
        {filter.length === 0 ? (
          <p className="empty">There is no history to show</p>
        ) : (
          filter.map(each => {
            const {id, timeAccessed, title, logoUrl, domainUrl} = each
            return (
              <li className="li" key={id}>
                <p className="time">{timeAccessed}</p>
                <img className="logo5" src={logoUrl} alt="domain logo" />
                <p className="p2">{title}</p>

                <p className="p3">{domainUrl}</p>
                <button
                  type="button"
                  data-testid="delete"
                  className="delete-btn"
                  onClick={() => onC(id)}
                >
                  <img
                    src="https://assets.ccbp.in/frontend/react-js/delete-img.png"
                    alt="delete"
                    className="logo6"
                  />
                </button>
              </li>
            )
          })
        )}
      </ul>
    </div>
  )
}

export default BrowserHistory
