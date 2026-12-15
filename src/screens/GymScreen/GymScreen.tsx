import React, { useMemo, useState } from 'react';
import { RefreshControl, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/theme';
import { TimeFilter } from '@/types';
import { useAnalyticsData } from '@/hooks/useAnalyticsData';
import { calculateWorkoutCalories } from '@/services/energyCalculator';
import {
  computeExerciseProgress,
  computeSessionFrequency,
  computeVolumeByMuscleGroup,
  getTodayDateString,
  isDateInFilter,
} from '@/services/analyticsService';
import { PeriodFilter, StatCard, SyncStatusBanner } from '@/components';
import {
  Bold,
  Card,
  CardHeader,
  CardSubtitle,
  CardTitle,
  EmptyCard,
  EmptyCardSub,
  EmptyCardTitle,
  EmptyInlineText,
  HeaderTextWrap,
  IconBox,
  MiniTag,
  MiniTagText,
  ProgressFill,
  ProgressTrack,
  ScreenScroll,
  SectionTitle,
  StatsRow,
} from '@/theme/primitives';
import {
  ChipsScroll,
  DeltaBadge,
  DeltaBadgeText,
  ExerciseChip,
  ExerciseChipText,
  ExerciseLine,
  ExercisesList,
  ExMetricCell,
  ExMetricLabel,
  ExMetricsRow,
  ExMetricVal,
  GoalBadge,
  GoalBadgeText,
  KcalBadge,
  KcalBadgeText,
  MuscleHeader,
  MuscleMetrics,
  MuscleName,
  MuscleRow,
  RmBarCol,
  RmBarDate,
  RmBarFill,
  RmBarTop,
  RmBarTrack,
  RmChart,
  SelectedExBox,
  SelectedExHeader,
  SelectedExMeta,
  SelectedExTitle,
  SelectedExTitleWrap,
  SessionBadgeRow,
  SessionCard,
  SessionDate,
  SessionSub,
  SessionTopRow,
  StepsBigLabel,
  StepsBigValue,
  StepsHeroRow,
  StepsMetaLine,
  StepsRightStats,
} from './GymScreen.styles';

const formatShortDate = (dateStr: string): string => {
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  return `${parts[2]}/${parts[1]}`;
};

export function GymScreen() {
  const [filter, setFilter] = useState<TimeFilter>('month30');
  const [selectedDate, setSelectedDate] = useState<string>(getTodayDateString());
  const [selectedExerciseName, setSelectedExerciseName] = useState<string | null>(null);

  const { sportRows, sportByDate, stepsStats, isSyncing, refresh } = useAnalyticsData(
    filter,
    selectedDate
  );

  const filteredSportRows = useMemo(
    () => sportRows.filter((r) => isDateInFilter(r.fecha, filter, undefined, selectedDate)),
    [sportRows, filter, selectedDate]
  );

  const filteredSportDays = useMemo(
    () =>
      Object.values(sportByDate)
        .filter((d) => isDateInFilter(d.date, filter, undefined, selectedDate))
        .sort((a, b) => b.date.localeCompare(a.date)),
    [sportByDate, filter, selectedDate]
  );

  const sessionFreq = useMemo(
    () => computeSessionFrequency(filteredSportDays),
    [filteredSportDays]
  );

  const volumeByMuscle = useMemo(
    () => computeVolumeByMuscleGroup(filteredSportRows),
    [filteredSportRows]
  );

  const exerciseProgress = useMemo(
    () => computeExerciseProgress(filteredSportRows),
    [filteredSportRows]
  );

  const selectedExercise = useMemo(() => {
    if (exerciseProgress.length === 0) return null;
    if (selectedExerciseName) {
      const found = exerciseProgress.find((e) => e.exercise === selectedExerciseName);
      if (found) return found;
    }
    return exerciseProgress[0];
  }, [exerciseProgress, selectedExerciseName]);

  const totalVolumePeriod = volumeByMuscle.reduce((s, m) => s + m.totalVolumeKg, 0);
  const activeSessionsList = filteredSportDays.filter((d) => d.hasGym || d.hasHome).slice(0, 15);

  const gymRatioPct =
    sessionFreq.totalSessions > 0
      ? Math.round((sessionFreq.gymSessions / sessionFreq.totalSessions) * 100)
      : 0;
  const homeRatioPct = sessionFreq.totalSessions > 0 ? Math.max(0, 100 - gymRatioPct) : 0;

  return (
    <ScreenScroll
      refreshControl={
        <RefreshControl
          refreshing={isSyncing}
          onRefresh={refresh}
          tintColor={Colors.gym}
          colors={[Colors.gym]}
        />
      }>
      <SyncStatusBanner />
      <PeriodFilter
        value={filter}
        onChange={setFilter}
        selectedDate={selectedDate}
        onSelectDate={setSelectedDate}
        accentColor={Colors.gym}
      />

      <Card>
        <CardHeader>
          <IconBox $bg={Colors.stepsBg}>
            <Ionicons name="footsteps" size={18} color={Colors.steps} />
          </IconBox>
          <HeaderTextWrap>
            <CardTitle>Pasos Diarios y Objetivo</CardTitle>
            <CardSubtitle>
              Objetivo actual: {stepsStats.targetSteps.toLocaleString('es-ES')} pasos/día
            </CardSubtitle>
          </HeaderTextWrap>
          <GoalBadge>
            <GoalBadgeText>{stepsStats.goalCompliancePct}% ok</GoalBadgeText>
          </GoalBadge>
        </CardHeader>

        <StepsHeroRow>
          <View>
            <StepsBigValue>{stepsStats.avgSteps.toLocaleString('es-ES')}</StepsBigValue>
            <StepsBigLabel>
              {filter === 'day' ? 'pasos del día' : 'media pasos / día'}
            </StepsBigLabel>
          </View>
          <StepsRightStats>
            <StepsMetaLine>
              Cumplidos:{' '}
              <Bold>
                {stepsStats.daysMeetingGoal} / {stepsStats.trackedCount} días
              </Bold>
            </StepsMetaLine>
            <StepsMetaLine>
              Récord: <Bold>{stepsStats.bestSteps.toLocaleString('es-ES')}</Bold>
            </StepsMetaLine>
          </StepsRightStats>
        </StepsHeroRow>

        <ProgressTrack>
          <ProgressFill
            $widthPct={stepsStats.avgGoalRatioPct}
            $color={
              stepsStats.avgSteps >= stepsStats.targetSteps ? Colors.primary : Colors.steps
            }
          />
        </ProgressTrack>
      </Card>

      <StatsRow>
        <StatCard
          title="Sesiones Gym"
          value={sessionFreq.gymSessions}
          subtitle={`${gymRatioPct}% de sesiones`}
          icon="barbell"
          color={Colors.gym}
          bgLight={Colors.gymBg}
        />
        <StatCard
          title="Sesiones Casa"
          value={sessionFreq.homeSessions}
          subtitle={`${homeRatioPct}% · ${sessionFreq.sessionsPerWeek}/sem total`}
          icon="home"
          color={Colors.steps}
          bgLight={Colors.stepsBg}
        />
      </StatsRow>

      <Card>
        <CardHeader>
          <IconBox $bg={Colors.gymBg}>
            <Ionicons name="fitness" size={18} color={Colors.gym} />
          </IconBox>
          <HeaderTextWrap>
            <CardTitle>Volumen por Grupo Muscular</CardTitle>
            <CardSubtitle>
              Tonelaje total: {totalVolumePeriod.toLocaleString('es-ES')} kg
            </CardSubtitle>
          </HeaderTextWrap>
        </CardHeader>

        {volumeByMuscle.length === 0 ? (
          <EmptyInlineText>Sin ejercicios de fuerza registrados en este periodo.</EmptyInlineText>
        ) : (
          volumeByMuscle.map((item) => {
            const maxVol = volumeByMuscle[0].totalVolumeKg || 1;
            const widthPct = Math.max(6, Math.round((item.totalVolumeKg / maxVol) * 100));
            return (
              <MuscleRow key={item.muscleGroup}>
                <MuscleHeader>
                  <MuscleName>{item.muscleGroup}</MuscleName>
                  <MuscleMetrics>
                    <Bold>{item.totalVolumeKg.toLocaleString('es-ES')} kg</Bold> · {item.totalSets}{' '}
                    series ({item.sharePct}%)
                  </MuscleMetrics>
                </MuscleHeader>
                <ProgressTrack>
                  <ProgressFill $widthPct={widthPct} $color={Colors.gym} />
                </ProgressTrack>
              </MuscleRow>
            );
          })
        )}
      </Card>

      <Card>
        <CardHeader>
          <IconBox $bg={Colors.primaryBg}>
            <Ionicons name="trending-up" size={18} color={Colors.primary} />
          </IconBox>
          <HeaderTextWrap>
            <CardTitle>Cargas Máximas y 1RM Estimado</CardTitle>
            <CardSubtitle>Fórmula de Epley por ejercicio</CardSubtitle>
          </HeaderTextWrap>
        </CardHeader>

        {exerciseProgress.length === 0 ? (
          <EmptyInlineText>
            Sincroniza la pestaña &quot;Deporte&quot; para ver tu evolución de cargas y 1RM.
          </EmptyInlineText>
        ) : (
          <>
            <ChipsScroll>
              {exerciseProgress.slice(0, 15).map((ex) => {
                const active = selectedExercise?.exercise === ex.exercise;
                return (
                  <ExerciseChip
                    key={ex.exercise}
                    $active={active}
                    onPress={() => setSelectedExerciseName(ex.exercise)}
                    activeOpacity={0.75}>
                    <ExerciseChipText $active={active} numberOfLines={1}>
                      {ex.exercise}
                    </ExerciseChipText>
                  </ExerciseChip>
                );
              })}
            </ChipsScroll>

            {selectedExercise ? (
              <SelectedExBox>
                <SelectedExHeader>
                  <SelectedExTitleWrap>
                    <SelectedExTitle>{selectedExercise.exercise}</SelectedExTitle>
                    <SelectedExMeta>
                      {selectedExercise.muscleGroup} · {selectedExercise.sessionsCount} sesiones
                    </SelectedExMeta>
                  </SelectedExTitleWrap>
                  {selectedExercise.delta1RM !== null ? (
                    <DeltaBadge
                      $bg={selectedExercise.delta1RM >= 0 ? Colors.primaryBg : Colors.dangerBg}>
                      <DeltaBadgeText
                        $color={selectedExercise.delta1RM >= 0 ? Colors.primary : Colors.danger}>
                        {selectedExercise.delta1RM >= 0 ? '+' : ''}
                        {selectedExercise.delta1RM} kg 1RM
                      </DeltaBadgeText>
                    </DeltaBadge>
                  ) : null}
                </SelectedExHeader>

                <ExMetricsRow>
                  <ExMetricCell>
                    <ExMetricLabel>Carga Máx</ExMetricLabel>
                    <ExMetricVal>{selectedExercise.bestWeightKg} kg</ExMetricVal>
                  </ExMetricCell>
                  <ExMetricCell>
                    <ExMetricLabel>Última Carga</ExMetricLabel>
                    <ExMetricVal>{selectedExercise.latestWeightKg} kg</ExMetricVal>
                  </ExMetricCell>
                  <ExMetricCell>
                    <ExMetricLabel>Mejor 1RM</ExMetricLabel>
                    <ExMetricVal $color={Colors.primary}>
                      {selectedExercise.best1RM} kg
                    </ExMetricVal>
                  </ExMetricCell>
                </ExMetricsRow>

                {selectedExercise.history.length > 0 ? (
                  <RmChart>
                    {selectedExercise.history.slice(-8).map((pt) => {
                      const max1RM = selectedExercise.best1RM || 1;
                      const hPct =
                        pt.estimated1RM > 0
                          ? Math.max(18, Math.round((pt.estimated1RM / max1RM) * 100))
                          : 15;
                      return (
                        <RmBarCol key={pt.date}>
                          <RmBarTop>
                            {pt.estimated1RM > 0
                              ? Math.round(pt.estimated1RM)
                              : `${pt.bestSetReps}r`}
                          </RmBarTop>
                          <RmBarTrack>
                            <RmBarFill $heightPct={hPct} />
                          </RmBarTrack>
                          <RmBarDate>{formatShortDate(pt.date)}</RmBarDate>
                        </RmBarCol>
                      );
                    })}
                  </RmChart>
                ) : null}
              </SelectedExBox>
            ) : null}
          </>
        )}
      </Card>

      <SectionTitle>Sesiones Recientes ({activeSessionsList.length})</SectionTitle>

      {activeSessionsList.length === 0 ? (
        <EmptyCard>
          <Ionicons name="barbell-outline" size={36} color={Colors.textMuted} />
          <EmptyCardTitle>Sin sesiones en este periodo</EmptyCardTitle>
          <EmptyCardSub>
            Registra tus entrenamientos en la pestaña &quot;Deporte&quot; de Google Sheets y
            desliza hacia abajo para actualizar.
          </EmptyCardSub>
        </EmptyCard>
      ) : (
        activeSessionsList.map((day) => {
          const calc = calculateWorkoutCalories(day);
          return (
            <SessionCard key={day.date}>
              <SessionTopRow>
                <View>
                  <SessionBadgeRow>
                    <SessionDate>{day.date}</SessionDate>
                    {day.hasGym ? (
                      <MiniTag $bg={Colors.gymBg}>
                        <MiniTagText $color={Colors.gym}>Gym</MiniTagText>
                      </MiniTag>
                    ) : null}
                    {day.hasHome ? (
                      <MiniTag $bg={Colors.stepsBg}>
                        <MiniTagText $color={Colors.steps}>Casa</MiniTagText>
                      </MiniTag>
                    ) : null}
                  </SessionBadgeRow>
                  <SessionSub>
                    {day.totalSets} series · {day.totalVolumeKg.toLocaleString('es-ES')} kg movidos
                    {day.steps > 0 ? ` · ${day.steps.toLocaleString('es-ES')} pasos` : ''}
                  </SessionSub>
                </View>

                <KcalBadge>
                  <Ionicons name="flame" size={13} color={Colors.gym} />
                  <KcalBadgeText>{calc.total} kcal</KcalBadgeText>
                </KcalBadge>
              </SessionTopRow>

              <ExercisesList>
                {day.exercises.map((ex, idx) => (
                  <ExerciseLine key={`${day.date}_${idx}`}>
                    • <Bold>{ex.ejercicio}</Bold>
                    {ex.grupoMuscular ? ` (${ex.grupoMuscular})` : ''}: {ex.series}×
                    {ex.repeticiones}
                    {ex.pesoKg > 0 ? ` @ ${ex.pesoKg} kg` : ' (peso corporal)'}
                  </ExerciseLine>
                ))}
              </ExercisesList>
            </SessionCard>
          );
        })
      )}
    </ScreenScroll>
  );
}
