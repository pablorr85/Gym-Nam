import React, { useState } from 'react';
import { ActivityIndicator, Alert, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { Colors } from '@/constants/theme';
import { getTodayDateString, useAppStore } from '@/store/useAppStore';
import { analyzeScalePhoto } from '@/services/aiService';
import { normalizeDateString, parseLocalizedNumber } from '@/services/sheetsService';
import { ENERGY_CONFIG } from '@/services/energyCalculator';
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
  HeaderTextWrap,
  IconBox,
  ScreenScroll,
  SectionTitle,
} from '@/theme/primitives';
import {
  DateLabelRow,
  DeleteButton,
  DeleteButtonText,
  DiffBadge,
  DiffBadgeText,
  FieldLabel,
  FormRow,
  HalfCol,
  HeroBmrValue,
  HeroCard,
  HeroIconBox,
  HeroLabel,
  HeroLatestRow,
  HeroLatestText,
  HeroSubtitle,
  HeroTopRow,
  HistoryDate,
  HistoryFooter,
  HistoryMetric,
  HistoryMetricsRow,
  HistoryNotesText,
  HistoryTopRow,
  HistoryWeight,
  ImportScreenshotBtn,
  ImportScreenshotSub,
  ImportScreenshotText,
  OcrBox,
  OcrNotesBox,
  OcrNotesText,
  OcrSectionTitle,
  RemoveScreenshotBtn,
  RunOcrButton,
  RunOcrButtonText,
  SaveScaleButton,
  SaveScaleButtonText,
  ScaleHistoryCard,
  ScreenshotPreview,
  ScreenshotPreviewWrapper,
  StyledInput,
  TodayQuickBtn,
} from './ScaleScreen.styles';

const parseBmrInput = (raw: string): number | null => {
  const cleaned = raw.trim().replace(/\s+/g, '').replace(/kcal$/i, '');
  if (!cleaned) return null;
  if (/^\d{1,2}[.,]\d{3}$/.test(cleaned)) {
    return parseInt(cleaned.replace(/[.,]/g, ''), 10);
  }
  const num = parseLocalizedNumber(cleaned);
  return num !== null && num > 0 ? Math.round(num) : null;
};

export function ScaleScreen() {
  const today = getTodayDateString();
  const scaleLogs = useAppStore((state) => state.scaleLogs);
  const currentBMR = useAppStore((state) => state.currentBMR);
  const addScaleLog = useAppStore((state) => state.addScaleLog);
  const deleteScaleLog = useAppStore((state) => state.deleteScaleLog);

  const [date, setDate] = useState(today);
  const [weight, setWeight] = useState('');
  const [bmrDraft, setBmrDraft] = useState<string | null>(null);
  const [bodyFat, setBodyFat] = useState('');
  const [muscleMass, setMuscleMass] = useState('');
  const [notes, setNotes] = useState('');

  const bmr =
    bmrDraft ??
    (currentBMR > 0 ? String(currentBMR) : String(ENERGY_CONFIG.DEFAULT_BMR_KCAL));

  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [photoBase64, setPhotoBase64] = useState<string | undefined>(undefined);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [ocrNotes, setOcrNotes] = useState<string | null>(null);

  const handlePickScreenshot = async () => {
    try {
      const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permissionResult.granted) {
        Alert.alert(
          'Permiso necesario',
          'Necesitamos acceso a la galería para importar la captura'
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        quality: 0.9,
        base64: true,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const asset = result.assets[0];
        setPhotoUri(asset.uri);
        setPhotoBase64(asset.base64 || undefined);
        setOcrNotes(null);
      }
    } catch (e) {
      console.warn('Error al seleccionar captura:', e);
    }
  };

  const handleRunOcr = async () => {
    if (!photoUri) {
      Alert.alert('Sin imagen', 'Selecciona primero una captura de la báscula');
      return;
    }

    setIsAnalyzing(true);
    try {
      const data = await analyzeScalePhoto(photoUri, photoBase64);
      setWeight(String(data.weight));
      setBmrDraft(String(data.bmr));
      if (data.bodyFat) setBodyFat(String(data.bodyFat));
      if (data.muscleMass) setMuscleMass(String(data.muscleMass));
      setOcrNotes(data.notes || 'Lectura OCR completada con éxito');
      Alert.alert(
        '¡Captura Procesada!',
        `Detectado: ${data.weight} kg, BMR: ${data.bmr} kcal. Revisa los valores y pulsa "Guardar Registro".`
      );
    } catch {
      Alert.alert('Error', 'No se pudieron extraer datos de la imagen');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSaveScale = () => {
    const normalizedDate = normalizeDateString(date);
    if (!normalizedDate) {
      Alert.alert(
        'Fecha inválida',
        'Introduce una fecha válida en formato YYYY-MM-DD o DD/MM/YYYY (ej: 2026-12-10 o 10/12/2026).'
      );
      return;
    }

    const parsedWeight = parseLocalizedNumber(weight);
    const parsedBmr = parseBmrInput(bmr);

    if (!parsedWeight || parsedWeight <= 0) {
      Alert.alert('Error', 'Introduce un peso válido en kg');
      return;
    }

    if (!parsedBmr || parsedBmr <= 0) {
      Alert.alert('Error', 'Introduce un BMR válido en kcal');
      return;
    }

    const parsedFatRaw = parseLocalizedNumber(bodyFat);
    const parsedMuscleRaw = parseLocalizedNumber(muscleMass);
    const parsedFat = parsedFatRaw !== null && parsedFatRaw > 0 ? parsedFatRaw : undefined;
    const parsedMuscle =
      parsedMuscleRaw !== null && parsedMuscleRaw > 0 ? parsedMuscleRaw : undefined;

    addScaleLog({
      date: normalizedDate,
      weight: parsedWeight,
      bmr: parsedBmr,
      bodyFat: parsedFat,
      muscleMass: parsedMuscle,
      photoUri: photoUri || undefined,
      notes: notes.trim() || (ocrNotes ? 'Importado con OCR' : undefined),
    });

    Alert.alert(
      '¡Registro Guardado!',
      `Fecha: ${normalizedDate}\nPeso: ${parsedWeight} kg · BMR: ${parsedBmr} kcal.`
    );

    setDate(normalizedDate);
    setWeight('');
    setBmrDraft(null);
    setBodyFat('');
    setMuscleMass('');
    setNotes('');
    setPhotoUri(null);
    setPhotoBase64(undefined);
    setOcrNotes(null);
  };

  const confirmDeleteScaleLog = (id: string, logDate: string, logWeight: number) => {
    Alert.alert(
      'Eliminar registro',
      `¿Seguro que quieres eliminar el pesaje de ${logWeight} kg del ${logDate}?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Eliminar', style: 'destructive', onPress: () => deleteScaleLog(id) },
      ]
    );
  };

  const latestScale = scaleLogs[0];

  return (
    <ScreenScroll>
      <HeroCard>
        <HeroTopRow>
          <View>
            <HeroLabel>BMR DIARIO DE REFERENCIA</HeroLabel>
            <HeroBmrValue>{currentBMR} kcal</HeroBmrValue>
            <HeroSubtitle>
              Este gasto basal se aplica automáticamente al balance del Dashboard.
            </HeroSubtitle>
          </View>
          <HeroIconBox>
            <Ionicons name="flame" size={28} color={Colors.scale} />
          </HeroIconBox>
        </HeroTopRow>

        {latestScale ? (
          <HeroLatestRow>
            <HeroLatestText>
              Último peso registrado: <Bold>{latestScale.weight} kg</Bold> ({latestScale.date})
            </HeroLatestText>
          </HeroLatestRow>
        ) : null}
      </HeroCard>

      <Card>
        <CardHeader>
          <CardHeaderLeft>
            <IconBox $bg={Colors.scaleBg}>
              <Ionicons name="scale" size={20} color={Colors.scale} />
            </IconBox>
            <HeaderTextWrap>
              <CardTitle>Nuevo Registro de Báscula</CardTitle>
              <CardSubtitle>Vía captura de pantalla (OCR) o manual</CardSubtitle>
            </HeaderTextWrap>
          </CardHeaderLeft>
        </CardHeader>

        <OcrBox>
          <OcrSectionTitle>📸 Importar Captura de App de Báscula (OCR IA)</OcrSectionTitle>

          {photoUri ? (
            <ScreenshotPreviewWrapper>
              <ScreenshotPreview source={{ uri: photoUri }} resizeMode="contain" />
              <RemoveScreenshotBtn onPress={() => setPhotoUri(null)}>
                <Ionicons name="close-circle" size={24} color={Colors.danger} />
              </RemoveScreenshotBtn>
            </ScreenshotPreviewWrapper>
          ) : (
            <ImportScreenshotBtn onPress={handlePickScreenshot}>
              <Ionicons name="cloud-upload-outline" size={24} color={Colors.scale} />
              <ImportScreenshotText>Seleccionar Captura de Pantalla</ImportScreenshotText>
              <ImportScreenshotSub>
                Reconoce peso, BMR y % grasa automáticamente
              </ImportScreenshotSub>
            </ImportScreenshotBtn>
          )}

          {photoUri ? (
            <RunOcrButton onPress={handleRunOcr} disabled={isAnalyzing}>
              {isAnalyzing ? (
                <ActivityIndicator size="small" color="#000000" />
              ) : (
                <>
                  <Ionicons name="scan-outline" size={18} color="#000000" />
                  <RunOcrButtonText>Extraer Datos con IA</RunOcrButtonText>
                </>
              )}
            </RunOcrButton>
          ) : null}

          {ocrNotes ? (
            <OcrNotesBox>
              <Ionicons name="checkmark-circle-outline" size={16} color={Colors.scale} />
              <OcrNotesText>{ocrNotes}</OcrNotesText>
            </OcrNotesBox>
          ) : null}
        </OcrBox>

        <DateLabelRow>
          <FieldLabel>Fecha del registro (YYYY-MM-DD o DD/MM/YYYY):</FieldLabel>
          {date !== today ? (
            <TouchableOpacity onPress={() => setDate(today)} activeOpacity={0.7}>
              <TodayQuickBtn>Hoy</TodayQuickBtn>
            </TouchableOpacity>
          ) : null}
        </DateLabelRow>
        <StyledInput
          value={date}
          onChangeText={setDate}
          placeholder="YYYY-MM-DD o DD/MM/YYYY"
          placeholderTextColor={Colors.textMuted}
        />

        <FormRow>
          <HalfCol>
            <FieldLabel>Peso (kg) *:</FieldLabel>
            <StyledInput
              $highlight
              value={weight}
              onChangeText={setWeight}
              keyboardType="decimal-pad"
              placeholder="Ej: 76.5"
              placeholderTextColor={Colors.textMuted}
            />
          </HalfCol>

          <HalfCol>
            <FieldLabel>BMR / TMB (kcal) *:</FieldLabel>
            <StyledInput
              $highlight
              value={bmr}
              onChangeText={setBmrDraft}
              keyboardType="numeric"
              placeholder="Ej: 1857"
              placeholderTextColor={Colors.textMuted}
            />
          </HalfCol>
        </FormRow>

        <FormRow>
          <HalfCol>
            <FieldLabel>Grasa Corporal (%):</FieldLabel>
            <StyledInput
              value={bodyFat}
              onChangeText={setBodyFat}
              keyboardType="decimal-pad"
              placeholder="Opcional (ej: 14.5)"
              placeholderTextColor={Colors.textMuted}
            />
          </HalfCol>

          <HalfCol>
            <FieldLabel>Masa Muscular (kg):</FieldLabel>
            <StyledInput
              value={muscleMass}
              onChangeText={setMuscleMass}
              keyboardType="decimal-pad"
              placeholder="Opcional (ej: 61.2)"
              placeholderTextColor={Colors.textMuted}
            />
          </HalfCol>
        </FormRow>

        <FieldLabel>Notas adicionales:</FieldLabel>
        <StyledInput
          value={notes}
          onChangeText={setNotes}
          placeholder="Ej: En ayunas, antes de desayunar"
          placeholderTextColor={Colors.textMuted}
        />

        <SaveScaleButton onPress={handleSaveScale} activeOpacity={0.8}>
          <Ionicons name="checkmark-done" size={20} color="#000000" />
          <SaveScaleButtonText>Guardar Registro de Báscula</SaveScaleButtonText>
        </SaveScaleButton>
      </Card>

      <SectionTitle>Historial de Pesajes ({scaleLogs.length})</SectionTitle>

      {scaleLogs.length === 0 ? (
        <EmptyCard>
          <Ionicons name="scale-outline" size={40} color={Colors.textMuted} />
          <EmptyCardTitle>Sin registros de báscula</EmptyCardTitle>
          <EmptyCardSub>
            Sube una captura de tu báscula de bioimpedancia o introduce un pesaje arriba.
          </EmptyCardSub>
        </EmptyCard>
      ) : (
        scaleLogs.map((log, index) => {
          const nextLog = scaleLogs[index + 1];
          const diff = nextLog ? Number((log.weight - nextLog.weight).toFixed(1)) : null;

          return (
            <ScaleHistoryCard key={log.id}>
              <HistoryTopRow>
                <View>
                  <HistoryWeight>{log.weight} kg</HistoryWeight>
                  <HistoryDate>{log.date}</HistoryDate>
                </View>

                {diff !== null ? (
                  <DiffBadge $bg={diff < 0 ? Colors.primaryBg : Colors.surplusBg}>
                    <DiffBadgeText $color={diff < 0 ? Colors.primary : Colors.surplus}>
                      {diff > 0 ? `+${diff}` : diff} kg
                    </DiffBadgeText>
                  </DiffBadge>
                ) : null}
              </HistoryTopRow>

              <HistoryMetricsRow>
                <HistoryMetric>
                  BMR: <Bold>{log.bmr} kcal</Bold>
                </HistoryMetric>
                {log.bodyFat !== undefined ? (
                  <HistoryMetric>
                    Grasa: <Bold>{log.bodyFat}%</Bold>
                  </HistoryMetric>
                ) : null}
                {log.muscleMass !== undefined ? (
                  <HistoryMetric>
                    Músculo: <Bold>{log.muscleMass} kg</Bold>
                  </HistoryMetric>
                ) : null}
              </HistoryMetricsRow>

              <HistoryFooter>
                <HistoryNotesText>{log.notes || ''}</HistoryNotesText>
                <DeleteButton
                  onPress={() => confirmDeleteScaleLog(log.id, log.date, log.weight)}>
                  <Ionicons name="trash-outline" size={15} color={Colors.danger} />
                  <DeleteButtonText>Eliminar</DeleteButtonText>
                </DeleteButton>
              </HistoryFooter>
            </ScaleHistoryCard>
          );
        })
      )}
    </ScreenScroll>
  );
}
