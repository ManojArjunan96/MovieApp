import { Alert } from 'react-native';

/**
 * Delay helper
 */
export const delay = (ms: number = 0): Promise<void> =>
  new Promise(resolve => setTimeout(resolve, ms));

/**
 * Alert Button Type
 */
type AlertButton = {
  text: string;
  onPress?: () => void;
};

/**
 * Generic Alert Props
 */
interface ShowAlertProps {
  title?: string;
  message?: string;
  buttons?: AlertButton[];
  cancelable?: boolean;
}

/**
 * Generic Alert wrapper
 */
export const showAlert = ({
  title = '',
  message = '',
  buttons = [],
  cancelable = false,
}: ShowAlertProps): void => {
  Alert.alert(title, message, buttons, { cancelable });
};

/**
 * Success Flow Props
 */
interface SuccessFlowProps {
  setLoading?: (value: boolean) => void;
  message: string;
  onOk?: () => void;
  delayTime?: number;
  title?: string;
  okText?: string;
}

/**
 * Common Success Flow
 */
export const showSuccessFlow = async ({
  setLoading,
  message,
  onOk,
  delayTime = 2000,
  title = 'Success',
  okText = 'OK',
}: SuccessFlowProps): Promise<void> => {
  try {
    if (setLoading) setLoading(true);

    if (delayTime > 0) {
      await delay(delayTime);
    }

    if (setLoading) setLoading(false);

    showAlert({
      title,
      message,
      buttons: [
        {
          text: okText,
          onPress: () => {
            if (onOk) onOk();
          },
        },
      ],
    });
  } catch (error) {
    if (setLoading) setLoading(false);
    console.log('showSuccessFlow error:', error);
  }
};

/**
 * Error Alert Props
 */
interface ErrorProps {
  message?: string;
  title?: string;
}

/**
 * Error Alert
 */
export const showError = ({
  message = 'Something went wrong',
  title = 'Error',
}: ErrorProps): void => {
  showAlert({
    title,
    message,
    buttons: [{ text: 'OK' }],
  });
};

/**
 * Info Alert
 */
export const showInfo = ({
  message = '',
  title = 'Info',
}: ErrorProps): void => {
  showAlert({
    title,
    message,
    buttons: [{ text: 'OK' }],
  });
};