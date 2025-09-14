import { Shield, Zap, Smartphone, Globe, Download, Trash2 } from 'lucide-react'

const features = [
  {
    icon: <Zap className="w-8 h-8 text-yellow-500" />,
    title: 'Lightning Fast',
    description: 'Download videos in seconds with our optimized servers and advanced compression technology.'
  },
  {
    icon: <Shield className="w-8 h-8 text-green-500" />,
    title: '100% Secure',
    description: 'Your privacy is our priority. All downloads are encrypted and your data is never stored.'
  },
  {
    icon: <Smartphone className="w-8 h-8 text-blue-500" />,
    title: 'Mobile Friendly',
    description: 'Works perfectly on all devices - desktop, tablet, and mobile. Download anywhere, anytime.'
  },
  {
    icon: <Globe className="w-8 h-8 text-purple-500" />,
    title: 'Multi-Platform',
    description: 'Support for YouTube, Facebook, Instagram videos, shorts, reels, and stories.'
  },
  {
    icon: <Download className="w-8 h-8 text-indigo-500" />,
    title: 'Multiple Formats',
    description: 'Download in various qualities: 144p, 360p, 720p HD, 1080p Full HD, and 4K Ultra HD.'
  },
  {
    icon: <Trash2 className="w-8 h-8 text-red-500" />,
    title: 'Auto Cleanup',
    description: 'All temporary files and user data are automatically deleted after download completion.'
  }
]

export default function Features() {
  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Choose FastDownloader?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Experience the fastest, most secure way to download videos from your favorite platforms
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-center text-white">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Trusted by Millions Worldwide
          </h3>
          <p className="text-lg opacity-90 mb-6">
            Join over 10 million users who trust FastDownloader for their video downloading needs
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="text-3xl font-bold">10M+</div>
              <div className="text-sm opacity-80">Happy Users</div>
            </div>
            <div>
              <div className="text-3xl font-bold">50M+</div>
              <div className="text-sm opacity-80">Videos Downloaded</div>
            </div>
            <div>
              <div className="text-3xl font-bold">99.9%</div>
              <div className="text-sm opacity-80">Uptime</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}