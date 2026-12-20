import { useRef, useState } from 'react';
import UploadArea from '../../components/detection/UploadArea';
import ResultCard from '../../components/detection/ResultCard';
import { analyzeLeaf } from '../../services/detectionService';
import type { AnalysisStatus, DetectionResult } from '../../types/detection';
import './DiseaseDetection.css';

export default function DiseaseDetection() {
    const [file, setFile] = useState<File | null>(null);
    const [status, setStatus] = useState<AnalysisStatus>('idle');
    const [result, setResult] = useState<DetectionResult | null>(null);
    const requestId = useRef(0);

    function handleFileChange(next: File | null) {
        requestId.current += 1;
        setFile(next);
        setResult(null);
        setStatus('idle');
    }

    async function handleAnalyze() {
        if (!file) return;
        requestId.current += 1;
        const id = requestId.current;
        setStatus('loading');
        try {
            const data = await analyzeLeaf(file);
            if (id !== requestId.current) return;
            setResult(data);
            setStatus('done');
        } catch {
            if (id !== requestId.current) return;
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
                onAnalyze={handleAnalyze}
            />
        </div>
    );
}