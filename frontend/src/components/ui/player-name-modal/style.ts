import styled from '@emotion/styled';
import { keyframes } from '@emotion/react';

const fadeIn = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`;

const slideUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(30px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`;

export const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(11, 20, 33, 0.75);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  backdrop-filter: blur(8px);
  animation: ${fadeIn} 300ms ease-out;
`;

export const Modal = styled.div`
  background: rgba(255, 255, 255, 0.95);
  border: 2px solid rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(20px);
  border-radius: var(--radius-xl);
  padding: 48px 40px;
  max-width: 480px;
  width: 90%;
  box-shadow: 0 20px 60px rgba(11, 20, 33, 0.3);
  animation: ${slideUp} 400ms cubic-bezier(0.22, 0.7, 0.2, 1);
`;

export const Title = styled.h2`
  font-family: 'AtoZFont', sans-serif;
  font-size: 32px;
  font-weight: 700;
  color: var(--blue-dark);
  text-align: center;
  margin: 0 0 12px 0;
  line-height: 1.3;
`;

export const Description = styled.p`
  font-family: 'AtoZFont', sans-serif;
  font-size: 18px;
  font-weight: 500;
  color: var(--color-text-muted);
  text-align: center;
  margin: 0 0 32px 0;
  line-height: 1.5;
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

export const Input = styled.input`
  font-family: 'AtoZFont', sans-serif;
  font-size: 20px;
  font-weight: 500;
  padding: 16px 20px;
  border: 2px solid var(--blue-light-hover);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  color: var(--color-text);
  text-align: center;
  transition: all var(--transition-normal);
  box-shadow: var(--shadow-sm);

  &::placeholder {
    color: var(--color-text-subtle);
  }

  &:focus {
    outline: none;
    border-color: var(--blue-normal);
    box-shadow: 0 0 0 4px rgba(30, 58, 95, 0.1);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export const ButtonWrapper = styled.div`
  display: flex;
  justify-content: center;
`;
