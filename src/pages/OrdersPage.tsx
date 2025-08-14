import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Typography } from '@mui/material';
import { useOrders } from '../hooks/useOrders';
import OrderList from '../components/orders/OrderList';
import LoadingIndicator from '../components/common/LoadingIndicator';
import ErrorMessage from '../components/common/ErrorMessage';

const OrdersPage: React.FC = () => {
  const navigate = useNavigate();
  const { orders, loading, error} = useOrders();

  const handleStartDelivery = (orderId: number) => {
    navigate(`/delivery/${orderId}`);
  };

  if (loading) return <LoadingIndicator />;
  if (error) return <ErrorMessage message="Error cargando pedidos" />;

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h4" gutterBottom>
        Pedidos Pendientes
      </Typography>
      
      <OrderList 
        orders={orders} 
        onSelectOrder={handleStartDelivery} 
        emptyMessage="No hay pedidos pendientes"
      />
    </Box>
  );
};

export default OrdersPage;