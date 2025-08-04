import { useState } from 'react';
import { Header } from './components/Header';
import { OverviewPage } from './components/OverviewPage';
import { ApiCatalogue } from './components/ApiCatalogue';
import { QuickStart } from './components/QuickStart';
import { PaymentProcessingDocs } from './components/PaymentProcessingDocs';
import { ForexDocs } from './components/ForexDocs';
import { TransferNmbDocs } from './components/TransferNmbDocs';
import { TransferMobileDocs } from './components/TransferMobileDocs';
import { TransferOtherDocs } from './components/TransferOtherDocs';
import { BulkPaymentsDocs } from './components/BulkPaymentsDocs';
import { QrPaymentsDocs } from './components/QrPaymentsDocs';
import { GepgDocs } from './components/GepgDocs';
import { AirtimeDocs } from './components/AirtimeDocs';
import { LukuDocs } from './components/LukuDocs';
import { InternationalTransfersDocs } from './components/InternationalTransfersDocs';
import { Footer } from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState('overview');

  return (
    <div className="min-h-screen bg-background">
      <Header activeSection={activeSection} setActiveSection={setActiveSection} />
      
      <main className="pt-16">
        {activeSection === 'overview' && (
          <OverviewPage setActiveSection={setActiveSection} />
        )}
        {activeSection === 'apis' && <ApiCatalogue setActiveSection={setActiveSection} />}
        {activeSection === 'quickstart' && <QuickStart />}
        {activeSection === 'payment-docs' && <PaymentProcessingDocs />}
        {activeSection === 'forex-docs' && <ForexDocs />}
        {activeSection === 'transfer-nmb-docs' && <TransferNmbDocs />}
        {activeSection === 'transfer-mobile-docs' && <TransferMobileDocs />}
        {activeSection === 'transfer-other-docs' && <TransferOtherDocs />}
        {activeSection === 'bulk-payments-docs' && <BulkPaymentsDocs />}
        {activeSection === 'qr-payments-docs' && <QrPaymentsDocs />}
        {activeSection === 'gepg-docs' && <GepgDocs />}
        {activeSection === 'airtime-docs' && <AirtimeDocs />}
        {activeSection === 'luku-docs' && <LukuDocs />}
        {activeSection === 'international-docs' && <InternationalTransfersDocs />}
      </main>
      
      <Footer />
    </div>
  );
}