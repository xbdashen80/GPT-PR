import React from 'react';
import { Link } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
}

function Layout({ children }: LayoutProps) {
  return (
    <div className="app-container">
      <nav className="navbar">
        <div className="navbar-brand">
          <Link to="/">防水报价工具</Link>
        </div>
        <ul className="navbar-menu">
          <li><Link to="/">首页</Link></li>
          <li><Link to="/quotations">报价单</Link></li>
          <li><Link to="/quotations/new">新建报价</Link></li>
        </ul>
      </nav>
      <main className="main-content">
        {children}
      </main>
      <footer className="footer">
        <p>&copy; 2024 防水报价工具. 保留所有权利。</p>
      </footer>
    </div>
  );
}

export default Layout;