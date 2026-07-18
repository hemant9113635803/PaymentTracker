import React, { useState } from 'react';
import Chatbot from './Chatbot';
import './Dashboard.css';

function Dashboard() {
  const [activeMenu, setActiveMenu] = useState('overview');

  const metrics = [
    { label: 'Duplicate Payments', value: '145', change: '+12%', trend: 'up', color: '#FF4757' },
    { label: 'Missed Payments', value: '23', change: '-8%', trend: 'down', color: '#FFA502' },
    { label: 'Wrong Payments', value: '58', change: '+16%', trend: 'up', color: '#5352ED' },
    { label: 'Total Trades', value: '12,456', change: '+5%', trend: 'up', color: '#1E90FF' },
    { label: 'Total Amount (USD)', value: '12.45 M', change: '+7%', trend: 'up', color: '#2ED573' },
  ];

  const exceptionDetails = [
    { tradeId: 'TRD12345', tradeType: 'IRS', paymentDate: '15-Jul-2024', amount: '1,000,000', currency: 'USD', paymentType: 'Fixed', interestRate: '2.4500', tenor: '5Y', status: 'Duplicate Payment' },
    { tradeId: 'TRD12346', tradeType: 'FRA', paymentDate: '15-Jul-2024', amount: '500,000', currency: 'EUR', paymentType: 'Floating', interestRate: '3.1200', tenor: '3M', status: 'Incorrect Rate' },
    { tradeId: 'TRD12347', tradeType: 'Swap', paymentDate: '16-Jul-2024', amount: '750,000', currency: 'GBP', paymentType: 'Floating', interestRate: '4.1000', tenor: '6M', status: 'Missed Payment' },
    { tradeId: 'TRD12348', tradeType: 'IRS', paymentDate: '17-Jul-2024', amount: '2,000,000', currency: 'USD', paymentType: 'Fixed', interestRate: '2.7500', tenor: '10Y', status: 'Duplicate Payment' },
  ];

  return (
    <div className="dashboard-container">
      <Chatbot />
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="logo">
            <div className="logo-icon">✓</div>
          </div>
          <h3>DESIGN 1 - EXECUTIVE DASHBOARD</h3>
        </div>

        <nav className="menu">
          <div className={`menu-item ${activeMenu === 'overview' ? 'active' : ''}`} onClick={() => setActiveMenu('overview')}>
            <span className="icon">📊</span>
            <span>Overview</span>
          </div>
          <div className={`menu-item ${activeMenu === 'duplicate' ? 'active' : ''}`} onClick={() => setActiveMenu('duplicate')}>
            <span className="icon">📋</span>
            <span>Duplicate Payments</span>
          </div>
          <div className={`menu-item ${activeMenu === 'missed' ? 'active' : ''}`} onClick={() => setActiveMenu('missed')}>
            <span className="icon">⚠️</span>
            <span>Missed Payments</span>
          </div>
          <div className={`menu-item ${activeMenu === 'wrong' ? 'active' : ''}`} onClick={() => setActiveMenu('wrong')}>
            <span className="icon">❌</span>
            <span>Wrong Payments</span>
          </div>
          <div className={`menu-item ${activeMenu === 'reports' ? 'active' : ''}`} onClick={() => setActiveMenu('reports')}>
            <span className="icon">📄</span>
            <span>Reports</span>
          </div>
          <div className={`menu-item ${activeMenu === 'analytics' ? 'active' : ''}`} onClick={() => setActiveMenu('analytics')}>
            <span className="icon">📈</span>
            <span>Analytics</span>
          </div>
          <div className={`menu-item ${activeMenu === 'data' ? 'active' : ''}`} onClick={() => setActiveMenu('data')}>
            <span className="icon">💾</span>
            <span>Data Management</span>
          </div>
          <div className={`menu-item ${activeMenu === 'settings' ? 'active' : ''}`} onClick={() => setActiveMenu('settings')}>
            <span className="icon">⚙️</span>
            <span>Settings</span>
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Header */}
        <header className="header">
          <h1>Banking Payment Exception Dashboard</h1>
          <div className="header-actions">
            <button className="icon-btn">🔍</button>
            <button className="icon-btn">🔔</button>
            <div className="user-profile">
              <div className="avatar">JD</div>
              <div>
                <div className="user-name">John Doe</div>
                <div className="user-role">Operations</div>
              </div>
            </div>
          </div>
        </header>

        {/* Metrics Cards */}
        <section className="metrics-section">
          {metrics.map((metric, idx) => (
            <div key={idx} className="metric-card">
              <div className="metric-label">{metric.label}</div>
              <div className="metric-value" style={{ color: metric.color }}>
                {metric.value}
              </div>
              <div className="metric-change">
                <span className={metric.trend === 'up' ? 'up' : 'down'}>
                  {metric.trend === 'up' ? '↑' : '↓'} {metric.change}
                </span>
                <span className="vs-last">vs last 7 days</span>
              </div>
            </div>
          ))}
        </section>

        {/* Filters */}
        <section className="filters-section">
          <div className="filter-group">
            <label>Trade Type</label>
            <select>
              <option>All</option>
              <option>IRS</option>
              <option>FRA</option>
              <option>Swap</option>
            </select>
          </div>
          <div className="filter-group">
            <label>Currency</label>
            <select>
              <option>All</option>
              <option>USD</option>
              <option>EUR</option>
              <option>GBP</option>
            </select>
          </div>
          <div className="filter-group">
            <label>Payment Type</label>
            <select>
              <option>All</option>
              <option>Fixed</option>
              <option>Floating</option>
            </select>
          </div>
          <div className="filter-group">
            <label>Pay Cycle</label>
            <select>
              <option>All</option>
              <option>Monthly</option>
              <option>Quarterly</option>
            </select>
          </div>
          <div className="filter-group">
            <label>Date Range</label>
            <input type="text" placeholder="01-Jul-2024 - 18-Jul-2024" />
          </div>
          <div className="filter-group">
            <label>Status</label>
            <select>
              <option>All</option>
              <option>Open</option>
              <option>Closed</option>
            </select>
          </div>
          <input type="text" className="search-input" placeholder="Search Trade ID..." />
        </section>

        {/* Charts Section */}
        <section className="charts-section">
          {/* Exceptions by Category */}
          <div className="chart-card">
            <h3>Exceptions by Category</h3>
            <div className="donut-chart">
              <svg viewBox="0 0 120 120" className="donut-svg">
                <circle cx="60" cy="60" r="45" fill="none" stroke="#FF4757" strokeWidth="20" strokeDasharray="56.5 150.8" />
                <circle cx="60" cy="60" r="45" fill="none" stroke="#FFA502" strokeWidth="20" strokeDasharray="25.2 150.8" strokeDashoffset="-56.5" />
                <circle cx="60" cy="60" r="45" fill="none" stroke="#5352ED" strokeWidth="20" strokeDasharray="69.1 150.8" strokeDashoffset="-81.7" />
              </svg>
              <div className="chart-legend">
                <div><span className="dot" style={{background: '#FF4757'}}></span> Duplicate Payments 145 (80%)</div>
                <div><span className="dot" style={{background: '#FFA502'}}></span> Missed Payments 23 (10%)</div>
                <div><span className="dot" style={{background: '#5352ED'}}></span> Wrong Payments 58 (30%)</div>
              </div>
            </div>
          </div>

          {/* Exceptions Trend */}
          <div className="chart-card">
            <h3>Exceptions Trend (Last 30 Days)</h3>
            <div className="line-chart">
              <svg viewBox="0 0 400 200" className="trend-svg">
                {/* Grid lines */}
                <line x1="0" y1="150" x2="400" y2="150" stroke="#e0e0e0" strokeWidth="1" />
                <line x1="0" y1="100" x2="400" y2="100" stroke="#e0e0e0" strokeWidth="1" />
                <line x1="0" y1="50" x2="400" y2="50" stroke="#e0e0e0" strokeWidth="1" />
                
                {/* Duplicate line */}
                <polyline points="10,120 40,100 70,110 100,80 130,90 160,60 190,75 220,50 250,65 280,40 310,55 340,45 370,35" 
                  fill="none" stroke="#FF4757" strokeWidth="2" />
                
                {/* Missed line */}
                <polyline points="10,150 40,135 70,140 100,130 130,125 160,115 190,120 220,110 250,105 280,100 310,95 340,90 370,85" 
                  fill="none" stroke="#FFA502" strokeWidth="2" />
                
                {/* Wrong line */}
                <polyline points="10,160 40,155 70,150 100,145 130,140 160,135 190,130 220,125 250,120 280,115 310,110 340,105 370,100" 
                  fill="none" stroke="#5352ED" strokeWidth="2" />
                
                {/* X axis labels */}
                <text x="10" y="190" fontSize="10" fill="#666">15 Jun</text>
                <text x="190" y="190" fontSize="10" fill="#666">02 Jul</text>
                <text x="370" y="190" fontSize="10" fill="#666">18 Jul</text>
              </svg>
              <div className="chart-legend">
                <div><span className="dot" style={{background: '#FF4757'}}></span> Duplicate</div>
                <div><span className="dot" style={{background: '#FFA502'}}></span> Missed</div>
                <div><span className="dot" style={{background: '#5352ED'}}></span> Wrong</div>
              </div>
            </div>
          </div>

          {/* Exceptions by Currency */}
          <div className="chart-card">
            <h3>Exceptions by Currency</h3>
            <div className="bar-chart">
              <svg viewBox="0 0 300 200" className="bar-svg">
                {/* Y axis labels */}
                <text x="5" y="20" fontSize="10" fill="#666">80</text>
                <text x="5" y="70" fontSize="10" fill="#666">60</text>
                <text x="5" y="120" fontSize="10" fill="#666">40</text>
                <text x="5" y="170" fontSize="10" fill="#666">0</text>

                {/* Bars */}
                <rect x="40" y="60" width="30" height="110" fill="#FF4757" />
                <rect x="80" y="95" width="30" height="75" fill="#5352ED" />
                <rect x="120" y="105" width="30" height="65" fill="#1E90FF" />
                <rect x="160" y="125" width="30" height="45" fill="#2ED573" />
                <rect x="200" y="145" width="30" height="25" fill="#999" />

                {/* X axis labels */}
                <text x="50" y="190" fontSize="10" fill="#666" textAnchor="middle">USD</text>
                <text x="95" y="190" fontSize="10" fill="#666" textAnchor="middle">EUR</text>
                <text x="135" y="190" fontSize="10" fill="#666" textAnchor="middle">GBP</text>
                <text x="175" y="190" fontSize="10" fill="#666" textAnchor="middle">JPY</text>
                <text x="215" y="190" fontSize="10" fill="#666" textAnchor="middle">Other</text>
              </svg>
            </div>
          </div>
        </section>

        {/* Exception Details Table */}
        <section className="table-section">
          <h3>Exception Details</h3>
          <div className="table-container">
            <table className="details-table">
              <thead>
                <tr>
                  <th>TradeID</th>
                  <th>Trade Type</th>
                  <th>Payment Date</th>
                  <th>Payment Amount</th>
                  <th>Currency</th>
                  <th>Payment Type</th>
                  <th>Interest Rate</th>
                  <th>Tenor</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {exceptionDetails.map((row, idx) => (
                  <tr key={idx}>
                    <td>{row.tradeId}</td>
                    <td>{row.tradeType}</td>
                    <td>{row.paymentDate}</td>
                    <td>{row.amount}</td>
                    <td>{row.currency}</td>
                    <td>{row.paymentType}</td>
                    <td>{row.interestRate}</td>
                    <td>{row.tenor}</td>
                    <td><span className={`status ${row.status.replace(/\s+/g, '-').toLowerCase()}`}>{row.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Investigation / User Input */}
        <section className="investigation-section">
          <h3>Investigation / User Input</h3>
          <div className="form-group">
            <label>Category</label>
            <select>
              <option>Select Category</option>
              <option>Duplicate Payment</option>
              <option>Missed Payment</option>
              <option>Wrong Amount</option>
            </select>
          </div>
          <div className="form-group">
            <label>Input Type</label>
            <select>
              <option>Select Input Type</option>
              <option>Correction</option>
              <option>Investigation</option>
              <option>Resolution</option>
            </select>
          </div>
          <div className="form-group">
            <label>Comments</label>
            <textarea placeholder="Enter your comments..."></textarea>
          </div>
          <div className="form-actions">
            <button className="btn-secondary">Clear</button>
            <button className="btn-primary">Save</button>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
