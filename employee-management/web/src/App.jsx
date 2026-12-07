import { useEffect, useState } from 'react'
import './App.css'
import { useNavigate } from 'react-router'

function App() {
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    fetch('/api/employees')
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Request failed: ${response.status}`)
        }
        return response.json()
      })
      .then((data) => setEmployees(data))
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false))
  }, [])

  const columns = employees.length > 0 ? Object.keys(employees[0]) : []

  return (
    <div className="employee-page">
      <header className="page-header">
        <h1>Employee Management System</h1>
        <button type="button" className="primaryButton" onClick={() => navigate('/employees/0')}>
          + Add Employee
        </button>
      </header>

    
      <div className="empHeader">
        <h2>Employees({employees.length})</h2>
        <main className="employee-card">
          {loading && <p>Loading employees data…</p>}

          {!loading && error && (
            <p className="error-message">Could not load employees: {error}</p>
          )}

          {!loading && !error && employees.length === 0 && (
            <p>No employees found.</p>
          )}

          {!loading && !error && employees.length > 0 && (
            <div className="table-container">
              <table className="employee-table">
                <thead>
                  <tr>
                    {columns.map((column) => (
                      <th key={column}>
                        {column.replaceAll('_', ' ')}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {employees.map((employee, index) => (
                    <tr 
                      key={employee.emp_id ?? employee.id ?? index}
                      onClick={() =>
                        navigate(`/employees/${employee.emp_id ?? employee.id}`)
                      }
                      >
                      {columns.map((column) => (
                        <td key={column}>
                          {employee[column] ?? '—'}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </main>
      </div>

      <footer className="page-footer">
        <strong>Connect with us</strong>
        <a href="https://github.com/" target="_blank" rel="noreferrer">
          GitHub
        </a>
        <span>Employee Management System</span>
      </footer>
    </div>
  )
}

export default App