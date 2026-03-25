/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useAppStore } from './store';
import BootScreen from './screens/BootScreen';
import LoginScreen from './screens/LoginScreen';
import DashboardScreen from './screens/DashboardScreen';
import OwnerScreen from './screens/OwnerScreen';

export default function App() {
  const currentScreen = useAppStore((state) => state.currentScreen);

  return (
    <>
      {currentScreen === 'boot' && <BootScreen />}
      {currentScreen === 'login' && <LoginScreen />}
      {currentScreen === 'dashboard' && <DashboardScreen />}
      {currentScreen === 'owner' && <OwnerScreen />}
    </>
  );
}
