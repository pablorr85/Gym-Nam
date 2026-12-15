import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/theme';
import { TimeFilter } from '@/types';
import {
  formatPeriodCaption,
  getFilterDateRange,
  getIsoWeekNumber,
  getTodayDateString,
  isCurrentPeriod,
  shiftAnchorByPeriod,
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

const getNavigatorMeta = (
  filter: TimeFilter,
  activeDate: string,
  today: string,
  isCurrent: boolean
): { badge: string; label: string; jumpLabel: string } => {
  if (filter === 'day') {
    const yesterday = shiftDateYMD(today, -1);
    const badge = activeDate === today ? 'HOY' : activeDate === yesterday ? 'AYER' : activeDate;
    return {
      badge,
      label: formatSpanishDayLabel(activeDate),
      jumpLabel: 'Ir a hoy',
    };
  }

  if (filter === 'week') {
    const prevWeekRange = getFilterDateRange('week', shiftDateYMD(today, -7));
    const activeRange = getFilterDateRange('week', activeDate);
    const isLastWeek =
      prevWeekRange && activeRange && prevWeekRange.start === activeRange.start;
    const isoWeek = getIsoWeekNumber(activeDate);
    const badge = isCurrent
      ? `ESTA SEMANA · S${isoWeek}`
      : isLastWeek
      ? `SEMANA PASADA · S${isoWeek}`
      : `SEMANA ISO ${isoWeek}`;
    return {
      badge,
      label: formatPeriodCaption('week', activeDate, today),
      jumpLabel: 'Ir a actual',
    };
  }

  if (filter === 'month30') {
    return {
      badge: isCurrent ? 'ÚLTIMOS 30 DÍAS' : 'BLOQUE 30 DÍAS',
      label: formatPeriodCaption('month30', activeDate, today),
      jumpLabel: 'Ir a actual',
    };
  }

  // 'year'
  const currentYear = Number(today.slice(0, 4));
  const activeYear = Number(activeDate.slice(0, 4));
  const badge = isCurrent
    ? 'ESTE AÑO'
    : activeYear === currentYear - 1
    ? 'AÑO ANTERIOR'
    : 'AÑO';
  return {
    badge,
    label: String(activeYear),
    jumpLabel: 'Ir a actual',
  };
};

export const PeriodFilter: React.FC<PeriodFilterProps> = ({
  value,
  onChange,
  selectedDate,
  onSelectDate,
  accentColor = Colors.primary,
}) => {
  const today = getTodayDateString();
  const activeDate = selectedDate || today;
  const isToday = activeDate === today;
  const isCurrent = isCurrentPeriod(value, activeDate, today);

  const handlePressFilter = (key: TimeFilter) => {
    if (key === value && !isCurrent && onSelectDate) {
      onSelectDate(today);
      return;
    }
    onChange(key);
  };

  const handlePrevPeriod = () => {
    if (!onSelectDate) return;
    onSelectDate(shiftAnchorByPeriod(activeDate, value, -1, today));
  };

  const handleNextPeriod = () => {
    if (!onSelectDate || isCurrent) return;
    onSelectDate(shiftAnchorByPeriod(activeDate, value, 1, today));
  };

  const showNavigator = value !== 'all' && Boolean(onSelectDate);
  const navMeta = showNavigator ? getNavigatorMeta(value, activeDate, today, isCurrent) : null;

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

      {showNavigator && navMeta && onSelectDate ? (
        <DayNavBar testID="day-navigator">
          <NavButton
            testID="day-prev-btn"
            onPress={handlePrevPeriod}
            activeOpacity={0.7}
            accessibilityLabel="Periodo anterior">
            <Ionicons name="chevron-back" size={18} color={Colors.text} />
          </NavButton>

          <DayCenter
            testID="day-jump-today"
            onPress={() => onSelectDate(today)}
            activeOpacity={0.75}>
            <DayTopLine>
              <DayBadge $accent={accentColor}>{navMeta.badge}</DayBadge>
              {!isCurrent ? (
                <JumpTodayChip $accent={accentColor}>
                  <JumpTodayText $accent={accentColor}>{navMeta.jumpLabel}</JumpTodayText>
                </JumpTodayChip>
              ) : null}
            </DayTopLine>
            <DayLabel>{navMeta.label}</DayLabel>
          </DayCenter>

          <NavButton
            testID="day-next-btn"
            $disabled={isCurrent}
            onPress={handleNextPeriod}
            disabled={isCurrent}
            activeOpacity={0.7}
            accessibilityLabel="Periodo siguiente">
            <Ionicons
              name="chevron-forward"
              size={18}
              color={isCurrent ? Colors.textDisabled : Colors.text}
            />
          </NavButton>
        </DayNavBar>
      ) : null}
    </Wrapper>
  );
};
