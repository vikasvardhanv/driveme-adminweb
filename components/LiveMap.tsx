'use client';

import { useEffect, useState, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import io, { Socket } from 'socket.io-client';

// Fix Leaflet Default Icon
const icon = L.icon({
    iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41],
});

interface Vehicle {
    userId: string;
    lat: number;
    lng: number;
    speed: number;
    timestamp: string;
}

export default function LiveMap() {
    const [vehicles, setVehicles] = useState<Record<string, Vehicle>>({});
    const socketRef = useRef<Socket | null>(null);

    useEffect(() => {
        // Init Socket
        // Use 10.0.2.2 for Android Emulator, localhost for Web
        const SOCKET_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

        socketRef.current = io(SOCKET_URL);

        socketRef.current.on('connect', () => {
            console.log('Connected to WebSocket Server:', socketRef.current?.id);
        });

        socketRef.current.on('vehicle:update', (data: Vehicle) => {
            setVehicles((prev) => ({
                ...prev,
                [data.userId]: data,
            }));
        });

        return () => {
            socketRef.current?.disconnect();
        };
    }, []);

    // Center on Phoenix, AZ
    const center: [number, number] = [33.4484, -112.0740];

    return (
        <div className="h-[600px] w-full rounded-lg border-2 border-slate-200">
            <MapContainer center={center} zoom={10} style={{ height: '100%', width: '100%' }}>
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {Object.values(vehicles).map((v) => (
                    <Marker key={v.userId} position={[v.lat, v.lng]} icon={icon}>
                        <Popup>
                            <div className="text-sm">
                                <p className="font-bold">Driver: {v.userId}</p>
                                <p>Speed: {v.speed?.toFixed(1)} mph</p>
                                <p>Updated: {new Date(v.timestamp).toLocaleTimeString()}</p>
                            </div>
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
        </div>
    );
}
