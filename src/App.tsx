import React, { useEffect, useState } from 'react';
import { IonApp, IonRouterOutlet, setupIonicReact } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { Navigate, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { blue, green } from '@mui/material/colors';

import OrdersPage from './pages/OrdersPage';
import DeliveryPage from './pages/DeliveryPage';
import HistoryPage from './pages/HistoryPage';
import { initializeSQLite } from './services/database/SQLiteService';

import '@capacitor/core';
import '@ionic/react/css/core.css';

setupIonicReact();

const theme = createTheme({
  palette: {
    primary: blue,
    secondary: green,
    mode: 'light',
  },
});

const App: React.FC = () => {
  const [dbInitialized, setDbInitialized] = useState(false);

  useEffect(() => {
    const initDB = async () => {
      await initializeSQLite();
      setDbInitialized(true);
    };
    initDB();
  }, []);

  if (!dbInitialized) return <div>Loading database...</div>;

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <IonApp>
        <IonReactRouter>
          <IonRouterOutlet>
            <Route path="/orders" element={<OrdersPage />} />
            <Route path="/delivery/:orderId" element={<DeliveryPage />} />
            <Route path="/history" element={<HistoryPage />} />
            <Route
              path="*"
              element={<Navigate to="/orders" replace />}
            />
          </IonRouterOutlet>
        </IonReactRouter>
      </IonApp>
    </ThemeProvider>
  );
};

export default App;