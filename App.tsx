
import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
  TouchableOpacity,
} from 'react-native';

import CustomInput from './components/CustomInput';
import CustomButton from './components/CustomButton';

const App = () => {
  // Sign Up states
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [phone, setPhone] = useState('');

  // Login states
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // All registered users are saved in this array
  const [users, setUsers] = useState<
    {
      fullName: string;
      email: string;
      password: string;
      birthDate: string;
      phone: string;
    }[]
  >([]);

  // Decides which screen to show. The app starts on sign up
  const [currentScreen, setCurrentScreen] = useState('signup');

  // Runs when Register is pressed
  const handleRegister = () => {
    if (!fullName || !email || !password) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    // Make an object for the new user
    const newUser = {
      fullName,
      email: email.trim().toLowerCase(),
      password,
      birthDate,
      phone,
    };

    // Add the new user without removing the old ones
    setUsers(previousUsers => [...previousUsers, newUser]);

    setFullName('');
    setEmail('');
    setPassword('');
    setBirthDate('');
    setPhone('');

    setCurrentScreen('login');

    Alert.alert('Success', 'Registration successful!');
  };

  // Runs when Log In is pressed
  const handleLogin = () => {
    if (!loginEmail || !loginPassword) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    // Look for a user with the same email and password
    const foundUser = users.find(
      user =>
        user.email === loginEmail.trim().toLowerCase() &&
        user.password === loginPassword,
    );

    if (foundUser) {
      Alert.alert('Success', 'User login successfully');
    } else {
      Alert.alert('Error', 'User not found');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.form}>

        {/* Conditional rendering: show sign up or login */}
        {currentScreen === 'signup' ? (
          <>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => setCurrentScreen('login')}
              accessibilityLabel="Go to login">
              <Text style={styles.backArrow}>←</Text>
            </TouchableOpacity>

            <Text style={styles.title}>Sign up</Text>

            <Text style={styles.subtitle}>
              Create an account to continue!
            </Text>

            <CustomInput
              label="Full Name"
              placeholder="Lois Becket"
              value={fullName}
              onChangeText={setFullName}
              autoCapitalize="words"
            />

            <CustomInput
              label="Email"
              placeholder="Loisbecket@gmail.com"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
            />

            <CustomInput
              label="Birth of date"
              placeholder="18/03/2024"
              value={birthDate}
              onChangeText={setBirthDate}
              keyboardType="numbers-and-punctuation"
              rightElement={
                <View style={styles.calendar}>
                  <View style={styles.calendarTop} />
                </View>
              }
            />

            <CustomInput
              label="Phone Number"
              placeholder="(454) 726-0592"
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
              leftElement={
                <View style={styles.flagBox}>
                  <View style={styles.flag}>
                    <View style={styles.flagStripe} />
                    <View style={styles.flagGreen}>
                      <View style={styles.moon} />
                      <View style={styles.moonCut} />
                      <Text style={styles.star}>★</Text>
                    </View>
                  </View>
                  <View style={styles.chevron} />
                </View>
              }
            />

            <CustomInput
              label="Set Password"
              placeholder="*******"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={true}
            />

            <CustomButton
              title="Register"
              onPress={handleRegister}
            />

            <Text style={styles.footerText}>
              Already have an account?{'  '}
              <Text
                style={styles.link}
                onPress={() => setCurrentScreen('login')}>
                Login
              </Text>
            </Text>
          </>
        ) : (
          <>
            <View style={styles.logoRow}>
              <View style={styles.logoMark}>
                <Text style={styles.logoPlus}>+</Text>
              </View>
              <Text style={styles.logoText}>Logoipsum</Text>
            </View>

            <Text style={styles.title}>{'Sign in to your\nAccount'}</Text>

            <Text style={styles.subtitle}>
              Enter your email and password to log in
            </Text>

            <CustomInput
              label="Email"
              placeholder="Loisbecket@gmail.com"
              value={loginEmail}
              onChangeText={setLoginEmail}
              keyboardType="email-address"
            />

            <CustomInput
              label="Password"
              placeholder="*******"
              value={loginPassword}
              onChangeText={setLoginPassword}
              secureTextEntry={true}
            />

            <TouchableOpacity
              style={styles.forgotButton}
              onPress={() =>
                Alert.alert(
                  'Forgot Password',
                  'Password reset is not available in this app.',
                )
              }>
              <Text style={styles.link}>Forgot Password ?</Text>
            </TouchableOpacity>

            <CustomButton
              title="Log In"
              onPress={handleLogin}
            />

            <View style={styles.dividerRow}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>Or</Text>
              <View style={styles.dividerLine} />
            </View>

            <CustomButton
              title="Continue with Google"
              variant="outline"
              icon={<Text style={styles.googleIcon}>G</Text>}
              onPress={() =>
                Alert.alert('Google', 'Google sign-in is not connected yet.')
              }
            />

            <CustomButton
              title="Continue with Facebook"
              variant="outline"
              icon={
                <View style={styles.facebookIcon}>
                  <Text style={styles.facebookLetter}>f</Text>
                </View>
              }
              onPress={() =>
                Alert.alert('Facebook', 'Facebook sign-in is not connected yet.')
              }
            />

            <Text style={styles.footerText}>
              Don't have an account?{'  '}
              <Text
                style={styles.link}
                onPress={() => setCurrentScreen('signup')}>
                Sign Up
              </Text>
            </Text>
          </>
        )}

      </View>
    </ScrollView>
  );
};

// Styles
const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    padding: 25,
  },

  form: {
    width: '100%',
  },

  backButton: {
    alignSelf: 'flex-start',
    paddingVertical: 6,
    paddingRight: 16,
    marginBottom: 14,
  },

  backArrow: {
    fontSize: 24,
    color: '#1A1C1E',
  },

  footerText: {
    textAlign: 'center',
    marginTop: 25,
    color: '#6C7278',
    fontSize: 13,
  },

  link: {
    color: '#2563EB',
    fontWeight: '600',
  },

  calendar: {
    width: 16,
    height: 16,
    marginRight: 14,
    borderWidth: 1.5,
    borderColor: '#9CA3AF',
    borderRadius: 3,
  },

  calendarTop: {
    height: 4,
    borderBottomWidth: 1.5,
    borderColor: '#9CA3AF',
  },

  flagBox: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'stretch',
    paddingHorizontal: 12,
    borderRightWidth: 1,
    borderColor: '#EDF1F3',
  },

  flag: {
    flexDirection: 'row',
    width: 21,
    height: 14,
  },

  flagStripe: {
    width: 5,
    height: 14,
    backgroundColor: '#FFFFFF',
    borderWidth: 0.5,
    borderColor: '#D1D5DB',
  },

  flagGreen: {
    width: 16,
    height: 14,
    backgroundColor: '#01411C',
  },

  moon: {
    position: 'absolute',
    left: 3,
    top: 3,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FFFFFF',
  },

  // A green circle on top of the white one makes the crescent
  moonCut: {
    position: 'absolute',
    left: 5,
    top: 2,
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: '#01411C',
  },

  star: {
    position: 'absolute',
    left: 9,
    top: 1,
    fontSize: 5,
    lineHeight: 6,
    color: '#FFFFFF',
  },

  chevron: {
    width: 6,
    height: 6,
    marginLeft: 8,
    marginBottom: 3,
    borderRightWidth: 1.5,
    borderBottomWidth: 1.5,
    borderColor: '#9CA3AF',
    transform: [{rotate: '45deg'}],
  },

  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },

  logoMark: {
    width: 22,
    height: 22,
    marginRight: 7,
    backgroundColor: '#335CFF',
    borderRadius: 4,
    borderBottomLeftRadius: 11,
    borderBottomRightRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
  },

  logoPlus: {
    color: '#FFFFFF',
    fontSize: 16,
    lineHeight: 19,
    fontWeight: 'bold',
  },

  logoText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111845',
  },

  forgotButton: {
    alignSelf: 'flex-end',
    marginBottom: 18,
  },

  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 22,
    marginBottom: 10,
  },

  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#EDF1F3',
  },

  dividerText: {
    marginHorizontal: 14,
    color: '#6C7278',
    fontSize: 12,
  },

  googleIcon: {
    marginRight: 10,
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4285F4',
  },

  facebookIcon: {
    width: 20,
    height: 20,
    marginRight: 10,
    borderRadius: 10,
    backgroundColor: '#1877F2',
    alignItems: 'center',
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },

  facebookLetter: {
    color: '#FFFFFF',
    fontSize: 18,
    lineHeight: 19,
    fontWeight: 'bold',
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#222222',
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 16,
    color: '#777777',
    marginBottom: 35,
  },

});

export default App;
