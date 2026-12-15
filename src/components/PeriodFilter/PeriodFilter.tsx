import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/theme';
import { TimeFilter } from '@/types';
import {
  getTodayDateString,
  shiftDateYMD,
  TIME_FILTER_LABELS,
} from '@/services/analyticsService';
import {
  DayBadge,
  DayCenter,
  DayLabel,
  DayNavBar,
  DayTopLine,
  JumpTodayChip,
  JumpTodayText,
  NavButton,
  PillButton,
  PillsBar,
  PillText,
  Wrapper,
} from './PeriodFilter.styles';

export interface PeriodFilterProps {
  value: TimeFilter;
  onChange: (filter: TimeFilter) => void;
  selectedDate?: string;
  onSelectDate?: (date: string) => void;
  accentColor?: string;
}

const FILTERS: TimeFilter[] = ['day', 'week', 'month30', 'year', 'all'];

const formatSpanishDayLabel = (dateStr: string): string => {
  const d = new Date(`${dateStr}T12:00:00`);
  if (Number.isNaN(d.getTime())) return dateStr;
  const formatted = new Intl.DateTimeFormat('es-ES', {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
  }).format(d);
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
};

export const PeriodFilter: React.FC<PeriodFilterProps> = ({
  value,
  onChange,
  selectedDate,
  onSelectDate,
  accentColor = Colors.primary,
}) => {
  const today = getTodayDateString();
  const yesterday = shiftDateYMD(today, -1);
  const activeDate = selectedDate || today;
  const isToday = activeDate === today;
  const isYesterday = activeDate === yesterday;

  const handlePressFilter = (key: TimeFilter) => {
    if (key === 'day' && value === 'day' && !isToday && onSelectDate) {
      onSelectDate(today);
      return;
    }
    onChange(key);
  };

  const handlePrevDay = () => {
    if (!onSelectDate) return;
    onSelectDate(shiftDateYMD(activeDate, -1));
  };

  const handleNextDay = () => {
    if (!onSelectDate || isToday) return;
    const next = shiftDateYMD(activeDate, 1);
    onSelectDate(next > today ? today : next);
  };

  return (
    <Wrapper>
      <PillsBar>
        {FILTERS.map((key) => {
          const active = value === key;
          const label =
            key === 'day' ? (isToday ? 'Hoy' : 'Día') : TIME_FILTER_LABELS[key];
          return (
            <PillButton
              key={key}
              testID={`filter-pill-${key}`}
              $active={active}
              $accent={accentColor}
              onPress={() => handlePressFilter(key)}
              activeOpacity={0.75}>
              <PillText $active={active} numberOfLines={1}>
                {label}
              </PillText>
            </PillButton>
          );
        })}
      </PillsBar>

      {value === 'day' && onSelectDate ? (
        <DayNavBar testID="day-navigator">
          <NavButton
            testID="day-prev-btn"
            onPress={handlePrevDay}
            activeOpacity={0.7}
            accessibilityLabel="Día anterior">
            <Ionicons name="chevron-back" size={18} color={Colors.text} />
          </NavButton>

          <DayCenter
            testID="day-jump-today"
            onPress={() => onSelectDate(today)}
            activeOpacity={0.75}>
            <DayTopLine>
              <DayBadge $accent={accentColor}>
                {isToday ? 'HOY' : isYesterday ? 'AYER' : activeDate}
              </DayBadge>
              {!isToday ? (
                <JumpTodayChip $accent={accentColor}>
                  <JumpTodayText $accent={accentColor}>Ir a hoy</JumpTodayText>
                </JumpTodayChip>
              ) : null}
            </DayTopLine>
            <DayLabel>{formatSpanishDayLabel(activeDate)}</DayLabel>
          </DayCenter>

          <NavButton
            testID="day-next-btn"
            $disabled={isToday}
            onPress={handleNextDay}
            disabled={isToday}
            activeOpacity={0.7}
            accessibilityLabel="Día siguiente">
            <Ionicons
              name="chevron-forward"
              size={18}
              color={isToday ? Colors.textDisabled : Colors.text}
            />
          </NavButton>
        </DayNavBar>
      ) : null}
    </Wrapper>
  );
};
