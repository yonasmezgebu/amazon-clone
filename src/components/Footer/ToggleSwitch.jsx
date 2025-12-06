import React, { useState } from 'react';
import { FaCheckCircle, FaTimesCircle } from 'react-icons/fa';
import Classes from './Footer.module.css';

function PrivacyToggle() {
  const [enabled, setEnabled] = useState(true);

  return (
    <div className={Classes.toggleContainer}>
      <button
        className={`${Classes.toggleBtn} ${enabled ? Classes.active : ''}`}
        onClick={() => setEnabled(true)}
      >
        <FaCheckCircle />
      </button>
      <button
        className={`${Classes.toggleBtn} ${!enabled ? Classes.active : ''}`}
        onClick={() => setEnabled(false)}
      >
        <FaTimesCircle />
      </button>
    </div>
  );
}

export default PrivacyToggle;
