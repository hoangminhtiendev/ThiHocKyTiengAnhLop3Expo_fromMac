import { useEffect } from 'react';
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { Image } from 'expo-image';
import Animated, {
    Easing,
    Extrapolation,
    FadeInDown,
    interpolate,
    useAnimatedScrollHandler,
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withSequence,
    withSpring,
    withTiming,
    type SharedValue,
} from 'react-native-reanimated';

export interface Topic {
    id: number;
    text: string;
    imageUrl: string;
}

interface TopicCarouselProps {
    topics: Topic[];
    onSelectTopic?: (topic: Topic) => void;
}

const CARD_COLORS = ['#FFD3E0', '#FFF3B0', '#C8F4DE', '#C9E4FF', '#E4D4FF', '#FFDAB9'];
const CARD_WIDTH = 140;
const GAP = 20;
const PADDING_HORIZONTAL = 20;
const ITEM_WIDTH = CARD_WIDTH + GAP;
const CURVE_HEIGHT = 134;

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

function TopicCard({
    item,
    index,
    scrollX,
    viewportWidth,
    onPress,
}: {
    item: Topic;
    index: number;
    scrollX: SharedValue<number>;
    viewportWidth: number;
    onPress?: (topic: Topic) => void;
}) {
    const scale = useSharedValue(1);
    const bounce = useSharedValue(0);

    useEffect(() => {
        bounce.value = withRepeat(
            withSequence(
                withTiming(-8, { duration: 550 + index * 60, easing: Easing.inOut(Easing.quad) }),
                withTiming(0, { duration: 550 + index * 60, easing: Easing.inOut(Easing.quad) }),
            ),
            -1,
            true,
        );
    }, [bounce, index]);

    // Card rises as it scrolls toward the center of the viewport, and
    // eases back down as it moves away — a moving hill that follows scroll.
    const itemCenterX = PADDING_HORIZONTAL + index * ITEM_WIDTH + CARD_WIDTH / 2;
    const centeredScrollX = itemCenterX - viewportWidth / 2;

    const animatedStyle = useAnimatedStyle(() => {
        const curveOffset = interpolate(
            scrollX.value,
            [centeredScrollX - ITEM_WIDTH, centeredScrollX, centeredScrollX + ITEM_WIDTH],
            [0, -CURVE_HEIGHT, 0],
            Extrapolation.CLAMP,
        );

        return {
            transform: [
                { translateY: bounce.value + curveOffset },
                { scale: scale.value },
                { rotate: index % 2 === 0 ? '-4deg' : '4deg' },
            ],
        };
    });

    const color = CARD_COLORS[index % CARD_COLORS.length];

    return (
        <Animated.View entering={FadeInDown.delay(index * 90).springify().damping(9)}>
            <AnimatedPressable
                style={[styles.card, { backgroundColor: color }, animatedStyle]}
                onPressIn={() => { scale.value = withSpring(0.88); }}
                onPressOut={() => { scale.value = withSpring(1); }}
                onPress={() => onPress?.(item)}
            >
                <View style={styles.imageRing}>
                    <Image source={{ uri: item.imageUrl }} style={styles.image} contentFit="cover" />
                </View>
                <Text style={styles.label} numberOfLines={2}>{item.text}</Text>
            </AnimatedPressable>
        </Animated.View>
    );
}

export default function TopicCarousel({ topics, onSelectTopic }: TopicCarouselProps) {
    const { width: viewportWidth } = useWindowDimensions();
    const scrollX = useSharedValue(0);

    const scrollHandler = useAnimatedScrollHandler((event) => {
        scrollX.value = event.contentOffset.x;
    });

    return (
        <View style={styles.wrapper}>
            <Animated.FlatList
                horizontal
                data={topics}
                keyExtractor={(item) => String(item.id)}
                showsHorizontalScrollIndicator={false}
                showsVerticalScrollIndicator={false}
                alwaysBounceVertical={false}
                directionalLockEnabled
                overScrollMode="never"
                onScroll={scrollHandler}
                scrollEventThrottle={16}
                contentContainerStyle={styles.list}
                renderItem={({ item, index }) => (
                    <TopicCard
                        item={item}
                        index={index}
                        scrollX={scrollX}
                        viewportWidth={viewportWidth}
                        onPress={onSelectTopic}
                    />
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    wrapper: {
        flex: 1,
        justifyContent: 'center',
        marginBottom: 40,
    },
    list: {
        paddingHorizontal: 20,
        paddingTop: CURVE_HEIGHT + 12,
        gap: GAP,
        alignItems: 'center',
    },
    card: {
        width: CARD_WIDTH,
        paddingVertical: 16,
        paddingHorizontal: 10,
        borderRadius: 24,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
        elevation: 5,
    },
    imageRing: {
        width: 96,
        height: 96,
        borderRadius: 48,
        overflow: 'hidden',
        borderWidth: 4,
        borderColor: '#fff',
        backgroundColor: '#fff',
    },
    image: {
        width: '100%',
        height: '100%',
    },
    label: {
        marginTop: 10,
        fontSize: 15,
        fontWeight: '800',
        textAlign: 'center',
        color: '#333',
    },
});
