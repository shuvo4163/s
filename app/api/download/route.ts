import { NextRequest, NextResponse } from 'next/server'
import { execFile } from 'child_process'
import { promisify } from 'util'
import { promises as fs, createReadStream } from 'fs'
import { Readable } from 'stream'
import path from 'path'
import crypto from 'crypto'

const execFileAsync = promisify(execFile)

// Helper function to execute yt-dlp with client fallback strategy
async function executeYtDlpWithFallback(ytDlpPath: string, baseArgs: string[], url: string, timeout: number = 900000) {
  // Try web client first
  let args = [
    ...baseArgs,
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
  
  try {
    return await execFileAsync(ytDlpPath, args, { 
      timeout,
      maxBuffer: 1024 * 1024 * 50
    })
  } catch (error: any) {
    // If web client fails with bot detection, try android client
    if (error.message && (error.message.includes('bot') || error.message.includes('Sign in'))) {
      console.log('Web client failed, trying Android client fallback...')
      args = [
        ...baseArgs,
        '--user-agent', 'com.google.android.youtube/19.09.37 (Linux; U; Android 11) gzip',
        '--add-header', 'Accept-Language:en-US,en;q=0.9',
        '--add-header', 'Referer:https://www.youtube.com/',
        '--extractor-args', 'youtube:player_client=android',
        url
      ]
      return await execFileAsync(ytDlpPath, args, { 
        timeout,
        maxBuffer: 1024 * 1024 * 50
      })
    } else {
      throw error
    }
  }
}

// Simple cache helper
const CACHE_DIR = '/tmp/download_cache'
const CACHE_TTL = 24 * 60 * 60 * 1000 // 24 hours

async function getCacheKey(url: string, format: string, quality: string, formatId?: string): Promise<string> {
  const input = `${url}_${format}_${quality}_${formatId || 'default'}`
  return crypto.createHash('md5').update(input).digest('hex')
}

async function getCachedFile(cacheKey: string): Promise<string | null> {
  try {
    await fs.mkdir(CACHE_DIR, { recursive: true })
    // Look for cached file with any extension
    const files = await fs.readdir(CACHE_DIR)
    const cachedFile = files.find(file => file.startsWith(cacheKey + '.'))
    
    if (!cachedFile) {
      return null // Cache miss
    }
    
    const cachedPath = path.join(CACHE_DIR, cachedFile)
    const stats = await fs.stat(cachedPath)
    
    // Check if cache is still valid (within TTL)
    if (Date.now() - stats.mtime.getTime() < CACHE_TTL) {
      return cachedPath
    } else {
      // Cache expired, remove it
      await fs.unlink(cachedPath)
      return null
    }
  } catch (error) {
    return null // Cache miss
  }
}

async function saveToCacheLater(originalPath: string, cacheKey: string): Promise<void> {
  try {
    await fs.mkdir(CACHE_DIR, { recursive: true })
    // Preserve file extension for proper content type detection
    const originalExtension = path.extname(originalPath)
    const cachedPath = path.join(CACHE_DIR, `${cacheKey}${originalExtension}`)
    await fs.copyFile(originalPath, cachedPath)
    console.log('File cached:', cachedPath)
  } catch (error) {
    console.error('Error caching file:', error)
  }
}

// Export runtime for robust streaming support
export const runtime = 'nodejs'

export async function POST(request: NextRequest) {
  try {
    const { url, format, quality, formatId } = await request.json()

    // Comprehensive input validation
    if (!url || !format || !quality) {
      return NextResponse.json(
        { error: 'Missing required parameters' },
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

    // Validate format parameter
    const allowedFormats = ['mp3', 'mp4']
    if (!allowedFormats.includes(format)) {
      return NextResponse.json(
        { error: 'Invalid format specified' },
        { status: 400 }
      )
    }

    // Validate and sanitize formatId if provided
    if (formatId && typeof formatId === 'string') {
      // Only allow alphanumeric characters, brackets, and common format selectors
      const formatIdRegex = /^[a-zA-Z0-9\[\]<>=\-+_:\/\s]*$/
      if (!formatIdRegex.test(formatId) || formatId.length > 50) {
        return NextResponse.json(
          { error: 'Invalid format ID' },
          { status: 400 }
        )
      }
    }

    // Check cache first
    const cacheKey = await getCacheKey(url, format, quality, formatId)
    const cachedFilePath = await getCachedFile(cacheKey)
    
    if (cachedFilePath) {
      // Serve from cache
      console.log('Serving from cache:', cacheKey)
      const stats = await fs.stat(cachedFilePath)
      const fileSizeInBytes = stats.size
      const fileSizeInMB = (fileSizeInBytes / (1024 * 1024)).toFixed(2)
      
      const actualExtension = path.extname(cachedFilePath).substring(1).toLowerCase()
      const mimeTypeMap: { [key: string]: string } = {
        'mp3': 'audio/mpeg',
        'mp4': 'video/mp4',
        'm4a': 'audio/mp4',
        'webm': 'video/webm',
        'mkv': 'video/x-matroska',
        'avi': 'video/x-msvideo',
        'mov': 'video/quicktime',
        'flv': 'video/x-flv',
        'wav': 'audio/wav',
        'ogg': 'audio/ogg',
        'aac': 'audio/aac'
      }
      const contentType = mimeTypeMap[actualExtension] || 'application/octet-stream'
      const downloadFilename = format === 'mp3' ? `audio.${actualExtension}` : `video.${actualExtension}`
      
      // Create streaming response from cache
      const readableStream = createReadStream(cachedFilePath)
      const webStream = Readable.toWeb(readableStream)
      
      const response = new NextResponse(webStream as any)
      response.headers.set('Content-Type', contentType)
      response.headers.set('Content-Disposition', `attachment; filename="${downloadFilename}"`)
      response.headers.set('Content-Length', fileSizeInBytes.toString())
      response.headers.set('Cache-Control', 'public, max-age=3600')
      
      console.log(`Cache hit: serving ${fileSizeInMB}MB file from cache`)
      return response
    }

    // Create temporary directory
    const tempDir = '/tmp/downloads'
    await fs.mkdir(tempDir, { recursive: true })
    
    // Generate unique filename
    const timestamp = Date.now()
    const randomId = Math.random().toString(36).substr(2, 9)
    const filename = `${timestamp}_${randomId}`
    const fileExtension = format === 'mp3' ? 'mp3' : 'mp4'
    const filePath = path.join(tempDir, `${filename}.${fileExtension}`)
    
    try {
      // Build yt-dlp arguments safely and execute with client fallback strategy
      const ytDlpPath = '/nix/store/am2x1y1qyja0hbyjpffj7rcvycp9d644-yt-dlp-2025.6.30/bin/yt-dlp'
      const outputTemplate = filePath.replace(/\.(mp[34])$/, '.%(ext)s')
      
      console.log('Executing yt-dlp with fallback strategy')
      
      let { stdout, stderr } = { stdout: '', stderr: '' }
      
      if (format === 'mp3') {
        // Download audio only with performance optimizations
        const baseArgs = [
          '--extract-audio', 
          '--audio-format', 'mp3', 
          '--audio-quality', '0',
          '--concurrent-fragments', '8',
          '--retries', '5',
          '--fragment-retries', '10',
          '-o', outputTemplate
        ]
        const result = await executeYtDlpWithFallback(ytDlpPath, baseArgs, url, 900000)
        stdout = result.stdout
        stderr = result.stderr
      } else {
        // Download video
        if (formatId && formatId !== 'unknown') {
          // Use specific format ID if provided
          // For video-only formats, prefer combined streams or merge efficiently
          const formatSelector = formatId.match(/^\d+$/) ? 
            `${formatId}+bestaudio[ext=m4a]/best` : // Video-only format
            formatId // Combined format or complex selector
          
          const baseArgs = [
            '-f', formatSelector,
            '--concurrent-fragments', '8',
            '--downloader', 'aria2c',
            '--downloader-args', 'aria2c:-x8 -s8 -k1M',
            '--merge-output-format', 'mp4',
            '--postprocessor-args', 'ffmpeg:-movflags +faststart',
            '--retries', '5',
            '--fragment-retries', '10',
            '--continue',
            '-o', outputTemplate
          ]
          const result = await executeYtDlpWithFallback(ytDlpPath, baseArgs, url, 900000)
          stdout = result.stdout
          stderr = result.stderr
        } else {
          // Use quality-based format selection
          let formatSelector = ''
          if (quality.includes('4K') || quality.includes('2160')) {
            formatSelector = 'bv*[ext=mp4][vcodec^=avc1][height<=2160]+ba[ext=m4a]/b[ext=mp4][height<=2160]/b[height<=2160]'
          } else if (quality.includes('1440')) {
            formatSelector = 'bv*[ext=mp4][vcodec^=avc1][height<=1440]+ba[ext=m4a]/b[ext=mp4][height<=1440]/b[height<=1440]'
          } else if (quality.includes('1080')) {
            formatSelector = 'bv*[ext=mp4][vcodec^=avc1][height<=1080]+ba[ext=m4a]/b[ext=mp4][height<=1080]/b[height<=1080]'
          } else if (quality.includes('720')) {
            formatSelector = 'bv*[ext=mp4][vcodec^=avc1][height<=720]+ba[ext=m4a]/b[ext=mp4][height<=720]/b[height<=720]'
          } else if (quality.includes('480')) {
            formatSelector = 'bv*[ext=mp4][vcodec^=avc1][height<=480]+ba[ext=m4a]/b[ext=mp4][height<=480]/b[height<=480]'
          } else {
            formatSelector = 'bv*[ext=mp4][vcodec^=avc1][height<=360]+ba[ext=m4a]/b[ext=mp4][height<=360]/b[height<=360]'
          }
          
          const baseArgs = [
            '-f', formatSelector,
            '--concurrent-fragments', '8',
            '--downloader', 'aria2c',
            '--downloader-args', 'aria2c:-x8 -s8 -k1M',
            '--merge-output-format', 'mp4',
            '--postprocessor-args', 'ffmpeg:-movflags +faststart',
            '--retries', '5',
            '--fragment-retries', '10',
            '--continue',
            '-o', outputTemplate
          ]
          const result = await executeYtDlpWithFallback(ytDlpPath, baseArgs, url, 900000)
          stdout = result.stdout
          stderr = result.stderr
        }
      }
      
      console.log('Download output:', stdout)
      if (stderr) console.log('Download stderr:', stderr)
      
      // Find the actual downloaded file (yt-dlp might change extension)
      const files = await fs.readdir(tempDir)
      const downloadedFile = files.find(file => file.startsWith(filename))
      
      if (!downloadedFile) {
        throw new Error('Downloaded file not found')
      }
      
      const actualFilePath = path.join(tempDir, downloadedFile)
      
      // Get file stats for size info (no need to read entire file into memory)
      const stats = await fs.stat(actualFilePath)
      const fileSizeInBytes = stats.size
      const fileSizeInMB = (fileSizeInBytes / (1024 * 1024)).toFixed(2)
      
      console.log(`File downloaded successfully: ${downloadedFile}, Size: ${fileSizeInMB}MB`)
      
      // Determine content type based on actual file extension
      const actualExtension = path.extname(downloadedFile).substring(1).toLowerCase()
      
      // Map file extensions to proper MIME types
      const mimeTypeMap: { [key: string]: string } = {
        'mp3': 'audio/mpeg',
        'mp4': 'video/mp4',
        'm4a': 'audio/mp4',
        'webm': 'video/webm',
        'mkv': 'video/x-matroska',
        'avi': 'video/x-msvideo',
        'mov': 'video/quicktime',
        'flv': 'video/x-flv',
        'wav': 'audio/wav',
        'ogg': 'audio/ogg',
        'aac': 'audio/aac'
      }
      
      const contentType = mimeTypeMap[actualExtension] || 'application/octet-stream'
      
      // Generate more descriptive filename
      const downloadFilename = format === 'mp3' ? `audio.${actualExtension}` : `video.${actualExtension}`
      
      // Create streaming response instead of buffering entire file in memory
      const readableStream = createReadStream(actualFilePath)
      const webStream = Readable.toWeb(readableStream)
      
      // Create response with streaming file
      const response = new NextResponse(webStream as any)
      response.headers.set('Content-Type', contentType)
      response.headers.set('Content-Disposition', `attachment; filename="${downloadFilename}"`)
      response.headers.set('Content-Length', fileSizeInBytes.toString())
      response.headers.set('Cache-Control', 'no-cache')
      
      // Cache file and clean up temporary file after download completes
      readableStream.on('end', async () => {
        try {
          // Save to cache asynchronously
          await saveToCacheLater(actualFilePath, cacheKey)
          // Clean up original temp file
          await fs.unlink(actualFilePath)
          console.log('Temporary file cleaned up:', actualFilePath)
        } catch (cleanupError) {
          console.error('Error cleaning up temporary file:', cleanupError)
        }
      })
      
      // Also cleanup on error
      readableStream.on('error', async (streamError: Error) => {
        console.error('Stream error:', streamError)
        try {
          await fs.unlink(actualFilePath)
          console.log('Temporary file cleaned up after error:', actualFilePath)
        } catch (cleanupError) {
          console.error('Error cleaning up temporary file:', cleanupError)
        }
      })
      
      return response
      
    } catch (downloadError) {
      console.error('Download process error:', downloadError)
      
      // Try to clean up any partial files
      try {
        const files = await fs.readdir(tempDir)
        const partialFiles = files.filter(file => file.startsWith(filename))
        await Promise.all(partialFiles.map(file => fs.unlink(path.join(tempDir, file))))
      } catch (cleanupError) {
        console.error('Error cleaning up partial files:', cleanupError)
      }
      
      throw downloadError
    }
    
  } catch (error) {
    console.error('Download error:', error)
    
    // Provide specific error messages based on error type
    let errorMessage = 'Download failed. Please try again.'
    let statusCode = 500
    
    if (error instanceof Error) {
      if (error.message.includes('timeout')) {
        errorMessage = 'Download timed out. The video might be too large or the service may be temporarily unavailable.'
        statusCode = 408
      } else if (error.message.includes('not found') || error.message.includes('unavailable') || error.message.includes('private')) {
        errorMessage = 'Video not found, unavailable, or set to private.'
        statusCode = 404
      } else if (error.message.includes('region') || error.message.includes('geo')) {
        errorMessage = 'Video is not available in your region.'
        statusCode = 403
      } else if (error.message.includes('ENOSPC') || error.message.includes('space')) {
        errorMessage = 'Not enough disk space to complete the download.'
        statusCode = 507
      } else if (error.message.includes('ENOTFOUND') || error.message.includes('network')) {
        errorMessage = 'Network error. Please check your internet connection and try again.'
        statusCode = 503
      } else if (error.message.includes('maxBuffer')) {
        errorMessage = 'Video file is too large to process.'
        statusCode = 413
      } else if (error.message.includes('format') && error.message.includes('available')) {
        errorMessage = 'The requested video quality is not available. Please try a different quality.'
        statusCode = 400
      }
    }
    
    return NextResponse.json(
      { error: errorMessage },
      { status: statusCode }
    )
  }
}