import React from 'react';
import Svg, { Rect, Path, Circle } from 'react-native-svg';

interface AppIconProps {
  width?: number;
  height?: number;
  backgroundColor?: string;
  iconColor?: string;
  accentColor?: string;
}

const AppIcon = ({
  width = 1024,
  height = 1024,
  backgroundColor = '#14213D',
  iconColor = '#F5F3EE',
  accentColor = '#1E4D40',
}: AppIconProps) => (
  <Svg
    width={width}
    height={height}
    viewBox="0 0 1024 1024"
    fill="none"
  >
    <Rect
      width={1024}
      height={1024}
      fill={backgroundColor}
    />

    <Path
      d="M298.667 362.667L512 704L725.333 362.667"
      stroke={iconColor}
      strokeWidth={85.3333}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />

    <Circle
      cx={746.667}
      cy={298.667}
      r={53.3333}
      fill={accentColor}
    />
  </Svg>
);

export default AppIcon;