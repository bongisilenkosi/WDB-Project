import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, Link } from 'react-router-dom';

const Department = () => {
    const [employees, setEmployees] = useState([]);
    const { dept } = useParams();

    useEffect(() => {
        axios.get(`http://localhost:5000/api/employees?department=${dept}`)
        .then(response => {
            setEmployees(response.data);
        })
        .catch(error => {
            console.error("Error filtering by department:", error);
        });
}, [dept]);

    return (
        <div className="container">
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                <h2>Dept: <span style={{color: '#27ae60'}}>{dept}</span></h2>
                <Link to="/">← Back to Dashboard</Link>
            </div>
            
            {employees.length > 0 ? (
                <table>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Surname</th>
                            <th>Gender</th>
                            <th>Salary</th>
                        </tr>
                    </thead>
                    <tbody>
                        {employees.map(emp => (
                            <tr key={emp._id}>
                                <td>{emp.name}</td>
                                <td>{emp.surname}</td>
                                <td>{emp.gender}</td>
                                <td>R{Number(emp.salary).toLocaleString('en-ZA')}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            ) : (
                <div style={{textAlign: 'center', padding: '40px'}}>
                    <p>No active records found for <strong>{dept}</strong>.</p>
                </div>
            )}
        </div>
    );
};

export default Department;