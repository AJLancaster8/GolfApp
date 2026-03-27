import React, {Component} from 'react';
import {StyleSheet, TouchableOpacity, Text, View, Image} from 'react-native';
import * as SecureStore from 'expo-secure-store';
import { Camera, CameraView } from 'expo-camera';

const STORAGE_KEY = 'count_value';

class App extends Component {
  cameraRef = React.createRef();

  state = {
    count: 100,
    hasPermission: null,
    cameraType: 'back',
    photoUri: null,
  };

  async componentDidMount() {
    this.restoreCount();
    const { status } = await Camera.requestCameraPermissionsAsync();
    this.setState({ hasPermission: status === 'granted' });
  }

  restoreCount = async () => {
    try {
      const saved = await SecureStore.getItemAsync(STORAGE_KEY);
      if (saved !== null) {
        const count = Number(saved);
        if (!Number.isNaN(count)) {
          this.setState({count});
        }
      }
    } catch (error) {
      console.warn('Unable to load saved count', error);
    }
  };

  saveCount = async (count) => {
    try {
      await SecureStore.setItemAsync(STORAGE_KEY, String(count));
    } catch (error) {
      console.warn('Unable to save count', error);
    }
  };

  onPress = () => {
    this.setState(
      (prevState) => ({
        count: prevState.count + 1,
      }),
      () => {
        this.saveCount(this.state.count);
      }
    );
  };

  takePicture = async () => {
    if (this.cameraRef.current) {
      const photo = await this.cameraRef.current.takePictureAsync();
      this.setState({ photoUri: photo.uri });
    }
  };

  switchCamera = () => {
    this.setState((prevState) => ({
      cameraType:
        prevState.cameraType === 'back'
          ? 'front'
          : 'back',
    }));
  };

  render() {
    const { hasPermission, cameraType, photoUri } = this.state;

    if (hasPermission === null) {
      return (
        <View style={styles.container}>
          <Text>Requesting camera permission...</Text>
        </View>
      );
    }

    if (hasPermission === false) {
      return (
        <View style={styles.container}>
          <Text>No access to camera</Text>
        </View>
      );
    }

    return (
      <View style={styles.container}>
        <View style={styles.cameraContainer}>
          <CameraView
            style={styles.camera}
            type={cameraType}
            ref={this.cameraRef}
          />
        </View>

        <View style={styles.controls}>
          <TouchableOpacity style={styles.button} onPress={this.takePicture}>
            <Text>Take Photo</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={this.switchCamera}>
            <Text>Switch Camera</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={this.onPress}>
            <Text>Click me</Text>
          </TouchableOpacity>

          <Text>You clicked {this.state.count} times</Text>
          {photoUri ? (
            <Image source={{ uri: photoUri }} style={styles.preview} />
          ) : null}
        </View>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 8,
  },
  cameraContainer: {
    width: '100%',
    height: 300,
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 12,
  },
  camera: {
    flex: 1,
  },
  controls: {
    width: '100%',
    alignItems: 'center',
  },
  button: {
    alignItems: 'center',
    backgroundColor: '#DDDDDD',
    padding: 10,
    marginBottom: 10,
    width: '90%',
  },
  preview: {
    width: 150,
    height: 200,
    marginTop: 8,
  },
});

export default App;