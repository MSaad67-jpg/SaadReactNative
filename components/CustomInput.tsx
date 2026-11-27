import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  KeyboardTypeOptions,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

// Props let us reuse this one input for every field
type CustomInputProps = {
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
  keyboardType?: KeyboardTypeOptions;
  autoCapitalize?: 'none' | 'words';
  leftElement?: React.ReactNode;
  rightElement?: React.ReactNode;
};

const CustomInput = ({
  label,
  placeholder,
  value,
  onChangeText,
  keyboardType = 'default',
  autoCapitalize = 'none',
  leftElement,
  rightElement,
  secureTextEntry = false,
}: CustomInputProps) => {
  // Used by the eye button to show or hide the password
  const [showText, setShowText] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>

      <View style={styles.inputBox}>
        {leftElement}

        <TextInput
          style={styles.input}
          placeholderTextColor="#9CA3AF"
          placeholder={placeholder}
          value={value}
          onChangeText={onChangeText}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          autoCorrect={false}
          secureTextEntry={secureTextEntry && !showText}
        />

        {rightElement}

        {secureTextEntry && (
          <TouchableOpacity
            style={styles.eyeButton}
            onPress={() => setShowText(!showText)}
            accessibilityLabel={showText ? 'Hide password' : 'Show password'}>
            <View style={styles.eye}>
              <View style={styles.pupil} />
            </View>
            {!showText && <View style={styles.slash} />}
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginBottom: 16,
  },
  label: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 6,
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 46,
    borderWidth: 1,
    borderColor: '#EDF1F3',
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
  },
  input: {
    flex: 1,
    height: '100%',
    paddingHorizontal: 14,
    paddingVertical: 0,
    fontSize: 14,
    color: '#1A1C1E',
  },
  eyeButton: {
    width: 44,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  eye: {
    width: 18,
    height: 12,
    borderWidth: 1.5,
    borderColor: '#9CA3AF',
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pupil: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#9CA3AF',
  },
  slash: {
    position: 'absolute',
    width: 20,
    height: 1.5,
    backgroundColor: '#9CA3AF',
    transform: [{rotate: '-40deg'}],
  },
});

export default CustomInput;
