import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { supabase } from './supabase'
import EmployeeList from './components/EmployeeList'
import EmployeeForm from './components/EmployeeForm'
import Employee from './components/Employees'
import Dashboard from './components/Dashboard'


function App() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    loadEmployees();
  }, []);

  async function loadEmployees() {

    const { data, error } = await supabase
      .from("employee")
      .select("*")
      .order("id");

    if (error) {
      console.log(error);
      return;
    }

    setEmployees(data);
  }

  
    return (
    <div className="app-wrapper">
      <div className="app-header">
        <h1>🚀 Employee Management System</h1>
        <p style={{ color: 'var(--text)', marginTop: '8px', fontSize: '16px' }}>
          Manage your team efficiently
        </p>
      </div>

      <div className="main-content">
        <Dashboard employees={employees} />
        
        <EmployeeForm loadEmployees={loadEmployees}/>
        
        <EmployeeList 
          employees={employees}
          loadEmployees={loadEmployees}
        />
      </div>
    </div>
        
  );

}

export default App
