import React, { useEffect, useState } from 'react';
import { 
  Box, 
  Typography, 
  List, 
  ListItem, 
  ListItemText, 
  ListItemAvatar, 
  Avatar,
  Paper,
  LinearProgress
} from '@mui/material';
import { CheckCircle } from '@mui/icons-material';
import { getDatabaseConnection } from '../services/database/SQLiteService';

interface Delivery {
  id: number;
  order_id: number;
  delivery_date: string;
  photo_path: string;
  notes: string;
  order_number?: string;
  client_name?: string;
}

const HistoryPage: React.FC = () => {
  const [deliveries, setDeliveries] = useState<Delivery[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDeliveries = async () => {
      try {
        const db = await getDatabaseConnection();
        await db.open();
        
        const result = await db.query(`
          SELECT d.*, o.order_number, o.client_name 
          FROM deliveries d
          JOIN orders o ON d.order_id = o.id
          ORDER BY d.delivery_date DESC
        `);
        
        setDeliveries(result.values || []);
        await db.close();
      } catch (error) {
        console.error('Error fetching deliveries:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDeliveries();
  }, []);

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h4" gutterBottom>
        Historial de Entregas
      </Typography>
      
      {loading ? (
        <LinearProgress />
      ) : deliveries.length === 0 ? (
        <Typography variant="body1">No hay entregas registradas</Typography>
      ) : (
        <Paper elevation={3}>
          <List>
            {deliveries.map((delivery) => (
              <ListItem key={delivery.id}>
                <ListItemAvatar>
                  <Avatar>
                    <CheckCircle />
                  </Avatar>
                </ListItemAvatar>
                <ListItemText
                  primary={`Entrega #${delivery.id} - Orden ${delivery.order_number}`}
                  secondary={`
                    Cliente: ${delivery.client_name} - 
                    Fecha: ${new Date(delivery.delivery_date).toLocaleString()} - 
                    Notas: ${delivery.notes || 'Ninguna'}
                  `}
                />
              </ListItem>
            ))}
          </List>
        </Paper>
      )}
    </Box>
  );
};

export default HistoryPage;