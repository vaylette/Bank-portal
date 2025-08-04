import { ArrowLeft, Copy, CheckCircle, FileText, Building2 } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { useState } from 'react';

export function TransferOtherDocs() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopyCode = (code: string, type: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(type);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const endpoints = [
    {
      method: 'POST',
      path: '/api/v1/transfer/other-banks',
      title: 'Transfer to Other Banks',
      description: 'Execute transfers to accounts at other financial institutions',
      parameters: [
        { name: 'sourceAccount', type: 'string', required: true, description: 'Source account number' },
        { name: 'destinationBank', type: 'string', required: true, description: 'Destination bank code' },
        { name: 'destinationAccount', type: 'string', required: true, description: 'Destination account number' },
        { name: 'recipientName', type: 'string', required: true, description: 'Recipient name' },
        { name: 'amount', type: 'number', required: true, description: 'Transfer amount' },
        { name: 'currency', type: 'string', required: true, description: 'Currency code (e.g., TZS)' },
        { name: 'paymentReason', type: 'string', required: true, description: 'Reason for payment' },
        { name: 'reference', type: 'string', required: false, description: 'Transaction reference' },
        { name: 'callbackURL', type: 'string', required: false, description: 'Callback URL for notifications' },
      ],
    },
  ];

  const codeExamples = {
    curl: `curl -X POST "https://api.nmbbank.com/v1/transfer/other-banks" \\
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{
    "sourceAccount": "24110000296",
    "destinationBank": "CRBKTZ22",
    "destinationAccount": "0150123456789",
    "recipientName": "John Doe",
    "amount": 100000,
    "currency": "TZS",
    "paymentReason": "Business payment",
    "reference": "INV-2024-001",
    "callbackURL": "https://yourapp.com/callback"
  }'`,

    javascript: `const response = await fetch('https://api.nmbbank.com/v1/transfer/other-banks', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer YOUR_ACCESS_TOKEN',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    sourceAccount: '24110000296',
    destinationBank: 'CRBKTZ22',
    destinationAccount: '0150123456789',
    recipientName: 'John Doe',
    amount: 100000,
    currency: 'TZS',
    paymentReason: 'Business payment',
    reference: 'INV-2024-001',
    callbackURL: 'https://yourapp.com/callback'
  })
});

const result = await response.json();
console.log(result);`,

    python: `import requests
import json

headers = {
    'Authorization': 'Bearer YOUR_ACCESS_TOKEN',
    'Content-Type': 'application/json'
}

data = {
    "sourceAccount": "24110000296",
    "destinationBank": "CRBKTZ22",
    "destinationAccount": "0150123456789",
    "recipientName": "John Doe",
    "amount": 100000,
    "currency": "TZS",
    "paymentReason": "Business payment",
    "reference": "INV-2024-001",
    "callbackURL": "https://yourapp.com/callback"
}

response = requests.post(
    'https://api.nmbbank.com/v1/transfer/other-banks',
    headers=headers,
    json=data
)

result = response.json()
print(result)`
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
            <div className="p-2 bg-primary/10 rounded-lg">
              <Building2 className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Transfer to Other Banks API</h1>
              <div className="flex items-center gap-2 mt-2">
                <Badge variant="outline">Stable</Badge>
                <Badge className="bg-green-100 text-green-800">Money Transfer</Badge>
              </div>
            </div>
          </div>
          
          <p className="text-lg text-muted-foreground">
            This API supports transfers to domestic banks outside of NMB, enabling seamless interbank transfers within Tanzania.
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
                  <h4 className="font-semibold mb-2">Supported Banks</h4>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• CRDB Bank</li>
                    <li>• Stanbic Bank</li>
                    <li>• Exim Bank</li>
                    <li>• BOT (Bank of Tanzania)</li>
                    <li>• And other licensed banks in Tanzania</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Key Features</h4>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• Interbank transfers</li>
                    <li>• SWIFT/Local routing</li>
                    <li>• Real-time processing</li>
                    <li>• Callback notifications</li>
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
                  Example requests for the Transfer to Other Banks API
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="curl" className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="curl">cURL</TabsTrigger>
                    <TabsTrigger value="javascript">JavaScript</TabsTrigger>
                    <TabsTrigger value="python">Python</TabsTrigger>
                  </TabsList>
                  
                  {Object.entries(codeExamples).map(([lang, code]) => (
                    <TabsContent key={lang} value={lang}>
                      <div className="relative">
                        <pre className="bg-muted p-4 rounded-md overflow-x-auto">
                          <code className="text-sm">{code}</code>
                        </pre>
                        <Button
                          size="sm"
                          variant="outline"
                          className="absolute top-2 right-2"
                          onClick={() => handleCopyCode(code, lang)}
                        >
                          {copiedCode === lang ? (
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
                    <h4 className="font-semibold mb-2">Success Response</h4>
                    <pre className="bg-muted p-4 rounded-md overflow-x-auto">
                      <code className="text-sm">{`{
  "status": "success",
  "transactionId": "TXN987654321",
  "reference": "INV-2024-001",
  "amount": 100000,
  "currency": "TZS",
  "destinationBank": "CRBKTZ22",
  "destinationAccount": "0150123456789",
  "recipientName": "John Doe",
  "timestamp": "2024-01-15T10:30:00Z",
  "estimatedCompletion": "2024-01-15T12:00:00Z"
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