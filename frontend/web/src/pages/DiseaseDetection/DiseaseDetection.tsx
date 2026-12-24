import { useRef, useState } from 'react';
import UploadArea from '../../components/detection/UploadArea';
import ResultCard from '../../components/detection/ResultCard';
import { analyzeLeaf } from '../../services/detectionService';
import { getErrorMessage } from '../../utils/error';
import type { AnalysisStatus, DetectionResult } from '../../types/detection';
import './DiseaseDetection.css';

export default function DiseaseDetection() {
    const [file, setFile] = useState<File | null>(null);
    const [status, setStatus] = useState<AnalysisStatus>('idle');
    const [result, setResult] = useState<DetectionResult | null>(null);
    const [errorMessage, setErrorMessage] = useState('');
    const requestId = useRef(0);

    function handleFileChange(next: File | null) {
        requestId.current += 1;
        setFile(next);
        setResult(null);
        setErrorMessage('');
        setStatus('idle');
    }

    async function handleAnalyze() {
        if (!file) return;
        requestId.current += 1;
        const id = requestId.current;
        setErrorMessage('');
        setStatus('loading');
        try {
            const data = await analyzeLeaf(file);
            if (id !== requestId.current) return;
            setResult(data);
            setStatus('done');
        } catch (err) {
            if (id !== requestId.current) return;
            setErrorMessage(getErrorMessage(err));
            setStatus('error');
        }
    }

    return (
        <div className="detection">
            <UploadArea file={file} onChange={handleFileChange} />
            <ResultCard
                hasFile={file !== null}
                status={status}
                result={result}
                errorMessage={errorMessage}
                onAnalyze={handleAnalyze}
            />
        </div>
    );
}