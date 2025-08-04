import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Separator } from './ui/separator';
import { 
  CreditCard, 
  Shield, 
  Clock, 
  AlertCircle, 
  CheckCircle, 
  Copy, 
  Code, 
  Key,
  ArrowRight,
  Zap,
  Globe
} from 'lucide-react';

export function PaymentProcessingDocs() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const endpoints = [
    {
      method: 'POST',
      path: '/obp/v5.1.0/banks/{BANK_ID}/accounts/{ACCOUNT_ID}/transactions',
      title: 'Create Internal Transaction',
      description: 'Process internal transfers between NMB Bank accounts',
      parameters: [
        { name: 'BANK_ID', type: 'string', required: true, description: 'Bank identifier' },
        { name: 'ACCOUNT_ID', type: 'string', required: true, description: 'Source account identifier' },
        { name: 'to_account', type: 'string', required: true, description: 'Destination account number' },
        { name: 'amount', type: 'number', required: true, description: 'Transaction amount in account currency' },
        { name: 'currency', type: 'string', required: true, description: 'Three-letter currency code (e.g., TZS, USD)' },
        { name: 'reference', type: 'string', required: false, description: 'Transaction reference/description' },
        { name: 'metadata', type: 'object', required: false, description: 'Additional transaction metadata' },
      ],
    },
    {
      method: 'GET',
      path: '/obp/v5.1.0/banks/{BANK_ID}/transactions/{TRANSACTION_ID}',
      title: 'Get Transaction Status',
      description: 'Retrieve the status and details of a specific transaction',
      parameters: [
        { name: 'BANK_ID', type: 'string', required: true, description: 'Bank identifier' },
        { name: 'TRANSACTION_ID', type: 'string', required: true, description: 'Unique transaction identifier' },
      ],
    },
    {
      method: 'POST',
      path: '/obp/v5.1.0/banks/{BANK_ID}/transactions/{TRANSACTION_ID}/cancel',
      title: 'Cancel Transaction',
      description: 'Cancel a pending internal transaction',
      parameters: [
        { name: 'BANK_ID', type: 'string', required: true, description: 'Bank identifier' },
        { name: 'TRANSACTION_ID', type: 'string', required: true, description: 'Unique transaction identifier' },
        { name: 'reason', type: 'string', required: false, description: 'Cancellation reason' },
      ],
    },
  ];

  const errorCodes = [
    { code: '400', status: 'Bad Request', description: 'Invalid request parameters or account details' },
    { code: '401', status: 'Unauthorized', description: 'Invalid or missing API credentials' },
    { code: '402', status: 'Payment Required', description: 'Insufficient funds in source account' },
    { code: '403', status: 'Forbidden', description: 'Account access restricted or frozen' },
    { code: '404', status: 'Not Found', description: 'Account or transaction not found' },
    { code: '409', status: 'Conflict', description: 'Transaction already processed' },
    { code: '429', status: 'Too Many Requests', description: 'Rate limit exceeded' },
    { code: '500', status: 'Internal Server Error', description: 'Server error occurred' },
  ];

  const codeExamples = {
    create_transaction: {
      curl: `curl -X POST "https://obp-apiexplorer-sandbox.nmbbank.co.tz/obp/v5.1.0/banks/gh.29.uk/accounts/1234567890/transactions" \\
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{
    "to_account": "0987654321",
    "amount": 100000,
    "currency": "TZS",
    "reference": "Monthly transfer to savings",
    "metadata": {
      "category": "personal",
      "scheduled": false
    }
  }'`,
      
      javascript: `const transaction = await fetch('https://obp-apiexplorer-sandbox.nmbbank.co.tz/obp/v5.1.0/banks/gh.29.uk/accounts/1234567890/transactions', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer YOUR_ACCESS_TOKEN',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    to_account: '0987654321',
    amount: 100000,
    currency: 'TZS',
    reference: 'Monthly transfer to savings',
    metadata: {
      category: 'personal',
      scheduled: false
    }
  })
});

const result = await transaction.json();
console.log(result);`,

      python: `import requests

headers = {
    'Authorization': 'Bearer YOUR_ACCESS_TOKEN',
    'Content-Type': 'application/json'
}

data = {
    'to_account': '0987654321',
    'amount': 100000,
    'currency': 'TZS',
    'reference': 'Monthly transfer to savings',
    'metadata': {
        'category': 'personal',
        'scheduled': False
    }
}

response = requests.post(
    'https://obp-apiexplorer-sandbox.nmbbank.co.tz/obp/v5.1.0/banks/gh.29.uk/accounts/1234567890/transactions',
    headers=headers,
    json=data
)

result = response.json()
print(result)`,
    },
    
    get_transaction: {
      curl: `curl -X GET "https://obp-apiexplorer-sandbox.nmbbank.co.tz/obp/v5.1.0/banks/gh.29.uk/transactions/txn_1234567890" \\
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"`,
      
      javascript: `const transaction = await fetch('https://obp-apiexplorer-sandbox.nmbbank.co.tz/obp/v5.1.0/banks/gh.29.uk/transactions/txn_1234567890', {
  method: 'GET',
  headers: {
    'Authorization': 'Bearer YOUR_ACCESS_TOKEN'
  }
});

const result = await transaction.json();
console.log(result);`,

      python: `import requests

headers = {
    'Authorization': 'Bearer YOUR_ACCESS_TOKEN'
}

response = requests.get(
    'https://obp-apiexplorer-sandbox.nmbbank.co.tz/obp/v5.1.0/banks/gh.29.uk/transactions/txn_1234567890',
    headers=headers
)

result = response.json()
print(result)`,
    },
  };

  const responseSchema = `{
  "id": "txn_1234567890",
  "object": "internal_transaction",
  "amount": 100000,
  "currency": "tzs",
  "status": "completed",
  "from_account": {
    "account_number": "1234567890",
    "account_name": "John Doe - Current Account"
  },
  "to_account": {
    "account_number": "0987654321",
    "account_name": "John Doe - Savings Account"
  },
  "reference": "Monthly transfer to savings",
  "transaction_fee": 1000,
  "created": 1642694400,
  "completed": 1642694420,
  "metadata": {
    "category": "personal",
    "scheduled": false
  },
  "receipt_reference": "NMB202401TXN1234567890"
}`;

  return (
    <div className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-primary/10 rounded-lg">
              <CreditCard className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">CreateTransaction-Internal API</h1>
              <div className="flex items-center gap-2 mt-2">
                <Badge className="bg-primary text-primary-foreground">OBPv5.1.0</Badge>
                <Badge variant="outline">Stable</Badge>
              </div>
            </div>
          </div>
          <p className="text-lg text-muted-foreground max-w-3xl">
            Process internal bank transfers between NMB Bank accounts with real-time processing and comprehensive 
            transaction tracking. Built for reliable inter-account transfers within the NMB Bank ecosystem.
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <Shield className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Security</p>
                  <p className="font-semibold">Bank-Grade Encryption</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <Zap className="h-5 w-5 text-secondary" />
                <div>
                  <p className="text-sm text-muted-foreground">Rate Limit</p>
                  <p className="font-semibold">200/min</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Processing</p>
                  <p className="font-semibold">Real-time</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <Globe className="h-5 w-5 text-secondary" />
                <div>
                  <p className="text-sm text-muted-foreground">Currencies</p>
                  <p className="font-semibold">TZS, USD, EUR</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Authentication */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Key className="h-5 w-5" />
                  Authentication
                </CardTitle>
                <CardDescription>
                  The CreateTransaction-Internal API uses OAuth 2.0 authentication with bearer tokens.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-muted p-4 rounded-md">
                  <code className="text-sm">Authorization: Bearer YOUR_ACCESS_TOKEN</code>
                </div>
                <div className="space-y-2">
                  <p className="text-sm">
                    <strong>Base URL:</strong> <code>https://obp-apiexplorer-sandbox.nmbbank.co.tz/obp/v5.1.0</code>
                  </p>
                  <p className="text-sm">
                    <strong>API Version:</strong> <code>OBPv5.1.0</code>
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Endpoints */}
            <Card>
              <CardHeader>
                <CardTitle>API Endpoints</CardTitle>
                <CardDescription>
                  Complete reference for Internal Transaction API endpoints.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {endpoints.map((endpoint, index) => (
                    <div key={index}>
                      <div className="flex items-center gap-3 mb-3">
                        <Badge 
                          className={`${
                            endpoint.method === 'POST' ? 'bg-secondary text-secondary-foreground' : 
                            endpoint.method === 'GET' ? 'bg-primary text-primary-foreground' : 
                            'bg-muted text-muted-foreground'
                          }`}
                        >
                          {endpoint.method}
                        </Badge>
                        <code className="text-sm font-mono">{endpoint.path}</code>
                      </div>
                      <h4 className="font-semibold mb-2">{endpoint.title}</h4>
                      <p className="text-sm text-muted-foreground mb-4">{endpoint.description}</p>
                      
                      {endpoint.parameters.length > 0 && (
                        <div className="space-y-2">
                          <h5 className="font-medium text-sm">Parameters:</h5>
                          <div className="space-y-2">
                            {endpoint.parameters.map((param, paramIndex) => (
                              <div key={paramIndex} className="flex items-start gap-3 text-sm">
                                <code className="bg-muted px-2 py-1 rounded text-xs font-mono">
                                  {param.name}
                                </code>
                                <div className="flex-1">
                                  <div className="flex items-center gap-2">
                                    <span className="text-muted-foreground">{param.type}</span>
                                    {param.required && (
                                      <Badge variant="destructive" className="text-xs">Required</Badge>
                                    )}
                                  </div>
                                  <p className="text-muted-foreground mt-1">{param.description}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                      
                      {index < endpoints.length - 1 && <Separator className="mt-6" />}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Code Examples */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Code className="h-5 w-5" />
                  Code Examples
                </CardTitle>
                <CardDescription>
                  Interactive examples for internal transaction processing.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="create_transaction" className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="create_transaction">Create Transaction</TabsTrigger>
                    <TabsTrigger value="get_transaction">Get Transaction</TabsTrigger>
                  </TabsList>
                  
                  {Object.entries(codeExamples).map(([exampleKey, example]) => (
                    <TabsContent key={exampleKey} value={exampleKey}>
                      <Tabs defaultValue="curl" className="w-full">
                        <TabsList className="grid w-full grid-cols-3">
                          <TabsTrigger value="curl">cURL</TabsTrigger>
                          <TabsTrigger value="javascript">JavaScript</TabsTrigger>
                          <TabsTrigger value="python">Python</TabsTrigger>
                        </TabsList>
                        
                        {Object.entries(example).map(([lang, code]) => (
                          <TabsContent key={lang} value={lang}>
                            <div className="relative">
                              <pre className="bg-muted p-4 rounded-md overflow-x-auto text-sm">
                                <code>{code}</code>
                              </pre>
                              <Button
                                size="sm"
                                variant="outline"
                                className="absolute top-2 right-2"
                                onClick={() => handleCopyCode(code, `${exampleKey}_${lang}`)}
                              >
                                {copiedCode === `${exampleKey}_${lang}` ? (
                                  <CheckCircle className="h-4 w-4" />
                                ) : (
                                  <Copy className="h-4 w-4" />
                                )}
                              </Button>
                            </div>
                          </TabsContent>
                        ))}
                      </Tabs>
                    </TabsContent>
                  ))}
                </Tabs>
              </CardContent>
            </Card>

            {/* Response Schema */}
            <Card>
              <CardHeader>
                <CardTitle>Response Schema</CardTitle>
                <CardDescription>
                  Standard response format for successful internal transactions.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="relative">
                  <pre className="bg-muted p-4 rounded-md overflow-x-auto text-sm">
                    <code>{responseSchema}</code>
                  </pre>
                  <Button
                    size="sm"
                    variant="outline"
                    className="absolute top-2 right-2"
                    onClick={() => handleCopyCode(responseSchema, 'response_schema')}
                  >
                    {copiedCode === 'response_schema' ? (
                      <CheckCircle className="h-4 w-4" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Error Handling */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="h-5 w-5" />
                  Error Handling
                </CardTitle>
                <CardDescription>
                  Common error codes and their meanings for transaction processing.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {errorCodes.map((error, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 bg-muted/50 rounded-md">
                      <Badge variant="outline" className="font-mono">
                        {error.code}
                      </Badge>
                      <div>
                        <p className="font-medium text-sm">{error.status}</p>
                        <p className="text-sm text-muted-foreground">{error.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full justify-start">
                  <Key className="h-4 w-4 mr-2" />
                  Get API Key
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Code className="h-4 w-4 mr-2" />
                  Try in Sandbox
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <ArrowRight className="h-4 w-4 mr-2" />
                  View All APIs
                </Button>
              </CardContent>
            </Card>

            {/* Transaction Types */}
            <Card>
              <CardHeader>
                <CardTitle>Supported Features</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Real-time Processing</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Account Validation</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Balance Verification</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Transaction Tracking</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Receipt Generation</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Rate Limits */}
            <Card>
              <CardHeader>
                <CardTitle>Rate Limits</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Standard:</span>
                    <span>200/min</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Burst:</span>
                    <span>500/min</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Daily:</span>
                    <span>50K requests</span>
                  </div>
                </div>
                <Separator />
                <p className="text-xs text-muted-foreground">
                  Rate limits are per API key. Contact support for higher limits.
                </p>
              </CardContent>
            </Card>

            {/* Support */}
            <Card>
              <CardHeader>
                <CardTitle>Need Help?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  📞 Contact Support
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  💬 Join Community
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  📚 View Tutorials
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}