import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/theme';
import {
  CardContainer,
  CardTitle,
  HeaderRow,
  IconWrapper,
  SubtitleText,
  ValueText,
} from './StatCard.styles';

export interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: keyof typeof Ionicons.glyphMap;
  color?: string;
  bgLight?: string;
  style?: StyleProp<ViewStyle>;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  subtitle,
  icon,
  color = Colors.primary,
  bgLight,
  style,
}) => {
  return (
    <CardContainer style={style}>
      <HeaderRow>
        <CardTitle numberOfLines={1}>{title}</CardTitle>
        {icon ? (
          <IconWrapper $bg={bgLight || `${color}1A`}>
            <Ionicons name={icon} size={18} color={color} />
          </IconWrapper>
        ) : null}
      </HeaderRow>
      <ValueText $color={color}>{value}</ValueText>
      {subtitle ? <SubtitleText>{subtitle}</SubtitleText> : null}
    </CardContainer>
  );
};
