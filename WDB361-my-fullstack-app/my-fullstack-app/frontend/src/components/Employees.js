import { useEffect, useState } from "react";
import axios from "axios";

function Employees() {
  const [employees, setEmployees] = useState([]);
  const [department, setDepartment] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);
  
  const [formData, setFormData] = useState({
    name: "",
    surname: "",
    gender: "",
    department: "",
    salary: ""
  });

  // --- Logic Functions ---

  const fetchEmployees = async () => {
  try {
    setLoading(true);
    setError("");
    
    const url = department
      ? `http://localhost:5000/api/employees?department=${department}`
      : "http://localhost:5000/api/employees";

  
    const res = await axios.get(url);
    setEmployees(res.data);
  } catch (err) {
    setError("Failed to load employees");
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    fetchEmployees();
  }, [department]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleEditClick = (emp) => {
    setEditingId(emp._id);
    setFormData({
      name: emp.name,
      surname: emp.surname,
      gender: emp.gender,
      department: emp.department,
      salary: emp.salary
    });
    // Scroll to form smoothly
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
  };

  const resetForm = () => {
    setEditingId(null);
    setFormData({ name: "", surname: "", gender: "", department: "", salary: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.surname || !formData.salary || !formData.department) {
      setError("Please fill in all required fields.");
      return;
    }

    try {
      const payload = {
        ...formData,
        salary: Number(formData.salary)
};
      if (editingId) {
        await axios.put(`http://localhost:5000/api/employees/${editingId}`, payload);
      } else {
        await axios.post("http://localhost:5000/api/employees", payload);
      }
      resetForm();
      setError("");
      fetchEmployees();
    } catch (err) {
      setError(err.response?.data?.message || "Error processing your request.");
    }
  };

  const deleteEmployee = async (id) => {
    if (window.confirm("Are you sure you want to permanently delete this record?")) {
      try {
        await axios.delete(`http://localhost:5000/api/employees/${id}`);
        fetchEmployees();
      } catch (err) {
        setError("Could not delete the employee.");
      }
    }
  };

  // --- Render ---

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2 style={{ margin: 0, color: '#2c3e50' }}>Employee Directory</h2>
        
        <select 
          style={{ width: '220px', margin: 0 }} 
          value={department} 
          onChange={(e) => setDepartment(e.target.value)}
        >
          <option value="">All Departments</option>
          <option value="Engineering">Engineering</option>
          <option value="HR">HR</option>
          <option value="Finance">Finance</option>
          <option value="Marketing">Marketing</option>
        </select>
      </div>

      {error && <div className="alert" style={{ marginBottom: '20px' }}>{error}</div>}

      {loading ? (
        <div className="spinner">Syncing with database...</div>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table>
            <thead>
              <tr>
                <th>Full Name</th>
                <th>Department</th>
                <th>Salary</th>
                <th style={{ textAlign: 'center' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.length > 0 ? (
                employees.map(emp => (
                  <tr key={emp._id}>
                    <td><strong>{emp.name} {emp.surname}</strong></td>
                    <td>
                      <span style={{ background: '#ecf0f1', padding: '4px 10px', borderRadius: '15px', fontSize: '12px', color: '#2c3e50', fontWeight: 'bold' }}>
                        {emp.department}
                      </span>
                    </td>
                    <td>R{Number(emp.salary).toLocaleString('en-ZA')}</td>
                    <td style={{ textAlign: 'center' }}>
                      <button className="btn-primary" style={{ marginRight: '8px', padding: '6px 12px' }} onClick={() => handleEditClick(emp)}>
                        Edit
                      </button>
                      <button className="btn-danger" style={{ padding: '6px 12px' }} onClick={() => deleteEmployee(emp._id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" style={{ textAlign: 'center', padding: '30px', color: '#7f8c8d' }}>
                    No employees found in this criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      <div style={{ marginTop: '50px', padding: '30px', background: '#fdfdfd', border: '1px solid #eee', borderRadius: '12px' }}>
        <h3 style={{ marginTop: 0, color: '#34495e' }}>
          {editingId ? "Update Records" : "Add New Employee"}
        </h3>
        <form onSubmit={handleSubmit} className="form-group">
          <input 
            name="name" 
            placeholder="First Name" 
            value={formData.name} 
            onChange={handleChange} 
            required 
          />
          <input 
            name="surname" 
            placeholder="Surname" 
            value={formData.surname} 
            onChange={handleChange} 
            required 
          />
          <select name="gender" value={formData.gender} onChange={handleChange} required>
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
          <input 
            name="department" 
            placeholder="Department (e.g. Engineering)" 
            value={formData.department} 
            onChange={handleChange} 
            required 
          />
          <input 
            name="salary" 
            type="number" 
            placeholder="Salary (ZAR)" 
            value={formData.salary} 
            onChange={handleChange} 
            required 
          />
          
          <div style={{ gridColumn: 'span 2', marginTop: '10px' }}>
            <button type="submit" className="btn-success" style={{ padding: '12px 24px' }}>
              {editingId ? "Update Employee" : "Save to Database"}
            </button>
            {editingId && (
              <button 
                type="button" 
                onClick={resetForm} 
                style={{ marginLeft: '12px', padding: '12px 24px', background: '#95a5a6', color: 'white' }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

export default Employees;