import { ArrowLeft, Copy, CheckCircle, FileText, Zap } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { useState } from 'react';

export function LukuDocs() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopyCode = (code: string, type: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(type);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const codeExamples = {
    verification: `curl -X POST "https://api.nmbbank.com/v1/payments/luku/verify" \\
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{
    "requestDetails": {
      "sourceId": "eteller",
      "billerCode": "LUKU",
      "billerOperationCode": "INQ"
    },
    "requestBody": {
      "gepgBillQryReq": {
        "billReqId": "eTeller12345",
        "meterNum": "24730238417"
      }
    }
  }'`,

    purchase: `curl -X POST "https://api.nmbbank.com/v1/payments/luku/purchase" \\
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{
    "requestDetails": {
      "sourceId": "eTeller",
      "billerCode": "LUKU",
      "billerOperationCode": "PAY",
      "callbackURL": "http://luku.com/cb"
    },
    "requestBody": {
      "pymTrxDetails": {
        "requestId": "eTeller99117089127",
        "meterNum": "24730238417",
        "billAmount": "1000",
        "currency": "TZS",
        "debitAccount": "20102503452",
        "dptCellNum": "255763328665",
        "dptName": "KASORE GABRIEL NYABUTA",
        "dptEmailAddr": "e.kweka@gmail.com"
      }
    }
  }'`,
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <Button variant="ghost" className="mb-4" onClick={() => window.history.back()}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to API Catalogue
          </Button>
          
          <div className="flex items-center gap-4 mb-6">
            <div className="p-2 bg-secondary/10 rounded-lg">
              <Zap className="h-6 w-6 text-secondary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Luku Token Purchase API</h1>
              <div className="flex items-center gap-2 mt-2">
                <Badge variant="outline">Stable</Badge>
                <Badge className="bg-orange-100 text-orange-800">Payments</Badge>
              </div>
            </div>
          </div>
          
          <p className="text-lg text-muted-foreground">
            This API facilitates the purchase of Luku tokens for prepaid electricity meters with meter number verification and token purchase functionality.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-8">
            {/* Overview */}
            <Card>
              <CardHeader>
                <CardTitle>Overview</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">Use Cases</h4>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• Meter Number Detail Inquiry</li>
                    <li>• Token Purchase</li>
                    <li>• Callback Notifications</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Key Features</h4>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• Prepaid electricity meter support</li>
                    <li>• Token generation</li>
                    <li>• Real-time processing</li>
                    <li>• Customer verification</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Code Examples */}
            <Card>
              <CardHeader>
                <CardTitle>Code Examples</CardTitle>
                <CardDescription>
                  Example requests for the Luku Token Purchase API
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="verification" className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="verification">Verification</TabsTrigger>
                    <TabsTrigger value="purchase">Purchase</TabsTrigger>
                  </TabsList>
                  
                  {Object.entries(codeExamples).map(([type, code]) => (
                    <TabsContent key={type} value={type}>
                      <div className="relative">
                        <pre className="bg-muted p-4 rounded-md overflow-x-auto">
                          <code className="text-sm">{code}</code>
                        </pre>
                        <Button
                          size="sm"
                          variant="outline"
                          className="absolute top-2 right-2"
                          onClick={() => handleCopyCode(code, type)}
                        >
                          {copiedCode === type ? (
                            <CheckCircle className="h-4 w-4" />
                          ) : (
                            <Copy className="h-4 w-4" />
                          )}
                        </Button>
                      </div>
                    </TabsContent>
                  ))}
                </Tabs>
              </CardContent>
            </Card>

            {/* Response Examples */}
            <Card>
              <CardHeader>
                <CardTitle>Response Examples</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Purchase Response</h4>
                    <pre className="bg-muted p-4 rounded-md overflow-x-auto">
                      <code className="text-sm">{`{
  "statusCode": 600,
  "message": "Accepted",
  "body": {
    "remark": "Request received for processing"
  }
}`}</code>
                    </pre>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Quick Info</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <p className="text-sm">
                    <strong>Base URL:</strong> <code>https://api.nmbbank.com</code>
                  </p>
                  <p className="text-sm">
                    <strong>Authentication:</strong> <code>Bearer Token</code>
                  </p>
                  <p className="text-sm">
                    <strong>Content Type:</strong> <code>application/json</code>
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Support</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Need help with this API? Contact our support team.
                </p>
                <div className="space-y-2">
                  <Button size="sm" className="w-full">
                    <FileText className="h-4 w-4 mr-2" />
                    Contact Support
                  </Button>
                  <Button size="sm" variant="outline" className="w-full">
                    View More Examples
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}