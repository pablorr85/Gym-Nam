import React, { useState } from 'react';
import { ActivityIndicator, Alert, Linking } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { env } from '@/config/env';
import { Colors } from '@/constants/theme';
import { useAppStore } from '@/store/useAppStore';
import { ENERGY_CONFIG, getActiveBmrInfo } from '@/services/energyCalculator';
import { extractSpreadsheetId } from '@/services/sheetsService';
import {
  Bold,
  Card,
  CardHeader,
  CardHeaderLeft,
  CardSubtitle,
  CardTitle,
  HeaderTextWrap,
  IconBox,
  MiniTag,
  MiniTagText,
  ScreenScroll,
  SectionMiniTitle,
} from '@/theme/primitives';
import {
  BmrStatusBox,
  BmrStatusLabel,
  BmrStatusNote,
  BmrStatusValue,
  BmrStatusWrap,
  CodeBlock,
  CodeText,
  CollapsibleBody,
  CollapsibleHeader,
  DangerButton,
  DangerButtonText,
  ErrorBox,
  ErrorText,
  FieldLabel,
  FormRow,
  FormulaLine,
  GuideSection,
  GuideTabRow,
  GuideTabTitle,
  HalfCol,
  HelperText,
  PrimaryButton,
  PrimaryButtonText,
  SecondaryButton,
  SecondaryButtonText,
  StyledInput,
  SyncStatItem,
  SyncStatLabel,
  SyncStatsGrid,
  SyncStatValue,
  TemplateBox,
  TemplateStep,
  TemplateTitle,
} from './SettingsScreen.styles';

export function SettingsScreen() {
  const spreadsheetId = useAppStore((s) => s.spreadsheetId);
  const settingsBMR = useAppStore((s) => s.settingsBMR);
  const targetSteps = useAppStore((s) => s.targetSteps);
  const scaleLogs = useAppStore((s) => s.scaleLogs);
  const sportRows = useAppStore((s) => s.sportRows);
  const foodRows = useAppStore((s) => s.foodRows);
  const lastSyncedAt = useAppStore((s) => s.lastSyncedAt);
  const isSyncing = useAppStore((s) => s.isSyncing);
  const syncError = useAppStore((s) => s.syncError);

  const setSpreadsheetId = useAppStore((s) => s.setSpreadsheetId);
  const setSettingsBMR = useAppStore((s) => s.setSettingsBMR);
  const setTargetSteps = useAppStore((s) => s.setTargetSteps);
  const syncFromSheets = useAppStore((s) => s.syncFromSheets);
  const clearSheetCache = useAppStore((s) => s.clearSheetCache);

  const [sheetDraft, setSheetDraft] = useState<string | null>(null);
  const [bmrDraft, setBmrDraft] = useState<string | null>(null);
  const [stepsDraft, setStepsDraft] = useState<string | null>(null);
  const [showFormatGuide, setShowFormatGuide] = useState(false);

  const sheetInput = sheetDraft ?? spreadsheetId;
  const bmrInput = bmrDraft ?? String(settingsBMR || ENERGY_CONFIG.DEFAULT_BMR_KCAL);
  const stepsInput = stepsDraft ?? String(targetSteps || 10000);

  const activeBmr = getActiveBmrInfo(scaleLogs, settingsBMR);

  const handleOpenTemplate = async () => {
    try {
      await Linking.openURL(env.templateSpreadsheetUrl);
    } catch {
      Alert.alert(
        'No se pudo abrir el enlace',
        'Abre tu navegador y entra en Google Sheets para crear una copia de la plantilla.'
      );
    }
  };

  const handleSaveAndSync = async () => {
    const cleanId = extractSpreadsheetId(sheetInput);
    if (!cleanId) {
      Alert.alert(
        'ID requerido',
        'Pega el SPREADSHEET_ID o la URL completa de tu documento de Google Sheets.'
      );
      return;
    }

    await setSpreadsheetId(cleanId);
    setSheetDraft(null);

    const res = await syncFromSheets(cleanId);
    if (res.ok) {
      Alert.alert(
        'Sincronización completada',
        'Datos actualizados correctamente desde Google Sheets.'
      );
    } else {
      Alert.alert(
        'No se pudo sincronizar',
        res.error || 'Verifica tu conexión y permisos del Sheet.'
      );
    }
  };

  const handleSaveParams = () => {
    const parsedBmr = parseInt(bmrInput.replace(/[^0-9]/g, ''), 10);
    const parsedSteps = parseInt(stepsInput.replace(/[^0-9]/g, ''), 10);

    if (!parsedBmr || parsedBmr < 800 || parsedBmr > 5000) {
      Alert.alert(
        'BMR inválido',
        'Introduce un valor de metabolismo basal entre 800 y 5000 kcal.'
      );
      return;
    }

    if (!parsedSteps || parsedSteps < 1000 || parsedSteps > 50000) {
      Alert.alert('Objetivo inválido', 'Introduce un objetivo de pasos entre 1.000 y 50.000.');
      return;
    }

    setSettingsBMR(parsedBmr);
    setTargetSteps(parsedSteps);
    setBmrDraft(null);
    setStepsDraft(null);
    Alert.alert('Ajustes guardados', 'Tus parámetros energéticos se han actualizado.');
  };

  const handleClearCache = () => {
    Alert.alert(
      'Limpiar caché local',
      'Se eliminará la copia offline de Deporte, Comida y Bascula. Podrás volver a descargarlos desde tu Google Sheet cuando quieras.',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Limpiar caché',
          style: 'destructive',
          onPress: async () => {
            await clearSheetCache();
          },
        },
      ]
    );
  };

  const formattedSync = lastSyncedAt
    ? new Date(lastSyncedAt).toLocaleString('es-ES', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    : 'Nunca';

  return (
    <ScreenScroll>
      <Card>
        <CardHeader>
          <IconBox $bg={Colors.primaryBg}>
            <Ionicons name="cloud-download-outline" size={20} color={Colors.primary} />
          </IconBox>
          <HeaderTextWrap>
            <CardTitle>Google Sheets (Solo Lectura)</CardTitle>
            <CardSubtitle>
              Sincroniza las pestañas &quot;Deporte&quot;, &quot;Comida&quot; y &quot;Bascula&quot;
            </CardSubtitle>
          </HeaderTextWrap>
        </CardHeader>

        <FieldLabel>SPREADSHEET_ID o URL de Google Sheets</FieldLabel>
        <StyledInput
          value={sheetInput}
          onChangeText={setSheetDraft}
          placeholder="Ej: 1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms"
          placeholderTextColor={Colors.textMuted}
          autoCapitalize="none"
          autoCorrect={false}
        />
        <HelperText>
          Puedes pegar la URL completa del navegador y extraeremos el ID automáticamente. El archivo
          debe tener permiso de lectura con enlace.
        </HelperText>

        <PrimaryButton onPress={handleSaveAndSync} disabled={isSyncing} activeOpacity={0.8}>
          {isSyncing ? (
            <ActivityIndicator size="small" color={Colors.inkInverse} />
          ) : (
            <>
              <Ionicons name="sync" size={18} color={Colors.inkInverse} />
              <PrimaryButtonText>Guardar ID y Sincronizar Ahora</PrimaryButtonText>
            </>
          )}
        </PrimaryButton>

        {syncError ? (
          <ErrorBox>
            <Ionicons name="alert-circle-outline" size={16} color={Colors.surplus} />
            <ErrorText>{syncError}</ErrorText>
          </ErrorBox>
        ) : null}

        <SyncStatsGrid>
          <SyncStatItem>
            <SyncStatLabel>Deporte</SyncStatLabel>
            <SyncStatValue $color={Colors.gym}>{sportRows.length}</SyncStatValue>
          </SyncStatItem>
          <SyncStatItem>
            <SyncStatLabel>Comida</SyncStatLabel>
            <SyncStatValue $color={Colors.nutrition}>{foodRows.length}</SyncStatValue>
          </SyncStatItem>
          <SyncStatItem>
            <SyncStatLabel>Báscula</SyncStatLabel>
            <SyncStatValue $color={Colors.scale}>{scaleLogs.length}</SyncStatValue>
          </SyncStatItem>
        </SyncStatsGrid>
        <HelperText>Última sincronización: {formattedSync}</HelperText>

        <TemplateBox>
          <TemplateTitle>¿Aún no tienes tu Google Sheet?</TemplateTitle>
          <TemplateStep>
            1. Crea tu propia copia de la plantilla oficial en Google Drive.
          </TemplateStep>
          <TemplateStep>
            2. En tu copia, pulsa <Bold>Compartir → Cualquier persona con el enlace</Bold> (Lector).
          </TemplateStep>
          <TemplateStep>
            3. Pega arriba la URL de tu copia y pulsa <Bold>Guardar ID y Sincronizar</Bold>.
          </TemplateStep>
          <SecondaryButton onPress={handleOpenTemplate} activeOpacity={0.8}>
            <Ionicons name="copy-outline" size={17} color={Colors.primary} />
            <SecondaryButtonText>Crear mi copia de la plantilla</SecondaryButtonText>
          </SecondaryButton>
        </TemplateBox>
      </Card>

      <Card>
        <CardHeader>
          <IconBox $bg={Colors.scaleBg}>
            <Ionicons name="flame-outline" size={20} color={Colors.scale} />
          </IconBox>
          <HeaderTextWrap>
            <CardTitle>Parámetros Energéticos</CardTitle>
            <CardSubtitle>Base para cálculos de TDEE y cumplimiento</CardSubtitle>
          </HeaderTextWrap>
        </CardHeader>

        <BmrStatusBox>
          <BmrStatusWrap>
            <BmrStatusLabel>BMR ACTIVO EN CÁLCULOS</BmrStatusLabel>
            <BmrStatusValue>{activeBmr.bmr} kcal / día</BmrStatusValue>
            <BmrStatusNote>
              {activeBmr.source === 'bioimpedance'
                ? `Fuente: Pestaña Bascula (${activeBmr.scaleDate})`
                : 'Fuente: Valor configurado en Ajustes (sin pestaña Bascula)'}
            </BmrStatusNote>
          </BmrStatusWrap>
          <Ionicons name="scale-outline" size={24} color={Colors.scale} />
        </BmrStatusBox>

        <FormRow>
          <HalfCol>
            <FieldLabel>BMR por defecto (kcal)</FieldLabel>
            <StyledInput
              value={bmrInput}
              onChangeText={setBmrDraft}
              keyboardType="numeric"
              placeholder={String(ENERGY_CONFIG.DEFAULT_BMR_KCAL)}
              placeholderTextColor={Colors.textMuted}
            />
          </HalfCol>

          <HalfCol>
            <FieldLabel>Objetivo pasos / día</FieldLabel>
            <StyledInput
              value={stepsInput}
              onChangeText={setStepsDraft}
              keyboardType="numeric"
              placeholder="10000"
              placeholderTextColor={Colors.textMuted}
            />
          </HalfCol>
        </FormRow>

        <HelperText>
          Si tu Google Sheet incluye la pestaña &quot;Bascula&quot; con la columna BMR_kcal, su
          valor más reciente tendrá prioridad automática sobre este valor ({ENERGY_CONFIG.DEFAULT_BMR_KCAL} kcal).
        </HelperText>

        <SecondaryButton onPress={handleSaveParams} activeOpacity={0.8}>
          <Ionicons name="checkmark-circle-outline" size={18} color={Colors.primary} />
          <SecondaryButtonText>Guardar Parámetros</SecondaryButtonText>
        </SecondaryButton>
      </Card>

      <Card>
        <SectionMiniTitle>Modelo de Estimación TDEE</SectionMiniTitle>
        <FormulaLine>
          • <Bold>Basal (BMR):</Bold> Bioimpedancia o {settingsBMR} kcal
        </FormulaLine>
        <FormulaLine>
          • <Bold>NEAT Pasos:</Bold> pasos × (peso_kg × {ENERGY_CONFIG.STEPS_KCAL_PER_KG_FACTOR})
        </FormulaLine>
        <FormulaLine>
          • <Bold>Fuerza:</Bold> Gym {ENERGY_CONFIG.GYM_BASE_KCAL} kcal / Casa{' '}
          {ENERGY_CONFIG.HOME_BASE_KCAL} kcal + tonelaje × {ENERGY_CONFIG.VOLUME_KCAL_FACTOR} (máx +
          {ENERGY_CONFIG.MAX_VOLUME_BONUS_KCAL} kcal)
        </FormulaLine>
        <FormulaLine>
          • <Bold>Balance Neto:</Bold> Ingeridas − Gasto Total (negativo = déficit)
        </FormulaLine>
      </Card>

      <Card>
        <CollapsibleHeader
          onPress={() => setShowFormatGuide((prev) => !prev)}
          activeOpacity={0.75}
          accessibilityRole="button"
          accessibilityState={{ expanded: showFormatGuide }}
        >
          <CardHeaderLeft>
            <IconBox $bg={Colors.primaryBg}>
              <Ionicons name="document-text-outline" size={20} color={Colors.primary} />
            </IconBox>
            <HeaderTextWrap>
              <CardTitle>Formato del Google Sheet</CardTitle>
              <CardSubtitle>Pestañas, columnas y valores aceptados</CardSubtitle>
            </HeaderTextWrap>
          </CardHeaderLeft>
          <Ionicons
            name={showFormatGuide ? 'chevron-up' : 'chevron-down'}
            size={20}
            color={Colors.textMuted}
          />
        </CollapsibleHeader>

        {showFormatGuide ? (
          <CollapsibleBody>
            <GuideSection>
              <FormulaLine>
                • <Bold>Permisos:</Bold> El documento debe tener lectura pública (&quot;Cualquier
                persona con el enlace&quot;).
              </FormulaLine>
              <FormulaLine>
                • <Bold>Fechas y decimales:</Bold> Acepta <Bold>YYYY-MM-DD</Bold> o{' '}
                <Bold>DD/MM/YYYY</Bold>, y decimales con coma o punto (ej. 84,5 o 84.5).
              </FormulaLine>
            </GuideSection>

            <GuideSection>
              <GuideTabRow>
                <GuideTabTitle>Pestaña &quot;Deporte&quot;</GuideTabTitle>
                <MiniTag $bg={Colors.gymBg}>
                  <MiniTagText $color={Colors.gym}>Obligatoria</MiniTagText>
                </MiniTag>
              </GuideTabRow>
              <CodeBlock>
                <CodeText selectable>
                  Fecha, Semana_ISO, Tipo_Sesion, Grupo_Muscular, Ejercicio, Series, Repeticiones,
                  Peso_kg, Pasos_Diarios, Peso_Corporal_kg, Notas
                </CodeText>
              </CodeBlock>
              <FormulaLine>
                <Bold>Tipo_Sesion:</Bold> Gym, Casa o Descanso. En ejercicios sin lastre (p. ej.
                rueda abdominal) usa Peso_kg = 0.
              </FormulaLine>
            </GuideSection>

            <GuideSection>
              <GuideTabRow>
                <GuideTabTitle>Pestaña &quot;Comida&quot;</GuideTabTitle>
                <MiniTag $bg={Colors.nutritionBg}>
                  <MiniTagText $color={Colors.nutrition}>Obligatoria</MiniTagText>
                </MiniTag>
              </GuideTabRow>
              <CodeBlock>
                <CodeText selectable>
                  Fecha, Semana_ISO, Momento, Descripcion_Comida, Calorias_kcal, Proteinas_g,
                  Carbohidratos_g, Grasas_g, Alcohol, Notas
                </CodeText>
              </CodeBlock>
              <FormulaLine>
                <Bold>Momento:</Bold> Desayuno, Almuerzo, Cena, Snack o Resumen_Dia.{' '}
                <Bold>Alcohol:</Bold> Sí o No.
              </FormulaLine>
            </GuideSection>

            <GuideSection>
              <GuideTabRow>
                <GuideTabTitle>Pestaña &quot;Bascula&quot;</GuideTabTitle>
                <MiniTag $bg={Colors.scaleBg}>
                  <MiniTagText $color={Colors.scale}>Opcional</MiniTagText>
                </MiniTag>
              </GuideTabRow>
              <CodeBlock>
                <CodeText selectable>
                  Fecha, Peso_kg, BMR_kcal, Grasa_pct, Musculo_Esqueletico_kg, Grasa_Visceral,
                  Agua_pct, Notas
                </CodeText>
              </CodeBlock>
              <FormulaLine>
                <Bold>Consejo:</Bold> Pésate siempre en ayunas al levantarte para reducir la
                variación de hidratación en básculas BIA.
              </FormulaLine>
            </GuideSection>
          </CollapsibleBody>
        ) : null}
      </Card>

      <DangerButton onPress={handleClearCache} activeOpacity={0.7}>
        <Ionicons name="trash-outline" size={16} color={Colors.danger} />
        <DangerButtonText>Limpiar caché local de Google Sheets</DangerButtonText>
      </DangerButton>
    </ScreenScroll>
  );
}
