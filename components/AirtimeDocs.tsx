import { ArrowLeft, Copy, CheckCircle, FileText, Smartphone } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { useState } from 'react';

export function AirtimeDocs() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopyCode = (code: string, type: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(type);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const codeExamples = {
    verification: `curl -X POST "https://api.nmbbank.com/v1/payments/airtime/verify" \\
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{
    "requestBody": {
      "sourceId": "Mkononi",
      "transactionReference": "USMKA0764M6J55C9Q0673W",
      "identifierType": "MSISDN",
      "identifier": "255758858489",
      "fspDestination": "503"
    }
  }'`,

    purchase: `curl -X POST "https://api.nmbbank.com/v1/payments/airtime/purchase" \\
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{
    "channelReference": "MK45078200",
    "sourceId": "mkononi",
    "networkProvider": "ZANTEL",
    "requestBody": {
      "subscriberMsisdn": "255778300336",
      "sourceAccount": "123450000123",
      "creditAmount": "1000",
      "debitCurrency": "TZS",
      "accountName": "Chinua Achebe",
      "transactionDescription": "buy airtime",
      "dataFields": [
        {
          "fieldName": "fieldName1",
          "fieldValue": "fieldValue1"
        }
      ]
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
              <Smartphone className="h-6 w-6 text-secondary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Airtime Purchase API</h1>
              <div className="flex items-center gap-2 mt-2">
                <Badge variant="outline">Stable</Badge>
                <Badge className="bg-orange-100 text-orange-800">Payments</Badge>
              </div>
            </div>
          </div>
          
          <p className="text-lg text-muted-foreground">
            This API enables the purchase of airtime for mobile numbers with mobile number verification and airtime purchase functionality.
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
                    <li>• Mobile Number Verification</li>
                    <li>• Airtime Purchase</li>
                    <li>• Data Bundle Purchase</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Supported Networks</h4>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• Vodacom</li>
                    <li>• Airtel</li>
                    <li>• Tigo</li>
                    <li>• Zantel</li>
                    <li>• Halotel</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Code Examples */}
            <Card>
              <CardHeader>
                <CardTitle>Code Examples</CardTitle>
                <CardDescription>
                  Example requests for the Airtime Purchase API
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
  "message": "Success",
  "body": {
    "providerReference": "ZAN1008873700",
    "gwxReference": "GWX800929333218"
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