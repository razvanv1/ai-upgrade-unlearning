import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowLeft, Shield, Trash2, FileText, Mail } from 'lucide-react'

export default function Help() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate('/home')}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold">Help & Terms</h1>
            <p className="text-muted-foreground">Privacy, data rights, and program information</p>
          </div>
        </div>

        {/* Privacy & Confidentiality */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-blue-600" />
              Confidentiality
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm">
              Materials and recordings remain private, used only for delivering the program. 
              We take your privacy seriously and implement industry-standard security measures 
              to protect your data.
            </p>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-semibold text-sm mb-2">What we collect:</h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>• Basic contact information (name, email)</li>
                <li>• Program intake responses</li>
                <li>• Session recordings (with your consent)</li>
                <li>• Materials you upload</li>
                <li>• Feedback and testimonials</li>
              </ul>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-semibold text-sm mb-2">How we use it:</h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>• Deliver personalized program content</li>
                <li>• Track your progress and achievements</li>
                <li>• Generate reports and deliverables</li>
                <li>• Improve program quality</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Right to Erasure */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trash2 className="w-5 h-5 text-red-600" />
              Right to Erasure
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm">
              You can request export and deletion of your data at any time. We will provide 
              a complete copy of your data in a portable format and permanently delete all 
              records from our systems within 30 days.
            </p>
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">To request data export or deletion:</h4>
              <ol className="text-sm space-y-1 text-muted-foreground list-decimal list-inside">
                <li>Send an email to privacy@ai-upgrade.example.com</li>
                <li>Include your registered email address</li>
                <li>Specify whether you want export, deletion, or both</li>
                <li>We'll process your request within 7 business days</li>
              </ol>
            </div>
            <Button variant="outline" className="w-full">
              <Mail className="w-4 h-4 mr-2" />
              Request Data Export/Deletion
            </Button>
          </CardContent>
        </Card>

        {/* Transcripts & Recordings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-green-600" />
              Transcripts and Recordings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm">
              Transcripts and recordings are made only with your explicit consent. You have 
              full control over what is recorded and can request deletion of any recording 
              at any time.
            </p>
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h4 className="font-semibold text-sm mb-2">Your recording rights:</h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>• You must consent before any session is recorded</li>
                <li>• You can stop recording at any time during a session</li>
                <li>• You can review recordings before they're processed</li>
                <li>• You can request deletion of specific recordings</li>
                <li>• Transcripts are generated only from consented recordings</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Program Information */}
        <Card>
          <CardHeader>
            <CardTitle>Program Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div>
                <h4 className="font-semibold text-sm mb-1">Program Duration</h4>
                <p className="text-sm text-muted-foreground">
                  The AI Upgrade program typically runs for 4-6 weeks, with weekly 90-minute 
                  live sessions and short tasks between sessions.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-sm mb-1">Session Format</h4>
                <p className="text-sm text-muted-foreground">
                  All sessions are conducted live via video call. Sessions are interactive 
                  and hands-on, focusing on practical implementation.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-sm mb-1">Between Sessions</h4>
                <p className="text-sm text-muted-foreground">
                  You'll have a maximum of 3 short tasks between sessions, designed to take 
                  no more than 30 minutes total.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-sm mb-1">Deliverables</h4>
                <p className="text-sm text-muted-foreground">
                  Each module produces a concrete deliverable: AI assistant configuration, 
                  meeting report, published webpage, or custom chatbot.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact & Support */}
        <Card>
          <CardHeader>
            <CardTitle>Contact & Support</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm">
              Need help or have questions? We're here to support you throughout your journey.
            </p>
            <div className="grid md:grid-cols-2 gap-3">
              <Button variant="outline" className="h-auto py-4">
                <div className="text-center">
                  <Mail className="w-6 h-6 mx-auto mb-2" />
                  <div className="font-semibold text-sm">Email Support</div>
                  <div className="text-xs text-muted-foreground">support@ai-upgrade.example.com</div>
                </div>
              </Button>
              <Button variant="outline" className="h-auto py-4">
                <div className="text-center">
                  <FileText className="w-6 h-6 mx-auto mb-2" />
                  <div className="font-semibold text-sm">Documentation</div>
                  <div className="text-xs text-muted-foreground">View guides and FAQs</div>
                </div>
              </Button>
            </div>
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
          <Button variant="outline" onClick={() => navigate('/essential-tools')}>
            Essential AI Tools
          </Button>
        </div>
      </div>
    </div>
  )
}

