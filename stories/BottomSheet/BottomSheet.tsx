import React from 'react';
import './bottomSheet.css';
import TimesRegular from '../../public/components/General/TimesRegular';
import { Button } from '../Button/Button';

export type BottomSheetProps = {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  bottomSheetText: React.ReactNode;
};

export function BottomSheet({ isOpen, onClose, children, bottomSheetText }: BottomSheetProps) {
  if (!isOpen) return null;

  return (
    <div 
      className={`bottom-sheet-overlay ${isOpen ? 'active' : ''}`}
      onClick={onClose}
    >
      <div 
        className="bottom-sheet"
        onClick={(e: React.MouseEvent<HTMLDivElement>) => e.stopPropagation()}
      >
        <div className="bottom-sheet-header">
          <div onClick={(e: React.MouseEvent<HTMLDivElement>) => e.stopPropagation()}>
            <Button
              variant="icon-only"
              label="Close"
              icon={<TimesRegular width={20} height={20} color="#000274" />}
              onClick={onClose}
              size="small"
              theme="secondary"
              color="navy"
            />
          </div>
        </div>
        <div className="bottom-sheet-content">{children}</div>
      </div>
    </div>
  );
}