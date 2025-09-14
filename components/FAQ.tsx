'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

const faqs = [
  {
    question: 'Is FastDownloader free to use?',
    answer: 'Yes, FastDownloader is completely free to use. There are no hidden fees, subscriptions, or registration requirements.'
  },
  {
    question: 'What video platforms are supported?',
    answer: 'We support YouTube (videos and shorts), Facebook (videos and reels), and Instagram (photos, videos, and reels). More platforms are coming soon!'
  },
  {
    question: 'What video qualities are available?',
    answer: 'You can download videos in various qualities including 144p, 360p, 720p HD, 1080p Full HD, and 4K Ultra HD (when available from the source).'
  },
  {
    question: 'Is it safe to use FastDownloader?',
    answer: 'Absolutely! We use secure HTTPS connections, don\'t store any personal data, and automatically delete all temporary files after download.'
  },
  {
    question: 'Do you store my downloaded videos?',
    answer: 'No, we never store your videos or personal data. All files are processed temporarily and automatically deleted after download completion.'
  },
  {
    question: 'Can I use this on mobile devices?',
    answer: 'Yes! FastDownloader is fully responsive and works perfectly on smartphones, tablets, and desktop computers.'
  },
  {
    question: 'Are there any download limits?',
    answer: 'There are no daily download limits for regular use. We only implement fair usage policies to prevent abuse.'
  },
  {
    question: 'What file formats are supported?',
    answer: 'We support MP4 for videos, MP3 for audio, and JPG for images. These formats work on all devices and platforms.'
  }
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600">
            Everything you need to know about FastDownloader
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200">
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <h3 className="text-lg font-medium text-gray-900">{faq.question}</h3>
                {openIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-gray-500" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-500" />
                )}
              </button>
              {openIndex === index && (
                <div className="px-6 pb-4">
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">Still have questions?</p>
          <a
            href="#contact"
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Contact Support
          </a>
        </div>
      </div>
    </section>
  )
}