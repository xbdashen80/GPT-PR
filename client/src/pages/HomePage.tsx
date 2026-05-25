import React from 'react';

function HomePage() {
  return (
    <div className="page home-page">
      <h1>欢迎来到防水报价工具</h1>
      <p>这是一个用于管理防水工程项目和生成报价单的工具。</p>
      <div className="features">
        <div className="feature">
          <h3>项目管理</h3>
          <p>创建和管理防水工程项目信息</p>
        </div>
        <div className="feature">
          <h3>报价生成</h3>
          <p>快速生成专业的报价单</p>
        </div>
        <div className="feature">
          <h3>报价历史</h3>
          <p>查看和管理所有历史报价单</p>
        </div>
      </div>
    </div>
  );
}

export default HomePage;