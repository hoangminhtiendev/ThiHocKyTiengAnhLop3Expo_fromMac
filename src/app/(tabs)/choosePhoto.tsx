import { View, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import TopicCarousel from '@/components/TopicCarousel';
import choosePhotoTopics from '@/data/choosePhotoTopics.json';

export default function Tab() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <TopicCarousel
        topics={choosePhotoTopics}
        onSelectTopic={(topic) =>
          router.push({ pathname: '/choosePhoto/[id]', params: { id: String(topic.id) } })
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
});
