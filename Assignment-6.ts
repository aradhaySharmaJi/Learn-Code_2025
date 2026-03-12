class DeviceLockedException extends Error {}
class InsufficientFundsException extends Error {}
class NetworkConnectionException extends Error {}

declare function getHandle(deviceId: string): DeviceHandle;
declare function retrieveDeviceRecord(handle: DeviceHandle): DeviceRecord;
declare function getBalance(accountId: string): number;
declare function dispenseCash(handle: DeviceHandle, amount: number): void;

declare const DEVICE_SUSPENDED: number;
declare const WIFI_CONNECTED: number;

declare class DeviceHandle {
  static INVALID: DeviceHandle;
}

declare class DeviceRecord {
  getStatus(): number;
  getWifiConnection(): number;
}

class ATMDeviceController {
  withdraw(accountId: string, amount: number): void {
    const handle = getHandle("DEV1");

    if (handle === DeviceHandle.INVALID) {
      throw new Error("Unknown Error");
    }

    const record = retrieveDeviceRecord(handle);

    if (record.getStatus() === DEVICE_SUSPENDED) {
      throw new DeviceLockedException("Device suspended");
    }

    if (record.getWifiConnection() !== WIFI_CONNECTED) {
      throw new NetworkConnectionException("Connection error");
    }

    if (getBalance(accountId) < amount) {
      throw new InsufficientFundsException("Insufficient funds");
    }

    dispenseCash(handle, amount);
  }
}

const atm = new ATMDeviceController();

try {
  atm.withdraw("ACC123", 500);
  console.log("Success");
} catch (error) {
  if (error instanceof DeviceLockedException) {
    console.log("Device suspended");
  } else if (error instanceof NetworkConnectionException) {
    console.log("Connection error");
  } else if (error instanceof InsufficientFundsException) {
    console.log("Insufficient funds");
  } else {
    console.log("Unknown error");
  }
}
