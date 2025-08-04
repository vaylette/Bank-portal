import { ArrowLeft, Copy, CheckCircle, FileText, ArrowRightLeft } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { useState } from 'react';

export function TransferNmbDocs() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopyCode = (code: string, type: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(type);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const endpoints = [
    {
      method: 'POST',
      path: '/api/v1/transfer/nmb-accounts',
      title: 'Transfer to NMB Accounts',
      description: 'Transfer funds between NMB Bank accounts instantly and securely',
      parameters: [
        { name: 'clientID', type: 'string', required: true, description: 'Client identifier' },
        { name: 'requestID', type: 'string', required: true, description: 'Unique request identifier' },
        { name: 'recipientType', type: 'string', required: true, description: 'Type of recipient (e.g., BANK)' },
        { name: 'recipientBIC', type: 'string', required: true, description: 'Bank Identifier Code' },
        { name: 'recipientInstitutionName', type: 'string', required: true, description: 'Name of recipient institution' },
        { name: 'recipientAccountNumber', type: 'string', required: true, description: 'Recipient account number' },
        { name: 'recivierName', type: 'string', required: true, description: 'Recipient name' },
        { name: 'paymentReason', type: 'string', required: true, description: 'Reason for payment' },
        { name: 'amount', type: 'string', required: true, description: 'Transfer amount' },
        { name: 'currency', type: 'string', required: true, description: 'Currency code (e.g., TZS)' },
        { name: 'dateTime', type: 'string', required: true, description: 'Transaction date and time' },
        { name: 'senderNationality', type: 'string', required: true, description: 'Sender nationality' },
        { name: 'senderFullname', type: 'string', required: true, description: 'Sender full name' },
        { name: 'senderPhysicalAddress', type: 'string', required: true, description: 'Sender physical address' },
        { name: 'senderDob', type: 'string', required: true, description: 'Sender date of birth' },
        { name: 'CALLBACK_URL', type: 'string', required: true, description: 'Callback URL for notifications' },
      ],
    },
  ];

  const codeExamples = {
    curl: `curl -X POST "https://api.nmbbank.com/v1/transfer/nmb-accounts" \\
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{
    "request": {
      "clientID": "thunes",
      "requestID": "THU3000700300",
      "recipientType": "BANK",
      "recipientBIC": "003",
      "recipientInstitutionName": "NMB Bank Plc",
      "recipientAccountNumber": "24110000296",
      "recivierName": "Mwinyi Kazimoto",
      "paymentReason": "Family",
      "amount": "25000",
      "currency": "TZS",
      "dateTime": "2022-04-05 18:43:04",
      "senderNationality": "TZ",
      "senderFullname": "Mtemi Mtemi",
      "senderPhysicalAddress": "VIVA TOWERS",
      "senderDob": "2022-04-05",
      "CALLBACK_URL": "https://nala-terrapay-thunes/mtoinbound"
    }
  }'`,

    javascript: `const response = await fetch('https://api.nmbbank.com/v1/transfer/nmb-accounts', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer YOUR_ACCESS_TOKEN',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    request: {
      clientID: 'thunes',
      requestID: 'THU3000700300',
      recipientType: 'BANK',
      recipientBIC: '003',
      recipientInstitutionName: 'NMB Bank Plc',
      recipientAccountNumber: '24110000296',
      recivierName: 'Mwinyi Kazimoto',
      paymentReason: 'Family',
      amount: '25000',
      currency: 'TZS',
      dateTime: '2022-04-05 18:43:04',
      senderNationality: 'TZ',
      senderFullname: 'Mtemi Mtemi',
      senderPhysicalAddress: 'VIVA TOWERS',
      senderDob: '2022-04-05',
      CALLBACK_URL: 'https://nala-terrapay-thunes/mtoinbound'
    }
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
    "request": {
        "clientID": "thunes",
        "requestID": "THU3000700300",
        "recipientType": "BANK",
        "recipientBIC": "003",
        "recipientInstitutionName": "NMB Bank Plc",
        "recipientAccountNumber": "24110000296",
        "recivierName": "Mwinyi Kazimoto",
        "paymentReason": "Family",
        "amount": "25000",
        "currency": "TZS",
        "dateTime": "2022-04-05 18:43:04",
        "senderNationality": "TZ",
        "senderFullname": "Mtemi Mtemi",
        "senderPhysicalAddress": "VIVA TOWERS",
        "senderDob": "2022-04-05",
        "CALLBACK_URL": "https://nala-terrapay-thunes/mtoinbound"
    }
}

response = requests.post(
    'https://api.nmbbank.com/v1/transfer/nmb-accounts',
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
              <ArrowRightLeft className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Transfer to NMB Accounts API</h1>
              <div className="flex items-center gap-2 mt-2">
                <Badge variant="outline">Stable</Badge>
                <Badge className="bg-green-100 text-green-800">Money Transfer</Badge>
              </div>
            </div>
          </div>
          
          <p className="text-lg text-muted-foreground">
            This API enables transfers to NMB Bank accounts with support for beneficiary account lookup, transfer processing, and callback notifications.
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
                    <li>• Beneficiary Account Lookup</li>
                    <li>• Transfer Processing</li>
                    <li>• Callback Notifications</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Key Features</h4>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• Instant transfers between NMB accounts</li>
                    <li>• Real-time transaction processing</li>
                    <li>• Secure authentication and authorization</li>
                    <li>• Callback URL support for notifications</li>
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
                  Example requests for the Transfer to NMB Accounts API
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
  "request": {
    "requestID": "123456",
    "responsecode": "00",
    "responsedescription": "SUCCESS",
    "extraInfo": "EXTRA INFO",
    "bankRef": "123456"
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