import { View, StyleSheet } from 'react-native';
import TopicCarousel from '@/components/TopicCarousel';
import pairingGameTopics from '@/data/pairingGameTopics.json';

export default function Tab() {
  return (
    <View style={styles.container}>
      <TopicCarousel topics={pairingGameTopics} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
});
