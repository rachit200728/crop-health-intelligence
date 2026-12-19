import { CloudSun, Cloud, CloudRain, Sun, Droplets, Wind, Umbrella } from 'lucide-react';
import './WeatherCard.css';

const current = { temp: 28, condition: 'Partly cloudy' };

const details = [
    { label: 'Humidity', value: '64%', icon: Droplets },
    { label: 'Wind', value: '12 km/h', icon: Wind },
    { label: 'Rain', value: '30%', icon: Umbrella },
];

const forecast = [
    { day: 'Tue', temp: 29, icon: Sun },
    { day: 'Wed', temp: 27, icon: CloudRain },
    { day: 'Thu', temp: 26, icon: CloudRain },
    { day: 'Fri', temp: 28, icon: Cloud },
];

export default function WeatherCard() {
    return (
        <div className="card weather-card">
            <h2>Weather</h2>

            <div className="weather-now">
                <CloudSun size={40} strokeWidth={1.5} />
                <div>
                    <span className="weather-temp">{current.temp}°C</span>
                    <span className="weather-condition">{current.condition}</span>
                </div>
            </div>

            <ul className="weather-details">
                {details.map(({ label, value, icon: Icon }) => (
                    <li key={label}>
                        <Icon size={16} strokeWidth={1.75} />
                        <span className="detail-label">{label}</span>
                        <span className="detail-value">{value}</span>
                    </li>
                ))}
            </ul>

            <div className="weather-forecast">
                {forecast.map(({ day, temp, icon: Icon }) => (
                    <div key={day} className="forecast-day">
                        <span>{day}</span>
                        <Icon size={18} strokeWidth={1.75} />
                        <span className="forecast-temp">{temp}°</span>
                    </div>
                ))}
            </div>
        </div>
    );
}