'use client'; 
import React, { useState } from 'react';

const Navigation = ({ currentPage, setCurrentPage }) => {
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'counter', label: 'Counter App' },
    { id: 'todo', label: 'Todo List' },
    { id: 'profile', label: 'User Profile' }
  ];

  return (
    <nav style={{
      backgroundColor: '#2c3e50',
      padding: '1rem',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', gap: '1rem' }}>
        {navItems.map(item => (
          <button
            key={item.id}
            onClick={() => setCurrentPage(item.id)}
            style={{
              backgroundColor: currentPage === item.id ? '#3498db' : 'transparent',
              color: 'white',
              border: 'none',
              padding: '0.5rem 1rem',
              borderRadius: '4px',
              cursor: 'pointer',
              transition: 'background-color 0.3s ease'
            }}
            onMouseOver={(e) => {
              if (currentPage !== item.id) {
                e.target.style.backgroundColor = '#34495e';
              }
            }}
            onMouseOut={(e) => {
              if (currentPage !== item.id) {
                e.target.style.backgroundColor = 'transparent';
              }
            }}
          >
            {item.label}
          </button>
        ))}
      </div>
    </nav>
  );
};