import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Box, Typography, Button, Paper, IconButton, TextField } from '@mui/material';
import { ArrowBack, CheckCircle } from '@mui/icons-material';
import { useOrders } from '../hooks/useOrders';
import DeliveryPhotoCapture from '../components/deliveries/DeliveryPhotoCapture';
import ErrorMessage from '../components/common/ErrorMessage';
import { useDatabase } from '../hooks/useDatabase';

const DeliveryPage: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const navigate = useNavigate();
  const [notes, setNotes] = useState('');
  const [photoPath, setPhotoPath] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const { orders, updateOrderStatus } = useOrders();
  const order = orders.find(o => o.id === Number(orderId));
  const { db } = useDatabase();

  const handlePhotoTaken = (path: string) => {
    setPhotoPath(path);
  };

  const completeDelivery = async () => {
    if (!photoPath) return;
    
    setIsSubmitting(true);
    try {
      const success = await updateOrderStatus(Number(orderId), 'delivered');
      if (success && db) {
        await db.open();
        await db.run(
          'INSERT INTO deliveries (order_id, delivery_date, photo_path, notes) VALUES (?, ?, ?, ?)',
          [Number(orderId), new Date().toISOString(), photoPath, notes]
        );
      }
      if (success) {
        navigate('/orders');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!order) return <ErrorMessage message="Pedido no encontrado" />;

  return (
    <Box sx={{ p: 2 }}>
      <IconButton onClick={() => navigate(-1)}>
        <ArrowBack />
      </IconButton>
      
      <Typography variant="h4" gutterBottom>
        Entrega de Pedido #{order.order_number}
      </Typography>
      
      <Paper elevation={3} sx={{ p: 2, mb: 2 }}>
        <Typography variant="h6">Cliente: {order.client_name}</Typography>
        <Typography>Dirección: {order.address}</Typography>
        <Typography>Productos: {order.products}</Typography>
      </Paper>
      
      <DeliveryPhotoCapture 
        orderId={order.id} 
        onPhotoTaken={handlePhotoTaken} 
      />
      
      <TextField
        label="Notas de entrega"
        multiline
        rows={4}
        fullWidth
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        sx={{ mb: 2 }}
      />
      
      <Button
        variant="contained"
        color="primary"
        size="large"
        fullWidth
        startIcon={<CheckCircle />}
        onClick={completeDelivery}
        disabled={isSubmitting || !photoPath}
      >
        {isSubmitting ? 'Completando...' : 'Completar Entrega'}
      </Button>
    </Box>
  );
};

export default DeliveryPage;