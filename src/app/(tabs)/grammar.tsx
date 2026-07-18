import { View, StyleSheet } from 'react-native';
import TopicCarousel from '@/components/TopicCarousel';
import grammarTopics from '@/data/grammarTopics.json';

export default function Tab() {
  return (
    <View style={styles.container}>
      <TopicCarousel topics={grammarTopics} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
});
