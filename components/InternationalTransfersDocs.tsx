import { ArrowLeft, Copy, CheckCircle, FileText, Globe } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { useState } from 'react';

export function InternationalTransfersDocs() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopyCode = (code: string, type: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(type);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const endpoints = [
    {
      method: 'POST',
      path: '/api/v1/remittance/international',
      title: 'International Transfers',
      description: 'Send and receive international money transfers through correspondent banks',
      parameters: [
        { name: 'service', type: 'string', required: true, description: 'Service type (fund-transfer)' },
        { name: 'type', type: 'string', required: true, description: 'Transfer type (external)' },
        { name: 'ignoreDuplicateCheck', type: 'boolean', required: false, description: 'Ignore duplicate check flag' },
        { name: 'amount', type: 'number', required: true, description: 'Transfer amount' },
        { name: 'beneficiaryName', type: 'string', required: true, description: 'Beneficiary full name' },
        { name: 'beneficiaryAddress1', type: 'string', required: true, description: 'Beneficiary address line 1' },
        { name: 'beneficiaryAddress2', type: 'string', required: false, description: 'Beneficiary address line 2' },
        { name: 'beneficiaryAddress3', type: 'string', required: false, description: 'Beneficiary address line 3' },
        { name: 'creditCurrency', type: 'string', required: true, description: 'Credit currency code' },
        { name: 'debitCurrency', type: 'string', required: true, description: 'Debit currency code' },
        { name: 'destinationAccount', type: 'string', required: true, description: 'Destination account number' },
        { name: 'destinationBranchCode', type: 'string', required: true, description: 'Destination branch code' },
        { name: 'productCode', type: 'string', required: true, description: 'Product code' },
        { name: 'remark', type: 'string', required: false, description: 'Transfer remarks' },
        { name: 'sortCode', type: 'string', required: true, description: 'Bank sort code' },
        { name: 'sourceAccount', type: 'string', required: true, description: 'Source account number' },
        { name: 'sourceBranchCode', type: 'string', required: true, description: 'Source branch code' },
        { name: 'transactionReference', type: 'string', required: true, description: 'Unique transaction reference' },
        { name: 'channelNarrationToCbs', type: 'string', required: false, description: 'Channel narration to CBS' },
      ],
    },
  ];

  const codeExamples = {
    curl: `curl -X POST "https://api.nmbbank.com/v1/remittance/international" \\
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{
    "service": "fund-transfer",
    "type": "external",
    "ignoreDuplicateCheck": true,
    "payload": {
      "amount": 59500000,
      "beneficiaryAddress1": "NMB Head office, Dar es salaam",
      "beneficiaryAddress2": null,
      "beneficiaryAddress3": null,
      "beneficiaryName": "YYYY YYYY YYYY",
      "creditCurrency": "TZS",
      "debitCurrency": "TZS",
      "destinationAccount": "20810005426",
      "destinationBranchCode": "208",
      "productCode": "LBNM",
      "remark": "International transfer",
      "sortCode": "NMIBTZTZXXX",
      "sourceAccount": "22301300005",
      "sourceBranchCode": "223",
      "transactionReference": "INTL2024001",
      "channelNarrationToCbs": "International transfer"
    }
  }'`,

    javascript: `const response = await fetch('https://api.nmbbank.com/v1/remittance/international', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer YOUR_ACCESS_TOKEN',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    service: 'fund-transfer',
    type: 'external',
    ignoreDuplicateCheck: true,
    payload: {
      amount: 59500000,
      beneficiaryAddress1: 'NMB Head office, Dar es salaam',
      beneficiaryAddress2: null,
      beneficiaryAddress3: null,
      beneficiaryName: 'YYYY YYYY YYYY',
      creditCurrency: 'TZS',
      debitCurrency: 'TZS',
      destinationAccount: '20810005426',
      destinationBranchCode: '208',
      productCode: 'LBNM',
      remark: 'International transfer',
      sortCode: 'NMIBTZTZXXX',
      sourceAccount: '22301300005',
      sourceBranchCode: '223',
      transactionReference: 'INTL2024001',
      channelNarrationToCbs: 'International transfer'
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
    "service": "fund-transfer",
    "type": "external",
    "ignoreDuplicateCheck": True,
    "payload": {
        "amount": 59500000,
        "beneficiaryAddress1": "NMB Head office, Dar es salaam",
        "beneficiaryAddress2": None,
        "beneficiaryAddress3": None,
        "beneficiaryName": "YYYY YYYY YYYY",
        "creditCurrency": "TZS",
        "debitCurrency": "TZS",
        "destinationAccount": "20810005426",
        "destinationBranchCode": "208",
        "productCode": "LBNM",
        "remark": "International transfer",
        "sortCode": "NMIBTZTZXXX",
        "sourceAccount": "22301300005",
        "sourceBranchCode": "223",
        "transactionReference": "INTL2024001",
        "channelNarrationToCbs": "International transfer"
    }
}

response = requests.post(
    'https://api.nmbbank.com/v1/remittance/international',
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
            <div className="p-2 bg-blue-100 rounded-lg">
              <Globe className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">International Transfers API</h1>
              <div className="flex items-center gap-2 mt-2">
                <Badge variant="outline">Stable</Badge>
                <Badge className="bg-blue-100 text-blue-800">Remittance</Badge>
              </div>
            </div>
          </div>
          
          <p className="text-lg text-muted-foreground">
            This API facilitates cross-border fund transfers with support for payment requests, callback notifications, and status checking.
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
                    <li>• Payment Request</li>
                    <li>• Callback Notifications</li>
                    <li>• Status Check</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Key Features</h4>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• Cross-border transfers</li>
                    <li>• Multiple currency support</li>
                    <li>• Correspondent bank network</li>
                    <li>• SWIFT messaging</li>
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
                  Example requests for the International Transfers API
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
  "RespStatus": "Success",
  "RespCode": 600,
  "RespHeader": {
    "transactionReference": "INTL2024001",
    "SourceAccount": "22301300005",
    "DestinationAccount": "20810005426"
  },
  "RespBody": {
    "fundTransferReference": "223LBNM251990001"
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
                  Need help with this API? Contact our support team at fintech@nmbbank.co.tz
                </p>
                <div className="space-y-2">
                  <Button size="sm" className="w-full">
                    <FileText className="h-4 w-4 mr-2" />
                    Contact Support
                  </Button>
                  <Button size="sm" variant="outline" className="w-full">
                    <Globe className="h-4 w-4 mr-2" />
                    Visit fintech.nmbbank.co.tz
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