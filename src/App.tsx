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
import { DatabaseProvider } from './services/database/DatabaseContext';
import { LocalDatabaseAdapter } from './services/database/LocalDatabaseService';
import { CapacitorSQLiteAdapter } from './services/database/CapacitorSQLiteAdapter';
import type { DatabaseAdapter } from './services/database/types';
import { Capacitor } from '@capacitor/core';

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
  const [db, setDb] = useState<DatabaseAdapter | null>(null);
  const [dbLoading, setDbLoading] = useState(true);
  const [dbError, setDbError] = useState<Error | null>(null);

  useEffect(() => {
    const init = async () => {
      try {
        setDbLoading(true);
        const platform = Capacitor.getPlatform();
        if (platform === 'web') {
          const adapter = new LocalDatabaseAdapter();
          await adapter.open();
          setDb(adapter);
        } else {
          await initializeSQLite();
          const adapter = new CapacitorSQLiteAdapter();
          await adapter.open();
          setDb(adapter);
        }
      } catch (e) {
        setDbError(e as Error);
      } finally {
        setDbLoading(false);
      }
    };
    init();
  }, []);

  // Cerrar la conexión al desmontar
  useEffect(() => {
    return () => {
      if (db && 'close' in db) {
        db.close().catch(() => {});
      }
    };
  }, [db]);

  if (dbLoading) return <div>Loading database...</div>;

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <IonApp>
        <DatabaseProvider value={{ db, loading: dbLoading, error: dbError }}>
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
        </DatabaseProvider>
      </IonApp>
    </ThemeProvider>
  );
};

export default App;