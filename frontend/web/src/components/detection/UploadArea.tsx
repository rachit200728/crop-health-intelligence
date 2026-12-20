import { useEffect, useRef, useState } from 'react';
import type { DragEvent } from 'react';
import { ImagePlus, X } from 'lucide-react';
import './UploadArea.css';

const MAX_MB = 5;

interface UploadAreaProps {
    file: File | null;
    onChange: (file: File | null) => void;
}

export default function UploadArea({ file, onChange }: UploadAreaProps) {
    const inputRef = useRef<HTMLInputElement>(null);
    const [dragging, setDragging] = useState(false);
    const [error, setError] = useState('');
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);

    useEffect(() => {
        if (!file) {
            setPreviewUrl(null);
            return;
        }
        const url = URL.createObjectURL(file);
        setPreviewUrl(url);
        return () => URL.revokeObjectURL(url);
    }, [file]);

    function handleFile(f: File | undefined) {
        if (!f) return;
        if (!f.type.startsWith('image/')) {
            setError('Please choose an image file (JPG or PNG).');
            return;
        }
        if (f.size > MAX_MB * 1024 * 1024) {
            setError(`Image must be under ${MAX_MB} MB.`);
            return;
        }
        setError('');
        onChange(f);
    }

    function handleDrop(e: DragEvent<HTMLDivElement>) {
        e.preventDefault();
        setDragging(false);
        handleFile(e.dataTransfer.files[0]);
    }

    function handleRemove() {
        if (inputRef.current) inputRef.current.value = '';
        setError('');
        onChange(null);
    }

    return (
        <div className="card upload-card">
            <h2>Upload leaf photo</h2>

            {previewUrl ? (
                <div className="preview">
                    <img src={previewUrl} alt="Selected leaf" />
                    <button className="preview-remove" onClick={handleRemove} aria-label="Remove photo">
                        <X size={16} />
                    </button>
                </div>
            ) : (
                <div
                    className={dragging ? 'dropzone dragging' : 'dropzone'}
                    role="button"
                    tabIndex={0}
                    onClick={() => inputRef.current?.click()}
                    onKeyDown={(e) => e.key === 'Enter' && inputRef.current?.click()}
                    onDragOver={(e) => {
                        e.preventDefault();
                        setDragging(true);
                    }}
                    onDragLeave={() => setDragging(false)}
                    onDrop={handleDrop}
                >
                    <span className="dropzone-icon">
                        <ImagePlus size={22} strokeWidth={1.5} />
                    </span>
                    <p className="dropzone-title">Drop a photo here, or click to browse</p>
                    <p className="dropzone-hint">JPG or PNG, up to {MAX_MB} MB</p>
                </div>
            )}

            {error && <p className="upload-error">{error}</p>}
            {file && <p className="file-name">{file.name}</p>}

            <input
                ref={inputRef}
                type="file"
                accept="image/*"
                hidden
                onChange={(e) => handleFile(e.target.files?.[0])}
            />
        </div>
    );
}