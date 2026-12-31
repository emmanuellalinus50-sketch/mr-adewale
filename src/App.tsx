
import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Menu,
  X,
  Phone,
  Snowflake,
  Wrench,
  Wind,
  CheckCircle2,
  MessageCircle,
  MapPin,
  CalendarDays,
  ShieldCheck,
  Settings,
  CarFront,
  Clock,
  ThermometerSnowflake,
} from 'lucide-react'

function App() {
  const whatsapp = 'https://wa.me/2348147342435'

  const [menuOpen, setMenuOpen] = useState(false)

  const [form, setForm] = useState({
    name: '',
    phone: '',
    vehicle: '',
    model: '',
    service: '',
    location: '',
    date: '',
    notes: '',
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleBooking = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const message = `
Hello Mr Adewale, I would like to book an automotive AC service.

Name: ${form.name}
Phone: ${form.phone}
Vehicle Brand: ${form.vehicle}
Vehicle Model: ${form.model}
Service Required: ${form.service}
Location: ${form.location}
Preferred Date: ${form.date}
Additional Details: ${form.notes || 'None'}

Please let me know your availability. Thank you.
    `

    window.open(
      `https://wa.me/2348147342435?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer'
    )
  }

  const closeMenu = () => setMenuOpen(false)

  const services = [
    {
      icon: <Snowflake size={27} />,
      title: 'AC Diagnostics',
      description:
        'Accurate diagnosis of automotive air-conditioning faults to identify the cause of cooling problems.',
    },
    {
      icon: <Wrench size={27} />,
      title: 'AC Repairs',
      description:
        'Professional troubleshooting and repair of faulty automotive AC components and systems.',
    },
    {
      icon: <Wind size={27} />,
      title: 'AC Installation',
      description:
        'Automotive air-conditioning installation and system component replacement.',
    },
    {
      icon: <ThermometerSnowflake size={27} />,
      title: 'Cooling Performance',
      description:
        'Inspection and servicing to help restore effective and consistent cabin cooling.',
    },
    {
      icon: <Settings size={27} />,
      title: 'AC Maintenance',
      description:
        'Routine automotive AC checks and maintenance to help keep your cooling system working properly.',
    },
    {
      icon: <CarFront size={27} />,
      title: 'All Vehicle Brands',
      description:
        'Automotive AC services for different vehicle brands and models.',
    },
    {
      icon: <ShieldCheck size={27} />,
      title: 'System Inspection',
      description:
        'Careful inspection of AC components to identify possible faults and maintenance needs.',
    },
    {
      icon: <MapPin size={27} />,
      title: 'Mobile AC Services',
      description:
        'Convenient on-site automotive AC services, with nationwide coverage subject to location and arrangements.',
    },
  ]

  const benefits = [
    {
      icon: <CheckCircle2 size={25} />,
      title: 'Professional Approach',
      description:
        'A careful and systematic approach to automotive AC diagnosis and repairs.',
    },
    {
      icon: <CarFront size={25} />,
      title: 'Multiple Vehicle Brands',
      description:
        'Services available for different vehicle brands and models.',
    },
    {
      icon: <MapPin size={25} />,
      title: 'Mobile Service',
      description:
        'On-site service arrangements designed around your location.',
    },
    {
      icon: <Settings size={25} />,
      title: 'Problem-Focused Solutions',
      description:
        'Focus on identifying the actual fault before recommending a solution.',
    },
    {
      icon: <Phone size={25} />,
      title: 'Direct Communication',
      description:
        'Speak directly with Mr Adewale to discuss your vehicle and service needs.',
    },
    {
      icon: <Clock size={25} />,
      title: 'Appointment-Based Service',
      description:
        'Discuss a convenient service date and confirm availability before your appointment.',
    },
  ]

  return (
    <main className="min-h-screen overflow-hidden bg-[#101820] text-[#F4F7FA]">

      {/* NAVIGATION */}
      <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#101820]/95 px-6 py-5 backdrop-blur-xl md:px-16">
        <div className="mx-auto flex max-w-7xl items-center justify-between">

          <a href="#home" className="text-2xl font-black tracking-tight">
            MR <span className="text-[#1677FF]">ADEWALE.</span>
          </a>

          <div className="hidden items-center gap-8 text-sm font-medium text-gray-300 md:flex">
            <a href="#home" className="transition hover:text-blue-400">Home</a>
            <a href="#services" className="transition hover:text-blue-400">Services</a>
            <a href="#about" className="transition hover:text-blue-400">About</a>
            <a href="#why-us" className="transition hover:text-blue-400">Why Choose Us</a>
            <a href="#contact" className="transition hover:text-blue-400">Contact</a>
          </div>

          <a
            href="#booking"
            className="hidden rounded-full bg-[#1677FF] px-6 py-3 text-sm font-bold transition hover:bg-blue-600 md:block"
          >
            Book a Service
          </a>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-white md:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? <X size={27} /> : <Menu size={27} />}
          </button>
        </div>

        {menuOpen && (
          <div className="mt-5 flex flex-col gap-5 border-t border-white/10 pt-5 text-sm text-gray-300 md:hidden">
            <a href="#home" onClick={closeMenu}>Home</a>
            <a href="#services" onClick={closeMenu}>Services</a>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#why-us" onClick={closeMenu}>Why Choose Us</a>
            <a href="#booking" onClick={closeMenu}>Book a Service</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section
        id="home"
        className="relative flex min-h-screen items-center px-6 pb-20 pt-32 md:px-16"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=2000&q=90')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#101820] via-[#101820]/95 to-[#101820]/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101820] via-transparent to-[#101820]/30" />

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 mx-auto w-full max-w-7xl"
        >
          <div className="mb-7 flex items-center gap-3">
            <span className="h-[2px] w-12 bg-[#1677FF]" />
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-blue-400">
              Automotive AC Specialist
            </p>
          </div>

          <h1 className="max-w-4xl text-5xl font-black leading-[1.08] tracking-tight md:text-7xl lg:text-8xl">
            Precision Automotive Cooling.
            <span className="block text-[#1677FF]">
              Engineered for Comfort.
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-base leading-8 text-gray-300 md:text-lg">
            Professional automotive air-conditioning diagnostics, repairs,
            installation and maintenance. Reliable mobile AC services for
            different vehicle brands across Nigeria.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#booking"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-[#1677FF] px-8 py-4 font-bold transition hover:bg-blue-600"
            >
              Book a Service <ArrowRight size={19} />
            </a>

            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-3 rounded-full border border-white/30 px-8 py-4 font-bold transition hover:bg-white hover:text-[#101820]"
            >
              <MessageCircle size={19} /> Chat on WhatsApp
            </a>
          </div>

          <div className="mt-16 flex flex-wrap gap-8 border-t border-white/15 pt-8 text-sm text-gray-300">
            <div className="flex items-center gap-3">
              <Snowflake className="text-blue-400" size={21} />
              Automotive AC Solutions
            </div>
            <div className="flex items-center gap-3">
              <CarFront className="text-blue-400" size={21} />
              Multiple Vehicle Brands
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="text-blue-400" size={21} />
              Nationwide Mobile Service
            </div>
          </div>
        </motion.div>
      </section>

      {/* SERVICES */}
      <section id="services" className="bg-[#F4F7FA] px-6 py-24 text-[#101820] md:px-16">
        <div className="mx-auto max-w-7xl">

          <div className="mb-14 max-w-2xl">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-blue-600">
              What We Do
            </p>
            <h2 className="text-4xl font-black tracking-tight md:text-5xl">
              Complete Automotive AC Solutions.
            </h2>
            <p className="mt-5 leading-8 text-gray-600">
              From identifying cooling problems to servicing and repairs,
              get professional assistance for your vehicle's air-conditioning system.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
                className="group rounded-2xl border border-gray-200 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-blue-300 hover:shadow-xl"
              >
                <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-[#1677FF] group-hover:text-white">
                  {service.icon}
                </div>

                <h3 className="mb-3 text-lg font-bold">{service.title}</h3>
                <p className="text-sm leading-7 text-gray-600">
                  {service.description}
                </p>

                <a
                  href="#booking"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-blue-600"
                >
                  Request Service <ArrowRight size={16} />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="px-6 py-24 md:px-16">
        <div className="mx-auto grid max-w-7xl items-center gap-16 md:grid-cols-2">

          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1200&q=85"
              alt="Automotive technician working on a vehicle"
              className="h-[430px] w-full rounded-2xl object-cover"
            />

            <div className="absolute -bottom-6 -right-3 rounded-2xl bg-[#1677FF] p-7 shadow-2xl md:-right-6">
              <Snowflake size={35} />
              <p className="mt-3 text-lg font-black">AC</p>
              <p className="text-xs font-medium text-blue-100">Specialist Services</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-blue-400">
              About Mr Adewale
            </p>

            <h2 className="text-4xl font-black leading-tight md:text-5xl">
              Keeping You Cool. Keeping You Moving.
            </h2>

            <p className="mt-7 leading-8 text-gray-400">
              MR ADEWALE provides automotive air-conditioning services
              focused on diagnosing, repairing, installing and maintaining
              vehicle cooling systems.
            </p>

            <p className="mt-5 leading-8 text-gray-400">
              Whether your AC is no longer cooling properly, needs attention
              or requires installation, you can get in touch to discuss
              your vehicle and the service you need.
            </p>

            <div className="mt-9 space-y-5">
              {[
                'Automotive AC diagnostics and troubleshooting',
                'Repairs and component replacement',
                'Installation and maintenance',
                'Mobile service arrangements',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="shrink-0 text-blue-400" size={21} />
                  <span className="text-sm text-gray-300">{item}</span>
                </div>
              ))}
            </div>

            <a
              href="#booking"
              className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#1677FF] px-8 py-4 font-bold transition hover:bg-blue-600"
            >
              Get in Touch <ArrowRight size={18} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section id="why-us" className="bg-[#171F29] px-6 py-24 md:px-16">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-blue-400">
              The Difference
            </p>
            <h2 className="text-4xl font-black md:text-5xl">
              Service Built Around Your Comfort.
            </h2>
            <p className="mt-5 leading-8 text-gray-400">
              A professional, customer-focused approach to automotive
              air-conditioning service.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.07 }}
                className="rounded-2xl border border-white/10 bg-[#101820] p-8 transition hover:border-blue-500/50"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                  {benefit.icon}
                </div>

                <h3 className="mb-3 text-lg font-bold">{benefit.title}</h3>
                <p className="text-sm leading-7 text-gray-400">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* BOOKING */}
      <section id="booking" className="bg-[#F4F7FA] px-6 py-24 text-[#101820] md:px-16">
        <div className="mx-auto grid max-w-7xl gap-16 md:grid-cols-2">

          <div className="flex flex-col justify-center">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-blue-600">
              Book an Appointment
            </p>

            <h2 className="text-4xl font-black leading-tight md:text-5xl">
              Let's Get Your AC Working Again.
            </h2>

            <p className="mt-6 max-w-lg leading-8 text-gray-600">
              Tell us about your vehicle and the service you need.
              Submit the form to send your booking request directly
              to Mr Adewale on WhatsApp.
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                  <Phone size={22} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Call or WhatsApp</p>
                  <p className="font-bold">+234 814 734 2435</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                  <MapPin size={22} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Service Coverage</p>
                  <p className="font-bold">Nationwide, Nigeria</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                  <CalendarDays size={22} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Appointments</p>
                  <p className="font-bold">Subject to confirmation</p>
                </div>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleBooking}
            className="rounded-3xl bg-white p-7 shadow-xl md:p-10"
          >
            <h3 className="mb-2 text-2xl font-black">Request a Service</h3>
            <p className="mb-8 text-sm text-gray-500">
              Fill in your details below.
            </p>

            <div className="grid gap-5 sm:grid-cols-2">

              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-bold">Full Name *</label>
                <input
                  required
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  className="w-full rounded-xl border border-gray-200 px-4 py-4 outline-none transition focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold">Phone Number *</label>
                <input
                  required
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Your phone number"
                  type="tel"
                  className="w-full rounded-xl border border-gray-200 px-4 py-4 outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold">Vehicle Brand *</label>
                <input
                  required
                  name="vehicle"
                  value={form.vehicle}
                  onChange={handleChange}
                  placeholder="e.g. Toyota"
                  className="w-full rounded-xl border border-gray-200 px-4 py-4 outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold">Vehicle Model</label>
                <input
                  name="model"
                  value={form.model}
                  onChange={handleChange}
                  placeholder="e.g. Camry 2015"
                  className="w-full rounded-xl border border-gray-200 px-4 py-4 outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold">Service Required *</label>
                <select
                  required
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-4 outline-none focus:border-blue-500"
                >
                  <option value="">Select a service</option>
                  <option>AC Diagnostics</option>
                  <option>AC Repairs</option>
                  <option>AC Installation</option>
                  <option>AC Maintenance</option>
                  <option>Cooling Performance</option>
                  <option>System Inspection</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold">Your Location *</label>
                <input
                  required
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  placeholder="City / State"
                  className="w-full rounded-xl border border-gray-200 px-4 py-4 outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold">Preferred Date</label>
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full rounded-xl border border-gray-200 px-4 py-4 outline-none focus:border-blue-500"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-bold">
                  Additional Details
                </label>
                <textarea
                  name="notes"
                  value={form.notes}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Describe the problem with your vehicle..."
                  className="w-full resize-none rounded-xl border border-gray-200 px-4 py-4 outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-7 flex w-full items-center justify-center gap-3 rounded-xl bg-[#1677FF] px-6 py-5 font-bold text-white transition hover:bg-blue-600"
            >
              Send Booking Request <MessageCircle size={20} />
            </button>

            <p className="mt-4 text-center text-xs text-gray-500">
              Your request will open WhatsApp for confirmation.
            </p>
          </form>
        </div>
      </section>

      {/* CONTACT FOOTER */}
      <footer id="contact" className="bg-[#0B1118] px-6 py-16 md:px-16">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-3">

          <div>
            <h2 className="text-2xl font-black">
              MR <span className="text-blue-400">ADEWALE.</span>
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-7 text-gray-400">
              Professional automotive air-conditioning diagnostics,
              repairs, installation and maintenance. Mobile service
              arrangements across Nigeria.
            </p>
          </div>

          <div>
            <h3 className="mb-5 font-bold">Quick Links</h3>
            <div className="space-y-4 text-sm text-gray-400">
              <p><a href="#home" className="transition hover:text-blue-400">Home</a></p>
              <p><a href="#services" className="transition hover:text-blue-400">Services</a></p>
              <p><a href="#about" className="transition hover:text-blue-400">About Us</a></p>
              <p><a href="#why-us" className="transition hover:text-blue-400">Why Choose Us</a></p>
              <p><a href="#booking" className="transition hover:text-blue-400">Book a Service</a></p>
            </div>
          </div>

          <div>
            <h3 className="mb-5 font-bold">Contact</h3>
            <p className="mb-5 text-sm leading-7 text-gray-400">
              Have an automotive AC problem? Get in touch to discuss
              your vehicle and arrange a service.
            </p>

            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 font-bold text-blue-400 transition hover:text-blue-300"
            >
              <Phone size={19} />
              +234 814 734 2435
            </a>

            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              className="mt-5 flex w-fit items-center gap-3 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:bg-green-600"
            >
              <MessageCircle size={19} />
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <div className="mx-auto mt-14 max-w-7xl border-t border-white/10 pt-7 text-center text-sm text-gray-500 md:text-left">
          © {new Date().getFullYear()} MR ADEWALE. All rights reserved.
        </div>
      </footer>

      {/* FLOATING WHATSAPP BUTTON */}
      <a
        href={whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Mr Adewale on WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl transition hover:scale-110"
      >
        <MessageCircle size={30} />
      </a>

    </main>
  )
}

export default App
