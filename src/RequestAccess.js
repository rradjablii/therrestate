import React, { useState } from 'react';

export default function RequestAccess() {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    surname: '',
    email: '',
    monthlyIncome: '',
    phone: '',
  });

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Send data to backend here
    try {
      const response = await fetch('/api/vip-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        alert('Request sent successfully!');
        setIsOpen(false);
        setFormData({ name: '', surname: '', email: '', monthlyIncome: '', phone: '' });
      } else {
        alert('Failed to send request');
      }
    } catch (error) {
      alert('Error sending request');
    }
  };

  return (
    <>
      <button onClick={() => setIsOpen(true)} className="mt-4 px-5 py-2 bg-[#014421] text-[#d4af37] font-semibold rounded-lg hover:bg-[#01351a] transition">Request Access</button>

      {isOpen && (
        <div className="modal-overlay" style={overlayStyle}>
          <div className="modal-content" style={modalStyle}>
            <h2>VIP Listings Access</h2>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <input
                name="name"
                placeholder="Name"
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
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <input
                type="number"
                name="monthlyIncome"
                placeholder="Monthly Income"
                value={formData.monthlyIncome}
                onChange={handleChange}
                required
                min="0"
              />
              <input
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                required
              />
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <button type="submit" className="btn-submit">Submit</button>
                <button type="button" onClick={() => setIsOpen(false)} className="btn-cancel">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

// Basic inline styles to get you started
const overlayStyle = {
  position: 'fixed',
  top: 0, left: 0, right: 0, bottom: 0,
  backgroundColor: 'rgba(0,0,0,0.5)',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  zIndex: 9999,
};

const modalStyle = {
  backgroundColor: '#fff',
  padding: '2rem',
  borderRadius: '8px',
  width: '90%',
  maxWidth: '400px',
  boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
};
