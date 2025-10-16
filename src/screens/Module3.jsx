import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { ArrowLeft, Eye, CheckCircle, ExternalLink, Upload } from 'lucide-react'

export default function Module3({ appState, updateAppState, userRole }) {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('brief')
  const [pageData, setPageData] = useState({
    goal: appState.intakeData?.webpageGoal || '',
    cta: '',
    benefits: ['', '', ''],
    image: null
  })
  const [preview, setPreview] = useState(false)
  const [liveUrl, setLiveUrl] = useState('')

  const handleBenefitChange = (index, value) => {
    const newBenefits = [...pageData.benefits]
    newBenefits[index] = value
    setPageData({ ...pageData, benefits: newBenefits })
  }

  const handleImageUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setPageData({ ...pageData, image: reader.result })
      }
      reader.readAsDataURL(file)
    }
  }

  const handlePublish = () => {
    // Simulate publishing
    const url = `https://ai-upgrade-demo.example.com/${Date.now()}`
    setLiveUrl(url)
    setActiveTab('deliverable')
  }

  const handleMarkComplete = () => {
    const deliverable = {
      pageText: {
        goal: pageData.goal,
        cta: pageData.cta,
        benefits: pageData.benefits
      },
      structure: 'Hero + Benefits + CTA',
      liveUrl: liveUrl || 'https://ai-upgrade-demo.example.com/published',
      completedAt: new Date().toISOString()
    }

    const updatedModules = appState.modules.map(m =>
      m.id === 3 ? { ...m, status: 'completed', deliverable } : m
    )

    updateAppState({ modules: updatedModules })
    navigate('/feedback/3')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate('/home')}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold">Module 3: Simple Webpage Published</h1>
            <p className="text-muted-foreground">From idea to live in ≤30 minutes</p>
          </div>
        </div>

        {/* Tab Navigation */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex gap-2 overflow-x-auto">
              {['brief', 'input', 'test', 'deliverable'].map((tab) => (
                <Button
                  key={tab}
                  variant={activeTab === tab ? 'default' : 'outline'}
                  onClick={() => setActiveTab(tab)}
                  className="capitalize"
                >
                  {tab === 'test' ? 'Test & Demo' : tab}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Brief Tab */}
        {activeTab === 'brief' && (
          <Card>
            <CardHeader>
              <CardTitle>What We'll Build</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-lg">
                A clear, publishable draft: message, benefits, and call-to-action. Ready to go live today.
              </p>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 space-y-2">
                <h4 className="font-semibold">What you'll get:</h4>
                <ul className="space-y-1 text-sm">
                  <li>• Professional webpage structure (Hero, Benefits, CTA)</li>
                  <li>• Clear messaging tailored to your goal</li>
                  <li>• Live URL ready to share</li>
                  <li>• Editable text and structure</li>
                </ul>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="text-sm font-semibold">⏱️ Criterion: From idea to live in ≤30 minutes</p>
              </div>
              <Button onClick={() => setActiveTab('input')} className="w-full">
                Continue to Input
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Input Tab */}
        {activeTab === 'input' && (
          <Card>
            <CardHeader>
              <CardTitle>Page Content</CardTitle>
              <CardDescription>Define your webpage elements</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="goal">Goal</Label>
                <Textarea
                  id="goal"
                  value={pageData.goal}
                  onChange={(e) => setPageData({ ...pageData, goal: e.target.value })}
                  placeholder="What should the webpage achieve?"
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="cta">Call-to-Action (CTA)</Label>
                <Input
                  id="cta"
                  value={pageData.cta}
                  onChange={(e) => setPageData({ ...pageData, cta: e.target.value })}
                  placeholder="e.g., Get Started, Contact Us, Learn More"
                />
              </div>

              <div className="space-y-3">
                <Label>3 Benefits</Label>
                {pageData.benefits.map((benefit, index) => (
                  <div key={index} className="space-y-2">
                    <Label htmlFor={`benefit-${index}`} className="text-sm text-muted-foreground">
                      Benefit {index + 1}
                    </Label>
                    <Input
                      id={`benefit-${index}`}
                      value={benefit}
                      onChange={(e) => handleBenefitChange(index, e.target.value)}
                      placeholder={`Benefit ${index + 1}`}
                    />
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                <Label>Image (Optional)</Label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    id="image-upload"
                  />
                  <label htmlFor="image-upload" className="cursor-pointer">
                    {pageData.image ? (
                      <img src={pageData.image} alt="Preview" className="max-h-32 mx-auto rounded" />
                    ) : (
                      <>
                        <Upload className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                        <p className="text-sm text-muted-foreground">Click to upload image</p>
                      </>
                    )}
                  </label>
                </div>
              </div>

              <Button 
                onClick={() => setActiveTab('test')} 
                className="w-full"
                disabled={!pageData.goal || !pageData.cta || pageData.benefits.filter(b => b.trim()).length < 3}
              >
                Continue to Preview
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Test & Demo Tab */}
        {activeTab === 'test' && (
          <Card>
            <CardHeader>
              <CardTitle>Preview & Edit</CardTitle>
              <CardDescription>See how your page will look</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Preview */}
              <div className="border-2 rounded-lg overflow-hidden">
                {/* Hero Section */}
                <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-12 text-center">
                  {pageData.image && (
                    <img src={pageData.image} alt="Hero" className="w-32 h-32 mx-auto mb-6 rounded-full object-cover border-4 border-white" />
                  )}
                  <h1 className="text-4xl font-bold mb-4">
                    {pageData.goal.split('.')[0] || 'Your Goal Here'}
                  </h1>
                  <p className="text-xl mb-6 opacity-90">
                    {pageData.goal.split('.').slice(1).join('.') || 'Transform your workflow with AI'}
                  </p>
                  <Button size="lg" variant="secondary" className="text-lg px-8">
                    {pageData.cta}
                  </Button>
                </div>

                {/* Benefits Section */}
                <div className="bg-white p-12">
                  <h2 className="text-3xl font-bold text-center mb-8">Why Choose Us</h2>
                  <div className="grid md:grid-cols-3 gap-6">
                    {pageData.benefits.map((benefit, index) => (
                      <div key={index} className="text-center p-6 bg-gray-50 rounded-lg">
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                          <span className="text-2xl font-bold text-blue-600">{index + 1}</span>
                        </div>
                        <p className="font-semibold">{benefit}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA Section */}
                <div className="bg-gray-100 p-12 text-center">
                  <h2 className="text-2xl font-bold mb-4">Ready to Get Started?</h2>
                  <Button size="lg" className="text-lg px-8">
                    {pageData.cta}
                  </Button>
                </div>
              </div>

              {/* Edit Options */}
              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="pt-6">
                  <p className="text-sm mb-3">Quick adjustments (max 10 minutes):</p>
                  <div className="flex gap-2 flex-wrap">
                    <Button variant="outline" size="sm" onClick={() => setActiveTab('input')}>
                      Edit Content
                    </Button>
                    <Button variant="outline" size="sm">
                      Change Colors
                    </Button>
                    <Button variant="outline" size="sm">
                      Adjust Layout
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Button onClick={handlePublish} className="w-full" size="lg">
                <ExternalLink className="w-4 h-4 mr-2" />
                Publish Live
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Deliverable Tab */}
        {activeTab === 'deliverable' && (
          <Card>
            <CardHeader>
              <CardTitle>Your Deliverables</CardTitle>
              <CardDescription>Page is live!</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <Card className="bg-green-50 border-green-200">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    Final Page Text + Structure
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="p-4 bg-white rounded-lg border space-y-2 text-sm">
                    <p><strong>Structure:</strong> Hero + Benefits + CTA</p>
                    <p><strong>Goal:</strong> {pageData.goal}</p>
                    <p><strong>CTA:</strong> {pageData.cta}</p>
                    <p><strong>Benefits:</strong> {pageData.benefits.filter(b => b.trim()).length} listed</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-green-50 border-green-200">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    Live URL
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="p-4 bg-white rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Your page is live at:</p>
                    <a 
                      href={liveUrl || '#'} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-blue-600 font-medium hover:underline flex items-center gap-2"
                    >
                      {liveUrl || 'https://ai-upgrade-demo.example.com/published'}
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                  <Button variant="outline" className="w-full">
                    Copy Link
                  </Button>
                </CardContent>
              </Card>

              {userRole === 'consultant' && (
                <Button onClick={handleMarkComplete} className="w-full" size="lg">
                  Mark Module Complete
                </Button>
              )}

              {userRole === 'client' && (
                <div className="text-center p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <p className="text-sm">Waiting for consultant to mark this module as complete</p>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

