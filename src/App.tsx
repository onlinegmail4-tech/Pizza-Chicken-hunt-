/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Phone, 
  MessageCircle, 
  MapPin, 
  Clock, 
  Pizza, 
  Flame, 
  ChevronRight, 
  Star, 
  Facebook, 
  Instagram, 
  ExternalLink,
  UtensilsCrossed,
  Zap
} from "lucide-react";

const PHONE_NUMBER = "03205050359";
const WHATSAPP_LINK = "https://wa.me/923205050359";
const MAPS_LINK = "https://maps.app.goo.gl/PTCZP6rmCzg6HCYz9";

const MenuSection = ({ title, items, icon: Icon }: { title: string, items: any[], icon: any }) => (
  <section className="py-12 px-4 max-w-7xl mx-auto">
    <div className="flex items-center gap-3 mb-8">
      <div className="p-3 bg-red-600 text-white rounded-xl">
        <Icon size={28} />
      </div>
      <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight text-gray-900">{title}</h2>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((item, idx) => (
        <motion.div 
          key={idx}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: idx * 0.05 }}
          className="bg-white border-2 border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group"
        >
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-xl font-bold group-hover:text-red-600 transition-colors">{item.name}</h3>
            <span className="bg-yellow-400 text-black font-black px-3 py-1 rounded-full text-sm">
              PKR {item.price}
            </span>
          </div>
          <p className="text-gray-600 text-sm mb-4">{item.description}</p>
          <div className="flex items-center justify-between mt-auto">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{item.serving}</span>
            <button 
              onClick={() => window.open(WHATSAPP_LINK, '_blank')}
              className="text-red-600 font-bold text-sm flex items-center gap-1 hover:gap-2 transition-all"
            >
              Order Now <ChevronRight size={16} />
            </button>
          </div>
        </motion.div>
      ))}
    </div>
  </section>
);

const DealCard = ({ deal }: { deal: any }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.95 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    className="bg-white rounded-3xl overflow-hidden border-4 border-yellow-400 shadow-xl relative flex flex-col h-full"
  >
    {deal.badge && (
      <div className="absolute top-4 right-4 bg-red-600 text-white text-xs font-black px-3 py-1 rounded-full uppercase tracking-widest z-10 animate-pulse">
        {deal.badge}
      </div>
    )}
    <div className="p-6 flex-grow">
      <div className="flex items-center gap-2 mb-4 text-red-600">
        <Zap size={20} fill="currentColor" />
        <span className="font-black uppercase tracking-tighter text-lg">Deal {deal.id}</span>
      </div>
      <h3 className="text-2xl font-black mb-4 leading-tight">{deal.name}</h3>
      <div className="space-y-2 mb-6">
        {deal.items.map((i: string, idx: number) => (
          <div key={idx} className="flex items-center gap-2 text-gray-700">
            <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full" />
            <span className="text-sm font-medium">{i}</span>
          </div>
        ))}
      </div>
    </div>
    <div className="bg-gray-900 p-6 flex items-center justify-between">
      <div>
        <p className="text-gray-400 text-xs uppercase font-bold tracking-widest">Price</p>
        <p className="text-white text-2xl font-black">PKR {deal.price}</p>
      </div>
      <button 
        onClick={() => window.open(WHATSAPP_LINK, '_blank')}
        className="bg-yellow-400 hover:bg-yellow-500 text-black font-black px-6 py-3 rounded-xl transition-colors flex items-center gap-2"
      >
        <MessageCircle size={20} />
        ORDER
      </button>
    </div>
  </motion.div>
);

const CTAStrip = ({ text }: { text: string }) => (
  <div className="bg-red-600 py-6 overflow-hidden relative">
    <div className="absolute inset-0 opacity-10 flex items-center justify-around pointer-events-none">
      {[...Array(10)].map((_, i) => <Pizza key={i} size={40} />)}
    </div>
    <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
      <p className="text-white text-xl md:text-2xl font-black text-center md:text-left italic uppercase tracking-tight">
        "{text}"
      </p>
      <div className="flex gap-4">
        <a href={`tel:${PHONE_NUMBER}`} className="bg-white text-red-600 font-black px-8 py-3 rounded-full hover:bg-gray-100 transition-colors shadow-lg">
          CALL NOW
        </a>
      </div>
    </div>
  </div>
);

export default function App() {
  const menuData = {
    shawarma: [
      { name: "Zinger Shawarma", description: "Crispy zinger chicken with signature sauces in a soft wrap.", serving: "Single serving", price: 250 },
      { name: "Chicken Shawarma", description: "Traditional roasted chicken with garlic mayo and pickles.", serving: "Serves 1", price: 230 },
      { name: "Zinger Cheese Shawarma", description: "The ultimate zinger experience loaded with melted cheese.", serving: "Single serving", price: 300 },
      { name: "Chicken Cheese Shawarma", description: "Classic chicken shawarma with an extra cheesy punch.", serving: "Single serving", price: 280 },
      { name: "Chicken Paratha Roll", description: "Juicy chicken chunks wrapped in a crispy golden paratha.", serving: "Serves 1", price: 250 },
      { name: "Zinger Paratha Roll", description: "Crispy zinger strips in a flaky paratha roll.", serving: "Serves 1", price: 250 },
      { name: "Chicken Cheese Paratha Roll", description: "Chicken paratha roll with a layer of melted cheese.", serving: "Single serving", price: 300 },
      { name: "Zinger Cheese Paratha Roll", description: "Zinger paratha roll with extra cheese goodness.", serving: "Single serving", price: 300 },
    ],
    burgers: [
      { name: "Chicken Burger", description: "Classic juicy chicken patty with fresh lettuce and mayo.", serving: "Serves 1", price: 250 },
      { name: "Chicken Cheese Burger", description: "Our classic chicken burger topped with a thick cheese slice.", serving: "Single serving", price: 300 },
    ],
    pizza: [
      { name: "Small Pizza", description: "Freshly baked dough with premium toppings and gooey mozzarella.", serving: "2–4 persons", price: 580 },
    ],
    crispy: [
      { name: "Crispy Chicken (1pc)", description: "Golden, crunchy fried chicken seasoned to perfection.", serving: "Per piece", price: 250 },
      { name: "Crispy Chicken (2pcs)", description: "Double the crunch, double the flavor.", serving: "2 pieces", price: 480 },
      { name: "Crispy Chicken (5pcs)", description: "A bucket of joy for the fried chicken lovers.", serving: "5 pieces", price: 1200 },
      { name: "Nuggets (10pcs)", description: "Bite-sized crispy chicken nuggets, perfect for snacking.", serving: "10 pieces", price: 550 },
      { name: "Regular Fries", description: "Classic salted golden fries.", serving: "Fresh and Tasty", price: 250 },
      { name: "Medium Fries", description: "More fries, more happiness.", serving: "Fresh and Tasty", price: 350 },
      { name: "Large Fries", description: "Perfect for sharing with a friend.", serving: "Fresh and Tasty", price: 500 },
      { name: "Family Fries", description: "The ultimate fry feast for the whole group.", serving: "Fresh and Tasty", price: 600 },
    ],
    twister: [
      { name: "Chicken Twister Roll", description: "A unique twist of flavors with crispy chicken and fresh veggies.", serving: "Single serving", price: 250 },
    ]
  };

  const deals = [
    { id: 1, name: "Solo Treat", items: ["1 Regular Pizza", "1 Regular Drink"], price: 750, badge: "Best Value" },
    { id: 3, name: "Large Feast", items: ["1 Large Pizza", "1.5 Liter Drink"], price: 1750, badge: "Family Deal" },
    { id: 4, name: "Double Delight", items: ["1 Medium Pizza", "1 Regular Pizza", "1.5 Liter Drink"], price: 1700, badge: "Hot Seller" },
    { id: 5, name: "Zinger Combo", items: ["1 Zinger Burger", "1 Regular Fries", "1 Regular Drink"], price: 800 },
    { id: 6, name: "Chicken Combo", items: ["1 Chicken Burger", "1 Regular Fries", "1 Regular Drink"], price: 650 },
    { id: 8, name: "Wings & Pizza", items: ["1 Regular Pizza", "10 Pieces Hot Wings", "1 Zinger Burger"], price: 1700 },
    { id: 9, name: "Medium Party", items: ["1 Medium Pizza", "10 Pieces Hot Wings", "1 Zinger Burger"], price: 2000 },
    { id: 10, name: "Large Party", items: ["1 Large Pizza", "10 Pieces Hot Wings", "1 Zinger Burger"], price: 2500, badge: "Late-Night Special" },
    { id: 11, name: "Tikka Special", items: ["1 Large Chicken Tikka Pizza", "10 Pieces Hot Wings"], price: 2200 },
    { id: 12, name: "Burger & Pizza Duo", items: ["1 Large Pizza", "1 Medium Pizza", "2 Zinger Burgers"], price: 3200 },
    { id: 13, name: "The Mega Mix", items: ["3 Regular Pizzas", "2 Zinger Burgers", "5 Hot Wings", "1.5 Liter Drink"], price: 2900, badge: "Best for Groups" },
    { id: 14, name: "Pizza Overload", items: ["4 Regular Pizzas", "10 Pieces Hot Wings", "1.5 Liter Drink"], price: 3000 },
    { id: 15, name: "Roll & Pizza", items: ["1 Regular Pizza", "2 Paratha Rolls", "5 Pieces Hot Wings"], price: 1450 },
    { id: 16, name: "The Ultimate Feast", items: ["1 Large Pizza", "2 Zinger Burgers", "2 Chicken Shawarmas", "10 Pieces Hot Wings", "1.5 Liter Drink"], price: 3500, badge: "King Size" },
    { id: 17, name: "Twister Combo", items: ["1 Chicken Twister Roll", "1 Regular Fries", "1 Regular Drink"], price: 700 },
    { id: 18, name: "Street Food Mix", items: ["1 Zinger Paratha", "1 Chicken Shawarma", "1 Zinger Burger", "1 Regular Fries"], price: 1200 },
    { id: 20, name: "Triple Pizza", items: ["1 Large Pizza", "1 Medium Pizza", "1 Regular Pizza", "1.5 Liter Drink"], price: 3000 },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Top Bar Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md z-50 border-b border-gray-100 px-4 py-3">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-red-600 p-1.5 rounded-lg">
              <Flame className="text-yellow-400" size={24} fill="currentColor" />
            </div>
            <span className="font-display font-black text-xl tracking-tighter uppercase italic">
              Pizza Chicken <span className="text-red-600">Hut</span>
            </span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <a href="#menu" className="font-bold hover:text-red-600 transition-colors">Menu</a>
            <a href="#deals" className="font-bold hover:text-red-600 transition-colors">Deals</a>
            <a href="#contact" className="font-bold hover:text-red-600 transition-colors">Contact</a>
          </div>
          <div className="flex items-center gap-2">
            <a href={`tel:${PHONE_NUMBER}`} className="bg-red-600 text-white p-2 rounded-full md:px-4 md:py-2 md:rounded-xl flex items-center gap-2 font-bold text-sm">
              <Phone size={18} />
              <span className="hidden md:inline">Call Now</span>
            </a>
            <a href={WHATSAPP_LINK} target="_blank" className="bg-green-500 text-white p-2 rounded-full md:px-4 md:py-2 md:rounded-xl flex items-center gap-2 font-bold text-sm">
              <MessageCircle size={18} />
              <span className="hidden md:inline">WhatsApp</span>
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-24 pb-16 md:pt-40 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=1920" 
            alt="Pizza Background" 
            className="w-full h-full object-cover opacity-10"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white via-white/80 to-white" />
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 bg-yellow-400 text-black px-4 py-1.5 rounded-full font-black text-sm uppercase tracking-widest mb-6">
                <Star size={16} fill="currentColor" />
                Best in Mandian Abbottabad
              </div>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black uppercase italic tracking-tighter leading-none mb-6">
                Hot, Fresh <br />
                <span className="text-red-600">& Loaded</span>
              </h1>
              <p className="text-xl md:text-2xl font-bold text-gray-700 mb-8 max-w-xl leading-relaxed">
                Pizza Chicken Hut serves freshly baked pizzas, crispy fried chicken, juicy burgers, shawarmas and rolls – perfect for friends, family and late‑night food cravings.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-4">
                <a 
                  href={`tel:${PHONE_NUMBER}`}
                  className="bg-red-600 hover:bg-red-700 text-white text-xl font-black px-10 py-5 rounded-2xl shadow-xl shadow-red-200 transition-all flex items-center justify-center gap-3 group"
                >
                  <Phone className="group-hover:animate-bounce" />
                  CALL TO ORDER
                </a>
                <a 
                  href={WHATSAPP_LINK}
                  target="_blank"
                  className="bg-gray-900 hover:bg-black text-white text-xl font-black px-10 py-5 rounded-2xl shadow-xl shadow-gray-200 transition-all flex items-center justify-center gap-3 group"
                >
                  <MessageCircle className="text-green-400 group-hover:scale-110 transition-transform" />
                  WHATSAPP
                </a>
              </div>
              <p className="text-gray-500 font-bold flex items-center gap-2">
                <Zap size={16} className="text-yellow-500" fill="currentColor" />
                Fast delivery and takeaway available.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative z-10 rounded-[3rem] overflow-hidden border-8 border-white shadow-2xl rotate-2">
                <img 
                  src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=800" 
                  alt="Delicious Pizza" 
                  className="w-full h-auto"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -top-10 -right-10 bg-yellow-400 w-40 h-40 rounded-full flex flex-col items-center justify-center rotate-12 shadow-xl z-20 border-4 border-white">
                <span className="text-black font-black text-2xl">ONLY</span>
                <span className="text-red-600 font-black text-3xl">PKR 230</span>
                <span className="text-black font-bold text-xs uppercase">Starting</span>
              </div>
              <div className="absolute -bottom-6 -left-6 bg-red-600 text-white px-8 py-4 rounded-3xl z-20 shadow-xl -rotate-3 font-black text-xl uppercase tracking-tighter">
                Crispy & Fresh!
              </div>
            </motion.div>
          </div>
        </div>
      </header>

      {/* CTA Strip 1 */}
      <CTAStrip text="Hungry? Call now at 0320 5050359 for hot, fresh delivery!" />

      {/* Menu Sections */}
      <div id="menu" className="bg-gray-50 pt-16">
        <div className="text-center mb-12">
          <h2 className="text-5xl md:text-6xl font-black uppercase tracking-tighter mb-4">Our Menu</h2>
          <div className="w-24 h-2 bg-red-600 mx-auto rounded-full" />
        </div>

        <MenuSection title="Shawarma & Rolls" items={menuData.shawarma} icon={UtensilsCrossed} />
        <MenuSection title="Burgers" items={menuData.burgers} icon={Flame} />
        <MenuSection title="Pizza" items={menuData.pizza} icon={Pizza} />
        <MenuSection title="Crispy Chicken & Nuggets" items={menuData.crispy} icon={Zap} />
        <MenuSection title="Twister Roll" items={menuData.twister} icon={UtensilsCrossed} />
      </div>

      {/* Exclusive Deals Section */}
      <section id="deals" className="py-24 px-4 bg-yellow-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-black uppercase tracking-tighter mb-4 text-gray-900">
              Exclusive <span className="text-red-600">Discounted</span> Deals
            </h2>
            <p className="text-xl font-bold text-gray-600 uppercase tracking-widest">Limited Time Offers • Best Value for Money</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {deals.map((deal) => (
              <div key={deal.id}>
                <DealCard deal={deal} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Strip 2 */}
      <CTAStrip text="Message us on WhatsApp to place your order and ask about today’s specials." />

      {/* Opening Hours Section */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-3xl mx-auto bg-gray-900 rounded-[3rem] p-8 md:p-16 text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Clock size={120} />
          </div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-8">
              <div className="bg-red-600 p-3 rounded-2xl">
                <Clock size={32} />
              </div>
              <h2 className="text-4xl font-black uppercase italic tracking-tight">Opening Hours</h2>
            </div>
            
            <div className="space-y-4 mb-10">
              {[
                { day: "Friday", time: "2 PM – 2 AM" },
                { day: "Saturday", time: "11 AM – 2 AM" },
                { day: "Sunday", time: "11 AM – 2 AM" },
                { day: "Monday", time: "11 AM – 2 AM" },
                { day: "Tuesday", time: "11 AM – 2 AM" },
                { day: "Wednesday", time: "11 AM – 2 AM" },
                { day: "Thursday", time: "11 AM – 2 AM" },
              ].map((item, idx) => (
                <div key={idx} className="flex justify-between items-center border-b border-white/10 pb-2">
                  <span className="font-bold text-lg">{item.day}</span>
                  <span className="font-black text-yellow-400">{item.time}</span>
                </div>
              ))}
            </div>
            
            <div className="bg-red-600/20 border border-red-600/50 rounded-2xl p-6 flex items-center gap-4">
              <div className="bg-red-600 p-2 rounded-full">
                <Flame size={20} fill="currentColor" />
              </div>
              <p className="font-bold text-lg">
                Late‑night friendly! We're open until 2 AM every single day.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Location Section */}
      <section id="contact" className="py-24 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="text-5xl font-black uppercase tracking-tighter mb-8">Visit Us or <span className="text-red-600">Call to Order</span></h2>
              
              <div className="space-y-8 mb-12">
                <div className="flex items-start gap-6">
                  <div className="bg-white p-4 rounded-2xl shadow-md text-red-600">
                    <Phone size={32} />
                  </div>
                  <div>
                    <p className="text-gray-500 font-bold uppercase tracking-widest text-sm mb-1">Phone & WhatsApp</p>
                    <p className="text-3xl font-black">0320 5050359</p>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="bg-white p-4 rounded-2xl shadow-md text-red-600">
                    <MapPin size={32} />
                  </div>
                  <div>
                    <p className="text-gray-500 font-bold uppercase tracking-widest text-sm mb-1">Address</p>
                    <p className="text-2xl font-black leading-tight">Opposite Daewoo Terminal, Mandian, Abbottabad, Pakistan.</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <a href={`tel:${PHONE_NUMBER}`} className="bg-red-600 text-white font-black px-8 py-4 rounded-2xl flex items-center gap-2 hover:bg-red-700 transition-colors">
                  <Phone size={20} />
                  Call Now
                </a>
                <a href={WHATSAPP_LINK} target="_blank" className="bg-green-500 text-white font-black px-8 py-4 rounded-2xl flex items-center gap-2 hover:bg-green-600 transition-colors">
                  <MessageCircle size={20} />
                  WhatsApp Now
                </a>
                <a href={MAPS_LINK} target="_blank" className="bg-gray-900 text-white font-black px-8 py-4 rounded-2xl flex items-center gap-2 hover:bg-black transition-colors">
                  <ExternalLink size={20} />
                  Open in Google Maps
                </a>
              </div>
            </div>

            <div className="rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white h-[450px] relative">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d26401.54001854793!2d73.19835351083982!3d34.19255760000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38de318bf2f38e2d%3A0x2ea7fe12d6efdb45!2sPizza%20chicken%20hut!5e0!3m2!1sen!2s!4v1775210245439!5m2!1sen!2s" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white pt-20 pb-10 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="bg-red-600 p-2 rounded-xl">
                  <Flame className="text-yellow-400" size={32} fill="currentColor" />
                </div>
                <span className="font-display font-black text-3xl tracking-tighter uppercase italic">
                  Pizza Chicken <span className="text-red-600">Hut</span>
                </span>
              </div>
              <p className="text-gray-400 font-bold text-lg mb-8 max-w-md">
                Hot, Fresh & Loaded – Pizza, Chicken, Burgers & More in Mandian Abbottabad. We serve dine‑in, takeaway and home delivery.
              </p>
              <div className="flex gap-4">
                <a href="#" className="bg-white/10 hover:bg-red-600 p-3 rounded-full transition-all">
                  <Facebook size={24} />
                </a>
                <a href="#" className="bg-white/10 hover:bg-red-600 p-3 rounded-full transition-all">
                  <Instagram size={24} />
                </a>
                <a href={WHATSAPP_LINK} target="_blank" className="bg-white/10 hover:bg-green-500 p-3 rounded-full transition-all">
                  <MessageCircle size={24} />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-xl font-black uppercase tracking-widest mb-6 text-yellow-400">Quick Links</h4>
              <ul className="space-y-4 font-bold text-gray-400">
                <li><a href="#menu" className="hover:text-white transition-colors">Full Menu</a></li>
                <li><a href="#deals" className="hover:text-white transition-colors">Discounted Deals</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Location</a></li>
                <li><a href={`tel:${PHONE_NUMBER}`} className="hover:text-white transition-colors">Call to Order</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xl font-black uppercase tracking-widest mb-6 text-yellow-400">Contact Us</h4>
              <ul className="space-y-4 font-bold text-gray-400">
                <li className="flex items-center gap-3">
                  <Phone size={20} className="text-red-600" />
                  0320 5050359
                </li>
                <li className="flex items-start gap-3">
                  <MapPin size={20} className="text-red-600 mt-1 flex-shrink-0" />
                  Mandian, Abbottabad, Pakistan
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-10 text-center text-gray-500 font-bold text-sm">
            <p>© {new Date().getFullYear()} Pizza Chicken Hut Abbottabad. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
