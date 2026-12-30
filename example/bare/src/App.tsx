import { useRef } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import { TrueSheet } from '@lodev09/react-native-true-sheet';

// The sheet is clear and has no elevation. Only the card should be visible.
const App = () => {
  const sheet = useRef<TrueSheet>(null);

  return (
    <View style={styles.screen}>
      <Button title="Open sheet" onPress={() => sheet.current?.present()} />
      <TrueSheet
        ref={sheet}
        name="card"
        detents={['auto']}
        backgroundColor="transparent"
        cornerRadius={0}
        elevation={0}
        grabber={false}
        dimBlur="light"
        dimOpacity={0.4}
      >
        <View style={styles.card}>
          <Text style={styles.title}>Card title</Text>
          <Text style={styles.text}>The sheet around this card is transparent.</Text>
          <Button title="Close" onPress={() => sheet.current?.dismiss()} />
        </View>
      </TrueSheet>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f2f2f2',
  },
  card: {
    gap: 12,
    margin: 16,
    padding: 24,
    borderRadius: 32,
    backgroundColor: 'white',
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
  },
  text: {
    fontSize: 16,
  },
});

export default App;
