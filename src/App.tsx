import { useState, type MouseEvent } from 'react'
import {
  ArrowRight,
  CalendarDays,
  CakeSlice,
  ChevronLeft,
  ChevronRight,
  HandHeart,
  Heart,
  Images,
  CalendarCheck,
  Menu,
  MessageCircle,
  X,
} from 'lucide-react'
import { categories, money, portionLabel, sizes, validPhone, waLink, type Cake } from './data/shop'
import { Brand, Disclosure, Flourish, PortionIcon } from './components/Shared'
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
  const { flavors, fillings, disabled, whatsapp } = shop.config
  const available = (names: string[]) => names.filter((n) => !disabled.includes(n)).join(', ')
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
            <p className="hero-description">Tortas personalizadas y decoradas a mano por Ruth y Sheyla.</p>
            <div className="rating">
              <strong>★ 4.9</strong> · Familias en Chimbote y Nuevo Chimbote
            </div>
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
                Receta casera bajo pedido
              </span>
              <span>
                <HandHeart />
                Relleno generoso a mano
              </span>
              <span>
                <CalendarCheck />
                Separa tu fecha con el 50%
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
          <div className="portion-guide">
            <Disclosure title="Guía de porciones">
              <div className="portion-options">
                {sizes.map((size, i) => (
                  <div key={size.name}>
                    <PortionIcon index={i} />
                    <strong>{size.name}</strong>
                    <span>{portionLabel(i)}</span>
                  </div>
                ))}
              </div>
            </Disclosure>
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
                    <span>{portionLabel(c.size)}</span>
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
        <section className="faq wrap">
          <h2 className="ornament">
            <Flourish />
            <span>
              Preguntas <em>frecuentes</em>
            </span>
            <Flourish />
          </h2>
          <Disclosure title="¿Cómo separar mi fecha?">
            <p>
              Elige un día disponible con al menos {shop.config.leadHours} horas de anticipación. Ruth te
              confirmará el diseño y el precio final por WhatsApp. Reservamos tu fecha al recibir el 50% de
              adelanto.
            </p>
          </Disclosure>
          <Disclosure title="Sabores y rellenos">
            <p>
              <b>Kekes</b> · {available(flavors)}.
            </p>
            <p>
              <b>Rellenos</b> · {available(fillings)}.
            </p>
            <p>
              Si tienes alergias, indícalas al cotizar. Ruth revisará contigo los ingredientes antes de
              confirmar.
            </p>
          </Disclosure>
          <Disclosure title="Cuidados y traslado">
            <p>
              Lleva la caja sobre una superficie plana, a la sombra y lejos del calor. Al recogerla, consulta
              con Ruth cómo conservarla según el relleno y la decoración.
            </p>
          </Disclosure>
          <Disclosure title="Recojo y delivery">
            <p>
              Recoge tu torta en nuestro taller de Nuevo Chimbote o pide delivery en Chimbote y Nuevo
              Chimbote. Coordinamos por WhatsApp el horario y el costo del envío según la zona.
            </p>
          </Disclosure>
        </section>
      </main>
      {validPhone(whatsapp) && !booking && (
        <a
          className="wa-float"
          href={waLink(whatsapp, '¡Hola, Ruth! Quiero cotizar una torta personalizada.')}
          target="_blank"
          rel="noreferrer"
          aria-label="Escribir a Ruth por WhatsApp"
        >
          <svg viewBox="0 0 32 32" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 23A13 13 0 1 1 10 27.5L3 29.5Z" />
            <path
              fill="currentColor"
              stroke="none"
              d="M12 9c-.7-.6-2.4-.2-3.2 1.2C6 15.5 17 26.4 22.1 22.4c1.1-.9 1.5-2.6.9-3.1l-3.9-1.9c-.7-.3-1.7 2-2.3 1.8a11 11 0 0 1-4.5-4.6c-.2-.6 2-1.6 1.6-2.3Z"
            />
          </svg>
        </a>
      )}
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
