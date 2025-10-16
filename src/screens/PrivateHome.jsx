import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Calendar, PlayCircle, Upload, MessageSquare, LogOut, Sparkles, TrendingUp, FileText, HelpCircle, Wrench } from 'lucide-react'

export default function PrivateHome({ appState, updateAppState, onLogout, userRole }) {
  const navigate = useNavigate()

  const quickActions = [
    { title: "Appointments", description: "View and reschedule", icon: Calendar, color: "from-blue-600 to-blue-700", action: () => navigate('/scheduling') },
    { title: "Continue Current Module", description: `Module ${appState.currentModule || 1}`, icon: PlayCircle, color: "from-primary to-accent", action: () => navigate(`/module/${appState.currentModule || 1}`) },
    { title: "Upload Material", description: "Audio/Video/PDF", icon: Upload, color: "from-green-600 to-green-700", action: () => navigate('/materials') },
    { title: "Record Feedback", description: "Share your thoughts", icon: MessageSquare, color: "from-purple-600 to-purple-700", action: () => navigate('/feedback/general') }
  ]

  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-border bg-white sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center shadow-soft">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gradient">AI Upgrade</h1>
              <p className="text-xs text-muted-foreground">The Unlearning School</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={() => navigate('/help')}>
              <HelpCircle className="w-4 h-4 mr-2" />
              Help
            </Button>
            <Button variant="ghost" size="sm" onClick={onLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="mb-12 text-center animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Welcome to <span className="text-gradient">AI Upgrade</span></h2>
          <p className="text-xl text-muted-foreground mb-6">Next Step</p>
          <Card className="bg-blue-50 border-blue-200 max-w-3xl mx-auto">
            <CardContent className="pt-6">
              <p className="text-sm text-foreground leading-relaxed">
                The program is delivered LIVE. Between sessions, you have short tasks and examples.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {quickActions.map((action, index) => (
            <Card key={index} className="hover-lift cursor-pointer border-2 animate-fade-in-up" onClick={action.action}>
              <CardHeader>
                <div className={`w-14 h-14 bg-gradient-to-br ${action.color} rounded-2xl flex items-center justify-center mb-4 shadow-soft`}>
                  <action.icon className="w-7 h-7 text-white" />
                </div>
                <CardTitle className="text-lg">{action.title}</CardTitle>
                <CardDescription>{action.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Card className="hover-lift cursor-pointer border-2" onClick={() => navigate('/dashboard')}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-2xl mb-2">Progress Dashboard</CardTitle>
                  <CardDescription>Track your transformation journey</CardDescription>
                </div>
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-primary" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Modules Completed</span>
                  <span className="font-semibold">{appState.modules.filter(m => m.status === 'completed').length}/4</span>
                </div>
                <div className="w-full bg-secondary/10 rounded-full h-2">
                  <div className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full" style={{ width: `${(appState.modules.filter(m => m.status === 'completed').length / 4) * 100}%` }}></div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover-lift cursor-pointer border-2" onClick={() => navigate('/materials')}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-2xl mb-2">Materials Vault</CardTitle>
                  <CardDescription>All your resources in one place</CardDescription>
                </div>
                <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center">
                  <FileText className="w-6 h-6 text-secondary" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Recordings, guides, examples, and your uploads</p>
            </CardContent>
          </Card>

          <Card className="hover-lift cursor-pointer border-2" onClick={() => navigate('/essential-tools')}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-2xl mb-2">Essential AI Tools</CardTitle>
                  <CardDescription>Recommended tools for your workflow</CardDescription>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                  <Wrench className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">ChatGPT, Claude, Gemini, and more</p>
            </CardContent>
          </Card>

          {!appState.onboardingComplete && (
            <Card className="hover-lift cursor-pointer border-2 border-primary/30 bg-primary/5" onClick={() => navigate('/onboarding')}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-2xl mb-2">Start Onboarding</CardTitle>
                    <CardDescription>Begin your AI transformation</CardDescription>
                  </div>
                  <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center pulse-orange">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Button className="w-full btn-3d bg-primary hover:bg-primary-dark">Get Started</Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
