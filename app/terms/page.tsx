import { Download, FileText, Shield, AlertTriangle, Users, Scale } from 'lucide-react'

export const metadata = {
  title: 'Terms of Service - FastDownloader',
  description: 'Terms of Service for FastDownloader - Review the terms and conditions for using our video downloading service.',
}

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center space-x-3">
            <Download className="w-8 h-8 text-blue-600" />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Terms of Service</h1>
              <p className="text-gray-600 mt-1">Your agreement for using FastDownloader</p>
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
              <FileText className="w-6 h-6 text-blue-600" />
              <h2 className="text-2xl font-semibold text-gray-900">Agreement to Terms</h2>
            </div>
            <p className="text-gray-700 leading-relaxed">
              Welcome to FastDownloader! These Terms of Service ("Terms") govern your use of our video downloading service. 
              By using FastDownloader, you agree to these terms. If you don't agree to these terms, please don't use our service.
            </p>
          </section>

          {/* Service Description */}
          <section className="mb-10">
            <div className="flex items-center space-x-2 mb-4">
              <Download className="w-6 h-6 text-green-600" />
              <h2 className="text-2xl font-semibold text-gray-900">Service Description</h2>
            </div>
            
            <p className="text-gray-700 leading-relaxed mb-4">
              FastDownloader is a free web-based service that allows you to download videos from supported platforms 
              including YouTube, Facebook, and Instagram. Our service is provided "as-is" for personal, non-commercial use.
            </p>
            
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-2">What We Provide:</h3>
              <ul className="space-y-1 text-gray-700">
                <li className="flex items-center space-x-2">
                  <span className="w-4 h-4 text-green-600">✓</span>
                  <span>Free video downloading from supported platforms</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-4 h-4 text-green-600">✓</span>
                  <span>Multiple quality options (360p to 4K when available)</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-4 h-4 text-green-600">✓</span>
                  <span>Audio-only downloads in MP3 format</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-4 h-4 text-green-600">✓</span>
                  <span>No registration or account creation required</span>
                </li>
              </ul>
            </div>
          </section>

          {/* Acceptable Use */}
          <section className="mb-10">
            <div className="flex items-center space-x-2 mb-4">
              <Users className="w-6 h-6 text-purple-600" />
              <h2 className="text-2xl font-semibold text-gray-900">Acceptable Use</h2>
            </div>
            
            <div className="space-y-4">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <h3 className="font-semibold text-green-800 mb-2">✓ You May:</h3>
                <ul className="space-y-1 text-gray-700 text-sm">
                  <li>• Download videos for personal, non-commercial use</li>
                  <li>• Download videos you own or have permission to download</li>
                  <li>• Use downloaded content in accordance with fair use principles</li>
                  <li>• Share the FastDownloader service with others</li>
                </ul>
              </div>
              
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <h3 className="font-semibold text-red-800 mb-2">✗ You May NOT:</h3>
                <ul className="space-y-1 text-gray-700 text-sm">
                  <li>• Download copyrighted content without permission</li>
                  <li>• Use our service for commercial purposes without authorization</li>
                  <li>• Redistribute, sell, or profit from downloaded content</li>
                  <li>• Abuse our service with excessive requests or automated tools</li>
                  <li>• Attempt to hack, damage, or disrupt our service</li>
                  <li>• Download content that violates platform terms of service</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Copyright Compliance */}
          <section className="mb-10">
            <div className="flex items-center space-x-2 mb-4">
              <Scale className="w-6 h-6 text-orange-600" />
              <h2 className="text-2xl font-semibold text-gray-900">Copyright Compliance</h2>
            </div>
            
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
              <p className="text-gray-700 leading-relaxed mb-3">
                <strong>Important:</strong> You are solely responsible for ensuring you have the legal right to download any content. 
                We respect copyright laws and expect our users to do the same.
              </p>
              
              <ul className="space-y-2 text-gray-700 text-sm">
                <li className="flex items-start space-x-2">
                  <span className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></span>
                  <span>Only download content you own or have explicit permission to download</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></span>
                  <span>Respect the terms of service of the original platforms</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></span>
                  <span>We will cooperate with valid copyright infringement claims</span>
                </li>
              </ul>
            </div>
          </section>

          {/* Disclaimers */}
          <section className="mb-10">
            <div className="flex items-center space-x-2 mb-4">
              <AlertTriangle className="w-6 h-6 text-yellow-600" />
              <h2 className="text-2xl font-semibold text-gray-900">Service Disclaimers</h2>
            </div>
            
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <ul className="space-y-2 text-gray-700 text-sm">
                <li className="flex items-start space-x-2">
                  <span className="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></span>
                  <span><strong>Service Availability:</strong> We cannot guarantee 100% uptime or availability</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></span>
                  <span><strong>Platform Changes:</strong> Supported platforms may change their policies, affecting our service</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></span>
                  <span><strong>Download Quality:</strong> Available qualities depend on the source video</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></span>
                  <span><strong>No Warranty:</strong> Our service is provided "as-is" without warranties</span>
                </li>
              </ul>
            </div>
          </section>

          {/* Limitation of Liability */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Limitation of Liability</h2>
            <p className="text-gray-700 leading-relaxed">
              FastDownloader shall not be liable for any indirect, incidental, special, consequential, or punitive damages, 
              including but not limited to loss of profits, data, or use, arising out of your use of our service. 
              Our total liability shall not exceed the amount you paid us for the service (which is $0 for our free service).
            </p>
          </section>

          {/* Privacy */}
          <section className="mb-10">
            <div className="flex items-center space-x-2 mb-4">
              <Shield className="w-6 h-6 text-green-600" />
              <h2 className="text-2xl font-semibold text-gray-900">Privacy</h2>
            </div>
            <p className="text-gray-700 leading-relaxed">
              Your privacy is important to us. Please review our <a href="/privacy" className="text-blue-600 hover:underline">Privacy Policy</a> 
              to understand how we collect, use, and protect your information when you use our service.
            </p>
          </section>

          {/* Fair Use Policy */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Fair Use Policy</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              To ensure our service remains available for everyone, we implement fair use limits:
            </p>
            
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <ul className="space-y-2 text-gray-700 text-sm">
                <li className="flex items-center space-x-2">
                  <span className="w-4 h-4 text-blue-600">•</span>
                  <span>Reasonable number of downloads per day per user</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-4 h-4 text-blue-600">•</span>
                  <span>No automated downloading or bulk operations</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-4 h-4 text-blue-600">•</span>
                  <span>We may temporarily limit access for excessive usage</span>
                </li>
              </ul>
            </div>
          </section>

          {/* Modifications */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Modifications to Terms</h2>
            <p className="text-gray-700 leading-relaxed">
              We reserve the right to modify these Terms of Service at any time. Changes will be posted on this page 
              with an updated "Last Updated" date. Continued use of our service after changes constitutes acceptance of the new terms.
            </p>
          </section>

          {/* Termination */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Termination</h2>
            <p className="text-gray-700 leading-relaxed">
              We reserve the right to terminate or suspend access to our service for users who violate these terms 
              or engage in harmful activities. You may stop using our service at any time without notice.
            </p>
          </section>

          {/* Governing Law */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Governing Law</h2>
            <p className="text-gray-700 leading-relaxed">
              These Terms of Service are governed by applicable laws. Any disputes arising from the use of our service 
              will be resolved through appropriate legal channels.
            </p>
          </section>

          {/* Contact */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Contact Us</h2>
            <p className="text-gray-700 leading-relaxed">
              If you have any questions about these Terms of Service, please contact us through our website. 
              We're here to help clarify any concerns you may have about using FastDownloader.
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
            <span>Free, secure video downloading</span>
          </div>
        </div>
      </footer>
    </div>
  )
}