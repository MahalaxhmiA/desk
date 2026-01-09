'use client';

import { useState, useEffect } from 'react';
import { MapPin, AlertCircle, CheckCircle, Navigation, Battery, Signal, User, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface MapUnit {
    id: string;
    type: 'tech' | 'incident';
    name: string;
    status: 'Active' | 'Idle' | 'Critical';
    lat: number;
    lng: number;
    task?: string;
    battery?: number;
    signal?: number;
}

export default function TechMap() {
    const [selectedUnitId, setSelectedUnitId] = useState<string | null>(null);
    const [units, setUnits] = useState<MapUnit[]>([
        { id: '1', type: 'tech', name: 'Technician #1 (JD)', status: 'Active', lat: 25, lng: 25, task: 'Replacing Router 4F', battery: 85, signal: 4 },
        { id: '2', type: 'tech', name: 'Technician #2 (AS)', status: 'Idle', lat: 50, lng: 70, task: 'Server Floor', battery: 92, signal: 5 },
        { id: '3', type: 'incident', name: 'Router Failure', status: 'Critical', lat: 65, lng: 35, task: 'Urgent Attention Needed' },
        { id: '4', type: 'tech', name: 'Technician #3 (MK)', status: 'Active', lat: 80, lng: 55, task: 'Fiber Optic Repair', battery: 45, signal: 3 },
    ]);

    // Derived state for the selected unit to ensure it captures live updates
    const selectedUnit = selectedUnitId ? units.find(u => u.id === selectedUnitId) : null;

    useEffect(() => {
        const interval = setInterval(() => {
            setUnits(prevUnits => prevUnits.map(unit => {
                if (unit.status === 'Active' && unit.type === 'tech') {
                    // Simulate random movement
                    const moveLat = (Math.random() - 0.5) * 2; // -1 to 1
                    const moveLng = (Math.random() - 0.5) * 2;

                    return {
                        ...unit,
                        lat: Math.max(5, Math.min(95, unit.lat + moveLat)),
                        lng: Math.max(5, Math.min(95, unit.lng + moveLng)),
                        // Simulate battery drain
                        battery: Math.max(0, (unit.battery || 100) - (Math.random() > 0.8 ? 1 : 0))
                    };
                }
                return unit;
            }));
        }, 2000); // Update every 2 seconds

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="h-[calc(100vh-6rem)] relative rounded-3xl overflow-hidden glass-card border border-[var(--glass-border)] group">
            {/* Background Grid Map Placeholder */}
            <div
                className="absolute inset-0 bg-[var(--surface)] transition-colors duration-300"
                onClick={() => setSelectedUnitId(null)}
            >
                <div className="absolute inset-0 opacity-10"
                    style={{
                        backgroundImage: 'radial-gradient(circle, var(--text-muted) 1px, transparent 1px)',
                        backgroundSize: '40px 40px'
                    }}>
                </div>
            </div>

            {/* Render Units */}
            {units.map((unit) => (
                <div
                    key={unit.id}
                    onClick={(e) => { e.stopPropagation(); setSelectedUnitId(unit.id); }}
                    className="absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 transition-[top,left] duration-[2000ms] ease-linear hover:scale-110 z-10"
                    style={{ top: `${unit.lat}%`, left: `${unit.lng}%` }}
                >
                    <div className="relative group">
                        {/* Glow Effect */}
                        <div className={`w-4 h-4 rounded-full shadow-[0_0_20px_ currentColor] ${unit.status === 'Active' ? 'bg-primary text-primary animate-pulse' :
                            unit.status === 'Critical' ? 'bg-orange-500 text-orange-500 animate-bounce' :
                                'bg-green-500 text-green-500'
                            }`} />

                        {/* Label (Hidden if Selected) */}
                        {selectedUnitId !== unit.id && (
                            <div className="absolute -top-8 -left-10 glass-card px-2 py-1 rounded text-[10px] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none text-[var(--text-main)] bg-[var(--surface)] border border-[var(--glass-border)]">
                                {unit.name}
                            </div>
                        )}
                    </div>
                </div>
            ))}

            {/* Selected Unit Details Panel */}
            <AnimatePresence>
                {selectedUnit && (
                    <motion.div
                        initial={{ x: '100%', opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: '100%', opacity: 0 }}
                        className="absolute top-6 right-6 bottom-6 w-80 glass-card bg-[var(--surface)]/90 backdrop-blur-xl border border-[var(--glass-border)] rounded-2xl p-6 shadow-2xl z-50 flex flex-col"
                    >
                        <div className="flex justify-between items-start mb-6">
                            <div className="flex items-center gap-3">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${selectedUnit.type === 'tech' ? 'bg-primary/20 text-primary' : 'bg-orange-500/20 text-orange-500'
                                    }`}>
                                    {selectedUnit.type === 'tech' ? <User size={20} /> : <AlertCircle size={20} />}
                                </div>
                                <div>
                                    <h3 className="font-bold text-[var(--text-main)] text-sm">{selectedUnit.name}</h3>
                                    <span className={`text-[10px] px-2 py-0.5 rounded-full border ${selectedUnit.status === 'Active' ? 'border-blue-500/30 text-blue-400 bg-blue-500/10' :
                                        selectedUnit.status === 'Critical' ? 'border-orange-500/30 text-orange-400 bg-orange-500/10' :
                                            'border-green-500/30 text-green-400 bg-green-500/10'
                                        }`}>
                                        {selectedUnit.status}
                                    </span>
                                </div>
                            </div>
                            <button onClick={() => setSelectedUnitId(null)} className="text-[var(--text-muted)] hover:text-[var(--text-main)]">
                                <X size={20} />
                            </button>
                        </div>

                        <div className="space-y-6 flex-1">
                            {/* Current Task */}
                            <div className="p-4 bg-[var(--background)] rounded-xl border border-[var(--glass-border)]">
                                <div className="flex items-center gap-2 text-[var(--text-muted)] text-xs mb-2">
                                    <Navigation size={14} /> Current Objective
                                </div>
                                <p className="text-sm font-medium text-[var(--text-main)]">{selectedUnit.task || 'Awaiting Assignment'}</p>
                            </div>

                            {/* Vitals (If Tech) */}
                            {selectedUnit.type === 'tech' && (
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="p-3 bg-[var(--background)] rounded-xl border border-[var(--glass-border)]">
                                        <div className="flex items-center gap-2 text-[var(--text-muted)] text-xs mb-1">
                                            <Battery size={14} /> Battery
                                        </div>
                                        <div className="text-lg font-bold text-green-500">{selectedUnit.battery}%</div>
                                    </div>
                                    <div className="p-3 bg-[var(--background)] rounded-xl border border-[var(--glass-border)]">
                                        <div className="flex items-center gap-2 text-[var(--text-muted)] text-xs mb-1">
                                            <Signal size={14} /> Signal
                                        </div>
                                        <div className="flex gap-0.5 mt-1">
                                            {[1, 2, 3, 4].map(i => (
                                                <div key={i} className={`w-1.5 h-3 rounded-sm ${i <= (selectedUnit.signal || 0) ? 'bg-[var(--text-main)]' : 'bg-[var(--glass-border)]'}`} />
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Location */}
                            <div className="p-4 bg-[var(--background)] rounded-xl border border-[var(--glass-border)]">
                                <div className="flex items-center gap-2 text-[var(--text-muted)] text-xs mb-2">
                                    <MapPin size={14} /> Coordinates
                                </div>
                                <p className="text-sm font-mono text-[var(--text-main)]">Lat: {selectedUnit.lat.toFixed(4)}, Lng: {selectedUnit.lng.toFixed(4)}</p>
                            </div>
                        </div>

                        <div className="mt-auto pt-4 border-t border-[var(--glass-border)]">
                            <button className="w-full py-3 bg-primary hover:bg-blue-600 text-white font-semibold rounded-xl transition-colors shadow-lg shadow-blue-500/20">
                                {selectedUnit.type === 'tech' ? 'Contact Unit' : 'Dispatch Team'}
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Map Controls */}
            <div className="absolute bottom-6 left-6 right-6 glass-card p-4 rounded-xl flex items-center justify-between pointer-events-none border border-[var(--glass-border)] bg-[var(--surface)]/80 text-[var(--text-main)]">
                <div>
                    <h2 className="font-bold">Live Operations Grid</h2>
                    <p className="text-xs text-[var(--text-muted)]">Tracking {units.filter(u => u.type === 'tech').length} Units, {units.filter(u => u.type === 'incident').length} Incidents</p>
                </div>
                <div className="flex gap-4 text-xs font-mono">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-primary" /> Active
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-orange-500" /> Critical
                    </div>
                </div>
            </div>
        </div>
    );
}
