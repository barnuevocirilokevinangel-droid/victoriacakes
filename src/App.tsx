import { useState, type MouseEvent } from 'react'
import {
  ArrowRight,
  CalendarDays,
  CakeSlice,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Heart,
  Images,
  MapPin,
  Menu,
  MessageCircle,
  UsersRound,
  X,
} from 'lucide-react'
import { categories, money, sizes, validPhone, waLink, type Cake } from './data/shop'
import { Brand, Flourish } from './components/Shared'
import { useShop } from './config/useShop'
import Wizard from './components/Wizard'

const slides = [
  ['portada', 'Torta de crema con rosas y frambuesas'],
  ['cerezas', 'Torta vintage en rosa con lazos y cerezas'],
  ['chocolate', 'Torta de chocolate con frutos rojos'],
]
const steps = [
  [
    CalendarDays,
    'Elige fecha, tamaño y sabor',
    'Revisa los cupos del taller y arma tu torta con los sabores que más te gustan.',
  ],
  [
    MessageCircle,
    'Confirma tu diseño por WhatsApp',
    'Comparte tu idea con Ruth y recibe el precio final con todos los detalles.',
  ],
  [
    Heart,
    'Separa tu fecha con el 50% y listo',
    'Al recibir tu adelanto, reservamos tu día y coordinamos el recojo o delivery.',
  ],
] as const

export default function App() {
  const shop = useShop()
  const [menu, setMenu] = useState(false)
  const [slide, setSlide] = useState(0)
  const [filter, setFilter] = useState('Todos')
  const [booking, setBooking] = useState<{ cake?: Cake; corporate?: boolean }>()
  const items = shop.items.filter((c) => !c.hidden)
  const real = 'Trabajos reales'
  const filtered = items.filter(
    (c) => filter === 'Todos' || (filter === real ? !c.sample : c.category === filter),
  )
  const reserve = (cake?: Cake) => {
    setMenu(false)
    setBooking({ cake })
  }
  const gallery = (e: MouseEvent, choice = 'Todos') => {
    e.preventDefault()
    setFilter(choice)
    setMenu(false)
    document.getElementById('catalogo')?.scrollIntoView()
  }
  return (
    <>
      <header className="topbar">
        <div className="wrap flex h-full items-center justify-between">
          <Brand />
          <nav className={menu ? 'open' : ''} aria-label="Principal" id="navigation">
            <a href="#catalogo" onClick={(e) => gallery(e)}>
              Catálogo
            </a>
            <a href="#como-pedir" onClick={() => setMenu(false)}>
              Cómo pedir
            </a>
            <button onClick={() => reserve()}>Cotizar ahora</button>
          </nav>
          <div className="flex items-center gap-2">
            <button className="button book" onClick={() => reserve()}>
              <CalendarDays size={17} />
              Reservar mi torta
            </button>
            <button
              className="icon md:hidden"
              aria-label={menu ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={menu}
              aria-controls="navigation"
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <main onClick={() => setMenu(false)}>
        <section className="hero">
          <div className="hero-photo">
            <img
              key={slide}
              fetchPriority="high"
              alt={slides[slide][1]}
              src={'/images/' + slides[slide][0] + '.webp'}
            />
            <div className="pager">
              <button aria-label="Foto anterior" onClick={() => setSlide((slide + 2) % 3)}>
                <ChevronLeft />
              </button>
              {slides.map(([_id, title], i) => (
                <button
                  key={title}
                  className="dot"
                  aria-label={title}
                  aria-pressed={slide === i}
                  onClick={() => setSlide(i)}
                />
              ))}
              <button aria-label="Foto siguiente" onClick={() => setSlide((slide + 1) % 3)}>
                <ChevronRight />
              </button>
            </div>
          </div>
          <div className="wrap hero-content">
            <div className="eyebrow">
              <Flourish />
              Pastelería artesanal
            </div>
            <h1>
              Por fuera un recuerdo.
              <br />
              Por dentro, un sabor
              <br />
              <em>que lo sostiene.</em>
            </h1>
            <p>Cada torta se hornea bajo pedido, con receta de casa y decoración hecha a mano.</p>
            <div className="actions">
              <button className="button" onClick={() => reserve()}>
                Armar y cotizar mi torta en 1 min <ArrowRight size={19} />
              </button>
              <a href="#catalogo" className="secondary-link" onClick={(e) => gallery(e, real)}>
                <Images size={17} />
                Ver trabajos reales
              </a>
            </div>
            <div className="trust">
              <span>
                <CakeSlice />
                Horneado bajo pedido
              </span>
              <i />
              <span>
                <Clock3 />
                Cupos limitados por día
              </span>
              <i />
              <span>
                <MapPin />
                Chimbote y Nuevo Chimbote
              </span>
            </div>
          </div>
        </section>

        <section id="catalogo" className="wrap section text-center">
          <h2 className="ornament">
            <Flourish />
            <span>
              Tortas para <em>cada ocasión</em>
            </span>
            <Flourish />
          </h2>
          <div className="filters" aria-label="Filtrar tortas">
            {[...categories, ...(filter === real ? [real] : [])].map((c) => (
              <button key={c} aria-pressed={filter === c} onClick={() => setFilter(c)}>
                {c}
              </button>
            ))}
          </div>
          <div className="cake-grid">
            {filtered.map((c) => (
              <article key={c.id} className="product">
                <button className="product-image" onClick={() => reserve(c)} aria-label={'Cotizar ' + c.name}>
                  <img
                    alt={c.name}
                    className={c.image.endsWith('hero-cake.png') ? 'cutout' : ''}
                    src={c.image}
                    loading="lazy"
                  />
                  {!c.sample && <small>Del taller</small>}
                </button>
                <div className="product-text">
                  <h3>{c.name}</h3>
                  <div>
                    <span>
                      <UsersRound size={15} />
                      {sizes[c.size].portions} porciones
                    </span>
                    <strong>Desde {money(Math.max(c.price, shop.config.prices[c.size]))}</strong>
                  </div>
                  <button onClick={() => reserve(c)}>
                    Quiero una similar
                    <ArrowRight size={16} />
                  </button>
                </div>
              </article>
            ))}
          </div>
          {!filtered.length && (
            <p className="py-8">
              Pronto tendremos más modelos aquí.{' '}
              <button className="underline" onClick={() => reserve()}>
                Cotiza tu propio diseño
              </button>
            </p>
          )}
          {filter === real ? (
            <button className="button mt-8" onClick={() => setFilter('Todos')}>
              Ver todo el catálogo
            </button>
          ) : (
            <p className="caption mt-7">
              Los modelos sin el sello «Del taller» son imágenes de inspiración. El precio final depende del
              diseño.
            </p>
          )}
        </section>
        <section className="how section" id="como-pedir">
          <div className="wrap text-center">
            <h2 className="ornament">
              <Flourish />
              <span>
                Cómo <em>pedir</em>
              </span>
              <Flourish />
            </h2>
            <div className="steps">
              {steps.map(([Icon, title, copy], i) => (
                <div key={title}>
                  <div className="step-symbol">
                    <Icon />
                    <span>{i + 1}</span>
                  </div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
              ))}
            </div>
            <button className="button" onClick={() => reserve()}>
              Reservar mi torta <ArrowRight size={18} />
            </button>
          </div>
        </section>
        <section className="wrap section atelier" id="taller">
          <img src="/images/taller.webp" alt="Detalle de una decoración de crema a mano" loading="lazy" />
          <div>
            <div className="eyebrow">
              <Flourish />
              Nuestro taller
            </div>
            <h2>
              Somos Ruth <em>y Sheyla</em>
            </h2>
            <p>
              En nuestro taller de Nuevo Chimbote horneamos con receta de casa. Entre capa y capa va un
              relleno generoso, y sobre cada torta, un nombre, una flor o ese pequeño detalle que nos
              contaste.
            </p>
            <p>
              Lo hacemos todo a mano, desde la primera mezcla hasta la última letra. Cada pedido apoya el
              trabajo de las mujeres de nuestro taller.
            </p>
            <button className="secondary-link" onClick={() => reserve()}>
              Cuéntanos tu idea <ArrowRight size={17} />
            </button>
          </div>
        </section>
      </main>
      <footer>
        <div className="wrap">
          <Brand />
          <p>
            Chimbote y Nuevo Chimbote
            <br />
            Lunes a sábado · 9 a. m. a 7 p. m.
          </p>
          <button onClick={() => setBooking({ corporate: true })}>Pedidos para empresas</button>
          {validPhone(shop.config.whatsapp) && (
            <a
              target="_blank"
              rel="noreferrer"
              href={waLink(shop.config.whatsapp, '¡Hola, Ruth! Me gustaría consultar por una torta.')}
            >
              WhatsApp
            </a>
          )}
          <a href="/admin">Acceso al taller</a>
        </div>
      </footer>
      {booking && <Wizard {...booking} shop={shop} close={() => setBooking(undefined)} />}
    </>
  )
}
