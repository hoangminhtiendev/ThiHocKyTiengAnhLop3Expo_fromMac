import { useEffect, useMemo, useRef, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';
import * as Haptics from 'expo-haptics';
import choosePhotoTopics from '@/data/choosePhotoTopics.json';
import ParticleBurst from '@/components/ParticleBurst';

interface Scene {
    id: number;
    imageUrls: string[];
    imageNames: string[];
    audioUrl: string;
    question: string;
    correctIndex: number;
    hint: string;
}

export default function ChoosePhotoDetail() {
    const { id } = useLocalSearchParams<'/choosePhoto/[id]'>();
    const router = useRouter();

    const topic = useMemo(
        () => choosePhotoTopics.find((t) => String(t.id) === id),
        [id],
    );

    const [sceneIndex, setSceneIndex] = useState(0);
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
    const [answered, setAnswered] = useState(false);
    const [imagesLoaded, setImagesLoaded] = useState([false, false, false]);
    const [showBurst, setShowBurst] = useState(false);
    const playedSceneRef = useRef<number | null>(null);

    const scenes = (topic?.scenes ?? []) as Scene[];
    const scene = scenes[sceneIndex];

    const player = useAudioPlayer(scene?.audioUrl || undefined);
    const status = useAudioPlayerStatus(player);

    // Reset per-scene state when moving to a new scene.
    useEffect(() => {
        setImagesLoaded([false, false, false]);
        playedSceneRef.current = null;
        if (scene?.audioUrl) {
            player.replace(scene.audioUrl);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [sceneIndex, topic?.id]);

    // Play the audio once all 3 images have loaded and are shown, and the
    // sound for this scene is ready — matching the SwiftUI flow of waiting
    // for images to render before playing audio.
    useEffect(() => {
        const allLoaded = imagesLoaded.every(Boolean);
        if (
            allLoaded &&
            status.isLoaded &&
            scene?.audioUrl &&
            playedSceneRef.current !== sceneIndex
        ) {
            playedSceneRef.current = sceneIndex;
            player.play();
        }
    }, [imagesLoaded, status.isLoaded, scene?.audioUrl, sceneIndex, player]);

    if (!topic) {
        return (
            <View style={styles.center}>
                <Text>Topic not found</Text>
            </View>
        );
    }

    const isCorrect = selectedIndex === scene.correctIndex;

    function handleImageLoaded(index: number) {
        setImagesLoaded((prev) => {
            const next = [...prev];
            next[index] = true;
            return next;
        });
    }

    function handleSelect(index: number) {
        if (answered) return;
        setSelectedIndex(index);
    }

    function handleSubmit() {
        if (selectedIndex === null) {
            Alert.alert('Hãy chọn một đáp án');
            return;
        }
        if (!answered) {
            setAnswered(true);
            if (isCorrect) {
                setShowBurst(true);
                Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            } else {
                Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
            }
            return;
        }
        if (sceneIndex < scenes.length - 1) {
            setSceneIndex(sceneIndex + 1);
            setSelectedIndex(null);
            setAnswered(false);
        } else {
            Alert.alert('Finished', 'Bạn đã hoàn thành chủ đề này!', [
                { text: 'OK', onPress: () => router.back() },
            ]);
        }
    }

    function borderColor(index: number) {
        if (!answered) {
            return selectedIndex === index ? '#3B82F6' : '#D1D5DB';
        }
        if (index === scene.correctIndex) return '#22C55E';
        if (index === selectedIndex) return '#EF4444';
        return '#D1D5DB';
    }

    return (
        <View style={styles.container}>
            <Stack.Screen options={{ title: topic.text }} />
            <Text style={styles.progress}>
                Question {sceneIndex + 1} / {scenes.length}
            </Text>
            {scene.question ? <Text style={styles.question}>{scene.question}</Text> : null}
            <View style={styles.imagesRow}>
                {scene.imageUrls.map((url, index) => (
                    <Pressable key={index} onPress={() => handleSelect(index)}>
                        <Image
                            source={{ uri: url }}
                            style={[styles.image, { borderColor: borderColor(index) }]}
                            contentFit="cover"
                            onLoad={() => handleImageLoaded(index)}
                        />
                    </Pressable>
                ))}
            </View>
            {answered && !isCorrect ? <Text style={styles.hint}>{scene.hint}</Text> : null}
            <Pressable style={styles.submitButton} onPress={handleSubmit}>
                <Text style={styles.submitLabel}>
                    {!answered ? 'Submit' : sceneIndex < scenes.length - 1 ? 'Next' : 'Finish'}
                </Text>
            </Pressable>
            {showBurst ? <ParticleBurst onComplete={() => setShowBurst(false)} /> : null}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 16,
    },
    center: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    progress: {
        fontSize: 14,
        color: '#666',
    },
    question: {
        fontSize: 18,
        fontWeight: '700',
        textAlign: 'center',
    },
    imagesRow: {
        flexDirection: 'row',
        gap: 16,
    },
    image: {
        width: 100,
        height: 100,
        borderRadius: 12,
        borderWidth: 4,
        backgroundColor: '#eee',
    },
    hint: {
        fontSize: 14,
        color: '#EF4444',
        textAlign: 'center',
    },
    submitButton: {
        marginTop: 12,
        backgroundColor: '#3B82F6',
        paddingVertical: 12,
        paddingHorizontal: 32,
        borderRadius: 999,
    },
    submitLabel: {
        color: '#fff',
        fontWeight: '700',
        fontSize: 16,
    },
});
