import React, { useMemo, useState } from 'react';
import { RefreshControl, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/theme';
import { TimeFilter } from '@/types';
import { useAppStore } from '@/store/useAppStore';
import { getActiveBmrInfo } from '@/services/energyCalculator';
import { getTodayDateString, isDateInFilter } from '@/services/analyticsService';
import { PeriodFilter, StatCard, SyncStatusBanner } from '@/components';
import {
  Bold,
  Card,
  CardHeader,
  CardHeaderLeft,
  CardSubtitle,
  CardTitle,
  EmptyCard,
  EmptyCardSub,
  EmptyCardTitle,
  EmptyInlineText,
  HeaderTextWrap,
  IconBox,
  ScreenScroll,
  SectionTitle,
  StatsRow,
} from '@/theme/primitives';
import {
  DeltaPill,
  DeltaPillText,
  DiffBadge,
  DiffBadgeText,
  HeroBmrBadge,
  HeroBmrBadgeText,
  HeroBmrRow,
  HeroBmrText,
  HeroCard,
  HeroLabel,
  HeroSubtitle,
  HeroTopRow,
  HeroValue,
  HistoryDate,
  HistoryMetricsGrid,
  HistoryNotesText,
  HistoryTopRow,
  HistoryWeight,
  MetricPill,
  MetricPillText,
  MiniBarCol,
  MiniBarDate,
  MiniBarFill,
  MiniBarTopLabel,
  MiniBarTrack,
  MiniChartContainer,
  ScaleHistoryCard,
  SchemaBox,
  SchemaCols,
  SchemaTitle,
  StatsGrid,
} from './ScaleScreen.styles';

const formatShortDate = (dateStr: string): string => {
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  return `${parts[2]}/${parts[1]}`;
};

const getVisceralStatus = (val?: number): { label: string; color: string; bg: string } => {
  if (val === undefined) {
    return { label: 'Sin dato en Sheet', color: Colors.textMuted, bg: Colors.background };
  }
  if (val <= 6) {
    return { label: 'Nivel óptimo (≤ 6)', color: Colors.primary, bg: Colors.primaryBg };
  }
  if (val <= 9) {
    return { label: 'Rango normal (7–9)', color: Colors.steps, bg: Colors.stepsBg };
  }
  return { label: 'Nivel elevado (≥ 10)', color: Colors.surplus, bg: Colors.surplusBg };
};

export function ScaleScreen() {
  const [filter, setFilter] = useState<TimeFilter>('all');
  const [selectedDate, setSelectedDate] = useState<string>(getTodayDateString());

  const scaleLogs = useAppStore((s) => s.scaleLogs);
  const settingsBMR = useAppStore((s) => s.settingsBMR);
  const isSyncing = useAppStore((s) => s.isSyncing);
  const syncFromSheets = useAppStore((s) => s.syncFromSheets);

  const filteredLogs = useMemo(
    () =>
      scaleLogs
        .filter((log) => isDateInFilter(log.date, filter, undefined, selectedDate))
        .sort((a, b) => b.date.localeCompare(a.date)),
    [scaleLogs, filter, selectedDate]
  );

  const activeBmr = useMemo(
    () => getActiveBmrInfo(scaleLogs, settingsBMR),
    [scaleLogs, settingsBMR]
  );

  const latest = filteredLogs[0] ?? scaleLogs[0] ?? null;
  const oldestInFilter =
    filteredLogs.length > 1 ? filteredLogs[filteredLogs.length - 1] : null;
  const periodDelta =
    latest && oldestInFilter && filteredLogs.length > 1
      ? Number((latest.weight - oldestInFilter.weight).toFixed(2))
      : null;

  const fatMassKg =
    latest && latest.bodyFat !== undefined
      ? Number(((latest.weight * latest.bodyFat) / 100).toFixed(1))
      : null;

  const visceralInfo = getVisceralStatus(latest?.visceralFat);

  const chartPoints = useMemo(() => {
    const source = filteredLogs.length > 0 ? filteredLogs : scaleLogs;
    return [...source].sort((a, b) => a.date.localeCompare(b.date)).slice(-10);
  }, [filteredLogs, scaleLogs]);

  const minWeight =
    chartPoints.length > 0 ? Math.min(...chartPoints.map((p) => p.weight)) : 0;
  const maxWeight =
    chartPoints.length > 0 ? Math.max(...chartPoints.map((p) => p.weight)) : 0;
  const weightRange = Math.max(0.5, maxWeight - minWeight);

  return (
    <ScreenScroll
      refreshControl={
        <RefreshControl
          refreshing={isSyncing}
          onRefresh={() => {
            void syncFromSheets();
          }}
          tintColor={Colors.scale}
          colors={[Colors.scale]}
        />
      }>
      <SyncStatusBanner />
      <PeriodFilter
        value={filter}
        onChange={setFilter}
        selectedDate={selectedDate}
        onSelectDate={setSelectedDate}
        accentColor={Colors.scale}
      />

      {/* Hero Weight & Reference BMR Card */}
      <HeroCard>
        <HeroTopRow>
          <View>
            <HeroLabel>COMPOSICIÓN CORPORAL · BÁSCULA</HeroLabel>
            <HeroValue>{latest ? `${latest.weight} kg` : '-- kg'}</HeroValue>
            <HeroSubtitle>
              {latest
                ? `Último pesaje: ${latest.date}`
                : 'Sin registros en la pestaña "Bascula"'}
            </HeroSubtitle>
          </View>

          {periodDelta !== null ? (
            <DeltaPill $bg={periodDelta <= 0 ? Colors.primaryBg : Colors.surplusBg}>
              <Ionicons
                name={periodDelta <= 0 ? 'trending-down' : 'trending-up'}
                size={14}
                color={periodDelta <= 0 ? Colors.primary : Colors.surplus}
              />
              <DeltaPillText $color={periodDelta <= 0 ? Colors.primary : Colors.surplus}>
                {periodDelta > 0 ? `+${periodDelta}` : periodDelta} kg
              </DeltaPillText>
            </DeltaPill>
          ) : null}
        </HeroTopRow>

        <HeroBmrRow>
          <HeroBmrText>
            BMR activo en TDEE: <Bold>{activeBmr.bmr} kcal/día</Bold>
          </HeroBmrText>
          <HeroBmrBadge>
            <HeroBmrBadgeText>
              {activeBmr.source === 'bioimpedance' ? 'Sheet Bascula' : 'Ajustes'}
            </HeroBmrBadgeText>
          </HeroBmrBadge>
        </HeroBmrRow>
      </HeroCard>

      {/* High-Value Coach & Nutritionist Composition Grid */}
      <StatsGrid>
        <StatsRow>
          <StatCard
            title="Grasa Corporal"
            value={latest?.bodyFat !== undefined ? `${latest.bodyFat}%` : '--%'}
            subtitle={fatMassKg !== null ? `${fatMassKg} kg masa grasa` : 'Añade Grasa_pct'}
            icon="water-outline"
            color={Colors.surplus}
            bgLight={Colors.surplusBg}
          />
          <StatCard
            title="Músculo Esq."
            value={
              latest?.skeletalMuscleMass !== undefined
                ? `${latest.skeletalMuscleMass} kg`
                : latest?.muscleMass !== undefined
                ? `${latest.muscleMass} kg`
                : '-- kg'
            }
            subtitle={
              latest?.skeletalMuscleMass !== undefined && latest?.muscleMass !== undefined
                ? `Músculo total: ${latest.muscleMass} kg`
                : 'Masa muscular entrenable'
            }
            icon="barbell-outline"
            color={Colors.primary}
            bgLight={Colors.primaryBg}
          />
        </StatsRow>

        <StatsRow>
          <StatCard
            title="Grasa Visceral"
            value={latest?.visceralFat !== undefined ? `${latest.visceralFat}` : '--'}
            subtitle={visceralInfo.label}
            icon="heart-outline"
            color={visceralInfo.color}
            bgLight={visceralInfo.bg}
          />
          <StatCard
            title="Agua Corporal"
            value={latest?.bodyWaterPct !== undefined ? `${latest.bodyWaterPct}%` : '--%'}
            subtitle="Control hidratación BIA"
            icon="rainy-outline"
            color={Colors.steps}
            bgLight={Colors.stepsBg}
          />
        </StatsRow>
      </StatsGrid>

      {/* Weight Evolution Mini Chart */}
      <Card>
        <CardHeader>
          <CardHeaderLeft>
            <IconBox $bg={Colors.scaleBg}>
              <Ionicons name="analytics" size={18} color={Colors.scale} />
            </IconBox>
            <HeaderTextWrap>
              <CardTitle>Evolución de Peso</CardTitle>
              <CardSubtitle>Últimos {chartPoints.length} pesajes registrados</CardSubtitle>
            </HeaderTextWrap>
          </CardHeaderLeft>
        </CardHeader>

        {chartPoints.length >= 2 ? (
          <MiniChartContainer>
            {chartPoints.map((pt) => {
              const normalized = (pt.weight - minWeight) / weightRange;
              const heightPct = Math.round(28 + normalized * 64);
              return (
                <MiniBarCol key={pt.id}>
                  <MiniBarTopLabel>{pt.weight.toFixed(1)}</MiniBarTopLabel>
                  <MiniBarTrack>
                    <MiniBarFill $heightPct={heightPct} />
                  </MiniBarTrack>
                  <MiniBarDate>{formatShortDate(pt.date)}</MiniBarDate>
                </MiniBarCol>
              );
            })}
          </MiniChartContainer>
        ) : (
          <EmptyInlineText>
            Se necesitan al menos 2 pesajes en la pestaña &quot;Bascula&quot; para mostrar la
            tendencia.
          </EmptyInlineText>
        )}
      </Card>

      {/* Read-Only Weigh-in History */}
      <SectionTitle>Historial de Báscula ({filteredLogs.length})</SectionTitle>

      {filteredLogs.length === 0 ? (
        <EmptyCard>
          <Ionicons name="scale-outline" size={38} color={Colors.textMuted} />
          <EmptyCardTitle>Sin registros de báscula</EmptyCardTitle>
          <EmptyCardSub>
            Crea la pestaña &quot;Bascula&quot; en tu Google Sheet y desliza hacia abajo para
            sincronizar tus pesajes en ayunas.
          </EmptyCardSub>

          <SchemaBox>
            <SchemaTitle>Columnas recomendadas en pestaña &quot;Bascula&quot;</SchemaTitle>
            <SchemaCols>
              Fecha · Peso_kg · BMR_kcal · Grasa_pct · Musculo_Esqueletico_kg · Grasa_Visceral ·
              Agua_pct · Notas
            </SchemaCols>
          </SchemaBox>
        </EmptyCard>
      ) : (
        filteredLogs.map((log, index) => {
          const nextLog = filteredLogs[index + 1];
          const diff = nextLog ? Number((log.weight - nextLog.weight).toFixed(2)) : null;

          return (
            <ScaleHistoryCard key={log.id}>
              <HistoryTopRow>
                <View>
                  <HistoryWeight>{log.weight} kg</HistoryWeight>
                  <HistoryDate>{log.date}</HistoryDate>
                </View>

                {diff !== null ? (
                  <DiffBadge $bg={diff <= 0 ? Colors.primaryBg : Colors.surplusBg}>
                    <DiffBadgeText $color={diff <= 0 ? Colors.primary : Colors.surplus}>
                      {diff > 0 ? `+${diff}` : diff} kg
                    </DiffBadgeText>
                  </DiffBadge>
                ) : null}
              </HistoryTopRow>

              <HistoryMetricsGrid>
                {log.bmr > 0 ? (
                  <MetricPill>
                    <MetricPillText>
                      BMR: <Bold>{log.bmr} kcal</Bold>
                    </MetricPillText>
                  </MetricPill>
                ) : null}
                {log.bodyFat !== undefined ? (
                  <MetricPill>
                    <MetricPillText>
                      Grasa: <Bold>{log.bodyFat}%</Bold>
                    </MetricPillText>
                  </MetricPill>
                ) : null}
                {log.skeletalMuscleMass !== undefined ? (
                  <MetricPill>
                    <MetricPillText>
                      Músc. Esq.: <Bold>{log.skeletalMuscleMass} kg</Bold>
                    </MetricPillText>
                  </MetricPill>
                ) : log.muscleMass !== undefined ? (
                  <MetricPill>
                    <MetricPillText>
                      Músculo: <Bold>{log.muscleMass} kg</Bold>
                    </MetricPillText>
                  </MetricPill>
                ) : null}
                {log.visceralFat !== undefined ? (
                  <MetricPill>
                    <MetricPillText>
                      Visceral: <Bold>{log.visceralFat}</Bold>
                    </MetricPillText>
                  </MetricPill>
                ) : null}
                {log.bodyWaterPct !== undefined ? (
                  <MetricPill>
                    <MetricPillText>
                      Agua: <Bold>{log.bodyWaterPct}%</Bold>
                    </MetricPillText>
                  </MetricPill>
                ) : null}
              </HistoryMetricsGrid>

              {log.notes ? <HistoryNotesText>{log.notes}</HistoryNotesText> : null}
            </ScaleHistoryCard>
          );
        })
      )}
    </ScreenScroll>
  );
}
