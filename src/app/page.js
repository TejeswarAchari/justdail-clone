import Image from "next/image";

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-6 mt-6">
      
      {/* Heading */}
      <h1 className="text-2xl font-semibold text-gray-900 mb-4">
        Search across <span className="font-bold">'5.9 Crore+'</span>{" "}
        <span className="text-blue-600">Products & Services</span>
      </h1>

      {/* Search Bar Row */}
      <div className="flex items-center gap-4">

        {/* Location Input */}
        <div className="flex items-center gap-2 h-14 w-72 px-4
                        border border-gray-400 rounded-lg bg-white">
          <span className="text-gray-500">📍</span>
          <input
            type="text"
            defaultValue="Tngos Colony, Hyderabad"
            className="w-full outline-none text-sm text-gray-800 bg-transparent"
          />
        </div>

        {/* Search Input */}
        <div className="flex items-center h-14 flex-1 px-4
                        border border-gray-400 rounded-lg bg-white">
          <input
            type="text"
            placeholder="Search for Spa & Salons"
            className="flex-1 outline-none text-sm text-gray-800 bg-transparent"
          />

          {/* Mic */}
          <button className="mx-3 text-blue-600 text-lg">🎤</button>

          {/* Search Button */}
          <button className="h-10 w-10 bg-orange-500 hover:bg-orange-600
                             rounded-md flex items-center justify-center text-white">
            🔍
          </button>
        </div>

        {/* Download App */}
        <a
          href="https://www.justdial.com/JD-ON-MOBILE"
          target="_blank"
          rel="noopener noreferrer"
        >
          <button
            className="h-14 px-4 flex items-center gap-2
                       border border-gray-300 rounded-lg
                       text-sm hover:bg-gray-50 bg-white"
          >
            <span>📱</span>
         <span className="font-bold">Download App</span>
          </button>
        </a>
      </div>


{/* Promo Card */}
      <div className="mt-10 rounded-2xl bg-purple-700 text-white p-8 flex items-center justify-between">
  <div>
    <h2 className="text-2xl font-bold mb-2">
      Boost Your Visibility on Justdial
    </h2>
    <p className="text-sm opacity-90 mb-4">
      Complete your business profile to rank higher in search
    </p>
    <button className="bg-yellow-400 text-black font-semibold px-4 py-2 rounded-lg">
      Update Your Info Now
    </button>
  </div>

  <img
    src="/promo-person.avif"
    alt="Promo"
    className="h-40 hidden md:block rounded-lg object-cover"
  />
</div>


{/* Categories Scroll */}
<div className="flex gap-4 overflow-x-auto mt-10 pb-3">
  {[
    {
      title: "B2B",
      subtitle: "Quick Quotes",
      bg: "bg-blue-600",
      img: "/b2b.webp",
    },
    {
      title: "Repairs & Services",
      subtitle: "Get Nearest Vendor",
      bg: "bg-indigo-600",
      img: "/repairs.avif",
    },
    {
      title: "Real Estate",
      subtitle: "Finest Agents",
      bg: "bg-purple-600",
      img: "/realestate.avif",
    },
    {
      title: "Doctors",
      subtitle: "Book Now",
      bg: "bg-green-600",
      img: "/doctors.jpg",
    },
  ].map((item) => (
    <div
      key={item.title}
      className={`min-w-[260px] h-48 rounded-2xl p-5 text-white flex justify-between ${item.bg}`}
    >
      {/* Text */}
      <div>
        <h3 className="text-lg font-semibold">{item.title}</h3>
        <p className="text-sm mt-1 opacity-90">{item.subtitle}</p>
      </div>

      {/* Image */}
      <div className="relative h-28 w-28 self-end">
        <Image
          src={item.img}
          alt={item.title}
          fill
          className="object-contain rounded-full"
          sizes="112px"
        />
      </div>
    </div>
  ))}
</div>

{/* Categories Grid */}
<div className="mt-12 grid grid-cols-10 gap-x-6 gap-y-10">
  {[
    { name: "Restaurants", icon: "🍽️" },
    { name: "Hotels", icon: "🏨" },
    { name: "Beauty\nSpa", icon: "💆‍♀️" },
    { name: "Home\nDecor", icon: "🛋️" },
    { name: "Wedding\nPlanning", icon: "💍", highlight: true },

    { name: "Education", icon: "🎓" },
    { name: "Rent & Hire", icon: "📦" },
    { name: "Hospitals", icon: "🏥" },
    { name: "Contractors", icon: "👷" },
    { name: "Pet Shops", icon: "🐾" },

    { name: "PG/Hostels", icon: "🛏️" },
    { name: "Estate\nAgent", icon: "🏠" },
    { name: "Dentists", icon: "🦷" },
    { name: "Gym", icon: "🏋️" },
    { name: "Loans", icon: "💰" },

    { name: "Event\nOrganisers", icon: "🎉" },
    { name: "Driving\nSchools", icon: "🚗" },
    { name: "Packers &\nMovers", icon: "🚚" },
    { name: "Courier\nService", icon: "📦" },
    { name: "Popular\nCategories", icon: "☰" },
  ].map((item) => (
    <div
      key={item.name}
      className="flex flex-col items-center text-center cursor-pointer group"
    >
      {/* Icon Box */}
      <div
        className={`w-20 h-20 rounded-2xl border flex items-center justify-center text-3xl
        ${
          item.highlight
            ? "border-pink-500"
            : "border-gray-300"
        }
        group-hover:shadow-md transition`}
      >
        {item.icon}
      </div>

      {/* Label */}
      <p className="mt-3 text-sm text-gray-900 leading-tight whitespace-pre-line">
        {item.name}
      </p>
    </div>
  ))}
</div>


    </div>
    
  );
}
