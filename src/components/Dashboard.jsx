import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip
} from "recharts";

function Dashboard({ employees }) {

    const map = {};

    employees.forEach(emp => {

        map[emp.department] =
            (map[emp.department] || 0) + 1;

    });

    const chartData =
        Object.entries(map).map(
            ([department, count]) => ({
                department,
                count
            })
        );

    return (
        <>
            <div className="dashboard-grid" style={{ marginBottom: '40px' }}>

                <div className="stat-card">
                    <h3>📊 Total Employees</h3>
                    <div className="value">{employees.length}</div>
                </div>

                <div className="stat-card">
                    <h3>🏢 Departments</h3>
                    <div className="value">{Object.keys(map).length}</div>
                </div>

                <div className="stat-card">
                    <h3>💼 Total Salary</h3>
                    <div className="value" style={{ fontSize: '24px' }}>
                        ₹{employees.reduce((sum, emp) => sum + (emp.salary || 0), 0).toLocaleString()}
                    </div>
                </div>

            </div>

            <div className="card" style={{ marginTop: '30px', marginBottom: '30px' }}>
                <h2 style={{ marginTop: '0', marginBottom: '20px' }}>
                    📈 Employees By Department
                </h2>

                <ResponsiveContainer
                    width="100%"
                    height={350}
                >

                    <BarChart data={chartData}>

                        <XAxis
                            dataKey="department"
                            stroke="#6366f1"
                            style={{ fontSize: '14px', fontWeight: '600' }}
                        />

                        <YAxis 
                            stroke="#6366f1"
                            style={{ fontSize: '14px' }}
                        />

                        <Tooltip 
                            contentStyle={{
                                background: '#f8f9fb',
                                border: '1px solid #e0e4e8',
                                borderRadius: '8px',
                                boxShadow: '0 4px 12px rgba(99, 102, 241, 0.1)'
                            }}
                            labelStyle={{ color: '#0f1419' }}
                        />

                        <Bar 
                            dataKey="count" 
                            fill="#6366f1"
                            radius={[8, 8, 0, 0]}
                            animationDuration={800}
                            animationEasing="ease-in-out"
                        />

                    </BarChart>

                </ResponsiveContainer>

            </div>
        </>
    );
}

export default Dashboard;