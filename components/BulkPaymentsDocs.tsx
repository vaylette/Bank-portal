import { ArrowLeft, Copy, CheckCircle, FileText, Receipt } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { useState } from 'react';

export function BulkPaymentsDocs() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopyCode = (code: string, type: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(type);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const endpoints = [
    {
      method: 'POST',
      path: '/api/v1/payments/bulk',
      title: 'Bulk Payments',
      description: 'Process multiple payments in a single transaction for efficiency',
      parameters: [
        { name: 'batchId', type: 'string', required: true, description: 'Unique batch identifier' },
        { name: 'consoleReq', type: 'string', required: true, description: 'Console request flag (Y/N)' },
        { name: 'batchDate', type: 'string', required: true, description: 'Batch processing date (YYYYMMDD)' },
        { name: 'institution', type: 'string', required: true, description: 'Institution identifier' },
        { name: 'accountCode', type: 'string', required: true, description: 'Source account code' },
        { name: 'accountDescription', type: 'string', required: true, description: 'Account description' },
        { name: 'totalAmount', type: 'string', required: true, description: 'Total batch amount' },
        { name: 'userid', type: 'string', required: true, description: 'User identifier' },
        { name: 'callbackURL', type: 'string', required: false, description: 'Callback URL for notifications' },
        { name: 'beneficiaries', type: 'array', required: true, description: 'Array of beneficiary objects' },
      ],
    },
  ];

  const codeExamples = {
    curl: `curl -X POST "https://api.nmbbank.com/v1/payments/bulk" \\
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{
    "batchId": "334877144",
    "consoleReq": "Y",
    "batchDate": "20210810",
    "institution": "PSSSF",
    "accountCode": "24710004585",
    "accountDescription": "PVNTBKN 0003082 PSSSF Payment",
    "totalAmount": "50000.00",
    "userid": "user.id",
    "callbackURL": "https://yourapp.com/callback",
    "beneficiaries": {
      "beneficiary": [
        {
          "ROWNUM": "1",
          "NAME": "NOEL EMMANUEL MAHUNDA",
          "CURRENCY": "TZS",
          "amount": "50000.00",
          "ACCOUNT": "41510027904",
          "channelIdentifier": "INTERNAL",
          "destinationCode": "NMB",
          "endToEndId": "2000000841",
          "OWNREFERENCE": "18000",
          "NARRATION": "PV N T B KN 0003082 PSSSF Payment"
        }
      ]
    }
  }'`,

    javascript: `const response = await fetch('https://api.nmbbank.com/v1/payments/bulk', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer YOUR_ACCESS_TOKEN',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    batchId: '334877144',
    consoleReq: 'Y',
    batchDate: '20210810',
    institution: 'PSSSF',
    accountCode: '24710004585',
    accountDescription: 'PVNTBKN 0003082 PSSSF Payment',
    totalAmount: '50000.00',
    userid: 'user.id',
    callbackURL: 'https://yourapp.com/callback',
    beneficiaries: {
      beneficiary: [
        {
          ROWNUM: '1',
          NAME: 'NOEL EMMANUEL MAHUNDA',
          CURRENCY: 'TZS',
          amount: '50000.00',
          ACCOUNT: '41510027904',
          channelIdentifier: 'INTERNAL',
          destinationCode: 'NMB',
          endToEndId: '2000000841',
          OWNREFERENCE: '18000',
          NARRATION: 'PV N T B KN 0003082 PSSSF Payment'
        }
      ]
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
    "batchId": "334877144",
    "consoleReq": "Y",
    "batchDate": "20210810",
    "institution": "PSSSF",
    "accountCode": "24710004585",
    "accountDescription": "PVNTBKN 0003082 PSSSF Payment",
    "totalAmount": "50000.00",
    "userid": "user.id",
    "callbackURL": "https://yourapp.com/callback",
    "beneficiaries": {
        "beneficiary": [
            {
                "ROWNUM": "1",
                "NAME": "NOEL EMMANUEL MAHUNDA",
                "CURRENCY": "TZS",
                "amount": "50000.00",
                "ACCOUNT": "41510027904",
                "channelIdentifier": "INTERNAL",
                "destinationCode": "NMB",
                "endToEndId": "2000000841",
                "OWNREFERENCE": "18000",
                "NARRATION": "PV N T B KN 0003082 PSSSF Payment"
            }
        ]
    }
}

response = requests.post(
    'https://api.nmbbank.com/v1/payments/bulk',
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
            <div className="p-2 bg-secondary/10 rounded-lg">
              <Receipt className="h-6 w-6 text-secondary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Bulk Payments API</h1>
              <div className="flex items-center gap-2 mt-2">
                <Badge variant="outline">Stable</Badge>
                <Badge className="bg-orange-100 text-orange-800">Payments</Badge>
              </div>
            </div>
          </div>
          
          <p className="text-lg text-muted-foreground">
            This API handles bulk payment processing for multiple beneficiaries with batch submission, status checking, and callback notifications.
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
                    <li>• Batch Submission</li>
                    <li>• Status Check</li>
                    <li>• Callback Notifications</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Key Features</h4>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• Multiple beneficiaries in single request</li>
                    <li>• Batch processing efficiency</li>
                    <li>• Real-time status updates</li>
                    <li>• Comprehensive error handling</li>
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
                  Example requests for the Bulk Payments API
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
  "payload": {
    "respStatus": "Success",
    "respCode": "00",
    "respHeader": {
      "FileNumber": "263145370909",
      "BatchId": "005421895",
      "BatchDate": "2021-09-09T10:03:32.907+03:00"
    },
    "respBody": {
      "message": "Batch 005421895 submitted successful"
    }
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