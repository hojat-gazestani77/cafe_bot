import { useEffect, useMemo, useState } from 'react'
import './App.css'

const sampleTrips = [
  {
    id: 1,
    image: '/images/trip-mountain.jpg',
    name: 'ماجراجویی آخر هفته در کوهستان',
    location: 'مقصد کوهستانی',
    date: 'تاریخ به‌زودی اعلام می‌شود',
    difficulty: 'متوسط',
    distance: '۱۲ کیلومتر',
    elevation: '۶۵۰+ متر',
    description:
      'یک برنامه یک‌روزه کوهنوردی با چشم‌اندازهای زیبا و همراهی یک گروه دوستانه.',
    capacity: 12,
    spotsLabel: 'ظرفیت محدود',
  },
  {
    id: 2,
    image: '/images/trip-forest.jpg',
    name: 'مسیر جنگل و خط‌الرأس',
    location: 'مقصد کوهستانی',
    date: 'تاریخ به‌زودی اعلام می‌شود',
    difficulty: 'آسان',
    distance: '۸ کیلومتر',
    elevation: '۳۰۰+ متر',
    description:
      'یک پیمایش دوستانه در مسیرهای جنگلی و ارتفاعات خوش‌منظره.',
    capacity: 40,
    spotsLabel: 'ثبت درخواست آزاد است',
  },
  {
    id: 3,
    image: '/images/trip-summit.jpg',
    name: 'چالش ارتفاعات بلند',
    location: 'مقصد کوهستانی',
    date: 'تاریخ به‌زودی اعلام می‌شود',
    difficulty: 'سخت',
    distance: '۱۶ کیلومتر',
    elevation: '۱۱۰۰+ متر',
    description:
      'یک مسیر چالش‌برانگیزتر برای کوهنوردان باتجربه و علاقه‌مند به ارتفاع.',
    capacity: 8,
    spotsLabel: 'ظرفیت محدود',
  },
]

const filters = ['همه برنامه‌ها', 'آسان', 'متوسط', 'سخت']

function App() {
  const [activeFilter, setActiveFilter] = useState('همه برنامه‌ها')
  const [search, setSearch] = useState('')
  const [requestedTrips, setRequestedTrips] = useState([])
  const [selectedTrip, setSelectedTrip] = useState(null)

  const filteredTrips = useMemo(() => {
    return sampleTrips.filter((trip) => {
      const matchesDifficulty =
        activeFilter === 'همه برنامه‌ها' ||
        trip.difficulty === activeFilter

      const searchText = `${trip.name} ${trip.location} ${trip.description}`
      const matchesSearch = searchText
        .toLowerCase()
        .includes(search.toLowerCase())

      return matchesDifficulty && matchesSearch
    })
  }, [activeFilter, search])

  useEffect(() => {
    if (!selectedTrip) return

    const onKey = (event) => {
      if (event.key === 'Escape') setSelectedTrip(null)
    }

    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'

    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [selectedTrip])

  function requestToJoin(tripId) {
    setRequestedTrips((current) =>
      current.includes(tripId) ? current : [...current, tripId],
    )
  }

  return (
    <main className="app-shell" dir="rtl">
      <header className="topbar">
        <a className="brand" href="/" aria-label="صفحه اصلی دنالی">
          <span className="brand-mark">▲</span>
          <span>دنالی</span>
        </a>

        <nav className="top-nav" aria-label="منوی اصلی">
          <a className="nav-link active" href="#trips">برنامه‌های کوهنوردی</a>
          <a className="nav-link" href="#about">درباره ما</a>
        </nav>

        <button className="profile-button" type="button">
          مهمان
        </button>
      </header>

      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">طبیعت‌گردی، دوستی، ماجراجویی</p>
          <h1>ماجراجویی بعدی<br />از اینجا شروع می‌شود.</h1>
          <p className="hero-description">
            برنامه‌های آخر هفته را پیدا کن، با کوهنوردان دیگر آشنا شو
            و مسیر بعدی خودت را انتخاب کن.
          </p>
          <a className="primary-link" href="#trips">
            مشاهده برنامه‌ها <span aria-hidden="true">←</span>
          </a>
        </div>

        <div className="hero-decoration" aria-hidden="true">
          <img
            className="hero-image"
            src="/images/denali-hero.png"
            alt=""
          />
          <span className="sun" />
          <span className="mountain mountain-back" />
          <span className="mountain mountain-front" />
          <span className="mountain mountain-small" />
        </div>
      </section>

      <section className="trips-section" id="trips">
        <div className="section-heading">
          <div>
            <p className="eyebrow">برای آخر هفته برنامه‌ریزی کن</p>
            <h2>برنامه‌های پیش رو</h2>
            <p className="section-description">
              مسیری متناسب با توانایی خودت پیدا کن و درخواست همراهی بده.
            </p>
          </div>
          <span className="sample-label">اطلاعات نمونه</span>
        </div>

        <div className="trip-controls">
          <label className="search-box">
            <span aria-hidden="true">⌕</span>
            <input
              type="search"
              placeholder="جست‌وجوی برنامه‌ها..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="جست‌وجوی برنامه‌ها"
            />
          </label>

          <div className="filter-list" aria-label="فیلتر بر اساس سختی مسیر">
            {filters.map((filter) => (
              <button
                className={`filter-button ${activeFilter === filter ? 'selected' : ''}`}
                key={filter}
                onClick={() => setActiveFilter(filter)}
                type="button"
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="trip-grid">
          {filteredTrips.map((trip) => {
            const requested = requestedTrips.includes(trip.id)

            return (
              <article className="trip-card" key={trip.id}>
                <div className={`trip-art trip-art-${trip.id}`}>
                  <img
                    className="trip-card-image"
                    src={trip.image}
                    alt={trip.name}
                  />
                  <span className="trip-art-label">برنامه کوهنوردی</span>
                  <span className="difficulty-tag">{trip.difficulty}</span>
                </div>

                <div className="trip-card-content">
                  <p className="trip-location">{trip.location}</p>
                  <h3>{trip.name}</h3>
                  <p className="trip-description">{trip.description}</p>

                  <div className="trip-facts">
                    <span>◷ {trip.date}</span>
                    <span>↗ {trip.distance}</span>
                    <span>↑ {trip.elevation}</span>
                  </div>

                  <div className="trip-card-footer">
                    <span className="spots-label">{trip.spotsLabel}</span>
                    <div className="trip-actions">
                      <button
                        className="details-button"
                        onClick={() => setSelectedTrip(trip)}
                        type="button"
                      >
                        جزئیات
                      </button>
                      <button
                        className={`join-button ${requested ? 'requested' : ''}`}
                        onClick={() => requestToJoin(trip.id)}
                        disabled={requested}
                        type="button"
                      >
                        {requested ? 'درخواست ثبت شد' : 'درخواست عضویت'}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        {filteredTrips.length === 0 && (
          <p className="empty-state">برنامه‌ای با این مشخصات پیدا نشد.</p>
        )}
      </section>

      {selectedTrip && (
        <div
          className="trip-modal-backdrop"
          onClick={() => setSelectedTrip(null)}
        >
          <section
            className="trip-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="trip-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close"
              type="button"
              onClick={() => setSelectedTrip(null)}
              aria-label="بستن"
            >
              ×
            </button>

            <p className="eyebrow">جزئیات برنامه کوهنوردی</p>
            <h2 id="trip-modal-title">{selectedTrip.name}</h2>
            <p className="trip-location">{selectedTrip.location}</p>
            <p className="modal-description">{selectedTrip.description}</p>

            <div className="modal-facts">
              <div><span>سختی مسیر</span><strong>{selectedTrip.difficulty}</strong></div>
              <div><span>مسافت</span><strong>{selectedTrip.distance}</strong></div>
              <div><span>افزایش ارتفاع</span><strong>{selectedTrip.elevation}</strong></div>
              <div><span>زمان برنامه</span><strong>{selectedTrip.date}</strong></div>
              <div><span>ظرفیت</span><strong>{selectedTrip.capacity}</strong></div>
            </div>

            <button
              className="join-button modal-join-button"
              type="button"
              disabled={requestedTrips.includes(selectedTrip.id)}
              onClick={() => {
                requestToJoin(selectedTrip.id)
                setSelectedTrip(null)
              }}
            >
              {requestedTrips.includes(selectedTrip.id)
                ? 'درخواست ثبت شده است'
                : 'درخواست عضویت در برنامه'}
            </button>
          </section>
        </div>
      )}

      <section className="about-section" id="about">
        <p className="eyebrow">برای علاقه‌مندان به طبیعت</p>
        <h2>مسیرهای خوب، همراهان خوب</h2>
        <p>
          دنالی فضایی برای جمع شدن دوستان و علاقه‌مندان به کوهنوردی است.
          برای شرکت در هر برنامه درخواست بده، منتظر تأیید مدیر بمان و پس از
          پذیرش، لینک ورود به گروه تلگرام همان برنامه را دریافت کن.
        </p>
      </section>

      <footer className="footer">
        <span>▲ دنالی</span>
        <span>همراه شو، مسیرت را پیدا کن.</span>
      </footer>
    </main>
  )
}

export default App
