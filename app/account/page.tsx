export default function AccountPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-8 py-16">
      <h1 className="text-3xl font-black font-display mb-8">MY ACCOUNT</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          { icon: "👤", title: "Profile", desc: "Manage your personal information" },
          { icon: "📦", title: "Orders", desc: "Track your orders and history" },
          { icon: "❤️", title: "Wishlist", desc: "Your saved items" },
          { icon: "📍", title: "Addresses", desc: "Manage shipping addresses" },
          { icon: "💳", title: "Payment Methods", desc: "Manage payment options" },
          { icon: "⚙️", title: "Settings", desc: "Account preferences" },
        ].map((item) => (
          <button key={item.title} className="text-left p-6 border border-gray-200 rounded-2xl hover:border-black hover:shadow-md transition-all">
            <span className="text-3xl block mb-3">{item.icon}</span>
            <h3 className="font-bold mb-1">{item.title}</h3>
            <p className="text-sm text-gray-500">{item.desc}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
