import { useState } from 'react'
import Button from '../components/Button'
import Card from '../components/Card'
import Input from '../components/Input'

interface IssuedCredential {
  id: string
  studentName: string
  studentId: string
  credentialType: string
  issueDate: string
  expiryDate?: string
  degree?: string
  major?: string
  gpa?: string
  description: string
  credentialId: string
}

// Dummy institution data
const INSTITUTION_NAME = 'Massachusetts Institute of Technology'
const INSTITUTION_ID = 'INST-MIT-001'

// Dummy previously issued credentials
const dummyIssuedCredentials: IssuedCredential[] = [
  {
    id: '1',
    studentName: 'John Doe',
    studentId: 'STU-2020-001',
    credentialType: 'Bachelor of Science',
    issueDate: '2024-05-15',
    degree: 'Bachelor of Science',
    major: 'Computer Science',
    gpa: '3.85',
    description: 'Bachelor of Science in Computer Science with honors',
    credentialId: 'CRED-MIT-2024-001'
  },
  {
    id: '2',
    studentName: 'Jane Smith',
    studentId: 'STU-2020-045',
    credentialType: 'Master of Science',
    issueDate: '2024-06-20',
    degree: 'Master of Science',
    major: 'Data Science',
    gpa: '3.92',
    description: 'Master of Science in Data Science',
    credentialId: 'CRED-MIT-2024-002'
  }
]

export default function Dashboard() {
  const [issuedCredentials, setIssuedCredentials] = useState<IssuedCredential[]>(dummyIssuedCredentials)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [formData, setFormData] = useState({
    studentName: '',
    studentId: '',
    credentialType: 'Degree',
    degree: '',
    major: '',
    gpa: '',
    issueDate: new Date().toISOString().split('T')[0],
    expiryDate: '',
    description: ''
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const generateCredentialId = (): string => {
    const year = new Date().getFullYear()
    const randomNum = Math.floor(Math.random() * 1000).toString().padStart(3, '0')
    return `CRED-MIT-${year}-${randomNum}`
  }

  const handleIssueCredential = (e: React.FormEvent) => {
    e.preventDefault()
    
    const newCredential: IssuedCredential = {
      id: Date.now().toString(),
      studentName: formData.studentName,
      studentId: formData.studentId,
      credentialType: formData.credentialType,
      issueDate: formData.issueDate,
      expiryDate: formData.expiryDate || undefined,
      degree: formData.degree || undefined,
      major: formData.major || undefined,
      gpa: formData.gpa || undefined,
      description: formData.description,
      credentialId: generateCredentialId()
    }

    setIssuedCredentials(prev => [newCredential, ...prev])
    
    // Reset form
    setFormData({
      studentName: '',
      studentId: '',
      credentialType: 'Degree',
      degree: '',
      major: '',
      gpa: '',
      issueDate: new Date().toISOString().split('T')[0],
      expiryDate: '',
      description: ''
    })
    
    setIsFormOpen(false)
  }

  const handleDownloadCredential = (credential: IssuedCredential) => {
    const credentialData = {
      credentialId: credential.credentialId,
      institution: INSTITUTION_NAME,
      institutionId: INSTITUTION_ID,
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

    const jsonString = JSON.stringify(credentialData, null, 2)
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
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{INSTITUTION_NAME}</h1>
              <p className="text-sm text-gray-500 mt-1">Credential Issuance Dashboard</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setIsFormOpen(!isFormOpen)}
                className="px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                {isFormOpen ? 'Cancel' : 'Issue New Credential'}
              </button>
              <Button onClick={handleLogout} type="button">
                Logout
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Issue Credential Form */}
        {isFormOpen && (
          <Card>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Issue New Credential</h2>
            <form onSubmit={handleIssueCredential} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  label="Student Name"
                  type="text"
                  value={formData.studentName}
                  onChange={handleInputChange}
                  placeholder="Enter student full name"
                />
                <div>
                  <label htmlFor="studentId" className="block text-sm font-medium text-gray-700 mb-1">
                    Student ID
                  </label>
                  <input
                    id="studentId"
                    name="studentId"
                    type="text"
                    value={formData.studentId}
                    onChange={handleInputChange}
                    placeholder="Enter student ID"
                    className="appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="credentialType" className="block text-sm font-medium text-gray-700 mb-1">
                    Credential Type
                  </label>
                  <select
                    id="credentialType"
                    name="credentialType"
                    value={formData.credentialType}
                    onChange={handleInputChange}
                    className="appearance-none relative block w-full px-3 py-2 border border-gray-300 text-gray-900 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  >
                    <option value="Degree">Degree</option>
                    <option value="Certificate">Certificate</option>
                    <option value="Diploma">Diploma</option>
                    <option value="Transcript">Transcript</option>
                  </select>
                </div>
                <Input
                  label="Issue Date"
                  type="date"
                  value={formData.issueDate}
                  onChange={handleInputChange}
                  placeholder=""
                />
              </div>

              {formData.credentialType === 'Degree' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input
                    label="Degree"
                    type="text"
                    value={formData.degree}
                    onChange={handleInputChange}
                    placeholder="e.g., Bachelor of Science"
                  />
                  <Input
                    label="Major"
                    type="text"
                    value={formData.major}
                    onChange={handleInputChange}
                    placeholder="e.g., Computer Science"
                  />
                </div>
              )}

              {formData.credentialType === 'Degree' && (
                <Input
                  label="GPA (Optional)"
                  type="text"
                  value={formData.gpa}
                  onChange={handleInputChange}
                  placeholder="e.g., 3.85"
                />
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  label="Expiry Date (Optional)"
                  type="date"
                  value={formData.expiryDate}
                  onChange={handleInputChange}
                  placeholder=""
                />
              </div>

              <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={3}
                  required
                  placeholder="Enter credential description"
                  className="appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                />
              </div>

              <div className="flex gap-3">
                <Button type="submit">Issue Credential</Button>
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="w-full flex justify-center py-2 px-4 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  Cancel
                </button>
              </div>
            </form>
          </Card>
        )}

        {/* Issued Credentials List */}
        <div className="mt-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Issued Credentials ({issuedCredentials.length})
          </h2>

          {issuedCredentials.length === 0 ? (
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
                <h3 className="mt-2 text-sm font-medium text-gray-900">No credentials issued</h3>
                <p className="mt-1 text-sm text-gray-500">
                  Start by issuing a new credential using the button above.
                </p>
              </div>
            </Card>
          ) : (
            <div className="space-y-6">
              {issuedCredentials.map((credential) => (
                <Card key={credential.id}>
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-lg font-bold text-gray-900">
                            {credential.studentName}
                          </h3>
                          <p className="text-sm text-gray-500 mt-1">
                            Student ID: {credential.studentId}
                          </p>
                        </div>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          Issued
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div>
                          <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                            Credential Type
                          </p>
                          <p className="mt-1 text-sm text-gray-900">{credential.credentialType}</p>
                        </div>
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

                      <div className="mt-4 pt-4 border-t border-gray-200">
                        <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
                          Description
                        </p>
                        <p className="text-sm text-gray-700">{credential.description}</p>
                      </div>
                    </div>

                    <div className="mt-6 lg:mt-0 lg:ml-6 lg:flex-shrink-0">
                      <button
                        onClick={() => handleDownloadCredential(credential)}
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
          {issuedCredentials.length > 0 && (
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <div className="text-center">
                  <p className="text-3xl font-bold text-indigo-600">{issuedCredentials.length}</p>
                  <p className="text-sm text-gray-500 mt-1">Total Issued</p>
                </div>
              </Card>
              <Card>
                <div className="text-center">
                  <p className="text-3xl font-bold text-green-600">
                    {issuedCredentials.filter((c) => !c.expiryDate || new Date(c.expiryDate) > new Date()).length}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">Active Credentials</p>
                </div>
              </Card>
              <Card>
                <div className="text-center">
                  <p className="text-3xl font-bold text-gray-600">
                    {new Set(issuedCredentials.map((c) => c.credentialType)).size}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">Credential Types</p>
                </div>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}