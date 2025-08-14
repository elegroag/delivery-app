import React from 'react';
import { 
  Alert, 
  AlertTitle, 
  Box, 
  Button, 
  Typography
} from '@mui/material';
import { ReportProblem, Refresh } from '@mui/icons-material';
import type { AlertColor } from '@mui/material/Alert';
import type { SxProps, Theme } from '@mui/material/styles';

interface ErrorMessageProps {
  /**
   * Título del error (opcional)
   */
  title?: string;
  /**
   * Mensaje principal del error
   */
  message: string;
  /**
   * Detalles técnicos del error (opcional)
   */
  details?: string;
  /**
   * Texto del botón de reintento (si se proporciona, muestra el botón)
   */
  retryText?: string;
  /**
   * Función a ejecutar al hacer clic en reintentar
   */
  onRetry?: () => void;
  /**
   * Severidad del error (por defecto: 'error')
   */
  severity?: AlertColor;
  /**
   * Estilos personalizados
   */
  sx?: SxProps<Theme>;
  /**
   * Mostrar icono personalizado (por defecto: true)
   */
  showIcon?: boolean;
  /**
   * Mostrar detalles técnicos (por defecto: false)
   */
  showDetails?: boolean;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({
  title = 'Error',
  message,
  details,
  retryText,
  onRetry,
  severity = 'error',
  sx,
  showIcon = true,
  showDetails = false,
}) => {
  return (
    <Box
      sx={{
        width: '100%',
        maxWidth: 600,
        mx: 'auto',
        my: 2,
        ...sx,
      }}
    >
      <Alert
        severity={severity}
        icon={showIcon ? <ReportProblem fontSize="large" /> : undefined}
        sx={{ alignItems: 'center' }}
      >
        <AlertTitle sx={{ fontWeight: 'bold', mb: 1 }}>
          {title}
        </AlertTitle>
        
        <Typography variant="body1" component="div" sx={{ mb: 1 }}>
          {message}
        </Typography>
        
        {showDetails && details && (
          <Typography 
            variant="caption" 
            component="div" 
            sx={{ 
              mt: 1,
              fontFamily: 'monospace',
              backgroundColor: 'rgba(0,0,0,0.05)',
              p: 1,
              borderRadius: 1,
              wordBreak: 'break-word'
            }}
          >
            {details}
          </Typography>
        )}
        
        {retryText && onRetry && (
          <Box sx={{ mt: 2, textAlign: 'right' }}>
            <Button
              variant="outlined"
              color={severity}
              startIcon={<Refresh />}
              onClick={onRetry}
              sx={{ textTransform: 'none' }}
            >
              {retryText}
            </Button>
          </Box>
        )}
      </Alert>
    </Box>
  );
};

export default ErrorMessage;