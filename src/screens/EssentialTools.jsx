import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowLeft, ExternalLink, MessageSquare, Sparkles, Bot, BookOpen, Zap, Search, Presentation, Code, FileText } from 'lucide-react'

export default function EssentialTools() {
  const navigate = useNavigate()

  const tools = [
    {
      name: 'ChatGPT',
      description: 'Conversational assistant for writing, coding, analysis, and creative tasks. Supports text and image inputs.',
      icon: MessageSquare,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      url: 'https://chat.openai.com'
    },
    {
      name: 'Google Gemini',
      description: 'Multimodal AI that can understand and generate text, images, audio, and video. Integrated with Google services.',
      icon: Sparkles,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      url: 'https://gemini.google.com'
    },
    {
      name: 'Claude AI',
      description: 'Advanced assistant with strong reasoning capabilities. Excellent for complex analysis, coding, and long-form content.',
      icon: Bot,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
      url: 'https://claude.ai'
    },
    {
      name: 'NotebookLM',
      description: 'Research assistant that helps you understand and synthesize information from your documents and sources.',
      icon: BookOpen,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
      url: 'https://notebooklm.google.com'
    },
    {
      name: 'AI Studio',
      description: 'Interface for experimenting with Google\'s AI models. Build and test prompts, tune parameters, and explore capabilities.',
      icon: Zap,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100',
      url: 'https://aistudio.google.com'
    },
    {
      name: 'Perplexity',
      description: 'AI-assisted search engine that provides cited answers to your questions with sources and follow-up suggestions.',
      icon: Search,
      color: 'text-teal-600',
      bgColor: 'bg-teal-100',
      url: 'https://perplexity.ai'
    },
    {
      name: 'Gamma',
      description: 'AI-assisted presentation creator. Generate professional slide decks from prompts or outlines in minutes.',
      icon: Presentation,
      color: 'text-pink-600',
      bgColor: 'bg-pink-100',
      url: 'https://gamma.app'
    },
    {
      name: 'Lovable',
      description: 'Rapid application generation platform. Build functional web apps from natural language descriptions.',
      icon: Code,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-100',
      url: 'https://lovable.dev'
    },
    {
      name: 'Manus AI',
      description: 'Assisted writing and research platform. Create documents, analyze data, and automate workflows with AI.',
      icon: FileText,
      color: 'text-red-600',
      bgColor: 'bg-red-100',
      url: 'https://manus.im'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate('/home')}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold">Essential AI Tools</h1>
            <p className="text-muted-foreground">Recommended tools to enhance your AI workflow</p>
          </div>
        </div>

        {/* Info Card */}
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="pt-6">
            <p className="text-sm">
              These are the core AI tools recommended for the AI Upgrade program. Each tool has 
              unique strengths and use cases. Experiment with multiple tools to find what works 
              best for your specific needs.
            </p>
          </CardContent>
        </Card>

        {/* Tools Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool) => {
            const Icon = tool.icon
            return (
              <Card key={tool.name} className="hover:shadow-lg transition-all hover:-translate-y-1">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className={`p-3 rounded-xl ${tool.bgColor}`}>
                      <Icon className={`w-6 h-6 ${tool.color}`} />
                    </div>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => window.open(tool.url, '_blank')}
                    >
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                  </div>
                  <CardTitle className="text-lg mt-3">{tool.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm leading-relaxed">
                    {tool.description}
                  </CardDescription>
                  <Button 
                    variant="outline" 
                    className="w-full mt-4"
                    onClick={() => window.open(tool.url, '_blank')}
                  >
                    Visit {tool.name}
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Usage Tips */}
        <Card>
          <CardHeader>
            <CardTitle>💡 Usage Tips</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-semibold text-sm mb-2">For Writing & Content</h4>
                <p className="text-sm text-muted-foreground">
                  Try ChatGPT, Claude AI, or Manus AI for drafting, editing, and refining written content.
                </p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-semibold text-sm mb-2">For Research</h4>
                <p className="text-sm text-muted-foreground">
                  Use Perplexity for quick searches with citations, or NotebookLM for deep document analysis.
                </p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-semibold text-sm mb-2">For Presentations</h4>
                <p className="text-sm text-muted-foreground">
                  Gamma can generate complete slide decks from outlines or prompts in minutes.
                </p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-semibold text-sm mb-2">For Development</h4>
                <p className="text-sm text-muted-foreground">
                  Lovable and Claude AI excel at generating code and building functional applications.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Best Practices */}
        <Card>
          <CardHeader>
            <CardTitle>Best Practices</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold">1.</span>
                <span><strong>Start with clear prompts:</strong> The more specific your request, the better the output.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold">2.</span>
                <span><strong>Iterate and refine:</strong> Don't expect perfection on the first try. Ask for revisions.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold">3.</span>
                <span><strong>Compare tools:</strong> Different tools excel at different tasks. Try multiple options.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold">4.</span>
                <span><strong>Save successful prompts:</strong> Build a library of prompts that work well for your use cases.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold">5.</span>
                <span><strong>Verify outputs:</strong> Always review and fact-check AI-generated content before using it.</span>
              </li>
            </ul>
          </CardContent>
        </Card>

        {/* Quick Links */}
        <div className="flex flex-wrap gap-3 justify-center">
          <Button variant="outline" onClick={() => navigate('/home')}>
            Back to Home
          </Button>
          <Button variant="outline" onClick={() => navigate('/dashboard')}>
            View Dashboard
          </Button>
          <Button variant="outline" onClick={() => navigate('/materials')}>
            Materials Vault
          </Button>
        </div>
      </div>
    </div>
  )
}

