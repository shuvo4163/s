import { Download, Shield, Lock, Eye, Database, Trash2 } from 'lucide-react'

export const metadata = {
  title: 'Privacy Policy - FastDownloader',
  description: 'Privacy Policy for FastDownloader - Learn how we protect your data and privacy when downloading videos from YouTube, Facebook, and Instagram.',
}

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center space-x-3">
            <Download className="w-8 h-8 text-blue-600" />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Privacy Policy</h1>
              <p className="text-gray-600 mt-1">How FastDownloader protects your privacy</p>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-xl shadow-sm border p-8">
          
          {/* Last Updated */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8">
            <p className="text-sm text-blue-800">
              <strong>Last Updated:</strong> September 13, 2025
            </p>
          </div>

          {/* Introduction */}
          <section className="mb-10">
            <div className="flex items-center space-x-2 mb-4">
              <Shield className="w-6 h-6 text-green-600" />
              <h2 className="text-2xl font-semibold text-gray-900">Your Privacy Matters</h2>
            </div>
            <p className="text-gray-700 leading-relaxed">
              At FastDownloader, we are committed to protecting your privacy and ensuring your personal information remains secure. 
              This Privacy Policy explains how we collect, use, and protect your information when you use our video downloading service.
            </p>
          </section>

          {/* Information We Collect */}
          <section className="mb-10">
            <div className="flex items-center space-x-2 mb-4">
              <Database className="w-6 h-6 text-blue-600" />
              <h2 className="text-2xl font-semibold text-gray-900">Information We Collect</h2>
            </div>
            
            <div className="space-y-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-2">Video URLs</h3>
                <p className="text-gray-700">
                  We temporarily process the video URLs you provide to extract video information and enable downloads. 
                  These URLs are not stored permanently and are deleted immediately after processing.
                </p>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-2">Technical Information</h3>
                <p className="text-gray-700">
                  We may collect basic technical information such as your IP address, browser type, and device information 
                  to ensure our service works properly and to prevent abuse.
                </p>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-2">Usage Analytics</h3>
                <p className="text-gray-700">
                  We collect anonymous usage statistics to improve our service, such as download counts and popular video platforms. 
                  This data cannot be used to identify individual users.
                </p>
              </div>
            </div>
          </section>

          {/* How We Use Information */}
          <section className="mb-10">
            <div className="flex items-center space-x-2 mb-4">
              <Eye className="w-6 h-6 text-purple-600" />
              <h2 className="text-2xl font-semibold text-gray-900">How We Use Your Information</h2>
            </div>
            
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start space-x-2">
                <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                <span>To process your video download requests and provide our service</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                <span>To improve our service quality and user experience</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                <span>To prevent abuse and ensure fair usage of our service</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                <span>To comply with legal obligations when required</span>
              </li>
            </ul>
          </section>

          {/* Data Security */}
          <section className="mb-10">
            <div className="flex items-center space-x-2 mb-4">
              <Lock className="w-6 h-6 text-green-600" />
              <h2 className="text-2xl font-semibold text-gray-900">Data Security</h2>
            </div>
            
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-center space-x-2">
                  <span className="w-4 h-4 text-green-600">✓</span>
                  <span>All data is transmitted using secure HTTPS encryption</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-4 h-4 text-green-600">✓</span>
                  <span>Temporary files are automatically deleted after download completion</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-4 h-4 text-green-600">✓</span>
                  <span>We don't store your personal information or downloaded content</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-4 h-4 text-green-600">✓</span>
                  <span>Regular security audits and updates to protect your privacy</span>
                </li>
              </ul>
            </div>
          </section>

          {/* Data Retention */}
          <section className="mb-10">
            <div className="flex items-center space-x-2 mb-4">
              <Trash2 className="w-6 h-6 text-red-600" />
              <h2 className="text-2xl font-semibold text-gray-900">Data Retention</h2>
            </div>
            
            <p className="text-gray-700 leading-relaxed">
              We believe in minimal data retention. Video URLs and temporary files are deleted immediately after processing. 
              Anonymous usage statistics may be retained for up to 30 days for service improvement purposes only.
            </p>
          </section>

          {/* Third-Party Services */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Third-Party Services</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Our service interacts with video platforms (YouTube, Facebook, Instagram) to extract video information. 
              We do not share your personal information with these platforms beyond what is necessary for the download process.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Please review the privacy policies of these platforms as they may collect their own data when you use their services.
            </p>
          </section>

          {/* Your Rights */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Your Rights</h2>
            <p className="text-gray-700 leading-relaxed">
              Since we don't store personal information, there's no personal data for you to access, modify, or delete. 
              However, you can stop using our service at any time, and any temporary processing of your requests will cease immediately.
            </p>
          </section>

          {/* Contact Information */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Contact Us</h2>
            <p className="text-gray-700 leading-relaxed">
              If you have any questions about this Privacy Policy or our privacy practices, please contact us through our website. 
              We are committed to addressing any privacy concerns you may have.
            </p>
          </section>

          {/* Updates */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Updates to This Policy</h2>
            <p className="text-gray-700 leading-relaxed">
              We may update this Privacy Policy from time to time to reflect changes in our practices or for legal reasons. 
              Any significant changes will be posted on this page with an updated "Last Updated" date.
            </p>
          </section>

        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Download className="w-6 h-6 text-blue-400" />
            <span className="text-xl font-bold">FastDownloader</span>
          </div>
          <div className="flex items-center justify-center space-x-2 text-sm text-gray-400">
            <Shield className="w-4 h-4" />
            <span>Your privacy is protected</span>
          </div>
        </div>
      </footer>
    </div>
  )
}