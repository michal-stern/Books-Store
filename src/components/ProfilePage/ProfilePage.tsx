import React, { useEffect, useState } from 'react';
import './ProfilePage.scss';
import axios from 'axios';
import { useSelector } from 'react-redux';
import { RootState } from '../../store/store';

interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  isAdmin: boolean;
}

const ProfilePage = () => {
  const currentUser = useSelector((state: RootState) => state.user.currentUser);

  const [formData, setFormData] = useState<User>({
    id: '',
    name: '',
    email: '',
    password: '',
    isAdmin: false
  });

  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    if (currentUser) {
      setFormData(currentUser);
    }
  }, [currentUser]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:3001/users/${formData.id}`, formData);
      setMessage('✅ הפרטים עודכנו בהצלחה!');
    } catch (error) {
      console.error('❌ שגיאה בעדכון המשתמש:', error);
      setMessage('❌ אירעה שגיאה בעת העדכון');
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <h2 className="mb-4 text-center">עריכת פרטי משתמש</h2>

          {message && <div className="alert alert-info text-center">{message}</div>}

          <form onSubmit={handleSubmit} className="shadow p-4 rounded bg-light">
            <div className="mb-3">
              <label htmlFor="name" className="form-label">שם</label>
              <input
                type="text"
                className="form-control"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="email" className="form-label">אימייל</label>
              <input
                type="email"
                className="form-control"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="password" className="form-label">סיסמה</label>
              <input
                type="password"
                className="form-control"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary w-100">
              שמור שינויים
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
