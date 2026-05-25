import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

function QuotationForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    projectName: '',
    clientName: '',
    clientPhone: '',
    address: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // TODO: 调用API保存报价单
      console.log('保存报价单:', formData);
      navigate('/quotations');
    } catch (error) {
      console.error('保存失败:', error);
    }
  };

  return (
    <div className="page quotation-form-page">
      <h1>{id ? '编辑报价单' : '新建报价单'}</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="projectName">项目名称</label>
          <input
            type="text"
            id="projectName"
            name="projectName"
            value={formData.projectName}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="clientName">客户名称</label>
          <input
            type="text"
            id="clientName"
            name="clientName"
            value={formData.clientName}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="clientPhone">客户电话</label>
          <input
            type="tel"
            id="clientPhone"
            name="clientPhone"
            value={formData.clientPhone}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label htmlFor="address">项目地址</label>
          <input
            type="text"
            id="address"
            name="address"
            value={formData.address}
            onChange={handleChange}
          />
        </div>
        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            保存
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate('/quotations')}
          >
            取消
          </button>
        </div>
      </form>
    </div>
  );
}

export default QuotationForm;