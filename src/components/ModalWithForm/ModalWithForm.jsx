import { useEffect } from 'react';
import './ModalWithForm.css';

function ModalWithForm({ 
  children, 
  title, 
  name, 
  onClose, 
  isOpen, 
  onSubmit,
  buttonText = "Submit"
}) {
  useEffect(() => {
    if (!isOpen) return;

    const handleEscapeClose = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscapeClose);
    return () => document.removeEventListener('keydown', handleEscapeClose);
  }, [isOpen, onClose]);

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div className="modal" onClick={handleOverlayClick}>
      <div className="modal__container">
        <form className="modal__form" name={name} onSubmit={onSubmit}>
          <button
            className="modal__close"
            type="button"
            onClick={onClose}
            aria-label="Close modal"
          >
            <span className="modal__close-icon" aria-hidden="true"></span>
          </button>
          <h3 className="modal__title">{title}</h3>
          {children}
          <button className="modal__submit" type="submit">
            {buttonText}
          </button>
        </form>
      </div>
    </div>
  );
}

export default ModalWithForm;
