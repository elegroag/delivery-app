import React, { useCallback, useRef, useState } from 'react';
import Webcam from 'react-webcam';
import { Box, Button } from '@mui/material';
import { CameraAlt } from '@mui/icons-material';

interface WebcamCaptureProps {
  onCaptured: (dataUrl: string) => void;
  label?: string;
}

const videoConstraints: MediaTrackConstraints = {
  facingMode: { ideal: 'environment' },
};

const WebcamCapture: React.FC<WebcamCaptureProps> = ({ onCaptured, label = 'Tomar Foto' }) => {
  const webcamRef = useRef<Webcam>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const capture = useCallback(() => {
    const imageSrc = webcamRef.current?.getScreenshot();
    if (imageSrc) {
      setPreview(imageSrc);
      onCaptured(imageSrc);
    }
  }, [onCaptured]);

  return (
    <Box>
      <Webcam
        audio={false}
        ref={webcamRef}
        screenshotFormat="image/jpeg"
        videoConstraints={videoConstraints}
        style={{ width: '100%', borderRadius: 8 }}
      />
      <Button
        sx={{ mt: 1 }}
        variant="contained"
        startIcon={<CameraAlt />}
        fullWidth
        onClick={capture}
      >
        {label}
      </Button>
      {preview && (
        <Box sx={{ mt: 2, textAlign: 'center' }}>
          <img src={preview} alt="Preview" style={{ maxWidth: '100%', maxHeight: 200, borderRadius: 4 }} />
        </Box>
      )}
    </Box>
  );
};

export default WebcamCapture;
