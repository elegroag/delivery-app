import React from 'react';
import { Button, Box, Typography } from '@mui/material';
import { CameraAlt } from '@mui/icons-material';
import { useCamera } from '../../hooks/useCamera';
import { Capacitor } from '@capacitor/core';
import WebcamCapture from './WebcamCapture';

interface DeliveryPhotoCaptureProps {
  orderId: number;
  onPhotoTaken: (path: string) => void;
}

const DeliveryPhotoCapture: React.FC<DeliveryPhotoCaptureProps> = ({ 
  orderId, 
  onPhotoTaken 
}) => {
  const { photoPath, takePhoto, loading } = useCamera();
  const platform = Capacitor.getPlatform();

  // Web: usar react-webcam con captura en dataURL
  if (platform === 'web') {
    return (
      <Box sx={{ mb: 2 }}>
        <WebcamCapture
          onCaptured={(dataUrl) => {
            onPhotoTaken(dataUrl);
          }}
          label="Tomar Foto de Despacho"
        />
      </Box>
    );
  }

  // Nativo (android/ios): usar Capacitor Camera
  const handleTakePhoto = async () => {
    const path = await takePhoto(`delivery_${orderId}`);
    if (path) onPhotoTaken(path);
  };

  return (
    <Box sx={{ mb: 2 }}>
      <Button 
        variant="contained" 
        startIcon={<CameraAlt />}
        onClick={handleTakePhoto}
        disabled={loading}
        fullWidth
      >
        {loading ? 'Capturando...' : 'Tomar Foto de Despacho'}
      </Button>
      
      {photoPath && (
        <Box sx={{ mt: 2, textAlign: 'center' }}>
          <Typography variant="caption">Foto capturada</Typography>
          <img 
            src={photoPath} 
            alt="Delivery proof" 
            style={{ 
              maxWidth: '100%', 
              maxHeight: '200px', 
              marginTop: '8px',
              borderRadius: '4px'
            }}
          />
        </Box>
      )}
    </Box>
  );
};

export default DeliveryPhotoCapture;