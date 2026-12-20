import { useState } from 'react';
import UploadArea from '../../components/detection/UploadArea';
import './DiseaseDetection.css';

export default function DiseaseDetection() {
    const [file, setFile] = useState<File | null>(null);

    return (
        <div className="detection">
            <UploadArea file={file} onChange={setFile} />

            <div className="card result-empty">
                <h2>Result</h2>
                <p>
                    {file
                        ? 'Photo ready. Analysis comes in the next step.'
                        : 'Upload a leaf photo to see the detected disease, confidence and recommended action.'}
                </p>
            </div>
        </div>
    );
}