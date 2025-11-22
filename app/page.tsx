'use client'

import { useState } from 'react'

const sampleVideos = [
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
]

export default function Home() {
  const [prompt, setPrompt] = useState('')
  const [duration, setDuration] = useState('5')
  const [quality, setQuality] = useState('1080p')
  const [style, setStyle] = useState('realistic')
  const [loading, setLoading] = useState(false)
  const [generatedVideo, setGeneratedVideo] = useState<string | null>(null)
  const [gallery, setGallery] = useState<string[]>([])

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      alert('Please enter a prompt to generate a video')
      return
    }

    setLoading(true)
    setGeneratedVideo(null)

    // Simulate AI video generation with random delay
    const delay = 3000 + Math.random() * 2000

    await new Promise(resolve => setTimeout(resolve, delay))

    // Select a random sample video
    const randomVideo = sampleVideos[Math.floor(Math.random() * sampleVideos.length)]

    setGeneratedVideo(randomVideo)
    setGallery(prev => [randomVideo, ...prev].slice(0, 8))
    setLoading(false)
  }

  return (
    <div className="container">
      <div className="header">
        <h1>Sora 2</h1>
        <p>AI-Powered Video Generation</p>
      </div>

      <div className="main-card">
        <div className="info-box">
          <p>
            <strong>Sora 2</strong> uses advanced AI to transform your text descriptions into stunning videos.
            Describe your vision and watch it come to life.
          </p>
        </div>

        <div className="input-section">
          <label htmlFor="prompt">Video Prompt</label>
          <textarea
            id="prompt"
            className="textarea"
            placeholder="Describe the video you want to create... (e.g., 'A serene mountain landscape at sunset with birds flying across the sky')"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          />
        </div>

        <div className="options-grid">
          <div className="option-group">
            <label htmlFor="duration">Duration</label>
            <select
              id="duration"
              className="select"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
            >
              <option value="3">3 seconds</option>
              <option value="5">5 seconds</option>
              <option value="10">10 seconds</option>
              <option value="15">15 seconds</option>
            </select>
          </div>

          <div className="option-group">
            <label htmlFor="quality">Quality</label>
            <select
              id="quality"
              className="select"
              value={quality}
              onChange={(e) => setQuality(e.target.value)}
            >
              <option value="720p">720p</option>
              <option value="1080p">1080p</option>
              <option value="4k">4K</option>
            </select>
          </div>

          <div className="option-group">
            <label htmlFor="style">Style</label>
            <select
              id="style"
              className="select"
              value={style}
              onChange={(e) => setStyle(e.target.value)}
            >
              <option value="realistic">Realistic</option>
              <option value="cinematic">Cinematic</option>
              <option value="animated">Animated</option>
              <option value="artistic">Artistic</option>
            </select>
          </div>
        </div>

        <button
          className="button"
          onClick={handleGenerate}
          disabled={loading}
        >
          {loading ? 'Generating...' : 'Generate Video'}
        </button>

        {loading && (
          <div className="loading">
            <div className="spinner"></div>
            <p>Creating your video with AI...</p>
          </div>
        )}

        {generatedVideo && (
          <div className="result-section">
            <h2>Generated Video</h2>
            <div className="video-container">
              <video controls autoPlay loop>
                <source src={generatedVideo} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        )}

        {gallery.length > 0 && (
          <div className="result-section">
            <h2>Recent Generations</h2>
            <div className="gallery">
              {gallery.map((video, index) => (
                <div
                  key={index}
                  className="gallery-item"
                  onClick={() => setGeneratedVideo(video)}
                >
                  <video muted>
                    <source src={video} type="video/mp4" />
                  </video>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="features">
        <div className="feature">
          <h3>🎬 High Quality</h3>
          <p>Generate videos up to 4K resolution</p>
        </div>
        <div className="feature">
          <h3>⚡ Fast Generation</h3>
          <p>AI-powered processing in seconds</p>
        </div>
        <div className="feature">
          <h3>🎨 Multiple Styles</h3>
          <p>Realistic, cinematic, animated & more</p>
        </div>
        <div className="feature">
          <h3>💎 Free to Use</h3>
          <p>No credits or subscriptions required</p>
        </div>
      </div>
    </div>
  )
}
