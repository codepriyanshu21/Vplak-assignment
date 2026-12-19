import OrderCard from './OrderCard.jsx'

function OrderResults({ orders, hasSearch, onClearSearch }) {
  return (
    <section id="orders" aria-label="Order results" className="space-y-4">
      {hasSearch && (
        <div className="mx-auto flex max-w-[1380px] justify-end">
          <button type="button" onClick={onClearSearch} className="text-sm font-semibold text-white underline underline-offset-4">
            Clear search
          </button>
        </div>
      )}
      {orders.length ? (
        orders.map((order) => <OrderCard key={order.id} order={order} />)
      ) : (
        <div className="mx-auto max-w-[1380px] rounded-xl bg-white px-6 py-12 text-center shadow-lg">
          <p className="text-lg font-semibold">No matching orders</p>
          <p className="mt-1 text-sm text-slate-600">Try another search term or choose a different field.</p>
        </div>
      )}
    </section>
  )
}

export default OrderResults
