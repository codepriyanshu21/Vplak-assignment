import { useMemo, useState } from 'react'
import NavigationBar from './components/NavigationBar.jsx'
import OrderResults from './components/OrderResults.jsx'
import OrderSearchForm from './components/OrderSearchForm.jsx'
import { orders } from './data/orders.js'

function getSearchableValue(order, searchBy) {
  const searchValues = {
    id: order.id,
    phone: order.buyer.phone,
    name: order.buyer.name,
    email: order.buyer.email,
  }

  return searchValues[searchBy]
}

function App() {
  const [searchBy, setSearchBy] = useState('id')
  const [query, setQuery] = useState('')
  const [submittedQuery, setSubmittedQuery] = useState('')

  const filteredOrders = useMemo(() => {
    const term = submittedQuery.trim().toLowerCase()
    if (!term) return orders

    return orders.filter((order) => getSearchableValue(order, searchBy).toLowerCase().includes(term))
  }, [searchBy, submittedQuery])

  function handleSearch(event) {
    event.preventDefault()
    setSubmittedQuery(query)
  }

  function clearSearch() {
    setQuery('')
    setSubmittedQuery('')
  }

  return (
    <div className="min-h-screen bg-[#087b75] text-slate-900">
      <NavigationBar />

      <main className="mx-auto max-w-[1500px] px-4 pb-12 pt-6 sm:px-6 sm:pt-5 lg:px-8">
        <h1 className="mb-5 text-center text-2xl font-bold uppercase tracking-wide text-slate-950 sm:mb-5 sm:text-3xl">
          Search orders
        </h1>

        <OrderSearchForm
          searchBy={searchBy}
          onSearchByChange={setSearchBy}
          query={query}
          onQueryChange={setQuery}
          onSubmit={handleSearch}
        />

        <OrderResults
          orders={filteredOrders}
          hasSearch={Boolean(submittedQuery)}
          onClearSearch={clearSearch}
        />
      </main>
    </div>
  )
}

export default App
