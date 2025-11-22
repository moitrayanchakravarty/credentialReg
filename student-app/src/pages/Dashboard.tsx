import { useState } from 'react'
import Button from '../components/Button'
import Card from '../components/Card'

interface Credential {
  id: string
  institution: string
  credentialType: string
  issueDate: string
  expiryDate?: string
  studentName: string
  studentId: string
  degree?: string
  major?: string
  gpa?: string
  description: string
  credentialId: string
}

// Dummy credentials data
const dummyCredentials: Credential[] = [
  {
    id: '1',
    institution: 'Massachusetts Institute of Technology',
    credentialType: 'Bachelor of Science',
    issueDate: '2024-05-15',
    expiryDate: undefined,
    studentName: 'John Doe',
    studentId: 'STU-2020-001',
    degree: 'Bachelor of Science',
    major: 'Computer Science',
    gpa: '3.85',
    description: 'Bachelor of Science in Computer Science with honors',
    credentialId: 'CRED-MIT-2024-001'
  },
  {
    id: '2',
    institution: 'Stanford University',
    credentialType: 'Master of Science',
    issueDate: '2023-12-20',
    expiryDate: undefined,
    studentName: 'John Doe',
    studentId: 'STU-2020-001',
    degree: 'Master of Science',
    major: 'Artificial Intelligence',
    gpa: '3.92',
    description: 'Master of Science in Artificial Intelligence',
    credentialId: 'CRED-STAN-2023-045'
  },
  {
    id: '3',
    institution: 'Harvard University',
    credentialType: 'Certificate',
    issueDate: '2024-01-10',
    expiryDate: '2025-01-10',
    studentName: 'John Doe',
    studentId: 'STU-2020-001',
    description: 'Blockchain Technology Certification',
    credentialId: 'CRED-HARV-2024-012'
  }
]

export default function Dashboard() {
  const [credentials] = useState<Credential[]>(dummyCredentials)

  const handleDownload = (credential: Credential) => {
    // Create JSON object for the credential
    const credentialData = {
      credentialId: credential.credentialId,
      institution: credential.institution,
      credentialType: credential.credentialType,
      issueDate: credential.issueDate,
      expiryDate: credential.expiryDate || null,
      student: {
        name: credential.studentName,
        studentId: credential.studentId
      },
      details: {
        degree: credential.degree || null,
        major: credential.major || null,
        gpa: credential.gpa || null,
        description: credential.description
      },
      issuedOn: credential.issueDate,
      verified: true
    }

    // Convert to JSON string
    const jsonString = JSON.stringify(credentialData, null, 2)
    
    // Create blob and download
    const blob = new Blob([jsonString], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${credential.credentialId}.json`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const handleLogout = () => {
    console.log('logout clicked')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">My Credentials</h1>
            <Button onClick={handleLogout} type="button">
              Logout
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {credentials.length === 0 ? (
          <Card>
            <div className="text-center py-12">
              <svg
                className="mx-auto h-12 w-12 text-gray-400"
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
              <h3 className="mt-2 text-sm font-medium text-gray-900">No credentials</h3>
              <p className="mt-1 text-sm text-gray-500">
                You haven't received any credentials yet.
              </p>
            </div>
          </Card>
        ) : (
          <div className="space-y-6">
            {credentials.map((credential) => (
              <Card key={credential.id}>
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
                  {/* Left Section - Credential Details */}
                  <div className="flex-1">
                    {/* Institution Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h2 className="text-xl font-bold text-gray-900">
                          {credential.institution}
                        </h2>
                        <p className="text-sm text-gray-500 mt-1">
                          {credential.credentialType}
                        </p>
                      </div>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                        Verified
                      </span>
                    </div>

                    {/* Credential Details Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                          Credential ID
                        </p>
                        <p className="mt-1 text-sm text-gray-900 font-mono">
                          {credential.credentialId}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                          Issue Date
                        </p>
                        <p className="mt-1 text-sm text-gray-900">
                          {new Date(credential.issueDate).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </p>
                      </div>
                      {credential.expiryDate && (
                        <div>
                          <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                            Expiry Date
                          </p>
                          <p className="mt-1 text-sm text-gray-900">
                            {new Date(credential.expiryDate).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })}
                          </p>
                        </div>
                      )}
                      {credential.degree && (
                        <div>
                          <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                            Degree
                          </p>
                          <p className="mt-1 text-sm text-gray-900">{credential.degree}</p>
                        </div>
                      )}
                      {credential.major && (
                        <div>
                          <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                            Major
                          </p>
                          <p className="mt-1 text-sm text-gray-900">{credential.major}</p>
                        </div>
                      )}
                      {credential.gpa && (
                        <div>
                          <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                            GPA
                          </p>
                          <p className="mt-1 text-sm text-gray-900">{credential.gpa}</p>
                        </div>
                      )}
                    </div>

                    {/* Description */}
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
                        Description
                      </p>
                      <p className="text-sm text-gray-700">{credential.description}</p>
                    </div>
                  </div>

                  {/* Right Section - Download Button */}
                  <div className="mt-6 lg:mt-0 lg:ml-6 lg:flex-shrink-0">
                    <button
                      onClick={() => handleDownload(credential)}
                      className="w-full lg:w-auto flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
                    >
                      <svg
                        className="h-5 w-5 mr-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        />
                      </svg>
                      Download JSON
                    </button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Summary Stats */}
        {credentials.length > 0 && (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <div className="text-center">
                <p className="text-3xl font-bold text-indigo-600">{credentials.length}</p>
                <p className="text-sm text-gray-500 mt-1">Total Credentials</p>
              </div>
            </Card>
            <Card>
              <div className="text-center">
                <p className="text-3xl font-bold text-green-600">
                  {credentials.filter((c) => !c.expiryDate || new Date(c.expiryDate) > new Date()).length}
                </p>
                <p className="text-sm text-gray-500 mt-1">Active Credentials</p>
              </div>
            </Card>
            <Card>
              <div className="text-center">
                <p className="text-3xl font-bold text-gray-600">
                  {new Set(credentials.map((c) => c.institution)).size}
                </p>
                <p className="text-sm text-gray-500 mt-1">Institutions</p>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
