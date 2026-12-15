import React from 'react';
import { fireEvent, screen } from '@testing-library/react-native';
import { ThemeProvider } from 'styled-components/native';
import { PeriodFilter } from '@/components/PeriodFilter/PeriodFilter';
import { renderWithTheme } from '@/test-utils/renderWithTheme';
import { theme } from '@/theme/theme';
import { getTodayDateString, shiftDateYMD } from '@/services/analyticsService';

describe('<PeriodFilter />', () => {
  const today = getTodayDateString();
  const yesterday = shiftDateYMD(today, -1);

  it('renders all 5 period pills and notifies filter changes', async () => {
    const onChange = jest.fn();
    await renderWithTheme(<PeriodFilter value="month30" onChange={onChange} />);

    expect(screen.getByTestId('filter-pill-day')).toBeTruthy();
    expect(screen.getByTestId('filter-pill-week')).toBeTruthy();
    expect(screen.getByTestId('filter-pill-month30')).toBeTruthy();
    expect(screen.getByTestId('filter-pill-year')).toBeTruthy();
    expect(screen.getByTestId('filter-pill-all')).toBeTruthy();

    await fireEvent.press(screen.getByTestId('filter-pill-week'));
    expect(onChange).toHaveBeenCalledWith('week');
  });

  it('shows day navigator in day mode and steps back / jumps back to today', async () => {
    const onChange = jest.fn();
    const onSelectDate = jest.fn();

    const { rerender } = await renderWithTheme(
      <PeriodFilter
        value="day"
        onChange={onChange}
        selectedDate={today}
        onSelectDate={onSelectDate}
      />
    );

    expect(screen.getByTestId('day-navigator')).toBeTruthy();
    expect(screen.getByText('HOY')).toBeTruthy();

    await fireEvent.press(screen.getByTestId('day-prev-btn'));
    expect(onSelectDate).toHaveBeenCalledWith(yesterday);

    await rerender(
      <ThemeProvider theme={theme}>
        <PeriodFilter
          value="day"
          onChange={onChange}
          selectedDate={yesterday}
          onSelectDate={onSelectDate}
        />
      </ThemeProvider>
    );

    expect(screen.getByText('AYER')).toBeTruthy();
    await fireEvent.press(screen.getByTestId('day-jump-today'));
    expect(onSelectDate).toHaveBeenCalledWith(today);
  });

  it('supports navigating previous weeks, 30-day blocks, and years (and hides bar in all mode)', async () => {
    const onChange = jest.fn();
    const onSelectDate = jest.fn();

    const { rerender } = await renderWithTheme(
      <PeriodFilter
        value="week"
        onChange={onChange}
        selectedDate={today}
        onSelectDate={onSelectDate}
      />
    );

    expect(screen.getByTestId('day-navigator')).toBeTruthy();
    await fireEvent.press(screen.getByTestId('day-prev-btn'));
    expect(onSelectDate).toHaveBeenCalledWith(shiftDateYMD(today, -7));

    await rerender(
      <ThemeProvider theme={theme}>
        <PeriodFilter
          value="month30"
          onChange={onChange}
          selectedDate={today}
          onSelectDate={onSelectDate}
        />
      </ThemeProvider>
    );
    await fireEvent.press(screen.getByTestId('day-prev-btn'));
    expect(onSelectDate).toHaveBeenCalledWith(shiftDateYMD(today, -30));

    await rerender(
      <ThemeProvider theme={theme}>
        <PeriodFilter
          value="year"
          onChange={onChange}
          selectedDate={today}
          onSelectDate={onSelectDate}
        />
      </ThemeProvider>
    );
    const prevYearExpected = `${Number(today.slice(0, 4)) - 1}${today.slice(4)}`;
    await fireEvent.press(screen.getByTestId('day-prev-btn'));
    expect(onSelectDate).toHaveBeenCalledWith(prevYearExpected);

    await rerender(
      <ThemeProvider theme={theme}>
        <PeriodFilter
          value="all"
          onChange={onChange}
          selectedDate={today}
          onSelectDate={onSelectDate}
        />
      </ThemeProvider>
    );
    expect(screen.queryByTestId('day-navigator')).toBeNull();
  });
});
