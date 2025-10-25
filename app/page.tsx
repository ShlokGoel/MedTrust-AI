'use client'

import { useState } from 'react'
import Header from '@/components/ui/header'
import Hero from '@/components/ui/hero'
import Scanner from '@/components/ui/scanner'
import ManualEntry from '@/components/ui/manual-entry'
import VerificationResult from '@/components/ui/verification-result'
import Footer from '@/components/ui/footer'
import { CheckCircle } from 'lucide-react'

interface VerificationResult {
  status: 'authentic' | 'counterfeit' | 'expired' | 'unknown'
  medicineName: string
  batchNumber: string
  manufacturer: string
  expiryDate: string
  verificationDate: string
  confidence: number
  blockchainHash: string
  additionalInfo: string
}

export default function Home() {
  const [verificationResult, setVerificationResult] = useState<VerificationResult | null>(null)
  const [isVerifying, setIsVerifying] = useState(false)

  const handleScanResult = (result: string) => {
    setIsVerifying(true)
    // Simulate verification process
    setTimeout(() => {
      const mockResult: VerificationResult = {
        status: Math.random() > 0.1 ? 'authentic' : 'counterfeit',
        medicineName: 'Paracetamol 500mg',
        batchNumber: result || 'BATCH123456',
        manufacturer: 'PharmaCorp Inc.',
        expiryDate: '2025-12-31',
        verificationDate: new Date().toISOString(),
        confidence: Math.floor(Math.random() * 20) + 80,
        blockchainHash: '0x' + Math.random().toString(16).substr(2, 40),
        additionalInfo: 'This medicine has been verified through our blockchain network.'
      }
      setVerificationResult(mockResult)
      setIsVerifying(false)
    }, 2000)
  }

  const handleManualVerification = (data: any) => {
    setIsVerifying(true)
    // Simulate verification process
    setTimeout(() => {
      const mockResult: VerificationResult = {
        status: Math.random() > 0.1 ? 'authentic' : 'counterfeit',
        medicineName: data.medicineName,
        batchNumber: data.batchNumber,
        manufacturer: data.manufacturer,
        expiryDate: data.expiryDate,
        verificationDate: new Date().toISOString(),
        confidence: Math.floor(Math.random() * 20) + 80,
        blockchainHash: '0x' + Math.random().toString(16).substr(2, 40),
        additionalInfo: 'This medicine has been verified through our blockchain network.'
      }
      setVerificationResult(mockResult)
      setIsVerifying(false)
    }, 2000)
  }

  const handleNewVerification = () => {
    setVerificationResult(null)
  }

  const handleError = (error: string) => {
    console.error('Scanner error:', error)
    // You could show a toast notification here
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main>
        <Hero />
        
        {/* Verification Section */}
        <section id="scan" className="py-20 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            {!verificationResult ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Scanner onScanResult={handleScanResult} onError={handleError} />
                <ManualEntry onVerify={handleManualVerification} />
              </div>
            ) : (
              <VerificationResult 
                result={verificationResult} 
                onNewVerification={handleNewVerification} 
              />
            )}
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                How It Works
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Simple, fast, and secure medicine verification in just a few steps
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="flex items-center justify-center w-16 h-16 bg-blue-600 text-white rounded-full text-2xl font-bold mx-auto mb-4">
                  1
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Scan or Enter</h3>
                <p className="text-gray-600">
                  Scan the QR code on your medicine package or manually enter the details
                </p>
              </div>
              
              <div className="text-center">
                <div className="flex items-center justify-center w-16 h-16 bg-blue-600 text-white rounded-full text-2xl font-bold mx-auto mb-4">
                  2
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">AI Analysis</h3>
                <p className="text-gray-600">
                  Our AI system analyzes the medicine against our secure blockchain database
                </p>
              </div>
              
              <div className="text-center">
                <div className="flex items-center justify-center w-16 h-16 bg-blue-600 text-white rounded-full text-2xl font-bold mx-auto mb-4">
                  3
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Get Results</h3>
                <p className="text-gray-600">
                  Receive instant verification results with detailed authenticity information
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              About MedTrust AI
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              We're on a mission to eliminate counterfeit drugs and protect patients worldwide. 
              Our blockchain-powered verification system ensures every medicine is authentic and safe.
            </p>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  )
}