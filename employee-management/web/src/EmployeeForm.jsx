import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import ResourceConstants from '../constants/resourceConstants.js'
import EntryControl from './controls/EntryControl.jsx'
import './App.css'

function EmployeeForm() {
  const { empId } = useParams()
  const navigate = useNavigate()
  const [employee, setEmployee] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('')

  useEffect(() => {
      if (employee) {
          setFirstName(employee.emp_firstName || '')
          setLastName(employee.emp_lastName || '')
          setEmail(employee.emp_email || '')
          setPhoneNumber(employee.emp_phoneNumber || '')
      }
  }, [employee])

  useEffect(() => {
    fetch(`/api/employees/${empId}`)
      .then((response) => {
        if (!response.ok) throw new Error(`Request failed: ${response.status}`)
        return response.json()
      })
      .then((data) => setEmployee(data))
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false))
  }, [empId])

  if (loading) return <p>Loading employee…</p>
  if (error) return <p className="error-message">{error}</p>

  return (
    <div className="employee-page">
      <header className="emp-add-page-header">
        <h1>{empId === '0' ? 'Add Employee' : 'Edit Employee'}</h1>
      </header>
      
      <main className="employee-card">
        <div className="emp-form-controls-full-expand">          
          <EntryControl 
            label={ResourceConstants.FIRST_NAME}
            entryStyleClassName="entry-control"
            placeholder={ResourceConstants.PLACEHOLDER_FIRST_NAME}
            value={firstName}
            type="text"
            isRequired={true} 
            minLength={ResourceConstants.MINLENGTH_FIRST_NAME}
            maxLength={ResourceConstants.MAXLENGTH_FIRST_NAME}
            onChange={(x) => setFirstName(x)}
          />

          <EntryControl 
            label={ResourceConstants.LAST_NAME}
            entryStyleClassName="entry-control"
            placeholder={ResourceConstants.PLACEHOLDER_LAST_NAME}
            value={lastName}
            type="text"
            minLength={ResourceConstants.MINLENGTH_LAST_NAME}
            maxLength={ResourceConstants.MAXLENGTH_LAST_NAME}
            isRequired={true}
            onChange={(x) => setLastName(x)}
          />
        </div>
        
        <div className="emp-form-controls-half-expand">
          <EntryControl 
            label={ResourceConstants.EMAIL}
            entryStyleClassName="entry-control"
            placeholder={ResourceConstants.PLACEHOLDER_EMAIL}
            value={email}
            type="email"
            maxLength={ResourceConstants.MAXLENGTH_EMAIL}
            regex={/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/}
            isRequired={true}
            onChange={(x) => setEmail(x)}
          />

          <EntryControl 
              label={ResourceConstants.PHONE_NUMBER}
              entryStyleClassName="entry-control"
              placeholder={ResourceConstants.PLACEHOLDER_PHONE_NUMBER}
              value={phoneNumber}
              type="number"
              isRequired={true}
              maxLength={ResourceConstants.MAXLENGTH_PHONE_NUMBER}
              onChange={(x) => setPhoneNumber(x)}
            />
        </div>
      </main>

      <footer className="emp-page-footer">
        {employee && empId != '0' && (
          <button type="button" className="dangerButton">Delete</button>
        )}
        <button type="button" className="primaryButton">Save</button>
        <button type="button" className="tertiaryButton" onClick={() => navigate('/')}>Cancel</button>
      </footer>
    </div>
  )
}

export default EmployeeForm