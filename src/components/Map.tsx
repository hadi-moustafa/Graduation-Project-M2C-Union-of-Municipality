import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Box, Button, Typography } from '@mui/material';
import L from 'leaflet';
import type { LatLngTuple } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useNavigate } from 'react-router-dom';

// Fix for default marker icons
const defaultIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

interface Municipality {
  name: string;
  position: LatLngTuple;
}

const municipalities: Municipality[] = [
  { name: 'Sidon', position: [33.5575, 35.3714] },
  { name: 'Tyre', position: [33.2708, 35.2038] },
  { name: 'Nabatieh', position: [33.3783, 35.4833] },
  { name: 'Bint Jbeil', position: [33.1167, 35.4333] },
  { name: 'Marjayoun', position: [33.3667, 35.5833] },
  { name: 'Hasbaya', position: [33.4000, 35.6833] },
  { name: 'Jezzine', position: [33.5333, 35.5833] },
  { name: 'Ainata', position: [33.1167, 35.4333] },
  { name: 'Aitaroun', position: [33.1167, 35.4667] },
  { name: 'Ain Ebel', position: [33.1167, 35.4000] }
];

const MapComponent = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Fix default marker icons
    L.Marker.prototype.options.icon = defaultIcon;
  }, []);

  return (
    <MapContainer
      center={[33.3783, 35.4833]} // Center on Nabatieh
      zoom={9}
      style={{ height: '500px', width: '100%', borderRadius: '8px' }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      {municipalities.map((municipality) => (
        <Marker
          key={municipality.name}
          position={municipality.position}
        >
          <Popup>
            <Box sx={{ p: 1 }}>
              <Typography variant="h6" gutterBottom>
                {municipality.name}
              </Typography>
              <Button
                variant="contained"
                size="small"
                onClick={() => navigate(`/municipalities/${municipality.name.toLowerCase()}`)}
              >
                View Details
              </Button>
            </Box>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
};

const Map = () => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <Box
        sx={{
          height: '500px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          bgcolor: 'grey.100',
          borderRadius: 2
        }}
      >
        <Typography variant="h6" color="text.secondary">
          Loading map...
        </Typography>
      </Box>
    );
  }

  return <MapComponent />;
};

export default Map; 