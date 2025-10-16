import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { ArrowLeft, Search, Upload, FileAudio, FileVideo, FileText, Link as LinkIcon, Download } from 'lucide-react'

export default function Materials({ appState, updateAppState }) {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const [activeSection, setActiveSection] = useState('all')

  const sections = [
    { id: 'all', label: 'All Materials' },
    { id: 'recordings', label: 'Recordings' },
    { id: 'guides', label: 'Slides & Guides' },
    { id: 'examples', label: 'Examples' },
    { id: 'uploads', label: 'Client Uploads' }
  ]

  // Sample materials
  const sampleMaterials = [
    {
      id: 1,
      title: 'Module 1: AI Assistant Guide',
      description: 'Complete guide for building your personalized AI assistant',
      type: 'pdf',
      section: 'guides',
      moduleTag: 'Module 1',
      size: '2.3 MB'
    },
    {
      id: 2,
      title: 'Session Recording - Week 1',
      description: 'Live session recording from first week',
      type: 'audio',
      section: 'recordings',
      moduleTag: 'General',
      size: '45 MB'
    },
    {
      id: 3,
      title: 'Example Prompts Collection',
      description: '50+ tested prompts for various use cases',
      type: 'pdf',
      section: 'examples',
      moduleTag: 'Module 1',
      size: '1.2 MB'
    },
    {
      id: 4,
      title: 'Meeting Transcription Demo',
      description: 'Sample meeting with full transcription',
      type: 'video',
      section: 'examples',
      moduleTag: 'Module 2',
      size: '120 MB'
    },
    {
      id: 5,
      title: 'Webpage Template Library',
      description: 'Pre-built templates for quick deployment',
      type: 'link',
      section: 'guides',
      moduleTag: 'Module 3',
      url: 'https://templates.example.com'
    },
    {
      id: 6,
      title: 'Chatbot Training Best Practices',
      description: 'How to prepare content for optimal chatbot performance',
      type: 'pdf',
      section: 'guides',
      moduleTag: 'Module 4',
      size: '890 KB'
    }
  ]

  const allMaterials = [...sampleMaterials, ...appState.materials]

  const filteredMaterials = allMaterials.filter(material => {
    const matchesSearch = material.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         material.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesSection = activeSection === 'all' || material.section === activeSection
    return matchesSearch && matchesSection
  })

  const getIcon = (type) => {
    switch (type) {
      case 'audio':
        return <FileAudio className="w-6 h-6 text-purple-600" />
      case 'video':
        return <FileVideo className="w-6 h-6 text-red-600" />
      case 'link':
        return <LinkIcon className="w-6 h-6 text-blue-600" />
      default:
        return <FileText className="w-6 h-6 text-green-600" />
    }
  }

  const handleUpload = () => {
    // Simulate file upload
    const newMaterial = {
      id: Date.now(),
      title: 'New Upload',
      description: 'Recently uploaded material',
      type: 'pdf',
      section: 'uploads',
      moduleTag: 'General',
      size: '1.5 MB'
    }
    updateAppState({
      materials: [...appState.materials, newMaterial]
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate('/home')}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold">Materials Vault</h1>
              <p className="text-muted-foreground">All your program resources in one place</p>
            </div>
          </div>
          <Button onClick={handleUpload}>
            <Upload className="w-4 h-4 mr-2" />
            Upload Material
          </Button>
        </div>

        {/* Search & Filter */}
        <Card>
          <CardContent className="pt-6 space-y-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Show me where is... (search by title or description)"
                className="pl-10"
              />
            </div>

            {/* Section Tabs */}
            <div className="flex gap-2 overflow-x-auto pb-2">
              {sections.map((section) => (
                <Button
                  key={section.id}
                  variant={activeSection === section.id ? 'default' : 'outline'}
                  onClick={() => setActiveSection(section.id)}
                  size="sm"
                >
                  {section.label}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Materials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredMaterials.length > 0 ? (
            filteredMaterials.map((material) => (
              <Card key={material.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-gray-100 rounded-lg">
                      {getIcon(material.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <CardTitle className="text-base truncate">{material.title}</CardTitle>
                      <CardDescription className="text-sm line-clamp-2">
                        {material.description}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                      {material.moduleTag}
                    </span>
                    <span className="text-muted-foreground text-xs">
                      {material.type.toUpperCase()}
                      {material.size && ` • ${material.size}`}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      View
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <FileText className="w-16 h-16 mx-auto mb-4 text-gray-400" />
              <h3 className="text-xl font-semibold mb-2">No materials found</h3>
              <p className="text-muted-foreground">
                {searchQuery ? 'Try a different search term' : 'Upload your first material to get started'}
              </p>
            </div>
          )}
        </div>

        {/* Quick Access Info */}
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="pt-6">
            <h3 className="font-semibold mb-2">💡 Quick Access Tip</h3>
            <p className="text-sm text-muted-foreground">
              Use the "Show me where is..." search to quickly find materials during live sessions. 
              You can search by title, description, or module tag.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

