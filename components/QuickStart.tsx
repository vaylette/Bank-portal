import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  Shield, 
  CheckCircle
} from 'lucide-react';

export function QuickStart() {
  const steps = [
    {
      number: 1,
      title: 'Get Your API Key',
      description: 'Sign up for a developer account and generate your API key from the dashboard.',
      action: 'Get API Key',
    },
    {
      number: 2,
      title: 'Choose Your Environment',
      description: 'Start with our sandbox environment to test your integration safely.',
      action: 'Access Sandbox',
    },
    {
      number: 3,
      title: 'Make Your First Call',
      description: 'Use our interactive documentation to test API endpoints.',
      action: 'Try API',
    },
    {
      number: 4,
      title: 'Go Live',
      description: 'Once tested, switch to production with your live API credentials.',
      action: 'Go Live',
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Quick Start Guide</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get up and running with NMB Bank's APIs in minutes. Follow these simple steps to integrate banking functionality into your application.
          </p>
        </div>

        {/* Getting Started Steps */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-16">
          {steps.map((step) => (
            <Card key={step.number} className="text-center">
              <CardHeader>
                <div className={`mx-auto w-12 h-12 rounded-full flex items-center justify-center mb-4 ${
                  step.number % 2 === 0 ? 'bg-secondary text-secondary-foreground' : 'bg-primary text-primary-foreground'
                }`}>
                  <span className="font-semibold">{step.number}</span>
                </div>
                <CardTitle className="text-lg">{step.title}</CardTitle>
                <CardDescription>{step.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full">
                  {step.action}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Authentication - Now takes full width */}
        <div className="max-w-4xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                Authentication
              </CardTitle>
              <CardDescription>
                Our APIs use OAuth 2.0 and API Key authentication for secure access.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">Base URLs</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-3 bg-muted rounded-md">
                    <div>
                      <Badge className="bg-secondary text-secondary-foreground">Sandbox</Badge>
                      <code className="ml-2 text-sm">https://sandbox-api.nmbbank.com</code>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-muted rounded-md">
                    <div>
                      <Badge className="bg-primary text-primary-foreground">Production</Badge>
                      <code className="ml-2 text-sm">https://api.nmbbank.com</code>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-2">Authentication Methods</h4>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>OAuth 2.0 (Recommended)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>API Key Authentication</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}