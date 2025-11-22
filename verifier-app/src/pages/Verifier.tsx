import { useState, useCallback } from 'react'
import Card from '../components/Card'
import Button from '../components/Button'

type VerificationStatus = 'idle' | 'verifying' | 'verified' | 'invalid'

export default function Verifier() {
  const [file, setFile] = useState<File | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [verificationStatus, setVerificationStatus] = useState<VerificationStatus>('idle')
  const [verificationResult, setVerificationResult] = useState<string>('')

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)

    const droppedFile = e.dataTransfer.files[0]
    if (droppedFile) {
      setFile(droppedFile)
      setVerificationStatus('idle')
      setVerificationResult('')
    }
  }, [])

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      setFile(selectedFile)
      setVerificationStatus('idle')
      setVerificationResult('')
    }
  }, [])

  const handleVerify = async () => {
    if (!file) return

    setVerificationStatus('verifying')
    setVerificationResult('')

    // Simulate verification process
    setTimeout(() => {
      // Mock verification - in real app, this would call an API
      const isValid = Math.random() > 0.3 // 70% chance of being valid
      
      if (isValid) {
        setVerificationStatus('verified')
        setVerificationResult('This credential is valid and has been verified.')
      } else {
        setVerificationStatus('invalid')
        setVerificationResult('This credential could not be verified. Please check if the file is valid.')
      }
    }, 2000)
  }

  const handleReset = () => {
    setFile(null)
    setVerificationStatus('idle')
    setVerificationResult('')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl w-full">
        <Card>
          <h2 className="text-center text-3xl font-extrabold text-gray-900 mb-2">
            Credential Verifier
          </h2>
          <p className="text-center text-sm text-gray-600 mb-8">
            Upload a credential file to verify its authenticity
          </p>

          {/* Drag and Drop Area */}
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`mt-6 border-2 border-dashed rounded-lg p-12 text-center transition-colors ${
              isDragging
                ? 'border-indigo-500 bg-indigo-50'
                : file
                ? 'border-gray-300 bg-gray-50'
                : 'border-gray-300 hover:border-indigo-400'
            }`}
          >
            {file ? (
              <div className="space-y-4">
                <div className="flex items-center justify-center">
                  <svg
                    className="h-12 w-12 text-indigo-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{file.name}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {(file.size / 1024).toFixed(2)} KB
                  </p>
                </div>
                <button
                  onClick={handleReset}
                  className="text-sm text-indigo-600 hover:text-indigo-500"
                >
                  Remove file
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-center">
                  <svg
                    className="h-12 w-12 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                    />
                  </svg>
                </div>
                <div>
                  <label
                    htmlFor="file-upload"
                    className="cursor-pointer text-sm font-medium text-indigo-600 hover:text-indigo-500"
                  >
                    Click to upload
                  </label>
                  <input
                    id="file-upload"
                    name="file-upload"
                    type="file"
                    className="sr-only"
                    onChange={handleFileSelect}
                    accept=".pdf,.json,.txt"
                  />
                  <p className="text-xs text-gray-500 mt-2">or drag and drop</p>
                  <p className="text-xs text-gray-400 mt-1">
                    PDF, JSON, or TXT files
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Verify Button */}
          {file && verificationStatus === 'idle' && (
            <div className="mt-6">
              <Button onClick={handleVerify}>Verify Credential</Button>
            </div>
          )}

          {/* Verification Status */}
          {verificationStatus === 'verifying' && (
            <div className="mt-6">
              <div className="flex items-center justify-center space-x-3">
                <svg
                  className="animate-spin h-5 w-5 text-indigo-600"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                <p className="text-sm text-gray-600">Verifying credential...</p>
              </div>
            </div>
          )}

          {/* Verification Result */}
          {(verificationStatus === 'verified' || verificationStatus === 'invalid') && (
            <div className="mt-6">
              <div
                className={`rounded-md p-4 ${
                  verificationStatus === 'verified'
                    ? 'bg-green-50 border border-green-200'
                    : 'bg-red-50 border border-red-200'
                }`}
              >
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    {verificationStatus === 'verified' ? (
                      <svg
                        className="h-5 w-5 text-green-600"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                    ) : (
                      <svg
                        className="h-5 w-5 text-red-600"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                          clipRule="evenodd"
                        />
                      </svg>
                    )}
                  </div>
                  <div className="ml-3 flex-1">
                    <h3
                      className={`text-sm font-medium ${
                        verificationStatus === 'verified'
                          ? 'text-green-800'
                          : 'text-red-800'
                      }`}
                    >
                      {verificationStatus === 'verified'
                        ? 'Credential Verified'
                        : 'Verification Failed'}
                    </h3>
                    <p
                      className={`mt-1 text-sm ${
                        verificationStatus === 'verified'
                          ? 'text-green-700'
                          : 'text-red-700'
                      }`}
                    >
                      {verificationResult}
                    </p>
                  </div>
                </div>
              </div>
              <div className="mt-4">
                <Button onClick={handleReset}>Verify Another Credential</Button>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}

