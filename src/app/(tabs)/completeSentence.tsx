import { View, StyleSheet } from 'react-native';
import TopicCarousel from '@/components/TopicCarousel';
import completeSentenceTopics from '@/data/completeSentenceTopics.json';

export default function Tab() {
  return (
    <View style={styles.container}>
      <TopicCarousel topics={completeSentenceTopics} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
});
