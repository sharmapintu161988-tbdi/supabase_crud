import { useState } from "react";
import { supabase } from "../supabase";

function EmployeeForm({ loadEmployees }) {

    const [name, setName] = useState("");
    const [department, setDepartment] = useState("");
    const [salary, setSalary] = useState("");

    async function saveEmployee() {

        const { error } = await supabase
            .from("employee")
            .insert([
                {
                    name,
                    department,
                    salary: Number(salary)
                }
            ]);

        if (error) {
            console.log(error);
            return;
        }

        setName("");
        setDepartment("");
        setSalary("");

        loadEmployees();
    }

    return (
        <div className="form-container">

            <div className="section-title">
                ➕ Add Employee
            </div>

            <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                    id="name"
                    type="text"
                    placeholder="Enter employee name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
            </div>

            <div className="form-group">
                <label htmlFor="department">Department</label>
                <select
                    id="department"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                >
                    <option value="">Select Department</option>
                    <option value="HR">HR</option>
                    <option value="Engineering">Engineering</option>
                    <option value="Sales">Sales</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Finance">Finance</option>
                    <option value="Operations">Operations</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="salary">Salary (₹)</label>
                <input
                    id="salary"
                    type="number"
                    placeholder="Enter salary amount"
                    value={salary}
                    onChange={(e) => setSalary(e.target.value)}
                />
            </div>

            <button 
                onClick={saveEmployee}
                className="btn-success"
                style={{ width: '100%', marginTop: '12px' }}
            >
                💾 Save Employee
            </button>

        </div>
    );
}

export default EmployeeForm;