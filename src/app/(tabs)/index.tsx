import { View, StyleSheet } from 'react-native';
import TopicCarousel from '@/components/TopicCarousel';
import testTopics from '@/data/testTopics.json';

export default function Tab() {
  return (
    <View style={styles.container}>
      <TopicCarousel topics={testTopics} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
});
