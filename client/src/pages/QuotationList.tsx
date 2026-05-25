import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

interface Quotation {
  id: string;
  quotationNumber: string;
  quotationDate: string;
  totalAmount: number;
  status: string;
}

function QuotationList() {
  const [quotations, setQuotations] = useState<Quotation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchQuotations();
  }, []);

  const fetchQuotations = async () => {
    try {
      setLoading(true);
      const response = await api.get('/api/quotations');
      setQuotations(response.data.data || []);
    } catch (error) {
      console.error('获取报价单失败:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="page"><p>加载中...</p></div>;
  }

  return (
    <div className="page quotation-list-page">
      <h1>报价单列表</h1>
      <Link to="/quotations/new" className="btn btn-primary">
        新建报价单
      </Link>
      {quotations.length === 0 ? (
        <p>暂无报价单</p>
      ) : (
        <table className="quotations-table">
          <thead>
            <tr>
              <th>报价单号</th>
              <th>报价日期</th>
              <th>总金额</th>
              <th>状态</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            {quotations.map((q) => (
              <tr key={q.id}>
                <td>{q.quotationNumber}</td>
                <td>{new Date(q.quotationDate).toLocaleDateString()}</td>
                <td>¥{q.totalAmount?.toFixed(2) || '0.00'}</td>
                <td>{q.status}</td>
                <td>
                  <Link to={`/quotations/${q.id}`} className="btn-link">
                    编辑
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default QuotationList;