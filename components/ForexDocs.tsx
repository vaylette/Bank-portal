import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Separator } from './ui/separator';
import { 
  TrendingUp, 
  Shield, 
  Clock, 
  AlertCircle, 
  CheckCircle, 
  Copy, 
  Code, 
  Key,
  ArrowRight,
  Zap,
  Globe,
  DollarSign
} from 'lucide-react';

export function ForexDocs() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const endpoints = [
    {
      method: 'POST',
      path: '/obp/v5.1.0/banks/{BANK_ID}/fx',
      title: 'Create FX Rate',
      description: 'Creates or updates a foreign exchange rate on the bank for sandbox testing',
      parameters: [
        { name: 'BANK_ID', type: 'string', required: true, description: 'Valid bank identifier (e.g., gh.29.uk)' },
        { name: 'from_currency_code', type: 'string', required: true, description: 'ISO 3-letter source currency code' },
        { name: 'to_currency_code', type: 'string', required: true, description: 'ISO 3-letter target currency code' },
        { name: 'conversion_value', type: 'decimal', required: true, description: 'Exchange rate: 1 from_currency = conversion_value to_currency' },
        { name: 'inverse_conversion_value', type: 'decimal', required: false, description: 'Inverse rate (recommended): 1 / conversion_value' },
      ],
    },
    {
      method: 'GET',
      path: '/obp/v5.1.0/banks/{BANK_ID}/fx/{FROM_CURRENCY}/{TO_CURRENCY}',
      title: 'Get Current FX Rate',
      description: 'Retrieve the current active exchange rate between two currencies',
      parameters: [
        { name: 'BANK_ID', type: 'string', required: true, description: 'Valid bank identifier' },
        { name: 'FROM_CURRENCY', type: 'string', required: true, description: 'Source currency code' },
        { name: 'TO_CURRENCY', type: 'string', required: true, description: 'Target currency code' },
      ],
    },
    {
      method: 'GET',
      path: '/obp/v5.1.0/banks/{BANK_ID}/currencies',
      title: 'Get Currencies at Bank',
      description: 'List all supported currencies for the specified bank',
      parameters: [
        { name: 'BANK_ID', type: 'string', required: true, description: 'Valid bank identifier' },
      ],
    },
  ];

  const errorCodes = [
    { code: 'OBP-20001', status: 'User not logged in', description: 'Authentication required - user must be logged in' },
    { code: 'OBP-30001', status: 'Bank not found', description: 'Invalid BANK_ID parameter provided' },
    { code: 'OBP-20006', status: 'Missing required roles', description: 'User lacks necessary permissions for FX operations' },
    { code: 'OBP-50000', status: 'Unknown error', description: 'General server error - contact support if persistent' },
    { code: '400', status: 'Bad Request', description: 'Invalid currency codes or malformed request body' },
    { code: '401', status: 'Unauthorized', description: 'Invalid or missing authentication credentials' },
  ];

  const codeExamples = {
    create_fx: {
      curl: `curl -X POST "https://obp-apiexplorer-sandbox.nmbbank.co.tz/obp/v5.1.0/banks/gh.29.uk/fx" \\
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{
    "from_currency_code": "EUR",
    "to_currency_code": "USD",
    "conversion_value": 1.136305,
    "inverse_conversion_value": 0.8800454103431737
  }'`,
      
      javascript: `const fxRate = await fetch('https://obp-apiexplorer-sandbox.nmbbank.co.tz/obp/v5.1.0/banks/gh.29.uk/fx', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer YOUR_ACCESS_TOKEN',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    from_currency_code: 'EUR',
    to_currency_code: 'USD',
    conversion_value: 1.136305,
    inverse_conversion_value: 0.8800454103431737
  })
});

const result = await fxRate.json();
console.log(result);`,

      python: `import requests

headers = {
    'Authorization': 'Bearer YOUR_ACCESS_TOKEN',
    'Content-Type': 'application/json'
}

data = {
    'from_currency_code': 'EUR',
    'to_currency_code': 'USD',
    'conversion_value': 1.136305,
    'inverse_conversion_value': 0.8800454103431737
}

response = requests.post(
    'https://obp-apiexplorer-sandbox.nmbbank.co.tz/obp/v5.1.0/banks/gh.29.uk/fx',
    headers=headers,
    json=data
)

result = response.json()
print(result)`,
    },
    
    get_fx: {
      curl: `curl -X GET "https://obp-apiexplorer-sandbox.nmbbank.co.tz/obp/v5.1.0/banks/gh.29.uk/fx/EUR/USD" \\
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"`,
      
      javascript: `const fxRate = await fetch('https://obp-apiexplorer-sandbox.nmbbank.co.tz/obp/v5.1.0/banks/gh.29.uk/fx/EUR/USD', {
  method: 'GET',
  headers: {
    'Authorization': 'Bearer YOUR_ACCESS_TOKEN'
  }
});

const result = await fxRate.json();
console.log(result);`,

      python: `import requests

headers = {
    'Authorization': 'Bearer YOUR_ACCESS_TOKEN'
}

response = requests.get(
    'https://obp-apiexplorer-sandbox.nmbbank.co.tz/obp/v5.1.0/banks/gh.29.uk/fx/EUR/USD',
    headers=headers
)

result = response.json()
print(result)`,
    },
  };

  const responseSchema = `{
  "bank_id": "gh.29.uk",
  "from_currency_code": "EUR",
  "to_currency_code": "USD",
  "conversion_value": 1.136305,
  "inverse_conversion_value": 0.8800454103431737,
  "effective_date": "1100-01-01T00:00:00Z"
}`;

  return (
    <div className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-primary/10 rounded-lg">
              <TrendingUp className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Forex API - createFx Operation</h1>
              <div className="flex items-center gap-2 mt-2">
                <Badge className="bg-primary text-primary-foreground">OBPv5.1.0</Badge>
                <Badge variant="outline">Stable</Badge>
                <Badge className="bg-secondary text-secondary-foreground">Sandbox</Badge>
              </div>
            </div>
          </div>
          <p className="text-lg text-muted-foreground max-w-3xl">
            Create or update foreign exchange rates in the NMB Bank Open Bank Project sandbox environment. 
            Perfect for seeding FX data and testing multi-currency transactions during development.
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <Shield className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Authentication</p>
                  <p className="font-semibold">User + App Auth</p>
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
                  <p className="font-semibold">2,000/min</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Effective</p>
                  <p className="font-semibold">Immediate</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <Globe className="h-5 w-5 text-secondary" />
                <div>
                  <p className="text-sm text-muted-foreground">Environment</p>
                  <p className="font-semibold">Sandbox Only</p>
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
                  Authentication & Roles
                </CardTitle>
                <CardDescription>
                  The createFx operation requires both user authentication and application authentication.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-muted p-4 rounded-md">
                  <code className="text-sm">Authorization: Bearer YOUR_ACCESS_TOKEN</code>
                </div>
                <div className="space-y-2">
                  <p className="text-sm">
                    <strong>Base URL:</strong> <code>https://obp-apiexplorer-sandbox.nmbbank.co.tz</code>
                  </p>
                  <p className="text-sm">
                    <strong>Required:</strong> User must be logged in AND application must be authenticated
                  </p>
                  <p className="text-sm">
                    <strong>Roles:</strong> Appropriate FX-admin roles may be required
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Endpoints */}
            <Card>
              <CardHeader>
                <CardTitle>API Endpoints</CardTitle>
                <CardDescription>
                  Complete reference for Forex API endpoints in the OBP v5.1.0 specification.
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
                  Interactive examples for creating and retrieving FX rates in the sandbox.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="create_fx" className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="create_fx">Create FX Rate</TabsTrigger>
                    <TabsTrigger value="get_fx">Get FX Rate</TabsTrigger>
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
                  Standard response format for successful FX rate creation operations.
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
                
                <div className="mt-4 space-y-2 text-sm">
                  <p><strong>Note:</strong> The <code>effective_date</code> field shows when the FX rate becomes active.</p>
                  <p><strong>Sandbox behavior:</strong> Rates become immediately effective (shown as "1100-01-01T00:00:00Z").</p>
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
                  Common OBP error codes and their meanings for FX operations.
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

            {/* Use Cases */}
            <Card>
              <CardHeader>
                <CardTitle>Typical Use Cases & Workflow</CardTitle>
                <CardDescription>
                  Common scenarios for using the createFx operation in your applications.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="border-l-4 border-primary pl-4">
                    <h4 className="font-medium mb-2">🏗️ Seed Sandbox FX Data</h4>
                    <p className="text-sm text-muted-foreground">
                      Define or update conversion rates manually when testing multi-currency applications in the sandbox environment.
                    </p>
                  </div>
                  
                  <div className="border-l-4 border-secondary pl-4">
                    <h4 className="font-medium mb-2">💰 Simulate Multi-Currency Transactions</h4>
                    <p className="text-sm text-muted-foreground">
                      Configure specific FX rates before triggering payments or transaction simulations to test currency conversion logic.
                    </p>
                  </div>
                  
                  <div className="border-l-4 border-primary pl-4">
                    <h4 className="font-medium mb-2">🔄 Integration Testing</h4>
                    <p className="text-sm text-muted-foreground">
                      Use in combination with getCurrentFxRate and getCurrenciesAtBank APIs to create comprehensive FX testing workflows.
                    </p>
                  </div>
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
                  Open API Explorer
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <ArrowRight className="h-4 w-4 mr-2" />
                  View All APIs
                </Button>
              </CardContent>
            </Card>

            {/* Exchange Rate Example */}
            <Card>
              <CardHeader>
                <CardTitle>Exchange Rate Logic</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="bg-muted/50 p-3 rounded-md">
                  <div className="flex items-center gap-2 mb-2">
                    <DollarSign className="h-4 w-4 text-primary" />
                    <span className="font-medium text-sm">Example</span>
                  </div>
                  <div className="space-y-1 text-sm">
                    <p><strong>1 EUR</strong> = <strong>1.136305 USD</strong></p>
                    <p><strong>1 USD</strong> = <strong>0.8800 EUR</strong></p>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">
                  The inverse_conversion_value should equal 1 ÷ conversion_value for accurate bi-directional conversion.
                </p>
              </CardContent>
            </Card>

            {/* Supported Features */}
            <Card>
              <CardHeader>
                <CardTitle>API Features</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Real-time Rate Updates</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Bi-directional Conversion</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Multiple Currency Pairs</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Sandbox Environment</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Immediate Effectiveness</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Related Operations */}
            <Card>
              <CardHeader>
                <CardTitle>Related Operations</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>getCurrentFxRate</span>
                    <Badge variant="outline" className="text-xs">GET</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>getCurrenciesAtBank</span>
                    <Badge variant="outline" className="text-xs">GET</Badge>
                  </div>
                </div>
                <Separator />
                <p className="text-xs text-muted-foreground">
                  Use these operations together to create comprehensive FX management workflows.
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
                  🌐 API Explorer
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  📚 OBP Documentation
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}