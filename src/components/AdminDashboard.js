import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { onValue } from 'firebase/database';
import { binRef } from '../service/firebase';
import { Line } from 'react-chartjs-2';
import './AdminDashboard.css';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler
} from 'chart.js';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler
);

function AdminDashboard({ setIsAdminAuthenticated }) {
    const [currentStatus, setCurrentStatus] = useState(null);
    const [historyData, setHistoryData] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const unsubscribe = onValue(binRef, (snapshot) => {
            const data = snapshot.val();
            if (data) {
                const readings = data.readings;
                const timestamps = Object.keys(readings).sort();
                const latestTimestamp = timestamps[timestamps.length - 1];
                const latestReadingKey = Object.keys(readings[latestTimestamp])[0];
                const latestReading = readings[latestTimestamp][latestReadingKey];

                setCurrentStatus({
                    ...latestReading,
                    timestamp: formatFullTimestamp(latestTimestamp),
                    shortTimestamp: formatShortTimestamp(latestTimestamp)
                });

                const history = timestamps.map(timestamp => {
                    const readingKey = Object.keys(readings[timestamp])[0];
                    return {
                        timestamp: parseFirebaseTimestamp(timestamp),
                        fullness: readings[timestamp][readingKey].fullness
                    };
                });

                setHistoryData(history);
            }
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    // Parse Firebase timestamp with hyphens
    const parseFirebaseTimestamp = (timestamp) => {
        const fixedTimestamp = timestamp.replace(/(\d{2})-(\d{2})-(\d{2})$/, '$1:$2:$3');
        return new Date(fixedTimestamp.replace('T', ' '));
    };

    // Format for full date display
    const formatFullTimestamp = (timestamp) => {
        const date = parseFirebaseTimestamp(timestamp);
        return date.toLocaleString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
    };

    // Format for chart display (short time)
    const formatShortTimestamp = (timestamp) => {
        const date = parseFirebaseTimestamp(timestamp);
        return date.toLocaleString('en-US', {
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const getStatusClass = (fullness) => {
        if (fullness > 75) return 'danger';
        if (fullness > 50) return 'warning';
        return 'ok';
    };

    const getStatusLabel = (fullness) => {
        if (fullness > 75) return 'Full';
        if (fullness > 50) return 'Half Full';
        return 'Good';
    };

    const chartData = {
        labels: historyData.map(item => item.timestamp.toLocaleTimeString()),
        datasets: [
            {
                label: 'Bin Fullness %',
                data: historyData.map(item => item.fullness),
                borderColor: '#166088',
                backgroundColor: 'rgba(22, 96, 136, 0.1)',
                tension: 0.4,
                fill: true,
                pointBackgroundColor: '#166088',
                pointBorderColor: '#fff',
                pointHoverRadius: 5,
                pointHoverBackgroundColor: '#166088',
                pointHoverBorderColor: '#fff',
                pointHitRadius: 10,
                pointBorderWidth: 2
            },
        ],
    };

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'top',
            },
            tooltip: {
                mode: 'index',
                intersect: false,
                callbacks: {
                    title: function(context) {
                        const index = context[0].dataIndex;
                        const date = historyData[index].timestamp;
                        return date.toLocaleString('en-US', {
                            weekday: 'short',
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                        });
                    }
                }
            },
        },
        scales: {
            y: {
                beginAtZero: true,
                max: 100,
                ticks: {
                    callback: function(value) {
                        return value + '%';
                    }
                }
            },
            x: {
                grid: {
                    display: false
                },
                ticks: {
                    callback: function(value, index) {
                        if (index === 0 ||
                            index === Math.floor(this.chart.data.labels.length/2) ||
                            index === this.chart.data.labels.length-1) {
                            const date = historyData[index].timestamp;
                            return date.toLocaleString('en-US', {
                                month: 'short',
                                day: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                            });
                        }
                        return '';
                    }
                }
            }
        },
        interaction: {
            mode: 'nearest',
            axis: 'x',
            intersect: false
        }
    };

    const handleLogout = () => {
        setIsAdminAuthenticated(false);
        navigate('/');
    };

    if (loading) {
        return (
            <div className="loading">
                <div className="spinner"></div>
                <p>Loading bin data...</p>
            </div>
        );
    }

    return (
        <div className="container">
            <header style={{
                background: 'linear-gradient(135deg, #003087 0%, #005b9f 100%)',
                color: '#fff',
                padding: '20px 0',
                boxShadow: '0 2px 15px rgba(0, 0, 0, 0.1)'
            }}>
                <div className="container max-w-6xl mx-auto px-5">
                    <div className="flex justify-between items-center px-5">
                        <h1 className="text-2xl font-bold tracking-tight">
                            Smart<span style={{ color: '#85B5DC' }}>Waste</span> Management System
                        </h1>
                        <nav>
                            <ul className="flex">
                                <li>
                                    <button
                                        onClick={handleLogout}
                                        className="text-white no-underline font-medium px-4 py-2 rounded-md bg-blue-600 hover:bg-blue-500"
                                    >
                                        Logout
                                    </button>
                                </li>
                            </ul>
                        </nav>
                    </div>
                </div>
            </header>
            <header className="header">
                <h1>Smart Waste Bin Monitoring</h1>
                <p>Real-time tracking of bin status and historical data</p>
            </header>

            <div className="dashboard">
                {currentStatus && (
                    <div className={`status-card ${getStatusClass(currentStatus.fullness)}`}>
                        <div className="status-header">
                            <h2 className="status-title">Current Status</h2>
                            <span className={`status-badge badge-${getStatusClass(currentStatus.fullness)}`}>
                                {getStatusLabel(currentStatus.fullness)}
                            </span>
                        </div>

                        <div className="status-meta">
                            <p className="full-date">{currentStatus.timestamp}</p>
                            <p className="time-ago">Last updated just now</p>
                        </div>

                        <div className="status-grid">
                            <div className="status-item">
                                <span className="status-label">Fullness Level</span>
                                <span className="status-value">
                                    {currentStatus.fullness}
                                    <span className="unit">%</span>
                                </span>
                            </div>

                            <div className="status-item">
                                <span className="status-label">Current Weight</span>
                                <span className="status-value">
                                    {currentStatus.weight.toFixed(1)}
                                    <span className="unit">kg</span>
                                </span>
                            </div>

                            <div className="status-item">
                                <span className="status-label">Empty Space</span>
                                <span className="status-value">
                                    {currentStatus.distance.toFixed(1)}
                                    <span className="unit">cm</span>
                                </span>
                            </div>

                            <div className="status-item">
                                <span className="status-label">Fill Status</span>
                                <span className="status-value">
                                    {100 - currentStatus.fullness}
                                    <span className="unit">% remaining</span>
                                </span>
                            </div>
                        </div>
                    </div>
                )}

                <div className="chart-container">
                    <div className="chart-header">
                        <h2 className="chart-title">Fullness History</h2>
                        <p className="chart-description">
                            Trend over time - {historyData.length > 0 ?
                            `From ${historyData[0].timestamp.toLocaleDateString()} to ${historyData[historyData.length-1].timestamp.toLocaleDateString()}` :
                            'No history available'}
                        </p>
                    </div>
                    <div style={{ height: '400px' }}>
                        <Line data={chartData} options={chartOptions} />
                    </div>
                </div>
            </div>

            <footer className="footer">
                <p>Smart Waste Monitoring System • {new Date().getFullYear()}</p>
                {currentStatus && (
                    <p className="data-info">
                        Data current as of {currentStatus.timestamp}
                    </p>
                )}
            </footer>
        </div>
    );
}

export default AdminDashboard;