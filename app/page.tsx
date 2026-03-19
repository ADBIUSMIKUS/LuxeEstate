import Image from "next/image";
import { 
  Building2, 
  Search, 
  Bell, 
  MapPin, 
  Heart, 
  Bed, 
  Bath, 
  Square, 
  SlidersHorizontal,
  ArrowRight
} from "lucide-react";

export default function Home() {
  const featuredCollections = [
    {
      id: 1,
      title: "The Glass Pavilion",
      location: "Beverly Hills, California",
      price: "$5,250,000",
      beds: 5,
      baths: 4.5,
      area: "4,200 m²",
      tag: "Exclusive",
      image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2071&auto=format&fit=crop"
    },
    {
      id: 2,
      title: "Azure Heights Penthouse",
      location: "Downtown, Vancouver",
      price: "$3,800,000",
      beds: 3,
      baths: 3,
      area: "2,100 m²",
      tag: "New Arrival",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop"
    }
  ];

  const newInMarket = [
    {
      id: 1,
      title: "Modern Family Home",
      location: "123 Pine St, Seattle",
      price: "$850,000",
      beds: 3,
      baths: 2,
      area: "120m²",
      status: "FOR SALE",
      image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=2070&auto=format&fit=crop"
    },
    {
      id: 2,
      title: "Urban Loft",
      location: "456 Elm Ave, Portland",
      price: "$3,200",
      period: "/mo",
      beds: 1,
      baths: 1,
      area: "85m²",
      status: "FOR RENT",
      image: "https://images.unsplash.com/photo-1560448204-61dc36dc98c8?q=80&w=2070&auto=format&fit=crop"
    },
    {
      id: 3,
      title: "Highland Retreat",
      location: "789 Mountain Rd, Bend",
      price: "$620,000",
      beds: 2,
      baths: 2,
      area: "98m²",
      status: "FOR SALE",
      image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?q=80&w=1965&auto=format&fit=crop"
    },
    {
      id: 4,
      title: "Sea View Penthouse",
      location: "321 Ocean Dr, Miami",
      price: "$4,500",
      period: "/mo",
      beds: 3,
      baths: 3,
      area: "180m²",
      status: "FOR RENT",
      image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1980&auto=format&fit=crop"
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground font-display selection:bg-mosque selection:text-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-nordic-dark/10 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
              <div className="w-8 h-8 rounded-lg bg-nordic-dark flex items-center justify-center">
                <Building2 className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-semibold tracking-tight text-nordic-dark dark:text-white">LuxeEstate</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a className="text-mosque font-medium text-sm border-b-2 border-mosque px-1 py-1" href="#">Buy</a>
              <a className="text-nordic-dark/70 hover:text-nordic-dark font-medium text-sm hover:border-b-2 hover:border-nordic-dark/20 px-1 py-1 transition-all" href="#">Rent</a>
              <a className="text-nordic-dark/70 hover:text-nordic-dark font-medium text-sm hover:border-b-2 hover:border-nordic-dark/20 px-1 py-1 transition-all" href="#">Sell</a>
              <a className="text-nordic-dark/70 hover:text-nordic-dark font-medium text-sm hover:border-b-2 hover:border-nordic-dark/20 px-1 py-1 transition-all" href="#">Saved Homes</a>
            </div>

            <div className="flex items-center space-x-6">
              <button className="text-nordic-dark hover:text-mosque dark:text-gray-400 dark:hover:text-white transition-colors">
                <Search className="w-5 h-5" />
              </button>
              <button className="text-nordic-dark hover:text-mosque dark:text-gray-400 dark:hover:text-white transition-colors relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-background"></span>
              </button>
              <button className="flex items-center gap-2 pl-2 border-l border-nordic-dark/10 dark:border-white/10 ml-2">
                <div className="w-9 h-9 rounded-full bg-gray-200 overflow-hidden ring-2 ring-transparent hover:ring-mosque transition-all">
                  <Image 
                    src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop" 
                    alt="Profile" 
                    width={36} 
                    height={36} 
                    className="w-full h-full object-cover" 
                  />
                </div>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {/* Hero Section */}
        <section className="py-12 md:py-16">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-nordic-dark dark:text-white leading-tight">
              Find your <span className="relative inline-block">
                <span className="relative z-10 font-medium italic">sanctuary</span>
                <span className="absolute bottom-2 left-0 w-full h-3 bg-mosque/20 -rotate-1 z-0"></span>
              </span>.
            </h1>
            
            <div className="relative group max-w-2xl mx-auto">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="text-nordic-muted w-6 h-6 group-focus-within:text-mosque transition-colors" />
              </div>
              <input 
                className="block w-full pl-12 pr-32 py-4 rounded-xl border-none bg-white dark:bg-white/5 text-nordic-dark dark:text-white shadow-lg shadow-black/5 placeholder-nordic-muted/60 focus:ring-2 focus:ring-mosque focus:bg-white dark:focus:bg-white/10 transition-all text-lg" 
                placeholder="Search by city, neighborhood, or address..." 
                type="text" 
              />
              <button className="absolute inset-y-2 right-2 px-6 bg-mosque hover:bg-mosque/90 text-white font-medium rounded-lg transition-colors flex items-center justify-center shadow-lg shadow-mosque/20">
                Search
              </button>
            </div>

            <div className="flex items-center justify-center gap-3 overflow-x-auto hide-scroll py-2 px-4 -mx-4">
              <button className="whitespace-nowrap px-5 py-2 rounded-full bg-nordic-dark text-white text-sm font-medium shadow-lg shadow-nordic-dark/10 transition-transform hover:-translate-y-0.5">
                All
              </button>
              {["House", "Apartment", "Villa", "Penthouse"].map((category) => (
                <button 
                  key={category}
                  className="whitespace-nowrap px-5 py-2 rounded-full bg-white dark:bg-white/5 border border-nordic-dark/5 text-nordic-muted hover:text-nordic-dark hover:border-mosque/50 text-sm font-medium transition-all hover:bg-mosque/5"
                >
                  {category}
                </button>
              ))}
              <div className="w-px h-6 bg-nordic-dark/10 mx-2"></div>
              <button className="whitespace-nowrap flex items-center gap-1 px-4 py-2 rounded-full text-nordic-dark dark:text-white font-medium text-sm hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                <SlidersHorizontal className="w-4 h-4" /> Filters
              </button>
            </div>
          </div>
        </section>

        {/* Featured Collections */}
        <section className="mb-16">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl font-light text-nordic-dark dark:text-white">Featured Collections</h2>
              <p className="text-nordic-muted mt-1 text-sm">Curated properties for the discerning eye.</p>
            </div>
            <a className="hidden sm:flex items-center gap-1 text-sm font-medium text-mosque hover:opacity-70 transition-opacity" href="#">
              View all <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredCollections.map((property) => (
              <div key={property.id} className="group relative rounded-xl overflow-hidden shadow-lg shadow-black/5 bg-white dark:bg-white/5 cursor-pointer">
                <div className="aspect-[4/3] w-full overflow-hidden relative">
                  <Image 
                    src={property.image} 
                    alt={property.title} 
                    fill 
                    className="object-cover transition-transform duration-700 group-hover:scale-105" 
                  />
                  <div className="absolute top-4 left-4 bg-white/90 dark:bg-black/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-nordic-dark dark:text-white">
                    {property.tag}
                  </div>
                  <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 dark:bg-black/60 backdrop-blur-sm flex items-center justify-center text-nordic-dark hover:bg-mosque hover:text-white transition-all">
                    <Heart className="w-5 h-5" />
                  </button>
                  <div className="absolute bottom-0 inset-x-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent opacity-60"></div>
                </div>
                <div className="p-6 relative">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-xl font-medium text-nordic-dark dark:text-white group-hover:text-mosque transition-colors">{property.title}</h3>
                      <p className="text-nordic-muted text-sm flex items-center gap-1 mt-1">
                        <MapPin className="w-4 h-4" /> {property.location}
                      </p>
                    </div>
                    <span className="text-xl font-semibold text-mosque">{property.price}</span>
                  </div>
                  <div className="flex items-center gap-6 mt-6 pt-6 border-t border-nordic-dark/5 dark:border-white/10">
                    <div className="flex items-center gap-2 text-nordic-muted text-sm">
                      <Bed className="w-4 h-4" /> {property.beds} Beds
                    </div>
                    <div className="flex items-center gap-2 text-nordic-muted text-sm">
                      <Bath className="w-4 h-4" /> {property.baths} Baths
                    </div>
                    <div className="flex items-center gap-2 text-nordic-muted text-sm">
                      <Square className="w-4 h-4" /> {property.area}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* New in Market */}
        <section>
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl font-light text-nordic-dark dark:text-white">New in Market</h2>
              <p className="text-nordic-muted mt-1 text-sm">Fresh opportunities added this week.</p>
            </div>
            <div className="hidden md:flex bg-white dark:bg-white/5 p-1 rounded-lg border border-nordic-dark/5">
              <button className="px-4 py-1.5 rounded-md text-sm font-medium bg-nordic-dark text-white shadow-sm">All</button>
              <button className="px-4 py-1.5 rounded-md text-sm font-medium text-nordic-muted hover:text-nordic-dark dark:hover:text-white">Buy</button>
              <button className="px-4 py-1.5 rounded-md text-sm font-medium text-nordic-muted hover:text-nordic-dark dark:hover:text-white">Rent</button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {newInMarket.map((property) => (
              <article key={property.id} className="bg-white dark:bg-white/5 rounded-xl overflow-hidden shadow-sm hover:shadow-lg hover:shadow-black/5 transition-all duration-300 group cursor-pointer h-full flex flex-col">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image 
                    src={property.image} 
                    alt={property.title} 
                    fill 
                    className="object-cover transition-transform duration-500 group-hover:scale-110" 
                  />
                  <button className="absolute top-3 right-3 p-2 bg-white/90 dark:bg-black/50 rounded-full hover:bg-mosque hover:text-white transition-colors text-nordic-dark">
                    <Heart className="w-4 h-4" />
                  </button>
                  <div className={`absolute bottom-3 left-3 text-white text-[10px] font-bold px-2 py-1 rounded ${property.status === 'FOR RENT' ? 'bg-mosque/90' : 'bg-nordic-dark/90'}`}>
                    {property.status}
                  </div>
                </div>
                <div className="p-4 flex flex-col flex-grow">
                  <div className="flex justify-between items-baseline mb-2">
                    <h3 className="font-bold text-lg text-nordic-dark dark:text-white">
                      {property.price}<span className="text-sm font-normal text-nordic-muted">{property.period}</span>
                    </h3>
                  </div>
                  <h4 className="text-nordic-dark dark:text-gray-200 font-medium truncate mb-1">{property.title}</h4>
                  <p className="text-nordic-muted text-xs mb-4">{property.location}</p>
                  <div className="mt-auto flex items-center justify-between pt-3 border-t border-gray-100 dark:border-white/10">
                    <div className="flex items-center gap-1 text-nordic-muted text-[10px]">
                      <Bed className="w-3 h-3 text-mosque/80" /> {property.beds}
                    </div>
                    <div className="flex items-center gap-1 text-nordic-muted text-[10px]">
                      <Bath className="w-3 h-3 text-mosque/80" /> {property.baths}
                    </div>
                    <div className="flex items-center gap-1 text-nordic-muted text-[10px]">
                      <Square className="w-3 h-3 text-mosque/80" /> {property.area}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <button className="px-8 py-3 bg-white dark:bg-white/5 border border-nordic-dark/10 dark:border-white/10 hover:border-mosque hover:text-mosque text-nordic-dark dark:text-white font-medium rounded-lg transition-all hover:shadow-md">
              Load more properties
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
