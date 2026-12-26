import { useEffect, useRef, useState } from 'react';
import UploadArea from '../../components/detection/UploadArea';
import ResultCard from '../../components/detection/ResultCard';
import FieldPicker from '../../components/detection/FieldPicker';
import { analyzeLeaf } from '../../services/detectionService';
import { getFields } from '../../services/fieldService';
import { getErrorMessage } from '../../utils/error';
import type { AnalysisStatus, DetectionResult } from '../../types/detection';
import type { Field } from '../../types/farm';
import './DiseaseDetection.css';

type FieldsStatus = 'loading' | 'ready' | 'error';

export default function DiseaseDetection() {
    const [file, setFile] = useState<File | null>(null);
    const [status, setStatus] = useState<AnalysisStatus>('idle');
    const [result, setResult] = useState<DetectionResult | null>(null);
    const [errorMessage, setErrorMessage] = useState('');
    const [savedTo, setSavedTo] = useState<string | null>(null);
    const [fields, setFields] = useState<Field[]>([]);
    const [fieldsStatus, setFieldsStatus] = useState<FieldsStatus>('loading');
    const [fieldId, setFieldId] = useState<number | null>(null);
    const requestId = useRef(0);

    useEffect(() => {
        let cancelled = false;
        getFields()
            .then((data) => {
                if (cancelled) return;
                setFields(data);
                setFieldsStatus('ready');
            })
            .catch(() => {
                if (cancelled) return;
                setFieldsStatus('error');
            });
        return () => {
            cancelled = true;
        };
    }, []);

    function handleFileChange(next: File | null) {
        requestId.current += 1;
        setFile(next);
        setResult(null);
        setSavedTo(null);
        setErrorMessage('');
        setStatus('idle');
    }

    async function handleAnalyze() {
        if (!file) return;
        requestId.current += 1;
        const id = requestId.current;
        const target = fields.find((f) => f.id === fieldId);
        setErrorMessage('');
        setSavedTo(null);
        setStatus('loading');
        try {
            const data = await analyzeLeaf(file, target?.id);
            if (id !== requestId.current) return;
            setResult(data);
            setSavedTo(target ? target.name : null);
            setStatus('done');
        } catch (err) {
            if (id !== requestId.current) return;
            setErrorMessage(getErrorMessage(err));
            setStatus('error');
        }
    }

    return (
        <div className="detection">
            <FieldPicker fields={fields} status={fieldsStatus} value={fieldId} onChange={setFieldId} />
            <UploadArea file={file} onChange={handleFileChange} />
            <ResultCard
                hasFile={file !== null}
                status={status}
                result={result}
                errorMessage={errorMessage}
                savedTo={savedTo}
                onAnalyze={handleAnalyze}
            />
        </div>
    );
}