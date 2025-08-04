import { useState } from "react";
import { Badge } from "./ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Button } from "./ui/button";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "./ui/tabs";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "./ui/collapsible";
import {
  Shield,
  Wallet,
  CreditCard,
  FileText,
  TrendingUp,
  ExternalLink,
  BookOpen,
  Play,
  ChevronDown,
  ChevronUp,
  ArrowRightLeft,
  Smartphone,
  Building2,
  Receipt,
  QrCode,
  CreditCard as PaymentCard,
  Zap,
  Fuel,
  Globe,
  Phone,
} from "lucide-react";

interface ApiCatalogueProps {
  setActiveSection?: (section: string) => void;
}

export function ApiCatalogue({
  setActiveSection,
}: ApiCatalogueProps) {
  const [selectedTab, setSelectedTab] = useState("sandbox");
  const [openGroups, setOpenGroups] = useState<string[]>([
    "money-transfer",
    "payments",
    "remittance",
  ]);

  // Sandbox APIs (existing APIs)
  const sandboxApis = {
    authentication: {
      icon: <Shield className="h-4 w-4" />,
      description:
        "User authentication, consent management, and authorization services",
      apis: [
        {
          name: "Direct Login Token API",
          description:
            "Authenticate users using direct login tokens for secure API access.",
          version: "OBPv5.1.0",
          status: "stable",
          methods: ["POST"],
          hasDetailedDocs: false,
        },
        {
          name: "Create Consent Request API",
          description:
            "Initiate consent requests for account access and transaction permissions.",
          version: "OBPv5.1.0",
          status: "stable",
          methods: ["POST", "GET"],
          hasDetailedDocs: false,
        },
        {
          name: "Create Consent (SMS) API",
          description:
            "Create user consent using SMS verification for enhanced security.",
          version: "OBPv5.1.0",
          status: "stable",
          methods: ["POST"],
          hasDetailedDocs: false,
        },
        {
          name: "Create Consent (IMPLICIT) API",
          description:
            "Create implicit consent for streamlined user authorization flows.",
          version: "OBPv5.1.0",
          status: "stable",
          methods: ["POST"],
          hasDetailedDocs: false,
        },
        {
          name: "Revoke Consent API",
          description:
            "Revoke previously granted user consents and permissions.",
          version: "OBPv5.1.0",
          status: "stable",
          methods: ["DELETE", "POST"],
          hasDetailedDocs: false,
        },
        {
          name: "Get User Auth Context API",
          description:
            "Retrieve current authentication context and user authorization details.",
          version: "OBPv5.1.0",
          status: "stable",
          methods: ["GET"],
          hasDetailedDocs: false,
        },
      ],
    },
    "account-details": {
      icon: <Wallet className="h-4 w-4" />,
      description:
        "Customer and account information retrieval services",
      apis: [
        {
          name: "QueryCustAccIO-SOA API",
          description:
            "Query customer account information using SOAP-based service-oriented architecture.",
          version: "OBPv5.1.0",
          status: "stable",
          methods: ["POST"],
          hasDetailedDocs: false,
        },
        {
          name: "QueryCustomerIO-SOAP API",
          description:
            "Retrieve comprehensive customer information through SOAP interface.",
          version: "OBPv5.1.0",
          status: "stable",
          methods: ["POST"],
          hasDetailedDocs: false,
        },
      ],
    },
    transactions: {
      icon: <CreditCard className="h-4 w-4" />,
      description:
        "Transaction processing for internal and external transfers",
      apis: [
        {
          name: "CreateTransaction-Internal API",
          description:
            "Process internal bank transfers between NMB Bank accounts.",
          version: "OBPv5.1.0",
          status: "stable",
          methods: ["POST"],
          hasDetailedDocs: true,
        },
        {
          name: "CreateTransaction-Outside API",
          description:
            "Execute external transfers to other banks and financial institutions.",
          version: "OBPv5.1.0",
          status: "stable",
          methods: ["POST"],
          hasDetailedDocs: false,
        },
        {
          name: "Create Counterparty API",
          description:
            "Create and manage counterparty information for transaction processing.",
          version: "OBPv5.1.0",
          status: "stable",
          methods: ["POST", "PUT", "GET"],
          hasDetailedDocs: false,
        },
      ],
    },
    statement: {
      icon: <FileText className="h-4 w-4" />,
      description:
        "Account statements and transaction history services",
      apis: [
        {
          name: "Get Transactions for Account API",
          description:
            "Retrieve detailed transaction history and statements for specific accounts.",
          version: "OBPv5.1.0",
          status: "stable",
          methods: ["GET"],
          hasDetailedDocs: false,
        },
      ],
    },
    forex: {
      icon: <TrendingUp className="h-4 w-4" />,
      description:
        "Foreign exchange rates and currency conversion services",
      apis: [
        {
          name: "Get Current FxRate API",
          description:
            "Retrieve real-time foreign exchange rates for all supported currency pairs.",
          version: "OBPv5.1.0",
          status: "stable",
          methods: ["GET"],
          hasDetailedDocs: true,
        },
      ],
    },
  };

  // Additional APIs (new API groups)
  const additionalApiGroups = [
    {
      id: "money-transfer",
      title: "Money Transfer APIs",
      icon: <ArrowRightLeft className="h-5 w-5" />,
      apis: [
        {
          name: "Transfer to NMB Accounts",
          description:
            "Transfer funds between NMB Bank accounts instantly and securely.",
          status: "stable",
          methods: ["POST"],
          hasDetailedDocs: true,
        },
        {
          name: "Transfer to Mobile",
          description:
            "Send money directly to mobile wallets and mobile money platforms.",
          status: "stable",
          methods: ["POST"],
          hasDetailedDocs: true,
        },
        {
          name: "Transfer to Other Banks",
          description:
            "Execute transfers to accounts at other financial institutions.",
          status: "stable",
          methods: ["POST"],
          hasDetailedDocs: true,
        },
      ],
    },
    {
      id: "payments",
      title: "Payments APIs",
      icon: <PaymentCard className="h-5 w-5" />,
      apis: [
        {
          name: "Bulk Payments",
          description:
            "Process multiple payments in a single transaction for efficiency.",
          status: "stable",
          methods: ["POST"],
          hasDetailedDocs: true,
        },
        {
          name: "QR Payments",
          description:
            "Enable QR code-based payments for quick and contactless transactions.",
          status: "stable",
          methods: ["POST", "GET"],
          hasDetailedDocs: true,
        },
        {
          name: "GePG (Government Payments)",
          description:
            "Process payments to government entities through the GePG platform.",
          status: "stable",
          methods: ["POST"],
          hasDetailedDocs: true,
        },
        {
          name: "Airtime Purchase",
          description:
            "Purchase mobile airtime and data bundles for various network operators.",
          status: "stable",
          methods: ["POST"],
          hasDetailedDocs: true,
        },
        {
          name: "Luku Token Purchase",
          description:
            "Purchase electricity tokens for prepaid electricity meters.",
          status: "stable",
          methods: ["POST"],
          hasDetailedDocs: true,
        },
      ],
    },
    {
      id: "remittance",
      title: "Remittance APIs",
      icon: <Globe className="h-5 w-5" />,
      apis: [
        {
          name: "International Transfers",
          description:
            "Send and receive international money transfers through correspondent banks.",
          status: "stable",
          methods: ["POST", "GET"],
          hasDetailedDocs: true,
        },
      ],
    },
  ];

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      stable: { variant: "default" as const, label: "Stable" },
      beta: { variant: "secondary" as const, label: "Beta" },
      deprecated: {
        variant: "destructive" as const,
        label: "Deprecated",
      },
    };

    const config =
      statusConfig[status as keyof typeof statusConfig] ||
      statusConfig.stable;
    return (
      <Badge
        variant={config.variant}
        className={
          status === "beta"
            ? "bg-secondary text-secondary-foreground"
            : ""
        }
      >
        {config.label}
      </Badge>
    );
  };

  const handleViewDocs = (apiName: string) => {
    if (
      apiName === "CreateTransaction-Internal API" &&
      setActiveSection
    ) {
      setActiveSection("payment-docs");
    } else if (
      apiName === "Get Current FxRate API" &&
      setActiveSection
    ) {
      setActiveSection("forex-docs");
    } else if (
      apiName === "Transfer to NMB Accounts" &&
      setActiveSection
    ) {
      setActiveSection("transfer-nmb-docs");
    } else if (
      apiName === "Transfer to Mobile" &&
      setActiveSection
    ) {
      setActiveSection("transfer-mobile-docs");
    } else if (
      apiName === "Transfer to Other Banks" &&
      setActiveSection
    ) {
      setActiveSection("transfer-other-docs");
    } else if (
      apiName === "Bulk Payments" &&
      setActiveSection
    ) {
      setActiveSection("bulk-payments-docs");
    } else if (apiName === "QR Payments" && setActiveSection) {
      setActiveSection("qr-payments-docs");
    } else if (
      apiName === "GePG (Government Payments)" &&
      setActiveSection
    ) {
      setActiveSection("gepg-docs");
    } else if (
      apiName === "Airtime Purchase" &&
      setActiveSection
    ) {
      setActiveSection("airtime-docs");
    } else if (
      apiName === "Luku Token Purchase" &&
      setActiveSection
    ) {
      setActiveSection("luku-docs");
    } else if (
      apiName === "International Transfers" &&
      setActiveSection
    ) {
      setActiveSection("international-docs");
    }
  };

  const toggleGroup = (groupId: string) => {
    setOpenGroups((prev) =>
      prev.includes(groupId)
        ? prev.filter((id) => id !== groupId)
        : [...prev, groupId],
    );
  };

  const renderApiCard = (
    api: any,
    isAdditionalApi: boolean = false,
  ) => (
    <Card key={api.name} className="h-full">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-lg">
              {api.name}
            </CardTitle>
            <div className="flex items-center gap-2 mt-2">
              {!isAdditionalApi && (
                <Badge variant="outline">{api.version}</Badge>
              )}
              {getStatusBadge(api.status)}
            </div>
          </div>
        </div>
        <CardDescription className="mt-3">
          {api.description}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">
              Methods:
            </span>
            <span>{api.methods.join(", ")}</span>
          </div>
        </div>

        <div className="flex gap-2 mt-6">
          {api.hasDetailedDocs ? (
            <Button
              size="sm"
              className="flex-1"
              onClick={() => handleViewDocs(api.name)}
            >
              <FileText className="h-4 w-4 mr-2" />
              View Docs
            </Button>
          ) : (
            <Button size="sm" className="flex-1">
              <BookOpen className="h-4 w-4 mr-2" />
              Docs
            </Button>
          )}
          <Button
            size="sm"
            variant="outline"
            className="flex-1 border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground"
          >
            <Play className="h-4 w-4 mr-2" />
            Try It
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">
            API Catalogue
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore NMB Bank PLC's comprehensive collection of
            banking APIs designed to power your applications
          </p>
        </div>

        <Tabs
          value={selectedTab}
          onValueChange={setSelectedTab}
          className="w-full"
        >
          <TabsList className="grid w-full grid-cols-2 mb-8 max-w-md mx-auto">
            <TabsTrigger value="sandbox">
              Sandbox APIs
            </TabsTrigger>
            <TabsTrigger value="additional">
              Additional APIs
            </TabsTrigger>
          </TabsList>

          {/* Sandbox APIs Tab */}
          <TabsContent value="sandbox">
            <Tabs
              defaultValue="authentication"
              className="w-full"
            >
              <TabsList className="grid w-full grid-cols-5 mb-8">
                {Object.entries(sandboxApis).map(
                  ([key, category]) => (
                    <TabsTrigger
                      key={key}
                      value={key}
                      className="flex items-center gap-2"
                    >
                      {category.icon}
                      <span className="hidden sm:inline capitalize">
                        {key.replace("-", " ")}
                      </span>
                    </TabsTrigger>
                  ),
                )}
              </TabsList>

              {Object.entries(sandboxApis).map(
                ([key, category]) => (
                  <TabsContent key={key} value={key}>
                    <div className="mb-6">
                      <h3 className="text-2xl font-semibold mb-2 capitalize">
                        {key.replace("-", " ")} APIs
                      </h3>
                      <p className="text-muted-foreground">
                        {category.description}
                      </p>
                    </div>

                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                      {category.apis.map(renderApiCard)}
                    </div>
                  </TabsContent>
                ),
              )}
            </Tabs>
          </TabsContent>

          {/* Additional APIs Tab */}
          <TabsContent value="additional">
            <div className="space-y-8">
              {additionalApiGroups.map((group) => (
                <div key={group.id}>
                  <Collapsible
                    open={openGroups.includes(group.id)}
                    onOpenChange={() => toggleGroup(group.id)}
                  >
                    <CollapsibleTrigger asChild>
                      <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg cursor-pointer hover:bg-muted transition-colors">
                        <div className="flex items-center gap-3">
                          {group.icon}
                          <h3 className="text-xl font-semibold">
                            {group.title}
                          </h3>
                          <Badge variant="outline">
                            {group.apis.length} APIs
                          </Badge>
                        </div>
                        {openGroups.includes(group.id) ? (
                          <ChevronUp className="h-5 w-5" />
                        ) : (
                          <ChevronDown className="h-5 w-5" />
                        )}
                      </div>
                    </CollapsibleTrigger>

                    <CollapsibleContent className="mt-4">
                      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {group.apis.map((api) =>
                          renderApiCard(api, true),
                        )}
                      </div>
                    </CollapsibleContent>
                  </Collapsible>
                </div>
              ))}

              {/* Contact Information Card */}
              <Card className="bg-primary/5 border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Phone className="h-5 w-5 text-primary" />
                    Contact Information
                  </CardTitle>
                  <CardDescription>
                    Need help integrating our APIs or have
                    questions about our services?
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">
                        Developer Support:
                      </span>
                      <span>fintech@nmbbank.co.tz</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">
                        Technical Help:
                      </span>
                      <span>0800 002 002</span>
                    </div>
                  </div>

                  <div className="flex gap-2 mt-6">
                    <Button size="sm" className="flex-1">
                      <Phone className="h-4 w-4 mr-2" />
                      Contact Support
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground"
                    >
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Help Center
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}