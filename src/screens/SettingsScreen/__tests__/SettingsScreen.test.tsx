import React from 'react';
import { Linking } from 'react-native';
import { fireEvent, screen } from '@testing-library/react-native';
import { env } from '@/config/env';
import { SettingsScreen } from '@/screens/SettingsScreen/SettingsScreen';
import { renderWithTheme } from '@/test-utils/renderWithTheme';

describe('<SettingsScreen />', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('opens the public Google Sheets template copy URL when pressing the template CTA', async () => {
    const openUrlSpy = jest.spyOn(Linking, 'openURL').mockResolvedValueOnce(undefined);

    await renderWithTheme(<SettingsScreen />);

    await fireEvent.press(screen.getByText('Crear mi copia de la plantilla'));

    expect(openUrlSpy).toHaveBeenCalledTimes(1);
    expect(openUrlSpy).toHaveBeenCalledWith(env.templateSpreadsheetUrl);
    expect(env.templateSpreadsheetUrl).toMatch(
      /^https:\/\/docs\.google\.com\/spreadsheets\/d\/[^/]+\/copy$/
    );
  });

  it('toggles the collapsible Google Sheets format guide on press', async () => {
    await renderWithTheme(<SettingsScreen />);

    // Collapsed by default so the Settings screen remains uncluttered
    expect(screen.queryByText(/Pestaña "Deporte"/)).toBeNull();
    expect(screen.queryByText(/Pestaña "Comida"/)).toBeNull();
    expect(screen.queryByText(/Pestaña "Bascula"/)).toBeNull();

    // Expand guide
    await fireEvent.press(screen.getByText('Formato del Google Sheet'));

    expect(screen.getByText(/Pestaña "Deporte"/)).toBeTruthy();
    expect(screen.getByText(/Pestaña "Comida"/)).toBeTruthy();
    expect(screen.getByText(/Pestaña "Bascula"/)).toBeTruthy();

    // Collapse guide again
    await fireEvent.press(screen.getByText('Formato del Google Sheet'));

    expect(screen.queryByText(/Pestaña "Deporte"/)).toBeNull();
  });
});
