import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Calendar, BookOpen, Upload, Mic, LogOut, Menu, Sparkles, Info } from 'lucide-react'

export default function PrivateHome({ appState, updateAppState, onLogout, userRole }) {
  const navigate = useNavigate()

  const handleStartOnboarding = () => {
    navigate('/onboarding')
  }

  const getCurrentModuleNumber = () => {
    const inProgressModule = appState.modules.find(m => m.status === 'in_progress')
    if (inProgressModule) return inProgressModule.id
    
    const firstNotStarted = appState.modules.find(m => m.status === 'not_started')
    if (firstNotStarted) return firstNotStarted.id
    
    return 1
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-10 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold">AI Upgrade</h1>
              <p className="text-xs text-muted-foreground">{userRole === 'consultant' ? 'Consultant' : 'Client'} Portal</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={() => navigate('/help')}>
              <Info className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" onClick={onLogout}>
              <LogOut className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        {/* Welcome Section */}
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-bold">Welcome to AI Upgrade</h2>
          <p className="text-xl text-muted-foreground">Next Step</p>
        </div>

        {/* Info Banner */}
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="pt-6">
            <p className="text-sm text-blue-900">
              The program is delivered LIVE. Between sessions, you have short tasks and examples.
            </p>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        {!appState.onboardingComplete ? (
          <Card className="border-2 border-blue-500 shadow-lg">
            <CardHeader>
              <CardTitle>Get Started</CardTitle>
              <CardDescription>Begin your AI transformation journey</CardDescription>
            </CardHeader>
            <CardContent>
              <Button 
                onClick={handleStartOnboarding}
                className="w-full h-12 text-base font-semibold"
                size="lg"
              >
                Start Onboarding
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Appointments Card */}
            <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => navigate('/scheduling')}>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">Appointments</CardTitle>
                    <CardDescription>View/Reschedule</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {appState.appointments.length > 0 ? (
                  <p className="text-sm text-muted-foreground">
                    Next: {new Date(appState.appointments[0].date).toLocaleDateString()}
                  </p>
                ) : (
                  <p className="text-sm text-muted-foreground">No appointments scheduled</p>
                )}
              </CardContent>
            </Card>

            {/* Continue Module Card */}
            <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => navigate(`/module/${getCurrentModuleNumber()}`)}>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                    <BookOpen className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">Continue Module</CardTitle>
                    <CardDescription>Resume learning</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Module {getCurrentModuleNumber()} of 4
                </p>
              </CardContent>
            </Card>

            {/* Upload Material Card */}
            <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => navigate('/materials')}>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                    <Upload className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">Upload Material</CardTitle>
                    <CardDescription>Audio/Video/PDF</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {appState.materials.length} materials uploaded
                </p>
              </CardContent>
            </Card>

            {/* Record Feedback Card */}
            <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => navigate('/feedback/general')}>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                    <Mic className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">Record Feedback</CardTitle>
                    <CardDescription>Share your thoughts</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Audio recording (max 60s)
                </p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Quick Links */}
        <div className="flex flex-wrap gap-3 justify-center">
          <Button variant="outline" onClick={() => navigate('/dashboard')}>
            Progress Dashboard
          </Button>
          <Button variant="outline" onClick={() => navigate('/materials')}>
            Materials Vault
          </Button>
          <Button variant="outline" onClick={() => navigate('/essential-tools')}>
            Essential AI Tools
          </Button>
        </div>
      </main>
    </div>
  )
}

