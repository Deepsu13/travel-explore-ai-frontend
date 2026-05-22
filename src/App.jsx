import { useEffect, useState } from 'react'

import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Link,
  useParams,
  useNavigate,
  Navigate,
} from 'react-router-dom'
import './App.css'
import {
  getAllTravelItems,
  getTravelItemsByCountry,
  getTravelItemById,
  generateAiPlan,
  saveAiPlan,
  getSavedAiPlans,
  deleteSavedAiPlan,
  getSavedAiPlanById,
  saveDiaryMemory,
  getDiaryMemories,
  deleteDiaryMemory,
  getDiaryMemoryById,
  getAllCountries,
  getPopularCountries,
  generateItemInsights,
  signupUser,
  loginUser,
  uploadMemoryImage,
  askTravelPlanner,
} from './api/travelApi'

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80'

const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Explore', path: '/explore' },
  { label: 'Favorites', path: '#' },
  { label: 'AI Planner', path: '/ai-planner' },
  { label: 'Diary', path: '/diary' },
  { label: 'Travel Planner', path: '/travel-planner' },
  { label: 'About', path: '#' },
]

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'places', label: 'Places' },
  { id: 'food', label: 'Food' },
  { id: 'cafes', label: 'Cafés' },
  { id: 'specialities', label: 'Specialities' },
]

const countries = [
  {
    name: 'Vietnam',
    description:
      'Explore Ha Long Bay, Hoi An, Pho, Banh Mi and egg coffee.',
    image:
      'https://images.unsplash.com/photo-1566438480900-0609be27a4be?w=1200&q=80',
  },
  {
    name: 'Japan',
    description:
      'Temples, cherry blossoms, ramen, matcha cafés and culture.',
    image:
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1200&q=80',
  },
  {
    name: 'Greece',
    description:
      'Santorini views, beaches, seafood and beautiful old towns.',
    image:
      'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=1200&q=80',
  },
  {
    name: 'Switzerland',
    description:
      'Mountains, lakes, scenic trains, chocolates and alpine cafés.',
    image:
      'https://images.unsplash.com/photo-1527668752968-14dc70a27c95?w=1200&q=80',
  },
  {
    name: 'Indonesia',
    description:
      'Bali temples, beaches, rice terraces, cafés and local food.',
    image:
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1200&q=80',
  },
]

const categories = [
  {
    name: 'Places to Visit',
    description: 'Landmarks, nature spots and must-see sights.',
    icon: '📍',
  },
  {
    name: 'Local Food',
    description: 'Street food, restaurants and regional dishes.',
    icon: '🍜',
  },
  {
    name: 'Cafés',
    description: 'Cozy spots for coffee, work and slow mornings.',
    icon: '☕',
  },
  {
    name: 'Specialities',
    description: 'Local crafts, souvenirs and unique finds.',
    icon: '✨',
  },
]

function Navbar() {
  const token = localStorage.getItem('token')
  const name = localStorage.getItem('name')

  
  const handleLogout = () => {
    localStorage.removeItem('token')
    window.location.href = '/login'
  }

  return (
    <header className="navbar">
      <Link to="/" className="logo">
        <span className="logo-mark">✈</span>
        Travel Explore
      </Link>

      <nav className="nav-links">
        {NAV_LINKS.map((link) =>
          link.path.startsWith('/') ? (
            <NavLink
              key={link.label}
              to={link.path}
              className={({ isActive }) => (isActive ? 'active' : '')}
              end={link.path === '/'}
            >
              {link.label}
            </NavLink>
          ) : (
            <a key={link.label} href={link.path}>
              {link.label}
            </a>
          )
        )}
      </nav>

      <div className="nav-actions">

  {token ? (
    <>
      <span className="logged-user">
      Hi, {name || 'Traveler'}
</span>

      <button
        type="button"
        className="btn-outline"
        onClick={() => {
          localStorage.removeItem('token')
          localStorage.removeItem('email')
          localStorage.removeItem('name')
          window.location.href = '/'
        }}
      >
        Logout
      </button>
    </>
  ) : (
    <Link to="/login" className="btn-outline">
      Login
    </Link>
  )}

  <Link to="/explore" className="btn-outline">
    Explore Places
  </Link>

</div>
    </header>
  )
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <span className="footer-heart">♥</span>
      <p>Plan your next adventure — let&apos;s make yours unforgettable.</p>
    </footer>
  )
}

function HomePage() {

  const [popularCountries, setPopularCountries] = useState([])

  useEffect(() => {
    loadPopularCountries()
  }, [])

  const loadPopularCountries = async () => {
    try {
      const data = await getPopularCountries()
      setPopularCountries(data)
    } catch (error) {
      console.error('Error loading popular countries:', error)
    }
  }
  return (
    <>
      <section className="hero">
        <img className="hero-bg" src={HERO_IMAGE} alt="Mountain landscape" />
        <div className="hero-overlay"></div>

        <div className="hero-content">
          <h1>
            Explore the world.
            <br />
            Discover experiences.
          </h1>

          <p className="hero-subtitle">
            Find places, local food, cafés and specialities around the world.
          </p>

          <form className="hero-search" onSubmit={(e) => e.preventDefault()}>
            <span className="search-icon">🔍</span>

            <input
              type="search"
              placeholder="Search destinations, places, cafés..."
            />

            <Link to="/explore" className="btn-search">
              Search
            </Link>
          </form>
        </div>
      </section>

      <main className="page">
        <section className="section">
          <div className="section-header">
            <h2>Popular destinations</h2>

            <Link to="/explore" className="link-arrow">
              View all destinations →
            </Link>
          </div>

          <div className="trip-grid">
          {popularCountries.map((country) => (
              <Link
                key={country.name}
                to={`/explore/${country.name}`}
                className="trip-card trip-card--link"
              >
                <img
                  className="trip-thumb"
                  src={
                    featuredCountries.find(
                      (item) => item.name === country.name
                    )?.image ||
                    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80'
                  }
                  alt={country.name}
                />

                <div className="trip-body">
                  <h3>{country.name}</h3>
                  <p className="trip-dates">{country.capital || 'Capital not available'}, {country.region}</p>

                  <div className="trip-meta">
                    <span className="member-badge">Explore</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="section">
          <h2 className="section-title">Explore by category</h2>

          <div className="quick-actions">
            {categories.map((category) => (
              <Link key={category.name} to="/explore" className="action-item">
                <span className="action-icon">{category.icon}</span>

                <span className="action-text">
                  <strong>{category.name}</strong>
                  <span>{category.description}</span>
                </span>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  )
}

const featuredCountries = [
  {
    name: 'Vietnam',
    image:
      'https://images.unsplash.com/photo-1528127269322-539801943592?w=1200&q=80',
    description:
      'Explore Ha Long Bay, Hoi An, Pho, Banh Mi and egg coffee.',
  },
  {
    name: 'Japan',
    image:
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1200&q=80',
    description:
      'Temples, cherry blossoms, ramen, matcha cafés and culture.',
  },
  {
    name: 'Greece',
    image:
      'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=1200&q=80',
    description:
      'Santorini views, beaches, seafood and beautiful old towns.',
  },
  {
    name: 'Switzerland',
    image:
      'https://images.unsplash.com/photo-1527668752968-14dc70a27c95?w=1200&q=80',
    description:
      'Mountains, lakes, scenic trains, chocolates and alpine cafés.',
  },
]
function ExplorePage() {
  const [countries, setCountries] = useState([])
  const [visibleCount, setVisibleCount] = useState(24)

  useEffect(() => {
    loadCountries()
  }, [])

  const loadCountries = async () => {
    try {
      const data = await getAllCountries()
      setCountries(data)
    } catch (error) {
      console.error('Error loading countries:', error)
    }
  }

  return (
    <>
      <main className="explore-page page">
        <h1 className="explore-heading">Explore Countries</h1>

        <p className="section-label">
          Choose a country to view places, food, cafés and specialities.
        </p>

        <h2 className="section-title">Featured Destinations</h2>

        <div className="explore-grid">
          {featuredCountries.map((country) => (
            <Link
              key={country.name}
              to={`/explore/${country.name}`}
              className="explore-card"
            >
              <img src={country.image} alt={country.name} />

              <div className="explore-card-body">
                <span className="category-tag">Featured</span>

                <h2>{country.name}</h2>

                <p>{country.description}</p>

                <button type="button" className="btn-details">
                  View {country.name}
                </button>
              </div>
            </Link>
          ))}
        </div>

        <h2 className="section-title all-countries-title">
          Browse All Countries
        </h2>

        <div className="country-list-grid">
        {countries.slice(0, visibleCount).map((country) => (
            <Link
              key={country.id}
              to={`/explore/${country.name}`}
              className="country-list-card"
            >
              <h3>{country.name}</h3>

              <p>
                {country.capital || 'Capital not available'}, {country.region}
              </p>
            </Link>
          ))}
        </div>

        {visibleCount < countries.length && (
  <div className="show-more-wrapper">
    <button
      type="button"
      className="btn-details"
      onClick={() => setVisibleCount((prev) => prev + 24)}
    >
      Show More Countries
    </button>
  </div>
)}
      </main>

      <SiteFooter />
    </>
  )
}

function LoginPage() {

  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = async (e) => {
    e.preventDefault()

    try {

      const response = await loginUser({
        email,
        password,
      })

      localStorage.setItem('token', response.token)
      localStorage.setItem('name', response.name)

      window.location.href = '/diary'

    } catch (error) {
      console.error('Login failed:', error)
      alert('Invalid email or password')
    }
  }

  return (
    <>
      <main className="auth-page page">

        <div className="auth-card">

          <h1>Welcome Back</h1>

          <p className="section-label">
            Login to access your travel diary.
          </p>

          <form onSubmit={handleLogin} className="auth-form">

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

<input
  type="password"
  placeholder="Password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  
/>

            <button
              type="submit"
              className="btn-details"
            >
              Login
            </button>

          </form>

          <p className="auth-switch">
            Don’t have an account?

            <Link to="/signup">
              Signup
            </Link>
          </p>

        </div>

      </main>

      <SiteFooter />
    </>
  )
}

function SignupPage() {
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPasswordInfo, setShowPasswordInfo] = useState(false)
  const [passwordError, setPasswordError] = useState('')

  const handleSignup = async (e) => {
    e.preventDefault()

    const passwordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{12,}$/

if (!passwordRegex.test(password)) {
  setPasswordError(
    'Password does not match policy. Click i for details.'
  )
  return
}

    try {
      const response = await signupUser({
        name,
        email,
        password,
      })

      localStorage.setItem('token', response.token)
      localStorage.setItem('name', response.name)
      
window.location.href = '/diary'
      
    } catch (error) {
      console.error('Signup failed:', error)
      alert('Signup failed')
    }
  }

  return (
    <>
      <main className="auth-page page">
        <div className="auth-card">
          <h1>Create Account</h1>

          <p className="section-label">
            Signup to save your travel memories.
          </p>

          <form onSubmit={handleSignup} className="auth-form">
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

<div className="password-input-container">

  <input
    type="password"
    placeholder="Password"
    value={password}
    onChange={(e) => {
      setPassword(e.target.value)
      setPasswordError('')
    }}
    required
  />

  <span
    className="password-info-icon"
    onClick={() => setShowPasswordInfo(!showPasswordInfo)}
  >
    ⓘ
  </span>

</div>

{showPasswordInfo && (
  <div className="password-policy-popup">
    Password must have minimum 12 characters, one uppercase letter, one lowercase
    letter, one number and one special character.
  </div>
)}

{passwordError && (
  <p className="password-error">{passwordError}</p>
)}

            <button type="submit" className="btn-details">
              Signup
            </button>
          </form>

          <p className="auth-switch">
            Already have an account?
            <Link to="/login">Login</Link>
          </p>
        </div>
      </main>

      <SiteFooter />
    </>
  )
}




function CountryDetailsPage() {
  const { countryName } = useParams()

  const [activeFilter, setActiveFilter] = useState('all')
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  const formatTravelItems = (data) => {
    return data.map((item) => {
      const category = item.category || ''

      return {
        id: item.id,
        title: item.name,
        category:
          category.charAt(0).toUpperCase() +
          category.slice(1).toLowerCase(),
        filter:
          category.toLowerCase() === 'place'
            ? 'places'
            : category.toLowerCase() === 'cafe'
            ? 'cafes'
            : category.toLowerCase() === 'speciality'
            ? 'specialities'
            : category.toLowerCase(),
        country: item.country,
        description: item.description,
        image: item.imageUrl,
      }
    })
  }

  useEffect(() => {
    const fetchCountryItems = async () => {
      try {
        setLoading(true)
        const data = await getTravelItemsByCountry(countryName)
        setItems(formatTravelItems(data))
      } catch (error) {
        console.error('Error fetching country items:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchCountryItems()
  }, [countryName])

  const filteredItems = items.filter((item) => {
    return activeFilter === 'all' || item.filter === activeFilter
  })

  return (
    <>
      <main className="explore-page page">
        <Link to="/explore" className="link-arrow">
          ← Back to countries
        </Link>

        <h1 className="explore-heading">Explore {countryName}</h1>

        <p className="section-label">
          Places, local food, cafés and specialities in {countryName}.
        </p>

        <div className="filter-bar">
          {FILTERS.map((filter) => (
            <button
              key={filter.id}
              type="button"
              className={
                activeFilter === filter.id ? 'filter-btn active' : 'filter-btn'
              }
              onClick={() => setActiveFilter(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {loading && <p>Loading {countryName} travel items...</p>}

        <div className="explore-grid">
          {filteredItems.map((item) => (
            <article key={item.id} className="explore-card">
              <img src={item.image} alt={item.title} />

              <div className="explore-card-body">
                <span className="category-tag">{item.category}</span>

                <h2>{item.title}</h2>

                <p>{item.description}</p>

                <Link to={`/item/${item.id}`} className="btn-details">
                  View Details
                </Link>
              </div>
            </article>
          ))}
        </div>

        {!loading && filteredItems.length === 0 && (
          <p className="no-results">
            No data found for {countryName}. Add items from backend first.
          </p>
        )}
      </main>

      <SiteFooter />
    </>
  )
}

function ItemDetailsPage() {
  const { itemId } = useParams()

  const [item, setItem] = useState(null)
  const [loading, setLoading] = useState(true)
  const [aiInsights, setAiInsights] = useState('')
const [loadingInsights, setLoadingInsights] = useState(false)

  useEffect(() => {
    const fetchItem = async () => {
      try {
        setLoading(true)
        const data = await getTravelItemById(itemId)
        setItem(data)
      } catch (error) {
        console.error('Error fetching item details:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchItem()
  }, [itemId])

  if (loading) {
    return (
      <main className="explore-page page">
        <p>Loading details...</p>
      </main>
    )
  }

  if (!item) {
    return (
      <main className="explore-page page">
        <p>No details found.</p>
      </main>
    )
  }
  const handleGenerateInsights = async () => {
    try {
      setLoadingInsights(true)
  
      const response = await generateItemInsights({
        name: item.name,
        country: item.country,
        category: item.category,
        description: item.description,
      })
  
      setAiInsights(response.insights)
    } catch (error) {
      console.error('Error generating insights:', error)
    } finally {
      setLoadingInsights(false)
    }
  }
  return (
    <>
      <main className="explore-page page">
        <Link to={`/explore/${item.country}`} className="link-arrow">
          ← Back to {item.country}
        </Link>

        <div className="detail-layout">
          <img
            className="detail-image"
            src={item.imageUrl}
            alt={item.name}
          />

          <div className="detail-content">
            <span className="category-tag">{item.category}</span>

            <h1>{item.name}</h1>

            <p className="section-label">{item.country}</p>

            <p className="detail-description">{item.description}</p>

            {item.insightTitle1 && (
  <div className="insights-grid">
    <div className="insight-card">
      <h3>{item.insightTitle1}</h3>
      <p>{item.insightText1}</p>
    </div>

    <div className="insight-card">
      <h3>{item.insightTitle2}</h3>
      <p>{item.insightText2}</p>
    </div>

    <div className="insight-card">
      <h3>{item.insightTitle3}</h3>
      <p>{item.insightText3}</p>
    </div>
  </div>
)}

            <button type="button" className="btn-details">
              Save to Favorites
            </button>

            <div className="ai-insights-section">

  <button
    type="button"
    className="btn-details"
    onClick={handleGenerateInsights}
  >
    {loadingInsights
      ? 'Generating AI Insights...'
      : '✨ Generate AI Insights'}
  </button>

  {aiInsights && (
  <button
    type="button"
    className="btn-secondary"
    onClick={() => setAiInsights('')}
  >
    Clear Insights
  </button>
)}

  {aiInsights && (
    <div className="ai-insights-card">
      <h2>AI Travel Insights</h2>

      <pre>{aiInsights}</pre>
    </div>
  )}
</div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </>
  )
}

function AiPlannerPage() {
  const [destination, setDestination] = useState('')
  const [days, setDays] = useState('')
  const [budget, setBudget] = useState('')
  const [travelStyle, setTravelStyle] = useState('')

  const [loading, setLoading] = useState(false)
  const [plan, setPlan] = useState('')

  const handleGeneratePlan = async () => {
    try {
      setLoading(true)

      const response = await generateAiPlan({
        destination,
        days: Number(days),
        budget,
        travelStyle,
      })

      setPlan(response.plan)
    } catch (error) {
      console.error('Error generating AI plan:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSavePlan = async () => {
    try {
      await saveAiPlan({
        destination,
        days: Number(days),
        budget,
        travelStyle,
        plan,
      })

      alert('AI plan saved to Diary!')
    } catch (error) {
      console.error('Error saving AI plan:', error)
      alert('Failed to save plan')
    }
  }

  return (
    <>
      <main className="explore-page page">
        <h1 className="explore-heading">AI Trip Planner</h1>

        <p className="section-label">
          Generate smart travel itineraries using AI.
        </p>

        <div className="ai-planner-layout">
          <div className="ai-form">
            <input
              type="text"
              placeholder="Destination"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
            />

            <input
              type="number"
              placeholder="Number of Days"
              value={days}
              onChange={(e) => setDays(e.target.value)}
            />

            <input
              type="text"
              placeholder="Budget"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
            />

            <textarea
              placeholder="Travel style (cafes, food, luxury, backpacking...)"
              value={travelStyle}
              onChange={(e) => setTravelStyle(e.target.value)}
            />

            <button
              type="button"
              className="btn-details"
              onClick={handleGeneratePlan}
            >
              {loading ? 'AI is planning your trip...' : 'Generate AI Plan'}
            </button>
          </div>

          <div className="ai-helper-card">
            <span className="category-tag">AI Assistant</span>

            <h2>Plan smarter trips</h2>

            <p>
              Add your destination, number of days, budget and travel style.
              The AI will create a personalized itinerary for you.
            </p>

            <div className="ai-tip-list">
  <button
    type="button"
    onClick={() =>
      setTravelStyle('local food, street food, must-try dishes, food markets')
    }
  >
    ✨ Food-focused plans
  </button>

  <button
    type="button"
    onClick={() =>
      setTravelStyle('cafes, aesthetic coffee shops, slow mornings, dessert spots')
    }
  >
    ☕ Café hopping routes
  </button>

  <button
    type="button"
    onClick={() =>
      setTravelStyle('nature, mountains, beaches, adventure activities, scenic views')
    }
  >
    🏔 Nature and adventure ideas
  </button>

  <button
    type="button"
    onClick={() =>
      setTravelStyle('budget-friendly places, cheap eats, public transport, affordable stays')
    }
  >
    💰 Budget-friendly suggestions
  </button>
</div>
          </div>
        </div>

        {plan && (
  <div className="ai-result-card">
    <h2>Your AI Travel Plan</h2>

    <pre>{plan}</pre>

    <div className="ai-result-actions">
      <button
        type="button"
        className="btn-details"
        onClick={handleSavePlan}
      >
        Save Plan to Diary
      </button>

      <button
        type="button"
        className="btn-secondary"
        onClick={handleGeneratePlan}
      >
        Regenerate Plan
      </button>
    </div>
  </div>
)}
      </main>

      <SiteFooter />
    </>
  )
}

function TravelPlannerPage() {
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState('')
  const [sources, setSources] = useState([])
  const [loading, setLoading] = useState(false)

  const handleAskAI = async () => {
    try {
      setLoading(true)

      const data = await askTravelPlanner(question)

      setAnswer(data.answer)
      setSources(data.sources || [])
    } catch (error) {
      console.error('Error asking Travel Planner:', error)
      alert('Failed to get Travel Planner answer')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <main className="explore-page page">
        <h1 className="explore-heading">Travel Planner</h1>

        <p className="section-label">
          Ask questions from your saved travel knowledge.
        </p>

        <div className="ai-form">
          <textarea
            placeholder="Ask something like: What food should I try in Hanoi?"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
          />

          <button
            type="button"
            className="btn-details"
            onClick={handleAskAI}
          >
            {loading ? 'Thinking...' : 'Ask Travel AI'}
          </button>
        </div>

        {answer && (
          <div className="ai-result-card">
            <h2>Travel AI Answer</h2>

            <pre>{answer}</pre>

            {sources.length > 0 && (
              <div className="rag-sources">
                <h3>Sources Used</h3>

                <div className="rag-source-list">
                  {sources.map((source, index) => (
                    <div key={index} className="rag-source-card">
                      <p>
                        <strong>Source:</strong> {source.sourceName}
                      </p>

                      <p>
                        <strong>Type:</strong> {source.sourceType}
                      </p>

                      <p>
                        <strong>Country:</strong> {source.country}
                      </p>

                      <p>
                        <strong>Topic:</strong> {source.topic}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      <SiteFooter />
    </>
  )
}



function DiaryPage() {
  const [plans, setPlans] = useState([])
  const [memories, setMemories] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchDiaryData = async () => {
      try {
        const plansData = await getSavedAiPlans()
        setPlans(plansData)

        const memoryData = await getDiaryMemories()
        setMemories(memoryData)
      } catch (error) {
        console.error('Error fetching diary data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchDiaryData()
  }, [])

  const handleDeleteMemory = async (id) => {
    try {
      await deleteDiaryMemory(id)
      setMemories((prev) => prev.filter((memory) => memory.id !== id))
      alert('Memory deleted')
    } catch (error) {
      console.error('Error deleting memory:', error)
      alert('Failed to delete memory')
    }
  }

  const handleDeletePlan = async (id) => {
    try {
      await deleteSavedAiPlan(id)
      setPlans((prevPlans) => prevPlans.filter((plan) => plan.id !== id))
      alert('Diary entry deleted')
    } catch (error) {
      console.error('Error deleting diary entry:', error)
      alert('Failed to delete diary entry')
    }
  }

  return (
    <>
      <main className="explore-page page">
        <div className="diary-header">
          <div>
            <h1 className="explore-heading">My Travel Diary</h1>
            <p className="section-label">
              Saved AI plans, memories and travel ideas.
            </p>
          </div>

          <Link to="/add-memory" className="btn-details diary-add-btn">
            + Add Memory
          </Link>
        </div>

        {loading && <p>Loading diary...</p>}

        <section className="diary-section">
          <div className="diary-section-title">
            <span className="diary-section-icon">🖼️</span>
            <h2>Travel Memories</h2>
          </div>

          {memories.length === 0 && !loading && (
            <p className="no-results">
              No memories yet. Add your first travel memory.
            </p>
          )}

          <div className="memory-grid">
            {memories.map((memory) => (
            <Link
            key={memory.id}
            to={`/memory/${memory.id}`}
            className="memory-card memory-card-link"
          >
                {memory.photoUrl && (
                  <img src={memory.photoUrl} alt={memory.title} />
                )}

                <div className="memory-card-body">
                  <span className="category-tag">{memory.mood}</span>

                  <h2>{memory.title}</h2>

                  <p className="memory-date">📅 {memory.travelDate}</p>

                  <p>{memory.note}</p>

                  <button
                    type="button"
                    className="delete-btn"
                    onClick={() => handleDeleteMemory(memory.id)}
                  >
                    🗑 Delete Memory
                  </button>
                </div>
                </Link>
            ))}
          </div>
        </section>

        <section className="diary-section">
          <div className="diary-section-title">
            <span className="diary-section-icon">💼</span>
            <h2>Saved AI Plans</h2>
          </div>

          {!loading && plans.length === 0 && (
            <p className="no-results">No AI plans saved yet.</p>
          )}

          <div className="saved-plans-grid">
            {plans.map((plan) => (
              <article key={plan.id} className="diary-card saved-plan-card">
                <span className="category-tag">AI Plan</span>

                <h2>{plan.destination}</h2>

                <p>
                  {plan.days} days • {plan.budget}
                </p>

                <p className="diary-style">Style: {plan.travelStyle}</p>

                <div className="diary-actions">
                  <Link to={`/diary/${plan.id}`} className="btn-details">
                    View Plan
                  </Link>

                  <button
                    type="button"
                    className="delete-btn"
                    onClick={() => handleDeletePlan(plan.id)}
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  )
}
  

  
function AddMemoryPage() {
  const navigate = useNavigate()

  const [memoryTitle, setMemoryTitle] = useState('')
  const [travelDate, setTravelDate] = useState('')
  const [mood, setMood] = useState('')
 // const [photoUrl, setPhotoUrl] = useState('')
 const [selectedFile, setSelectedFile] = useState(null)
  const [note, setNote] = useState('')

  const handleSaveMemory = async () => {
    try {
      let uploadedImageUrl = ''

      if (selectedFile) {
      
        const uploadResponse =
          await uploadMemoryImage(selectedFile)
      
        uploadedImageUrl = uploadResponse.imageUrl
      }

      await saveDiaryMemory({
        title: memoryTitle,
        travelDate,
        mood,
        photoUrl: uploadedImageUrl,
        note,
      })
      alert('Memory added to diary!')
      navigate('/diary')
    } catch (error) {
      console.error('Error saving memory:', error)
      alert('Failed to save memory')
    }
  }

  return (
    <>
      <main className="explore-page page add-memory-page">
        <div className="add-memory-top">
          <Link to="/diary" className="link-arrow">
            ← Back to Diary
          </Link>

          <h1 className="memory-page-title">
            Add Travel Memory
          </h1>

          <p className="section-label">
            Capture your favourite travel moment.
          </p>
        </div>

        <div className="memory-form">
          <h2>New Memory</h2>

          <input
            type="text"
            placeholder="Memory title"
            value={memoryTitle}
            onChange={(e) => setMemoryTitle(e.target.value)}
          />

          <input
            type="date"
            value={travelDate}
            onChange={(e) => setTravelDate(e.target.value)}
          />

          <input
            type="text"
            placeholder="Mood"
            value={mood}
            onChange={(e) => setMood(e.target.value)}
          />

<input
  type="file"
  accept="image/*"
  onChange={(e) => setSelectedFile(e.target.files[0])}
/>

          <textarea
            placeholder="Write a short memory..."
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />

          <button
            type="button"
            className="btn-details"
            onClick={handleSaveMemory}
          >
            Add Memory
          </button>
        </div>
      </main>

      <SiteFooter />
    </>
  )
}
   
    
function MemoryDetailsPage() {
  const { memoryId } = useParams()

  const [memory, setMemory] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchMemory = async () => {
      try {
        const data = await getDiaryMemoryById(memoryId)
        setMemory(data)
      } catch (error) {
        console.error('Error fetching memory:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchMemory()
  }, [memoryId])

  if (loading) {
    return (
      <main className="explore-page page">
        <p>Loading memory...</p>
      </main>
    )
  }

  if (!memory) {
    return (
      <main className="explore-page page">
        <p>Memory not found.</p>
      </main>
    )
  }

  return (
    <>
      <main className="explore-page page">

        <Link to="/diary" className="link-arrow">
          ← Back to Diary
        </Link>

        <div className="memory-details-page">

          <img
            className="memory-details-image"
            src={memory.photoUrl}
            alt={memory.title}
          />

          <div className="memory-details-content">

            <span className="category-tag">
              {memory.mood}
            </span>

            <h1>{memory.title}</h1>

            <p className="memory-date">
              📅 {memory.travelDate}
            </p>

            <p className="memory-story">
              {memory.note}
            </p>

          </div>

        </div>

      </main>

      <SiteFooter />
    </>
  )
}

 

function DiaryDetailPage() {
  const { planId } = useParams()

  const [plan, setPlan] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchPlan = async () => {
      try {
        const data = await getSavedAiPlanById(planId)
        setPlan(data)
      } catch (error) {
        console.error('Error fetching diary plan:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchPlan()
  }, [planId])

  if (loading) {
    return (
      <main className="explore-page page">
        <p>Loading diary entry...</p>
      </main>
    )
  }

  if (!plan) {
    return (
      <main className="explore-page page">
        <p>Diary entry not found.</p>
      </main>
    )
  }

  return (
    <>
      <main className="explore-page page">
        <Link to="/diary" className="link-arrow">
          ← Back to Diary
        </Link>

        <div className="detail-layout">
          <div className="detail-content">
            <span className="category-tag">AI Travel Plan</span>

            <h1>{plan.destination}</h1>

            <p className="section-label">
              {plan.days} days • {plan.budget}
            </p>

            <p className="detail-description">
              Travel style: {plan.travelStyle}
            </p>

            <div className="ai-result-card">
              <pre>{plan.plan}</pre>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </>
  )
}

function ProtectedRoute({ children }) {
  const token = localStorage.getItem('token')

  if (!token) {
    return <Navigate to="/login" />
  }

  return children
}

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Navbar />

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/explore/:countryName" element={<CountryDetailsPage />} />
          <Route path="/item/:itemId" element={<ItemDetailsPage />} />
          <Route path="/ai-planner" element={<AiPlannerPage />} />
          <Route path="/travel-planner" element={<TravelPlannerPage />} />

          <Route
            path="/diary"
            element={
              <ProtectedRoute>
                <DiaryPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/diary/:planId"
            element={
              <ProtectedRoute>
                <DiaryDetailPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/add-memory"
            element={
              <ProtectedRoute>
                <AddMemoryPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/memory/:memoryId"
            element={
              <ProtectedRoute>
                <MemoryDetailsPage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App