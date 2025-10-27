import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import { onValue, ref, update, remove } from 'firebase/database';
import { database } from '../service/firebase';
import './CollectorDashboard.css';
import {
    FiAlertTriangle,
    FiCheckCircle,
    FiMapPin,
    FiClock,
    FiTrash2,
    FiBarChart2,
    FiRefreshCw,
    FiPackage,
    FiTrendingUp,
    FiCalendar,
    FiInfo
} from 'react-icons/fi';

const CollectorDashboard = ({ setIsUserAuthenticated }) => { // Use the correct prop name
    const [fullBins, setFullBins] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [lastUpdated, setLastUpdated] = useState(null);
    const [timeSinceUpdate, setTimeSinceUpdate] = useState('just now');
    const navigate = useNavigate(); // Define navigate using useNavigate

    useEffect(() => {
        const fetchBins = () => {
            const binsRef = ref(database, '/');
            onValue(binsRef, (snapshot) => {
                try {
                    const binsData = snapshot.val();
                    const updateTime = new Date();
                    setLastUpdated(updateTime.toLocaleString());
                    updateTimeSinceUpdate(updateTime);

                    if (!binsData) {
                        setFullBins([]);
                        setLoading(false);
                        return;
                    }

                    const fullBinsList = Object.keys(binsData).reduce((acc, binId) => {
                        const bin = binsData[binId];
                        if (bin.readings) {
                            const timestamps = Object.keys(bin.readings).sort();
                            const latestTimestamp = timestamps[timestamps.length - 1];
                            const latestReadingKey = Object.keys(bin.readings[latestTimestamp])[0];
                            const latestReading = bin.readings[latestTimestamp][latestReadingKey];

                            if (latestReading.fullness > 75) {
                                acc.push({
                                    id: binId,
                                    readingKey: latestReadingKey,
                                    timestamp: latestTimestamp,
                                    fullness: latestReading.fullness,
                                    distance: latestReading.distance,
                                    weight: latestReading.weight,
                                    location: bin.metadata?.location || 'Location not specified',
                                    capacity: bin.metadata?.capacity_kg || 'N/A',
                                    lastUpdated: formatFullTimestamp(latestTimestamp),
                                    lastCollected: bin.metadata?.lastCollected ?
                                        formatFullDate(bin.metadata.lastCollected) : 'Never collected',
                                    lastCollectedShort: bin.metadata?.lastCollected ?
                                        formatShortDate(bin.metadata.lastCollected) : 'Never'
                                });
                            }
                        }
                        return acc;
                    }, []);

                    setFullBins(fullBinsList.sort((a, b) => b.fullness - a.fullness));
                    setLoading(false);
                } catch (err) {
                    setError(err.message);
                    setLoading(false);
                }
            });
        };

        const updateTimeSinceUpdate = (updateTime) => {
            const now = new Date();
            const diffInSeconds = Math.floor((now - updateTime) / 1000);

            if (diffInSeconds < 60) {
                setTimeSinceUpdate('just now');
            } else if (diffInSeconds < 3600) {
                setTimeSinceUpdate(`${Math.floor(diffInSeconds / 60)} minutes ago`);
            } else if (diffInSeconds < 86400) {
                setTimeSinceUpdate(`${Math.floor(diffInSeconds / 3600)} hours ago`);
            } else {
                setTimeSinceUpdate(`${Math.floor(diffInSeconds / 86400)} days ago`);
            }
        };

        fetchBins();
        const interval = setInterval(() => updateTimeSinceUpdate(new Date(lastUpdated)), 60000);
        return () => clearInterval(interval);
    }, [lastUpdated]);

    const formatFullTimestamp = (timestamp) => {
        const fixedTimestamp = timestamp.replace(/(\d{2})-(\d{2})-(\d{2})$/, '$1:$2:$3');
        const date = new Date(fixedTimestamp.replace('T', ' '));
        return date.toLocaleString('en-US', {
            weekday: 'short',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
    };

    const formatFullDate = (isoString) => {
        const date = new Date(isoString);
        return date.toLocaleString('en-US', {
            weekday: 'short',
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const formatShortDate = (isoString) => {
        const date = new Date(isoString);
        return date.toLocaleString('en-US', {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const handleRefresh = () => {
        setLoading(true);
        setTimeout(() => setLoading(false), 500);
    };

    const handleMarkAsCollected = async (binId, readingKey, timestamp) => {
        try {
            const updates = {};
            updates[`/${binId}/metadata/lastCollected`] = new Date().toISOString();

            await remove(ref(database, `/${binId}/readings/${timestamp}/${readingKey}`));
            await update(ref(database), updates);

            setFullBins(prev => prev.filter(bin => bin.id !== binId));
        } catch (err) {
            setError('Failed to update collection status: ' + err.message);
            console.error(err);
        }
    };

    const handleLogout = () => {
        setIsUserAuthenticated(false); // Use the correct prop
        navigate('/'); // Use the navigate function
    };

    if (loading) {
        return (
            <div className="loading">
                <div className="spinner"></div>
                <p>Loading bin data...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="error-container">
                <div className="error-content">
                    <FiAlertTriangle className="error-icon" />
                    <h2>Error Loading Data</h2>
                    <p>{error}</p>
                    <div className="error-actions">
                        <button className="retry-btn" onClick={() => window.location.reload()}>
                            <FiRefreshCw /> Retry
                        </button>
                        <button className="report-btn" onClick={() => window.open('mailto:support@wastemanagement.com')}>
                            <FiInfo /> Report Issue
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="collector-container">
            <header style={{
                background: 'linear-gradient(135deg, #003087 0%, #005b9f 100%)',
                color: '#fff',
                padding: '20px 0',
                boxShadow: '0 2px 15px rgba(0, 0, 0, 0.1)',
                marginBottom: '20px'  // ✅ JUST THIS LINE ADDED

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
            <header className="collector-header">
                <div className="header-content">
                    <h1>
                        <FiPackage className="header-icon" />
                        Waste Collection Dashboard
                    </h1>
                    <div className="header-subtext">
                        <p className="subtitle">
                            {fullBins.length > 0 ?
                                `${fullBins.length} bins require immediate attention` :
                                'All bins at acceptable levels'}
                        </p>
                        <div className="update-info">
                            <FiClock className="update-icon" />
                            <span>Last updated: {lastUpdated} ({timeSinceUpdate})</span>
                        </div>
                    </div>
                </div>
                <button className="refresh-btn" onClick={handleRefresh}>
                    <FiRefreshCw /> Refresh Data
                </button>
            </header>

            {fullBins.length === 0 ? (
                <div className="empty-state">
                    <div className="empty-content">
                        <FiCheckCircle className="success-icon" />
                        <h2>All bins are at optimal levels</h2>
                        <p>No collection needed at this time</p>
                        <div className="metrics">
                            <div className="metric-card">
                                <FiTrendingUp className="metric-icon" />
                                <div>
                                    <h3>Great job!</h3>
                                    <p>Your collection efficiency is excellent</p>
                                </div>
                            </div>
                            <div className="metric-card">
                                <FiCalendar className="metric-icon" />
                                <div>
                                    <h3>Last Collection</h3>
                                    <p>{fullBins.length > 0 ?
                                        formatFullDate(fullBins[0].lastCollected) :
                                        'No recent collections'}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="bins-grid">
                    {fullBins.map(bin => (
                        <div
                            key={`${bin.id}-${bin.readingKey}`}
                            className={`bin-card ${bin.fullness > 90 ? 'critical' : 'full'}`}
                        >
                            <div className="bin-header">
                                <h3 className="bin-title">
                                    <FiBarChart2 className="bin-icon" />
                                    Bin {bin.id.split('-')[1]}
                                </h3>
                                <div className="bin-status">
                                    <span className="bin-fullness">{bin.fullness}%</span>
                                    <span className="bin-status-label">
                                        {bin.fullness > 90 ? 'CRITICAL' : 'FULL'}
                                    </span>
                                </div>
                            </div>

                            <div className="bin-details">
                                <div className="detail-row">
                                    <FiMapPin className="detail-icon" />
                                    <span>{bin.location}</span>
                                </div>
                                <div className="detail-row">
                                    <span className="detail-label">Weight:</span>
                                    <span>{bin.weight.toFixed(1)} kg / {bin.capacity} kg ({(bin.weight/bin.capacity*100).toFixed(0)}%)</span>
                                </div>
                                <div className="detail-row">
                                    <FiClock className="detail-icon" />
                                    <span>Updated: {bin.lastUpdated}</span>
                                </div>
                                <div className="detail-row">
                                    <span className="detail-label">Last collected:</span>
                                    <span title={bin.lastCollected}>{bin.lastCollectedShort}</span>
                                </div>
                            </div>

                            <button
                                className="collect-button"
                                onClick={() => handleMarkAsCollected(bin.id, bin.readingKey, bin.timestamp)}
                            >
                                <FiTrash2 /> Mark as Collected
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default CollectorDashboard;