import React from 'react'

function Contact() {
  return (
    <div className="max-w-2xl mx-auto my-12 p-10 bg-blue-50 rounded-xl shadow-lg text-center">
      <h1 className="text-4xl font-bold mb-6 text-blue-700">Contact Us</h1>
      <p className="text-lg text-gray-700 leading-relaxed">
        Have questions or feedback? Reach out to us at{' '}
        <a href="mailto:support@fooddelivery.com" className="text-blue-700 underline">
          support@fooddelivery.com
        </a>.
      </p>
    </div>
  )
}

export default Contact