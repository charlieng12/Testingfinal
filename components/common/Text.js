import React from 'react';
import { Text as RNText } from 'react-native';
import { colors, typography } from '../../theme';

const Text = ({
  children,
  variant = 'body',
  color,
  align,
  style,
  numberOfLines,
  ellipsizeMode = 'tail',
  selectable = false,
  onPress,
  ...props
}) => {
  const variantStyle = typography[variant] || typography.body;

  const getColor = () => {
    if (color) {
      if (colors[color]) return colors[color];
      const key =
        'text' + color.charAt(0).toUpperCase() + color.slice(1);
      if (colors[key]) return colors[key];
      return color;
    }
    return variantStyle.color;
  };

  return (
    <RNText
      style={[
        variantStyle,
        { color: getColor() },
        align && { textAlign: align },
        style,
      ]}
      numberOfLines={numberOfLines}
      ellipsizeMode={ellipsizeMode}
      selectable={selectable}
      onPress={onPress}
      {...props}
    >
      {children}
    </RNText>
  );
};

export const H1 = (props) => <Text variant="h1" {...props} />;
export const H2 = (props) => <Text variant="h2" {...props} />;
export const H3 = (props) => <Text variant="h3" {...props} />;
export const Body = (props) => <Text variant="body" {...props} />;
export const BodyLarge = (props) => <Text variant="bodyLarge" {...props} />;
export const Caption = (props) => <Text variant="caption" {...props} />;
export const Label = (props) => <Text variant="label" {...props} />;

export default Text; 