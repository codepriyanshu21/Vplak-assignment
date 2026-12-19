function OrderCard({ order }) {
  return (
    <article className="mx-auto max-w-[1380px] rounded-xl bg-white px-5 py-5 shadow-md sm:px-7 sm:py-6">
      <div className="grid gap-4 text-sm sm:grid-cols-2 sm:gap-x-6 lg:min-h-[140px] lg:grid-cols-[1.1fr_.8fr_1.45fr_.55fr_auto_auto] lg:items-start lg:gap-5 lg:text-base">
        <div>
          <p className="text-center font-semibold text-slate-900">Order Date</p>
          <p className="text-center text-slate-700">{order.date}</p>
        </div>

        <div>
          <a href={`#order-${order.id}`} className="block text-center font-bold text-blue-700 underline underline-offset-2 hover:text-blue-900">
            {order.id}
          </a>
          <p className="mx-auto mt-1 w-fit rounded-md bg-orange-400 px-5 py-1 text-center text-sm text-slate-900">
            {order.payment}
          </p>
        </div>

        <div className="text-sm leading-5 lg:text-base">
          <p className="font-semibold text-slate-900">Buyer Details:</p>
          <p><span className="font-semibold">Name:</span> {order.buyer.name}</p>
          <p><span className="font-semibold">State:</span> {order.buyer.state}</p>
          <p className="break-all"><span className="font-semibold">Email:</span> {order.buyer.email}</p>
          <p><span className="font-semibold">Phone:</span> {order.buyer.phone}</p>
        </div>

        <div>
          <p className="text-center font-semibold text-slate-900">Total: ₹{order.total.toLocaleString('en-IN')}</p>
        </div>

        <button type="button" className="w-fit rounded-sm bg-gray-500 px-3 py-1 text-sm font-semibold uppercase text-white transition hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2">
          Track
        </button>

        <button type="button" onClick={() => window.print()} className="w-fit text-sm font-semibold text-blue-700 underline underline-offset-2 hover:text-blue-900">
          Generate Invoice
        </button>
      </div>

      <div id={`order-${order.id}`} className="mt-5 grid max-w-[710px] gap-3 bg-white p-2 shadow-md sm:grid-cols-[120px_1fr_1fr] sm:items-center sm:gap-4 sm:px-4 sm:py-3">
        <div className="flex h-28 items-center justify-center overflow-hidden">
          <img
            src={order.product.image}
            alt={order.product.imageAlt}
            className="h-full w-full object-contain"
            loading="lazy"
          />
        </div>
        <div className="text-sm leading-6 sm:text-base lg:text-lg">
          <a href={`#order-${order.id}`} className="font-semibold text-blue-700 underline underline-offset-2 hover:text-blue-900">
            {order.product.name}
          </a>
          <p><span className="font-semibold text-slate-800">Model:</span> {order.product.model}</p>
          <p><span className="font-semibold text-slate-800">Price:</span> {order.product.price.toLocaleString('en-IN')}</p>
          <p><span className="font-semibold text-slate-800">Date:</span> {order.date}</p>
          <p><span className="font-semibold text-slate-800">Discount:</span> {order.product.discount}</p>
        </div>
        <div className="text-sm leading-6 sm:text-base lg:text-lg">
          <p><span className="font-semibold text-slate-800">Qty:</span> {order.product.quantity}</p>
          <p><span className="font-semibold text-slate-800">Delivery Charges:</span> {order.product.delivery}</p>
          <p>
            <span className="font-semibold text-slate-800">Status:</span> {order.product.status}
          </p>
        </div>
      </div>
    </article>
  )
}

export default OrderCard
