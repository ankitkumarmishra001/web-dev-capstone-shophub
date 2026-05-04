// ProfilePage.jsx  –  user profile with editable details + order history
//
// This is a UI-only form (no real backend). The "Save Changes" button
// just shows a success state for 2 seconds to simulate a save operation.

import { useState } from 'react'

// fake past orders – in a real app these would come from an API
const PAST_ORDERS = [
  { id: '#ORD-8821', date: 'Apr 20, 2026', total: '$349.98', status: 'Delivered' },
  { id: '#ORD-7610', date: 'Apr 10, 2026', total: '$89.99',  status: 'Shipped'   },
  { id: '#ORD-6540', date: 'Mar 28, 2026', total: '$124.50', status: 'Delivered' },
]

function ProfilePage() {
  const [form, setForm] = useState({
    name:    'Ankit Kumar Mishra',
    email:   'ankit@example.com',
    phone:   '+91 1234584567',
    address: 'New Delhi',
  })
  const [saved, setSaved] = useState(false)

  function handleChange(field, value) {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  function handleSave() {
    // pretend to save – show "Saved!" for 2 seconds
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">

      <h2 className="text-2xl font-bold text-gray-900 mb-6">My Profile</h2>

      {/* ── Account details card ── */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-5">

        {/* avatar + name */}
        <div className="flex items-center gap-4 mb-6 pb-5 border-b border-gray-100">
          <div className="w-16 h-16 rounded-full bg-yellow-100 flex items-center justify-center text-2xl font-black text-yellow-800">
            AJ
          </div>
          <div>
            <p className="font-bold text-lg text-gray-900">{form.name}</p>
            <p className="text-sm text-gray-500">Premium Member</p>
            <p className="text-xs text-green-600 font-semibold mt-0.5">★ 1,240 reward points</p>
          </div>
        </div>

        {/* editable fields */}
        {[
          { label: 'Full Name',        key: 'name'    },
          { label: 'Email Address',    key: 'email'   },
          { label: 'Phone Number',     key: 'phone'   },
          { label: 'Shipping Address', key: 'address' },
        ].map(({ label, key }) => (
          <div key={key} className="mb-4">
            <label className="block text-xs font-semibold text-gray-600 mb-1.5">
              {label}
            </label>
            <input
              type="text"
              value={form[key]}
              onChange={e => handleChange(key, e.target.value)}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
          </div>
        ))}

        {/* save button */}
        <button
          onClick={handleSave}
          className={`
            px-6 py-2.5 rounded-lg font-bold text-sm transition-all
            ${saved
              ? 'bg-green-500 text-white'
              : 'bg-yellow-400 hover:bg-yellow-500 text-gray-900'}
          `}
        >
          {saved ? '✓ Saved!' : 'Save Changes'}
        </button>

      </div>

      {/* ── Order history card ── */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="font-bold text-lg text-gray-900 mb-4">Order History</h3>

        {PAST_ORDERS.map(order => (
          <div
            key={order.id}
            className="flex justify-between items-center py-3 border-b border-gray-100 last:border-0"
          >
            <div>
              <p className="text-sm font-semibold text-gray-800">{order.id}</p>
              <p className="text-xs text-gray-400">{order.date}</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-bold text-gray-900">{order.total}</p>
              <span className={`
                text-xs font-semibold px-2 py-0.5 rounded
                ${order.status === 'Delivered'
                  ? 'bg-green-100 text-green-800'
                  : 'bg-blue-100 text-blue-800'}
              `}>
                {order.status}
              </span>
            </div>
          </div>
        ))}
      </div>

    </div>
  )
}

export default ProfilePage
