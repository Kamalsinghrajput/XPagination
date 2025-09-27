import { useEffect, useState } from 'react';

const PAGE_SIZE = 10;
const API_URL = 'https://geektrust.s3-ap-southeast-1.amazonaws.com/adminui-problem/members.json';

export default function EmployeeTable() {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error('Network response was not ok');
        return res.json();
      })
      .then((json) => {
        setData(json);
        setLoading(false);
      })
      .catch(() => {
        alert('failed to fetch data');
        setLoading(false);
      });
  }, []);

  const totalPages = Math.ceil(data.length / PAGE_SIZE);
  const startIdx = (page - 1) * PAGE_SIZE;
  const pageData = data.slice(startIdx, startIdx + PAGE_SIZE);

  const handlePrev = () => {
    if (page > 1) setPage(page - 1);
  };
  const handleNext = () => {
    if (page < totalPages) setPage(page + 1);
  };

  return (
    <div>
      <h2 style={{textAlign: 'center', margin: '0.5em 0'}}>Employee Data Table</h2>
      <div style={{overflowX: 'auto'}}>
        <table style={{width: '100%', borderCollapse: 'collapse', margin: 'auto'}}>
          <thead>
            <tr style={{background: '#00916E', color: 'white'}}>
              <th style={{padding: '12px', border: '1px solid #ddd'}}>ID</th>
              <th style={{padding: '12px', border: '1px solid #ddd'}}>Name</th>
              <th style={{padding: '12px', border: '1px solid #ddd'}}>Email</th>
              <th style={{padding: '12px', border: '1px solid #ddd'}}>Role</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={4} style={{textAlign: 'center'}}>Loading...</td></tr>
            ) : (
              pageData.map((emp) => (
                <tr key={emp.id} style={{borderBottom: '1px solid #eee'}}>
                  <td style={{padding: '10px', border: '1px solid #ddd'}}>{emp.id}</td>
                  <td style={{padding: '10px', border: '1px solid #ddd'}}>{emp.name}</td>
                  <td style={{padding: '10px', border: '1px solid #ddd'}}>{emp.email}</td>
                  <td style={{padding: '10px', border: '1px solid #ddd'}}>{emp.role}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '2em', gap: '1em'}}>
        <button
          data-testid="prev-btn"
          onClick={handlePrev}
          disabled={page <= 1}
          style={{
            padding: '0.5em 1.5em',
            background: '#00916E',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: page <= 1 ? 'not-allowed' : 'pointer',
            opacity: page <= 1 ? 0.6 : 1
          }}
        >
          Previous
        </button>
        <span style={{fontWeight: 'bold', fontSize: '1.2em'}}>{page}</span>
        <button
          data-testid="next-btn"
          onClick={handleNext}
          disabled={page >= totalPages}
          style={{
            padding: '0.5em 1.5em',
            background: '#00916E',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: page >= totalPages ? 'not-allowed' : 'pointer',
            opacity: page >= totalPages ? 0.6 : 1
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
}
