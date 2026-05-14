import { useState } from 'react';
import Button from '@/components/ui/button';
import * as S from './style';

interface PlayerNameModalProps {
  isOpen: boolean;
  onSubmit: (name: string) => void;
}

export default function PlayerNameModal({ isOpen, onSubmit }: PlayerNameModalProps) {
  const [name, setName] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onSubmit(name.trim());
    }
  };

  return (
    <S.Overlay>
      <S.Modal>
        <S.Title>게임을 시작하기 전에</S.Title>
        <S.Description>당신의 이름을 알려주세요!</S.Description>
        
        <S.Form onSubmit={handleSubmit}>
          <S.Input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="이름을 입력하세요"
            maxLength={20}
            autoFocus
          />
          
          <S.ButtonWrapper>
            <Button
              text="게임 시작"
              variant="confirm"
              width="160px"
              height="48px"
              fontFamily='"AtoZFont", sans-serif'
              type="submit"
              disabled={!name.trim()}
            />
          </S.ButtonWrapper>
        </S.Form>
      </S.Modal>
    </S.Overlay>
  );
}
