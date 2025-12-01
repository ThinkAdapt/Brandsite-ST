import * as React from 'react';
import { useState, InputHTMLAttributes, SVGProps } from 'react';
import './input.css';
import CheckCircleFilled from '../../public/components/General/CheckCircleFilled';
import TimesCircleFilled from '../../public/components/General/TimesCircleFilled';
import TriangleExclamationFilled from '../../public/components/SignAndControls/TriangleExclamationFilled';
import UserFilled from '../../public/components/UsersAndPeople/UserFilled';

type ValidationResult = {
  isValid: boolean;
  messages?: string[];
  type: 'success' | 'warning' | 'error';
};

export type SvgIcon = React.ComponentType<SVGProps<SVGSVGElement>>;

export type InputProps = {
  variant?: 'textOnly' | 'iconLeft' | 'password';
  state?: 'default' | 'hover' | 'focused' | 'active' | 'readOnly' | 'disabled';
  iconLeft?: SvgIcon;
  iconEyeOpen?: SvgIcon;
  iconEyeClosed?: SvgIcon;
  label?: string;
  floatingLabel?: string;
  validate?: (value: string) => ValidationResult;
} & InputHTMLAttributes<HTMLInputElement>;

export function Input({
  variant = 'textOnly',
  state = 'default',
  iconLeft,
  iconEyeOpen,
  iconEyeClosed,
  label,
  floatingLabel,
  validate,
  ...props
}: InputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [hasValue, setHasValue] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [validationResult, setValidationResult] = useState<ValidationResult | null>(null);

  const displayLabel = (isFocused || hasValue) && floatingLabel ? floatingLabel : label;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setHasValue(value.length > 0);

    if (validate) {
      const result = validate(value);
      setValidationResult(result);
    }

    props.onChange?.(e);
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const value = e.target.value.trim();
    setHasValue(value.length > 0);
    setIsFocused(false);
  };

  const togglePasswordVisibility = () => {
    setIsPasswordVisible((prev) => !prev);
  };

  const IconEye = isPasswordVisible ? iconEyeOpen : iconEyeClosed;

  return (
    <div
      className={`input-container ${variant} ${state} ${isFocused || hasValue ? 'active has-value' : ''}`}
    >
      <div className="input-wrapper">
        <div className="input-box">
          {variant === 'iconLeft' && iconLeft && (
            <UserFilled className="input-icon left" color={'#7D7D7D'} />
          )}

          <input
            className={`input-field ${variant === 'iconLeft' ? 'has-left-icon' : ''} ${
              variant === 'password' ? 'has-right-icon' : ''
            }`}
            type={variant === 'password' && !isPasswordVisible ? 'password' : 'text'}
            disabled={state === 'disabled'}
            readOnly={state === 'readOnly'}
            onFocus={() => setIsFocused(true)}
            onBlur={handleBlur}
            onChange={handleChange}
            placeholder=" "
            {...props}
          />
          <label className={`floating-label ${variant === 'iconLeft' ? 'label-with-icon' : ''}`}>
            {displayLabel}
          </label>
          {variant === 'password' && IconEye && (
            <IconEye
              className="input-icon right"
              onClick={togglePasswordVisibility}
              style={{
                cursor: 'pointer',
                pointerEvents: 'auto',
                color: '#7D7D7D',
              }}
            />
          )}
        </div>

        {validationResult?.messages && variant === 'password' && (
          <div className={`input-message ${validationResult.type}`}>
            {validationResult.messages.map((msg, index) => (
              <div key={index} className="input-message-item">
                {validationResult.type === 'error' && (
                  <TimesCircleFilled className="input-message-icon" color={'#EC1F33'} />
                )}
                {validationResult.type === 'warning' && (
                  <TriangleExclamationFilled className="input-message-icon" color={'#FDB718'} />
                )}
                {validationResult.type === 'success' && (
                  <CheckCircleFilled className="input-message-icon" color={'#1EAE4F'} />
                )}
                <p className="input-message-text">{msg}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}