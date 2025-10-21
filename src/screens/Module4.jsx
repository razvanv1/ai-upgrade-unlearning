import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, Sparkles, CheckCircle, Play, MessageSquare, Upload, Copy, Check } from 'lucide-react'

export default function Module4({ appState, updateAppState }) {
  const navigate = useNavigate()
  const [chatbotData, setChatbotData] = useState({
    name: '',
    purpose: '',
    knowledgeBase: '',
    tone: 'professional',
    language: 'English'
  })
  const [chatbotConfig, setChatbotConfig] = useState(null)
  const [copied, setCopied] = useState(false)

  const handleGenerateChatbot = () => {
    if (!chatbotData.name || !chatbotData.purpose) {
      alert('Please fill in chatbot name and purpose')
      return
    }

    // Generate chatbot configuration
    const config = {
      name: chatbotData.name,
      purpose: chatbotData.purpose,
      systemPrompt: `You are ${chatbotData.name}, a helpful AI assistant. Your purpose is: ${chatbotData.purpose}

Tone: ${chatbotData.tone}
Language: ${chatbotData.language}

Knowledge Base:
${chatbotData.knowledgeBase || 'General knowledge'}

Instructions:
1. Be helpful and respectful
2. Stay focused on your purpose
3. Provide clear and concise answers
4. Ask clarifying questions when needed
5. Admit when you don't know something`,
      deploymentOptions: [
        {
          platform: 'OpenAI GPT Custom',
          steps: [
            '1. Go to https://platform.openai.com/account/api-keys',
            '2. Create a new API key',
            '3. Use the system prompt above in your API calls',
            '4. Set temperature to 0.7 for balanced responses'
          ]
        },
        {
          platform: 'Claude API',
          steps: [
            '1. Visit https://console.anthropic.com/',
            '2. Create an API key',
            '3. Use the system prompt in your requests',
            '4. Claude handles context automatically'
          ]
        },
        {
          platform: 'Telegram Bot',
          steps: [
            '1. Message @BotFather on Telegram',
            '2. Create a new bot',
            '3. Get your API token',
            '4. Connect to your chatbot service'
          ]
        },
        {
          platform: 'Website Integration',
          steps: [
            '1. Use Chatbase, Tidio, or similar services',
            '2. Upload your knowledge base',
            '3. Customize the chatbot appearance',
            '4. Get the embed code for your website'
          ]
        }
      ]
    }

    setChatbotConfig(config)
  }

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(chatbotConfig.systemPrompt)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen bg-white p-4">
      <div className="container mx-auto max-w-5xl">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gradient">Module 4: Custom Chatbot</h1>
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
                Create a custom chatbot trained on your knowledge base. We'll generate the configuration and deployment instructions for multiple platforms.
              </p>
            </CardContent>
          </Card>

          {/* Input */}
          <Card className="border-2">
            <CardHeader>
              <CardTitle>Input - Chatbot Configuration</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">Chatbot Name *</label>
                <Input
                  required
                  placeholder="e.g., CustomerSupport Bot"
                  value={chatbotData.name}
                  onChange={(e) => setChatbotData({...chatbotData, name: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Purpose/Goal *</label>
                <Input
                  required
                  placeholder="e.g., Answer customer questions about our products"
                  value={chatbotData.purpose}
                  onChange={(e) => setChatbotData({...chatbotData, purpose: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Knowledge Base (paste your content)</label>
                <Textarea
                  placeholder="Paste FAQs, product information, documentation, or any content the chatbot should know..."
                  value={chatbotData.knowledgeBase}
                  onChange={(e) => setChatbotData({...chatbotData, knowledgeBase: e.target.value})}
                  rows={6}
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Tone</label>
                  <select
                    value={chatbotData.tone}
                    onChange={(e) => setChatbotData({...chatbotData, tone: e.target.value})}
                    className="w-full px-3 py-2 border-2 border-border rounded-lg"
                  >
                    <option value="professional">Professional</option>
                    <option value="friendly">Friendly</option>
                    <option value="casual">Casual</option>
                    <option value="technical">Technical</option>
                    <option value="supportive">Supportive</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Language</label>
                  <select
                    value={chatbotData.language}
                    onChange={(e) => setChatbotData({...chatbotData, language: e.target.value})}
                    className="w-full px-3 py-2 border-2 border-border rounded-lg"
                  >
                    <option value="English">English</option>
                    <option value="Spanish">Spanish</option>
                    <option value="French">French</option>
                    <option value="German">German</option>
                    <option value="Romanian">Romanian</option>
                    <option value="Multilingual">Multilingual</option>
                  </select>
                </div>
              </div>

              <Button onClick={handleGenerateChatbot} className="btn-3d bg-secondary w-full">
                <Play className="w-4 h-4 mr-2" />
                Generate Chatbot Configuration
              </Button>
            </CardContent>
          </Card>

          {/* Generated Configuration */}
          {chatbotConfig && (
            <>
              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-secondary" />
                    System Prompt
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto font-mono text-sm max-h-64 overflow-y-auto">
                    <pre>{chatbotConfig.systemPrompt}</pre>
                  </div>
                  <Button
                    onClick={handleCopyPrompt}
                    className={`btn-3d w-full ${copied ? 'bg-green-600' : 'bg-primary'}`}
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 mr-2" />
                        Copied to Clipboard!
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 mr-2" />
                        Copy System Prompt
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Upload className="w-5 h-5 text-green-600" />
                    Deployment Options
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {chatbotConfig.deploymentOptions.map((option, idx) => (
                      <div key={idx} className="border-2 border-border rounded-lg p-4">
                        <h3 className="font-bold text-lg mb-3">{option.platform}</h3>
                        <ol className="space-y-2">
                          {option.steps.map((step, stepIdx) => (
                            <li key={stepIdx} className="flex items-start gap-3">
                              <span className="bg-primary text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0">
                                {stepIdx + 1}
                              </span>
                              <span className="text-muted-foreground">{step}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-blue-200 bg-blue-50">
                <CardHeader>
                  <CardTitle className="text-blue-900">💡 Pro Tips</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm text-blue-900">
                  <p>• Start with a small knowledge base and expand as you test</p>
                  <p>• Monitor conversations to improve your system prompt</p>
                  <p>• Set up feedback mechanisms to learn from users</p>
                  <p>• Test your chatbot with real questions before deployment</p>
                  <p>• Consider rate limiting and usage monitoring for production</p>
                </CardContent>
              </Card>
            </>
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
                  <span>Customized system prompt ready to use</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 mt-1" />
                  <span>Step-by-step deployment guides for 4+ platforms</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 mt-1" />
                  <span>Ready to deploy on OpenAI, Claude, Telegram, or your website</span>
                </li>
              </ul>
              <p className="text-sm text-muted-foreground mt-4">
                Success Criteria: Chatbot deployed and responding to test questions in under 15 minutes
              </p>
            </CardContent>
          </Card>

          <Button onClick={() => navigate('/feedback/4')} className="w-full btn-3d bg-primary h-14">
            Complete Module & Leave Feedback
          </Button>
        </div>
      </div>
    </div>
  )
}

