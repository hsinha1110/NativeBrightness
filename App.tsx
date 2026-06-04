/**
 * Native Module Flow
 *
 * 1. BrightnessModule.kt
 *    - ReactContextBaseJavaModule extend karta hai
 *    - @ReactMethod JS se method call karne deta hai
 *
 * 2. BrightnessPackage.kt
 *    - Module ko React Native ke saath register karta hai
 *
 * 3. MainApplication.kt
 *    - packages.add(BrightnessPackage())
 *    - React Native ko package ke baare me batata hai
 *
 * 4. React Native
 *    - NativeModules se module access karte hain
 *
 * Flow:
 *
 * React Native
 *      ↓
 * NativeModules
 *      ↓
 * @ReactMethod
 *      ↓
 * BrightnessModule.kt
 *      ↓
 * Android API
 *      ↓
 * Brightness Updated
 *
 * Interview:
 * Native Module banaya, @ReactMethod se expose kiya,
 * ReactPackage me register kiya,
 * MainApplication me add kiya,
 * aur JS se NativeModules ke through call kiya.
 */
/**
/**
 * 
 * iOS Native Module Flow
 *
 * 1. Swift file me @objc method
 *    JavaScript ko expose karti hai.
 *
 * 2. Bridge file (RCT_EXTERN_MODULE)
 *    React Native ko batati hai ki
 *    kaunse methods available hain.
 *
 * 3. React Native me NativeModules
 *    ke through us method ko call karte hain.
 *
 * Flow:
 *
 * React Native
 *      ↓
 * NativeModules
 *      ↓
 * Bridge File
 *      ↓
 * Swift Module
 *      ↓
 * iOS API
 */
import React, { useState } from 'react';
import { View, Text, NativeModules } from 'react-native';
import Slider from '@react-native-community/slider';

const { BrightnessModule } = NativeModules;

const App = () => {
  const [brightness, setBrightness] = useState(0.5);

  BrightnessModule.setBrightness(0.1);
  BrightnessModule.setBrightness(1.0);
  const handleBrightnessChange = (value: number) => {
    // Slider value update
    setBrightness(value);

    // JS -> Native Module Call
    BrightnessModule.setBrightness(value);
  };

  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: 20,
      }}
    >
      <Text
        style={{
          fontSize: 20,
          textAlign: 'center',
          marginBottom: 20,
        }}
      >
        Brightness: {(brightness * 100).toFixed(0)}%
      </Text>

      <Slider
        minimumValue={0}
        maximumValue={1}
        step={0.01}
        value={brightness}
        onValueChange={handleBrightnessChange}
      />
    </View>
  );
};

export default App;
