
import React from 'react';
import Svg, { Rect, Path, Circle } from 'react-native-svg';

// App Icon Props
interface AppIconProps {
  width?: number;
  height?: number;
  backgroundColor?: string;
  iconColor?: string;
  accentColor?: string;
}

// Reusable Icon Props
interface IconProps {
  width?: number;
  height?: number;
  iconColor?: string;
}

type HomeIconProps = IconProps;
type CalendarIconProps = IconProps;
type MessageIconProps = IconProps;
type GridIconProps = IconProps;
type ProfileIconProps = IconProps;

// App Icon
export const AppIcon = ({
  width = 1024,
  height = 1024,
  backgroundColor = '#14213D',
  iconColor = '#F5F3EE',
  accentColor = '#1E4D40',
}: AppIconProps) => (
  <Svg width={width} height={height} viewBox="0 0 1024 1024" fill="none">
    <Rect width={1024} height={1024} fill={backgroundColor} />
    <Path
      d="M298.667 362.667L512 704L725.333 362.667"
      stroke={iconColor}
      strokeWidth={85.3333}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
    <Circle cx={746.667} cy={298.667} r={53.3333} fill={accentColor} />
  </Svg>
);

// Home Icon
export const HomeIcon = ({
  width = 22,
  height = 22,
  iconColor = '#FFC107',
}: HomeIconProps) => (
  <Svg width={width} height={height} viewBox="0 0 22 22" fill="none">
    <Path
      d="M2.75 9.625L11 2.75L19.25 9.625V19.25H2.75V9.625Z"
      stroke={iconColor}
      strokeWidth={1.74167}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M8.25 19.25V12.8333H13.75V19.25"
      stroke={iconColor}
      strokeWidth={1.74167}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

// Calendar Icon
export const CalendarIcon = ({
  width = 19,
  height = 20,
  iconColor = '#9FB0D4',
}: CalendarIconProps) => (
  <Svg width={width} height={height} viewBox="0 0 19 20" fill="none">
    <Path
      d="M2.65853 2.65839H15.4919C16.5044 2.65839 17.3252 3.4792 17.3252 4.49172V17.3251C17.3252 18.3376 16.5044 19.1584 15.4919 19.1584H2.65853C1.64601 19.1584 0.825195 18.3376 0.825195 17.3251V4.49172C0.825195 3.4792 1.64601 2.65839 2.65853 2.65839Z"
      stroke={iconColor}
      strokeWidth={1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M12.7419 0.825012V4.49168M5.40853 0.825012V4.49168M0.825195 8.15835H17.3252"
      stroke={iconColor}
      strokeWidth={1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

// Message Icon
export const MessageIcon = ({
  width = 19,
  height = 19,
  iconColor = '#9FB0D4',
}: MessageIconProps) => (
  <Svg width={width} height={height} viewBox="0 0 19 19" fill="none">
    <Path
      d="M17.3252 11.825C17.3252 12.3112 17.132 12.7776 16.7882 13.1214C16.4444 13.4652 15.9781 13.6583 15.4919 13.6583H4.49186L0.825195 17.325V2.65835C0.825195 2.17212 1.01835 1.7058 1.36217 1.36198C1.70598 1.01817 2.1723 0.825012 2.65853 0.825012H15.4919C15.9781 0.825012 16.4444 1.01817 16.7882 1.36198C17.132 1.7058 17.3252 2.17212 17.3252 2.65835V11.825Z"
      stroke={iconColor}
      strokeWidth={1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

// Grid Icon
export const GridIcon = ({
  width = 19,
  height = 19,
  iconColor = '#9FB0D4',
}: GridIconProps) => (
  <Svg width={width} height={height} viewBox="0 0 19 19" fill="none">
    <Path
      d="M2.2002 0.825012H5.86686C6.62625 0.825012 7.24186 1.44062 7.24186 2.20001V5.86668C7.24186 6.62607 6.62625 7.24168 5.86686 7.24168H2.2002C1.4408 7.24168 0.825195 6.62607 0.825195 5.86668V2.20001C0.825195 1.44062 1.4408 0.825012 2.2002 0.825012Z"
      stroke={iconColor}
      strokeWidth={1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M12.2837 0.825012H15.9504C16.7097 0.825012 17.3254 1.44062 17.3254 2.20001V5.86668C17.3254 6.62607 16.7097 7.24168 15.9504 7.24168H12.2837C11.5243 7.24168 10.9087 6.62607 10.9087 5.86668V2.20001C10.9087 1.44062 11.5243 0.825012 12.2837 0.825012Z"
      stroke={iconColor}
      strokeWidth={1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M2.2002 10.9083H5.86686C6.62625 10.9083 7.24186 11.5239 7.24186 12.2833V15.95C7.24186 16.7094 6.62625 17.325 5.86686 17.325H2.2002C1.4408 17.325 0.825195 16.7094 0.825195 15.95V12.2833C0.825195 11.5239 1.4408 10.9083 2.2002 10.9083Z"
      stroke={iconColor}
      strokeWidth={1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M12.2837 10.9083H15.9504C16.7097 10.9083 17.3254 11.5239 17.3254 12.2833V15.95C17.3254 16.7094 16.7097 17.325 15.9504 17.325H12.2837C11.5243 17.325 10.9087 16.7094 10.9087 15.95V12.2833C10.9087 11.5239 11.5243 10.9083 12.2837 10.9083Z"
      stroke={iconColor}
      strokeWidth={1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

// Profile Icon
export const ProfileIcon = ({
  width = 17,
  height = 18,
  iconColor = '#9FB0D4',
}: ProfileIconProps) => (
  <Svg width={width} height={height} viewBox="0 0 17 18" fill="none">
    <Path
      d="M11.8255 4.49168C11.8255 6.51672 10.1839 8.15835 8.15885 8.15835C6.13381 8.15835 4.49219 6.51672 4.49219 4.49168C4.49219 2.46663 6.13381 0.825012 8.15885 0.825012C10.1839 0.825012 11.8255 2.46663 11.8255 4.49168Z"
      stroke={iconColor}
      strokeWidth={1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M0.825195 16.4083C0.825195 14.4634 1.59781 12.5982 2.97308 11.2229C4.34835 9.84763 6.21361 9.07501 8.15853 9.07501C10.1034 9.07501 11.9687 9.84763 13.344 11.2229C14.7192 12.5982 15.4919 14.4634 15.4919 16.4083"
      stroke={iconColor}
      strokeWidth={1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);
interface NotificationIconProps {
  width?: number;
  height?: number;
  iconColor?: string;
  backgroundColor?: string;
}

export const NotificationIcon = ({
  width = 20,
  height = 20,
  iconColor = '#FFFFFF',
  backgroundColor = 'transparent',
}: NotificationIconProps) => (
  <Svg
    width={width}
    height={height}
    viewBox="0 0 20 20"
    fill="none"
  >
    {backgroundColor !== 'transparent' && (
      <Rect width={20} height={20} fill={backgroundColor} />
    )}

    <Path
      d="M5 6.66666C5 5.34058 5.52678 4.06881 6.46447 3.13113C7.40215 2.19345 8.67392 1.66666 10 1.66666C11.3261 1.66666 12.5979 2.19345 13.5355 3.13113C14.4732 4.06881 15 5.34058 15 6.66666C15 12.5 17.5 14.1667 17.5 14.1667H2.5C2.5 14.1667 5 12.5 5 6.66666Z"
      stroke={iconColor}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    <Path
      d="M8.5835 17.5C8.72298 17.7537 8.92804 17.9653 9.17724 18.1127C9.42644 18.26 9.71065 18.3378 10.0002 18.3378C10.2897 18.3378 10.5739 18.26 10.8231 18.1127C11.0723 17.9653 11.2773 17.7537 11.4168 17.5"
      stroke={iconColor}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);
// Pin Icon
export const PinIcon = ({
  width = 14,
  height = 14,
  iconColor = '#FFC107',
}: IconProps = {}) => (
  <Svg width={width} height={height} viewBox="0 0 14 14" fill="none">
    <Path
      d="M11.6668 5.83333C11.6668 9.33333 7.00016 12.8333 7.00016 12.8333C7.00016 12.8333 2.3335 9.33333 2.3335 5.83333C2.3335 4.59565 2.82516 3.40867 3.70033 2.5335C4.5755 1.65833 5.76249 1.16666 7.00016 1.16666C8.23784 1.16666 9.42482 1.65833 10.3 2.5335C11.1752 3.40867 11.6668 4.59565 11.6668 5.83333Z"
      stroke={iconColor}
      strokeWidth={1.16667}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M8.75 5.83334C8.75 6.79983 7.9665 7.58334 7 7.58334C6.0335 7.58334 5.25 6.79983 5.25 5.83334C5.25 4.86684 6.0335 4.08334 7 4.08334C7.9665 4.08334 8.75 4.86684 8.75 5.83334Z"
      stroke={iconColor}
      strokeWidth={1.16667}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

// Chevron Down Icon
export const ChevronDownIcon = ({
  width = 14,
  height = 14,
  iconColor = '#B9C4DD',
}: IconProps = {}) => (
  <Svg width={width} height={height} viewBox="0 0 14 14" fill="none">
    <Path
      d="M3.5 5.25L7 8.75L10.5 5.25"
      stroke={iconColor}
      strokeWidth={1.16667}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);
// Search Icon
export const SearchIcon = ({
  width = 18,
  height = 18,
  iconColor = '#6B7591',
}: IconProps = {}) => (
  <Svg width={width} height={height} viewBox="0 0 18 18" fill="none">
    <Path
      d="M14.25 8.25C14.25 11.5637 11.5637 14.25 8.25 14.25C4.93629 14.25 2.25 11.5637 2.25 8.25C2.25 4.93629 4.93629 2.25 8.25 2.25C11.5637 2.25 14.25 4.93629 14.25 8.25Z"
      stroke={iconColor}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M15.7499 15.75L12.5249 12.525"
      stroke={iconColor}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);
export const FilterIcon = ({
  width = 22,
  height = 22,
  iconColor = '#14213D',
}: IconProps) => (
  <Svg width={width} height={height} viewBox="0 0 24 24" fill="none">
    <Path
      d="M4 8H11M16 8H20M4 16H8M13 16H20"
      stroke={iconColor}
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Circle cx={13.5} cy={8} r={2.5} stroke={iconColor} strokeWidth={1.75} />
    <Circle cx={10.5} cy={16} r={2.5} stroke={iconColor} strokeWidth={1.75} />
  </Svg>
);