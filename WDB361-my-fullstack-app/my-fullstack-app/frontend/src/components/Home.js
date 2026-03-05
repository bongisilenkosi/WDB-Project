import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="container">
            <h1 style={{color: '#2c3e50', borderBottom: '2px solid #27ae60', paddingBottom: '10px'}}>
                System Dashboard
            </h1>
            <p>Welcome, Select a module to begin.</p>

            <div style={{display: 'flex', gap: '20px', marginTop: '30px'}}>
                <div style={{flex: 1, padding: '20px', border: '1px solid #ddd', borderRadius: '8px'}}>
                    <h3>Employee Management</h3>
                    <p>Add, edit, or remove employee members from the directory.</p>
                    <Link to="/employees">
                        <button className="btn-primary">Manage employee</button>
                    </Link>
                </div>

                <div style={{flex: 1, padding: '20px', border: '1px solid #ddd', borderRadius: '8px'}}>
                    <h3>Department View</h3>
                    <p>Filter employee records by organizational unit.</p>
                    <div style={{display: 'flex', flexDirection: 'column', gap: '10px'}}>
                        <Link to="/employees/Engineering" style={{color: '#27ae60'}}>→ Engineering</Link>
                        <Link to="/employees/Marketing" style={{color: '#27ae60'}}>→ Marketing</Link>
                        <Link to="/employees/HR" style={{color: '#27ae60'}}>→ HR</Link>
                        <Link to="/employees/Finance" style={{color: '#27ae60'}}>→ Finance</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;