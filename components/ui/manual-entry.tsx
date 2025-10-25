'use client'

import { useState } from 'react'
import { Search, Package, Calendar, Hash, AlertCircle } from 'lucide-react'

interface ManualEntryProps {
  onVerify: (data: MedicineData) => void
}

interface MedicineData {
  batchNumber: string
  expiryDate: string
  manufacturer: string
  medicineName: string
}

export default function ManualEntry({ onVerify }: ManualEntryProps) {
  const [formData, setFormData] = useState<MedicineData>({
    batchNumber: '',
    expiryDate: '',
    manufacturer: '',
    medicineName: ''
  })
  const [errors, setErrors] = useState<Partial<MedicineData>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleInputChange = (field: keyof MedicineData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const validateForm = (): boolean => {
    const newErrors: Partial<MedicineData> = {}

    if (!formData.medicineName.trim()) {
      newErrors.medicineName = 'Medicine name is required'
    }

    if (!formData.batchNumber.trim()) {
      newErrors.batchNumber = 'Batch number is required'
    }

    if (!formData.manufacturer.trim()) {
      newErrors.manufacturer = 'Manufacturer is required'
    }

    if (!formData.expiryDate) {
      newErrors.expiryDate = 'Expiry date is required'
    } else {
      const expiryDate = new Date(formData.expiryDate)
      const today = new Date()
      if (expiryDate <= today) {
        newErrors.expiryDate = 'Medicine has expired'
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)
    
    // Simulate API call
    setTimeout(() => {
      onVerify(formData)
      setIsSubmitting(false)
    }, 1500)
  }

  return (
    <div id="manual-entry" className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4 mx-auto">
          <Package className="w-8 h-8 text-blue-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Manual Entry</h2>
        <p className="text-gray-600">
          Enter your medicine details manually for verification
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Medicine Name */}
        <div>
          <label htmlFor="medicineName" className="block text-sm font-medium text-gray-900 mb-2">
            Medicine Name *
          </label>
          <div className="relative">
            <input
              type="text"
              id="medicineName"
              value={formData.medicineName}
              onChange={(e) => handleInputChange('medicineName', e.target.value)}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors ${
                errors.medicineName ? 'border-destructive' : 'border-gray-200'
              }`}
              placeholder="Enter medicine name (e.g., Paracetamol 500mg)"
            />
          </div>
          {errors.medicineName && (
            <p className="mt-1 text-sm text-destructive flex items-center">
              <AlertCircle className="w-4 h-4 mr-1" />
              {errors.medicineName}
            </p>
          )}
        </div>

        {/* Batch Number */}
        <div>
          <label htmlFor="batchNumber" className="block text-sm font-medium text-gray-900 mb-2">
            Batch Number *
          </label>
          <div className="relative">
            <Hash className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-600" />
            <input
              type="text"
              id="batchNumber"
              value={formData.batchNumber}
              onChange={(e) => handleInputChange('batchNumber', e.target.value)}
              className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors ${
                errors.batchNumber ? 'border-destructive' : 'border-gray-200'
              }`}
              placeholder="Enter batch number"
            />
          </div>
          {errors.batchNumber && (
            <p className="mt-1 text-sm text-destructive flex items-center">
              <AlertCircle className="w-4 h-4 mr-1" />
              {errors.batchNumber}
            </p>
          )}
        </div>

        {/* Manufacturer */}
        <div>
          <label htmlFor="manufacturer" className="block text-sm font-medium text-gray-900 mb-2">
            Manufacturer *
          </label>
          <input
            type="text"
            id="manufacturer"
            value={formData.manufacturer}
            onChange={(e) => handleInputChange('manufacturer', e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors ${
              errors.manufacturer ? 'border-destructive' : 'border-gray-200'
            }`}
            placeholder="Enter manufacturer name"
          />
          {errors.manufacturer && (
            <p className="mt-1 text-sm text-destructive flex items-center">
              <AlertCircle className="w-4 h-4 mr-1" />
              {errors.manufacturer}
            </p>
          )}
        </div>

        {/* Expiry Date */}
        <div>
          <label htmlFor="expiryDate" className="block text-sm font-medium text-gray-900 mb-2">
            Expiry Date *
          </label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-600" />
            <input
              type="date"
              id="expiryDate"
              value={formData.expiryDate}
              onChange={(e) => handleInputChange('expiryDate', e.target.value)}
              className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors ${
                errors.expiryDate ? 'border-destructive' : 'border-gray-200'
              }`}
            />
          </div>
          {errors.expiryDate && (
            <p className="mt-1 text-sm text-destructive flex items-center">
              <AlertCircle className="w-4 h-4 mr-1" />
              {errors.expiryDate}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-primary text-primary-foreground py-3 px-6 rounded-lg font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
        >
          {isSubmitting ? (
            <>
              <div className="w-5 h-5 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
              <span>Verifying...</span>
            </>
          ) : (
            <>
              <Search className="w-5 h-5" />
              <span>Verify Medicine</span>
            </>
          )}
        </button>
      </form>

      {/* Help Text */}
      <div className="mt-6 bg-gray-50 rounded-lg p-4">
        <h3 className="font-semibold text-gray-900 mb-2">Where to find this information:</h3>
        <ul className="text-sm text-gray-600 space-y-1">
          <li>• Medicine name and manufacturer are usually on the front of the package</li>
          <li>• Batch number and expiry date are typically on the side or back</li>
          <li>• Look for "Batch No." or "Lot No." followed by numbers/letters</li>
          <li>• Expiry date is usually in MM/YYYY or DD/MM/YYYY format</li>
        </ul>
      </div>
    </div>
  )
}
