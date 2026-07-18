import { View, StyleSheet } from 'react-native';
import TopicCarousel from '@/components/TopicCarousel';
import multiChoiceTopics from '@/data/multiChoiceTopics.json';

export default function Tab() {
  return (
    <View style={styles.container}>
      <TopicCarousel topics={multiChoiceTopics} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
});
