import type { DetectionResult } from '../types/detection';

const samples: DetectionResult[] = [
    {
        disease: 'Leaf blight',
        crop: 'Wheat',
        confidence: 92,
        severity: 'high',
        description: 'Brown, elongated lesions that spread quickly in warm, humid weather.',
        actions: [
            'Remove and destroy heavily infected leaves',
            'Apply a recommended fungicide within 48 hours',
            'Avoid overhead irrigation',
        ],
    },
    {
        disease: 'Powdery mildew',
        crop: 'Wheat',
        confidence: 81,
        severity: 'medium',
        description: 'White powdery patches on the leaf surface, usually in cool, dry-day conditions.',
        actions: [
            'Improve air flow between plants',
            'Monitor neighbouring plants for 5 to 7 days',
            'Apply a sulphur-based treatment if it spreads',
        ],
    },
    {
        disease: 'Healthy leaf',
        crop: 'Wheat',
        confidence: 96,
        severity: 'low',
        description: 'No visible signs of disease on this leaf.',
        actions: ['Continue routine monitoring', 'Keep a regular irrigation schedule'],
    },
];

export async function analyzeLeaf(_file: File): Promise<DetectionResult> {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    return samples[Math.floor(Math.random() * samples.length)];
}