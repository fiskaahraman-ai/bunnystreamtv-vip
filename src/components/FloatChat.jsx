'use client';
import { useEffect, useState } from 'react';
import { IcChat, IcX } from './Icons';
import { waLink, wa } from '@/config/site';

export default function FloatChat() {
  const [tip, setTip] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem('bz-tip')) return;
    const t = setTimeout(() => setTip(true), 4000);
    return () => clearTimeout(t);
  }, []);

  const hide = () => {
    setTip(false);
    sessionStorage.setItem('bz-tip', '1');
  };

  return (
    <div className="bz-chat">
      {tip && (
        <div className="bz-chat-tip" role="status">
          <p>Support is awake at every hour. Ask about a trial, a plan or a setup step on WhatsApp.</p>
          <button type="button" onClick={hide} aria-label="Close this note"><IcX width={18} height={18} /></button>
        </div>
      )}
      <a className="bz-chat-btn" href={waLink(wa.general)} target="_blank" rel="noopener noreferrer" aria-label="Chat with BunnyStream TV on WhatsApp">
        <IcChat width={28} height={28} />
      </a>
    </div>
  );
}
