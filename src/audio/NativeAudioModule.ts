/**
 * Native Audio Module TypeScript bridge
 * Interface for React Native native module
 */

import { NativeModules, NativeEventEmitter, Platform } from 'react-native';

interface NativeAudioModuleInterface {
  startListening(): Promise<void>;
  stopListening(): void;
  playTone(frequency: number, duration: number): Promise<void>;
  stopTone(): void;
}

// Get the native module
const { AudioModule } = NativeModules;

// Create event emitter
const audioModuleEmitter = new NativeEventEmitter(AudioModule);

class NativeAudioModule implements NativeAudioModuleInterface {
  private pitchListeners: Map<string, (pitch: number) => void> = new Map();

  async startListening(): Promise<void> {
    if (Platform.OS !== 'ios') {
      throw new Error('Native audio module is only available on iOS');
    }
    
    if (!AudioModule) {
      throw new Error('AudioModule native module is not available');
    }

    try {
      await AudioModule.startListening();
    } catch (error) {
      console.error('Error starting audio listening:', error);
      throw error;
    }
  }

  stopListening(): void {
    if (Platform.OS !== 'ios' || !AudioModule) {
      return;
    }

    AudioModule.stopListening();
    
    // Remove all listeners
    this.pitchListeners.clear();
  }

  async playTone(frequency: number, duration: number = 2.0): Promise<void> {
    if (Platform.OS !== 'ios' || !AudioModule) {
      throw new Error('Native audio module is only available on iOS');
    }

    try {
      await AudioModule.playTone(frequency, duration);
    } catch (error) {
      console.error('Error playing tone:', error);
      throw error;
    }
  }

  stopTone(): void {
    if (Platform.OS !== 'ios' || !AudioModule) {
      return;
    }

    AudioModule.stopTone();
  }

  addPitchListener(callback: (pitch: number) => void): () => void {
    if (Platform.OS !== 'ios' || !AudioModule) {
      return () => {};
    }

    const listenerId = `pitch_${Date.now()}_${Math.random()}`;
    this.pitchListeners.set(listenerId, callback);

    const subscription = audioModuleEmitter.addListener('onPitchDetected', (event: { pitch: number }) => {
      callback(event.pitch);
    });

    return () => {
      subscription.remove();
      this.pitchListeners.delete(listenerId);
    };
  }
}

export const nativeAudioModule = new NativeAudioModule();
