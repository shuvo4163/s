'use client'

import { useState } from 'react'
import { Download, Youtube, Facebook, Instagram, AlertCircle, CheckCircle, Loader2 } from 'lucide-react'

interface VideoInfo {
  title: string
  thumbnail: string
  duration: string
  platform: string
  formats: Array<{
    quality: string
    format: string
    size: string
    formatId?: string
  }>
}

export default function VideoDownloader() {
  const [url, setUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [videoInfo, setVideoInfo] = useState<VideoInfo | null>(null)
  const [error, setError] = useState('')
  const [downloading, setDownloading] = useState(false)

  const detectPlatform = (url: string) => {
    if (url.includes('youtube.com') || url.includes('youtu.be')) return 'youtube'
    if (url.includes('facebook.com') || url.includes('fb.watch')) return 'facebook'
    if (url.includes('instagram.com')) return 'instagram'
    return null
  }

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case 'youtube': return <Youtube className="w-5 h-5 text-red-500" />
      case 'facebook': return <Facebook className="w-5 h-5 text-blue-600" />
      case 'instagram': return <Instagram className="w-5 h-5 text-pink-500" />
      default: return <Download className="w-5 h-5" />
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!url.trim()) return

    const platform = detectPlatform(url)
    if (!platform) {
      setError('Please enter a valid YouTube, Facebook, or Instagram URL')
      return
    }

    setLoading(true)
    setError('')
    setVideoInfo(null)

    try {
      const response = await fetch('/api/video-info', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url, platform })
      })

      if (!response.ok) throw new Error('Failed to fetch video information')

      const data = await response.json()
      setVideoInfo(data)
    } catch (err) {
      setError('Failed to fetch video information. Please check the URL and try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleDownload = async (format: string, quality: string, formatId?: string) => {
    if (!videoInfo) return

    setDownloading(true)
    try {
      const response = await fetch('/api/download', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url, format, quality, formatId })
      })

      if (!response.ok) throw new Error('Download failed')

      const blob = await response.blob()
      const downloadUrl = window.URL.createObjectURL(blob)
      
      // Get the filename from the Content-Disposition header
      const contentDisposition = response.headers.get('Content-Disposition')
      let filename = `${videoInfo.title}.${format}` // fallback
      
      if (contentDisposition) {
        const filenameMatch = contentDisposition.match(/filename="?([^"]+)"?/)
        if (filenameMatch) {
          // Use the server-provided filename but keep the video title
          const serverFilename = filenameMatch[1]
          const extension = serverFilename.split('.').pop()
          filename = `${videoInfo.title}.${extension}`
        }
      }
      
      const a = document.createElement('a')
      a.href = downloadUrl
      a.download = filename
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      window.URL.revokeObjectURL(downloadUrl)
    } catch (err) {
      setError('Download failed. Please try again.')
    } finally {
      setDownloading(false)
    }
  }

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <form onSubmit={handleSubmit} className="mb-8">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <input
                  type="url"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="Paste YouTube, Facebook, or Instagram video URL here..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-lg"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
              >
                {loading ? (
                  <Loader2 className="w-5 h-5 animate-spin mx-auto" />
                ) : (
                  'Get Video'
                )}
              </button>
            </div>
          </form>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center space-x-2">
              <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
              <p className="text-red-700">{error}</p>
            </div>
          )}

          {videoInfo && (
            <div className="border border-gray-200 rounded-lg p-6">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="md:w-1/3">
                  <img
                    src={videoInfo.thumbnail}
                    alt={videoInfo.title}
                    className="w-full rounded-lg shadow-sm"
                  />
                </div>
                <div className="md:w-2/3">
                  <div className="flex items-center space-x-2 mb-2">
                    {getPlatformIcon(videoInfo.platform)}
                    <span className="text-sm text-gray-500 capitalize">{videoInfo.platform}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{videoInfo.title}</h3>
                  <p className="text-gray-600 mb-4">Duration: {videoInfo.duration}</p>
                  
                  <div className="space-y-3">
                    <h4 className="font-medium text-gray-900">Available Downloads:</h4>
                    {videoInfo.formats.map((format, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <span className="font-medium">{format.quality}</span>
                          <span className="text-gray-500 ml-2">({format.format.toUpperCase()})</span>
                          <span className="text-sm text-gray-500 ml-2">{format.size}</span>
                        </div>
                        <button
                          onClick={() => handleDownload(format.format, format.quality, format.formatId)}
                          disabled={downloading}
                          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
                        >
                          {downloading ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <Download className="w-4 h-4" />
                          )}
                          <span>Download</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="mt-8 text-center">
            <div className="flex items-center justify-center space-x-2 text-green-600 mb-2">
              <CheckCircle className="w-5 h-5" />
              <span className="font-medium">Privacy Protected</span>
            </div>
            <p className="text-sm text-gray-500">
              Your data is automatically deleted after download. We don't store any personal information.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}