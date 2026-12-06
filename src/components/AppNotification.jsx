// Всплывающие уведомления

import { Alert, Snackbar } from '@mui/material';
import { useShop } from '../hooks/useShop';

function AppNotification() {
  const { notification, closeNotification } = useShop();

  function handleClose(event, reason) {
    if (reason !== 'clickaway') {
      closeNotification();
    }
  }

  return (
    <Snackbar
      key={notification.key}
      open={notification.open}
      autoHideDuration={3000}
      onClose={handleClose}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
    >
      <Alert
        severity={notification.severity}
        variant="filled"
        onClose={closeNotification}
        sx={{ width: '100%' }}
      >
        {notification.message}
      </Alert>
    </Snackbar>
  );
}

export default AppNotification;
