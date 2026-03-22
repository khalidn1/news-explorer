import { useState } from 'react';
import ModalWithForm from '../ModalWithForm/ModalWithForm';
import '../LoginModal/LoginModal.css';

function RegisterModal({ isOpen, onClose, onSwitchToLogin }) {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    username: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Implement registration logic in Stage 1.2
    console.log('Registration attempt:', formData);
    onClose();
  };

  return (
    <ModalWithForm
      title="Sign up"
      name="register"
      isOpen={isOpen}
      onClose={onClose}
      onSubmit={handleSubmit}
      buttonText="Sign up"
    >
      <label className="modal__label">
        Email
        <input
          className="modal__input"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleInputChange}
          placeholder="Enter email"
          required
        />
      </label>
      
      <label className="modal__label">
        Password
        <input
          className="modal__input"
          type="password"
          name="password"
          value={formData.password}
          onChange={handleInputChange}
          placeholder="Enter password"
          required
          minLength={6}
        />
      </label>

      <label className="modal__label">
        Username
        <input
          className="modal__input"
          type="text"
          name="username"
          value={formData.username}
          onChange={handleInputChange}
          placeholder="Enter your username"
          required
          minLength={2}
        />
      </label>

      <div className="modal__footer">
        <p className="modal__footer-text">
          or{' '}
          <button
            type="button"
            className="modal__footer-link"
            onClick={onSwitchToLogin}
          >
            Sign in
          </button>
        </p>
      </div>
    </ModalWithForm>
  );
}

export default RegisterModal;
