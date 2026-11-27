import React from 'react';
import {Text, TouchableOpacity, StyleSheet} from 'react-native';

// One reusable button: 'primary' is blue, 'outline' is white
type CustomButtonProps = {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'outline';
  icon?: React.ReactNode;
};

const CustomButton = ({
  title,
  onPress,
  variant = 'primary',
  icon,
}: CustomButtonProps) => {
  const isOutline = variant === 'outline';

  return (
    <TouchableOpacity
      style={[styles.button, isOutline && styles.outlineButton]}
      onPress={onPress}
      activeOpacity={0.8}>
      {icon}
      <Text style={[styles.buttonText, isOutline && styles.outlineText]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    width: '100%',
    height: 50,
    backgroundColor: '#2563EB',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 5,
  },
  outlineButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EDF1F3',
    marginTop: 12,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  outlineText: {
    color: '#1A1C1E',
  },
});

export default CustomButton;
