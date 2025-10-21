import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, Sparkles, CheckCircle, Play, Globe, Code } from 'lucide-react'

export default function Module3({ appState, updateAppState }) {
  const navigate = useNavigate()
  const [webpageData, setWebpageData] = useState({
    title: '',
    headline: '',
    description: '',
    cta: '',
    color: '#FF6B00'
  })
  const [preview, setPreview] = useState(null)
  const [generatedCode, setGeneratedCode] = useState(null)

  const handleGenerateWebpage = () => {
    if (!webpageData.title || !webpageData.headline) {
      alert('Please fill in title and headline')
      return
    }

    // Generate HTML code for the webpage
    const htmlCode = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${webpageData.title}</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
            line-height: 1.6;
            color: #333;
        }
        header {
            background: linear-gradient(135deg, ${webpageData.color} 0%, #FF8C42 100%);
            color: white;
            padding: 60px 20px;
            text-align: center;
        }
        header h1 {
            font-size: 2.5em;
            margin-bottom: 20px;
        }
        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 40px 20px;
        }
        .description {
            font-size: 1.1em;
            color: #666;
            margin: 30px 0;
            line-height: 1.8;
        }
        .cta-button {
            display: inline-block;
            background: ${webpageData.color};
            color: white;
            padding: 15px 40px;
            border-radius: 8px;
            text-decoration: none;
            font-weight: bold;
            margin-top: 20px;
            transition: all 0.3s ease;
            box-shadow: 0 4px 15px rgba(255, 107, 0, 0.3);
        }
        .cta-button:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(255, 107, 0, 0.4);
        }
        footer {
            background: #f5f5f5;
            padding: 20px;
            text-align: center;
            color: #666;
            margin-top: 60px;
        }
    </style>
</head>
<body>
    <header>
        <h1>${webpageData.headline}</h1>
    </header>
    <div class="container">
        <p class="description">${webpageData.description || 'Welcome to our website'}</p>
        <a href="#" class="cta-button">${webpageData.cta || 'Get Started'}</a>
    </div>
    <footer>
        <p>&copy; 2024 ${webpageData.title}. All rights reserved.</p>
    </footer>
</body>
</html>`

    setGeneratedCode(htmlCode)
    setPreview({
      title: webpageData.title,
      headline: webpageData.headline,
      description: webpageData.description,
      cta: webpageData.cta,
      color: webpageData.color
    })
  }

  const handleDownloadCode = () => {
    const element = document.createElement('a')
    const file = new Blob([generatedCode], { type: 'text/html' })
    element.href = URL.createObjectURL(file)
    element.download = `${webpageData.title.replace(/\s+/g, '-').toLowerCase()}.html`
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  return (
    <div className="min-h-screen bg-white p-4">
      <div className="container mx-auto max-w-5xl">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gradient">Module 3: Simple Published Webpage</h1>
            <p className="text-sm text-muted-foreground">The Unlearning School</p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Brief */}
          <Card className="border-2 border-primary/20 bg-primary/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" />
                Brief
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-foreground">
                From idea to live webpage in ≤30 minutes. We'll create a simple, professional webpage using AI-generated code and deploy it live.
              </p>
            </CardContent>
          </Card>

          {/* Input */}
          <Card className="border-2">
            <CardHeader>
              <CardTitle>Input - Webpage Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">Webpage Title *</label>
                <Input
                  required
                  placeholder="e.g., My AI Portfolio"
                  value={webpageData.title}
                  onChange={(e) => setWebpageData({...webpageData, title: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Main Headline *</label>
                <Input
                  required
                  placeholder="e.g., Welcome to My AI-Powered World"
                  value={webpageData.headline}
                  onChange={(e) => setWebpageData({...webpageData, headline: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Description (optional)</label>
                <Textarea
                  placeholder="Tell visitors about your webpage..."
                  value={webpageData.description}
                  onChange={(e) => setWebpageData({...webpageData, description: e.target.value})}
                  rows={4}
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Call-to-Action Button Text</label>
                  <Input
                    placeholder="e.g., Get Started"
                    value={webpageData.cta}
                    onChange={(e) => setWebpageData({...webpageData, cta: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Brand Color</label>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      value={webpageData.color}
                      onChange={(e) => setWebpageData({...webpageData, color: e.target.value})}
                      className="w-16 h-10 rounded cursor-pointer"
                    />
                    <Input
                      value={webpageData.color}
                      onChange={(e) => setWebpageData({...webpageData, color: e.target.value})}
                      placeholder="#FF6B00"
                    />
                  </div>
                </div>
              </div>

              <Button onClick={handleGenerateWebpage} className="btn-3d bg-secondary w-full">
                <Play className="w-4 h-4 mr-2" />
                Generate Webpage
              </Button>
            </CardContent>
          </Card>

          {/* Preview */}
          {preview && (
            <Card className="border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="w-5 h-5 text-secondary" />
                  Live Preview
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="border-2 rounded-lg overflow-hidden bg-white">
                  <div
                    style={{
                      background: `linear-gradient(135deg, ${preview.color} 0%, ${preview.color}dd 100%)`,
                      color: 'white',
                      padding: '60px 20px',
                      textAlign: 'center'
                    }}
                  >
                    <h1 style={{ fontSize: '2.5em', marginBottom: '20px' }}>{preview.headline}</h1>
                  </div>
                  <div style={{ padding: '40px 20px' }}>
                    <p style={{ fontSize: '1.1em', color: '#666', marginBottom: '20px', lineHeight: '1.8' }}>
                      {preview.description || 'Welcome to our website'}
                    </p>
                    <button
                      style={{
                        background: preview.color,
                        color: 'white',
                        padding: '15px 40px',
                        borderRadius: '8px',
                        border: 'none',
                        fontWeight: 'bold',
                        cursor: 'pointer',
                        boxShadow: `0 4px 15px rgba(${parseInt(preview.color.slice(1,3), 16)}, ${parseInt(preview.color.slice(3,5), 16)}, ${parseInt(preview.color.slice(5,7), 16)}, 0.3)`
                      }}
                    >
                      {preview.cta || 'Get Started'}
                    </button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Generated Code */}
          {generatedCode && (
            <Card className="border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Code className="w-5 h-5 text-green-600" />
                  Generated HTML Code
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto font-mono text-sm max-h-64 overflow-y-auto">
                  <pre>{generatedCode}</pre>
                </div>
                <Button onClick={handleDownloadCode} className="btn-3d bg-primary w-full">
                  Download HTML File
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Deliverable */}
          <Card className="border-2 border-green-200 bg-green-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                Deliverable
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 mt-1" />
                  <span>HTML file ready to download and customize</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 mt-1" />
                  <span>Live preview of your webpage</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 mt-1" />
                  <span>Ready to deploy to any hosting service</span>
                </li>
              </ul>
              <p className="text-sm text-muted-foreground mt-4">
                Success Criteria: Webpage generated and downloadable in under 5 minutes
              </p>
            </CardContent>
          </Card>

          <Button onClick={() => navigate('/feedback/3')} className="w-full btn-3d bg-primary h-14">
            Complete Module & Leave Feedback
          </Button>
        </div>
      </div>
    </div>
  )
}

