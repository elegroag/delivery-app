import React, { useEffect, useState, lazy, Suspense } from 'react';
import { IonApp, setupIonicReact } from '@ionic/react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { blue, green } from '@mui/material/colors';

const OrdersPage = lazy(() => import('./pages/OrdersPage'));
const DeliveryPage = lazy(() => import('./pages/DeliveryPage'));
const HistoryPage = lazy(() => import('./pages/HistoryPage'));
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
        <BrowserRouter>
          <Suspense fallback={<div>Cargando...</div>}>
            <Routes>
              <Route path="/orders" element={<OrdersPage />} />
              <Route path="/delivery/:orderId" element={<DeliveryPage />} />
              <Route path="/history" element={<HistoryPage />} />
              <Route path="*" element={<Navigate to="/orders" replace />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </IonApp>
    </ThemeProvider>
  );
};

export default App;