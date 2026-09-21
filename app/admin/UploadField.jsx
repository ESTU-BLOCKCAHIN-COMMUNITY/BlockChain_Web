'use client';

import { useState } from 'react';
import { upload } from '@vercel/blob/client';

export default function UploadField({ targetId, accept = 'image/*,video/*', label = 'Dosya seç' }) {
  const [status, setStatus] = useState('idle');
  const [fileName, setFileName] = useState('');

  async function handleChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    setStatus('uploading');
    try {
      const blob = await upload(file.name, file, {
        access: 'public',
        handleUploadUrl: '/api/upload',
      });
      const input = document.getElementById(targetId);
      if (input) {
        input.value = blob.url;
        input.dispatchEvent(new Event('input', { bubbles: true }));
      }
      setStatus('done');
    } catch (err) {
      console.error(err);
      setStatus('error');
    } finally {
      e.target.value = '';
    }
  }

  return (
    <span className="admin-upload">
      <label className="admin-upload-btn">
        {status === 'uploading' ? 'Yükleniyor…' : label}
        <input type="file" accept={accept} onChange={handleChange} disabled={status === 'uploading'} hidden />
      </label>
      {status === 'done' && <span className="admin-upload-status admin-upload-ok">✓ {fileName} yüklendi</span>}
      {status === 'error' && <span className="admin-upload-status admin-upload-err">Yükleme başarısız, tekrar deneyin</span>}
    </span>
  );
}
