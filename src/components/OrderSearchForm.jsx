const searchOptions = [
  { value: 'id', label: 'Order ID' },
  { value: 'phone', label: 'Mobile' },
  { value: 'name', label: 'Name' },
  { value: 'email', label: 'Email' },
]

function OrderSearchForm({ searchBy, onSearchByChange, query, onQueryChange, onSubmit }) {
  const selectedOption = searchOptions.find((option) => option.value === searchBy)

  return (
    <form
      onSubmit={onSubmit}
      className="mx-auto mb-6 max-w-[1350px] rounded-[2rem] border border-white bg-white p-2 shadow-xl shadow-slate-950/15 sm:mb-5 sm:rounded-[2rem] sm:p-3 lg:rounded-full"
    >
      <fieldset className="flex min-w-0 flex-col gap-3 rounded-[1.5rem] border border-gray-300 px-4 pb-4 pt-1 sm:rounded-[2rem] sm:px-5 sm:pb-3 lg:min-h-[82px] lg:flex-row lg:items-center lg:gap-4 lg:rounded-full">
        <legend className="px-2 text-sm font-medium text-slate-600">Search Order</legend>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 lg:shrink-0 lg:gap-x-2">
          <span className="text-sm text-slate-600">By</span>
          {searchOptions.map((option) => (
            <label key={option.value} className="inline-flex cursor-pointer items-center gap-1 text-sm text-slate-700">
              <input
                type="radio"
                name="searchBy"
                value={option.value}
                checked={searchBy === option.value}
                onChange={(event) => onSearchByChange(event.target.value)}
                className="h-4 w-4 cursor-pointer accent-[#38a9df] focus:ring-2 focus:ring-sky-500"
              />
              {option.value === 'id' ? 'OrderId' : option.label}
            </label>
          ))}
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-2 lg:flex-row lg:gap-3">
          <input
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="search..."
            aria-label={`Search by ${selectedOption.label}`}
            className="min-w-0 flex-1 rounded-full bg-gray-300 px-5 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-600 focus:bg-white focus:ring-2 focus:ring-sky-500"
          />
          <button
            type="submit"
            className="rounded-full border-2 border-blue-700 bg-[#15e61b] px-7 py-3 text-sm font-bold uppercase text-white transition hover:bg-green-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 lg:min-w-64"
          >
            Search order
          </button>
        </div>
      </fieldset>
    </form>
  )
}

export default OrderSearchForm
