const navigationItems = [
  'Product',
  'Brand',
  'Category',
  'Brand Category',
  'Orders Panel',
  'Bar Chart',
  'Buying Guide',
  'Excel',
  'SEO Text',
]

function NavigationBar() {
  return (
    <header className="bg-black text-white shadow-md">
      <div className="flex min-h-16 items-center gap-6 px-3 py-3 sm:px-5">
        <a href="#" className="shrink-0 text-xl font-black tracking-tight">VPLAK</a>
        <nav
          aria-label="Main navigation"
          className="flex min-w-0 flex-1 items-center gap-5 overflow-x-auto whitespace-nowrap text-xs font-semibold uppercase sm:gap-7 sm:text-sm"
        >
          {navigationItems.map((item) => (
            <a
              key={item}
              href={item === 'Orders Panel' ? '#orders' : '#'}
              className="text-white transition hover:text-teal-300"
            >
              {item}
            </a>
          ))}
        </nav>
        <button type="button" className="shrink-0 text-xs font-semibold uppercase hover:text-teal-300 sm:text-sm">
          Log out
        </button>
      </div>
    </header>
  )
}

export default NavigationBar
