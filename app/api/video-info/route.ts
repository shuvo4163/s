import { NextRequest, NextResponse } from 'next/server'
import { execFile } from 'child_process'
import { promisify } from 'util'

const execFileAsync = promisify(execFile)

export async function POST(request: NextRequest) {
  try {
    const { url, platform } = await request.json()

    // Comprehensive input validation
    if (!url || typeof url !== 'string') {
      return NextResponse.json(
        { error: 'Invalid URL provided' },
        { status: 400 }
      )
    }

    // Validate URL format and allowed domains
    let parsedUrl: URL
    try {
      parsedUrl = new URL(url)
    } catch (error) {
      return NextResponse.json(
        { error: 'Invalid URL format' },
        { status: 400 }
      )
    }

    // Whitelist allowed domains for security
    const allowedDomains = [
      'youtube.com', 'www.youtube.com', 'youtu.be', 'm.youtube.com',
      'vimeo.com', 'www.vimeo.com',
      'dailymotion.com', 'www.dailymotion.com',
      'twitch.tv', 'www.twitch.tv',
      'soundcloud.com', 'www.soundcloud.com',
      'facebook.com', 'www.facebook.com', 'fb.watch',
      'instagram.com', 'www.instagram.com'
    ]
    
    if (!allowedDomains.includes(parsedUrl.hostname.toLowerCase())) {
      return NextResponse.json(
        { error: 'URL from unsupported domain' },
        { status: 400 }
      )
    }

    // Get video info using yt-dlp with client fallback strategy
    const ytDlpPath = '/nix/store/am2x1y1qyja0hbyjpffj7rcvycp9d644-yt-dlp-2025.6.30/bin/yt-dlp'
    
    // Try web client first
    let args = [
      '--dump-json', 
      '--no-playlist',
      '--user-agent', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      '--add-header', 'Accept:text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8',
      '--add-header', 'Accept-Language:en-US,en;q=0.9',
      '--add-header', 'DNT:1',
      '--add-header', 'Connection:keep-alive',
      '--add-header', 'Upgrade-Insecure-Requests:1',
      '--add-header', 'Referer:https://www.youtube.com/',
      '--extractor-args', 'youtube:player_client=web',
      url
    ]
    
    let stdout: string
    try {
      const result = await execFileAsync(ytDlpPath, args, { 
        timeout: 30000,
        maxBuffer: 1024 * 1024 * 50
      })
      stdout = result.stdout
    } catch (error: any) {
      // If web client fails with bot detection, try android client
      if (error.message && (error.message.includes('bot') || error.message.includes('Sign in'))) {
        console.log('Web client failed, trying Android client fallback...')
        args = [
          '--dump-json', 
          '--no-playlist',
          '--user-agent', 'com.google.android.youtube/19.09.37 (Linux; U; Android 11) gzip',
          '--add-header', 'Accept-Language:en-US,en;q=0.9',
          '--add-header', 'Referer:https://www.youtube.com/',
          '--extractor-args', 'youtube:player_client=android',
          url
        ]
        const result = await execFileAsync(ytDlpPath, args, { 
          timeout: 30000,
          maxBuffer: 1024 * 1024 * 50
        })
        stdout = result.stdout
      } else {
        throw error
      }
    }
    
    const videoData = JSON.parse(stdout.trim())
    
    // Extract available formats
    const availableFormats = []
    
    // Get all video formats (including video-only for higher qualities)
    const allVideoFormats = videoData.formats?.filter((f: any) => 
      f.vcodec !== 'none' && f.height && f.protocol !== 'mhtml'
    ) || []
    
    // Add common video qualities - check both combined and video-only formats
    const qualities = ['2160', '1440', '1080', '720', '480', '360']
    for (const height of qualities) {
      // First try to find a combined video+audio format
      let format = allVideoFormats.find((f: any) => 
        f.height === parseInt(height) && f.acodec !== 'none'
      )
      
      // If no combined format, use video-only format (yt-dlp will merge with audio automatically)
      if (!format) {
        format = allVideoFormats.find((f: any) => 
          f.height === parseInt(height) && f.vcodec !== 'none'
        )
      }
      
      if (format) {
        // For video-only formats, estimate size better or use "Unknown"
        let sizeEstimate = 'Unknown size'
        if (format.filesize) {
          sizeEstimate = `${Math.round(format.filesize / 1024 / 1024)} MB`
        } else if (format.tbr && videoData.duration) {
          // Rough estimate based on bitrate and duration
          const estimatedSizeMB = Math.round((format.tbr * videoData.duration) / (8 * 1024))
          sizeEstimate = `~${estimatedSizeMB} MB`
        }
        
        let qualityLabel = ''
        if (height === '2160') qualityLabel = '4K Ultra HD'
        else if (height === '1440') qualityLabel = '1440p QHD'  
        else if (height === '1080') qualityLabel = '1080p Full HD'
        else if (height === '720') qualityLabel = '720p HD'
        else qualityLabel = `${height}p`
        
        availableFormats.push({
          quality: qualityLabel,
          format: format.ext || 'mp4',
          size: sizeEstimate,
          formatId: format.format_id
        })
      }
    }
    
    // Add audio only option
    const audioFormat = videoData.formats?.find((f: any) => f.acodec !== 'none' && f.vcodec === 'none')
    if (audioFormat) {
      const audioSize = audioFormat.filesize ? 
        `${Math.round(audioFormat.filesize / 1024 / 1024)} MB` : 
        'Unknown size'
      
      availableFormats.push({
        quality: 'Audio Only',
        format: audioFormat.ext || 'm4a',
        size: audioSize,
        formatId: audioFormat.format_id
      })
    }
    
    // If no formats found, add default ones
    if (availableFormats.length === 0) {
      availableFormats.push(
        { quality: '720p HD', format: 'mp4', size: 'Unknown size', formatId: 'best[height<=720]' },
        { quality: '480p', format: 'mp4', size: 'Unknown size', formatId: 'best[height<=480]' },
        { quality: 'Audio Only', format: 'm4a', size: 'Unknown size', formatId: 'bestaudio' }
      )
    }

    const videoInfo = {
      title: videoData.title || 'Unknown Title',
      thumbnail: videoData.thumbnail || videoData.thumbnails?.[0]?.url || '',
      duration: videoData.duration ? 
        `${Math.floor(videoData.duration / 60)}:${String(videoData.duration % 60).padStart(2, '0')}` : 
        'Unknown',
      platform,
      formats: availableFormats,
      originalUrl: url
    }

    return NextResponse.json(videoInfo)
  } catch (error) {
    console.error('Video info extraction error:', error)
    
    // Provide specific error messages based on error type
    let errorMessage = 'Failed to extract video information. Please check the URL and try again.'
    let statusCode = 500
    
    if (error instanceof Error) {
      if (error.message.includes('timeout')) {
        errorMessage = 'Request timed out. The video might be too large or the service may be temporarily unavailable.'
        statusCode = 408
      } else if (error.message.includes('not available') || error.message.includes('private')) {
        errorMessage = 'Video is not available or is set to private.'
        statusCode = 404
      } else if (error.message.includes('region') || error.message.includes('geo')) {
        errorMessage = 'Video is not available in your region.'
        statusCode = 403
      } else if (error.message.includes('ENOTFOUND') || error.message.includes('network')) {
        errorMessage = 'Network error. Please check your internet connection and try again.'
        statusCode = 503
      } else if (error.message.includes('maxBuffer')) {
        errorMessage = 'Video metadata is too large to process.'
        statusCode = 413
      }
    }
    
    return NextResponse.json(
      { error: errorMessage },
      { status: statusCode }
    )
  }
}