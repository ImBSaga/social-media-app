'use client';

import { ReactNode, StrictMode } from 'react';

// Redux
import { Provider } from 'react-redux';
import { store } from '@/features/store';
import { persistor } from '@/features/store';
import { PersistGate } from 'redux-persist/integration/react';

// Tanstack
import { QueryClientProvider, QueryClient } from '@tanstack/react-query';
const queryClient = new QueryClient();

export const AppProvider = ({ children }: { children: ReactNode }) => {
  return (
    <StrictMode>
      <QueryClientProvider client={queryClient}>
        <Provider store={store}>
          <PersistGate loading={null} persistor={persistor}>
            {children}
          </PersistGate>
        </Provider>
      </QueryClientProvider>
    </StrictMode>
  );
};
