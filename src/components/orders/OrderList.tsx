import React from 'react';
import type { Order } from '../../services/database/models';
import OrderListItem from '../orders/OrderListItem';
import { Paper, List, Typography } from '@mui/material';

interface OrderListProps {
  orders: Order[];
  onSelectOrder: (orderId: number) => void;
  emptyMessage?: string;
}

const OrderList: React.FC<OrderListProps> = ({ 
  orders, 
  onSelectOrder, 
  emptyMessage = 'No hay pedidos disponibles' 
}) => {
  return (
    <Paper elevation={3}>
      {orders.length === 0 ? (
        <Typography variant="body1" sx={{ p: 2 }}>
          {emptyMessage}
        </Typography>
      ) : (
        <List>
          {orders.map((order) => (
            <OrderListItem 
              key={order.id} 
              order={order} 
              onSelect={onSelectOrder} 
            />
          ))}
        </List>
      )}
    </Paper>
  );
};

export default OrderList;