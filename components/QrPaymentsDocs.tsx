import { ArrowLeft, Copy, CheckCircle, FileText, QrCode } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { useState } from 'react';

export function QrPaymentsDocs() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopyCode = (code: string, type: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(type);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const endpoints = [
    {
      method: 'POST',
      path: '/api/v1/payments/qr/verify',
      title: 'Merchant Name Verification',
      description: 'Verify merchant details before processing QR payment',
      parameters: [
        { name: 'sourceId', type: 'string', required: true, description: 'Source identifier' },
        { name: 'identifier', type: 'string', required: true, description: 'Merchant identifier' },
        { name: 'transactionReference', type: 'string', required: true, description: 'Transaction reference' },
        { name: 'fspDestination', type: 'string', required: true, description: 'FSP destination code' },
        { name: 'identifierType', type: 'string', required: true, description: 'Identifier type (BANK/MSISDN)' },
      ],
    },
    {
      method: 'POST',
      path: '/api/v1/payments/qr/submit',
      title: 'QR Payment Submission',
      description: 'Process QR payment through Tanzania Instant Payment System (TIPS)',
      parameters: [
        { name: 'transactionReference', type: 'string', required: true, description: 'Unique transaction reference' },
        { name: 'payeeAddress', type: 'string', required: true, description: 'Payee address' },
        { name: 'sourceId', type: 'string', required: true, description: 'Source identifier' },
        { name: 'sortCode', type: 'string', required: true, description: 'Bank sort code' },
        { name: 'cbsReference', type: 'string', required: true, description: 'CBS reference' },
        { name: 'payer', type: 'object', required: true, description: 'Payer details object' },
        { name: 'payee', type: 'object', required: true, description: 'Payee details object' },
        { name: 'amount', type: 'object', required: true, description: 'Amount and currency object' },
        { name: 'endUserFee', type: 'object', required: false, description: 'End user fee object' },
        { name: 'transactionType', type: 'object', required: true, description: 'Transaction type details' },
        { name: 'description', type: 'string', required: false, description: 'Transaction description' },
      ],
    },
  ];

  const codeExamples = {
    verification: `curl -X POST "https://api.nmbbank.com/v1/payments/qr/verify" \\
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{
    "requestBody": {
      "sourceId": "NMBMobileTest",
      "identifier": "001000347312",
      "transactionReference": "GWX10937635634",
      "fspDestination": "031",
      "identifierType": "BANK"
    }
  }'`,

    payment: `curl -X POST "https://api.nmbbank.com/v1/payments/qr/submit" \\
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{
    "requestBody": {
      "transactionReference": "0167k04ehseG63",
      "payeeAddress": "Dar es Salaam",
      "sourceId": "Pamoja",
      "sortCode": "CORUTZTZXXX",
      "cbsReference": "101FTIP101015050505",
      "payer": {
        "identifierType": "BANK",
        "identifier": "40410007770",
        "fspId": "016",
        "fullName": "Ally Mtoni",
        "accountCategory": "PERSON",
        "accountType": "BANK",
        "identity": {
          "type": "NIN",
          "value": "19331007175010005135"
        }
      },
      "payee": {
        "identifierType": "MSISDN",
        "identifier": "255621804189",
        "fspId": "004",
        "fullName": "Alex Junior",
        "accountCategory": "PERSON",
        "accountType": "WALLET",
        "identity": {
          "type": "NIN",
          "value": "19431007175010005136"
        }
      },
      "amount": {
        "amount": 100,
        "currency": "TZS"
      },
      "endUserFee": {
        "amount": 5,
        "currency": "TZS"
      },
      "transactionType": {
        "scenario": "TRANSFER",
        "initiator": "CUSTOMER",
        "initiatorType": "SENDER"
      },
      "description": "NMB Payment"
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
              <QrCode className="h-6 w-6 text-secondary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">QR Payments API</h1>
              <div className="flex items-center gap-2 mt-2">
                <Badge variant="outline">Stable</Badge>
                <Badge className="bg-orange-100 text-orange-800">Payments</Badge>
              </div>
            </div>
          </div>
          
          <p className="text-lg text-muted-foreground">
            This API enables payments through the Tanzania Instant Payment System (TIPS) with QR code functionality for merchant verification and payment processing.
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
                    <li>• Merchant Name Verification</li>
                    <li>• Payment Submission</li>
                    <li>• Callback Notifications</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Key Features</h4>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• TIPS integration</li>
                    <li>• QR code support</li>
                    <li>• Real-time processing</li>
                    <li>• Merchant verification</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Endpoints */}
            <Card>
              <CardHeader>
                <CardTitle>API Endpoints</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {endpoints.map((endpoint, index) => (
                    <div key={index} className="border rounded-lg p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                          {endpoint.method}
                        </Badge>
                        <code className="text-sm font-mono bg-muted px-2 py-1 rounded">
                          {endpoint.path}
                        </code>
                      </div>
                      
                      <h4 className="font-semibold mb-2">{endpoint.title}</h4>
                      <p className="text-muted-foreground mb-4">{endpoint.description}</p>
                      
                      <div>
                        <h5 className="font-medium mb-3">Parameters</h5>
                        <div className="space-y-2">
                          {endpoint.parameters.map((param, paramIndex) => (
                            <div key={paramIndex} className="flex justify-between items-start py-2 border-b border-muted">
                              <div className="flex-1">
                                <div className="flex items-center gap-2">
                                  <code className="text-sm font-mono">{param.name}</code>
                                  <Badge variant="outline" className="text-xs">
                                    {param.type}
                                  </Badge>
                                  {param.required && (
                                    <Badge variant="destructive" className="text-xs">
                                      Required
                                    </Badge>
                                  )}
                                </div>
                                <p className="text-sm text-muted-foreground mt-1">
                                  {param.description}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Code Examples */}
            <Card>
              <CardHeader>
                <CardTitle>Code Examples</CardTitle>
                <CardDescription>
                  Example requests for the QR Payments API
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="verification" className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="verification">Verification</TabsTrigger>
                    <TabsTrigger value="payment">Payment</TabsTrigger>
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
                    <h4 className="font-semibold mb-2">Verification Response</h4>
                    <pre className="bg-muted p-4 rounded-md overflow-x-auto">
                      <code className="text-sm">{`{
  "statusCode": 600,
  "message": "Success",
  "body": {
    "identifierType": "BANK",
    "identifier": "001000347312",
    "fspId": "031",
    "fullName": "DENNIS RENATUS KOMBA",
    "accountCategory": "PERSON",
    "accountType": "BANK",
    "identity": {
      "type": "NIN",
      "value": ""
    }
  }
}`}</code>
                    </pre>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Payment Response</h4>
                    <pre className="bg-muted p-4 rounded-md overflow-x-auto">
                      <code className="text-sm">{`{
  "statusCode": 600,
  "message": "Success",
  "body": {
    "cbsReference": "101OTFT210240139"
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