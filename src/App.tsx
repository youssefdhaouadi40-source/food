import { useState, useEffect } from 'react'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
      
      const sections = ['home', 'about', 'menu', 'gallery', 'reservation']
      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveSection(section)
            break
          }
        }
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMenuOpen(false)
  }

  const menuItems = [
    {
      category: 'Appetizers',
      items: [
        { name: 'Tuna Tartare', description: 'Sushi-grade tuna, avocado mousse, sesame tuile, yuzu', price: '28' },
        { name: 'Foie Gras Terrine', description: 'Sauternes gelée, brioche toast, fig compote', price: '34' },
        { name: 'Burrata', description: 'Heirloom tomatoes, aged balsamic, basil oil', price: '24' },
      ]
    },
    {
      category: 'Main Courses',
      items: [
        { name: 'Wagyu Ribeye', description: 'A5 Japanese wagyu, truffle jus, roasted bone marrow, pommes purée', price: '145' },
        { name: 'Lobster Thermidor', description: 'Maine lobster, cognac cream, gruyère gratin', price: '89' },
        { name: 'Duck Confit', description: 'Crispy leg, cherry gastrique, pommes sarladaises', price: '56' },
        { name: 'Chilean Sea Bass', description: 'Miso glaze, baby bok choy, shiitake dashi', price: '68' },
      ]
    },
    {
      category: 'Desserts',
      items: [
        { name: 'Chocolate Soufflé', description: 'Valrhona dark chocolate, crème anglaise, 20 min preparation', price: '22' },
        { name: 'Crème Brûlée', description: 'Madagascar vanilla bean, caramelized sugar, fresh berries', price: '18' },
        { name: 'Tarte Tatin', description: 'Caramelized apple, vanilla ice cream, salted caramel', price: '20' },
      ]
    }
  ]

  const galleryImages = [
    { url: 'https://images.pexels.com/photos/15671411/pexels-photo-15671411.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800', alt: 'Gourmet dish' },
    { url: 'https://images.pexels.com/photos/9552120/pexels-photo-9552120.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800', alt: 'Elegant appetizer' },
    { url: 'https://images.pexels.com/photos/29101361/pexels-photo-29101361.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800', alt: 'Fine dining plate' },
    { url: 'https://images.pexels.com/photos/36563571/pexels-photo-36563571.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800', alt: 'Seared fish' },
    { url: 'https://images.pexels.com/photos/28245166/pexels-photo-28245166.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800', alt: 'Shrimp dish' },
    { url: '/images/restaurant.jpg', alt: 'Restaurant interior' },
  ]

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 font-sans">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-stone-950/95 backdrop-blur-md py-4 shadow-2xl' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-serif italic text-amber-500">É</span>
            <span className="text-xl font-serif tracking-widest uppercase">Élégance</span>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-10">
            {['home', 'about', 'menu', 'gallery', 'reservation'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className={`text-sm tracking-widest uppercase transition-colors duration-300 hover:text-amber-500 ${activeSection === item ? 'text-amber-500' : 'text-stone-300'}`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span className={`w-6 h-0.5 bg-stone-100 transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`w-6 h-0.5 bg-stone-100 transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`} />
            <span className={`w-6 h-0.5 bg-stone-100 transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden absolute top-full left-0 right-0 bg-stone-950/98 backdrop-blur-lg transition-all duration-500 ${isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
          <div className="flex flex-col items-center py-8 gap-6">
            {['home', 'about', 'menu', 'gallery', 'reservation'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="text-lg tracking-widest uppercase hover:text-amber-500 transition-colors"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/hero.jpg"
            alt="Luxury restaurant"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-stone-950/70 via-stone-950/50 to-stone-950" />
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <div className="mb-6">
            <span className="text-amber-500 text-sm tracking-[0.3em] uppercase">Experience</span>
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif mb-6 leading-tight">
            The Art of
            <span className="block text-amber-500 italic">Fine Dining</span>
          </h1>
          <p className="text-stone-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            Where culinary mastery meets exquisite ambiance. An unforgettable journey through flavors crafted with passion.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => scrollToSection('reservation')}
              className="px-10 py-4 bg-amber-500 text-stone-950 font-medium tracking-wider uppercase text-sm hover:bg-amber-400 transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/20"
            >
              Reserve a Table
            </button>
            <button
              onClick={() => scrollToSection('menu')}
              className="px-10 py-4 border border-stone-400 text-stone-100 font-medium tracking-wider uppercase text-sm hover:bg-stone-100 hover:text-stone-950 transition-all duration-300"
            >
              View Menu
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-stone-400 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-amber-500 rounded-full" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-32 h-32 border border-amber-500/30" />
              <img
                src="/images/restaurant.jpg"
                alt="Our restaurant"
                className="w-full h-[500px] object-cover relative z-10"
              />
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-amber-500" />
            </div>
            
            <div className="space-y-8">
              <div>
                <span className="text-amber-500 text-sm tracking-[0.3em] uppercase">Our Story</span>
                <h2 className="text-4xl md:text-5xl font-serif mt-4">
                  A Legacy of <span className="italic text-amber-500">Excellence</span>
                </h2>
              </div>
              <p className="text-stone-400 leading-relaxed text-lg">
                Since 1987, Élégance has been the epitome of culinary excellence. Our philosophy is rooted in tradition while embracing innovation, creating dishes that tell a story of passion and precision.
              </p>
              <p className="text-stone-400 leading-relaxed text-lg">
                Every ingredient is sourced with care, every plate is a canvas, and every meal is an unforgettable experience. Our Michelin-starred chefs bring decades of expertise to create moments of pure gastronomic bliss.
              </p>
              
              <div className="grid grid-cols-3 gap-8 pt-8 border-t border-stone-800">
                <div className="text-center">
                  <div className="text-3xl font-serif text-amber-500">35+</div>
                  <div className="text-stone-500 text-sm tracking-wider uppercase mt-2">Years</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-serif text-amber-500">3</div>
                  <div className="text-stone-500 text-sm tracking-wider uppercase mt-2">Stars</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-serif text-amber-500">50K+</div>
                  <div className="text-stone-500 text-sm tracking-wider uppercase mt-2">Guests</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-24 md:py-32 bg-gradient-to-b from-stone-900 to-stone-950">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-amber-500 text-sm tracking-[0.3em] uppercase">Discover</span>
            <h2 className="text-4xl md:text-5xl font-serif mt-4">
              Our <span className="italic text-amber-500">Menu</span>
            </h2>
            <div className="w-20 h-0.5 bg-amber-500 mx-auto mt-6" />
          </div>

          <div className="space-y-20">
            {menuItems.map((category, catIndex) => (
              <div key={catIndex}>
                <h3 className="text-2xl font-serif text-center mb-12 text-stone-300">{category.category}</h3>
                <div className="space-y-6">
                  {category.items.map((item, itemIndex) => (
                    <div key={itemIndex} className="group flex justify-between items-start gap-4 py-4 border-b border-stone-800/50 hover:border-amber-500/30 transition-colors duration-300">
                      <div className="flex-1">
                        <div className="flex items-center gap-4">
                          <h4 className="text-xl font-serif group-hover:text-amber-500 transition-colors duration-300">{item.name}</h4>
                          <div className="flex-1 border-b border-dotted border-stone-700 hidden sm:block" />
                          <span className="text-amber-500 font-serif text-xl">${item.price}</span>
                        </div>
                        <p className="text-stone-500 mt-2 text-sm">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <p className="text-stone-500 italic">
              * Prices subject to change. Please inform your server of any allergies.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-amber-500 text-sm tracking-[0.3em] uppercase">Visual Journey</span>
            <h2 className="text-4xl md:text-5xl font-serif mt-4">
              Culinary <span className="italic text-amber-500">Masterpieces</span>
            </h2>
            <div className="w-20 h-0.5 bg-amber-500 mx-auto mt-6" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {galleryImages.map((image, index) => (
              <div key={index} className={`relative overflow-hidden group cursor-pointer ${index === 0 || index === 3 ? 'md:col-span-2 md:row-span-2' : ''}`}>
                <img
                  src={image.url}
                  alt={image.alt}
                  className={`w-full object-cover transition-transform duration-700 group-hover:scale-110 ${index === 0 || index === 3 ? 'h-64 md:h-full' : 'h-64'}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <p className="text-stone-300 text-sm tracking-wider uppercase">{image.alt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 md:py-32 bg-gradient-to-b from-stone-900 to-stone-950">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="text-6xl text-amber-500 font-serif mb-8">"</div>
          <p className="text-2xl md:text-3xl font-serif italic text-stone-300 leading-relaxed">
            An extraordinary evening that transcended mere dining. Every bite was a revelation, every moment a memory etched in perfection.
          </p>
          <div className="mt-10">
            <p className="text-amber-500 font-medium">James Wellington III</p>
            <p className="text-stone-500 text-sm">Michelin Guide Critic</p>
          </div>
        </div>
      </section>

      {/* Reservation Section */}
      <section id="reservation" className="py-24 md:py-32 relative">
        <div className="absolute inset-0 opacity-20">
          <img src="/images/restaurant.jpg" alt="Background" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-stone-950/90" />
        
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-amber-500 text-sm tracking-[0.3em] uppercase">Join Us</span>
            <h2 className="text-4xl md:text-5xl font-serif mt-4">
              Reserve Your <span className="italic text-amber-500">Experience</span>
            </h2>
            <div className="w-20 h-0.5 bg-amber-500 mx-auto mt-6" />
          </div>

          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-stone-400 text-sm tracking-wider uppercase mb-2">Full Name</label>
                <input
                  type="text"
                  className="w-full bg-transparent border border-stone-700 px-4 py-3 text-stone-100 focus:border-amber-500 focus:outline-none transition-colors duration-300"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-stone-400 text-sm tracking-wider uppercase mb-2">Email</label>
                <input
                  type="email"
                  className="w-full bg-transparent border border-stone-700 px-4 py-3 text-stone-100 focus:border-amber-500 focus:outline-none transition-colors duration-300"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label className="block text-stone-400 text-sm tracking-wider uppercase mb-2">Phone</label>
                <input
                  type="tel"
                  className="w-full bg-transparent border border-stone-700 px-4 py-3 text-stone-100 focus:border-amber-500 focus:outline-none transition-colors duration-300"
                  placeholder="+1 (555) 000-0000"
                />
              </div>
              <div>
                <label className="block text-stone-400 text-sm tracking-wider uppercase mb-2">Guests</label>
                <select className="w-full bg-transparent border border-stone-700 px-4 py-3 text-stone-100 focus:border-amber-500 focus:outline-none transition-colors duration-300 appearance-none">
                  <option value="1" className="bg-stone-900">1 Guest</option>
                  <option value="2" className="bg-stone-900">2 Guests</option>
                  <option value="3" className="bg-stone-900">3 Guests</option>
                  <option value="4" className="bg-stone-900">4 Guests</option>
                  <option value="5" className="bg-stone-900">5+ Guests</option>
                </select>
              </div>
              <div>
                <label className="block text-stone-400 text-sm tracking-wider uppercase mb-2">Date</label>
                <input
                  type="date"
                  className="w-full bg-transparent border border-stone-700 px-4 py-3 text-stone-100 focus:border-amber-500 focus:outline-none transition-colors duration-300"
                />
              </div>
              <div>
                <label className="block text-stone-400 text-sm tracking-wider uppercase mb-2">Time</label>
                <select className="w-full bg-transparent border border-stone-700 px-4 py-3 text-stone-100 focus:border-amber-500 focus:outline-none transition-colors duration-300 appearance-none">
                  <option value="17:00" className="bg-stone-900">5:00 PM</option>
                  <option value="17:30" className="bg-stone-900">5:30 PM</option>
                  <option value="18:00" className="bg-stone-900">6:00 PM</option>
                  <option value="18:30" className="bg-stone-900">6:30 PM</option>
                  <option value="19:00" className="bg-stone-900">7:00 PM</option>
                  <option value="19:30" className="bg-stone-900">7:30 PM</option>
                  <option value="20:00" className="bg-stone-900">8:00 PM</option>
                  <option value="20:30" className="bg-stone-900">8:30 PM</option>
                  <option value="21:00" className="bg-stone-900">9:00 PM</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-stone-400 text-sm tracking-wider uppercase mb-2">Special Requests</label>
              <textarea
                rows={4}
                className="w-full bg-transparent border border-stone-700 px-4 py-3 text-stone-100 focus:border-amber-500 focus:outline-none transition-colors duration-300 resize-none"
                placeholder="Dietary restrictions, celebrations, seating preferences..."
              />
            </div>
            <div className="text-center pt-4">
              <button
                type="submit"
                className="px-12 py-4 bg-amber-500 text-stone-950 font-medium tracking-wider uppercase text-sm hover:bg-amber-400 transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/20"
              >
                Request Reservation
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-950 border-t border-stone-900">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-4 gap-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <span className="text-3xl font-serif italic text-amber-500">É</span>
                <span className="text-2xl font-serif tracking-widest uppercase">Élégance</span>
              </div>
              <p className="text-stone-500 leading-relaxed max-w-md">
                Where every meal is an unforgettable experience. Join us for a journey through the finest culinary artistry.
              </p>
              <div className="flex gap-4 mt-6">
                {['Instagram', 'Facebook', 'Twitter'].map((social) => (
                  <a key={social} href="#" className="w-10 h-10 border border-stone-700 flex items-center justify-center hover:border-amber-500 hover:text-amber-500 transition-colors duration-300">
                    <span className="text-xs">{social[0]}</span>
                  </a>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-serif text-lg mb-4">Hours</h4>
              <div className="space-y-2 text-stone-500 text-sm">
                <p>Monday - Thursday</p>
                <p className="text-stone-300">5:00 PM - 10:00 PM</p>
                <p className="mt-4">Friday - Saturday</p>
                <p className="text-stone-300">5:00 PM - 11:00 PM</p>
                <p className="mt-4">Sunday</p>
                <p className="text-stone-300">4:00 PM - 9:00 PM</p>
              </div>
            </div>
            
            <div>
              <h4 className="font-serif text-lg mb-4">Contact</h4>
              <div className="space-y-3 text-stone-500 text-sm">
                <p className="flex items-start gap-3">
                  <span className="text-amber-500">✦</span>
                  <span>123 Fine Dining Avenue<br />New York, NY 10001</span>
                </p>
                <p className="flex items-center gap-3">
                  <span className="text-amber-500">✦</span>
                  <span>+1 (212) 555-0187</span>
                </p>
                <p className="flex items-center gap-3">
                  <span className="text-amber-500">✦</span>
                  <span>reservations@elegance.com</span>
                </p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-stone-900 mt-12 pt-8 text-center text-stone-600 text-sm">
            <p>© 2024 Élégance Restaurant. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
