import Svg, { Circle } from 'react-native-svg';

interface FilledCircleIconProps {
  fill?: string;
  size?: number;
}

export const FilledCircleIcon = ({
  fill = '#000000',
  size = 10,
}: FilledCircleIconProps) => (
  <Svg width={size} height={size} viewBox="0 0 10 10">
    <Circle cx="5" cy="5" r="5" fill={fill} />
  </Svg>
);
