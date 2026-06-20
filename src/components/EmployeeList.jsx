import { supabase } from "../supabase";

function EmployeeList({
    employees,
    loadEmployees
}) {

    async function deleteEmployee(id) {

        await supabase
            .from("employee")
            .delete()
            .eq("id", id);

        loadEmployees();
    }

    return (

        <div className="list-container">

            <div className="section-title">
                👥 Employee List
            </div>

            {employees.length === 0 ? (
                <div className="empty-state">
                    <div className="empty-state-icon">📋</div>
                    <div className="empty-state-title">No Employees Yet</div>
                    <div className="empty-state-text">Add your first employee using the form above</div>
                </div>
            ) : (
                <div style={{ overflowX: 'auto' }}>
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Department</th>
                                <th>Salary</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>

                            {
                                employees.map((emp, index) => (

                                    <tr key={emp.id}>

                                        <td>
                                            <span className="badge badge-primary">
                                                #{emp.id}
                                            </span>
                                        </td>
                                        <td>
                                            <strong>{emp.name}</strong>
                                        </td>
                                        <td>
                                            <span className="badge badge-success">
                                                {emp.department}
                                            </span>
                                        </td>
                                        <td>
                                            <span className="text-primary">
                                                ₹{emp.salary?.toLocaleString()}
                                            </span>
                                        </td>

                                        <td>
                                            <button
                                                className="btn-danger"
                                                style={{ padding: '8px 14px', fontSize: '13px' }}
                                                onClick={() =>
                                                    deleteEmployee(emp.id)
                                                }
                                            >
                                                🗑️ Delete
                                            </button>
                                        </td>

                                    </tr>

                                ))
                            }

                        </tbody>

                    </table>
                </div>
            )}

        </div>

    );
}

export default EmployeeList;