'use client'

import { useState, useRef, useEffect } from 'react'
import { Scan, Camera, AlertCircle, CheckCircle, X } from 'lucide-react'

interface ScannerProps {
  onScanResult: (result: string) => void
  onError: (error: string) => void
}

export default function Scanner({ onScanResult, onError }: ScannerProps) {
  const [isScanning, setIsScanning] = useState(false)
  const [hasPermission, setHasPermission] = useState<boolean | null>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const streamRef = useRef<MediaStream | null>(null)

  const startScanning = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          facingMode: 'environment' // Use back camera on mobile
        } 
      })
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        streamRef.current = stream
        setIsScanning(true)
        setHasPermission(true)
      }
    } catch (error) {
      console.error('Error accessing camera:', error)
      setHasPermission(false)
      onError('Camera access denied. Please allow camera permission and try again.')
    }
  }

  const stopScanning = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop())
      streamRef.current = null
    }
    setIsScanning(false)
  }

  useEffect(() => {
    return () => {
      stopScanning()
    }
  }, [])

  const handleScanClick = () => {
    if (isScanning) {
      stopScanning()
    } else {
      startScanning()
    }
  }

  return (
    <div id="scanner-section" className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4 mx-auto">
          <Scan className="w-8 h-8 text-blue-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">QR Code Scanner</h2>
        <p className="text-gray-600">
          Point your camera at the QR code on your medicine package
        </p>
      </div>

      {/* Camera Preview */}
      <div className="relative bg-gray-50 rounded-lg overflow-hidden mb-6">
        {isScanning ? (
          <div className="relative">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              className="w-full h-64 object-cover"
            />
            {/* Scanning overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-48 h-48 border-2 border-primary border-dashed rounded-lg flex items-center justify-center">
                <Scan className="w-12 h-12 text-primary animate-pulse" />
              </div>
            </div>
          </div>
        ) : (
          <div className="h-64 flex items-center justify-center">
            <div className="text-center">
              <Camera className="w-16 h-16 text-gray-600 mb-4 mx-auto" />
              <p className="text-gray-600">Camera preview will appear here</p>
            </div>
          </div>
        )}
      </div>

      {/* Permission Status */}
      {hasPermission === false && (
        <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4 mb-6">
          <div className="flex items-center space-x-2">
            <AlertCircle className="w-5 h-5 text-destructive" />
            <p className="text-destructive font-medium">Camera access denied</p>
          </div>
          <p className="text-destructive/80 text-sm mt-1">
            Please allow camera permission in your browser settings and refresh the page.
          </p>
        </div>
      )}

      {/* Instructions */}
      <div className="bg-gray-50 rounded-lg p-4 mb-6">
        <h3 className="font-semibold text-gray-900 mb-2">How to scan:</h3>
        <ol className="text-sm text-gray-600 space-y-1">
          <li>1. Click "Start Scanning" to activate your camera</li>
          <li>2. Point your camera at the QR code on the medicine package</li>
          <li>3. Hold steady until the code is detected</li>
          <li>4. Verification results will appear automatically</li>
        </ol>
      </div>

      {/* Control Buttons */}
      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={handleScanClick}
          className={`flex items-center justify-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-colors ${
            isScanning
              ? 'bg-destructive text-destructive-foreground hover:bg-destructive/90'
              : 'bg-primary text-primary-foreground hover:bg-primary/90'
          }`}
        >
          {isScanning ? (
            <>
              <X className="w-5 h-5" />
              <span>Stop Scanning</span>
            </>
          ) : (
            <>
              <Scan className="w-5 h-5" />
              <span>Start Scanning</span>
            </>
          )}
        </button>

        <button
          onClick={() => document.getElementById('manual-entry')?.scrollIntoView({ behavior: 'smooth' })}
          className="flex items-center justify-center space-x-2 border-2 border-primary text-primary px-6 py-3 rounded-lg font-semibold hover:bg-primary hover:text-primary-foreground transition-colors"
        >
          <span>Manual Entry Instead</span>
        </button>
      </div>
    </div>
  )
}
