import { Toast, ToastContainer } from 'react-bootstrap';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../store/store';
import { clearMessage } from '../../store/messageSlice';
import { useEffect } from 'react';

export default function SystemMessageToast() {
  const message = useSelector((state: RootState) => state.message);
  const dispatch = useDispatch();

  useEffect(() => {
    if (message.text) {
      const timer = setTimeout(() => dispatch(clearMessage()), 3000);
      return () => clearTimeout(timer);
    }
  }, [message, dispatch]);

  if (!message.text) return null;

  return (
    <ToastContainer position="top-end" className="p-3">
      <Toast bg={message.type === 'success' ? 'success' : 'danger'}>
        <Toast.Body className="text-white">{message.text}</Toast.Body>
      </Toast>
    </ToastContainer>
  );
}
