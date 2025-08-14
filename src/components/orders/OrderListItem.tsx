import React from 'react';
import {
  ListItem,
  ListItemAvatar,
  Avatar,
  ListItemText,
  IconButton,
  Button,
  Box,
  Typography,
  useTheme,
  Badge
} from '@mui/material';
import {
  LocalShipping as ShippingIcon,
  CheckCircle as DeliveredIcon,
  Pending as PendingIcon,
  Warning as ProblemIcon,
  Info as DetailsIcon
} from '@mui/icons-material';
import { type Order } from '../../services/database/models';
import { formatDate, truncateText } from '../../utils/formatters';

interface OrderListItemProps {
  order: Order;
  onSelect: (orderId: number) => void;
  onDetails?: (orderId: number) => void;
  showStatus?: boolean;
  showDetailsButton?: boolean;
}

const OrderListItem: React.FC<OrderListItemProps> = ({
  order,
  onSelect,
  onDetails,
  showStatus = true,
  showDetailsButton = false
}) => {
  const theme = useTheme();

  // Determinar el icono según el estado del pedido
  const getStatusIcon = () => {
    switch (order.status) {
      case 'delivered':
        return <DeliveredIcon color="success" />;
      case 'problem':
        return <ProblemIcon color="error" />;
      case 'in_progress':
        return <ShippingIcon color="info" />;
      default:
        return <PendingIcon color="warning" />;
    }
  };

  // Determinar el texto del estado
  const getStatusText = () => {
    switch (order.status) {
      case 'delivered':
        return 'Entregado';
      case 'problem':
        return 'Con problemas';
      case 'in_progress':
        return 'En camino';
      default:
        return 'Pendiente';
    }
  };

  // Determinar el color del estado
  const getStatusColor = () => {
    switch (order.status) {
      case 'delivered':
        return theme.palette.success.main;
      case 'problem':
        return theme.palette.error.main;
      case 'in_progress':
        return theme.palette.info.main;
      default:
        return theme.palette.warning.main;
    }
  };

  return (
    <ListItem
      sx={{
        borderBottom: `1px solid ${theme.palette.divider}`,
        '&:hover': {
          backgroundColor: theme.palette.action.hover
        }
      }}
      secondaryAction={
        <Box sx={{ display: 'flex', gap: 1 }}>
          {showDetailsButton && onDetails && (
            <IconButton 
              edge="end" 
              aria-label="detalles"
              onClick={() => onDetails(order.id)}
            >
              <DetailsIcon />
            </IconButton>
          )}
          <Button
            variant="contained"
            size="small"
            onClick={() => onSelect(order.id)}
            disabled={order.status === 'delivered'}
            sx={{
              textTransform: 'none',
              minWidth: 120
            }}
          >
            {order.status === 'pending' ? 'Iniciar Entrega' : 
             order.status === 'in_progress' ? 'Continuar' : 'Ver Detalles'}
          </Button>
        </Box>
      }
    >
      <ListItemAvatar>
        <Badge
          overlap="circular"
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
          badgeContent={getStatusIcon()}
          invisible={!showStatus}
        >
          <Avatar sx={{ bgcolor: theme.palette.primary.main }}>
            {order.client_name.charAt(0).toUpperCase()}
          </Avatar>
        </Badge>
      </ListItemAvatar>
      
      <ListItemText
        primary={
          <Typography variant="subtitle1" component="div">
            <Box component="span" fontWeight="fontWeightBold">
              #{order.order_number}
            </Box>
            {' - '}
            {order.client_name}
          </Typography>
        }
        secondary={
          <>
            <Typography
              component="span"
              variant="body2"
              display="block"
              color="text.primary"
            >
              {truncateText(order.address, 40)}
            </Typography>
            <Typography
              component="span"
              variant="caption"
              display="block"
            >
              {truncateText(order.products, 50)}
            </Typography>
            {showStatus && (
              <Box
                component="span"
                display="inline-block"
                mt={0.5}
                px={1.5}
                py={0.5}
                borderRadius={1}
                bgcolor={`${getStatusColor()}20`}
                color={getStatusColor()}
              >
                {getStatusText()}
              </Box>
            )}
            {order.created_at && (
              <Typography
                component="span"
                variant="caption"
                display="block"
                color="text.secondary"
                mt={0.5}
              >
                {formatDate(order.created_at)}
              </Typography>
            )}
          </>
        }
        sx={{ pr: 2 }}
      />
    </ListItem>
  );
};

export default OrderListItem;